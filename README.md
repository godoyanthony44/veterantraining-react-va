# Veteran Training React VA Header Build

This build updates the app to use a VA.gov/VHA-style masthead, white functional homepage, browser-based resume learning, course catalog, course pages, embedded YouTube modules, external VA resource links, and lesson-level progress tracking in localStorage.

## Run

Use Node 20 or 22 if possible.

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## Notes

- Progress is saved in browser localStorage under `vt-progress` and `vt-last-course`.
- The header is a visual prototype inspired by VA/VHA public website patterns.
- External links point to public VA resources and original VeteranTraining course pages where available.
