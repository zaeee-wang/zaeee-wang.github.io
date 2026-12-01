---
name: Jae Wang Lee Portfolio
description: The resume as a web page, with a liquid-chrome DNA helix you can turn.
colors:
  paper: "rgb(252 252 251)"
  card: "rgb(255 255 255)"
  rule: "rgb(228 228 231)"
  rule-strong: "rgb(186 186 192)"
  muted: "rgb(104 104 112)"
  text: "rgb(46 46 50)"
  ink: "rgb(20 20 22)"
  accent: "rgb(58 62 201)"
  paper-dark: "rgb(11 11 12)"
  card-dark: "rgb(19 19 21)"
  rule-dark: "rgb(38 38 42)"
  rule-strong-dark: "rgb(84 84 92)"
  muted-dark: "rgb(146 146 154)"
  text-dark: "rgb(212 212 216)"
  ink-dark: "rgb(244 244 245)"
  accent-dark: "rgb(160 166 255)"
typography:
  display:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 5rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-dialog:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-card:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.375
    letterSpacing: "-0.015em"
  lede:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  meta:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.5
  tab:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  button:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  label:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.06em"
  figure:
    fontFamily: "Inter, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontWeight: 600
    fontFeature: "tnum"
rounded:
  focus: "2px"
  card: "12px"
  dialog: "16px"
  pill: "999px"
spacing:
  gutter: "24px"
  gutter-md: "48px"
  column-gap: "40px"
  column-gap-lg: "48px"
  section: "48px"
  section-md: "64px"
  grid-gap: "20px"
  stack: "24px"
  card-pad: "20px"
  card-pad-md: "24px"
  card-pad-wide: "32px"
  dialog-pad: "24px"
  dialog-pad-md: "40px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  card-wide:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad-wide}"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text}"
    typography: "{typography.meta}"
    rounded: "{rounded.pill}"
    padding: "3.2px 11.2px"
  nav-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "56px"
  tab:
    textColor: "{colors.muted}"
    typography: "{typography.tab}"
  tab-hover:
    textColor: "{colors.ink}"
  tab-active:
    textColor: "{colors.ink}"
  dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.text}"
    rounded: "{rounded.dialog}"
    padding: "{spacing.dialog-pad}"
    width: "min(48rem, calc(100% - 2rem))"
  link-accent:
    textColor: "{colors.accent}"
  figure:
    textColor: "{colors.accent}"
    typography: "{typography.figure}"
---

# Design System: Jae Wang Lee Portfolio

## Overview

**Creative North Star: "Paper and Chrome"**

The site is the resume set as a web page: paper-white ground, ink-black type, gray secondary lines, a label column on the left and the content on the right, hairline rules between sections, bold key phrases and accent-coloured key figures. One object breaks the flatness. On the overview, a liquid-chrome DNA helix, lit by a studio softbox and drawn on a transparent canvas, runs diagonally across the right two thirds of the first viewport and turns under the visitor's hand. Everything else stays document-flat so that the helix is the only thing with weight.

Density is resume density: compact meta lines in muted gray, tabular dates set against their titles, short dash-led bullet lists. Cards are brief (period, title, one line, one or two figures, a tag line) and the full resume entry is one click away in a native dialog. Colour is withheld: photographs are grayscale until a card is hovered, and indigo is kept for the figures and links a reader is meant to find.

The system refuses two things the direction named: the dark hero over a grid of identical cards, and a raw resume dump with no hierarchy.

**Key Characteristics:**
- Two materials only: flat paper surfaces with 1px hairlines, and one physically lit chrome object.
- Near-neutral palette with a faint cool cast, one indigo accent, a full light and dark mapping.
- Inter at Black (900) for names and page titles, Inter for text, Noto Sans KR for Hangul.
- Label-column sections inherited from the resume, with sticky labels on desktop.
- Grayscale photographs that take colour on hover; quiet lifts; one hero entrance.

## Colors

A paper-and-ink neutral ladder (all neutrals share a faint cool hue near 286°) plus a single saturated indigo. Every role is defined twice, once per theme, as RGB channels on `:root` and `:root[data-theme='dark']`, and used as `rgb(var(--role))` so that alpha variants (`bg-paper/90`) and both themes come from the same source.

### Primary
- **Resume Indigo** (accent, `rgb(58 62 201)`; dark theme `rgb(160 166 255)`): key figures inside text (rendered as `mark`, 600 weight, tabular), inline links in prose, the lit base pair on the helix, the solid button's hover fill, the "View details" and close-button hover colour, text selection, and the focus ring. Measured contrast on paper is about 7.5:1 in light and well above AA in dark.

### Neutral
- **Paper** (paper, `rgb(252 252 251)`; dark `rgb(11 11 12)`): page ground, line-button fill, dialog surface, the translucent nav bar (90% alpha).
- **Card White** (card, `rgb(255 255 255)`; dark `rgb(19 19 21)`): card and chip surfaces, one step lifted from paper. Defined in CSS only; not mapped into the Tailwind palette.
- **Hairline** (rule, `rgb(228 228 231)`; dark `rgb(38 38 42)`): section dividers, card and chip borders, dialog border, nav bottom edge, award row dividers, photo placeholder fill.
- **Strong Hairline** (rule-strong, `rgb(186 186 192)`; dark `rgb(84 84 92)`): resting link underline, line-button border, card border on hover, scrollbar thumb, the EN / KO separator.
- **Pencil Gray** (muted, `rgb(104 104 112)`; dark `rgb(146 146 154)`): dates, places, subtitles, tag lines, bullet dashes, inactive tabs, the second display line ("Portfolio").
- **Body Graphite** (text, `rgb(46 46 50)`; dark `rgb(212 212 216)`): running text.
- **Ink** (ink, `rgb(20 20 22)`; dark `rgb(244 244 245)`): headings, names, `strong`, active tab and its underline, the solid button fill.

### Named Rules
**The Figure Rule.** At rest, indigo appears only on figures and inline links. Everything else that turns indigo does so because a pointer or keyboard touched it: hover, focus ring, selection, the lit base pair. No heading, icon, border or background is indigo at rest.

**The Two-Step Surface Rule.** There are exactly two surfaces, paper and card, and they differ by one quiet step. No tinted panels, no gradient fills, no second hue.

## Typography

**Display Font:** Inter (with Noto Sans KR, Malgun Gothic, system-ui, sans-serif)
**Body Font:** Inter (same stack); Hangul falls through to Noto Sans KR
**Label/Mono Font:** none distinct; figures use Inter's tabular numerals

**Character:** One family doing everything, carried by weight alone: Black for the name and page titles, ExtraBold for section labels, Bold for entry titles, SemiBold for emphasis and figures, Regular for text. Inter is loaded at 400 to 900; Noto Sans KR at 400, 500, 700 and 900.

### Hierarchy
- **Display** (900, `clamp(2.5rem, 5.4vw, 5rem)`, 0.95): the hero name in ink over "Portfolio" in muted, two stacked lines. Hero only.
- **Headline** (900, `clamp(2.25rem, 5vw, 4rem)`, 1): the page title at the top of each tab (Experience, Projects, Papers & Awards, Skills).
- **Title** (800, 1.25rem, 1.25): section labels in the label column, sticky on desktop.
- **Title Dialog** (700, 1.5rem, 1.25): the entry title inside the detail dialog.
- **Title Card** (700, 1.0625rem, 1.375): card and plain-entry titles; wide experience cards step up to 1.375rem.
- **Lede** (600, 1.25rem desktop / 1.125rem mobile, 1.375): the hero role line. The overview summary is a larger regular-weight lede (1.3125rem desktop / 1.125rem mobile, line-height 1.6 to 1.65, 44rem measure).
- **Body** (400, 16px, 1.65): running text and dialog bullets. `word-break: keep-all` so Hangul breaks at word boundaries.
- **Body Small** (400, 0.9375rem): dialog meta lines, plain-entry dates and places, contact rows, card briefs.
- **Meta** (400, 0.8125rem): card period and place (tabular), italic tag lines joined by " · ", chips, footer.
- **Tab** (500, 0.9375rem; 0.875rem in the mobile strip): navigation tabs; the current tab goes to 600.
- **Button** (600, 0.9375rem): pill buttons and the "View details" action.
- **Label** (600, 0.8125rem, 0.06em tracking): the EN / KO toggle.

### Named Rules
**The Black Weight Rule.** Weight 900 is reserved for the display name and page titles. Nothing at body or card level goes above 800.

**The Tabular Date Rule.** Periods and dates are set in tabular numerals, in muted gray, pushed to the opposite edge from their title (`justify-between`, wrapping under it on narrow screens), as on the resume.

**The Hangul Tracking Rule.** Display and page titles track at -0.035em in Latin; Korean text relaxes to -0.02em (`:lang(ko)`).

## Layout

A single-page app routed by URL hash: five tabs (Overview, Experience, Projects, Papers & Awards, Skills), each showing a page title and labelled sections. The hero stays mounted and is hidden away from Overview so the helix keeps its WebGL context.

- **Container:** max width 78rem, side gutter 24px, 48px from 768px.
- **Label-column sections:** from 768px, a two-column grid with a 10rem label column and a 2.5rem gap; from 1024px, 12rem and 3rem. Labels stick at 8rem from the top. Below 768px the label stacks above the content with a 1.5rem gap. Sections pad 48px vertically (64px from 768px), and every section but the first opens with a 1px hairline.
- **Measures:** summary 44rem, hero thesis 30rem, award text 42rem.
- **Fixed chrome:** a 56px nav bar; under 768px a 44px scrollable tab strip sits beneath it, so content is offset 6.25rem on phones and 3.5rem on desktop.
- **Hero:** on desktop a full-height (`100svh`) band, text in a 40rem left column (name, role, thesis, Currently row, actions) with the helix canvas covering the whole band behind it, masked transparent from the left edge to 14% and fully opaque from 54%. On phones the order is intro, actions, helix band (40svh, at least 16rem, bleeding through the gutters, faded top and bottom), then the Currently row.
- **Projects grid:** one column, two from 768px, a six-column grid from 1024px where featured cards span three (two up) and the rest span two (three up); a trailing pair spans three each. Gap 20px.
- **Experience:** wide cards stacked 24px apart, photo and text side by side at 5fr / 7fr from 768px.
- **Breakpoints:** 640px (contact rows go two-column), 768px, 1024px.

### Named Rules
**The Label Column Rule.** Section names live in the left label column, as on the resume. They are never small kickers set above a heading.

## Elevation & Depth

Flat by default. Surfaces are separated by tone (paper against card) and 1px hairlines, not shadows. Depth appears only as a response to the pointer, and in one place as an actual material: the chrome helix, rendered with physically based lighting, is the only object on the site with real volume.

### Shadow Vocabulary
- **Card lift** (`box-shadow: 0 12px 32px -18px rgb(0 0 0 / 0.25)`): appears on card hover together with a 2px rise and a stronger border.
- **Active tab rule** (`box-shadow: inset 0 -2px 0 rgb(var(--ink))`): a 2px ink line along the nav's bottom edge under the current tab. A line, not elevation.
- **Translucent chrome:** the nav bar is paper at 90% with a 12px backdrop blur; the dialog close button is paper at 80% with an 8px blur.
- **Dialog backdrop:** `rgb(0 0 0 / 0.45)` with a 4px backdrop blur; the dialog itself carries no shadow.
- **Hero grain:** an SVG fractal-noise layer over the hero at 7% opacity (multiply) in light, 9% (screen) in dark.

### Named Rules
**The Flat Until Touched Rule.** Nothing casts a shadow at rest. A shadow is the card's answer to hover, and it goes away with the pointer.

## Shapes

Hairline geometry with soft, consistent corners. Borders are always 1px. Cards round at 12px and clip their photographs; the dialog rounds at 16px; buttons, chips and the dialog close button are full pills; the focus ring carries a 2px radius with a 3px offset. Card photographs sit at 16:10 (the wide experience cards fill their column on desktop) and the dialog's photograph at 21:9. Bullets use an en dash in a fixed muted column (1.25rem in resume lists, 1rem in card highlights) rather than glyph icons. Icons are thin Lucide strokes (1.75 to 2) at 13 to 18px.

## Components

### Buttons
Confident pills, used only for the hero actions.
- **Shape:** full pill (999px), at least 44px tall, 20px side padding, 8px gap to an inline icon.
- **Solid:** ink fill, paper text. The primary action ("See projects", with an arrow).
- **Line:** paper fill, ink text, 1px strong-hairline border. The secondary action ("Email", with a mail icon).
- **Hover / Active:** rise 1px on hover, sink 1px on press, 160ms ease. The solid fill turns indigo on hover; the line border firms to ink.
- **Focus:** the global 2px indigo outline at a 3px offset.

### Chips
- **Style:** card surface, body-graphite text, 1px hairline border, full pill, `0.2rem 0.7rem` padding, meta size. Used for skill items, split from the resume's comma lists.
- **State:** static; chips are not interactive.
- **Brand mark:** a skill chip that names a product with an official mark leads with its 14px Simple Icons logo (CC0) in the brand's own colour, 0.4rem before the label (`src/SkillIcon.tsx`). A near-black mark takes the text colour on the dark theme and a near-white one on the light theme. Concept items (RAG, calibration) and tools without a mark (C#, vLLM, RDKit) stay text-only. These are the only full-colour marks on the page; never draw a look-alike.

### Cards / Containers
Brief entries: what it is, the figure that matters, the stack. The resume entry opens in the dialog.
- **Corner Style:** 12px, clipping the photograph.
- **Background:** card surface; 1px hairline border.
- **Shadow Strategy:** flat at rest; Card lift on hover (see Elevation & Depth), with a 2px rise over 260ms on the expo-out curve and the border going to strong hairline.
- **Content order:** tabular period and place in meta gray, title, optional subtitle, one-line brief, one or two dash-led highlights whose figures are indigo, an italic tag line, then a footer row with "View details" and any external links.
- **Internal Padding:** 20px (24px from 768px); wide experience cards 24px (32px from 768px).
- **Photo:** grayscale with 1.04 contrast at rest (and 0.85 brightness in dark), full colour and a 1.03 scale on card hover (filter 500ms, scale 700ms).
- **"View details":** ink, semibold, with an arrow that moves 3px right and turns indigo on hover.

### Navigation
- **Bar:** fixed, 56px, translucent paper with a 12px backdrop blur and a hairline bottom edge. Name at left in ExtraBold ink; tabs centred from 768px; EN / KO toggle and theme toggle at right.
- **Tabs:** muted at rest, ink on hover, ink at 600 with a 2px inset ink underline when current (`aria-current="page"`). Colour 160ms, underline 200ms.
- **Mobile:** below 768px the tabs become a 44px horizontally scrolling strip under the bar, scrollbar hidden; no hamburger menu.
- **Language toggle:** EN / KO as uppercase labels with a strong-hairline slash; the current language is ink, the other muted until hovered.
- **Theme toggle:** a 40px icon button (moon in light, sun in dark), body graphite going to ink on hover.

### Links
- **Default:** inherits its colour, 1px underline in strong hairline at a 0.22em offset; on hover the text turns indigo and the underline takes the text colour (160ms).
- **Accent:** links inside prose are indigo at rest with a 40% indigo underline.
- **External:** followed by a 13px up-right arrow.

### Detail Dialog
The full resume entry, one click from any card.
- A native `<dialog>` opened as a modal: width `min(48rem, 100% - 2rem)`, at most `min(88vh, 60rem)` tall and scrolling inside, paper surface, 1px hairline border, 16px radius, scroll locked on the page behind.
- Opens over 420ms on the expo-out curve, from 16px lower and 0.985 scale. Dimmed, blurred backdrop; a click on the backdrop or Escape closes it.
- Contents: the entry's photograph in full colour at 21:9 (the one place a photo shows colour at rest), the title with its period opposite, subtitle and place, an italic meta line with links, then dash-led bullets. Padding 24px, 40px from 768px.
- Close button: a 40px round button in the top-right corner, translucent paper with a backdrop blur, turning indigo on hover.

### Resume Lists
- **Bullets:** en dash in a 1.25rem muted column, 10px between items; an optional muted lead word opens a bullet.
- **Awards:** rows between hairlines with title in 600 ink, detail in muted after " · ", and the date in tabular muted on the right.
- **Publications:** a 2.75rem tabular muted `[tag]` column, then the citation with its links.

### Chrome Helix (signature)
A WebGL double helix of liquid chrome on a transparent canvas, so it sits on either theme's paper.
- **Material:** physical metal (metalness 1, roughness 0.34, clearcoat 0.6), base colour `#e2e2e8`, with a soft blurred-blob texture as both bump and roughness map so it reads as poured metal rather than a plastic tube. ACES filmic tone mapping at 1.05 exposure.
- **Light:** reflections come from a baked studio environment of softboxes on near-black (an overhead strip, a key strip at left, a rim strip at right, a floor bounce and a back fill) plus one white key light.
- **Form:** two tube backbones and spindle-shaped base pairs that swell toward one end, like drops poured between the strands.
- **Interaction:** drag to turn, with inertia and an elastic return; a gentle parallax follows the mouse. The base pair under the pointer lights indigo (its neighbours at about half), then fades back to chrome.
- **Motion:** spins in fast on load and settles to a slow idle turn; the canvas fades in over 1200ms once its first frame is drawn. Rendering pauses off screen and when nothing is moving.
- **Respect:** vertical scrolling passes through on touch, the text column ignores the pointer except for its buttons, reduced motion leaves the helix at rest, and without WebGL the hero stands as type alone.

### Motion
- **Curve:** expo-out, `cubic-bezier(0.16, 1, 0.3, 1)`, for entrances, card lifts, photo scale, the dialog and the helix fade.
- **Hero entrance:** text rises 14px from an 8px blur over 1100ms, staggered at 0, 120 and 160ms. This is the site's only entrance; sections do not fade in on scroll.
- **State changes:** 160ms ease for colour and transform; the theme switch crossfades the page colours over 240ms.
- **Reduced motion:** smooth scrolling, the entrance, the dialog animation, the card lift and the photo transitions are all turned off.

## Do's and Don'ts

### Do:
- **Do** use colours by role through `rgb(var(--role))` (paper, card, rule, rule-strong, muted, text, ink, accent) so both themes switch together.
- **Do** mark key figures in indigo at 600 weight with tabular numerals, as the resume does, and keep the rest of the sentence in body graphite.
- **Do** keep cards brief and put the full resume entry in the detail dialog.
- **Do** separate sections, card frames and list rows with 1px hairlines.
- **Do** keep card photographs grayscale at rest and let them take colour on hover.
- **Do** put dates and periods in muted tabular numerals on the edge opposite their title.
- **Do** honour reduced motion: no entrance, no dialog animation, no lifts, and a resting helix.

### Don't:
- **Don't** put indigo on headings, icons, borders or backgrounds at rest; it belongs to figures, prose links and interaction responses.
- **Don't** add a second hue or tinted surfaces; paper and card are the only two surfaces.
- **Don't** cast shadows on resting surfaces.
- **Don't** use weight 900 below page-title level.
- **Don't** add scroll-triggered fade-ins; the hero entrance is the only one.
- **Don't** square off buttons or chips, or round cards past 12px.
- **Don't** let the helix capture the pointer over the text column or block vertical scrolling on touch.
- **Don't** set section names as small kickers above headings; they belong in the label column.
