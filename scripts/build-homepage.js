const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8").trim();
const head = read("components/head.html");
const header = read("components/header.html");
const hero = read("components/sections/hero.html");
const directory = read("components/sections/home-directory.html");
const footer = read("components/footer.html");
const output = [
  "<!DOCTYPE html>", '<html lang="en">', head, header,
  '<main id="home">', hero, directory, "</main>",
  footer, '<script type="module" src="/assets/js/main.js"></script>',
  '<script defer src="/assets/js/cookie-consent.js"></script>',
  "</body>", "</html>", ""
].join("\n");
fs.writeFileSync(path.join(root, "index.html"), output, "utf8");
console.log("Built lightweight homepage shell linking to the dedicated website pages.");
