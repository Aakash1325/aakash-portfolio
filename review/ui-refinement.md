# UI refinement predeployment checklist

## 1. Inspect and establish constraints
- [x] Create isolated branch from current published main.
- [x] Inspect source, build entry points, breakpoints and existing interactions.
- [x] Confirm all current copy, project links and PDF downloads must be preserved.
- [x] Inspect Jitter Small Waves and official reuse terms.
- [x] User approved a free font alternative to unavailable Beaufort Pro.
- [x] Confirm usable template assets and Spectral Medium font.

## 2. Implement
- [x] Desktop hero copy directly on video without panel.
- [x] Transparent hero navigation, animated links and clear scroll state.
- [x] Spectral Medium headings and Google Sans Regular body.
- [x] Adapt Jitter animation for subdued section decoration.
- [x] Reveal every homepage section and case chapter with readable staggered content.
- [x] Animate interactive buttons and components for hover, keyboard and press.
- [x] Support reduced motion, data saving, no JavaScript and hidden tabs.
- [x] Preserve mobile hero composition and content.

## 3. Verify
- [x] Build twice and compare generated output.
- [x] Compare all page copy and links with baseline and PDF hashes.
- [x] Review desktop, tablet and mobile screenshots.
- [x] Review hero contrast against representative video frames.
- [x] Check responsive layout, keyboard navigation, interactions and accessibility.
- [x] Confirm motion is finite or explicitly user-controlled and does not block reading.
- [x] Complete designer, hiring manager, frontend engineer and UX researcher review.

## 4. Release follow-through

Implementation and review are ready for release. The pull request records publication, verification of deployed files and live journeys, and any remaining limitations after deployment.

## Final review

- Principal Product Designer perspective. Desktop copy now sits directly on the video. Transparent navigation, a fine divider, an open monogram and animated link rules establish hierarchy. Tablet crop was corrected after the first visual review. Spectral Medium and Google Sans Regular pair consistently across the homepage and case studies. The mobile hero retains its stacked composition.
- Hiring manager perspective. Text and link comparisons passed for all seven pages. The résumé files are byte-for-byte identical to the previously approved versions. Project contribution, employment and contact content are preserved.
- Frontend engineer perspective. Build output is deterministic. Seven pages passed 11 viewport widths from 320 to 2560 pixels. Fourteen axe scans reported zero violations. Firefox and WebKit passed homepage and case-page checks at 390, 768 and 1440 pixels. Menu, dialog, download, hover, reduced motion, data saving and no-JavaScript checks passed. Added font and artwork total approximately 28 KB before HTTP compression, with no new runtime dependencies.
- UX researcher perspective. Every homepage section and case-study chapter has a finite entrance. Content stays in document order, delays are capped at 195 ms, and the wave accent stops after 4.8 seconds. Motion responds to system preferences. Keyboard navigation and downloadable résumé access remain direct. This is an expert review, with no new participant study conducted.

## Performance and evidence

Mobile Lighthouse lab run on the local final build scored 98 performance, 100 accessibility, 100 best practices and 100 SEO. First contentful paint was 1.1 seconds, largest contentful paint 2.4 seconds, total blocking time 50 ms and cumulative layout shift 0. These are lab results, with production verification recorded at release.

Video composition was visually reviewed at 0, 3, 6 and 9 seconds, with desktop, tablet and mobile screenshots. Automated contrast checks cannot establish contrast against every moving video pixel. The text is positioned over dark foliage and the film control has an opaque background.

## Approved interpretation

The user approved a free alternative to unavailable Beaufort Pro. Spectral Medium is used for headings. Jitter Small Waves is adapted from its public template artwork into a lightweight local SVG and CSS animation. Its source and reuse terms are documented beside the asset. No content changes were required.
