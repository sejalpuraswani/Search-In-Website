# Search-In — Product Requirements Document

## Overview
A 4-page production-ready company website for **Search-In** — an India-based IT services, custom product development, and AMC (Annual Maintenance Contract) firm. Domain: searchintech.in.

**Tagline:** Engineering Solutions. Powering Growth.

## Architecture
- **Frontend:** React (CRA) + React Router v7 + Tailwind v3 + lucide-react icons + sonner toasts. Fonts: Syne (display), DM Sans (body), JetBrains Mono (tech tags).
- **Backend:** FastAPI (all routes under `/api`). MongoDB via motor for storing contact inquiries (`contact_inquiries` collection).
- **No third-party integrations** in v1 (no email service, no analytics, no payments).

## User Personas
1. **SMB/Startup founder** evaluating an IT partner to build an MVP or maintain existing software.
2. **Operations/IT lead at an enterprise** looking for AMC or infrastructure consulting.
3. **Procurement/HR contact** validating credibility before forwarding to leadership.

## Core Requirements (static)
- 4 pages: Home, Services, About, Contact.
- Sticky header with backdrop blur, mobile hamburger overlay.
- Strict design system: brand blue `#1B3FE4`, deep navy `#0D1B4B`, electric cyan `#00C2FF`, CTA orange `#FF6B2B`, light bg `#F8F9FF`, dark bg `#0A0F2C`.
- Realistic, professional copy (no lorem ipsum).
- Custom CSS/SVG illustrations (no stock photos).
- Three responsive breakpoints (mobile/tablet/desktop), 1200px max content width.
- Contact form with client + server validation; stores leads in MongoDB.
- Per-page SEO meta titles & descriptions.
- Reduced-motion media query honored.

## What's Been Implemented (2026-06-03)
- ✅ Header (`/app/frontend/src/components/Header.jsx`) — sticky, scroll-aware, mobile overlay menu.
- ✅ Footer (`/app/frontend/src/components/Footer.jsx`) — 4 columns + social links + dynamic copyright year.
- ✅ Home page — hero with animated illustration & floating tech badges, services overview (3 cards), Why Us (4 feature boxes), Process timeline (4 steps), gradient CTA banner.
- ✅ Services page — hero, IT Services block, Custom Product Development block, 3 AMC pricing-style cards ("Most Popular" on Standard), tech stack marquee (20 techs).
- ✅ About page — hero, Our Story w/ stat callouts, Mission & Vision dark cards, 4 Core Values, CTA banner.
- ✅ Contact page — contact details aside, lead form (7 fields incl. service & budget dropdowns), client validation, success state, sonner toasts.
- ✅ Backend: `POST /api/contact`, `GET /api/contact`, `GET /api/health`. EmailStr + length validators via Pydantic.
- ✅ Backend pytest suite at `/app/backend/tests/test_search_in_api.py` (6/6 passing).
- ✅ E2E testing via `testing_agent_v3`: 100% backend, 100% frontend.

## Backlog (Prioritized)
### P1
- Email notification of new contact inquiry (Resend/SendGrid integration).
- Admin dashboard to view inquiries from the browser (currently DB-only).
- Sitemap.xml + robots.txt for SEO indexing.

### P2
- Case studies / portfolio section.
- Client logo strip and testimonials.
- Animated counters on hero trust row (50+ / 5+ / 24/7).
- Blog (deferred per spec).
- Google Analytics / PostHog dashboard for marketing team.

### P3
- Multilingual (Hindi/Marathi) support.
- Theme toggle (light hero variant).

## Next Tasks
- Wire up email notifications to `solutions@searchintech.in` so leads aren't only in DB.
- Add lightweight admin view at `/admin/inquiries` (basic auth) to triage leads.
