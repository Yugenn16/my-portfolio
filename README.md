# Christian Joseph Mallari — Developer Portfolio

A modern, responsive, professional portfolio for a BSIT graduate specializing in **Web and Mobile Application Development** — built for job applications, freelance work, internships, and client projects.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (class-based dark mode)
- **Framer Motion** (subtle, reduced-motion-aware animations)
- **Lucide React** (icons)
- Hosted-ready for **GitHub Pages**, **Vercel**, or **Netlify**

## Getting Started

```bash
npm install          # install dependencies
npm run dev          # start dev server (http://localhost:5173)
npm run build        # production build to /dist
npm run preview      # preview the production build locally
```

## Project Structure

```
src/
├── config.js              ← ★ EDIT THIS FIRST: name, links, email, CV file, form service
├── context/ThemeContext   ← dark/light mode (localStorage + system preference)
├── hooks/useScrollSpy     ← active nav-section highlighting
├── lib/contactService     ← Formspree / EmailJS / custom API adapter
├── data/
│   ├── projects.js        ← project showcase data
│   ├── skills.js          ← skill categories + proficiency labels
│   ├── experience.js      ← academic/project experience timeline
│   └── education.js       ← education card data
└── components/            ← Navbar, Hero, About, Skills, Projects,
                             ProjectCard, ProjectModal, ProjectPreview,
                             Experience, Education, Resume, Contact, Footer
```

## 1. What to customize first — `src/config.js`

Everything personal lives in one file:

| Setting | Location in `config.js` |
|---|---|
| Name, role, tagline, motto | `site.name`, `site.role`, `site.tagline`, `site.motto` |
| Email address | `site.email` |
| GitHub / LinkedIn / Facebook | `site.socials.*` |
| CV filename | `site.cvFile` |
| Contact-form service | `site.form.*` |

## 2. Adding a project

Edit `src/data/projects.js` and append an object to the `projects` array:

```js
{
  id: 'my-new-project',
  name: 'My New Project',
  category: 'Web App',          // must match a category in projectCategories
  shortDescription: 'One-line summary shown on the card.',
  description: 'Longer paragraph shown in the details modal.',
  problem: 'What problem it solves.',
  solution: 'How it solves it.',
  features: ['Feature 1', 'Feature 2'],
  technologies: ['React', 'Firebase'],
  role: 'What you did on it.',
  github: 'https://github.com/your-username/my-new-project',  // '' to hide source button
  demo: 'https://example.com',                                 // '' shows "Live demo coming soon"
  preview: 'qrcode',        // artwork style: 'qrcode' | 'parking' | 'mindmate' | add your own
  // image: myScreenshot,   // optional: use a real screenshot instead of the artwork
}
```

**Project photo — two ways:**
- **Keep the generated artwork** — set `preview` to `'qrcode'`, `'parking'`, or `'mindmate'`. To restyle it, edit `src/components/ProjectPreview.jsx` (the mock app screens) and register new variants in its `variants` map.
- **Use a real screenshot** — drop an image in `src/assets/`, import it at the top of `projects.js`, and set `image` to that import. It overrides `preview`. The card and the details modal both use it.

**Live demo behavior:** if a project has a `demo` link, the card's hover overlay becomes **"View Live"** and clicking it opens the live demo in a new tab (projects without a demo keep the "View details" modal behavior).

To add a category, update `projectCategories` in `projects.js` (the filter chips update automatically).

## 3. Replacing the hero / profile photo

The hero photo is loaded from `src/assets/profile.jpg`:

1. Drop your own photo over that file (keep the same name) — a portrait orientation works best (it's shown as a circle).
2. That's it — rebuild with `npm run build` and the hero updates automatically.

The photo renders as a clean circle (no border) with **12 official brand logos** — React, JavaScript, HTML, CSS, Tailwind, Firebase, Flutter, XAMPP, MySQL, PHP, Node.js, and Git — slowly orbiting **outside** the photo edge (each logo stays upright as it orbits, and the animation freezes for users with `prefers-reduced-motion`).

To customize:
- **Change the logos/colors/positions** — edit the `techBadges` array at the top of `src/components/Hero.jsx`.
- **Change the spin speed** — edit `--animate-orbit` / `--animate-orbit-reverse` in `src/index.css`.
- **Use a different photo file** — change the import at the top of `Hero.jsx`.

## 4. Adding your CV

1. Put your real PDF at `public/assets/Christian-Joseph-Mallari-CV.pdf` (replace the generated placeholder).
2. Or use a different filename — just update `site.cvFile` in `src/config.js` to match.

The site checks for the file and shows a clear "CV coming soon" state if it's missing, so nothing breaks.

## 5. Connecting the contact form

The form **never fakes a success message**. Until you configure a service it shows an honest "form not connected" notice. Wire it up in `src/config.js` → `site.form`:

### Option A — Formspree
1. Create a free form at https://formspree.io
2. Set `site.form.formspreeEndpoint = 'https://formspree.io/f/yourFormId'`

### Option B — Google Apps Script (sends directly from your Gmail, no third-party service)
1. Go to https://script.google.com → **New project** and paste this script (set `TO_EMAIL` to your inbox):

   ```javascript
   const TO_EMAIL = 'you@gmail.com'

   function doPost(e) {
     try {
       const data = JSON.parse(e.postData.contents)
       const name = String(data.name || '').trim()
       const email = String(data.email || '').trim()
       const subject = String(data.subject || '').trim()
       const message = String(data.message || '').trim()
       if (!email || !message) return respond({ ok: false, error: 'Email and message are required.' })
       MailApp.sendEmail({
         to: TO_EMAIL,
         replyTo: email,
         subject: subject ? `[Portfolio] ${subject}` : '[Portfolio] New contact message',
         body: 'New message from your portfolio website.\n\n'
           + 'Name: ' + (name || '—') + '\n'
           + 'Email: ' + email + '\n'
           + 'Subject: ' + (subject || '—') + '\n\n'
           + 'Message:\n' + message,
         name: name || 'Portfolio visitor',
       })
       return respond({ ok: true })
     } catch (error) {
       return respond({ ok: false, error: 'Could not send the email. ' + error })
     }
   }

   function respond(payload) {
     return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON)
   }
   ```

2. **Deploy → New deployment → Web app** → *Execute as: Me*, *Who has access: Anyone* → copy the `/exec` URL.
3. Set `site.form.appsScriptEndpoint = 'https://script.google.com/.../exec'`.

### Option C — Custom API
Edit `src/lib/contactService.js` and replace/augment the `sendMessage` function with your own `fetch` call. Return `{ ok: true }` on success and `throw` an `Error` on failure.

## 6. Deployment

### GitHub Pages (recommended, auto-deploy)
1. Push this repo to GitHub (default branch `main`).
2. GitHub Actions → enable **Pages**, and set **Build and deployment → Source: GitHub Actions**.
3. The included `.github/workflows/deploy.yml` builds and publishes automatically on every push to `main`.

The site uses a relative `base: './'` in `vite.config.js`, so it also works at `https://<user>.github.io/<repo>/`.

> **Note:** the OG image and `og:url` in `index.html` are placeholders — update them to your real domain and a screenshot of your site.

### Vercel / Netlify
Import the repo; the framework preset is picked up automatically (build: `npm run build`, output: `dist`).

## Notes on the placeholder content

Per your requirements, nothing is invented:

- **School name** in `src/data/education.js` is a clearly-marked placeholder (`schoolPlaceholder: true`).
- **Experience** is academic/capstone only — add professional roles in `src/data/experience.js` when you have them.
- **Social links, email, and GitHub URLs** are placeholders in `src/config.js`.
- Skill levels are self-assessed labels (Proficient / Intermediate / Familiar), not fabricated percentages.
