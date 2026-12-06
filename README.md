# Aakash P · Product Designer

Static portfolio and six case studies for GitHub Pages. The homepage, navigation, six project links, recruiting résumé and full case narratives render without client-side JavaScript.

## Edit and build

Use Node.js 20 or later and run `npm run build` from the repository root. The build needs no package installation or network connection. Commit the source and the generated HTML, CSS, JavaScript, robots file and sitemap together. A second build should produce the same files.

| Change | Source |
|---|---|
| Homepage, timeline and project cards | `src/home.js` |
| Personal links, shared navigation, icons, structured head | `src/layout.js` |
| Case content, ownership, delivery status and project order | `src/case-studies.js` |
| Case layout, chapter anchors and approved screenshot annotations | `scripts/case-pages.mjs` |
| Layout, color, spacing, typography, focus and responsive tokens | `src/styles.css` |
| Menu, video, clipboard, gallery and optional orbit | `src/interactions.js` |
| Optimized public imagery, local fonts and licenses | `assets/portfolio/` |
| Recruiting PDF | `resume/Aakash_Resume.pdf` |

Keep both older PDF filenames synchronized with the canonical file when replacing a résumé. Existing application emails may still use those direct links. Validate PDF text selection, personal details and links when replacing the document.

## Review and release

Open the portfolio under the repository subpath and follow an anchor from the homepage, an internal project link from a case, and the résumé link. Test the mobile menu with Escape and Tab, reduced motion and data saving, and keyboard access to the case image viewer. Use the project URLs in the sitemap as the smoke-test inventory.

GitHub Pages serves the committed root of `main`. Review the redesign branch and merge only after deployment approval. After Pages completes, independently fetch the live homepage, all six case URLs, the current résumé and at least one versioned asset. Check the deployed title, project classifications and PDF against the approved commit. On a release issue, revert the merge through a reviewable change and verify the Pages build again.

Only approved product visuals belong in the public repository. FITTEX’s public website and selected ERP contributions have different ownership scopes. NutaLink uses its approved landing-page image. Kamblis and Toodhu are collaborative work. Preserve the concept labels on FlyingRoots and Parking Spot.
