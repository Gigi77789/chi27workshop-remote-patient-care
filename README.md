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
| Submission deadline | The highlighted date under "Submission deadline" in `#cfp` (`#dates` in `index.html`). Deadlines are Anywhere on Earth (AoE = UTC−12) |
| How to submit | Proposals are emailed to the address in `#cfp` |
| Contact email | `#contact` shows the organizers' Google group, chi27remotecare@googlegroups.com. Keep the `<wbr>` after the @ so very narrow phones break the address there; the phone font size in `style.css` is tuned to this address's length |
| Organizer photos | Square images in `assets/img/organizers/`. Photos of Wanda Pratt, Xuhai Xu, Zhan Zhang, and Zhihan Jiang come from their own pages (UW iSchool, orsonxu.com, webpage.pace.edu, zhihanjiang.com) |
| Hero title | Three `.hero-line` spans, one per line on tablets and up; phones let it wrap. `--title-fit` in `style.css` is the hero's width divided by the font size. In Hubot Sans at 120% width the longest line needs 19.0, so 22.35 leaves it about 85% of the width. Measure again if the title or font changes |
| Display font | Hubot Sans for the hero title and section heads (`--font-display` in `style.css`); Archivo for everything else. To go back to Archivo, set `--font-display: var(--font)`, the hero title's `font-stretch` to 112%, and `--title-fit` to 21.5. Commit `be8bc70` is the last version in Archivo |
| Figure 1 | `assets/img/figure1-2000.jpg` (the original image) and `figure1-1000.jpg` |
| Keynote and panel | Removed until confirmed. The last version with them is commit `de09c21` |
| Schedule | Removed until the program is final. The earlier version is in commit `a514344` |
| Proposal section and footer | Removed so the page ends with Contact. The last version with them is commit `d72d93f` |
| CSS or JS changes | Raise the `?v=` number on the `style.css` and `main.js` links in `index.html`, so browsers fetch the new files |

## Design notes

- Type: Hubot Sans, an engineered, wide grotesque, for the hero title (120% width) and section heads (112%); Archivo for text, buttons, and small headings. Alternatives tried for the title on 2026-12-12: Sora, Saira, Space Grotesk, Unbounded, Geist, Red Hat Display, Encode Sans.
- Header photo: "Downtown Pittsburgh from West Carson Street" by Jiuguang Wang, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PittsburghfromWestCarsonSt.jpg). It is resized to `assets/img/pittsburgh-{960,1600,2560}.jpg` and credited in small type centered at the bottom of the hero (`.hero-credit`). The license requires the credit, so keep it while the photo stays.
- Page order and surfaces: hero photo, then About our workshop (navy: overview, Figure 1, and the five themes on one page), Call for proposals (white), If your paper is accepted (light gray), Organizers (white), FAQ (light gray), and Contact (navy), which ends the page.
- Motion:
  - The photo fades in and settles while the hero text rises in. On scroll, the photo (wider screens only) and the hero text move at different speeds, and each line of the title in turn changes from semibold white to regular light blue. `main.js` sets `--p` on the title, and the CSS does the rest.
  - Each section head rises while its three nodes link up. `main.js` copies the `#i-nodes` symbol into each head so its line and dots can animate.
  - Figure 1 wipes in from the left. Paragraphs, accepted-paper benefits, organizers, and FAQ items arrive one after another; their badges and photos pop in.
  - The five themes rise together, since they are parallel topics, not steps.
  - In the call, a highlighter sweeps across "We welcome 2–4 page position papers or case studies" and across the submission deadline.
  - All of it is keyed to `html.js-motion`, which is set in `<head>` and skipped for visitors who prefer reduced motion. Without it, everything shows in its final state.
- The five theme badges use five hues in a fixed order (`--theme-1` to `--theme-5`), which pass color-vision-deficiency checks on the navy page. Their navy icons keep at least 4.7:1 contrast.
- The three stakeholder colors (patient orange, caregiver aqua, provider team blue) mark those roles in the section-head nodes and the logo. The yellow highlighter (`--marker`) marks only what authors must not miss: the paper types and the submission deadline.
