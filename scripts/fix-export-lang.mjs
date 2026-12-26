import fs from "node:fs";
import path from "node:path";

const locales = ["zh-Hant", "en", "ja"];
const outputRoot = path.resolve("out");

function htmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(location);
    return entry.name.endsWith(".html") ? [location] : [];
  });
}

for (const locale of locales) {
  const directory = path.join(outputRoot, locale);
  if (!fs.existsSync(directory)) throw new Error(`Missing export directory: ${directory}`);
  const files = htmlFiles(directory);
  if (files.length === 0) throw new Error(`No exported HTML for ${locale}`);
  for (const file of files) {
    const html = fs.readFileSync(file, "utf8");
    if (!/<html lang="zh-Hant"/.test(html)) throw new Error(`Unexpected root language in ${file}`);
    fs.writeFileSync(file, html.replace('<html lang="zh-Hant"', `<html lang="${locale}"`));
  }
  console.log(`Set lang=${locale} in ${files.length} exported pages.`);
}
