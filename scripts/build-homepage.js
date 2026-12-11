const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8").trim();
const sections = [
  "components/sections/hero.html",
  "components/sections/services.html",
  "components/sections/about.html",
  "components/sections/work.html",
  "components/sections/contact.html"
].map(read);

const output = [
  "<!DOCTYPE html>",
  '<html lang="en">',
  read("components/head.html"),
  "<body>",
  read("components/header.html"),
  '<main id="home">',
  ...sections,
  "</main>",
  read("components/footer.html"),
  '<script type="module" src="assets/js/main.js"></script>',
  "</body>",
  "</html>",
  ""
].join("\n");

fs.writeFileSync(path.join(root, "index.html"), output, "utf8");
console.log("Built index.html from reusable HTML components.");
