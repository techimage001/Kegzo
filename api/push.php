<?php
/* Phone reminders API (v64).
   GET  ?a=key                       -> {key}: the public key the browser needs to subscribe
   POST {a:'save', endpoint, tz, time, day, last, pause} -> stores or updates one subscription
   POST {a:'del',  endpoint}         -> removes it
   POST {a:'msg',  endpoint}         -> today's wording (called by the service worker on each push)
   Stored per phone: the push address, reminder time, timezone, programme day and last training date.
   Nothing else about training leaves the device. */
declare(strict_types=1);
require __DIR__ . '/push-lib.php';

try {
  if (($_GET['a'] ?? '') === 'key') kz_json(['ok' => true, 'key' => kz_vapid()['pub']]);
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') kz_json(['ok' => false, 'error' => 'Method not allowed'], 405);
  $in = json_decode((string)file_get_contents('php://input'), true);
  if (!is_array($in)) kz_json(['ok' => false, 'error' => 'Bad request'], 400);
  $a = (string)($in['a'] ?? ''); $ep = (string)($in['endpoint'] ?? '');
  if (!kz_push_valid_endpoint($ep)) kz_json(['ok' => false, 'error' => 'Unsupported browser'], 400);
  $hid = hash('sha256', $ep); $db = kz_push_db();

  if ($a === 'msg') {
    $st = $db->prepare('SELECT * FROM push_subs WHERE hid = ?'); $st->execute([$hid]); $r = $st->fetch();
    kz_json(['ok' => true] + ($r ? kz_push_msg($r) : ['title' => 'Kegzo', 'body' => 'Your training is ready. About 7 minutes with your coach.', 'url' => '/app.html']));
  }
  if ($a === 'del') { $db->prepare('DELETE FROM push_subs WHERE hid = ?')->execute([$hid]); kz_json(['ok' => true]); }
  if ($a !== 'save') kz_json(['ok' => false, 'error' => 'Bad request'], 400);

  if (!kz_rate('push', 120, 3600)) kz_json(['ok' => false, 'error' => 'Too many updates. Try again later.'], 429);
  $tz = (string)($in['tz'] ?? 'UTC'); if (!in_array($tz, DateTimeZone::listIdentifiers(), true)) $tz = 'UTC';
  $time = (string)($in['time'] ?? '08:00'); if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time)) $time = '08:00';
  $day = max(0, min(28, (int)($in['day'] ?? 0)));
  $date = fn($v) => (is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $v)) ? $v : null;
  $last = $date($in['last'] ?? null); $pause = $date($in['pause'] ?? null); $now = gmdate('c');

  $st = $db->prepare('SELECT last_trained, comeback_sent FROM push_subs WHERE hid = ?'); $st->execute([$hid]); $old = $st->fetch();
  if ($old) {
    $cb = ($last && $last !== $old['last_trained']) ? 0 : (int)$old['comeback_sent']; /* trained again: come-back message can be used once more */
    $db->prepare('UPDATE push_subs SET endpoint=?, tz=?, hhmm=?, day=?, last_trained=?, paused_until=?, comeback_sent=?, fails=0, updated=? WHERE hid=?')
       ->execute([$ep, $tz, $time, $day, $last, $pause, $cb, $now, $hid]);
  } else {
    $db->prepare('INSERT INTO push_subs(hid, endpoint, tz, hhmm, day, last_trained, paused_until, created, updated) VALUES(?,?,?,?,?,?,?,?,?)')
       ->execute([$hid, $ep, $tz, $time, $day, $last, $pause, $now, $now]);
  }
  kz_json(['ok' => true]);
} catch (Throwable $e) { kz_json(['ok' => false, 'error' => 'Something went wrong. Please try again.'], 500); }
