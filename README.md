# PulseCrafts Global — Level 2/3 Lead Website
Production static site for pulsecrafts.com (Vercel; domain DNS in Squarespace).
Services: Staffing, Cloud, AI, Application Development, Digital Marketing. Contact: sales@pulsecrafts.com only.
Level 3: consent-gated visitor intelligence via /api/visit (IP + approx geo from Vercel headers),
leads via /api/lead, owner dashboard at /dashboard.html (not linked publicly, password-gated).
Required env: ADMIN_PASSWORD (dashboard).
Optional env: LEAD_WEBHOOK_URL, VISIT_WEBHOOK_URL (durable CRM/Sheets storage),
RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL) for lead email alerts.
Note: in-memory API store resets on cold start — set webhooks for durable records.
Level 4: Pulse AI chatbot (bottom-right) via /api/chat — rule-based, no AI API key required.
Qualifies leads step-by-step and submits to /api/lead with source "Pulse AI chatbot".

Visuals: photographic Unsplash backgrounds (hero office team, services app-dev, journey data centre, inside-build AI neural, closing marketing team) with light pale-teal overlays; image cards for services/industries/blueprints/insights/global; animated orbit/ECG/marquee/architecture; lazy-loaded with alt text.

Pulse AI advanced: set `OPENAI_API_KEY` (optional `OPENAI_MODEL`, default gpt-4o-mini) in Vercel for LLM replies; without it the advanced rule engine answers. Booking flow stays deterministic.
