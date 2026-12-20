<?php
/* Kegzo phone reminders (web push), v64.
   No third-party library: VAPID keys are made on first use and kept in kegzo_private/vapid.json
   (outside public_html, never in git). Pushes are sent without a payload; the service worker
   asks /api/push.php for today's wording, so nothing needs encrypting.
   Spam limits: at most one reminder a day, none on a day already trained, one "come back"
   message after 3 missed days, then silence until the person trains again. */
declare(strict_types=1);
require_once __DIR__ . '/config.php';

const KZ_PUSH_HOSTS = '/^(fcm\.googleapis\.com|android\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com|([a-z0-9-]+\.)*push\.apple\.com)$/i';
const KZ_PUSH_WINDOW = 180; /* minutes after the chosen time in which a late cron run may still send */

function kz_b64u(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }

function kz_push_db(): PDO {
  $db = kz_db();
  $db->exec('CREATE TABLE IF NOT EXISTS push_subs(id INTEGER PRIMARY KEY, hid TEXT UNIQUE NOT NULL, endpoint TEXT NOT NULL, tz TEXT NOT NULL, hhmm TEXT NOT NULL, day INTEGER NOT NULL DEFAULT 0, last_trained TEXT, paused_until TEXT, last_sent TEXT, comeback_sent INTEGER NOT NULL DEFAULT 0, fails INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL, updated TEXT NOT NULL)');
  return $db;
}

function kz_push_valid_endpoint(string $e): bool {
  if (strlen($e) > 1000 || !preg_match('#^https://#', $e)) return false;
  $h = parse_url($e, PHP_URL_HOST);
  return is_string($h) && (bool)preg_match(KZ_PUSH_HOSTS, $h);
}

/* Keys: created once, then read back. 'x' mode stops two first requests from making two different keys. */
function kz_vapid(): array {
  static $v = null; if ($v) return $v;
  $f = KZ_PRIVATE_DIR . '/vapid.json';
  if (is_file($f)) { $j = json_decode((string)file_get_contents($f), true); if (!empty($j['pem']) && !empty($j['pub'])) return $v = $j; }
  if (!is_dir(KZ_PRIVATE_DIR)) @mkdir(KZ_PRIVATE_DIR, 0750, true);
  $k = openssl_pkey_new(['curve_name' => 'prime256v1', 'private_key_type' => OPENSSL_KEYTYPE_EC]);
  if (!$k) throw new RuntimeException('openssl');
  openssl_pkey_export($k, $pem); $d = openssl_pkey_get_details($k);
  $pub = "\x04" . str_pad($d['ec']['x'], 32, "\0", STR_PAD_LEFT) . str_pad($d['ec']['y'], 32, "\0", STR_PAD_LEFT);
  $j = ['pem' => $pem, 'pub' => kz_b64u($pub), 'created' => gmdate('c')];
  $fp = @fopen($f, 'x');
  if ($fp) { fwrite($fp, json_encode($j)); fclose($fp); @chmod($f, 0600); return $v = $j; }
  usleep(200000); $j2 = json_decode((string)@file_get_contents($f), true);
  if (!empty($j2['pem'])) return $v = $j2;
  throw new RuntimeException('vapid');
}

/* ECDSA signature from OpenSSL is DER; JWT ES256 wants raw r||s (64 bytes). */
function kz_der2raw(string $der): string {
  $p = 2; if (ord($der[1]) & 0x80) $p += ord($der[1]) & 0x7f;
  $out = '';
  for ($i = 0; $i < 2; $i++) {
    $p++; $len = ord($der[$p]); $p++;
    $int = ltrim(substr($der, $p, $len), "\0"); $p += $len;
    $out .= str_pad($int, 32, "\0", STR_PAD_LEFT);
  }
  return $out;
}

function kz_vapid_jwt(string $aud): string {
  $v = kz_vapid();
  $h = kz_b64u(json_encode(['typ' => 'JWT', 'alg' => 'ES256']));
  $c = kz_b64u(json_encode(['aud' => $aud, 'exp' => time() + 43200, 'sub' => 'mailto:info@kegzo.com'], JSON_UNESCAPED_SLASHES));
  if (!openssl_sign("$h.$c", $der, $v['pem'], OPENSSL_ALGO_SHA256)) throw new RuntimeException('sign');
  return "$h.$c." . kz_b64u(kz_der2raw($der));
}

/* Returns the HTTP status from the push service (201 = accepted, 404/410 = subscription gone). */
function kz_push_send(string $endpoint): int {
  $u = parse_url($endpoint); $aud = $u['scheme'] . '://' . $u['host'];
  $ch = curl_init($endpoint);
  curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => '', CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 15,
    CURLOPT_HTTPHEADER => ['TTL: 43200', 'Urgency: normal', 'Content-Length: 0', 'Authorization: vapid t=' . kz_vapid_jwt($aud) . ', k=' . kz_vapid()['pub']]]);
  curl_exec($ch); $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  return $code;
}

function kz_push_now(array $r): DateTime {
  try { $tz = new DateTimeZone($r['tz']); } catch (Throwable $e) { $tz = new DateTimeZone('UTC'); }
  return new DateTime('now', $tz);
}

/* Whole days missed since the last training day (0 = trained yesterday, today, or never yet). */
function kz_push_missed(array $r, DateTime $now): int {
  if (empty($r['last_trained'])) return 0;
  $last = DateTime::createFromFormat('!Y-m-d', $r['last_trained'], $now->getTimezone());
  $today = DateTime::createFromFormat('!Y-m-d', $now->format('Y-m-d'), $now->getTimezone());
  if (!$last) return 0;
  return max(0, (int)$last->diff($today)->format('%r%a') - 1);
}

/* Wording for the notification. Brand rules: no "free", no medical terms. */
function kz_push_msg(array $r, ?DateTime $now = null): array {
  $now = $now ?: kz_push_now($r);
  $next = min(28, (int)$r['day'] + 1); $m = kz_push_missed($r, $now);
  if ((int)$r['day'] === 0) return ['title' => 'Day 1 is ready', 'body' => 'About 7 minutes with your coach. Press Start and he talks you through it.', 'url' => '/app.html'];
  if ($m >= 3) return ['title' => 'Your coach is ready when you are', 'body' => "Pick up where you left off with Day $next. About 7 minutes, no catching up needed.", 'url' => '/app.html'];
  if ($m >= 1) return ['title' => 'Keep your streak going', 'body' => "One session today keeps it alive. Day $next takes about 7 minutes.", 'url' => '/app.html'];
  return ['title' => "Day $next is ready", 'body' => 'About 7 minutes with your coach. Keep your streak going 🔥', 'url' => '/app.html'];
}

/* Should this person get a reminder right now? Returns null, 'daily' or 'comeback'. */
function kz_push_due(array $r, ?DateTime $now = null): ?string {
  $now = $now ?: kz_push_now($r); $today = $now->format('Y-m-d');
  if ((int)$r['day'] >= 28) return null;                                   /* plan finished */
  if (!empty($r['paused_until']) && $r['paused_until'] >= $today) return null;
  if (($r['last_trained'] ?? '') === $today) return null;                   /* already trained today */
  if (($r['last_sent'] ?? '') === $today) return null;                      /* one a day, never more */
  [$hh, $mm] = array_map('intval', explode(':', $r['hhmm']));
  $mins = (int)$now->format('G') * 60 + (int)$now->format('i'); $at = $hh * 60 + $mm;
  if ($mins < $at || $mins >= $at + KZ_PUSH_WINDOW) return null;
  if (kz_push_missed($r, $now) >= 3) return (int)$r['comeback_sent'] ? null : 'comeback';
  return 'daily';
}
