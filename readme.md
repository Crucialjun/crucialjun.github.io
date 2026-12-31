# crucialjun.github.io

Portfolio of Nicholas Otieno, full stack software engineer. Live at <https://crucialjun.github.io/>.

Plain HTML, CSS and JavaScript, served by GitHub Pages. There is no build step.

## Run locally

```bash
git clone https://github.com/Crucialjun/crucialjun.github.io.git
cd crucialjun.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Layout

- `index.html`: all page content
- `css/styles.css`: styles. Each app's band colours are set in its own class, such as `.sternpay`
- `js/scripts.js`: theme toggle, current nav link and contact form
- `assets/work/`: app screens in AVIF and WebP
- `assets/fonts/`: Archivo, under the SIL Open Font License
