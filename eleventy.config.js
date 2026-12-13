export default function (eleventyConfig) {
  // ── Passthrough copies ──────────────────────────────────────────────────
  if (process.env.BUILD_TYPE !== 'state') {
    // Copy contents of public/ folder to root of _site/
    eleventyConfig.addPassthroughCopy({ "public": "/" });
    // Copy existing CSS from styles/ into _site/css/
    eleventyConfig.addPassthroughCopy({ "styles/globals.css": "css/globals.css" });
  }

  // ── Nunjucks options ────────────────────────────────────────────────────
  eleventyConfig.setNunjucksEnvironmentOptions({
    trimBlocks: true,
    lstripBlocks: true,
  });

  // ── Watch targets (for --serve / dev mode) ──────────────────────────────
  eleventyConfig.addWatchTarget("styles/");
  eleventyConfig.addWatchTarget("data/");

  // ── Conditional Ignores for Segmented Build ─────────────────────────────
  if (process.env.BUILD_TYPE === 'base') {
    eleventyConfig.ignores.add("src/states/**/*");
    eleventyConfig.ignores.add("src/cities/**/*");
  } else if (process.env.BUILD_TYPE === 'state') {
    eleventyConfig.ignores.add("src/*.njk");
    eleventyConfig.ignores.add("src/services/**/*");
  }

  // ── Custom Image Pool Filter ────────────────────────────────────────────
  eleventyConfig.addFilter("heroImage", function(seedString) {
    const images = [
      "/assets/images/hero-plumbing.webp",
      "/assets/images/drain-cleaning.webp",
      "/assets/images/hydro-jetting.webp",
      "/assets/images/leak-detection.webp",
      "/assets/images/sewer-line-repair.webp"
    ];
    let hash = 0;
    for (let i = 0; i < seedString.length; i++) {
      hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % images.length;
    return images[index];
  });

  // ── HTML Minification ───────────────────────────────────────────────────
  eleventyConfig.addTransform("htmlmin", async function(content, outputPath) {
    if (outputPath && outputPath.endsWith(".html")) {
      const { minify } = await import("html-minifier-terser");
      let minified = await minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
        decodeEntities: true
      });
      // Replace any remaining double-escaped &amp;amp; with &amp;
      minified = minified.replace(/&amp;amp;/g, '&amp;');
      return minified;
    }
    return content;
  });

  // ── Directory config ────────────────────────────────────────────────────
  return {
    dir: {
      input: "src",
      // Local previews include only one state. Keep them out of production.
      output: process.env.BUILD_TYPE ? "_site" : "_preview",
      includes: "_includes",
      data: "_data",
    },
    templateFormats: ["njk", "html", "11ty.js"],
    htmlTemplateEngine: "njk",
  };
}
