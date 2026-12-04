---
name: SAN Optik
description: The neighbourhood optician's site, built as the glasses case you take home, with its cloth.
colors:
  shell: "#0F3B2C"
  shell-deep: "#0A2A1F"
  shell-raised: "#164A38"
  shell-highlight: "#144734"
  leaf: "#1E6B4A"
  lining: "#E4ECE2"
  lining-soft: "#F2F5EF"
  lining-deep: "#D3DED1"
  card-paper: "#FBFCF9"
  cloth: "#CBD6CE"
  cloth-ink: "#2A4438"
  ink: "#13241C"
  ink-soft: "#3B4F45"
  foil: "#E9EFE6"
  field-stroke: "#A9BBAE"
  chip-stroke: "#B8C7BC"
  brass: "#B88A3E"
  brass-light: "#D9B56E"
  brass-dark: "#8A6528"
  error: "#A3341F"
typography:
  display:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 1.05rem + 3vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "clamp(1.625rem, 1.2rem + 1.5vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 118"
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-reading:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
    fontVariation: "'wdth' 112"
  button:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    letterSpacing: "0.04em"
    fontVariation: "'wdth' 108"
  band:
    fontFamily: "Archivo, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 112"
  figures:
    fontFamily: "Archivo, Arial, sans-serif"
    fontFeature: "'tnum' 1"
    fontVariation: "'wdth' 100"
rounded:
  focus: "6px"
  field: "12px"
  card: "14px"
  pocket: "2rem"
  pocket-lg: "2.75rem"
  capsule: "999px"
spacing:
  stitch-inset: "9px"
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "40px"
  hit-min: "44px"
  section: "80px"
  section-lg: "112px"
components:
  button-shell:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.foil}"
    typography: "{typography.button}"
    rounded: "{rounded.card}"
    padding: "0 24px"
    height: "52px"
  button-shell-hover:
    backgroundColor: "{colors.shell-raised}"
  button-foil:
    backgroundColor: "{colors.foil}"
    textColor: "{colors.shell}"
    typography: "{typography.button}"
    rounded: "{rounded.card}"
    padding: "0 24px"
    height: "52px"
  button-foil-hover:
    backgroundColor: "#FFFFFF"
  button-line:
    textColor: "{colors.shell}"
    typography: "{typography.button}"
    rounded: "{rounded.card}"
    padding: "0 24px"
    height: "52px"
  field:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "10px 14px"
    height: "48px"
  chip:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.figures}"
    rounded: "{rounded.field}"
    padding: "6px 12px"
    height: "48px"
  chip-selected:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.foil}"
  insert-card:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  nav-link:
    textColor: "{colors.foil}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-active:
    textColor: "{colors.foil}"
---

# Design System: SAN Optik

## Overview

**Creative North Star: "Kılıf ve Bez"** (the glasses case and the microfibre cloth)

The site is the case you take home with your glasses. Outside is a hard, matte bottle-green shell with its name pressed into it and a dashed seam sewn inside every edge. Open it and you are on a soft sage lining, where everything you read lives. The footer and the visit panel are the cloth that comes folded inside the case: grey-green, with the shop's address printed along a repeating band. One brass hinge holds it together and catches the light only where something is held, chosen, or in focus.

Density is calm and generous, made for neighbours in Bayraklı who are often older readers choosing progressive lenses. Body text runs large (17px, 18px from 1024px) in Atkinson Hyperlegible Next, picked for low-vision readers. Display type is Archivo at expanded width, uppercase, set as foil stamping on the green or as ink on the lining. Media sits in capsule cavities, the hollow the glasses rest in. Motion follows the case: a hinge, a settle, nothing bouncy.

This world replaces the earlier emerald-and-Playfair look. It refuses the category default of a video hero with a centred headline, two pill buttons, and a row of equal cards.

**Key Characteristics:**
- Two materials, never blended: green shell outside (header, page heroes, service pocket, sticky mobile bar), sage lining inside (reading and forms).
- A 1.5px dashed seam inset 9px inside every shell edge; dashed seams also divide lists on the lining.
- Expanded uppercase Archivo for anything stamped; Atkinson Hyperlegible Next for anything read.
- Capsule cavities with an inner shadow hold photos and video.
- Brass appears only on rivets, the active nav mark, the selected chip, the focus ring, text selection, and the WhatsApp button ring.

## Colors

A one-hue world: bottle greens from near-black to pale sage, with a single warm brass for the hinge.

### Primary
- **Bottle-Green Shell** (shell): The case's outer skin. Header, page heroes, the services pocket, the sticky mobile bar, primary buttons, selected chips, and stamped headings on the lining. Rendered as a vertical gradient from Shell Highlight through Shell to Shell Deep.
- **Shell Deep** (shell-deep): The bottom of the shell gradient, cavity backgrounds behind media, the lightbox scrim.
- **Shell Raised** (shell-raised): Primary button hover; the shell catching light.
- **Shell Highlight** (shell-highlight): The top stop of the shell gradient and the breadcrumb band directly under the lid.

### Secondary
- **Hinge Brass** (brass): Rivets, the selected chip's border and inner ring, the WhatsApp button ring.
- **Polished Brass** (brass-light): The active nav underline and active mobile nav label on the shell, focus ring on the shell, text selection.
- **Aged Brass** (brass-dark): The focus ring on the lining (3px outline, 3px offset).

### Tertiary
- **Leaf** (leaf): The "open now" status dot, with a 3px leaf halo at 20%. The only signal colour besides error.
- **Fired Brick** (error): Invalid field border.

### Neutral
- **Sage Lining** (lining): Hero lining, contact strip, map fallback, status notes.
- **Soft Lining** (lining-soft): The page body and most sections.
- **Deep Lining** (lining-deep): A darker sage for pressed areas of the lining.
- **Card Paper** (card-paper): The care card insert, fields, chips. The brightest surface in the system.
- **Microfibre** (cloth): Footer and Visit Us panel.
- **Cloth Print** (cloth-ink): The printed band text and the footer's small headings on cloth.
- **Ink** (ink): Body text and labels on any light surface.
- **Soft Ink** (ink-soft): Secondary text, hints, the closed-status ring.
- **Foil** (foil): Text and icons on the shell; also the light button face.
- **Field Stroke** (field-stroke) and **Chip Stroke** (chip-stroke): 1.5px borders on inputs and chips.

### Named Rules
**The Brass Hinge Rule.** Brass is the case's hardware, not its paint. It appears only on rivets, the active nav underline (and active mobile nav label), the selected chip, the focus ring, text selection, and the WhatsApp button ring. Never as a fill, a heading colour, a hover on ordinary cards, or a decorative line.

**The Two Materials Rule.** A surface is either shell (green, foil text, dashed seam) or lining/cloth (sage, ink text). Do not tint the lining green or lighten the shell toward sage; the contrast between outside and inside is the world.

**The Live Status Rule.** Open is a filled Leaf dot; closed is an empty 2px Soft Ink ring (Foil ring on the shell). Status is never shown in red or brass.

## Typography

**Display Font:** Archivo (variable width 62–125%, weight 100–900), with Arial fallback
**Body Font:** Atkinson Hyperlegible Next (weight 200–800), with system-ui fallback
**Figures:** Archivo at normal width with tabular numerals

**Character:** Archivo, stretched and set in capitals, reads like gold foil pressed into a case; Atkinson does the reading, with letterforms built to stay distinct for low-vision eyes. All four font files are self-hosted woff2 with Latin and Latin Extended subsets, so Turkish İ, ş, ğ stamp correctly.

### Hierarchy
- **Display** (800, 118% width, clamp 1.75–3.5rem, 1.02): Page H1s, both the home hook line on the lining and page-hero titles on the shell.
- **Headline** (800, 118% width, clamp 1.625–2.5rem, 1.02): Section H2s and the footer sign-off.
- **Title** (800, 118% width, 1.125–1.3125rem): Card and list-item titles: service names, step titles, the appointment card heading.
- **Body** (400, 1.0625rem, 1.125rem from 1024px, 1.6): All running text. Lead paragraphs step up to 1.125–1.375rem. Measure capped at 68ch, lead lines at 40–54ch.
- **Body Reading** (400, 1.125rem, 1.75): Blog and privacy prose. Its H2s are Archivo 800 at 108% width, 1.375rem, in Shell, sentence case.
- **Label** (700, 112% width, 0.8125rem, 0.06em, uppercase): Nav items, footer column heads, the sticky bar's labels, the "today" badge in the hours table.
- **Band** (700, 112% width, 0.75rem, 0.14em, uppercase): Only the printed cloth band.
- **Figures** (Archivo, tabular): Phone numbers, times, dates, chip numerals.

### Named Rules
**The Stamp And Read Rule.** Archivo for what is pressed into the case (headings, labels, buttons, figures); Atkinson for what is read. Never set a paragraph in Archivo or a heading in Atkinson.

**The Clear Zero Rule.** Times, dates and phone numbers are set in Archivo, because Atkinson's slashed zero reads as Ø in times like 10:00.

## Layout

Content sits in an 84rem case (`max-w-case`) with gutters of 16px, 24px from 640px, and 40px from 1024px. Pockets (the services shell, the contact strip) run wider, to 90rem, inset 12–24px from the viewport so their rounded corners show. Desktop compositions use a 12-column grid with asymmetric splits (6/6, 5/7, 7/5); everything collapses to one column on mobile, with source order rearranged so that the appointment card comes before the hero media on small screens.

Section rhythm is 80px vertical (112px from 1024px) for full sections and 40–64px for compact ones. Every interactive target is at least 44px high; buttons are 52px. Below 768px a sticky shell bar at the bottom (Call, WhatsApp, Directions) replaces the floating WhatsApp button, and hides while the appointment card is in view.

## Elevation & Depth

Depth comes from the physical case, not from floating cards. The shell is raised and casts a soft, downward shadow; the lining is the floor; cavities are pressed in. Shadows are tinted shell-green, never neutral grey.

### Shadow Vocabulary
- **Lid drop** (`box-shadow: 0 8px 20px -12px rgba(5,22,16,0.7)`): Under the sticky header. Page heroes use the deeper `0 14px 30px -18px rgba(5,22,16,0.8)`.
- **Insert lift** (`box-shadow: 0 1px 2px rgba(15,59,44,0.08), 0 10px 28px -12px rgba(15,59,44,0.28)`): The care-card insert that holds the appointment form and the steps list.
- **Cavity press** (`box-shadow: inset 0 10px 24px rgba(5,22,16,0.55), inset 0 -2px 0 rgba(255,255,255,0.12)`): Inside every capsule cavity.
- **Lining press** (`box-shadow: inset 0 8px 22px -10px rgba(10,42,31,0.35)`): The contact strip and map frame, pressed into the lining.
- **Button weight** (`box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 6px 16px -8px rgba(10,42,31,0.6)`): Shell buttons.
- **Deboss** (`text-shadow: 0 1px 0 rgba(255,255,255,0.09), 0 -1px 0 rgba(0,0,0,0.45)`): The blind-pressed SAN OPTİK on the lid flap. Decorative only.

### Named Rules
**The Pressed, Not Floating Rule.** Media and maps are pressed into a surface (inset shadow), never lifted off it. Only the insert card and shell elements cast an outer shadow.

## Shapes

Corners come from the case. Shell pockets and page heroes use large soft radii (2rem, 2.75rem from 640px); a page hero is the lid's lower lip, rounded on the bottom only, with its seam following the curve. Cavities are full capsules (999px) or tall capsule slots (3:5) for gallery images. Controls are gently rounded: 14px for buttons and insert cards, 12px for fields and chips. Round things are round: status dots, rivets (14px brass with a radial highlight), step numerals, icon buttons.

The dashed seam is the recurring line: 1.5px dashed foil at 32% inset 9px inside shell edges, and 1.5px dashed shell at 20–30% between list rows, FAQ items, and the hours table on the lining.

## Components

### Buttons
Stamped, solid, and heavy enough to press: Archivo 700 at 108% width, uppercase, 0.04em tracking.
- **Shape:** gently rounded (14px), 52px tall, 24px side padding (18px on mobile, at normal width).
- **Shell (primary):** Shell face, Foil text, Button weight shadow. Hover moves to Shell Raised. Disabled is a muted sage (#9FB1A6) with no shadow.
- **Foil:** Foil face, Shell text; used on the shell (header, mobile menu). Hover goes to white.
- **Line:** 1.5px border in currentColor, transparent face; hover adds a 7% shell wash (10% foil wash on the shell).
- **Press:** every button drops 1px on `:active`, eased with the hinge curve.

### Chips (day and time picker)
- **Style:** Card Paper face, 1.5px Chip Stroke border, 12px radius, 48px tall, Archivo tabular numerals. Weekday on top in a small uppercase line, day number below.
- **Hover:** border turns Shell.
- **Selected:** Shell face, Foil text, Brass border with a 1px inner brass ring.
- **Disabled:** transparent face, dashed border, muted text (#8A9B91).

### Cards / Containers
- **Insert card:** Card Paper, 14px radius, Insert lift shadow, 16–20px padding. Holds the quick appointment form and the How It Works steps.
- **Shell pocket:** a shell panel with the stitch seam, 2–2.75rem radius, 56–80px vertical padding. Its rows are divided by dashed foil seams, not boxed into cards.
- **Brand tile:** white face, 14px radius, logo above a dashed-ruled name strip.

### Inputs / Fields
- **Style:** Card Paper face, 1.5px Field Stroke border, 12px radius, 48px minimum height, Ink text. Labels are Atkinson 700 at 0.9375rem above the field.
- **Focus:** border turns Shell, plus a 3px brass glow at 45%.
- **Error:** border turns Fired Brick.

### Navigation
- **Lid band:** the sticky header is a shell band with a seam along its lower edge, 76px tall. Logo, then SAN OPTİK stamped in Foil with "Bayraklı · İzmir" as a small tracked label below.
- **Links:** Label type at 0.8125rem, Foil at 75%, hover to full Foil. Active: full Foil with a 2px Polished Brass underline.
- **Mobile:** a full-height shell sheet with large stamped links (1.5rem) divided by dashed foil seams; active link in Polished Brass. A foil appointment button and a line call button sit underneath.
- **Language toggle:** a 44px square with a 25% foil hairline.

### Capsule Cavity (signature)
The hollow the glasses sit in: a full-radius capsule in Shell Deep with the Cavity press inset shadow. It holds the hero video and gallery images. On the home page two brass rivets sit on its top edge, and on first load a shell lid flap carrying the debossed SAN OPTİK hinges open from its top edge (rotateX to -104° over 1.25s on the hinge curve) while the media settles from 1.06 scale and 60% brightness. Under reduced motion the lid is already open and the poster frame replaces the video.

### Cloth Band (signature)
A repeating band of the shop's name and address, printed in Cloth Print, between dashed cloth seams across the top of the footer. Decorative, hidden from assistive tech.

### WhatsApp Button
Desktop only: a 60px Shell circle with a Foil glyph and a 2px Brass ring offset 2px from the lining. Hover lifts it 2px and slides in a stamped label pill.

## Do's and Don'ts

### Do:
- **Do** put reading, forms and lists on the lining or cloth, and keep the shell for the lid, page heroes, pockets and the sticky bar.
- **Do** run the 1.5px dashed seam 9px inside every shell edge, and use dashed seams rather than solid rules to divide rows.
- **Do** put photos and video in capsule cavities with the inset press shadow.
- **Do** set every heading, label, button and figure in expanded uppercase Archivo, and every paragraph in Atkinson Hyperlegible Next at 17px or larger.
- **Do** keep brass to the six places named in the Brass Hinge Rule.
- **Do** keep every target at least 44px and the focus ring at 3px Aged Brass (Polished Brass on the shell) with a 3px offset.
- **Do** keep motion to the hinge curve `cubic-bezier(0.16, 1, 0.3, 1)`: open, settle, press. Nothing springs or bounces.

### Don't:
- **Don't** bring back the emerald and Playfair look, or the video hero with a centred headline, two pills and a row of equal cards.
- **Don't** use brass as a fill, heading colour, card hover ring or decorative rule.
- **Don't** use neutral greys or pure black; every neutral in this world leans green.
- **Don't** float media on drop shadows; cavities are pressed in.
- **Don't** set times or phone numbers in Atkinson, where the slashed zero reads as Ø.
- **Don't** show open or closed status in red or brass; use the Leaf dot and the empty ring.
