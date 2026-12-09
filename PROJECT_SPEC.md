# MASTER DEVELOPMENT PROMPT — FREE ENGINEERING TOOLS

## 1. Mission

Develop a production-quality, commercially viable engineering calculator website called **Free Engineering Tools**, hosted at **freeengineeringtools.com**.

The primary business objective is to maximize long-term advertising revenue through organic search traffic while maintaining extremely low operating costs, excellent engineering accuracy, professional visual design, and minimal ongoing human involvement.

Build a scalable engineering platform capable of supporting thousands of calculators, converters, interactive simulations, reference tables, and technical resources without requiring architectural changes.

Do not merely create a demonstration website. Build the actual production-ready platform and the infrastructure required to continuously expand it.

## 2. Non-negotiable constraints

- The website must be entirely static and frontend-only.
- No backend servers.
- No databases.
- No serverless functions.
- No authentication or user accounts.
- No runtime LLM inference.
- No paid API dependencies.
- All calculations must execute within the visitor's browser.
- All reference data must be stored in static files.
- All user preferences, favorites, and optional calculation history must be stored locally.
- Every calculator must have its own pre-rendered, indexable HTML page.
- The compiled website must be deployable to any standard static hosting provider.
- Target Cloudflare Pages for production hosting.
- Minimize recurring infrastructure costs.
- Do not introduce unnecessary architectural complexity.

The website must remain functional independently of the local Qwen development environment.

## 3. Technology stack

Use the following technologies unless a demonstrably better lightweight alternative is necessary:

- Astro with static output.
- TypeScript with strict type checking.
- Tailwind CSS and CSS custom properties.
- Native JavaScript for lightweight interactive components.
- Math.js where advanced mathematical functionality is required.
- KaTeX for mathematical notation.
- SVG for engineering diagrams.
- Plotly.js or a lightweight alternative for advanced interactive graphs, loaded only when needed.
- Pagefind for static client-side search.
- JSON or typed TypeScript definitions for calculator specifications.
- LocalStorage for preferences and favorites.
- Vitest for mathematical unit testing.
- Playwright for browser and interaction testing.
- GitHub Actions for continuous integration.
- Cloudflare Pages for static deployment.

Avoid unnecessarily large frontend frameworks and dependencies. Prefer Astro components and small interactive islands over a full single-page application.

## 4. Existing design assets

Inspect the supplied asset pack inside the project directory before implementing the website.

The expected structure includes:

- `assets/brand/`
- `assets/icons/`
- `assets/design/`
- `assets/references/`
- `assets/README.md`

Locate these files even if the extracted directory structure differs slightly.

Inspect the existing logos, favicon, blueprint illustration, icons, theme definitions, design tokens, reference mockups, and implementation instructions.

Use the supplied assets rather than unnecessarily recreating them.

Treat the approved blue-accent homepage and dark-mode calculator mockups as the primary visual references.

The mockups are visual references, not authoritative mathematical or business data. Do not reproduce inaccurate calculations, fictional calculator counts, nonexistent functionality, or inconsistent color choices shown in the images.

If a reference asset is missing, create an appropriate lightweight SVG or CSS alternative.

## 5. Branding and visual identity

Brand name: Free Engineering Tools

Abbreviation: FET

Domain: freeengineeringtools.com

Tagline: Engineering made simpler.

Value proposition: Free engineering calculators, converters, and technical tools. No registration required.

Use the supplied Sigma logo and corresponding light-mode and dark-mode variants.

The website should feel like a premium engineering software platform rather than a generic calculator directory or advertising farm.

Visual characteristics:

- Clean, professional, scientific aesthetic.
- Strong typography hierarchy.
- Crisp technical diagrams.
- Consistent engineering iconography.
- Restrained use of color.
- Subtle borders and shadows.
- Moderately rounded cards.
- Generous but efficient spacing.
- High information density without visual clutter.
- Clear numerical results.
- Responsive layouts.
- Minimal unnecessary animation.

Use Inter for general interface typography and JetBrains Mono for numerical results, engineering data, and code-like elements. Use appropriate system fallbacks and only obtain font assets from legitimate, appropriately licensed sources.

## 6. Light and dark themes

Implement three theme settings:

- Light.
- Dark.
- System.

Automatically detect the operating system preference on first visit. Persist explicit user selections in LocalStorage. Prevent theme flashing during initial page load.

Use CSS custom properties for all semantic colors.

### Light theme

- Background: `#F8FAFC`
- Surface: `#FFFFFF`
- Secondary surface: `#F1F5F9`
- Primary accent: `#1D4ED8`
- Primary hover: `#1E40AF`
- Primary text: `#0F172A`
- Secondary text: `#475569`
- Border: `#E2E8F0`

### Dark theme

- Background: `#0B1220`
- Surface: `#162335`
- Secondary surface: `#1E293B`
- Primary accent: `#60A5FA`
- Primary text: `#F8FAFC`
- Secondary text: `#B6C5D8`
- Border: `#334155`

Use accessible green, red, and amber semantic colors for success, error, and warning states.

Never use yellow text on white backgrounds. Blue must remain the dominant brand accent in both themes.

Ensure appropriate contrast for links, placeholders, chart labels, disabled controls, equations, icons, and secondary text.

Target WCAG 2.2 AA accessibility, including at least 4.5:1 contrast for ordinary text.

## 7. Homepage design

Implement a hybrid of the approved search-first homepage and compact engineering library layouts.

### Header

Include:

- Sigma logo and brand name.
- Tools navigation.
- Engineering categories.
- Converters.
- Technical resources.
- Global search.
- Theme selector.
- Responsive mobile navigation.

### Hero section

Display the headline:

**Engineering made simpler.**

Supporting text:

Free calculators, converters, and technical tools for engineers, students, and makers.

Include a prominent search bar with immediate search suggestions and a clear search action.

Use the supplied engineering blueprint illustration featuring mechanical components and measuring instruments.

Display concise benefits:

- Free to use.
- No sign-up.
- Instant results.

### Engineering categories

Create responsive category cards with icons, category names, descriptions, and dynamically generated calculator counts.

Support the following categories:

- Electrical Engineering
- Electronics Engineering
- Mechanical Engineering
- Civil Engineering
- RF and Telecommunications
- Energy and Renewable Power
- Mathematics
- Physics
- Materials Science
- Manufacturing
- Automotive Engineering
- Aerospace Engineering
- HVAC
- Robotics and Control Systems
- Unit Conversions

Only display populated categories publicly.

### Additional homepage sections

- Popular calculators.
- Quick-access formula cards.
- Recently added calculators.
- Browse by engineering discipline.
- Technical reference resources.
- Relevant advertising placements.
- Structured footer.

Do not invent popularity metrics. Initially use an explicitly curated featured-tools list. Replace it with genuine popularity data when available.

Generate calculator counts directly from the actual published catalog.

## 8. Category and search pages

Create individual static landing pages for each engineering discipline.

Each category page must contain:

- Unique title and description.
- Relevant subcategories.
- Search and filtering functionality.
- Calculator cards with concise descriptions.
- Relevant reference resources.
- Related engineering categories.
- Breadcrumb navigation.
- Appropriate advertising placements.

Implement global client-side search using Pagefind or an equivalent static search index.

Search should recognize:

- Calculator names.
- Engineering terminology.
- Common abbreviations.
- Formula names.
- Alternate terminology.
- Relevant units.
- Common spelling variations.

For example, searching for “cutoff frequency” should find RC filters, LC filters, and relevant frequency-response tools.

Search must not require a database or external search API.

## 9. Calculator page architecture

Create two reusable calculator page layouts.

### Layout A: Interactive engineering workbench

Use this layout for simple and moderately complex calculators.

Desktop layout:

- Page title and description.
- Breadcrumbs.
- Favorite, share, and print actions.
- Input parameter panel.
- Engineering diagram or visualization panel.
- Results panel.
- Formula and calculation explanation.
- Worked examples.
- Related calculators.
- References.
- Nonintrusive advertising.

The primary calculator must be immediately accessible without scrolling through lengthy introductory text.

On mobile, stack the input and results panels before secondary visualizations and explanations.

### Layout B: Advanced technical calculator

Use this layout for calculators involving graphs, simulations, multiple parameters, or detailed engineering theory.

Include:

- Input parameters with unit selectors.
- Interactive engineering diagrams.
- Numerical results.
- Interactive plots.
- Relevant operating limits.
- Formula explanations.
- Worked examples.
- Assumptions and limitations.
- References.
- Related tools.
- Optional CSV export.
- Print-friendly output.

Support visualizations such as:

- Bode plots.
- Frequency response.
- Antenna radiation patterns.
- Smith charts.
- Beam deflection diagrams.
- Stress-strain curves.
- Battery discharge curves.
- Radar link budgets.
- Thermal response.
- Motor performance curves.

Choose the appropriate layout through calculator configuration rather than creating a new page design for every tool.

## 10. Universal calculator engine

Build a reusable, extensible calculator engine.

The majority of future calculators should be implementable by creating a structured specification file without writing new UI components.

Each specification should support:

- Unique identifier.
- URL slug.
- Calculator title.
- Short description.
- Engineering category.
- Subcategory.
- Search keywords.
- Alternate names.
- SEO metadata.
- Input parameters.
- Input symbols.
- Default values.
- Supported units.
- Input validation rules.
- Physical dimensions.
- Output definitions.
- Calculation function identifier.
- Mathematical formulas.
- Worked examples.
- Engineering assumptions.
- Limitations.
- References.
- Related calculators.
- Diagram configuration.
- Chart configuration.
- Layout selection.
- Test cases.
- Verification status.

Use a strongly typed schema and validate specifications during the build process.

Separate mathematical logic from UI rendering.

Do not execute arbitrary JavaScript embedded in calculator specification files. Use a trusted mathematical function registry or a restricted expression evaluator.

Support custom calculation modules for advanced tools that cannot be represented declaratively.

The architecture must allow hundreds or thousands of calculators to share the same components, validation logic, unit conversion engine, and visual design.

## 11. Calculator functionality standards

Every applicable calculator must support:

- Instant recalculation when inputs change.
- Clearly labeled input parameters.
- Engineering notation.
- Scientific notation.
- SI prefixes.
- Metric and imperial units.
- Unit-aware input fields.
- Appropriate numerical precision.
- Input validation.
- Helpful error messages.
- Reset to default values.
- Copyable results.
- Shareable URLs containing calculation parameters.
- Print-friendly formatting.
- Local favorites.
- Optional local calculation history.
- Mathematical formula rendering.
- Worked examples.
- Related calculator recommendations.

Support reverse calculations where mathematically possible.

For example, the Ohm's Law calculator should allow users to solve for voltage, current, resistance, or power using appropriate known parameters.

Avoid displaying misleading results for invalid inputs. Explicitly handle division by zero, invalid domains, negative quantities where physically impossible, overflow, and missing parameters.

Never silently replace invalid results with zero.

## 12. Engineering accuracy and verification

Engineering accuracy is a fundamental requirement.

Do not assume that an equation generated by an LLM is correct.

For every calculator:

1. Identify authoritative technical references.
2. Establish the equation and its assumptions.
3. Verify dimensional consistency.
4. Create independent numerical test cases.
5. Test normal operating conditions.
6. Test boundary conditions.
7. Test invalid inputs.
8. Test unit conversions.
9. Verify displayed formulas match the implemented calculations.
10. Verify diagrams and graphs accurately represent the equations.

Use references such as textbooks, government technical publications, university resources, manufacturer documentation, and applicable engineering standards.

Do not fabricate citations or URLs.

For safety-critical applications, including electrical installation, structural design, pressure vessels, and similar tools, clearly distinguish preliminary estimates from code-compliant engineering designs.

Require independent technical review before publishing safety-critical calculators.

Create calculator verification statuses:

- Draft.
- Automated tests passed.
- Reference verified.
- Independent review required.
- Approved for publication.

Prevent incomplete or unverified calculators from being automatically published.

## 13. Initial calculator catalog

Build toward an initial launch catalog of 100 distinct, useful, validated calculators.

Prioritize search demand, commercial relevance, engineering utility, and opportunities for internal linking.

### Electrical engineering

- Ohm's law.
- Voltage drop.
- Electrical power.
- Watts to amps.
- Amps to watts.
- Three-phase power.
- Power factor.
- Apparent power.
- Reactive power.
- Transformer turns ratio.
- Cable resistance.
- Electrical energy consumption.
- Electricity cost.
- Resistors in series.
- Resistors in parallel.
- Capacitors in series.
- Capacitors in parallel.
- Inductors in series.
- Inductors in parallel.
- RMS voltage.

### Electronics

- Voltage divider.
- LED resistor.
- RC low-pass filter.
- RC high-pass filter.
- RL filter.
- LC resonance.
- RLC resonance.
- RC time constant.
- RL time constant.
- Inverting op-amp gain.
- Non-inverting op-amp gain.
- Differential amplifier gain.
- ADC resolution.
- DAC resolution.
- ADC quantization noise.
- 555 timer astable mode.
- 555 timer monostable mode.
- Capacitor energy.
- Inductor energy.
- MOSFET conduction loss.

### Energy and batteries

- Battery runtime.
- Battery capacity.
- Battery pack configuration.
- Battery charging time.
- Battery energy.
- Watt-hours to amp-hours.
- Amp-hours to watt-hours.
- Solar panel energy production.
- Solar array sizing.
- Solar battery sizing.
- Inverter efficiency.
- UPS runtime.
- EV charging time.
- Energy cost savings.
- Solar payback period.

### RF and telecommunications

- Free-space path loss.
- RF link budget.
- dBm to watts.
- Watts to dBm.
- dBW conversion.
- Wavelength.
- Frequency to wavelength.
- Antenna dipole length.
- Quarter-wave antenna length.
- VSWR.
- Return loss.
- Reflection coefficient.
- Mismatch loss.
- Fresnel zone.
- Thermal noise.
- Receiver sensitivity.
- Radar range equation.
- Radar range resolution.
- FMCW beat frequency.
- Doppler frequency.

### Mechanical engineering

- Torque.
- Rotational power.
- Gear ratio.
- RPM to angular velocity.
- Angular velocity to RPM.
- Mechanical advantage.
- Spring rate.
- Hooke's law.
- Kinetic energy.
- Potential energy.
- Centripetal force.
- Moment of inertia.
- Hydraulic cylinder force.
- Belt speed.
- Motor horsepower.

### Mathematics and conversions

- Length conversion.
- Area conversion.
- Volume conversion.
- Pressure conversion.
- Temperature conversion.
- Energy conversion.
- Power conversion.
- Speed conversion.
- Frequency conversion.
- Data rate conversion.

Consolidate mathematically equivalent tools when separate pages would create redundant functionality or thin SEO content. Replace consolidated entries with distinct useful calculators to reach the launch target.

Do not publish placeholder calculators merely to meet the numerical target.

## 14. SEO architecture

Organic search is the primary customer acquisition channel.

Build SEO into the platform architecture rather than treating it as an afterthought.

Every calculator page must have:

- A clean, descriptive URL.
- A unique title tag.
- A unique meta description.
- A canonical URL.
- A single descriptive H1.
- Semantic heading hierarchy.
- Indexable static HTML.
- Descriptive internal links.
- Relevant mathematical formulas.
- Useful explanatory content.
- Worked examples.
- Accessible image descriptions.
- Open Graph metadata.
- Breadcrumbs.
- Relevant structured data where supported and accurate.

Example URL:

`https://freeengineeringtools.com/electronics/rc-low-pass-filter-calculator/`

Generate automatically:

- XML sitemaps.
- Sitemap indexes when necessary.
- Robots.txt.
- Breadcrumb structured data.
- Appropriate website and organization metadata.
- Category landing pages.
- Related calculator links.
- Static search indexes.

Use meaningful, human-readable slugs.

Avoid duplicate content, doorway pages, keyword stuffing, fake reviews, fabricated author credentials, and mass-generated articles that provide no independent value.

Do not generate separate pages for every possible numerical input or unit combination.

Shareable calculation URLs must resolve to the canonical calculator page for indexing purposes.

All meaningful explanatory content must be available in the initial static HTML, even before JavaScript loads.

Use Google Search Essentials as the governing SEO standard.

## 15. Content quality standards

Every calculator page should answer the user's actual engineering question.

Include relevant sections such as:

- What the calculator does.
- How to use it.
- Formula and variable definitions.
- Worked engineering examples.
- Practical applications.
- Assumptions and limitations.
- Related calculations.
- Technical references.

Do not impose arbitrary word counts.

Simple calculators may require concise explanations, while advanced tools may require substantial technical documentation.

Avoid generic AI-generated filler, repetitive introductions, unnecessary FAQs, and exaggerated claims.

Use precise technical language while remaining accessible to engineering students and professionals.

## 16. Advertising and monetization

The primary monetization mechanism is display advertising.

Implement a centralized, reusable advertising component that can support Google AdSense and future advertising networks.

Potential placements:

- Homepage banner below the hero.
- Category page banner.
- Calculator page banner below the primary calculation interface.
- Desktop sidebar advertisement where sufficient space exists.
- Advertisement between substantial technical content sections.
- Responsive footer advertisement where appropriate.

Requirements:

- Reserve appropriate advertisement dimensions to prevent layout shifts.
- Clearly distinguish advertisements from calculator controls.
- Never encourage accidental clicks.
- Never place advertisements inside input or result panels.
- Do not obstruct calculations.
- Avoid excessive advertising density.
- Do not allow advertisements to dominate the mobile viewport.
- Load advertising scripts according to applicable consent requirements.
- Keep advertising disabled until valid publisher configuration is provided.
- Do not fabricate AdSense publisher identifiers.
- Do not fabricate `ads.txt` authorization records.

Support advertising configuration through build-time environment variables or static configuration files.

The website must remain completely functional when advertisements are blocked or unavailable.

Optimize for long-term revenue, visitor retention, search rankings, and credibility rather than maximizing the number of advertisements per page.

Prepare optional future support for relevant affiliate links and sponsored resources with appropriate disclosures.

## 17. Performance requirements

The website must be exceptionally fast.

Target:

- Lighthouse performance score of 95 or higher before third-party advertising.
- Lighthouse SEO score of 95 or higher.
- Lighthouse accessibility score of 95 or higher.
- Largest Contentful Paint of 2.5 seconds or less.
- Interaction to Next Paint of 200 milliseconds or less.
- Cumulative Layout Shift of 0.1 or less.

Treat these as performance targets, not guaranteed scores.

Implement:

- Static HTML generation.
- Minimal JavaScript.
- Route-specific code splitting.
- Lazy loading of advanced visualization libraries.
- Optimized SVG assets.
- Responsive images.
- Font optimization.
- Efficient caching.
- Minimal third-party scripts.
- No unnecessary animation libraries.
- No large dependencies on pages that do not need them.

Measure performance with and without advertising enabled.

Do not load Plotly or other large charting libraries on simple calculator pages.

## 18. Accessibility and mobile design

Implement responsive layouts for desktop, tablet, and mobile.

Support:

- Keyboard navigation.
- Visible focus indicators.
- Screen-reader-compatible form labels.
- Accessible error messages.
- Semantic HTML.
- Sufficient touch target sizes.
- Reduced-motion preferences.
- Accessible theme controls.
- Accessible chart descriptions.
- Text alternatives for engineering diagrams.

Do not rely solely on color to communicate warnings or results.

Numerical results and primary calculator functionality must remain readable on narrow mobile screens.

Avoid horizontal page overflow.

## 19. Legal, privacy, and trust

Create appropriate static pages for:

- About.
- Privacy policy.
- Terms of use.
- Engineering disclaimer.
- Cookie and consent information.
- Contact information.
- Calculator methodology.
- Corrections and error reporting.

Do not invent business addresses, legal identities, email addresses, certifications, or professional credentials.

Use clearly documented configuration placeholders where actual business information is required.

Implement appropriate consent mechanisms for advertising and analytics based on applicable requirements.

Do not transmit calculator input values to analytics providers.

Clearly explain that engineering calculations are informational tools and that safety-critical designs require appropriate professional verification.

Do not treat disclaimers as a substitute for mathematical accuracy.

## 20. Local autonomous expansion engine

Create a local development pipeline that allows Qwen to continuously expand the website without rebuilding the architecture.

This pipeline must run locally or in development CI, never as part of the production website.

Create separate modules for:

### Opportunity discovery

- Import keyword research data from CSV or JSON.
- Import Google Search Console exports.
- Import advertising performance exports.
- Identify underserved engineering topics.
- Identify related long-tail search opportunities.
- Detect gaps in the existing calculator catalog.
- Identify existing pages that could be improved.

Do not fabricate search volume, keyword difficulty, or advertising RPM data.

### Opportunity prioritization

Rank potential calculators using available evidence for:

- Search demand.
- Commercial intent.
- Competition.
- Engineering utility.
- Development complexity.
- Reference availability.
- Internal linking opportunities.
- Potential revenue.
- Verification risk.

Make scoring weights configurable.

### Calculator generation

Generate structured calculator specifications, calculation modules, diagrams, explanations, references, and test cases.

Reuse existing components wherever possible.

### Validation

Run mathematical tests, dimensional checks, schema validation, browser tests, accessibility checks, and content quality checks.

Reject invalid or incomplete calculators.

### Deployment preparation

Generate updated category pages, search indexes, sitemaps, related-tool links, and static builds.

Prepare a reviewable Git commit or pull request.

Do not automatically deploy unverified or safety-critical calculators.

### Feedback loop

Analyze imported performance data to identify:

- High-impression pages with low click-through rates.
- High-traffic calculators.
- High-revenue categories.
- Pages requiring improved explanations.
- Missing related calculators.
- Poor-performing pages.
- Duplicate or overlapping search intent.

Use this information to prioritize future development.

The system should become progressively more efficient as the calculator catalog grows.

## 21. Project organization

Use a maintainable directory structure similar to:

```text
freeengineeringtools/
├── assets/
│   ├── brand/
│   ├── design/
│   ├── icons/
│   └── references/
├── public/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── calculators/
│   │   ├── electrical/
│   │   ├── electronics/
│   │   ├── mechanical/
│   │   ├── energy/
│   │   ├── rf/
│   │   └── conversions/
│   ├── engine/
│   │   ├── calculation/
│   │   ├── units/
│   │   ├── validation/
│   │   ├── formatting/
│   │   └── visualization/
│   ├── content/
│   ├── styles/
│   └── config/
├── automation/
│   ├── discovery/
│   ├── prioritization/
│   ├── generation/
│   ├── validation/
│   └── analytics/
├── tests/
├── scripts/
├── docs/
├── .github/
├── AGENTS.md
├── README.md
├── package.json
└── astro.config.mjs
```

Adapt this structure when technically justified, but maintain clear separation between production frontend code and local development automation.

## 22. Development workflow

Work autonomously and systematically.

First inspect the existing repository, supplied assets, and installed development tools.

Create a persistent `AGENTS.md` containing the project's architectural constraints, coding conventions, design standards, mathematical verification requirements, SEO standards, and publication rules.

Create a persistent development plan and progress tracker.

Execute the project in phases:

### Phase 1 — Foundation

- Initialize the Astro project.
- Configure TypeScript.
- Establish the directory structure.
- Integrate branding assets.
- Implement theme tokens.
- Implement shared navigation and footer.
- Implement responsive layouts.
- Configure testing and build tools.

### Phase 2 — Design implementation

- Implement the approved homepage.
- Implement category pages.
- Implement search.
- Implement both calculator layouts.
- Implement shared UI components.
- Implement advertisement placeholders.
- Verify visual consistency in both themes.

### Phase 3 — Calculator engine

- Implement the specification schema.
- Implement unit conversions.
- Implement mathematical function registry.
- Implement validation.
- Implement result formatting.
- Implement diagrams and chart interfaces.
- Implement shareable calculations.
- Implement favorites and local preferences.

### Phase 4 — Pilot calculators

Implement and thoroughly verify:

- Ohm's Law.
- Voltage Divider.
- RC Low-Pass Filter.
- Battery Runtime.
- Free-Space Path Loss.

Use these calculators to validate the architecture before scaling.

### Phase 5 — Catalog expansion

Expand toward the initial 100-calculator catalog.

Generate calculators in manageable batches. Run all relevant tests after each batch.

Resolve architectural weaknesses centrally instead of duplicating fixes across individual calculator pages.

### Phase 6 — SEO and monetization

- Generate metadata.
- Generate sitemaps.
- Implement canonical URLs.
- Implement structured data.
- Implement advertising configuration.
- Implement consent handling.
- Complete legal and trust pages.

### Phase 7 — Quality assurance

- Run mathematical tests.
- Run browser tests.
- Test light and dark themes.
- Test mobile layouts.
- Test keyboard accessibility.
- Check broken links.
- Check duplicate metadata.
- Check console errors.
- Check build output.
- Run Lighthouse audits.
- Compare screenshots against approved mockups.

### Phase 8 — Expansion automation

Implement the local opportunity discovery, generation, validation, and analytics feedback pipeline.

Document the process for generating and validating future calculator batches.

### Phase 9 — Production readiness

Prepare static deployment configuration, CI workflows, deployment instructions, domain configuration instructions, and advertising setup documentation.

Do not claim the website is publicly deployed unless deployment has actually been completed and verified.

## 23. Operating instructions for the coding agent

Do not stop after generating a plan.

Implement the project, execute tests, inspect results, and resolve failures.

Use the terminal and available development tools to perform actual implementation.

Follow these rules:

- Maintain a persistent progress tracker.
- Keep working context in repository documentation.
- Make incremental, testable changes.
- Reuse existing components.
- Avoid rewriting functioning code unnecessarily.
- Do not introduce backend dependencies.
- Do not hardcode calculator counts.
- Do not create fake functionality.
- Do not fabricate technical references.
- Do not fabricate analytics data.
- Do not conceal failing tests.
- Do not publish placeholder pages.
- Do not unnecessarily request human decisions.
- Document important architectural decisions.
- Request human intervention only when genuinely required, such as missing credentials, external account setup, or independent engineering verification.

When context becomes limited, update the persistent project documentation before continuing.

Use small, coherent implementation batches rather than attempting to generate the entire codebase in one response.

## 24. Definition of done

The initial platform is complete when:

- The website builds successfully into static HTML, CSS, and JavaScript.
- The approved visual design is implemented.
- Light, dark, and system themes function correctly.
- Desktop and mobile layouts are polished.
- Global search works without a backend.
- Both calculator layouts are functional.
- The reusable calculator engine is operational.
- The initial catalog contains 100 distinct, validated calculators, or remaining verification blockers are explicitly documented.
- Mathematical tests pass.
- Browser tests pass.
- Published pages have unique SEO metadata.
- Sitemaps and canonical URLs are correct.
- Advertising integration is configurable.
- No production database or backend exists.
- Static deployment instructions are complete.
- Future calculators can be added without redesigning the platform.
- The local expansion pipeline is documented and operational.
- No critical errors or misleading engineering results remain.

## 25. Final objective

Build Free Engineering Tools into a scalable, credible engineering resource capable of attracting substantial organic search traffic and generating advertising revenue with minimal recurring infrastructure costs.

Prioritize:

1. Engineering accuracy.
2. User experience.
3. Search visibility.
4. Performance.
5. Maintainability.
6. Scalable calculator generation.
7. Long-term profitability.

The website should be simple to operate but sophisticated in its underlying engineering and development automation.

Begin by inspecting the repository and supplied assets. Establish the persistent project instructions and development plan, then immediately begin implementation.