import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readFile, writeFile } from "node:fs/promises";

const LASTMOD = "2026-12-09";

function sitemapXml() {
  return {
    name: "sitemap-xml",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const source = new URL("./sitemap-0.xml", dir);
        const raw = await readFile(source, "utf8");
        if (!raw.includes("<urlset") || !raw.includes("<lastmod>")) {
          throw new Error("Expected sitemap-0.xml to be a urlset with lastmod");
        }
        const xml = raw.replaceAll(/<lastmod>[^<]+<\/lastmod>/g, `<lastmod>${LASTMOD}</lastmod>`);
        await writeFile(source, xml);
        await writeFile(new URL("./sitemap.xml", dir), xml);
      },
    },
  };
}

export default defineConfig({
  site: "https://neromarquina.com",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      serialize(item) {
        item.lastmod = LASTMOD;
        return item;
      },
    }),
    sitemapXml(),
  ],
});
