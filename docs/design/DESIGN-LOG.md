# DESIGN-LOG: ebikesecurity.co.uk redesign (DADA)

## Traversal Plan

**Brief (one sentence):** Redesign the ebikesecurity.co.uk Astro site so it reads, on sight, as being about e-bikes and e-scooters, the ways thieves attack them, and the fix for each attack, while keeping the affiliate disclosure at the bottom of every page.

**Mode: Adaptive.** The site serves a public audience (UK e-bike and e-scooter owners) and earns from affiliate links, so it must be advanced yet acceptable (MAYA, Loewy).

**Run type: Full.** This is a redesign of an existing site ("make the site more visually related to..."), so nothing is frozen. Content (the 12 articles) is kept; only its presentation changes.

**Bound:** none stated by the person.

### Tooling inventory (Step 0)
| Job | Tool used |
|---|---|
| Render and navigate the anchor graph | none available (no Mermaid renderer); Mermaid text in this log |
| Compute the Frontier | by hand from the edge lines of references/anchor-graph.md (grep) |
| Track workflow state | the session task list (TaskCreate/TaskUpdate) |
| Run the panel | Agent tool: one sub-agent per literary reference, at most three at a time, each writing to a panel directory |
| Collect panel reports | panel directory on disk + scripts/collect_panel.py |
| Choose the panel | scripts/pick_panel.py --mode adaptive --run-type full --project ebikesecurity |
| Brief each seat | seats/<seat_id>.md prompt templates |
| Record the run | scripts/import_log.py and rate_seats.py into the local clone only (not upstream) |
| Measure the artifact | headless Chrome (Playwright) capture script; scripts/check_floor.py |
| Persist the log | this file, committed in the project repo |

### Deployment override
The DADA workflow ships every site Shadw- and Vercel-configured. **Overridden:** the owner said "site will be published elsewhere" (2026-12-18). The site stays a plain Astro static build (`npm run build` → `dist/`) for any static host, and no vercel.json/fluid.json is added. `og:image` is absolute on https://ebikesecurity.co.uk instead.

### Design pack
None fits. The nearest, `prometheus-seal` (security posture), is a fixed charcoal-and-ember house palette; the palette rule requires colour taken from this topic's own system. The stylesheet is written by hand from the topic palette (M2).

### Seed (exact labels)
- Stance: **Make It Bigger (Paula Scher)**
- Rules: **Grid Systems in Graphic Design (Josef Müller-Brockmann)**; **WCAG 2.2 Contrast and Perceivability (W3C)**
- Breaker: **Learning from Las Vegas (Venturi, Scott Brown, Izenour)**
- Counterpoint (dotted edge from Make It Bigger, "contrasts with"): **The Vignelli Canon (Massimo Vignelli)**
- Also reached: **Picture This: How Pictures Work (Molly Bang)** (Expression), **Signage and Wayfinding Design (Chris Calori)** (Welcome)

Chain: Make It Bigger (Paula Scher) -.->|contrasts with| The Vignelli Canon (Massimo Vignelli) -->|systems in| NYCTA Graphics Standards Manual (Massimo Vignelli, Bob Noorda); Grid Systems in Graphic Design (Josef Müller-Brockmann) -->|codifies| International Typographic Style (Swiss Style); The Principles of Universal Design (Ronald Mace et al.) -->|universal floor for| WCAG 2.2 Contrast and Perceivability (W3C); Critic: Provocateur (Debord) -->|answers orthodoxy with| Learning from Las Vegas (Venturi, Scott Brown, Izenour) -->|follows| Complexity and Contradiction in Architecture (Robert Venturi); Signage and Wayfinding Design (Chris Calori) -->|signage practice for| Wayfinding: People, Signs, and Architecture (Paul Arthur, Romedi Passini); Picture This: How Pictures Work (Molly Bang) -->|visual semantics for| Art and Visual Perception (Rudolf Arnheim).

Working idea: the site speaks the vernacular of **safety signage** (the Las Vegas lesson: the sign is the building). Attacks are drawn as prohibition/warning pictograms in safety red; each fix is the matching safe-condition sign in its topic colour. The landing graphic is one large drawing of an e-bike locked up, with a numbered marker for each of the six topics on the bike and around it, and the four attacks shown against it.

### Panel (from pick_panel.py, unedited)
| Seat | Why | File |
|---|---|---|
| Critic: Provocateur (Debord) | required by the adaptive panel minimum | seats/crit_prov_debord.md |
| Critic: Provocateur (Shklovsky) | required by the adaptive panel minimum | seats/crit_prov_shklovsky.md |
| Critic: Inclusion (Holmes) | required by the adaptive panel minimum | seats/crit_inc_holmes.md |
| Critic: Inclusion (Mace) | required by the adaptive panel minimum | seats/crit_inc_mace.md |
| Critic: Evidence (Cairo) | required: the artifact can be inspected (measurement seat from R0) | seats/crit_evid_cairo.md |
| Critic: Usability (Krug) | rated: shrunk score 0.878 over 124 rounds | seats/crit_use_krug.md |
| Critic: Craft (Bringhurst) | rated: shrunk score 0.863 over 41 rounds | seats/crit_craft_bringhurst.md |
| Critic: Perception (Johnson) | rotation: 0 rounds on record | seats/crit_perc_johnson.md |

Dotted pairs: crit_prov_debord -.- crit_use_krug, crit_prov_shklovsky -.- crit_use_krug.
Content-owner witness: the site owner (waveform06) for product, price and affiliate facts. No witness file is available in this session; the content is unchanged by this run except where a move must change it.

### Initial Frontier
| Candidate | Reached via (edge label, direction) | From anchor | Status |
|---|---|---|---|
| Topic palette from safety-sign colours | universal floor for (in) / contrast floor constrains (out) | WCAG 2.2 Contrast and Perceivability (W3C) | OPEN |
| Landing graphic summarising all six topics | contrasts with (dotted, out) | Make It Bigger (Paula Scher) | OPEN |
| Signage pictogram system for attacks and fixes | answers orthodoxy with (in) | Learning from Las Vegas (Venturi, Scott Brown, Izenour) | OPEN |
| Grid and topic bands on article pages | codifies (out) | Grid Systems in Graphic Design (Josef Müller-Brockmann) | OPEN |
| Restraint check: one system, not a casino | systems in (out) | The Vignelli Canon (Massimo Vignelli) | OPEN |
| Picture semantics: weight, diagonals, red as threat | visual semantics for (out) | Picture This: How Pictures Work (Molly Bang) | OPEN |
| Wayfinding: topic colour as signage | signage practice for (out) | Signage and Wayfinding Design (Chris Calori) | OPEN |
| R0 objections | premortem | — | added after R0 |

## Panel Reports

### Panel, WHOLE, round R0 (premortem; artifact examined: dist/ at localhost:4321, screenshots /home/claude/dada-work/R0/*.png, evidence R0/evidence.md)
Reports on disk: /home/claude/dada-work/panel/R0/<seat>.md (8 of 8 filed; one agent per reference).
| Critic | Anchor used | Observed in the work | Verdict PASS/OBJECT | Requested change |
|---|---|---|---|---|
| Critic: Provocateur (Debord) | The Society of the Spectacle, theses 1 and 12 | Green gradient band, no bike, thief or tool; "security that actually works"; "grinder-resistant" with no test; "never affects our recommendations"; TBC cells in ranked lists | OBJECT | Show a real attack and its answer; cut unbacked claims; unrated items out of the ranking |
| Critic: Provocateur (Shklovsky) | Art as Technique | Habitual SaaS hero; six identical tiles; the grinder buried in prose; bike and scooter never drawn | OBJECT | One estranged image of attack and answer; attack glyph paired with each layer; draw the bike and scooter |
| Critic: Inclusion (Holmes) | Mismatch | 22 targets under 24px; table clipped on phone, empty first th; Sold Secure/ART jargon unexplained; _blank links unannounced | OBJECT | 44px targets; stacked table on phone, "Rank" header; ratings key; new-tab notice; captions for every picture; one-row phone nav |
| Critic: Inclusion (Mace) | The Principles of Universal Design, P4, P6, P7 | 80 tab stops, ring only by browser default; ring 3.04:1 on buy links, 1.06:1 on footer; .btn invisible in forced colours; "to you.How" missing space | OBJECT | Site focus style ≥3:1 everywhere; .btn border; 44px targets; hidden topic names on repeated links; fix the space |
| Critic: Evidence (Cairo) | How Charts Lie | Only graphic is the 28px logo; first topic card at 935px on 375; hero lists five layers, omits second locks; "every main lock is Diamond" false (DXXL TBC) | OBJECT | One graphic naming all six topics complete above the fold at both sizes; 44px targets; fix the Diamond claim; no invented figures |
| Critic: Usability (Krug) | Don't Make Me Think | Five-second and trunk tests pass; phone nav a 3-row wall; scooters absent from first screen | OBJECT (F3, F4 only) | Phone nav one row or menu; say "e-bikes and e-scooters"; keep worded topics, plain h1, breadcrumbs |
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | Measure 85–90 characters; table prices wrap, proportional digits; "101 x 197mm"; white-space: pre-line | OBJECT | Measure ~66ch; tabular nums, nowrap prices; × with thin space; remove pre-line |
| Critic: Perception (Johnson) | Designing with the Mind in Mind | Six identical tiles; twelve identical link pairs; 4+1 plan orphans step 5; clipped table; no picture of attack or fix | OBJECT | Distinct glyph and tint per topic; attack-to-fix pair per tile; plan in one sequence; stacked table; attack-vs-fix illustrations |

Statements of meaning: a tidy, trustworthy-looking text site that never shows the bike, the scooter, the thief or the fix. Clarity is its asset (Krug); sameness and absence are its failure (Shklovsky, Johnson).
Artist questions: can a drawn attack-and-answer scene lead the page without pushing the words below the fold (Krug F5)?
Critic questions: which numbers will the graphic carry (Cairo F7)? Will pictures carry meaning only in image (Holmes F5)?
Opinions: unanimous OBJECT. Andon pulled: no.

#### Resolutions, round R0
| Finding | Resolution |
|---|---|
| Debord + Shklovsky + Cairo + Johnson: "first screen is a brochure; no attack, fix, bike or scooter drawn" | ADAPT (M2): signage scene of e-bike and e-scooter, four attacks, six numbered fixes, as the landing graphic |
| Cairo: "no graphic summarises the six topics; complete above the fold at both sizes" | ADAPT (M2): six numbered markers + worded legend, measured at 1280x800 and 375x812 |
| Cairo: "hero omits second locks" | ADAPT (M2): legend names all six |
| Krug: "scooters absent from first screen" | ADAPT (M2): h1 names e-bikes and e-scooters |
| Holmes: "attack/fix pictures must carry meaning in text" | ADAPT (M2, M3): every pictogram has a worded label; drawings have a text alternative |
| Cairo: "the graphic must not invent figures" | ADAPT (M2): the graphic carries no numbers except topic numbers 1–6 |
| Shklovsky + Johnson: "six identical tiles, twelve identical link pairs" | ADAPT (M3): attack→fix tiles, each with its own glyph and topic hue |
| Mace: "repeated link names don't say where they go" | ADAPT (M3): visually hidden topic names on repeated links |
| Johnson: "4+1 plan orphans step 5" | ADAPT (M3): plan as one sequence |
| Holmes + Mace + Cairo: "22 targets under 24/44px" | ADAPT (M4): nav, crumbs, footer and card links at ≥44px |
| Holmes + Krug + Johnson + Bringhurst: "phone nav wraps to 3 rows" | ADAPT (M4): one-row nav that scrolls sideways on phones, 44px chips |
| Mace: "focus ring only by browser default; weak on buy links and footer" | ADAPT (M4): site :focus-visible style measured ≥3:1 on every ground |
| Mace: ".btn invisible in forced colours" | ADAPT (M4): transparent border on buttons |
| Mace: "to you.How missing space" | ADAPT (M4) |
| Holmes + Johnson: "table clipped on phone; empty first header" | ADAPT (M5): stacked rows on phone with labels; first header "Rank" |
| Holmes: "Sold Secure / ART jargon unexplained" | ADAPT (M5): ratings key on lock pages |
| Holmes: "buy links open a new tab unannounced" | ADAPT (M5): visible "(opens in new tab)" text on buy links |
| Bringhurst: "measure 85–90 characters" | ADAPT (M5): measure ≤ 70ch |
| Bringhurst: "table figures wrap, proportional digits" | ADAPT (M5): tabular-nums, price cells nowrap |
| Bringhurst: "x for ×; no space before mm" | ADAPT (M6) |
| Bringhurst: "white-space: pre-line" | ADAPT (M5): removed; explicit line breaks in the Markdown |
| Debord: "security that actually works" | ADAPT (M6): reworded to what is checked |
| Debord: "grinder-resistant / resisting angle grinders with no test" | ADAPT (M6): attributed to the maker's claim and the Sold Secure rating |
| Debord: "never affects our recommendations" | ADAPT (M6): replaced with "Nobody pays for placement" |
| Debord + Cairo: "unrated item in a ranked list; every-main-lock-Diamond claim false" | ADAPT (M6): Hiplok DXXL moved out of the numbered ranking into "also worth a look", claim now true |
| Debord: "superlatives with no basis" | ADAPT (M6): "Toughest compact lock", "Maximum security" reworded to stated bases |
| Cairo: "ratings and prices lack a per-item source link" | DEFERRED: owner task; added to docs/LAUNCH-CHECKLIST.md (needs the owner's verified sources) |
| Cairo: "bytes field is not page weight" | OVERRULE (premise accepted, no change to the site): capture script fixed to use transferSize |
| Krug: "keep wordmark, plain h1, worded topics, breadcrumbs" | constraint carried into every move |
| Bringhurst: "type must not perform" | constraint carried into M1 |

## Decision Records

## Move M1: Safety-signal palette and signage type  (KEEP-THE-RULE)
Depends on: none
Anchors: Stance Make It Bigger (Paula Scher) | Rule WCAG 2.2 Contrast and Perceivability (W3C) | Rule Grid Systems in Graphic Design (Josef Müller-Brockmann) | Counterpoint The Vignelli Canon (Massimo Vignelli) (dotted edge from Make It Bigger (Paula Scher))
Intent: the colours and letters of the street signs a bike is locked beside. Topic colours come from the RAL "signal" family used for safety signs (DIN/ISO 3864 practice), adjusted only in lightness so each holds 3:1 on both grounds. Signal red is reserved for attacks, the argument. Grounds: night tarmac (#16181B) for the hero, paper (#F5F3EE) for reading, a per-topic wash on article heads. Type: Barlow Condensed (a typeface drawn from road-sign lettering) for headings and labels, Barlow for text, self-hosted (no third-party font requests).
Formal argument: claim, the site should look like where theft happens; grounds, Calori's signage practice and the Las Vegas vernacular make sign-language legible at a glance; warrant, WCAG puts a measurable floor under every hue.
Palette (hex; source RAL signal family, lightness-adjusted): Locks #A68400 (RAL 1003 signal yellow → ochre), Second locks #D2733F (RAL 2010 signal orange), Home security #0C7592 (RAL 5021 water blue), Trackers #3A6FE0 (RAL 5005 signal blue), Marking #B54FD0 (RAL 4008 signal violet), Insurance #13A04A (RAL 6032 signal green), Attack signal #C1121C (RAL 3001 signal red).
Measured: min pairwise ΔE (CIE76) 34.8 (second locks vs attack red); every category hue ≥3.0:1 on paper #F5F3EE and ≥3.37:1 on tarmac #16181B, red 5.62:1 on paper, 2.86:1 on tarmac (red is never used as text or a sole mark on tarmac: attack signs are white plates with a red rim). Meaning never by hue alone: every marker carries its number and a worded label.
Alternatives rejected: (1) pure ISO 3864 yellow/red/green/blue: four hues for six topics, and pure yellow fails 3:1 on paper (1.96:1); (2) a house dark-mode palette with one accent: forbidden by the topic-palette rule and repeats the sameness Johnson objected to.
Consequence: six hues risk a casino (Vignelli's warning); held in check by using hue only for topic markers, rules and washes, never for body text.
Fence: the old one-colour scheme existed for calm and trust; calm is kept in the reading zones (paper, black ink).
Frontier effect: opens per-topic washes (M5), marker system (M2).
Advanced pole: road-sign type and safety colours on a consumer site (Make It Bigger (Paula Scher)). Acceptable pole: black text on paper for all reading (WCAG 2.2 Contrast and Perceivability (W3C)).

## Move M2: The landing scene, attacks answered  (BREAK)
Depends on: M1
Anchors: Breaker Learning from Las Vegas (Venturi, Scott Brown, Izenour) | Stance Make It Bigger (Paula Scher) | Picture This: How Pictures Work (Molly Bang) | Signage and Wayfinding Design (Chris Calori)
Intent: replace the gradient band with one drawn scene on night tarmac: an e-bike locked to a Sheffield stand (street) and an e-scooter chained to a ground anchor (home). Six numbered markers in topic colours sit on the drawing where each defence lives (D-lock, frame lock, anchor, tracker, mark, insurance). Four attack signs (red-rimmed warning triangles: angle grinder, bolt cutters, lift and carry, picking/levering) sit by the things they attack. A worded legend beside the drawing (below on phones) lists all six topics as links: number, name, and "stops: <attack>".
Formal argument: claim, the first screen should show the subject and the argument (attack → answer); grounds, the decorated shed: the sign is the building (Venturi); Bang: diagonals and red read as threat, horizontals and blocks as stability; warrant, the scene is the site's table of contents, so the summary rule is met by the drawing itself.
Alternatives rejected: (1) a photograph of a cut lock: no licensed image, and photos of crime scenes alarm rather than inform; (2) six icon tiles in a row: "six cards in a row is not a form"; (3) the attack-vs-fix chart only: carries no bike or scooter (Shklovsky F4).
Consequence: the drawing must fit with h1 and legend in 812px on a phone; numbers 1–6 are the only figures it carries (Cairo F7).
Fence: the old hero kept the h1 high for the five-second test (Krug F5); the h1 stays above the drawing.
Frontier effect: opens the attack→fix tiles (M3), topic glyphs reused on article heads (M5), legibility probe.
Advanced pole: an illustrated night scene with warning signs as the hero (Learning from Las Vegas (Venturi, Scott Brown, Izenour)). Acceptable pole: every mark numbered and named in plain text beside it (Signage and Wayfinding Design (Chris Calori)).

## Move M3: Attack → fix tiles and one-line plan  (KEEP-THE-RULE)
Depends on: M1, M2
Anchors: Rule Grid Systems in Graphic Design (Josef Müller-Brockmann) | Picture This: How Pictures Work (Molly Bang) | Counterpoint The Vignelli Canon (Massimo Vignelli)
Intent: the six identical tiles become six attack→fix pairs on one grid: a red attack sign, an arrow, the topic's fix sign, the attack named and the fix named, then two links with hidden topic names. The five-step plan becomes one sequence.
Formal argument: Müller-Brockmann's grid holds six different contents as one system; Vignelli keeps the variety to the glyph and one hue per tile.
Alternatives rejected: (1) keep tiles, add a coloured top bar: decoration, not meaning; (2) a table of attacks and fixes: loses the glyphs Johnson asked for.
Consequence: more drawing on the home page; must stay one column on phones.
Fence: the tiles existed as the site's index; they still index every page.
Frontier effect: glyph reuse on article heads.
Advanced pole: pictograms as content. Acceptable pole: words beside every pictogram.

## Move M4: Navigation, targets and focus  (KEEP-THE-RULE)
Depends on: M1
Anchors: Rule WCAG 2.2 Contrast and Perceivability (W3C) | The Principles of Universal Design (Ronald Mace et al.)
Intent: header nav becomes topic chips with their hue as a dot; on phones a single row that scrolls sideways. Every nav, crumb, footer and card link at least 44px tall. A site :focus-visible ring in ochre-on-tarmac / ink-on-paper, measured ≥3:1. Buttons get a transparent border for forced colours. Fix "to you.How".
Alternatives rejected: (1) a hamburger menu: hides the six topics, which are the site's index; (2) shrink the nav text to fit one row: forbidden by the Mobile Floor.
Consequence: header height fixed at one row on phones (bars ≤15% of viewport).
Fence: the wrapped nav existed because it showed every topic; the scrolling row still does.
Frontier effect: none new.
Advanced pole: colour-coded topic chips. Acceptable pole: 44px targets and a visible focus ring everywhere.

## Move M5: Article pages: topic heads, tables, key, measure  (KEEP-THE-RULE)
Depends on: M1, M2
Anchors: Rule Grid Systems in Graphic Design (Josef Müller-Brockmann) | Rule WCAG 2.2 Contrast and Perceivability (W3C) | Signage and Wayfinding Design (Chris Calori)
Intent: each article opens with a band in its topic wash carrying the attack→fix pair for that topic (the same glyphs as the landing). Measure ≤70ch. Tables: tabular figures, prices unbroken; on phones each row stacks with its column labels. "Rank" header. Buy links say "(opens in new tab)". A short ratings key (Sold Secure tiers, Pedal vs Powered, ART) on the lock pages. pre-line removed; explicit line breaks in Markdown.
Alternatives rejected: (1) a full-width photo header: no licensed images; (2) horizontal table scroll with a fade: hides data behind a gesture.
Consequence: every article page gets an attack glyph; the insurance and marking pages need an attack too (theft that went unrecovered).
Fence: the plain article layout existed for reading; reading zone stays paper and ink.
Frontier effect: none new.
Advanced pole: signage heads per topic. Acceptable pole: a narrower, quieter reading column.

## Move M6: Claims and typographic honesty  (KEEP-THE-RULE)
Depends on: none
Anchors: Rule WCAG 2.2 Contrast and Perceivability (W3C) (perceivable meaning) | Signage and Wayfinding Design (Chris Calori) (a sign says only what is true)
Intent: reword the claims the panel found unsupported (hero "actually works"; "grinder-resistant" now attributed to the maker and the rating; "never affects" → "Nobody pays for placement"; DXXL out of the numbered ranking; "Toughest compact lock" → "Compact Diamond lock"; "Maximum security" → "Litelok's highest-rated lock"). × with a thin space in dimensions.
Alternatives rejected: (1) leave the owner's wording: the panel measured it false or unbacked; (2) delete the products: removes content the owner chose.
Consequence: the owner's text changes in a few sentences; logged here for review.
Fence: the superlatives existed to help scanning; the "Best for" column still does.
Frontier effect: none.
Advanced pole: n/a (content). Acceptable pole: every claim checkable.

### Moves M1–M6 applied: measured deltas (before → after, headless Chrome)
| Measure | R0 | After M1–M6 |
|---|---|---|
| Graphics on the landing | 1 (28px logo) | 1 scene SVG (653×340 at 1280; 375×195 at 375) + 12 glyphs |
| Landing graphic bottom edge, 1280×800 | n/a (no graphic) | scene 452, legend 482 |
| Landing graphic bottom edge, 375×812 | n/a | scene 475, legend 695 |
| Topics named on the first screen, 375×812 | 0 (first card at 935px) | 6 (legend) |
| Targets under 44px, served site, 10 pages × 3 widths | not measured on the served site | 0 |
| Text under 12px (same probe) | 0 | 0 |
| Distinct topic hues (min ΔE) | 1 hue for all topics | 6 hues, min ΔE 34.8 |
| Article measure | ~85–90 ch (Bringhurst) | 68ch max |
| Home transfer weight | ~12 KB | ~101 KB (self-hosted fonts; largest file 22 KB) |

Inert attempts and substitutes found while rendering:
- Price column class `num` collided with the legend's `.num` badge, painting price cells empty (white on no fill). Substitute: class `price`. Content cache (.astro) had to be cleared for the change to reach the HTML: a rebuild alone was inert.
- Nav chips shrank on phones (`* { min-width: 0 }` let flex items compress, truncating labels). Substitute: `.nav li { flex: none }`.
- Markers placed on the defence they name hid it (marker 1 covered the D-lock). Substitute: markers offset with leader lines.
- Scene markers as links measured 22–26px on phones (fails M3). Substitute: markers are drawing only; the legend links (≥52px) carry the action and the meaning. One tab stop per topic.

Instrument finding: `tools/measure.py` (used by `check_floor.py`) copies the site to a temp dir and loads it over file://. A site with root-relative assets (Astro's `/_astro/…css`) loads unstyled there, so its R0 "22 targets under 24px" and the post-move "34" were measured on an unstyled page. The same rules were run against the served site (`floor_http.py`), checked with a fixture that must fail.

### Panel, WHOLE, round R1 (artifact examined: dist/ at localhost:4321 after M1–M6; screenshots /home/claude/dada-work/R1/; evidence R1/evidence.md)
Reports: /home/claude/dada-work/panel/R1/<seat>.md (8 of 8 filed).
| Critic | Anchor used | Observed in the work | Verdict PASS/OBJECT | Requested change |
|---|---|---|---|---|
| Critic: Provocateur (Debord) | The Society of the Spectacle, theses 1, 12 | First screen now shows attack and answer; legend "stops: angle grinder", "Insurance stops: never recovered"; h1 "Every attack..."; D1000 heading and Kryptonite copy unattributed; "one leading magazine's lab test" unnamed; TBC prices in ranked rows | OBJECT | "slows"/"answers" not "stops"; insurance "covers"; drop "every"; attribute; name the test; hide TBC prices |
| Critic: Provocateur (Shklovsky) | Art as Technique | Hero passes; six cards one template; plan is a stat-tile row | OBJECT (narrow) | Break the card grid by seriousness; plan as one continuous line |
| Critic: Inclusion (Holmes) | Mismatch | Worded legend, title/desc, stacked tables, key, one-row nav, no _blank on buy links | PASS | Table roles for VoiceOver; ICO link _blank; "Price*" read as "Price star" |
| Critic: Inclusion (Mace) | The Principles of Universal Design | 84 tab stops, authored ring ≥11.81:1; forced colours keep borders; aria-current chip not distinct in forced colours; footer "Locks" twice | PASS | forced-colors rule for aria-current; label footer columns |
| Critic: Evidence (Cairo) | How Charts Lie | Measured: graphic 112–452/legend 298–482 (1280), 280–475/487–695 (375); legibility probe passes; floor 30/30 at 0 confirmed; ratings lack per-item sources; D1000 heading unqualified; "£250" vs "at launch"; "Many insurers..." unsourced; legend "stops" overstates | OBJECT | Name and link sources; qualify heading; one price basis; soften; "covers"/"deters" |
| Critic: Usability (Krug) | Don't Make Me Think | Five-second test and legibility probe pass at all three sizes; trunk test passes; legend tiles look like a key, not buttons | OBJECT (F6) | Visible cue on legend tiles |
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | 68ch is a false proxy; lines 85–92; prices left-aligned; "13mm", "2.4kg" unspaced | OBJECT | --read ~36em then re-measure; right-align prices; space every unit |
| Critic: Perception (Johnson) | Designing with the Mind in Mind | Markers out of spatial order; marker 6 touches nothing; orphan "lock" on phone head; red only for attacks holds | PASS | Renumber left-to-right; tie marker 6; keep "Diamond-rated lock" together |

Statements of meaning: the site now says what it means on the first screen; the remaining argument is about honesty of verbs (Debord, Cairo), the body's sameness (Shklovsky) and finish (Bringhurst).
Andon pulled: no. Dotted pairs present: Debord -.- Krug, Shklovsky -.- Krug.

#### Resolutions, round R1
| Finding | Resolution |
|---|---|
| Debord + Cairo: "legend 'stops' overstates; insurance stops nothing" | ADAPT (M7): legend lines rewritten per topic ("against angle grinders", "pays out if never recovered"...) |
| Debord: "'Every attack' unbacked" | ADAPT (M7): h1 "The common attacks on e‑bikes, and the answer to each" |
| Debord + Cairo: "D1000 heading and Kryptonite copy state grinder resistance as fact" | ADAPT (M7): attributed to the makers |
| Debord + Cairo: "'one leading magazine's lab test' and 'leading magazines' unnamed" | ADAPT (M7): BikeRadar (2025/2026 lock tests) and Cyclingnews named and linked |
| Cairo: "£250 vs at launch" | ADAPT (M7): "about £250 (launch price)" in table |
| Cairo: "'Many insurers require' unsourced" | ADAPT (M7): "Some insurers require" |
| Cairo: "ratings have no per-item source link" | DEFERRED (owner): needs verified Sold Secure listing URLs per product; in LAUNCH-CHECKLIST |
| Debord: "TBC prices in ranked rows" | OVERRULE (criterion: MAYA acceptable pole is honesty): hiding unknown prices makes the table look complete; a visible TBC marks the gap until the owner confirms prices (launch checklist) |
| Krug: "legend tiles look like a key" | ADAPT (M8): chevron on each tile (corrected in R2: the tiles carry the chevron only; "Top picks" is on the cards) |
| Johnson: "markers out of spatial order" | OVERRULE (measurement of the structure): numbers are the site-wide topic numbers (nav, legend, cards, heads); objects sit left-to-right in the order 2,5,1,4,6,3, so a left-to-right sequence needs either renumbered topics or crossing leaders. Each number also carries its topic hue, so the search is pre-attentive by colour (Johnson's own colour-salience principle) |
| Johnson: "marker 6 touches nothing" | ADAPT (M8): insurance shield moved over the bike with a leader to the frame |
| Johnson: "orphan 'lock' on phone head" | ADAPT (M8): no-break space before the last word of each fix |
| Shklovsky: "six cards one template" | ADAPT (M9, BREAK): card size by role: Locks large (first line of defence), Insurance a full-width band (last resort) |
| Shklovsky: "plan is a stat-tile row" | ADAPT (M9): the plan becomes one continuous route line with five stops (Vignelli/NYCTA line diagram) |
| Bringhurst: "measure 85–92" | ADAPT (M10) (premise partly refuted: measured 66–84 ch, mean 73; still over 75 in places): --read 36em, re-measured |
| Bringhurst: "prices left-aligned" | ADAPT (M10): right-aligned price column |
| Bringhurst: "units unspaced" | ADAPT (M10): thin no-break space before mm, cm, kg, g across content |
| Holmes: "stacked table may lose table semantics" | ADAPT (M10): explicit table/row/cell roles restored |
| Holmes: "ICO link _blank" | ADAPT (M10): target removed |
| Holmes: "'Price*' read as Price star" | ADAPT (M10): header "Price" + footnote "Prices as seen..." without asterisk |
| Mace: "aria-current chip not distinct in forced colours" | ADAPT (M10): forced-colors rule (thicker border + underline) |
| Mace: "footer 'Locks' twice, column labels not tied" | ADAPT (M10): footer columns as nav with aria-labelledby |
| Krug: "attack glyphs ~15px on phones" | DEFERRED (minor; seat requested no change): the legend and title/desc carry the meaning |

## Move M7: Honest verbs and named sources  (KEEP-THE-RULE)
Depends on: M2, M6
Anchors: Rule WCAG 2.2 Contrast and Perceivability (W3C) (perceivable, not overstated) | Signage and Wayfinding Design (Chris Calori) (a sign says only what is true) | Counterpoint The Vignelli Canon (Massimo Vignelli)
Intent: each legend line says what the defence actually does to its attack; the h1 drops "every"; maker claims are attributed; the lab tests are named.
Formal argument: a sign that overstates teaches the reader to discount every sign (Calori); the panel measured the overstatement in the text.
Alternatives rejected: (1) keep "stops" for punch: false for insurance and marking; (2) drop the legend verbs entirely: loses the attack→answer link the brief asks for.
Consequence: the legend gets slightly longer text; must still fit two columns at 360px.
Fence: "stops" existed to make the pairing instant; "against" keeps it.
Frontier effect: none.
Advanced pole: the attack-answer grammar kept. Acceptable pole: every verb true.

## Move M8: Scene and legend legibility  (KEEP-THE-RULE)
Depends on: M2
Anchors: Picture This: How Pictures Work (Molly Bang) | Signage and Wayfinding Design (Chris Calori)
Intent: insurance shield over the bike with a leader to the frame; a chevron and "Top picks" cue on each legend tile; no-break space in fix labels.
Alternatives rejected: (1) make scene markers links again: fails the 44px floor on phones; (2) number markers spatially: breaks site-wide topic numbers.
Consequence: the legend tile gains a trailing chevron; width must hold at 360px.
Fence: the tile looked like a key because it was one; it is now visibly also the door.
Frontier effect: none.
Advanced pole: the drawing stays the subject. Acceptable pole: the action is obvious.

## Move M9: Break the card template; the plan as one line  (BREAK)
Depends on: M3
Anchors: Breaker Learning from Las Vegas (Venturi, Scott Brown, Izenour) | Stance Make It Bigger (Paula Scher) | Counterpoint The Vignelli Canon (Massimo Vignelli) (the line diagram) | Rule Grid Systems in Graphic Design (Josef Müller-Brockmann)
Intent: card size carries role. Locks (the first and most common defence) spans two columns with larger signs; Insurance (the last resort, when every other layer has failed) runs as a full-width band. The five-minute plan becomes one continuous route line with five stops, like a transit line diagram: one line, in order, no tiles.
Formal argument: Shklovsky measured the habit returning; Scher's scale hierarchy and Vignelli's line diagram give variety that still reads as one system, on Müller-Brockmann's grid.
Alternatives rejected: (1) rotate cards at random angles: noise without meaning, fails Vignelli; (2) a different colour per plan step: the plan isn't topics, and would dilute the topic hues.
Consequence: the grid has three card sizes; on phones all collapse to one column, the route turns vertical.
Fence: equal cards existed for fairness between topics; the sizes now encode the order of defence, which the plan states.
Frontier effect: S4 push candidate (scene scale).
Advanced pole: hierarchy by scale and a drawn route. Acceptable pole: same words, same links, one column on phones.

## Move M10: Finish: measure, units, tables, forced colours, footer  (KEEP-THE-RULE)
Depends on: M5
Anchors: Rule WCAG 2.2 Contrast and Perceivability (W3C) | Rule Grid Systems in Graphic Design (Josef Müller-Brockmann) | The Principles of Universal Design (Ronald Mace et al.)
Intent: reading measure 36em (re-measured in characters); price column right-aligned; thin no-break space before units; table/row/cell roles kept when stacked; ICO link same tab; "Price" without asterisk; forced-colours current chip; footer columns as labelled navs.
Alternatives rejected: (1) keep 68ch and narrow the font: changes the type to fit a number; (2) horizontal-scroll tables: hides data.
Consequence: slightly narrower article column.
Fence: 68ch was meant to be ~66 characters; it measured wider because Barlow's zero is wide.
Frontier effect: none.
Advanced pole: n/a. Acceptable pole: measured craft.

### Panel, WHOLE, round R2 (artifact examined: dist/ after M7–M10; screenshots /home/claude/dada-work/R2/; evidence R2/evidence.md)
Reports: /home/claude/dada-work/panel/R2/<seat>.md (8 of 8 filed).
| Critic | Anchor used | Observed in the work | Verdict PASS/OBJECT | Requested change |
|---|---|---|---|---|
| Critic: Provocateur (Debord) | The Society of the Spectacle | R1 F1–F4 resolved, F5 overrule accepted; "answered by: Diamond-rated lock" implies a rating answers a grinder; X3 "highest-rated" contradicts the table; "Litelok's toughest lock" in house voice; Cyclingnews linked to its home page; "Thieves usually move on" unsourced; tracker "finds it" | OBJECT | "a Diamond lock buys time"; drop "highest-rated"; cut the sentence; link the test; soften; "helps find it" |
| Critic: Provocateur (Shklovsky) | Art as Technique | Grid broken on desktop; phone stacks six equal cards; route line is a stock stepper | PASS (narrow) | Keep scale contrast on phones; plan on a drawn bike |
| Critic: Inclusion (Holmes) | Mismatch | Table roles restored; no _blank; footer navs labelled; bare "TBC" | PASS | Gloss TBC |
| Critic: Inclusion (Mace) | The Principles of Universal Design | 87 tab stops, authored ring; forced-colours current chip distinct; footer navs labelled | PASS | Optional wider focus offset on the current chip in forced colours |
| Critic: Evidence (Cairo) | How Charts Lie | Measured first screen passes; 360x740 legend ends 752 (not covered by the rule); price-date note; "tells you how long a lock held out"; "twice the time"; "Litelok's toughest lock" | OBJECT (minor, text) | Record 360x740; "except where marked"; "how well a lock resisted attack"; "more time"; cite or cut |
| Critic: Usability (Krug) | Don't Make Me Think | Five-second test, probe (marker 4 → tracker → van) and trunk test pass; chevron reads as clickable; "Diamond-" breaks at hyphen | PASS | Fix log wording; optional U+2011 |
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | Real lines 75–87 characters at 36em; evidence's 67–73 does not reproduce; prices and units resolved | OBJECT | --read ~30em; count real lines; correct the evidence |
| Critic: Perception (Johnson) | Designing with the Mind in Mind | F1 overrule accepted; marker 6 resolved; "Diamond-rated" splits at hyphen; uneven legend tile heights on phone | PASS | U+2011; equal tile heights |

Andon pulled: no.

#### Resolutions, round R2
| Finding | Resolution |
|---|---|
| Bringhurst: "measure 75–87, evidence 67–73 does not reproduce" | ADAPT (M11) (premise confirmed by measurement: real full lines mean 76.7, max 87; the R1/R2 evidence divided characters by line count, which averages in each paragraph's short last line): --read 30em, measured full lines max 74, mean 65.4; evidence corrected |
| Debord: "'answered by' implies a rating answers a grinder" | ADAPT (M11): per-topic verbs ("slowed by", "resisted by", "traced with", "deterred by", "covered by") |
| Debord: "X3 'highest-rated' contradicts the table" | ADAPT (M11): "Best for long stays in high-risk areas" |
| Debord + Cairo: "'Litelok's toughest lock' unsourced" | ADAPT (M11): sentence cut; BikeRadar attribution kept |
| Debord: "Cyclingnews linked to its home page" | ADAPT (M11): linked to its Kryptonite New York Diamond review |
| Debord: "'Thieves usually move on' unsourced" | ADAPT (M11): "A second lock makes yours slower to steal than the next bike" |
| Debord: "tracker 'finds it'" | ADAPT (M11): "helps find it if driven away" |
| Cairo: "price note dates every price" | ADAPT (M11): "...except where marked" |
| Cairo: "'tells you how long a lock held out'" | ADAPT (M11): "shows how well a lock resisted attack in testing" |
| Cairo: "'twice the time' unsourced" | ADAPT (M11): "more time" |
| Cairo: "360x740 not covered" | ADAPT (M11): measured and recorded in the evidence (the First screen rule names 1280x800 and 375x812) |
| Holmes: "bare TBC" | ADAPT (M11): hidden "(to be confirmed)" text and "TBC means to be confirmed" in the price notes |
| Krug + Johnson: "'Diamond-rated' breaks at the hyphen" | ADAPT (M11): non-breaking hyphen in fix labels |
| Johnson: "uneven legend tile heights on phone" | ADAPT (M11): tiles stretch to equal row height |
| Mace: "focus offset on current chip in forced colours" | ADAPT (M11) |
| Krug: "log says 'Top picks' cue" | ADAPT: R1 row corrected |
| Shklovsky: "phone stacks six equal cards" | ADAPT (M11): Locks card full-bleed on phones |
| Shklovsky: "route line is a stock stepper; put it on a drawn bike" | DEFERRED (seat passed; Johnson R2 F2 credits the line with grouping the steps): logged as a candidate for a later run |

## Move M11: Verbs, measure and finish  (KEEP-THE-RULE)
Depends on: M7, M10
Anchors: Signage and Wayfinding Design (Chris Calori) | Rule Grid Systems in Graphic Design (Josef Müller-Brockmann) | Rule WCAG 2.2 Contrast and Perceivability (W3C)
Intent: each attack–defence pair gets the verb that is true for it; the reading measure is set by counting real lines; small finish fixes from R2.
Formal argument: the R2 panel measured overstatement in "answered by" for locks and a measure that the evidence misreported; both have exact remedies.
Alternatives rejected: (1) keep "answered by" everywhere for consistency: the consistency is of a false verb; (2) shrink the type to fit 75 characters: forbidden by the Mobile Floor and changes the type to fit a number.
Consequence: narrower article column at desktop (510px).
Fence: "answered by" existed as one grammar for six pairs; the grammar stays (attack, verb, defence) with the verb varied.
Frontier effect: none.
Advanced pole: n/a. Acceptable pole: every verb and measure true.

## Move M12: S4 ambition push: make the scene bigger  (BREAK, escalation of M2)
Depends on: M2, M8
Anchors: Stance Make It Bigger (Paula Scher) | Breaker Learning from Las Vegas (Venturi, Scott Brown, Izenour) | Counterpoint The Vignelli Canon (Massimo Vignelli)
Intent: the boldest move (the landing scene) pushed once more: the scene takes a larger share of the desktop grid (5fr/7fr → 4fr/8fr) and its frame is cropped to the drawing (viewBox 0 0 1000 520 → 40 28 960 492), so the bike, signs and markers render larger at every width.
Formal argument: Scher: scale is the cheapest form of emphasis; the scene is the site's argument, so it should dominate the first screen.
Alternatives rejected: (1) add more drawing (more attacks): more ink, less legibility (the GeoPolitics lesson); (2) full-bleed the scene behind the h1: puts text over drawing and costs Krug's five-second test.
Consequence: the words column narrows at desktop; the h1 may wrap to 4 lines; must re-measure the First screen rule.
Fence: the 5/7 split existed to give the legend room; legend stays two columns.
Frontier effect: none.
Advanced pole: the drawing dominates. Acceptable pole: words and legend still complete above the fold.

### S4 ambition push: measured delta (M12)
Home at 1280x800: scene 146-486 (340px tall) → 183-565 (382px tall, +12%), width 747px, desktop marker diameter 47px. The legend stays complete above the fold (410-666). Phones: scene 314-507 at 375x812, legend 519-757; at 390x844, 314-514 and 526-750. The push is measured, so S4 is met.

### Panel, WHOLE, round R3 (artifact: dist/ after M11-M12; evidence /home/claude/dada-work/R3/evidence.md)
Reports: /home/claude/dada-work/panel/R3/ (2 of 8 filed). The Debord seat ended early because the account's usage limit was reached. The other five seats were not convened, for the same reason.
| Critic | Anchor used | Observed in the work | Verdict | Requested change |
|---|---|---|---|---|
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | Measure 59-75 characters, mean 65 (reproduced); per-topic verbs set cleanly; M12 crop clips "STREET" to "TREET" | OBJECT | Move the label inside the viewBox |
| Critic: Evidence (Cairo) | How Charts Lie | measure.json reproduced exactly; R2 text fixes in dist; "TREET"; price note does not allow for the D1000 launch price; line-length selector unnamed | OBJECT (F1 only) | Move the label; "except where marked"; name the selector |

#### Resolutions, round R3
| Finding | Resolution |
|---|---|
| Bringhurst F3 + Cairo F1: "M12 crop clips STREET" | ADAPT (M12 amended): label moved to x=58. Re-measured: 14px inside the scene's left edge at 1280 and 7px inside at 375 |
| Cairo F5: "price note does not allow for the launch price" | ADAPT: "...December 2026, except where marked, and change often" |
| Cairo F6: "line-length selector unnamed" | ADAPT: evidence names `.prose > p`, first 12 paragraphs |

## Anchor Ledger
| Anchor | Role | Moves that used it | Effect seen in the artifact |
|---|---|---|---|
| Make It Bigger (Paula Scher) | Stance | M2, M9, M12 | Hero scene drawn at scale, Locks card double-width, S4 crop and wider column (+12%) |
| Grid Systems in Graphic Design (Josef Müller-Brockmann) | Rule | M1, M6, M11 | Single 900px break, 30em measure, aligned legend grid |
| WCAG 2.2 Contrast and Perceivability (W3C) | Rule | M3, M5, M8, M10, M11 | Every pair at or above 4.5 (text) or 3:1 (marks); 44px targets; table roles; focus rings |
| Learning from Las Vegas (Venturi, Scott Brown, Izenour) | Breaker | M2, M4 | Road-sign glyph language (red-rim triangles for attacks, coloured squares for fixes) |
| The Vignelli Canon (Massimo Vignelli) | Counterpoint | M6, M9 | Two families, one palette system; the sign language kept to the hero and the pairs |
| Picture This (Molly Bang) | Supporting | M2, M3 | Night ground, red attacks pushing in from the edges, the bike at the centre |
| Signage and Wayfinding Design (Chris Calori) | Supporting | M4, M8, M11 | Numbered markers keyed to the legend; verbs that are true for each pair |

## Frontier (final)
- CLOSED: first-screen legibility, M3 target sizes, contrast, measure, claim accuracy, table semantics, disclosure placement.
- OPEN: Shklovsky R2 F3 (put the plan's stops on a drawn bike), deferred. R3 WHOLE incomplete: 6 of 8 seats did not file.
- DOTTED EDGES: none outstanding (each edge was applied or declined in M1-M12).

## Step 2g: re-measure at the final state (after the R3 fixes)
- Home 1280x800: scene 183-565, legend 410-666, no sideways scroll. 375x812: 314-507, 519-757. 390x844: 314-514, 526-750. 360x740: legend ends at 749 (9px past the fold; outside the rule's named sizes).
- Mobile floor (floor_http.py): 30 of 30 runs at 360, 390 and 430: overflow 0, under-44 0, tiny text 0.
- Line length on /best/e-bike-locks/ at 1280: 24 full lines, max 74, mean 65.0.
- Contrast figures from M5/M8 are unchanged (no colour edits since R1): muted on paper 6.7; washes: ink ≥12.96, muted ≥5.42, red ≥4.54; focus yellow on night 11.81; legend chevron 14.23.
- Home transfer about 102 KB.

## Compliance Check
- Five artifacts present: Traversal Plan, Decision Records M1-M12, Panel Reports R0-R3, Anchor Ledger, Compliance Check.
- Stop conditions: S1 not met (one item is OPEN, deferred). S2 not met (no WHOLE round had every seat PASS; R3 was incomplete). S3 not met. S4 met (M12 measured). S5 met.
- The run stopped because sub-agent capacity was exhausted. It did not converge. This is recorded as an honest stop with an open frontier.
- Deployment override: the owner publishes elsewhere, so the upstream Shadw/Vercel rules were not applied.
- Mobile Floor M1-M11 passed on the served site (the file:// measurer could not load root-relative CSS; see Carry-Forward).

## Double loop
The panel kept finding problems in the evidence, not in the design: the line-length figures and the measurer's file:// load were both wrong. Next time, measure on the served page by counting real rendered lines from the first round, and prove the instrument fails on a fixture before trusting it.

## Carry-Forward Ledger
1. measure.py and check_floor.py load file:// copies, so root-relative assets (/_astro/*.css) never load. Serve the build, then measure.
2. Astro's content cache (.astro, node_modules/.astro) can leave a rehype-plugin change with no effect. Clear the cache before measuring.
3. Do not estimate line length from `ch`: Barlow's `ch` runs wide. Count rendered lines.
4. A viewBox crop must be checked against every text element's extent (M12 clipped "STREET").

### Panel, WHOLE, round R4 (artifact: commit 23bf55d; evidence /home/claude/dada-work/R4/evidence.md)
Reports: /home/claude/dada-work/panel/R4/ (8 of 8 filed). This round replaces the incomplete R3.
| Critic | Anchor used | Observed in the work | Verdict | Requested change |
|---|---|---|---|---|
| Critic: Provocateur (Debord) | The Society of the Spectacle | R2 F1-F6 resolved in dist; home marking blurb "hard to sell and easy to return" contradicts the marking page | OBJECT | "harder to sell, and police can return it if they recover it" |
| Critic: Provocateur (Shklovsky) | Art as Technique | Locks full-bleed breaks the phone stack; Insurance still a framed card on phones; plan stepper still automatic | PASS | Insurance as a band on phones; plan on the bike later |
| Critic: Inclusion (Holmes) | Mismatch | TBC read aloud everywhere; visible gloss on 5 of 6 pages, missing on insurance | PASS | Gloss under the insurance table |
| Critic: Inclusion (Mace) | The Principles of Universal Design | 182 tab stops per mode and width, all ringed and unobscured; skip link 51px; reduced motion honoured | PASS | none |
| Critic: Evidence (Cairo) | How Charts Lie | Figures reproduce; STREET whole; price notes true | PASS | Say whether line ends are trimmed |
| Critic: Usability (Krug) | Don't Make Me Think | Five-second, probe and trunk tests pass; current nav chip off-screen on phones for sections 4-6 | PASS | Scroll the current chip into view |
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | Measure 59-75; STREET whole; desktop legend captions rag ("never" alone) | PASS | text-wrap: balance |
| Critic: Perception (Johnson) | Designing with the Mind in Mind | "Diamond-rated" whole; legend heights equal to 414, unequal 421-900 | PASS | Stretch tiles at every width |

#### Resolutions, round R4
| Finding | Resolution |
|---|---|
| Debord F7: "marking blurb promises a return" | ADAPT (M13): "harder to sell, and police can return it if they recover it" |
| Shklovsky F2: "Insurance a card on phones" | ADAPT (M13): left-rule band, no frame, left-aligned signs |
| Holmes F3: "no gloss on insurance" | ADAPT (M13): "TBC means to be confirmed." under the table |
| Krug F4: "current chip off-screen" | ADAPT (M13): 1-line inline script centres the current chip on load (no effect if the row fits); measured in view at 375 and 430 |
| Bringhurst F4: "lumpy legend captions" | ADAPT (M13): text-wrap: balance on captions |
| Johnson F3: "unequal tiles 421-900" | ADAPT (M13): height: 100% in the base rule; measured equal per row at 375, 430, 800, 1280 |
| Cairo F4: "trimmed or untrimmed" | ADAPT: evidence states untrimmed |
| Debord F8, F9; Shklovsky F3 | Accepted as noted / remains DEFERRED |

## Move M13: R4 finish  (KEEP-THE-RULE)
Depends on: M9, M11
Anchors: Signage and Wayfinding Design (Chris Calori) | Rule WCAG 2.2 Contrast and Perceivability (W3C) | Stance Make It Bigger (Paula Scher)
Intent: close the R4 copy contradiction and the finish notes; make the phone page bracket the four cards between two bands (first and last line of defence).
Alternatives rejected: server-side nav ordering per section (reorders the nav, breaking the fixed sequence 1-6).
Consequence: one inline script (about 200 bytes) is the site's only JavaScript; without it the page still works.
Frontier effect: none.
Re-measured: mobile floor 30/30 clean; WebKit 95/95 and Android 80/80 device checks clean.

### Panel, WHOLE, round R5 (artifact: commit 270e9f9; evidence /home/claude/dada-work/R5/evidence.md)
Reports: /home/claude/dada-work/panel/R5/ (8 of 8 filed).
| Critic | Anchor used | Observed in the work | Verdict | Requested change |
|---|---|---|---|---|
| Critic: Provocateur (Debord) | The Society of the Spectacle | R4 F7 resolved; no self-contradiction left; three unlabelled or unlinked attributions (Asgard "insurance approved", AnchorForce grade, BikeRadar/Cycling Weekly unlinked) | PASS | Label, grade, link (optional) |
| Critic: Provocateur (Shklovsky) | Art as Technique | Insurance band on phones mirrors Locks; four cards held between two bands | PASS | Plan on the bike (deferred) |
| Critic: Inclusion (Holmes) | Mismatch | TBC gloss on all 6 pages; nav script moves no focus, works without JS | PASS | none |
| Critic: Inclusion (Mace) | The Principles of Universal Design | 216 stops per mode and width, all ringed; skip link first; no focus moved by script | PASS | Optional scroll-padding on the chip row |
| Critic: Evidence (Cairo) | How Charts Lie | New figures reproduce exactly; marking claim conditional and true | PASS | Optional: "can pay out if never recovered" |
| Critic: Usability (Krug) | Don't Make Me Think | Current chip in view 360-430; five-second, probe, trunk pass | PASS | Optional 8px inset |
| Critic: Craft (Bringhurst) | The Elements of Typographic Style | Balanced captions; measure max 74/73 | PASS | Optional wider legend at 1280 |
| Critic: Perception (Johnson) | Designing with the Mind in Mind | Rows equal at 15 widths; captions one word a line at 901-1000px | PASS | Optional layout for 901-1023px |

#### Resolutions, round R5
Every seat passed; no change was made after the round, so the judged build is the shipped build. The optional requests are carried forward as owner or follow-up items:
| Finding | Resolution |
|---|---|
| Debord F2-F4: attributions to label, grade or link | CARRIED FORWARD to docs/LAUNCH-CHECKLIST.md (needs the owner to confirm sources) |
| Cairo F5: insurance caption wording | CARRIED FORWARD (follow-up) |
| Johnson F3, Bringhurst F2: legend width at 901-1280px | CARRIED FORWARD (follow-up) |
| Mace F3, Krug F6: chip row scroll padding and inset | CARRIED FORWARD (follow-up) |

## Stop conditions (final)
- S1: not met. One item stays DEFERRED (Shklovsky: plan stops on the drawn bike).
- S2: MET in R5. All eight seats passed in one WHOLE round.
- S3: not met. R5 is one quiet round; R4 had an objection.
- S4: MET (M12, measured).
- S5: MET.
The run ends on S2. R3 was incomplete (usage limit) and was superseded by the full rounds R4 and R5.

## Step 2g (final build, commit 270e9f9)
- Mobile floor: 30/30 clean. Device tests: WebKit 2.52.6 95/95, Chrome 158 Android mode 80/80, 0 problems.
- Home first screen: 1280x800 scene 183-565, legend 410-666; 375x812 scene 314-507, legend 519-757.
- Measure on /best/e-bike-locks/ at 1280: 24 full lines, max 74, mean 65.0 (untrimmed).
- Contrast figures unchanged since R1 (no colour edits).
