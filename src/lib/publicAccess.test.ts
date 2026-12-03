import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const publicFile = (path: string) => resolve(process.cwd(), "public", path);

describe("Public crawl access", () => {
  it("disallows candidate session paths for every crawler", () => {
    const robots = readFileSync(publicFile("robots.txt"), "utf8");
    const wildcardGroup = robots.split(/User-agent:\s*/i).find((group) => group.startsWith("*\n"));
    expect(wildcardGroup?.split("\n")).toContain("Disallow: /session/");
  });

  it("does not expose candidate session URLs in the sitemap", () => {
    const sitemap = readFileSync(publicFile("sitemap.xml"), "utf8");
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
    expect(urls.length).toBeGreaterThan(0);
    expect(urls.filter((url) => url.pathname.startsWith("/session/"))).toEqual([]);
  });

  it.each(["docs/export-api.md", "docs/migration-v2.md"])("does not serve the private document %s", (path) => {
    expect(existsSync(publicFile(path))).toBe(false);
  });
});