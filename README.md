# Commishly website

The homepage at getcommishly.com. It is a plain static site with no build step and no dependencies.

- `public/index.html`: the page
- `public/motion.js`: the two homepage animations. Edit names, rows and speeds in `MOTION` at the top.
- `public/sample.js`: the made-up sample month
- `vercel.json`: serves `public/` as it is

To view it locally, run `python3 -m http.server 3001 -d public` and open http://localhost:3001.

Vercel publishes every change to `main`. Other branches get a preview.
