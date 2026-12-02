---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["harta.html"]
---

# Surface brief: Introducere + Hartă

Scope: index.html (Persuade) and harta.html (Operate), one shared world. Audience: ZebraHack jury first; citizens, journalists, NGOs. Action: search a company and open its footprint on the map. Constraints: CLAUDE.md tasks 1–6, static HTML/CSS/JS, Leaflet, Romanian copy, demo data labeled synthetic.

## Direction contract

THESIS: The app is a forester's stand map (hartă de amenajament silvic): parcels tinted by species, parcel numbers, contours, a title cartouche and a legend, with a company's transport footprint surveyed over it. Refuses the category default of a green gradient hero with icon cards.

OWN-WORLD: Cool map paper ground, ink neatlines with coordinate ticks, species tints as named roles (molid, brad, fag, stejar, pin, carpen), hatching for conifers, brown contours, surveyor blue-violet routes, vermilion for the selected route and the radius. Archivo in several widths as cartographic lettering; tabular numerals. Panels are map sheets with neatlines, the title block is a cartouche, explanations are legend entries.

STORY: The visitor sees a real-looking stand map with one company's footprint drawn on it, understands "company → routes → zone" before reading, then reads why monitoring matters, where data comes from, what the radius means, and searches a company.

FIRST VIEWPORT: Full-bleed authored SVG stand map. Top-left cartouche (double rule) with the h1, lead and a working search form (role toggle + name + "Intră în aplicație" submit → harta.html?role&q). Bottom-right legend box with species swatches, route, zone, scale bar, north arrow. Footprint draws itself from the depot.

FORM: Grounded candidate 1 of 7 (picked by the user over the roll's assigned candidate 6), seed:8320401f63aa909d. Signature interaction: the survey draw of routes and the radius sweep; cross-document view transitions keep the header and sheet frame continuous between pages; Leaflet flies to a company's footprint.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
