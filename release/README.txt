Interview Bench
===============

Browsers do not run this app when index.html is opened directly from the disk
(a file:// address shows an empty page). Start it with a small local web server:

  Windows:        double-click start.cmd
  macOS / Linux:  run ./start.sh
  Any system:     node start.mjs

Then open http://localhost:4200 (it opens by itself). Keep the window open
while you use the app. Another port: node start.mjs 4300

Only Node.js is needed: https://nodejs.org

Other ways to serve the folder work too, for example:
  npx http-server -p 4200
  python -m http.server 4200

To put it online, copy all files to any static web host (GitHub Pages, nginx, ...).
version.json tells which version this is.
