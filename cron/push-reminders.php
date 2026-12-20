<?php
/* Sends the daily phone reminders (v64). Run by Hostinger cron every 15 minutes:
     hPanel > Advanced > Cron Jobs > Type: PHP > /home/<user>/domains/kegzo.com/public_html/cron/push-reminders.php
   Command line only: opening it in a browser does nothing. */
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/../api/push-lib.php';

$db = kz_push_db(); $sent = 0; $gone = 0; $err = 0; $seen = 0;
foreach ($db->query('SELECT * FROM push_subs')->fetchAll() as $r) {
  $seen++;
  $now = kz_push_now($r); $kind = kz_push_due($r, $now);
  if (!$kind) continue;
  $code = kz_push_send($r['endpoint']);
  if ($code >= 200 && $code < 300) {
    $db->prepare('UPDATE push_subs SET last_sent=?, comeback_sent=?, fails=0 WHERE id=?')->execute([$now->format('Y-m-d'), $kind === 'comeback' ? 1 : (int)$r['comeback_sent'], $r['id']]);
    $sent++;
  } elseif ($code === 404 || $code === 410) {
    $db->prepare('DELETE FROM push_subs WHERE id=?')->execute([$r['id']]); $gone++;   /* app removed or notifications turned off */
  } else {
    $db->prepare('UPDATE push_subs SET fails=fails+1 WHERE id=?')->execute([$r['id']]); $err++;
    if ((int)$r['fails'] >= 9) $db->prepare('DELETE FROM push_subs WHERE id=?')->execute([$r['id']]);
  }
}
echo gmdate('c') . " push reminders: $seen phones, $sent sent, $gone removed, $err failed\n";
