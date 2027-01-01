// The alert card on the first screen. The alerts are copied from SOC Drill:
// https://github.com/asoraledecnal/soc-drill/blob/main/lib/data/drills.dart
// The first one is also in index.html, so it shows without JavaScript.
{
  const alerts = [
    {
      threat: false,
      why: 'The steady one-per-minute rhythm, the known internal source and the password change just before it all point to a job using an old password. The fix is the job. Turning off the rule everywhere would hide real attacks.',
    },
    {
      threat: true,
      title: 'File added to the system',
      level: 5,
      where: 'web-01 at 01:22, rule 554',
      log: "File '/var/www/html/uploads/img_8841.php' added\n198.51.100.23 \"POST /uploads/img_8841.php HTTP/1.1\" 200\nprocess: apache2 -> sh -c whoami",
      context: 'The uploads folder should hold images only. No deployment was planned.',
      why: 'A PHP file in an image folder that makes the web server run "whoami" is a web shell. The rule level is only 5, which shows that level is a hint, not a verdict. Deleting the file loses evidence and leaves the upload hole open.',
    },
    {
      threat: true,
      title: 'PowerShell started with an encoded command',
      level: 12,
      where: 'HR-LT-07 at 11:18, rule 100210',
      log: 'ParentImage: WINWORD.EXE\nImage: powershell.exe\nCommandLine: powershell -nop -w hidden -enc SQBFAFgA...\nDestination: 203.0.113.80:443',
      context: 'The user opened "Resume_2026.docm" from an outside email one minute earlier and clicked Enable Content.',
      why: 'Word has no normal reason to start a hidden, encoded PowerShell that calls the internet. The parent process gives it away. Other people probably received the same file, so search the mailboxes after you contain the laptop.',
    },
    {
      threat: false,
      title: 'Multiple web server 400 error codes from same source ip',
      level: 10,
      where: 'web-02 at 10:02, rule 31151',
      log: '10.0.9.5 "GET /admin.php HTTP/1.1" 404\n10.0.9.5 "GET /.git/config HTTP/1.1" 404\n10.0.9.5 "GET /backup.zip HTTP/1.1" 404\n(3,120 requests in 5 minutes)',
      context: '10.0.9.5 is the security team vulnerability scanner. The change calendar lists a scan of web-02 today from 10:00 to 12:00.',
      why: 'The rule worked and the scanning really happened, but it was approved. Many teams call this a benign true positive. Tune narrowly, for this scanner and its window. Ignoring a whole internal range would hide an attacker who is already inside.',
    },
  ];

  const el = id => document.getElementById(id);
  Object.assign(alerts[0], {
    title: el('alert-title').textContent,
    level: 10,
    where: el('alert-where').textContent,
    log: el('alert-log').textContent,
    context: el('alert-context').textContent,
  });

  let at = 0;
  let score = 0;

  const say = (kind, head, text) => {
    const strong = document.createElement('strong');
    strong.textContent = head;
    el('answer').className = kind;
    el('answer').replaceChildren(strong, text);
  };

  const show = () => {
    const a = alerts[at];
    el('alert-title').textContent = a.title;
    el('alert-level').textContent = `Level ${a.level}`;
    el('alert-where').textContent = a.where;
    el('alert-log').textContent = a.log;
    el('alert-context').textContent = a.context;
    el('answer').replaceChildren();
    el('ask').hidden = false;
    el('next').hidden = true;
    el('queue').dataset.left = alerts.length - 1 - at;
  };

  const answer = threat => {
    const a = alerts[at];
    const right = threat === a.threat;
    if (right) score++;
    const verdict = a.threat ? 'this is a real threat.' : 'this is not a threat.';
    say(right ? 'right' : 'wrong', `${right ? 'Right' : 'Not quite'}, ${verdict}`, a.why);
    const last = at === alerts.length - 1;
    if (last) el('answer').append(` You got ${score} of ${alerts.length} right.`);
    el('ask').hidden = true;
    el('next').textContent = last ? 'Start again' : 'Next alert';
    el('next').hidden = false;
    el('next').focus({ preventScroll: true });
  };

  el('yes').addEventListener('click', () => answer(true));
  el('no').addEventListener('click', () => answer(false));
  el('next').addEventListener('click', () => {
    at = (at + 1) % alerts.length;
    if (at === 0) score = 0;
    show();
    el('alert-title').focus({ preventScroll: true });
  });
  el('queue').dataset.left = alerts.length - 1;
}
