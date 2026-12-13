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
| arXiv link | https://arxiv.org/abs/2612.15872, written into `index.html` twice: the header button and the hero button, both labeled "Read our workshop proposal" |
| Submission deadline | The date box in `#cfp` (`.deadline` in `index.html`) and `DEADLINE` in `assets/js/main.js`, which drives the countdown (AoE = UTC−12). After the deadline the box turns gray |
| How to submit | Proposals are emailed to the address in `#cfp`; the same address is in `#contact` |
| Organizer photos | Square images in `assets/img/organizers/`. Photos of Wanda Pratt, Xuhai Xu, Zhan Zhang, and Zhihan Jiang come from their own pages (UW iSchool, orsonxu.com, webpage.pace.edu, zhihanjiang.com) |
| Hero title | Three `.hero-line` spans, one per line on tablets and up; phones let it wrap. `--title-fit` in `style.css` is the hero's width divided by the font size. The longest line needs 18.3, so 21.5 leaves it about 85% of the width. Measure again if the title changes |
| Figure 1 | `assets/img/figure1-2000.jpg` (the original image) and `figure1-1000.jpg` |
| Keynote and panel | Removed until confirmed. The last version with them is commit `de09c21` |
| Schedule | Removed until the program is final. The earlier version is in commit `a514344` |
| Proposal section and footer | Removed so the page ends with Contact. The last version with them is commit `d72d93f` |
| CSS or JS changes | Raise the `?v=` number on the `style.css` and `main.js` links in `index.html`, so browsers fetch the new files |

## Design notes

- Type: Archivo throughout. Headings use its wide axis (title 112%, section heads 108%) with open letter spacing.
- Header photo: "Downtown Pittsburgh from West Carson Street" by Jiuguang Wang, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PittsburghfromWestCarsonSt.jpg). It is resized to `assets/img/pittsburgh-{960,1600,2560}.jpg` and credited in small type at the bottom right of the hero (`.hero-credit`). The license requires the credit, so keep it while the photo stays.
- Page order and surfaces: hero photo, then About our workshop (navy: overview, Figure 1, and the five themes on one page), Call for proposals (white), If your paper is accepted (light gray), Organizers (white), FAQ (light gray), and Contact (navy), which ends the page.
- Motion:
  - The photo fades in and settles while the hero text rises in. On scroll, the photo (wider screens only) and the hero text move at different speeds, and each line of the title in turn changes from semibold white to regular light blue. `main.js` sets `--p` on the title, and the CSS does the rest.
  - Each section head rises while its three nodes link up. `main.js` copies the `#i-nodes` symbol into each head so its line and dots can animate.
  - Figure 1 wipes in from the left. Paragraphs, accepted-paper benefits, organizers, and FAQ items arrive one after another; their badges and photos pop in.
  - The five themes rise together, since they are parallel topics, not steps.
  - In the call, a highlighter sweeps across "We welcome 2–4 page position papers or case studies", and the deadline's calendar page flips down.
  - All of it is keyed to `html.js-motion`, which is set in `<head>` and skipped for visitors who prefer reduced motion. Without it, everything shows in its final state.
- The five theme badges use five hues in a fixed order (`--theme-1` to `--theme-5`), which pass color-vision-deficiency checks on the navy page. Their navy icons keep at least 4.7:1 contrast.
- The three stakeholder colors (patient orange, caregiver aqua, provider team blue) mark those roles in the section-head nodes and the logo. The submission deadline uses a separate, darker orange (`--deadline`) so it stands out with enough contrast on white.
