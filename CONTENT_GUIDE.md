# LPC Website Content Guide

This guide is for the LPC exec team. You do not need to know how to code. Every piece of text that changes term to term lives in a few simple files, and you can edit them from your web browser.

## The one idea to understand

The website's words live in the folder called `content`. Each file in it is a plain text file in a format called JSON. You change the words between the quotation marks, save, and the site rebuilds itself with your new words. **Never delete the quotation marks, colons, commas, or brackets, only change the text inside the quotes.**

Anything marked `TODO:` is a placeholder waiting for you. Search each file for `TODO` and replace those first.

## How to edit a file (no coding tools needed)

1. Go to the site's repository on **github.com** (ask the outgoing exec team for the link and to add your GitHub account as a collaborator, creating a GitHub account is free).
2. Click into the `content` folder, then click the file you want to change (for example `team.json`).
3. Click the **pencil icon** (top right of the file view) to edit.
4. Change the text inside the quotation marks.
5. Scroll down, write a short note like "added winter events", and click **Commit changes**.

That's it. GitHub notices the change and republishes the live site at laurierprivatecapital.ca automatically in about two minutes. You can watch it under the repo's **Actions** tab (a green check means it is live).

**Worried about breaking something?** Before committing, paste the whole file into https://jsonlint.com and click Validate. If it says the JSON is valid, you're safe.

## What each file controls

### `content/site.json`, links, email, open/closed switches
The most important file. It holds:
- The contact **email** address.
- The **form links**: general member sign-up, the analyst application, director hiring, and the contact-form endpoint (`contactEndpoint`, which contains the email address submissions go to).
- The **switches**: `analystApplicationsOpen` and `execHiringOpen`. Set them to `true` when applications are open and `false` when they're closed (no quotes around true/false). The Join page and Analyst Program page update automatically, buttons appear when open, and a "follow us on Instagram" notice appears when closed.
- The current term's **application open and close dates**, plus `currentTerm` and `nextIntake`. When applications are closed, the Analyst Program page shows the next intake term instead of dates, and every Apply button on the site switches to a Join or Explore button automatically.

**Each term:** paste the new analyst application form URL into `analystApplication`, update the dates, and flip the switches.

### `content/home.json`, the home page
Hero headline, the four big **stats** (update these each term), and the three pillar cards.


### `content/team.json`, the team page and individual profile pages
One entry per exec, grouped into Presidents, Vice Presidents, Investments Team, and Directors. Each person has:
- `name`, `role`, `program` (e.g. "BBA, 3rd Year"), `linkedin` (full URL, or `""`).
- `slug`: the web address of their profile page, e.g. `jane-smith` gives `/team/jane-smith`. Lowercase letters and hyphens only; must be unique.
- `bio`: their 2-3 sentence bio, written in the first person. Leave as `""` if they haven't sent one, the profile page simply shows their role and program.
- `photo`: the filename of their headshot in the `public/team` folder, e.g. `jane-smith.jpg`. Leave as `""` to show a placeholder with their initials.

**Adding a new exec:** copy an existing person's block (from `{` to `}`), paste it into the right group, and edit every field. Give them a new unique `slug`.

**Photos:** upload a roughly square headshot to `public/team` (on GitHub: open the folder → **Add file** → **Upload files**). Keep files under about 300 KB, if a phone photo is huge, resize it first (Preview on Mac: Tools → Adjust Size, width 1000). Name the file to match the person's slug.

**Each year:** update `program` years for everyone, move departing execs into the `alumni` list (and set `show` to `true` there to display it), and add the incoming team.

### `content/partners.json`, firm names and logos
The list of firms shown in the marquee on the home page and the grid on the Partners page. Each firm has a `name`, a `url` (the firm's website), a `logo` filename from the `public/partners` folder, and a `verified` note recording the evidence that LPC actually worked with them (an event, a Venture Trek visit, a speaker). Keep that note updated when you add a firm, so future execs know why it is on the wall.

**Logos:** if a firm has not approved logo use, set its `logo` to `""` and the name appears as styled text instead. To add a logo, upload an SVG or PNG to `public/partners` (dark-on-transparent works best on the white site) and put the filename in `logo`. The grid and marquee size every logo to the same height automatically.

### `content/placements.json`: where members have gone
The Placements section on the home page. Groups (Venture Capital, Private Equity, and so on) each hold a list of firm names. Add a firm by copying a `{ "name": ..., "logo": "" }` line. If a firm's logo is available, upload it to `public/placements` and put the filename in `logo`; otherwise the name is shown in the serif typeface. Any placement firm that is not already a partner also appears in the scrolling logo strip on the home page automatically.

### `content/faq.json`, Analyst Program questions
The questions and answers in the FAQ accordion. Review them once per year.

## Other things you might need

- **Contact form:** submissions are emailed to the address inside `contactEndpoint` in `site.json` (currently lpc@lazsoc.ca) through FormSubmit, with no account needed. The first ever submission sends a one-time activation email to that inbox; click the link once and every later message arrives normally. To change the destination, swap the email in the URL.
- **Logo files:** when official logo files exist, put them in `public/brand`.
- **Anything structural** (new pages, layout, colours): that's a code change, find a technical exec or ask the person who set the site up.

## The golden rules

1. Only change text **inside** quotation marks (plus the `true`/`false` switches).
2. Keep the commas and brackets exactly as they are.
3. When in doubt, validate at jsonlint.com before committing.
4. Search for `TODO` at the start of each term.
