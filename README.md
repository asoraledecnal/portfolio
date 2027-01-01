# Portfolio

The portfolio site of Lance Edward Dela Rosa. Plain HTML, CSS and JavaScript, with no build step.

## Preview

    python3 -m http.server 8000

Then open http://localhost:8000.

## Change it

| To change | Edit |
|---|---|
| Text, projects and links | `index.html` |
| Colours and layout | `style.css`. Each project band sets its own colours at the top. |
| The alerts on the first screen | `main.js`. The first alert is in `index.html`. |
| Screenshots | `assets/img/` |

To add a project, copy one `<section class="band ...">` in `index.html` and give it a colour line in `style.css`.

## Publish

The site works on GitHub Pages: **Settings > Pages > Deploy from a branch > main, / (root)**. On a free account the
repository must be public. The address is then https://asoraledecnal.github.io/portfolio/.

## Credits

- The screenshots show sample data. They come from the repository of each project.
- Dorm and company data in the screenshots: © OpenStreetMap contributors.
- Font: Archivo, under the SIL Open Font License (`assets/fonts/OFL.txt`).
