# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and JavaScript only, with front-end libraries loaded from a CDN via `<script src>`. No backend, server-side rendering, bundler or transpiler (from CLAUDE.md, hackathon rule). Map: Leaflet with OpenStreetMap tiles.

## Users

Primary audience for this iteration: the ZebraHack jury, who judge the app at a demo and need to understand it and be impressed within seconds. The product's stated end users are citizens, journalists and NGOs who want to see where a timber company operates and use it as a starting point for investigations.

## Product Purpose

Shows the "raza de acțiune" (range of action) of an economic agent in the Romanian timber industry, based on SUMAL 2.0 transport data: the company's transport routes on an interactive map, an approximate coverage zone (center + radius), and a table of transports (aviz, species, volume, GPS points, last update). Success: a visitor picks a company and immediately sees where its timber moves.

## Positioning

Turns raw SUMAL 2.0 transport records into a per-company geographic footprint: one company, all its routes, one estimated zone. Inspectorul Pădurii checks a single transport; this shows a company's whole pattern.

## Operating Context

Two pages: an intro page (Introducere) explaining the problem and the app, and the map page (Hartă / Rază de acțiune) with search, map, details and transport table. Data from ZebraHack3.0 Data API (`GET /companies`, `GET /routes`, header `X-App-Key` = team name). Content language: Romanian.

## Capabilities and Constraints

- Search companies by role (emitent / destinatar) and name; select one to load its routes.
- Map draws routes (GeoJSON LineString / MultiLineString) and the coverage circle; route ↔ table row highlighting is synced.
- State (role, search, company) lives in the URL.
- Demo mode (`?demo=1`) with locally generated synthetic data, labeled as such, because the live API is currently unreachable.
- All CLAUDE.md acceptance criteria (Tasks 1–6) are binding; intro content must stay static (no API calls).

## Brand Commitments

None binding. The user explicitly allowed changing everything except functionality and CLAUDE.md requirements.

## Evidence on Hand

No real company data available yet (API returns 404 / CORS). Demo data is synthetic and must stay labeled. No photos, logos or press assets. Do not invent statistics about deforestation.

## Product Principles

- Show the footprint, don't accuse: the radius is an estimate and a starting point, never proof.
- Instrument, not campaign: calm and factual, never alarmist or activist.
- Not a startup product and not a bureaucratic portal: it should feel crafted and civic at once.
- First seconds count: the mechanism (company → routes → zone) must be legible immediately.

## Accessibility & Inclusion

WCAG AA contrast, keyboard access to list, table and routes, touch targets for mobile, reduced-motion support.
