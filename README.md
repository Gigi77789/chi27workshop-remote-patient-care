# CHI 2027 Workshop website

**A Multimodal Interaction Design Agenda for Future Remote Patient Care Technologies**
ACM CHI 2027 Workshop, May 10–14, 2027, Pittsburgh, PA, USA

A static, single-page site with no build step: `index.html`, `assets/css/style.css`, and `assets/js/main.js`. Its layout follows the [CHI 2026 Human-Agent Collaboration workshop site](https://chi26workshop-human-agent-collaboration.hailab.io/).

Live site: https://gigi77789.github.io/chi27workshop-remote-patient-care/

## Publish

GitHub Pages serves the `main` branch as is. Push to `main` and the live site updates within a minute or two.

## Preview locally

```bash
python3 -m http.server 8801 --bind 127.0.0.1 --directory ~/chi27workshop-remote-patient-care
```

Then open http://localhost:8801/.

## Common updates

| What | Where |
| --- | --- |
| arXiv link | https://arxiv.org/abs/2612.15872, written into `index.html` (header button, hero, proposal section, footer) |
| Submission deadline countdown | `DEADLINE` in `assets/js/main.js` (AoE = UTC−12) |
| How to submit | Proposals are emailed to the address in `#cfp`; the same address is in `#contact` |
| Keynote speaker, panelists | `#speakers` in `index.html`. The keynote says "To be announced" and the panelists are marked tentative |
| Organizer or panelist photos | Add a square image to `assets/img/organizers/` and replace that person's `<span class="avatar">` initials with `<img class="avatar" src="…" alt="" width="160" height="160">` |
| Figure 1 | `assets/img/figure1-2000.jpg` (the original image) and `figure1-1000.jpg` |
| Schedule | Removed until the program is final. The earlier version is in commit `a514344` |
| CSS or JS changes | Raise the `?v=` number on the `style.css` and `main.js` links in `index.html`, so browsers fetch the new files |

## Design notes

- Type: Archivo throughout. Headings use its wide axis (title 112%, section heads 108%) with open letter spacing.
- Header photo: "Downtown Pittsburgh from West Carson Street" by Jiuguang Wang, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PittsburghfromWestCarsonSt.jpg). It is resized to `assets/img/pittsburgh-{960,1600,2560}.jpg` and credited in the footer. Keep the credit if the photo stays.
- Motion:
  - The photo fades in and settles while the hero text rises in, and the photo drifts slower than the page on wider screens.
  - The bottom half of the hero fades into the navy of the About section, so the photo has no hard edge.
  - Further down, the line through the five themes draws node by node, and the accepted-paper benefits, speakers, and organizers arrive in order.
  - All of it is keyed to `html.js-motion`, which is set in `<head>` and skipped for visitors who prefer reduced motion.
- The three stakeholder colors (patient orange, caregiver aqua, provider team blue) are categorical slots that pass color-vision-deficiency checks on both the navy and white surfaces. Use them only to mark those three roles. The submission deadline uses a separate, darker orange (`--deadline`) so it stands out with enough contrast.
- The DOI (10.1145/3856832.3871988) does not resolve until the CHI 2027 proceedings are published.
