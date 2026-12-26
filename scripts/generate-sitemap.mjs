import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve(process.argv[2] ?? ".output/public");
const sitemapPath = path.join(outputDirectory, "sitemap.xml");
const assetExtension =
  /\.(?:avif|cjs|css|eot|gif|ico|jpe?g|js|json|map|mjs|pdf|png|svg|txt|ttf|webp|woff2?|xml)$/i;

function getAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));

  return match?.[1] ?? match?.[2] ?? match?.[3] ?? "";
}

function getCanonical(html) {
  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    if (getAttribute(tag, "rel").toLowerCase().split(/\s+/).includes("canonical")) {
      return getAttribute(tag, "href");
    }
  }

  return "";
}

function isNoindex(html) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const name = getAttribute(tag, "name").toLowerCase();
    const content = getAttribute(tag, "content").toLowerCase();

    if (
      ["robots", "googlebot", "bingbot"].includes(name) &&
      content.split(/[\s,]+/).some((directive) => ["noindex", "none"].includes(directive))
    ) {
      return true;
    }
  }

  return false;
}

async function findHtmlPages(directory) {
  const pages = [];

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      pages.push(...(await findHtmlPages(entryPath)));
    } else if (entry.isFile() && entry.name === "index.html") {
      pages.push(entryPath);
    }
  }

  return pages;
}

const homePagePath = path.join(outputDirectory, "index.html");
const homeHtml = await readFile(homePagePath, "utf8");
const homeCanonical = getCanonical(homeHtml);
let canonicalOrigin;

try {
  const homeUrl = new URL(homeCanonical);
  if (homeUrl.protocol !== "https:" || homeUrl.pathname !== "/" || homeUrl.search || homeUrl.hash) {
    throw new Error("Homepage canonical must be a root HTTPS URL.");
  }
  canonicalOrigin = homeUrl.origin;
} catch (error) {
  throw new Error(`Invalid homepage canonical URL: ${homeCanonical}`, { cause: error });
}

const urls = new Set();
for (const pagePath of await findHtmlPages(outputDirectory)) {
  const html = await readFile(pagePath, "utf8");
  if (isNoindex(html)) continue;

  const canonical = getCanonical(html);
  if (!canonical) continue;

  let url;
  try {
    url = new URL(canonical);
  } catch {
    continue;
  }

  if (
    url.protocol !== "https:" ||
    url.origin !== canonicalOrigin ||
    url.search ||
    url.hash ||
    assetExtension.test(url.pathname)
  ) {
    continue;
  }

  urls.add(url.href);
}

if (urls.size === 0) {
  throw new Error(`No indexable canonical URLs found in ${outputDirectory}`);
}

const locations = [...urls].sort((a, b) => {
  if (a === `${canonicalOrigin}/`) return -1;
  if (b === `${canonicalOrigin}/`) return 1;
  return a.localeCompare(b);
});
const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...locations.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

await writeFile(sitemapPath, xml);
console.log(`Generated sitemap with ${locations.length} canonical URLs: ${sitemapPath}`);
