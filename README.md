# Citizens Voices International: website

The official website of **Citizens Voices International (CVI)**, a nonprofit in Makurdi, Benue State, Nigeria. CVI helps young people get skills, opportunities and a voice in governance.

**Live site:** https://cvi-nu.vercel.app

![Citizens Voices International home page](docs/screenshots/cvi.png)

## Pages

Home · About · Programmes · Impact · Governance · Team · Get Involved · Contact

## Highlights

- All site content (mission, team, programmes, partners) lives in one typed file, [`lib/content.ts`](lib/content.ts), so updating the site doesn't mean editing page code.
- Reusable components: page heroes, stat grids, person and programme cards, and stacked-card galleries.
- Smooth scroll and entrance animations with Motion.
- A WhatsApp contact button, plus custom loading and error pages.

## Tech stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · Motion · Lucide / React Icons

## Run it locally

```bash
git clone https://github.com/MaryAMsendoo/cvi.git
cd cvi
npm install
npm run dev
```

Open http://localhost:3000.
