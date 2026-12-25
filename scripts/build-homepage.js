const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8").trim();
const head = read("components/head.html");
const header = read("components/header.html");
const hero = read("components/sections/hero.html");
const services = read("components/sections/services.html");
const about = read("components/sections/about.html");
const work = read("components/sections/work.html");
const knowledge = read("components/sections/knowledge.html");
const contact = read("components/sections/contact.html");
const footer = read("components/footer.html");
const output = [
  "<!DOCTYPE html>", '<html lang="en">', head, header,
  '<main id="home">', hero, services, about, work, knowledge, contact, "</main>",
  footer, '<script type="module" src="assets/js/main.js"></script>',
  "</body>", "</html>", ""
].join("\n");
fs.writeFileSync(path.join(root, "index.html"), output, "utf8");
console.log("Built crawlable homepage with all primary content present in the initial HTML.");
