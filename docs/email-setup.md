# Contact form email setup

When someone sends the contact form, two emails go out:

1. **To you:** their full enquiry (name, email, business, website, what they need, plan, message). Press Reply and it goes straight to them.
2. **To them:** an automatic "we have your project details" confirmation.

The site is static (GitHub Pages), so the emails are sent by [EmailJS](https://www.emailjs.com) through your own Gmail. The free plan covers 200 emails a month, which is 100 enquiries, since each one sends two. Your email address is stored only in EmailJS, never in this site's code.

Until this is set up, the form falls back to opening the visitor's email app.

## 1. Create the account and connect Gmail

1. Sign up at https://www.emailjs.com.
2. **Email Services → Add New Service → Gmail.** Connect the Gmail account you want enquiries to arrive in and send from. Note the **Service ID** (for example `service_ab12cd3`).

## 2. Template 1: the enquiry to you

**Email Templates → Create New Template.** Note its **Template ID**.

- **To Email:** your own address
- **From Name:** `Vektor Studio website`
- **Reply To:** `{{reply_to}}`
- **Subject:** `New project: {{from_name}} ({{need}})`
- **Content:**

```
New enquiry from the website, {{sent_at}}

Name: {{from_name}}
Email: {{from_email}}
Business: {{business}}
Current website: {{website}}
Looking for: {{need}}
Plan or budget: {{budget}}

About the project:
{{message}}

Press Reply to answer {{from_name}} directly.
```

## 3. Template 2: the automatic reply to the client

Create a second template. Note its **Template ID**.

- **To Email:** `{{from_email}}`
- **From Name:** `Vektor Studio`
- **Reply To:** your own address
- **Subject:** `We have your project details, {{first_name}}`
- **Content:**

```
Hi {{first_name}},

Thanks for telling us about your project. This is a quick note to say it arrived safely.

We will read it properly and reply within one working day with a fixed quote, or a couple of questions if we need them.

What you sent us:
Looking for: {{need}}
Plan or budget: {{budget}}
{{message}}

If anything changes in the meantime, just reply to this email.

Vektor Studio
https://clickstoggled.github.io/vektor-studio/
```

## 4. Lock it down

- **Account → Security → Allowed origins:** add `https://clickstoggled.github.io` (and `http://localhost:5173` for local testing). Other websites then cannot use your account.
- Optional: **Account → Security → reCAPTCHA** for extra spam protection. The form already has a hidden spam trap and ignores forms sent within two seconds of opening.

## 5. Give the site the four values

Your **Public Key** is under **Account → General**.

**On the live site:** in the GitHub repository, open **Settings → Secrets and variables → Actions → Variables** and add:

| Name | Value |
| --- | --- |
| `EMAILJS_SERVICE_ID` | the Service ID |
| `EMAILJS_NOTIFY_TEMPLATE` | Template 1's ID |
| `EMAILJS_REPLY_TEMPLATE` | Template 2's ID |
| `EMAILJS_PUBLIC_KEY` | the Public Key |

Then run the **Deploy to GitHub Pages** workflow again (Actions → Deploy to GitHub Pages → Run workflow), or push any change.

**Locally:** copy `.env.example` to `.env.local` and fill in the same four values.

These are public IDs, not secrets: EmailJS is called from the browser, so anyone could read them from the live site. The allowed origins setting in step 4 is what stops misuse.

## 6. Test it

Send the form with your own second email address. You should get the enquiry in your inbox and the confirmation in the other.
