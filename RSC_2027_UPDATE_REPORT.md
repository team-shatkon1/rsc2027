# RSC 2027 Website — Update & Validation Report

**Date:** December 5, 2026  
**Project Workspace:** `d:\rsc2027-main`  
**Reference Documents Used:**
- Latest approved leaflet: `RSC 27 Leaflet (8).pdf` (2 pages)
- Coordinator screenshots uploaded on December 5, 2026:
  1. Hero date screenshot (`11 MARCH 2027` circled)
  2. Three-Day Programme at a Glance screenshot (Day 1–3 cards circled)
  3. Workshop Highlight screenshot (`DAY 3 SIGNATURE FEATURE`)
  4. IPS page screenshot (`Free of Cost (₹0/-)` / team / prototype bubbles circled)
  5. Ph.D. Workshop Step 2 screenshot (`Research Abstract Details`)
  6. Advisory Committee screenshot (6 verified members)

---

## 1. Executive Summary

The existing RSC 2027 full-stack application (`backend` Express + Mongoose + Cloudinary/Multer, `frontend` React 18 + Vite + Tailwind CSS + React Bootstrap) has been audited, updated, built, and deployed locally at `http://localhost:5000` without redesigning the brand identity or breaking existing workflows.

All confirmed December 5 updates and `RSC 27 Leaflet (8).pdf` specifications have been implemented directly across an authoritative frontend configuration ([frontend/src/constants/index.js](frontend/src/constants/index.js)), shared committee UI components, registration pages, and backend submission routes/controllers. Unconfirmed items (official PPT/Research Summary template files, Hackathon approval, exact session timings/speakers, late-registration cutoff, and mixed-institute payment policies) are not fabricated and are tracked explicitly below.

---

## 2. Requirement-to-Code Audit & Implementation Status

| # | Requirement | Previous Behavior | Updated Behavior | File Path(s) | Confirmation Status | Implementation Status |
|---|---|---|---|---|---|---|
| 1 | Authoritative data source | Constants duplicated across components; `constants/index.js` was empty | Centralized committees, contacts, dates, fees, Day 1 sessions, templates, and feature flags in `constants/index.js` | `frontend/src/constants/index.js` | Confirmed | **COMPLETED** |
| 2 | Convener update (`A. J. Umbarkar`, Dean Research) & spelling (`Conveners`) | Heading spelled `Convenors`; listed only 3 HODs | Heading updated to `Conveners`; added `Dr. A. J. Umbarkar` (`Dean Research`, `WCE Sangli`) in 4-column responsive grid | `frontend/src/constants/index.js`, `frontend/src/components/Organizers.jsx` | Confirmed (`RSC 27 Leaflet (8).pdf` p.1) | **COMPLETED** |
| 3 | Organizing Committee updates | Listed 9 members including `Mr. H. R. Chandoba` and `Ms. A. B. Patil`; missing `V. R. Mali`, `S. S. Malgave`, `Dr. M. M. Patil` | Removed `Chandoba` & `A. B. Patil`; added `Mr. V. R. Mali (CSE)`, `Ms. S. S. Malgave (AI&ML)`, `Dr. M. M. Patil (AI&ML)` alongside verified existing members (10 total, matching leaflet) | `frontend/src/constants/index.js`, `frontend/src/components/OrganizingCommittee.jsx` | Confirmed (`RSC 27 Leaflet (8).pdf` p.1) | **COMPLETED** |
| 4 | Advisory Committee retention & update | Retained with 7 members including `Dr. A. J. Umbarkar` | Retained on website per Dec 5 9:24 AM instruction; synchronized to the 6 verified members from the Dec 5 11:14 AM Advisory Committee image (`Dr. A. J. Umbarkar` moved to Conveners) | `frontend/src/constants/index.js`, `frontend/src/components/AdvisoryCommittee.jsx` | Confirmed (Dec 5 Advisory image + 9:24 AM instruction) | **COMPLETED** |
| 5 | Other committees (Patrons, Chair, Coordinator) | Hardcoded locally in individual files | Synchronized with leaflet and backed by `COMMITTEES` config | `frontend/src/components/Patrons.jsx`, `frontend/src/components/ChairCoordinator.jsx` | Confirmed (`RSC 27 Leaflet (8).pdf` p.1) | **ALREADY IMPLEMENTED** (synchronized to shared source) |
| 6 | Committee UI & uniform typography | Name/post/heading sizes varied (`text-xl`, `text-lg`, `text-base`, `h2 text-xl`) across committee sections | Created shared `CommitteeCard`, `CommitteeSectionHeader`, and `CommitteeRoleHeading` with uniform `font-jakarta` hierarchy, padding, alignment, and `break-words` | `frontend/src/components/CommitteeCard.jsx`, all committee components | Confirmed | **COMPLETED** |
| 7 | Contact Us updates | Listed `Mr. H. R. Chandoba (8007916440)`, `Ms. A. B. Patil (7758998115)`, `Mr. S. V. Kulkarni (8329391723)` | Replaced with `Mr. K. S. Khandagle (+91 99228 71700)`, `Ms. S. S. Malgave (+91 77740 09161)`, `Mr. S. V. Kulkarni (+91 83293 91723)` | `frontend/src/constants/index.js`, `frontend/src/components/Contact.jsx` | Confirmed (`RSC 27 Leaflet (8).pdf` p.2) | **COMPLETED** |
| 8 | Registration fees (WCE FREE + Other Institutes ₹199 / ₹250) | Poster & IPS displayed as `FREE` for all participants | Updated `RegistrationFees`, `FeaturedActivities`, `IPS`, and `PosterPresentation` to highlight `WCE Students: FREE` and `Students from Other Institutes: Regular ₹199/- \| Late ₹250/- (per team)`; Ph.D. Workshop `₹800/-` Early Bird / `₹1000/-` Late | `frontend/src/components/RegistrationFees.jsx`, `FeaturedActivities.jsx`, `IPS.jsx`, `PosterPresentation.jsx` | Confirmed (Dec 4/5 + Leaflet p.2); WCE late/mixed-team/non-WCE payment gateway policies pending | **COMPLETED** (display & policy rules; no unverified payment gateway added) |
| 9 | Remove outdated bubbles & replace with fee info | `IPS.jsx` had `Free of Cost (₹0/-)` & `FREE Registration` pills; `PosterPresentation.jsx` had `Free of Cost` & `FREE Registration (No Charges)` | Removed outdated free-for-all bubbles and notices; replaced with WCE-only FREE + Other Institutes ₹199/₹250 per-team fee badges and college-aware step notices | `frontend/src/components/IPS.jsx`, `frontend/src/components/PosterPresentation.jsx` | Confirmed (Dec 5 9:28 AM + screenshots) | **COMPLETED** |
| 10 | Important Dates & Hero date (`11` -> `18th`) & Reg opening (`1st Jan 2027`) | Hero showed `11 MARCH 2027`; Countdown targeted `2027-03-11`; Important Dates showed Feb 1 / Feb 15 / Feb 28 / Mar 11 | Hero updated to `18th, 19th & 20th MARCH 2027`; Countdown updated to `2027-03-18T00:00:00+05:30` (`Asia/Kolkata`); Important Dates updated to `1st January 2027`, `30th January 2027` (Reg & Submission), `18th, 19th & 20th March 2027`, `20th March 2027` | `frontend/src/components/Header.jsx`, `Countdown.jsx`, `ImportantDates.jsx` | Confirmed (`RSC 27 Leaflet (8).pdf` p.1–2 + Dec 5 9:19 AM screenshot) | **COMPLETED** |
| 11 | Event / Programme sequence & 4 Day-1 sessions | `ThreeDayProgramme` had Day 1 = Showcase, Day 2 = Research Problem-Solving, Day 3 = Mentoring; `WorkshopHighlight` said `Day 3 Signature Feature`; `About` Slide 3 had Day 1 Showcase | Reordered to match leaflet: Day 1 = Research Problem-Solving (all 4 confirmed sessions), Day 2 = One-on-One Expert Mentoring (`Day 2 Signature Feature`), Day 3 = Poster & Project Showcase; `About.jsx` Slide 3 updated | `frontend/src/components/ThreeDayProgramme.jsx`, `WorkshopHighlight.jsx`, `About.jsx`, `constants/index.js` | Confirmed (`RSC 27 Leaflet (8).pdf` p.2 + screenshots 2 & 3) | **COMPLETED** |
| 12 | Research Problem Solving & Methodology explanation | Generic bullet summary on Day 2 card | Updated to Day 1 with the 4 official sessions from leaflet and clarified Methodology ("how you plan to proceed with your work") in student-friendly wording; timings/speakers/venues omitted | `frontend/src/components/ThreeDayProgramme.jsx`, `frontend/src/constants/index.js` | Confirmed content; exact session timings/speakers pending | **COMPLETED** (leaflet content) / **PARTIALLY IMPLEMENTED** (timings/venues pending) |
| 13 | Poster & Presentation dual submission (PPT + Research Summary) | `SubmissionGuidelines` lacked PPT + Research Summary requirement; `IPS.jsx` & `PosterPresentation.jsx` only accepted 1 `.pdf` file; backend routers allowed only `jpg/png/pdf/jpeg` | Updated `SubmissionGuidelines` to state PPT + Research Summary; updated `IPS.jsx` & `PosterPresentation.jsx` to require separate PPT (`.ppt,.pptx`) & Research Summary (`.doc,.docx`); updated backend models, `multer` `fileFilter`, `CloudinaryStorage` (`resource_type: "raw"`), and controllers | `SubmissionGuidelines.jsx`, `IPS.jsx`, `PosterPresentation.jsx`, `backend/models/{ips,poster}.model.js`, `backend/routes/{ips,poster}.router.js`, `backend/controllers/{ips,poster}.controller.js` | Dual requirement confirmed; final faculty confirmation of exact extensions/size limits pending | **PARTIALLY IMPLEMENTED** (proposed `.ppt/.pptx` & `.doc/.docx` implemented pending final faculty template verification) |
| 14 | Downloadable templates (`Download PPT Template`, `Download Research Summary Template`) | No template area; old 2025 `.docx` files exist in `frontend/public/` | Added reusable Official Submission Templates area inside `SubmissionGuidelines.jsx` driven by `SUBMISSION_TEMPLATES` (`available: false`, `url: null`); shows coming-soon status with no broken download links; old 2025 `.docx` files preserved untouched | `frontend/src/components/SubmissionGuidelines.jsx`, `frontend/src/constants/index.js`, `IPS.jsx`, `PosterPresentation.jsx` | Official 2027 template files not yet supplied | **PARTIALLY IMPLEMENTED** (infrastructure ready; awaiting official 2027 files) |
| 15 | Team size max 3 members & duplicate prevention | `IPS.jsx` capped UI at 2 additional members, lacked `year` input for members (risking Mongoose validation error) & duplicate-email check; backend lacked team size & duplicate checks | Added `year` selector & duplicate-email validation in `IPS.jsx`; enforced max 3 members (`team.length <= 2`) & unique team emails in `ips.controller.js` | `frontend/src/components/IPS.jsx`, `backend/controllers/ips.controller.js`, `backend/models/ips.model.js` | Confirmed for IPS (Dec 4 + Leaflet p.2) | **COMPLETED** |
| 16 | Hackathon (Unconfirmed) | Not present in codebase | Added `FEATURE_FLAGS.enableHackathon: false` and inactive `HACKATHON_DRAFT_CONFIG` in `constants/index.js`; no public announcement or routes enabled | `frontend/src/constants/index.js`, `frontend/src/components/FeaturedActivities.jsx` | Explicitly unconfirmed (Dec 4) | **COMPLETED** (disabled by default) |

---

## 3. Files Modified & Created

### Created
- `frontend/src/constants/index.js` — Authoritative configuration for dates, fees, tracks, Day 1 sessions, submission requirements, template metadata, committees, contacts, and feature flags.
- `frontend/src/components/CommitteeCard.jsx` — Shared committee member card and section/role heading components.
- `.env`, `backend/.env`, `frontend/.env` — Local environment configuration (ignored by `.gitignore`; not committed).
- `RSC_2027_UPDATE_REPORT.md` — This report.

### Modified
- **Frontend Components:**
  - `frontend/src/components/Header.jsx`
  - `frontend/src/components/Countdown.jsx`
  - `frontend/src/components/About.jsx`
  - `frontend/src/components/ThreeDayProgramme.jsx`
  - `frontend/src/components/WorkshopHighlight.jsx`
  - `frontend/src/components/FeaturedActivities.jsx`
  - `frontend/src/components/RegistrationFees.jsx`
  - `frontend/src/components/ImportantDates.jsx`
  - `frontend/src/components/Patrons.jsx`
  - `frontend/src/components/Organizers.jsx`
  - `frontend/src/components/ChairCoordinator.jsx`
  - `frontend/src/components/OrganizingCommittee.jsx`
  - `frontend/src/components/AdvisoryCommittee.jsx`
  - `frontend/src/components/SubmissionGuidelines.jsx`
  - `frontend/src/components/Contact.jsx`
  - `frontend/src/components/IPS.jsx`
  - `frontend/src/components/PosterPresentation.jsx`
- **Backend Models, Routes, Controllers:**
  - `backend/models/ips.model.js`
  - `backend/models/poster.model.js`
  - `backend/routes/ips.router.js`
  - `backend/routes/poster.router.js`
  - `backend/controllers/ips.controller.js`
  - `backend/controllers/poster.controller.js`

*Note on Git Diff Statistics:* Neither a `.git` repository nor the `git` CLI is present in `d:\rsc2027-main`, so `git status` / `git diff --stat` could not be generated.

---

## 4. Tests Performed & Observed Results

| Check | Command / Scope | Observed Result |
|---|---|---|
| Legacy string verification | PowerShell `Select-String` across `backend` & `frontend/src` for `Chandoba`, `A. B. Patil`, `11 March`, `11 MARCH`, `2027-03-11`, `1 February 2027`, `15 February 2027`, `28 February 2027`, `Free of Cost`, `Zero registration`, `Submit Free Registration`, `Convenors`, `Day 3 Signature` | **PASSED** (0 matches) |
| Backend syntax check | `node --check` on `backend/index.js`, `routes/{ips,poster}.router.js`, `controllers/{ips,poster}.controller.js`, `models/{ips,poster}.model.js` | **PASSED** (exit code 0 on all files) |
| Backend controller validation unit tests | Node inline invocation of `ips.controller.js` `submitForm` for >3 team members, duplicate team email, missing PPT, missing Research Summary | **PASSED** (all 4 returned HTTP `400` with expected validation error messages) |
| Live HTTP route, asset & Multer fileFilter check | `fetch()` against `http://localhost:5000` for `/`, `/ips`, `/posterpresentation`, `/phd-workshop`, `/workshop`, `/researchpresentation`, `/contact`, `/ping`, all `/wcelogo.png`, `/acmlogo.png`, `/logotransparent.png`, `/activities/{1,2,3}.png`, `/paymentqr3.jpg`, `/wceacmgroup.jpg`, plus `POST /api/ips` (`.pdf` PPT rejected) & `POST /api/poster` (`.pdf` summary rejected) | **PASSED** (all GET routes & assets returned `200`; both invalid file uploads returned `400`) |
| Frontend production build | `npm run build --prefix frontend` (`vite build`) | **PASSED** (`457 modules transformed`, built in `8.60s` into `frontend/dist`) |
| Frontend ESLint | `npm run lint --prefix frontend` | **FAILED** (`48 errors, 0 warnings` — mostly pre-existing `no-unused-vars` for `React`, `react/no-unescaped-entities` in `WorkshopHighlight.jsx`, `react/no-unknown-property` in `Modelviewer.jsx`, plus `react/prop-types` in `CommitteeCard.jsx` since `eslint.config.js` enables `react/configs.recommended` without `prop-types` installed) |
| Live Chrome DevTools visual & responsive inspection | `browser` subagent targeting `http://localhost:5000` | **NOT RUN (BLOCKED)** — Chrome remote debugging (`chrome://inspect/#remote-debugging` / `DevToolsActivePort`) was not active on the host |

---

## 5. Pending Official Information & Unresolved Items

Items resolved from `RSC 27 Leaflet (8).pdf` and the uploaded screenshots (hero `18th`, programme sequence, Day 1 4 sessions, Advisory Committee 6 members, Khandagle & Malgave contact numbers, IPS/Poster bubbles) are complete. The following remain **PENDING OFFICIAL INFORMATION**:

1. **Official Template Files:** Actual 2027 PPT template and Research Summary template files from faculty (currently marked as coming soon in `SUBMISSION_TEMPLATES`). Note: `frontend/public/` still contains three legacy 2025 `.docx` files (`8th Research Symposium On Computing 2025`), which were intentionally not deleted and not linked as 2027 templates.
2. **Confirmed Submission File Extensions & Size Limits:** `.ppt/.pptx` and `.doc/.docx` are currently configured as proposed candidates per Section 13.2; confirm with faculty whether `.pdf` or specific size limits apply.
3. **Day 1 & Day 2 Detailed Timings / Speakers / Venues:** Session titles for Day 1 (Sessions 1–4) are synchronized from the leaflet, while exact timings, speakers, and rooms are not yet published.
4. **Fee Policy Clarifications:**
   - Late registration cutoff date (to switch between Regular ₹199 / Early Bird ₹800 and Late ₹250 / ₹1000).
   - Whether WCE free registration also applies during the late registration period.
   - Policy for mixed teams (WCE + non-WCE members).
   - Online payment / QR mechanism for non-WCE Poster & IPS registrations (if online fee collection is desired in `IPS.jsx` / `PosterPresentation.jsx` before Jan 1, 2027).
5. **Hackathon Approval:** Remains disabled via `FEATURE_FLAGS.enableHackathon = false`.

---

## 6. Known Limitations & Deployment Readiness

- **Database & Uploads in Local Environment:** The live local server on `http://localhost:5000` is serving the built frontend and API routes, but MongoDB DNS resolution (`cluster0.xfsqn.mongodb.net` in `.env`) failed with `ENOTFOUND` in the current local environment and Cloudinary keys in `.env` are placeholders unless updated with live credentials. Form submissions cannot persist to MongoDB/Cloudinary until reachable `MONGODB_URI` and valid Cloudinary credentials are active.
- **Visual/Responsive Browser Verification:** Requires manual browser check (or enabling Chrome remote debugging for automated QA) across `320px`, `375px`, `425px`, `768px`, `1024px`, and `1440px`.
- **Deployment Readiness:** Production build (`frontend/dist`) and backend code are ready for review. No automatic Git push or Render deployment was performed.

---

## 7. Recommended Next Steps

1. Review the locally running site at `http://localhost:5000` across mobile and desktop widths.
2. Supply official 2027 PPT and Research Summary template files into `frontend/public/templates/` and flip `available: true` + `url` in `frontend/src/constants/index.js`.
3. Confirm with faculty: non-WCE Poster/IPS payment collection method (QR/receipt vs on-desk), late-registration cutoff date, mixed-team policy, and Day 1–3 timings/venues.
4. Verify live `MONGODB_URI` and Cloudinary credentials in `.env` / Render dashboard before January 1, 2027 registration opening.
