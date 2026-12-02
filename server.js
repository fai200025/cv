const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const CONTACT_RECIPIENT = 'tionfaitui@gmail.com';
const recentMessages = [];

app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

function stripHeaderBreaks(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

app.post('/api/contact', (req, res) => {
  const rawName = typeof req.body?.name === 'string' ? req.body.name : '';
  const rawEmail = typeof req.body?.email === 'string' ? req.body.email : '';
  const rawSubject = typeof req.body?.subject === 'string' ? req.body.subject : '';
  const rawMessage = typeof req.body?.message === 'string' ? req.body.message : '';

  const name = stripHeaderBreaks(rawName);
  const email = stripHeaderBreaks(rawEmail);
  const subject = stripHeaderBreaks(rawSubject);
  const message = rawMessage.trim();

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in all required fields.' });
  }

  if (name.length > 100 || email.length > 150 || subject.length > 200 || message.length > 4000) {
    return res.status(400).json({ ok: false, error: 'One or more fields exceed the allowed length.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }

  const emailBody = `New portfolio inquiry\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\nMessage:\n${message}`;
  const gmailParams = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CONTACT_RECIPIENT,
    su: `[Portfolio] ${subject}`,
    body: emailBody
  });
  const gmailComposeUrl = `https://mail.google.com/mail/?${gmailParams.toString()}`;
  const mailtoUrl = `mailto:${encodeURIComponent(CONTACT_RECIPIENT)}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(emailBody)}`;

  recentMessages.unshift({
    id: Date.now(),
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString()
  });
  if (recentMessages.length > 100) {
    recentMessages.pop();
  }

  return res.json({
    ok: true,
    recipient: CONTACT_RECIPIENT,
    message: `Message ready for ${CONTACT_RECIPIENT}! Click below to send directly via Gmail or your email app.`,
    gmailComposeUrl,
    mailtoUrl
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
