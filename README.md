# Laurier Private Capital (LPC) Website

This README is the project brief for Claude Code. Read it fully before writing any code. Build the site described here, then check the "Before You Finish" section at the bottom.

---

## 1. What LPC Is

Laurier Private Capital (LPC) is a student-led organization at Wilfrid Laurier University in Waterloo, Ontario. Its mission is to cultivate and educate a community of students passionate about Venture Capital, Growth Equity, Private Equity, and Private Credit.

Key facts to reflect on the site:

- Founded as Laurier Venture Capital (LVC), rebranded to Laurier Private Capital in September 2023 to cover the full private capital spectrum.
- Positioning line: "Waterloo's premier destination for Private Capital."
- Brand tagline: "We empower growth."
- Three pillars: a competitive Analyst Program, a Speaker Series (fireside panels, lectures, workshops), and an engaged general member community.
- The Analyst Program runs each term (roughly four months), with weekly modules and case studies delivered by a training team, bi-weekly workshops from industry experts, and a term-end Venture Trek to Toronto where analysts present industry research directly to investment teams at real firms.
- Open to students across the Waterloo ecosystem (Laurier and University of Waterloo), not only Laurier students.
- Past speakers and hosts have come from firms such as OMERS Ventures, Inovia Capital, Framework Venture Partners, Panache Ventures, StandUp Ventures, Front Row Ventures, ONEX, CIBC Innovation Banking, RBCx, Graphite Ventures, BoxOne Ventures, Novacap, and Klass Capital.
- Audience for the site: prospective analysts and general members (students), industry professionals and firms who might speak, host, or sponsor, and Laurier faculty and student government.

Current online presence (link to these in the footer and Join page):

- Instagram: https://www.instagram.com/laurierprivatecapital/
- LinkedIn: https://ca.linkedin.com/company/laurier-private-capital
- Linktree: https://linktr.ee/laurierprivatecapital
- General Member Sign Up form: https://docs.google.com/forms/d/e/1FAIpQLSfIUKEC0ZI1z3Dtspy52nFJ15c8Z4XO_60pUW3ZRn5pgQIfzQ/viewform
- Director Hiring form: https://docs.google.com/forms/d/e/1FAIpQLSfEU_kbrU4BRK-kPFfaFJoiFlPzbgJxQNwzCoqzlbGi4_z-oQ/viewform

LPC currently has no standalone website. Its only web presence is a Linktree. This site replaces that as the primary destination.

---

## 2. Goals

1. Make LPC look like a serious private capital organization, not a generic student club. The benchmark is the website of a real VC or PE firm, adapted for students.
2. Drive three actions: apply to the Analyst Program, sign up as a general member, and follow on Instagram and LinkedIn.
3. Make it easy for firms and speakers to understand what LPC does and get in touch.
4. Be easy for future executive teams to update without touching code (see Content Management below).

---

## 3. Brand and Visual Direction

### Colour palette

LPC's brand is built on Wilfrid Laurier University's official colours, purple and gold. Use these as the base palette. If a logo file is provided in `/public/brand/`, sample the exact purple and gold from it and override the values below so the site matches the logo precisely.

| Token | Hex | Use |
|---|---|---|
| `--lpc-purple` | `#4F2683` | Primary brand colour. Buttons, links, section accents, logo. |
| `--lpc-purple-deep` | `#2E1650` | Dark hero backgrounds, footer, gradient end stop. |
| `--lpc-purple-light` | `#7B57B8` | Hover states, secondary accents on dark backgrounds. |
| `--lpc-gold` | `#FFC72C` | Accent only. Highlights, small labels, dividers, hover underlines, key stats. Never use as a large background fill. |
| `--lpc-ink` | `#111015` | Body text on light backgrounds, near-black sections. |
| `--lpc-charcoal` | `#2B2A33` | Secondary text, card borders on dark. |
| `--lpc-slate` | `#6B6A75` | Muted text, captions. |
| `--lpc-mist` | `#F4F2F8` | Light section backgrounds with a slight purple tint. |
| `--lpc-white` | `#FFFFFF` | Base background. |

Rules:

- The site should feel premium and restrained. Mostly white and near-black with purple as the dominant colour and gold used sparingly as a highlight.
- Dark sections (hero, stats, footer) should use `--lpc-purple-deep` or `--lpc-ink` with a subtle purple gradient or grain, not flat bright purple.
- Do not use gold for large areas. It should read as a thin accent line, a small eyebrow label, or a number in a stat block.
- Check every text and background pairing for WCAG AA contrast.

### Typography

- Display and headings: a refined serif with financial and editorial character. First choice is "Instrument Serif" or "Fraunces" from Google Fonts. Fallback to "Playfair Display".
- Body and UI: a clean geometric sans. First choice is "Inter". Fallback to system sans.
- Headings use tight letter spacing and generous size. Body text is 16 to 18px with comfortable line height (1.6).
- Use small uppercase eyebrow labels in gold or purple above section headings (for example "ANALYST PROGRAM", "SPEAKER SERIES").

### Look and feel references

Take cues from the layouts of institutional investor websites: large type, wide margins, full-bleed dark hero, logo walls, minimal decoration, confident copy. Think of how OMERS Ventures, Inovia Capital, or Novacap present themselves. Do not copy any of their assets or text. Avoid stock-photo clutter, bright gradients, glassmorphism, emoji, and anything that reads as a template.

### Motion

- Subtle fade-and-rise on scroll for section content.
- Gentle hover lift on cards.
- A slow, continuous logo marquee for partner firms.
- Respect `prefers-reduced-motion`.

### Logo

- Place logo files in `/public/brand/`. If none are provided, build a clean text wordmark: "LAURIER" in small uppercase sans above "Private Capital" in the serif, and a compact "LPC" monogram for the favicon and mobile nav.
- Provide light and dark versions of the logo.

---

## 4. Tech Stack

- Next.js (App Router) with TypeScript.
- Tailwind CSS with the palette above defined as theme tokens.
- Static export (`output: 'export'`) so the site can be deployed on Vercel, Netlify, or GitHub Pages with no server.
- No CMS. All editable content lives in `/content` as JSON or MDX files (see Content Management).
- Google Fonts loaded through `next/font`.
- Icons from `lucide-react`.
- No component library. Build components by hand so the design stays distinctive.
- Contact form: use a Formspree or Google Form embed. Do not build a backend.

---

## 5. Site Map and Page Requirements

### Global

- Sticky top nav: logo left, links right (About, Analyst Program, Events, Team, Partners, Join). A purple "Apply" button on the right. Collapses to a hamburger on mobile.
- Footer: logo, one-line mission, quick links, social icons (Instagram, LinkedIn, Email), "Wilfrid Laurier University, Waterloo, Ontario", copyright year, and a line noting LPC is a student organization at Laurier.
- Every page has a clear CTA near the bottom (Apply, Join, or Contact).

### Home (`/`)

1. Hero. Full-bleed dark purple section. Eyebrow: "Laurier Private Capital". Headline: "Waterloo's premier destination for private capital." Subline: one sentence about training the next generation of VC, PE, growth equity, and private credit investors. Two buttons: "Apply to the Analyst Program" (primary) and "Become a Member" (secondary, outline).
2. Stats bar. Three or four large numbers with gold accents. Use placeholders that the exec team fills in: analysts trained, speaker events hosted, partner firms, Instagram followers (currently about 1,650).
3. What We Do. Three cards for the three pillars: Analyst Program, Speaker Series, Community. Each with a short description and a "Learn more" link.
4. Partner logo marquee. Heading "Firms we've hosted and visited". Continuous scrolling row of firm names or logos. Store logos in `/public/partners/` and render text if a logo is missing.
5. Featured event or latest update. One highlighted card pulled from the events content file.
6. Testimonial or quote block. One or two short quotes from past analysts (placeholder text, clearly marked).
7. Final CTA. "Ready to start your private capital career?" with Apply and Join buttons.

### About (`/about`)

- Mission statement.
- Short history: founded as Laurier Venture Capital, rebranded to LPC in 2023 to cover the full private capital landscape.
- The four verticals explained in plain language: Venture Capital, Growth Equity, Private Equity, Private Credit. Small cards or a two-column list.
- Who it's for: students at Laurier and across the Waterloo ecosystem.
- CTA to the Analyst Program.

### Analyst Program (`/analyst-program`)

- Overview: a competitive, structured, term-long program.
- How it works, as a timeline: Application, Selection, Weekly Modules and Case Studies, Bi-weekly Expert Workshops, Industry Research Project, Venture Trek to Toronto.
- What you learn: sourcing, diligence, SaaS metrics and valuation, building an investment thesis, presenting to an investment committee, building your investor brand.
- Venture Trek section: analysts present their research directly to investment teams at real firms. Mention past hosts (Framework Venture Partners, Novacap, Klass Capital).
- Eligibility and timeline: placeholder fields for application open and close dates each term.
- FAQ accordion (5 to 7 questions, placeholder answers).
- Apply button linking to the current application form (stored in the site config file so it can be swapped each term).

### Events (`/events`)

- Upcoming events list (from content file). Each card: title, date, location, type (Fireside Panel, Lecture, Workshop, Case Competition, Social), short description, RSVP link.
- Past events section, grouped by term, with speaker firm names.
- Highlight recurring flagship events: term-end Fireside Panel, Investor's Summit pitch competition, Venture Trek.
- Empty state if there are no upcoming events: "New events are announced on Instagram first" with a follow link.

### Team (`/team`)

- Grid of executive cards: photo, name, role, program and year, LinkedIn link. Grouped by Presidents, VPs, Directors. All data from `/content/team.json`.
- Optional "Alumni" section at the bottom listing past leadership.
- Use a neutral placeholder avatar when no photo is provided.

### Partners (`/partners`)

- Logo grid of firms that have hosted, spoken, or sponsored.
- Short paragraph inviting firms to get involved: speak at an event, host a Venture Trek visit, recruit from the analyst pool, sponsor.
- "Partner with us" CTA linking to the contact page or a mailto link.

### Join (`/join`)

- Three paths, each as a card with a button:
  1. General Member (free, event announcements, job postings). Links to the General Member Sign Up form.
  2. Analyst Program (competitive, apply each term). Links to the current application form.
  3. Executive Team (Director and VP hiring, opens seasonally). Links to the hiring form when open, otherwise shows "Hiring is currently closed. Follow us on Instagram for the next round."
- Each path's link and open/closed status is controlled from `/content/site.json`.

### Contact (`/contact`)

- Email address (placeholder `info@laurierprivatecapital.com` until the exec team confirms the real one).
- Simple form (name, email, organization, message) using Formspree.
- Social links.

---

## 6. Content Management

Keep all text that changes term to term out of the components.

```
/content
  site.json         # nav labels, CTA links, form URLs, hiring open/closed flags, social handles, email
  home.json         # hero copy, stats, pillar cards, testimonials
  team.json         # exec list
  events.json       # upcoming and past events
  partners.json     # firm names, logo filenames, website URLs
  faq.json          # analyst program FAQ
```

Write a short `CONTENT_GUIDE.md` in the repo root explaining, in plain language, how a non-technical exec updates each file and redeploys. Assume the reader has never used GitHub.

---

## 7. SEO, Performance, Accessibility

- Unique title and meta description per page. Default OG image with the LPC wordmark on a dark purple background.
- Semantic HTML, one `h1` per page, skip-to-content link, visible focus states, alt text on every image.
- Lighthouse targets: 95+ on Performance, Accessibility, Best Practices, SEO.
- Images through `next/image`, served as WebP.
- Sitemap and robots.txt generated at build.
- Fully responsive. Test at 375px, 768px, 1024px, 1440px.

---

## 8. Build Order

1. Scaffold Next.js with TypeScript, Tailwind, and static export. Set up fonts and theme tokens.
2. Build the shared layout: nav, footer, container, section, button, card, eyebrow label.
3. Build the Home page end to end and get the visual language right before moving on.
4. Build the remaining pages in this order: Analyst Program, Join, About, Events, Team, Partners, Contact.
5. Wire all pages to the `/content` JSON files with placeholder data.
6. Add motion, then run accessibility and Lighthouse checks.
7. Write `CONTENT_GUIDE.md` and a short deployment section in this README.

---

## 9. Placeholders To Confirm With The Exec Team

Mark all of these clearly in the content files with `TODO:` so they are easy to find.

- Exact brand colours from the official LPC logo (if the logo differs from Laurier purple and gold, match the logo).
- Official logo files.
- Contact email and domain name.
- Current executive team names, roles, photos, and LinkedIn links.
- Stats for the home page (analysts trained, events hosted, partner firms).
- Analyst Program application dates and current form link.
- Whether Director and VP hiring is currently open.
- Upcoming events for the current term.
- Testimonial quotes from past analysts.
- Which partner firms have approved logo use. Use text names for any firm without approval.

---

## 10. Before You Finish

- Every link in the nav and footer works.
- No lorem ipsum. Placeholder copy should read as real copy with `TODO:` markers only in the content files.
- The site looks intentional and premium on mobile, not just desktop.
- Gold is used only as an accent.
- `npm run build` completes with a static export and no warnings.
- `CONTENT_GUIDE.md` exists and is written for a non-technical reader.

---

## 11. Deployment

The site is a fully static export, `npm run build` writes the finished site to the `out/` folder, which any static host can serve.

### Live setup: GitHub Pages + laurierprivatecapital.ca

The site is hosted on GitHub Pages and the domain is registered at Porkbun.

- Every push to the `main` branch runs `.github/workflows/deploy.yml`, which builds the site and publishes the `out/` folder. Edits made in the GitHub web editor count too. The site updates in about two minutes; progress shows under the repo's **Actions** tab.
- `public/CNAME` holds the custom domain. Do not delete it, or GitHub will drop the domain.
- Porkbun DNS points the domain at GitHub: four `A` records on the bare domain (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) and a `CNAME` record for `www` pointing to the GitHub Pages address (`<username>.github.io`).
- In the repo's **Settings → Pages**, Source is "GitHub Actions", the custom domain is laurierprivatecapital.ca, and "Enforce HTTPS" is on.

Other static hosts (Vercel, Netlify) also work: build command `npm run build`, publish directory `out`.

### Local development

```
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # production build + static export to out/
```

### After deploying

If the domain ever changes, update it in `public/CNAME`, plus `metadataBase` in `app/layout.tsx` and the `base` URL in `app/sitemap.ts` / `app/robots.ts`.
