<?php
/* "Add to my calendar" (v64): a repeating daily event the person's own calendar reminds them about.
   GET ?t=08:00&n=28&s=2026-12-21  -> .ics file (opens Apple Calendar on iPhone, imports anywhere)
   Uses "floating" local time, so it stays at 8am wherever the phone is, through clock changes. */
declare(strict_types=1);
$t = (string)($_GET['t'] ?? '08:00'); if (!preg_match('/^([01]\d|2[0-3]):([0-5]\d)$/', $t, $tm)) $tm = [0, '08', '00'];
$n = max(1, min(28, (int)($_GET['n'] ?? 28)));
$s = (string)($_GET['s'] ?? ''); if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $s, $sm) || !checkdate((int)$sm[2], (int)$sm[3], (int)$sm[1])) { $s = gmdate('Y-m-d'); preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $s, $sm); }
$start = $sm[1] . $sm[2] . $sm[3] . 'T' . $tm[1] . $tm[2] . '00';
$lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kegzo//Daily training reminder//EN', 'METHOD:PUBLISH',
  'BEGIN:VEVENT', 'UID:kegzo-' . bin2hex(random_bytes(8)) . '@kegzo.com', 'DTSTAMP:' . gmdate('Ymd\THis\Z'),
  'DTSTART:' . $start, 'DURATION:PT10M', 'RRULE:FREQ=DAILY;COUNT=' . $n,
  'SUMMARY:Kegzo: today\'s training (about 7 min)', 'DESCRIPTION:Open Kegzo and press Start: https://kegzo.com/app.html', 'URL:https://kegzo.com/app.html',
  'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your Kegzo training', 'TRIGGER:PT0M', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR'];
header('Content-Type: text/calendar; charset=utf-8');
header('Content-Disposition: inline; filename="kegzo-daily-training.ics"');
header('Cache-Control: no-store');
echo implode("\r\n", $lines) . "\r\n";
