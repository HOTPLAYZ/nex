# Nexlancer Technologies — Official Website

A responsive, multi-page static website for Nexlancer Technologies, an early-stage software development agency connecting client projects with independent engineering partners.

**Tagline:** Connecting Ideas. Engineering Futures.

## 1. Technology

- HTML5 for semantic page structure
- CSS3 for responsive layouts and visual styling
- Vanilla JavaScript for navigation, small interactions and client-side form validation
- No backend, database, build process, paid API, JavaScript framework or external UI dependency

The site can be opened locally and deployed as a static site.

## 2. Project structure

```text
nexlancer-technologies/
├── index.html
├── services.html
├── how-it-works.html
├── about.html
├── engineers.html
├── contact.html
├── privacy-policy.html
├── terms.html
├── assets/
│   ├── images/
│   │   └── README.md       # Add the approved logo.webp here
│   ├── icons/README.md
│   └── fonts/README.md
├── css/
│   ├── style.css           # Shared design system and global components
│   ├── responsive.css      # Tablet and mobile layouts
│   └── pages.css           # Page-specific sections and components
├── js/
│   ├── config.js           # Public contact and social-link settings
│   ├── main.js             # Navigation, logo fallback, links and small UI behavior
│   └── forms.js            # Client-side validation and email/WhatsApp message preparation
├── favicon.svg
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
└── QA-REPORT.md
```

## 3. Open locally

No installation is required.

1. Extract the project folder if it is in a ZIP file.
2. Open `index.html` in a modern browser.
3. Use the navigation to check all pages.

For a local web-server preview (optional), use VS Code's Live Server extension or run any simple static-file server from this folder. The project itself does not require Node.js or a backend.

## 4. Configure company contact details

Open `js/config.js` and replace the values:

```js
const COMPANY_CONFIG = {
  email: "hello@your-real-domain.com",
  whatsapp: "923001234567",
  linkedin: "https://www.linkedin.com/company/your-page",
  instagram: "https://www.instagram.com/your-page",
  github: "https://github.com/your-organization"
};
```

Use an email inbox that Nexlancer controls. For WhatsApp, use the full international number with country code, digits only (no `+`, spaces or hyphens). Leave a social URL empty until the official account exists. These are public website settings, not secrets.

**Important form behavior:** The static forms validate in the browser, then open a prepared email draft if the email is configured. If no email is configured but WhatsApp is configured, they open a prepared WhatsApp message. The visitor must review and send it. If neither is configured, the page clearly reports that the form is not connected. No form data is sent to or stored by this website.

## 5. Add the official logo

The approved logo was not present in the files available during this build. The existing `logo.webp` is a transparent 1×1 placeholder. Replace it with the real logo at:

`assets/images/logo.webp`

The header and footer will use it automatically if it loads. Until then, a typography-based wordmark is shown; this is not a replacement logo. Keep the image transparent where appropriate and use a high-resolution export with the original proportions. If using another filename, update the two `src="assets/images/logo.webp"` paths in the HTML files.

## 6. Update business and legal information

Before launch, verify the contact information, social profiles, service availability and any claims about engineering partners. The About, Privacy Policy and Terms pages intentionally avoid fabricated history, team size, customer names or testimonials. The Privacy Policy and Terms are preliminary launch drafts, not jurisdiction-specific legal advice. Have them reviewed before accepting paid projects or collecting personal data through a backend.

## 7. Upload to GitHub

1. Create a new GitHub repository, for example `nexlancer-technologies`.
2. Extract this folder and open it in VS Code.
3. Initialize Git in the project folder (VS Code Source Control can do this).
4. Commit the project files and push them to the new repository.
5. Keep private credentials out of the repository. This site has no server keys and should not need any secret values.

You can also upload the project files through GitHub's web interface, but Git is more convenient for future updates.

## 8. Deploy on Render as a Static Site

1. Sign in to Render and choose **New → Static Site**.
2. Connect the GitHub repository.
3. Set the branch you want Render to deploy (commonly `main`).
4. Set the **Root Directory** to the project folder if the repository contains other folders; otherwise leave it blank.
5. Leave **Build Command** empty because this is plain HTML/CSS/JavaScript.
6. Set **Publish Directory** to `.` (the folder containing `index.html`).
7. Create the static site and wait for Render's initial deployment to finish.
8. Open the assigned URL and test every page, the logo, mobile navigation and contact configuration.

Render currently documents Static Sites as free to deploy, while they still count against workspace monthly included bandwidth and pipeline usage. Official references: [Render Static Sites](https://render.com/docs/static-sites), [Your First Render Deploy](https://render.com/docs/your-first-deploy), and [Render pricing](https://render.com/pricing). Confirm the current dashboard and limits when creating the site; hosting terms are controlled by Render.

## 9. Update the website

Edit the relevant `.html`, `.css` or `.js` file in VS Code. Save, test locally, commit and push the change to GitHub. Render can redeploy automatically when connected to the repository. Confirm the deployment has completed, then hard-refresh the live site if an older cached file appears.

## 10. Static-site limitations

- There is no database, server, user account, admin panel or permanent application storage.
- Form submissions are not received by Nexlancer automatically. The visitor's email or WhatsApp app is opened with a draft, and the visitor must send it.
- There is no engineer login, marketplace, direct messaging, project dashboard, payment processing or job assignment system.
- No spam filtering, attachment upload or server-side form validation is included.
- The `sitemap.xml` and `robots.txt` contain `https://YOUR-DOMAIN.example/`. Replace this with the real canonical domain (including the correct `https://` host) before launch.
- The site intentionally includes no analytics, ad pixels or tracking scripts.

## 11. Features that require a future backend

A later Stage 2 can add a secure API and database for:

- Persisting and managing project inquiries and engineer applications
- Admin authentication and role-based access
- Engineer profiles, verification and availability management
- Client accounts, project workspaces and messaging
- Project status, milestones, file exchange and notifications
- Search and matching across engineers and client requirements
- Quotes, contracts, invoices and payment-provider integration
- Consent records, retention controls, deletion requests and audit logs
- Server-side validation, rate limiting, spam protection and secure uploads

The future marketplace should be designed as a separate product phase. Do not treat a static contact form as a marketplace or application management system.
