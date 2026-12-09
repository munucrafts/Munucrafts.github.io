import { load } from "js-yaml";

export default function (eleventyConfig) {
  // Let data files be written in YAML (friendlier than JSON: no commas or quotes to break)
  eleventyConfig.addDataExtension("yaml,yml", (contents) => load(contents));

  // Files copied to the built site as-is
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // Tab bar: every page with a `tab:` in its front matter, sorted by `order:`
  eleventyConfig.addCollection("tabs", (api) =>
    api
      .getAll()
      .filter((p) => p.data.tab)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99))
  );

  // Blog posts: every .md file in src/content/blog, newest first
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/content/blog/*.md").sort((a, b) => b.date - a.date)
  );

  // Card pages: turn every .md file in src/content/<folder>/ into one card, sorted by `order`
  eleventyConfig.addFilter("cardItems", (all, folder) =>
    (all || [])
      .filter((i) => i.inputPath.replace(/\\/g, "/").includes(`/content/${folder}/`))
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999) || a.inputPath.localeCompare(b.inputPath))
      .map(({ data: d }) => ({
        title: d.title, tag: d.tag, color: d.color, icon: d.icon, subtitle: d.subtitle,
        desc: d.desc, thumbnail: d.thumbnail, images: d.images || [], features: d.features || [],
        chips: d.chips || [], link: d.link,
      }))
  );

  eleventyConfig.addFilter("pad2", (n) => String(n).padStart(2, "0"));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v).replace(/</g, "\\u003c"));
  eleventyConfig.addFilter("b64", (s) => Buffer.from(String(s)).toString("base64"));
  eleventyConfig.addFilter("postDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
