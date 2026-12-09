// Astro static output config for freeengineeringtools.com
// Static, frontend-only: no server functions, no backend.
export default {
  site: "https://freeengineeringtools.com",
  // All calculations execute in the visitor's browser.
  // Reference data lives in static files under src/assets/references/.
  output: "static",
  build: {
    // Pre-rendered, indexable HTML pages for every calculator.
    // Responsive layout: 4-col desktop, 2 tablet, 1 narrow. No horizontal scroll.
  },
};