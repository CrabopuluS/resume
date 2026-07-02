# Resume — Ruslan Mirvelov

Interactive resume site: editable right in the browser, exports an ATS-friendly
PDF (real selectable text, not an image). Vanilla HTML/CSS/JS, no build step,
no dependencies.

**Live:** https://crabopulus.github.io/resume/

## Features

- **EN / RU** — two independent content sets, switchable in one click.
- **Variants** — keep several tailored versions of the resume (per vacancy),
  duplicate and tweak in seconds. Stored in your browser's localStorage.
- **Edit mode** — click *Edit* and change any text in place; add/remove
  bullets, positions, skills, contacts. Autosaved locally.
- **PDF export** — *PDF* button prints the sheet with a dedicated A4 print
  stylesheet; save as PDF from the browser dialog. The result is
  text-based and parses cleanly in ATS systems.
- **Export / Import** — back up all variants as JSON or move them between
  browsers.
- **data.js export** — download the current data as `data.js`; replace the
  repo file and push to update the published defaults.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```
python -m http.server 8123
```

## Notes

Visitor edits never touch the published site — everything stays in their own
localStorage. The published content is whatever is committed in `data.js`.
