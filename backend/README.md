# Portfolio contact API (Nodemailer)

The portfolio is a static site on GitHub Pages, which cannot run Node.js.
This small API sends contact-form messages with **Nodemailer** over Gmail SMTP.
The SMTP password lives only in environment variables — never in the site's code or in git.

## Deploy on Vercel (free, recommended)

1. Go to vercel.com → **Add New → Project** → import `Sujal-85/Sujal_Portfolio`.
2. Set **Project Name** to `sujal-portfolio-contact` and **Root Directory** to `backend`.
3. Under **Environment Variables**, add (values from your `.env`):
   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_FROM`,
   `TEST_ALERT_EMAIL_RECIPIENTS`, and `ALLOWED_ORIGINS=https://portfolio.creoai.in`
4. Click **Deploy**. The API is then at
   `https://sujal-portfolio-contact.vercel.app/api/contact`.
5. If your URL is different, update `data-endpoint` on `<form id="contactForm">` in `index.html`.

## Run locally

```bash
cd backend
cp .env.example .env   # then fill in the values
npm install
npm start              # http://localhost:5000/api/contact
```

Add `http://localhost:8090` (or your local site URL) to `ALLOWED_ORIGINS` while testing.

## What it protects against

- Only origins in `ALLOWED_ORIGINS` can call it (CORS + server-side check).
- Field validation and length limits; visitor input is HTML-escaped in the email.
- No header injection (line breaks stripped from name/subject/reply-to).
- Honeypot field + "too fast" check for bots; 5 messages per IP per 10 minutes.
- Replies go straight to the visitor (`Reply-To` is their email).
