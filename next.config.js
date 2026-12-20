const withNextra = require("nextra")({
  latex: true,
  theme: "nextra-theme-docs",
  themeConfig: "./theme.config.tsx",
  latex: true,
});

// Hosted on GitHub Pages as a project site:
// https://icsl-jeon.github.io/web-page/  -> basePath is required so that
// Next.js assets, routing and next/image URLs resolve under the subpath.
// next/image must be unoptimized for a static export (no image server).
module.exports = withNextra({
  basePath: "/web-page",
  trailingSlash: true,
  images: { unoptimized: true },
});
