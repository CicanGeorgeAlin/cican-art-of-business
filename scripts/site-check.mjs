import { readFileSync, existsSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const html = read("index.html");
const project = read("transformation-project.html");
const css = read("assets/css/style.css");
const js = read("assets/js/main.js");
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
const checks = [];
const check = (name, ok) => checks.push({ name, passed: Boolean(ok) });

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
const anchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]);
const assets = [...html.matchAll(/(?:src|href)="((?:assets\/)[^"]+)"/g)].map((match) => match[1]);

check("Valid HTML document, language and page title", /^<!doctype html>/i.test(html.trim()) && /<html lang="en">/.test(html) && /<title>CICAN ART OF BUSINESS/.test(html));
check("Monochrome identity and core creative message", css.includes("--ink:#111") && css.includes("--paper:#fff") && html.includes("ONE PHOTO. A WORLD OF DETAIL."));
check("Four gallery images and accessible gallery controls exist", ["cican-gallery-01.webp", "cican-gallery-02.webp", "cican-gallery-03.webp", "cican-gallery-04.webp"].every((name) => html.includes(name)) && html.includes("gallery-prev") && html.includes("gallery-next") && js.includes("gallery-dot"));
check("All six social profiles are linked", ["https://youtube.com/@cican_art_of_business", "https://www.tiktok.com/@cican_art_of_business", "https://www.instagram.com/cican_art_of_business/", "https://www.facebook.com/share/1DRyA9Q1Ja/", "https://x.com/CicanArt", "https://www.linkedin.com/in/george-cican/"].every((url) => html.includes(url)));
check("Founder email and phone are actionable", html.includes("mailto:george.cican@gmail.com") && html.includes("tel:+353894872112"));
check("Mobile navigation hooks are preserved", js.includes('querySelector(".menu-toggle")') && js.includes('querySelector(".primary-nav")') && js.includes("event.key === \"Escape\""));
check("Responsive layouts and reduced-motion support exist", css.includes("@media(max-width:760px)") && css.includes("@media(max-width:560px)") && css.includes("prefers-reduced-motion:reduce"));
check("No duplicate homepage IDs or broken in-page anchors", new Set(ids).size === ids.length && anchors.every((id) => ids.includes(id)));
check("Referenced homepage assets exist", assets.every((path) => existsSync(path)));
check("External links opened in new tabs use safe rel attributes", [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].every((match) => /rel="[^"]*noopener[^"]*"/.test(match[0])));
check("Sitemap and robots retain the canonical site", sitemap.includes("https://cicangeorgealin.github.io/cican-art-of-business/") && robots.includes("sitemap.xml"));
check("Expanded value, accessibility, formats and global mission sections exist", ["value", "accessibility", "formats", "mission"].every((id) => html.includes('id="' + id + '"')));
check("Colour-vision language avoids claiming line art is an automatic fix", html.includes("does not automatically make every image accessible") && html.includes("avoid relying on colour alone"));
check("Tactile graphics and Braille are correctly distinguished", html.includes("Braille is a writing system") && html.includes("raised-line tactile graphic"));
check("One-billion audience goal is described as an ambition", html.includes("1 BILLION") && html.includes("not a current audience figure or a promise"));
check("Transformation Project homepage section and dedicated page are linked", html.includes('id="transformation-project"') && html.includes("transformation-project.html") && project.includes("ONE PHOTO.") && project.includes("A WORLD OF DETAIL."));
check("Transformation episode covers all six editorial steps", ["Meet the photograph", "Watch the transformation", "Look closer", "Make it personal", "Explore accessibility", "Invite the community"].every((phrase) => project.includes(phrase)));
check("Transformation page preserves consent and accessibility safeguards", project.includes("obtain the necessary permissions") && project.includes("testing with intended users") && project.includes("never assume consent"));
check("Transformation page social links are safe", [...project.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].every((match) => /rel="[^"]*noopener[^"]*"/.test(match[0])));
check("Transformation page is included in sitemap", sitemap.includes("transformation-project.html"));

for (const result of checks) {
  console.log((result.passed ? "PASS" : "FAIL") + " — " + result.name);
}
console.log("\n" + checks.filter((result) => result.passed).length + "/" + checks.length + " checks passed.");
if (checks.some((result) => !result.passed)) process.exitCode = 1;
