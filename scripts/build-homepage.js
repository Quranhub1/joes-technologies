const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const head = fs.readFileSync(path.join(root, "components/head.html"), "utf8")
  .split(/\r?\n/)
  .join("\n")
  .trim();

const output = [
  "<!DOCTYPE html>",
  '<html lang="en">',
  head,
  "<body>",
  '<div id="site-header"></div>',
  '<main id="home">',
  '  <div id="hero-section"></div>',
  '  <div id="services-section"></div>',
  '  <div id="about-section"></div>',
  '  <div id="work-section"></div>',
  '  <div id="contact-section"></div>',
  "</main>",
  '<div id="site-footer"></div>',
  '<script type="module" src="assets/js/modules/section-loader.js"></script>',
  "</body>",
  "</html>",
  ""
].join("\n");

fs.writeFileSync(path.join(root, "index.html"), output, "utf8");
console.log("Built lightweight index.html with separately loaded homepage sections.");
