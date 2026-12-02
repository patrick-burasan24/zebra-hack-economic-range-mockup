---
name: Raza de acțiune a agentului economic
description: A forester's stand map with a timber company's transport footprint surveyed over it.
colors:
  mark: "#c1401f"
  mark-hi: "#a6361a"
  mark-tint: "rgba(193, 64, 31, .08)"
  route: "#34408f"
  molid: "#6b998b"
  brad: "#86ae9f"
  fag: "#9cc27c"
  stejar: "#d8bd6a"
  pin: "#8eab6b"
  carpen: "#b9d19a"
  other-species: "#c9d0c6"
  contour: "#9a6b3f"
  water: "#2f6f9f"
  paper: "#eef1ea"
  sheet: "#f8f9f5"
  field-white: "#ffffff"
  ink: "#17231c"
  ink-2: "#4a574e"
  rule: "#b3bdb5"
  rule-soft: "#d5dcd5"
typography:
  display:
    fontFamily: "Archivo, 'Archivo H1 Fallback', sans-serif"
    fontSize: "clamp(2.1rem, 4.4vw, 3.5rem)"
    fontWeight: 750
    lineHeight: 1.02
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 116"
  headline:
    fontFamily: "Archivo, 'Archivo H2 Fallback', sans-serif"
    fontSize: "clamp(1.95rem, 4vw, 3rem)"
    fontWeight: 750
    lineHeight: 1.08
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, 'Archivo Fallback', system-ui, sans-serif"
    fontSize: "1.08rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Archivo, 'Archivo Fallback', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, 'Archivo Fallback', system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 800
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 110"
  map-lettering:
    fontFamily: "Archivo, 'Archivo Fallback', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    fontVariation: "'wdth' 80"
rounded:
  none: "0px"
  tick: "2px"
  control: "4px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  panel-gap: "1rem"
  section: "clamp(4rem, 9vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.3rem"
    height: "48px"
  button-mark:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.3rem"
    height: "48px"
  button-mark-hover:
    backgroundColor: "{colors.mark-hi}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.65rem 1.3rem"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field-white}"
  input-field:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 0.85rem"
    height: "46px"
  role-switch-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field-white}"
    rounded: "{rounded.tick}"
    height: "40px"
  panel-sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  company-card:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.85rem 1rem"
  transport-row-active:
    backgroundColor: "{colors.mark-tint}"
    textColor: "{colors.ink}"
  badge-emitent:
    textColor: "{colors.route}"
    typography: "{typography.label}"
    rounded: "{rounded.tick}"
    padding: "1px 7px"
  badge-destinatar:
    textColor: "{colors.mark-hi}"
    typography: "{typography.label}"
    rounded: "{rounded.tick}"
    padding: "1px 7px"
  chip-species:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tick}"
    padding: "1px 7px 1px 4px"
---

# Design System: Raza de acțiune a agentului economic

## Overview

**Creative North Star: "Harta de amenajament silvic"**

Every surface is a sheet of a Romanian forest management stand map. Parcels are tinted by species, conifers carry hatching, brown contours run under everything, and a company's transport footprint (a depot, its routes, its landing points, its radius) is surveyed over the map in surveyor's blue-violet ink and red pencil. The title block is a cartouche. Explanations are legend entries. Panels are map sheets framed in ink. Nothing here is a generic web card. Each element borrows a device a forester would recognise on a printed plan.

Density is that of a working plan: thin ink rules, small tracked labels, tabular figures, and generous paper between sheets. The page is calm and factual. It is an instrument, not a campaign. Colour carries map meaning first and decoration never. The one loud colour, vermilion, means "this one, here, act". Depth comes from double rules and paper tones, with only two soft shadows for sheets that float above the map.

Motion behaves like a survey being drawn: the depot is pinned, the radius is drawn out like a compass leg, the ring is traced from its tip, routes are inked one by one, and only then does the cartouche lift into place. On the live map, Leaflet flies to the footprint with the overlay hidden, and the zone grows and the routes draw after it lands.

**Key Characteristics:**
- Cool map-paper ground (paper) with lighter sheets (sheet) and white only for fields, cards and table rows.
- Species tints are a closed legend: molid, brad, fag, stejar, pin, carpen, plus a neutral for other species.
- Blue-violet for every route; vermilion for the selected route, the radius, the primary action and focus.
- Archivo variable, with the width axis assigning role: wide for titles, normal for reading, condensed for lettering on the map.
- Square sheets with ink neatlines and double rules; 4px only on controls, 2px on chips and badges.
- Dashed lines mean estimate: the radius ring, the zone swatch, the caveat note.
- A survey-draw motion grammar, with full reduced-motion fallbacks.

## Colors

A cool, desaturated forest-plan palette: grey-green paper and ink, muted species tints, two survey inks and one red pencil.

Measured contrast (WCAG): ink on paper 14.2:1 and on sheet 15.4:1; faded ink on paper 6.7:1, on sheet 7.2:1, on white 7.6:1 and on the vermilion wash 6.9:1; white on vermilion 5.2:1 and on pressed vermilion 6.6:1; pressed vermilion text on sheet 6.3:1; route blue-violet on white 9.2:1; stream blue on sheet 5.1:1; the footer's pale text on ink 11.1:1; the field placeholder on white 5.7:1. Vermilion itself as text on sheet is 4.9:1, so text-size vermilion uses mark-hi.

### Primary
- **Red Pencil Vermilion** (mark): the selected route, the radius ring and radius tag, the primary call to action ("Intră în aplicație"), the focus ring, the current-page underline in the nav, link underlines, the inset-title rule and the last itinerary stop. Paired with white text at 5.2:1.
- **Pressed Vermilion** (mark-hi): hover of the vermilion button, the destinatar badge, error text and the active row's volume figure. Darker for text-size legibility.
- **Vermilion Wash** (mark-tint): the 8% fill under the active table row, the zone swatch in legends, the caveat note and symbol zones.

### Secondary
- **Surveyor Blue-Violet** (route): every transport route, on the hero, the callout, the live map and the empty-state drawing; the emitent badge; volume figures and volume bars; itinerary stops and their dotted connector; landing-point outlines.

### Tertiary
- **Molid** (molid) and **Brad** (brad): blue-green conifer tints, always paired with hatching (45° for molid, -45° for brad), in parcels and swatches.
- **Fag** (fag), **Pin** (pin), **Carpen** (carpen): yellow-to-olive broadleaf and pine tints. Pin parcels carry a dot screen.
- **Stejar Ochre** (stejar): oak parcels. It is also the text-selection colour and the footer link underline, its only uses outside the legend.
- **Other Species** (other-species): the fallback swatch for any species not in the legend.
- **Contour Brown** (contour): contour lines (thin at 50% opacity, index contours heavier at 70%) and the contour legend sign.
- **Stream Blue** (water): streams, their toponymy, and the water symbol.

### Neutral
- **Map Paper** (paper): the page ground, the header, the hero map ground and the role-switch track.
- **Sheet** (sheet): panels, insets, tinted sections, the legend and cartouche (at 95% over the map), table headers and the gap colour in halo rings.
- **Field White** (field-white): text inputs, company cards, table rows and chips. White means "a record you can touch".
- **Ink** (ink): text, neatlines, panel frames, the primary button, the footer ground.
- **Faded Ink** (ink-2): secondary text, labels, intros and notes.
- **Rule** (rule) and **Soft Rule** (rule-soft): dividers in lists and the facts grid, card borders at rest, table row outlines.

### Named Rules
**The Red Pencil Rule.** Vermilion marks; it never paints. It appears as lines, rings, small fills (buttons, the last stop, landing point) or an 8% wash, never as a section or panel background. On any map (hero, callout, live map, empty-state drawing) it means only the selected route and the radius: ring, radius line, radius tag, zone hatch and the selected route's landing point.

**The Closed Legend Rule.** Species tints mean species. They appear in parcels, swatches and chips through the same mapping (molid, brad, fag, stejar/gorun, pin, carpen, other), never as UI chrome. Stejar in text selection is the single sanctioned exception.

**The One Route Ink Rule.** All routes are blue-violet at rest; only the selected one turns vermilion and thickens. Never colour routes by category.

## Typography

**Display Font:** Archivo variable, wdth 62–125, wght 400–800 (Google Fonts), with size-matched Arial fallback faces
**Body Font:** Archivo (same family)

**Character:** One grotesque used the way a cartographer uses lettering: the width axis, not a second family, separates titles, reading text and on-map labels. Fallback faces ('Archivo Fallback' at 98.4%/98%, 'Archivo H1 Fallback' at 116.8%, 'Archivo H2 Fallback' at 112.7%, all on local Arial) keep text from reflowing when the web font arrives.

### Hierarchy
- **Display** (750, clamp(2.1rem, 4.4vw, 3.5rem), 1.02, wdth 116): the cartouche h1 only.
- **Headline** (750, clamp(1.95rem, 4vw, 3rem), 1.08, wdth 112): section h2s and the closing line, held to 18–26ch. The company name on the map page uses the same face at clamp(1.45rem, 2.4vw, 1.95rem); the panel title uses 1.55rem.
- **Title** (700, 1.08–1.2rem, 1.25): h3 in legend entries, the itinerary and table heads; inset titles at 1.35rem wdth 112 with a 2px vermilion underrule.
- **Body** (400, 1rem, 1.6): reading text at 58–60ch; leads at 1.02–1.14rem and section intros at 1.1rem in faded ink.
- **Label** (800, 0.72rem, 0.08–0.1em, wdth 110, uppercase): table headers, facts terms, role badges, mobile row labels. The legend title uses 0.8rem, 0.14em, wdth 120.
- **Map lettering** (700, 13px, wdth 80): parcel numbers with 10px species codes; toponymy in italic 600 15px with a paper halo; the road name in uppercase 0.12em; coordinates at 12px wdth 85; the radius tag at 14px wdth 90.

### Named Rules
**The Width Is Role Rule.** Wide (wdth 108–120) for titles, the brand line and the legend title; normal for reading; condensed (wdth 80–90) for anything lettered on the map. Don't add a second typeface to get contrast.

**The Tabular Figures Rule.** Every number a reader compares (counts, coordinates, volumes, scale, dates in lists and tables) is set with tabular-nums.

## Layout

The intro page is a full-bleed stand map (hero min-height clamp(640px, 100svh minus the header, 920px)) with a three-column sheet over it: the cartouche top-left (max 560px), open map in the middle, the legend bottom-right (max 280px). Below it, full-width map-sheet sections alternate paper and sheet tones, separated by single ink rules, with section padding (section) and a 1200px container with a fluid gutter (gutter). Content sections use a 0.9fr / 1.1fr split with a sticky heading, an even two-column prose plus figure, auto-fit insets (min 340px), and a three-stop itinerary.

The map page is an app grid filling the viewport below the header: a 360px search sheet beside a map area whose rows are the map (min 320px, 1.35fr) and the details sheet (1fr), all gapped by panel-gap. Lists and the details sheet scroll internally with overscroll containment.

Breakpoints:
- **1100px:** the search sheet narrows to 300px.
- **1000px:** the hero legend moves into the second column.
- **900px:** the hero map becomes a 34svh band (220–420px) with the cartouche overlapping it by 2.5rem, and the long toponym swaps to a short placement. Splits stack, the itinerary turns vertical with a vertical dotted connector, the app becomes one column, the list caps at 44vh, the map takes 62vh (320–640px) and selecting a company scrolls to the map.
- **760px:** the header shrinks to 62px, the subtitle hides, and the nav becomes a hamburger with a clip-path drop sheet.
- **640px:** legend-entry rows drop the third column, the facts grid becomes two columns, and the transport table becomes stacked cards with labelled cells.
- **480px:** the hero search stacks, segments share width and the closing button goes full width.

**The 44px Rule.** Every tap target is at least 44px: buttons are 48px, nav links, footer links and text links 44px, the role segments 40px inside a 3px padded track, and Leaflet zoom buttons 44px on coarse pointers (38px on fine ones).

## Elevation & Depth

The system is flat paper. Depth is drawn, not cast: an ink frame plus a second line (an outer outline offset 3–4px on the neatline and the map frame, an inner outline offset -7px on the cartouche, an inset 5px rule inside insets) says "this is a sheet". The header has a double bottom rule. Shadows exist only for sheets that float over a map or lift on interaction. Hover on buttons and focus on fields is a halo ring (a sheet-coloured gap and then an ink or vermilion ring), not a lift.

### Shadow Vocabulary
- **Sheet** (`box-shadow: 0 1px 1px rgba(23, 35, 28, .06), 0 10px 24px -14px rgba(23, 35, 28, .28)`): the hero legend, the callout map, the selected company card, Leaflet controls and tooltips.
- **Lift** (`box-shadow: 0 2px 3px rgba(23, 35, 28, .08), 0 18px 34px -16px rgba(23, 35, 28, .36)`): inset hover, the mobile nav drop sheet, the map loading pill.
- **Halo** (`box-shadow: 0 0 0 3px #f8f9f5, 0 0 0 4.5px <ink | mark>`): button hover (ink, or mark-hi on the vermilion button) and field focus-within (mark).

### Named Rules
**The Double Rule.** A framed thing gets a second line, not a shadow. Reach for a shadow only when a sheet sits over the map or responds to the pointer.

## Shapes

Sheets are square: the cartouche, legend, panels, insets, map frame, facts grid and callout map have no radius. Controls (buttons, fields, the role switch, company cards, Leaflet bars) have a 4px corner (control). Small printed marks (badges, chips, segment fills, table-row ends, tooltips) have a 2px corner (tick). Circles are reserved for the zone, the depot and the brand compass. Landing points are small squares, as on a plan.

**The Dashed Means Estimate Rule.** A dashed vermilion line marks something approximate: the radius ring, the zone swatches, the caveat note's border and the loading spinner. Solid lines are measured or recorded things.

## Components

### Buttons
Firm, inked and quiet until touched.
- **Shape:** gently squared (4px), 1.5px border, 48px tall, weight 700.
- **Primary:** ink fill with white text (button-primary). **Vermilion** (button-mark) is reserved for the action that opens the app.
- **Hover / Focus:** the halo ring (ink, or mark-hi on the vermilion button, which also darkens to mark-hi); a trailing arrow nudges 4px. Active drops the halo. Focus is the global 2.5px vermilion outline at 3px offset.
- **Ghost** (button-ghost): transparent with an ink border, filling to ink on hover. Used for table toggles and secondary error actions.
- **Text link:** bold, 44px tall, with a 1.5px vermilion underline that draws in from the left on hover. Inline links keep a vermilion underline at a 0.2em offset.

### Role switch (segmented)
- **Style:** an ink-bordered 4px track (sheet on the intro, paper on the map page) with 3px padding; segments are 40px, weight 700, in faded ink.
- **State:** hover tints 6% ink; the checked segment fills ink with white text (role-switch-selected); keyboard focus outlines the segment in vermilion.

### Inputs / Fields
- **Style:** white field, 1.5px ink border, 4px corner, 44–46px input, a search glyph in faded ink on the map page.
- **Focus:** a vermilion halo on focus-within; the caret and accent colour are vermilion.

### Cards / Containers
- **Panel sheet** (panel-sheet): sheet ground, 1.5px ink frame, square.
- **Company card** (company-card): white, 1px rule border, 4px corner, the full name in bold over a meta line with a role badge and the transport count. Hover inks the border; selected turns it vermilion with a 1.5px vermilion ring plus the sheet shadow.
- **Inset:** sheet ground, ink frame plus an inner 5px rule, a vermilion-underruled title, a lift shadow on hover.
- **Cartouche:** 95% sheet over the map, ink frame with an inner outline at -7px. It holds the h1, the lead and a working search form.

### Badges and chips
- **Role badges:** outlined, not filled. Uppercase label type with a 1.2px currentColor border; emitent in route blue-violet, destinatar in mark-hi.
- **Species chip** (chip-species): white, 1px rule border, 2px corner, an 11px species swatch then the name and volume.
- **Demo label:** the synthetic-data badge is the one off-palette mark (dark amber text on pale amber). It is reserved for labelling demonstration data.

### Navigation
- **Header:** sticky, 68px (62px under 760px), paper ground with a double ink bottom rule, a compass-rose logo that turns -20° on hover, and a two-line brand (a small condensed line over a wide bold title).
- **Links:** weight 650, a 6% ink wash on hover with a vermilion underline drawn to 35%; the current page carries the full vermilion underline and aria-current.
- **Mobile:** a 44px bordered hamburger morphs to an X; the nav drops as a sheet with ruled 44px+ rows, revealed by clip-path.

### Stand map (hero illustration)
- **Parcels:** an authored SVG of subcompartments whose shared edges are quadratic curves, filled with species tints at a 55% ink outline; molid and brad carry a 9px line hatch at 45° and -45°, pin a 12px dot screen, gol (clearing) is sheet.
- **Terrain:** brown contours under everything (thin and index), a stream and a dash-dot forest road both drawn along parcel limits, never cutting through a parcel's middle.
- **Lettering:** parcel numbers with species codes in condensed map lettering; toponymy in italic with a 5px sheet halo (paint-order stroke), a short placement swapped in under 900px.
- **Footprint:** crossed-circle depot, blue-violet routes, sheet-filled landing squares, the dashed vermilion ring over a 42% sheet wash, the dotted radius line and its framed tag.

### Legend and map furniture
- **Legend box:** 95% sheet, ink frame, a wide tracked uppercase title over an ink rule, a three-column species grid of 14px swatches (hatched for conifers), route, selected-route and zone signs, terrain signs (contour, stream, dash-dot forest road, gol), a 4-segment ink scale bar, a north arrow, and an italic note that the illustration is synthetic.
- **Neatline:** a 1.5px ink frame inset 14px with an outer 1px outline, ticks every 10%, and condensed tabular coordinate labels on paper chips (some are dropped under 900px).
- **Live map (Leaflet):** OSM tiles toned toward map paper (`grayscale(.8) sepia(.18) hue-rotate(45deg) contrast(.92) brightness(1.05)`). The zone is a vermilion dashed circle with a 45° vermilion hatch fill. Routes are route blue-violet at 2.5px and 0.8 opacity; the active route is vermilion at 6px. The depot is a crossed circle marker. Zoom bars are inked and square-ish, the metric scale control sits top right, tooltips are framed sheets, and the map legend repeats the three signs bottom-left.

### Legend-entry lists
- **Entries** (why it matters) and **key** (risks): a 1.5px ink top rule, rows separated by 1px rules, a 44px conventional-sign symbol drawn from the map's own vocabulary (species squares, hatches, contours, streams, zone and route), then a title and a faded-ink explanation. The key uses a three-column grid (symbol, title, text) that collapses to two columns under 640px.

### Callout map and itinerary
- **Callout map:** a framed mini stand map (8px sheet mat, sheet shadow) with the depot, routes, landing squares, a dashed zone, a radius line and ink leader-line labels with paper halos.
- **Itinerary:** three numbered 44px stops in route blue-violet joined by a dotted route line; the final stop is solid vermilion. It turns vertical under 900px.

### Details: facts grid, note and transport table
- **Facts grid:** a ruled definition grid inside a 1px ink frame (auto-fit, min 140px) with label-type terms and bold tabular values: role, radius in km, the centre as ° N / ° E, last activity, transport count. It is followed by the **fact note**, a small faded-ink caveat that stays neutral in tone.
- **Caveat note** (intro): a dashed vermilion border on the vermilion wash.
- **Transport table:** separated white rows (4px spacing) outlined in soft rule, sorted by volume, with a sticky label-type header over an ink rule. Hover outlines the row in ink; the active row gets a 2px vermilion inset and the wash. Rows are keyboard focusable and sync with the map.
- **Volume bar:** a 96px by 7px gauge under each volume. Its length is the route's volume as a share of the largest; the fill is a blue-violet diagonal hatch ending in a 1.5px ink tick, like a scale bar, and it turns to a vermilion hatch on the active row.
- **Collapse:** "Ascunde / Arată transporturile" collapses the table by animating grid rows from 1fr to 0fr with a fade; the collapsed table is made inert.
- **States:** a dashed vermilion spinner with "Se încarcă…", "Niciun rezultat" with a hint, and "Eroare la încărcare" in mark-hi with retry and demo actions. The empty details state is a small drawn footprint (zone, routes, depot).

### Motion: the survey draw
- **Eases:** ease `cubic-bezier(.16, 1, .3, 1)` for arrivals, ease-in `cubic-bezier(.5, 0, .75, 0)` for exits, ease-draw `cubic-bezier(.45, 0, .2, 1)` for strokes. Only transform, opacity, stroke offsets and clip-path animate.
- **Hero, first entry:** the depot pins (0.05s); the radius line draws through a mask (0.25s), then the ring is traced from its tip (0.65s); the zone fades in; routes draw at 50ms steps with pathLength=1; the selected route and landing points follow; the radius tag appears; the cartouche lifts at about 2.05s and the legend at 2.3s. Same-origin returns that are not reloads set `html.intro-seen` and skip the whole sequence.
- **Between pages:** cross-document view transitions keep the header as its own stable group (view-transition-name site-header) while the root fades out over 0.14s (ease-in) and rises 8px in over 0.25s (ease, 0.05s delay).
- **Live map, selecting a company:** the details panel replays its rise (8px, 0.45s, transports 0.06s later); the map flies with flyToBounds over 0.9s (padding 36, max zoom 11) with the overlay pane hidden and the new layers held invisible. After landing (moveend, with a 1.4s safety timeout) the zone circle grows from the centre through setRadius (500ms, ease-out cubic), the depot pins in, and routes draw with pathLength=1 (0.45s, 40ms + 15ms each, capped at 10). The footprint settles about 650ms after landing. Table rows rise 8px at 30ms steps (capped at 12).
- **Row to route:** clicking a row or route flies to that route (padding 48, max zoom 12), again with the overlay hidden in flight; the route turns vermilion at 6px with a stroke transition.
- **Mobile nav:** the drop sheet is revealed with clip-path (inset 0 0 100% 0 to inset 0 0 -40px 0, 0.4s ease) and hides with visibility after 0.35s; the hamburger bars morph to an X.
- **Reduced motion:** smooth scrolling is off, view transitions are removed, all durations collapse to 0.01ms with no delays, map moves are instant fits, zone growth and route drawing are skipped, and the spinner slows to 2.4s.

### Labels and microcopy
- Address the reader as "tu". Use one word per concept: firmă, transport, aviz, raza de acțiune, centrul activității.
- Romanian number formatting (`ro-RO`) with "de" plurals for counts of 20 and over (except 101–119 and so on), e.g. "20 de transporturi".
- Wording required by the brief is kept verbatim: "Intră în aplicație", "Se încarcă…", "Niciun rezultat", "Eroare la încărcare", "Ascunde / Arată transporturile", "Cum funcționează aplicația".
- Next to a named company, the language stays neutral, and the radius is always framed as an estimate: "Un tipar neobișnuit nu înseamnă, singur, o ilegalitate."
- Product and system names (SUMAL 2.0, ZebraHack, company names, aviz numbers) are marked translate="no".

## Do's and Don'ts

### Do:
- **Do** set every surface on map paper or sheet, framed in ink, with a second rule rather than a shadow (The Double Rule).
- **Do** take symbols from the map's own vocabulary: species squares with hatching, contours, streams, the dashed zone, route lines and a crossed-circle depot.
- **Do** keep vermilion for the selected route, the radius, the single primary action, focus and underlines (The Red Pencil Rule).
- **Do** draw routes in blue-violet and give species their legend tint through the same mapping everywhere (The Closed Legend Rule).
- **Do** use Archivo's width axis for hierarchy and tabular figures for every compared number.
- **Do** dash what is estimated and keep solid lines for recorded data (The Dashed Means Estimate Rule).
- **Do** animate like a survey: pin, draw, trace, then reveal the text, and give every sequence a reduced-motion path.
- **Do** keep tap targets at 44px or more, and label demonstration data as synthetic wherever it appears.

### Don't:
- **Don't** use a green gradient hero, icon-card grids, or generic rounded SaaS cards; the surface is a stand map, not a landing template.
- **Don't** fill large areas with vermilion or use species tints as UI chrome.
- **Don't** colour routes by category or species; one route ink, one selection colour.
- **Don't** introduce a second typeface or system display faces; contrast comes from width and weight within Archivo.
- **Don't** round sheets; only controls (4px) and small printed marks (2px) have corners.
- **Don't** word anything as an accusation; a radius or unusual pattern is a starting point for questions, never proof.
- **Don't** show OSM tiles at full saturation; they stay toned toward map paper so the footprint reads first.
- **Don't** use rows of icon cards, or glyph icons in place of conventional signs; explanations are legend entries with a drawn symbol.
- **Don't** give the header glass, blur or translucency; it is opaque map paper with a double ink rule.
- **Don't** lay a scrim or gradient over a map to make text legible; text sits on its own sheet (cartouche, legend, panel) or carries a paper halo.
- **Don't** let a volume bar or any gauge run under text; the bar sits on its own line below the figure.
- **Don't** let map labels or leader lines cross a route or the radius line; place them in open paper.
- **Don't** show demonstration data without the "Date demonstrative" badge or the legend's "date sintetice" note.
