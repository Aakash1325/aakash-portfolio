# Homepage precision refinement — December 9, 2026

## Phase 1: baseline and scope
- [x] Read the supplied refinement brief and inspect the static Node generator, shared layout, styles, interactions and résumé builder.
- [x] Archive the current main revision (7c8b1ca) and confirm the public homepage matches it byte for byte.
- [x] Preserve all six case-study source records and the case-page generator byte for byte.
- [x] Keep the existing static build and relative GitHub Pages paths; add no runtime dependencies.

## Phase 2: visual system and homepage
- [x] Instrument Sans headings, Google Sans body; existing locally hosted variable fonts, no synthetic weights.
- [x] Lighter hierarchy, ordinary emphasis at 500, consistent 4px spacing scale and desktop/tablet/mobile gutters of 64/32/20px.
- [x] Replace the nature video with a light split hero using existing FITTEX and Kamblis interface images. Keep clear contribution labels, primary work action and résumé download.
- [x] Remove hero-video controls and handlers. Remove shooting stars, pause control, state and styling.
- [x] Refine all six project cards without changing project claims; retain direct case-study links.
- [x] Left-align experience in an editorial date/content grid; retain dates, employers, titles and descriptions. Stack on mobile.
- [x] Keep the approach introduction sticky on desktop, with steps scrolling in the adjacent column.
- [x] Quiet contact section retaining availability, email, copy action, social links and download.
- [x] Scope homepage refinements to home.css. Case studies receive only the heading font-family change; HTML body is identical to baseline.

## Phase 3: credentials and résumé
- [x] Retain Applied AI Foundations and Agents and Workflows.
- [x] Add Apply AI at Work Pathway Completion, OpenAI Academy, December 2026, with the public credential URL from the issuer's confirmation notification.
- [x] Use equal-weight credential presentation; no claim of employment, general professional certification or expertise beyond the exact credential titles.
- [x] Add only the third linked credential line to the résumé. Preserve every other word, fully left-aligned layout, embedded fonts and one-page A4 format. All three compatibility PDF downloads are identical.

Public third credential: https://oaiacademy.credential.net/b415a5e0-71a5-4a67-b473-2890ed3c3ca0

## Phase 4: interactions
- [x] Four aria-hidden border spans on homepage secondary buttons: top left-to-right, right top-to-bottom, bottom right-to-left, left bottom-to-top. Each 100ms; delays 0/100/200/300ms; color transition 400ms.
- [x] Keyboard focus triggers the same treatment; reduced-motion mode removes transition timing.
- [x] Primary actions retain a coherent filled style. Case-study buttons and interactions are preserved.
- [x] Homepage section reveals 750ms, hero supporting text 550ms, sibling stagger 65ms; reveal once. Content remains visible without JavaScript.

## Phase 5: verification
- [x] Successful static build and local link/fragment/source validation (257 nonempty local references).
- [x] Homepage plus six case studies at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920px: 63 layout checks, no horizontal overflow.
- [x] Automated WCAG A/AA scans at 390 and 1440px: 14 scans, no violations.
- [x] Desktop and mobile before/after screenshots for all six case studies. Restoring the original heading font reproduces the original page dimensions and all non-image pixels. Image raster areas excluded because of tiny browser decoding/interpolation differences; source images and markup unchanged.
- [x] Inspect homepage desktop/mobile hero, experience/credentials, contact, and rendered PDF.
- [x] Test outline delays, hover/focus, copy-to-clipboard, exact résumé download bytes, mobile navigation/Escape, case image dialog/Escape, no-JavaScript rendering and reduced motion.
- [x] PDF text comparison confirms the third credential is the only text addition; one A4 page and 13 link annotations.
- [x] PR #15 merged; GitHub Pages run 48274853354 succeeded. All 13 public HTML/CSS/JS/PDF files match the tested files byte for byte. Live Chromium checks passed at 390 and 1440px: hero, fonts, three credentials, left-aligned experience, mobile menu and exact résumé downloads.

## Four-perspective review
**Principal Product Designer:** Actual product interfaces now establish relevance immediately. Typography, open cards and editorial experience improve hierarchy; the contact section no longer competes with work. Mobile has a deliberate text-first reading order.

**Hiring manager:** Contributions and collaboration remain explicit. Experience and projects stay primary, with modest credentials and a direct résumé route. Existing project claims are preserved under the content-protection instruction.

**Frontend engineer:** Homepage styles are isolated, the generator is retained, local font files reused, and video/star runtime work removed. No additional client library. Case-page body equality, visual comparison, links, responsive checks and accessibility scans protect against regression.

**UX researcher:** Work, résumé, email and credential verification have clear destinations. Keyboard, no-JavaScript and reduced-motion paths are checked. This is an expert review, not a participant usability study.

## Verification limits
Automated testing uses Chromium on emulated viewports, not physical devices, Safari, Firefox or assistive-technology sessions. No field Core Web Vitals or recruiter study was performed. Removing the video and star effects reduces runtime/network work, but no performance score is claimed. Public credential pages block automated retrieval in this environment; their exact titles and public URLs are supported by issuer notifications. No private email content or authentication links are published.
