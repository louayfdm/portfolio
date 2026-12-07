// Contact form and Inscribe access requests: the site posts here, and this sends one branded email to Louay
// through Resend. The visitor's address is the reply-to, so "Reply" in the inbox answers them directly.
// Needs the RESEND_API_KEY environment variable on Vercel. CONTACT_TO can override the inbox.

const SITE = 'https://louaybenhassine.vercel.app';
const TO = process.env.CONTACT_TO || 'louaybnh@gmail.com';
const FROM = process.env.CONTACT_FROM || 'Louay Ben Hassine · Portfolio <onboarding@resend.dev>';
// The mark travels inside the email (inline image, cid:mark), so it shows without loading anything from the site.
const MARK = 'iVBORw0KGgoAAAANSUhEUgAAAJAAAAA8CAYAAACJmDMtAAAABmJLR0QA/wD/AP+gvaeTAAABDElEQVR4nO3cMWrDQBBA0TikduH7n9GFL+BUAfV/B6+i9ypVi0CfWSTWvr1ez/fXAvf74/Z3vWrNCVe+z4k1v1cswnUJiERAJAIiERDJz6dvgFnHN68JJhCJgEhsYf/c8YPhxHZmApEIiERAJAIiERCJt7ATmP4YWJhAJAIi2XoLu/LpwaOJE4mrmEAkAiLZegs7i52312kmEImASAREIiASAZEIiERAJAIiERCJgEgERCIgEgGRCIhEQCQCIhEQyWlOJE4cCJ9Y82qnE00gEgGRLNvCpkf3zv/WvvNPj48mnpEJRCIgEgGRCIhEQCQCIhEQiYBIBEQiIBIBkQiIREAkAiIREImASARE8gt1GTxXYzW5bAAAAABJRU5ErkJggg==';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

const row = (label, value, html = esc(value)) => `
  <tr><td style="padding:14px 0;border-top:1px solid #1E1E1E">
    <div style="font-size:12px;line-height:16px;color:#9C9C96;margin-bottom:4px">${label}</div>
    <div style="font-size:16px;line-height:24px;color:#F2F2EE;word-break:break-word">${html}</div>
  </td></tr>`;

function render({ kind, name, email, company, subject, message, lang }) {
  const access = kind === 'access';
  const title = access ? 'Inscribe AI access request' : 'New message from your portfolio';
  const intro = access
    ? `${esc(name)} wants to read the Inscribe AI case study.`
    : `${esc(name)} wrote to you from the contact form.`;
  const replySubject = access ? 'Inscribe AI case study: your access' : `Re: ${subject || 'your message'}`;
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(replySubject)}`;
  const rows = [
    row('Name', name),
    row('Email', email, `<a href="mailto:${esc(email)}" style="color:#F2F2EE;text-decoration:underline">${esc(email)}</a>`),
    company ? row('Company', company) : '',
    !access && subject ? row('Subject', subject) : '',
    !access ? row('Message', message, esc(message).replace(/\n/g, '<br>')) : '',
    row('Page', `${lang === 'fr' ? 'French' : 'English'} ${access ? 'Inscribe AI page' : 'home page'}`),
  ].join('');

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">
<title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:#000000;font-family:Archivo,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased">
<div style="display:none;max-height:0;overflow:hidden">${intro}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#000000">
<tr><td align="center" style="padding:40px 16px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
    <tr><td style="padding:0 4px 28px">
      <a href="${SITE}/en/" style="color:#F2F2EE;text-decoration:none"><img src="cid:mark" width="72" height="30" alt="LBH" style="display:block;border:0;color:#F2F2EE;font-size:14px;font-weight:700"></a>
    </td></tr>
    <tr><td style="background:#101010;border-radius:24px;padding:32px 28px">
      <div style="display:inline-block;padding:6px 12px;border-radius:999px;background:#1E1E1E;color:#9C9C96;font-size:12px;line-height:16px">${access ? 'Access request' : 'Contact form'}</div>
      <h1 style="margin:16px 0 8px;font-size:28px;line-height:32px;font-weight:700;letter-spacing:-0.02em;color:#F2F2EE">${title}</h1>
      <p style="margin:0 0 20px;font-size:16px;line-height:24px;color:#9C9C96">${intro}</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px"><tr>
        <td style="border-radius:999px;background:#F2F2EE">
          <a href="${reply}" style="display:inline-block;padding:14px 24px;font-size:16px;line-height:20px;font-weight:600;color:#000000;text-decoration:none">${access ? 'Reply with the password' : `Reply to ${esc(name.split(' ')[0])}`}</a>
        </td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:24px 4px 0;font-size:13px;line-height:20px;color:#9C9C96">
      Sent from <a href="${SITE}/en/" style="color:#C9C9C3;text-decoration:underline">louaybenhassine.vercel.app</a>. Replying to this email answers <a href="mailto:${esc(email)}" style="color:#C9C9C3;text-decoration:underline">${esc(email)}</a>.
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

function text({ kind, name, email, company, subject, message }) {
  return [
    kind === 'access' ? 'Inscribe AI access request' : 'New message from your portfolio',
    '',
    `Name: ${name}`, `Email: ${email}`,
    company ? `Company: ${company}` : '',
    kind !== 'access' && subject ? `Subject: ${subject}` : '',
    kind !== 'access' ? `\n${message}` : '',
  ].filter(Boolean).join('\n');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const form = !String(req.headers['content-type'] || '').includes('json');
  const lang = b.lang === 'fr' ? 'fr' : 'en';
  const done = (ok, status = 200) => form
    ? res.redirect(303, `/${lang}/?sent=${ok ? 1 : 0}#contact`)
    : res.status(status).json({ ok });

  if (b.botcheck) return done(true); // bots fill the hidden box; pretend it worked
  const data = {
    kind: b.kind === 'access' ? 'access' : 'contact',
    name: clip(b.name, 120), email: clip(b.email, 200), company: clip(b.company, 160),
    subject: clip(b.subject, 200), message: clip(b.message, 5000), lang,
  };
  if (!data.name || !EMAIL_RE.test(data.email) || (data.kind === 'contact' && !data.message)) return done(false, 400);
  if (!process.env.RESEND_API_KEY) return done(false, 500);

  const subject = data.kind === 'access'
    ? `Inscribe AI access: ${data.name}${data.company ? ` (${data.company})` : ''}`
    : `Portfolio: ${data.subject || `message from ${data.name}`}`;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [TO], reply_to: data.email, subject, html: render(data), text: text(data),
        attachments: [{ filename: 'mark.png', content: MARK, content_id: 'mark' }] }),
    });
    if (!r.ok) { console.error('resend', r.status, await r.text()); return done(false, 502); }
    return done(true);
  } catch (e) {
    console.error('resend', e);
    return done(false, 502);
  }
}
