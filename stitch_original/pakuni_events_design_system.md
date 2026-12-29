---
name: "PakUni Events — Cobalt Academic Design System"
description: "A crisp, energetic light-mode design system for Pakistani university event discovery, ticketing, and campus society management."
---

## Overview

PakUni Events is a modern university event platform built for Pakistani students, campus societies, and administrators across Lahore, Islamabad, Karachi, Rawalpindi, Faisalabad, Multan, and Peshawar. The visual language pairs a crisp, airy `#F7F9FC` canvas with royal cobalt primary actions and vibrant coral-crimson accents to capture campus fest energy while keeping academic schedules, registration forms, and ticket passes scannable and trustworthy.

## Colors

The palette uses a high-contrast Cobalt Academic primary for primary CTAs, active navigation, and verified university badges, paired with a vibrant Coral-Crimson secondary accent for live event tags, seat urgency, and society highlights. Surfaces step cleanly from pure white elevated cards (`surface-container-lowest`) over a cool `#F7F9FC` ground.

- **Primary:** Royal Cobalt (`#0037B0` / `#1D4ED8` container) — primary buttons, active tabs, and focus rings.
- **Secondary:** Campus Coral (`#BA0035` / `#E21E49` container) — featured fest tags, live registration badges, and highlight accents.
- **Surfaces:** Cool academic off-white (`#F7F9FC`) with crisp `#FFFFFF` elevated form cards and `#F2F4F7` / `#ECEEF1` input and table wells.

```yaml
colors:
  accent: "#E11D48"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#BA0035"
    on-secondary: "#FFFFFF"
    secondary-container: "#E21E49"
    on-secondary-container: "#FFFBFF"
    tertiary: "#7F2500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F9FC"
    on-background: "#191C1E"
    surface: "#F7F9FC"
    surface-dim: "#D8DADD"
    surface-bright: "#F7F9FC"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F4F7"
    surface-container: "#ECEEF1"
    surface-container-high: "#E6E8EB"
    surface-container-highest: "#E0E3E6"
    on-surface: "#191C1E"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
    inverse-surface: "#2D3133"
    inverse-on-surface: "#EFF1F4"
    inverse-primary: "#B7C4FF"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#FFB3B6"
    on-secondary: "#68001A"
    secondary-container: "#CC003C"
    on-secondary-container: "#FFDCDC"
    tertiary: "#FFB59C"
    on-tertiary: "#5C1900"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFC9B7"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101416"
    on-background: "#E0E3E6"
    surface: "#101416"
    surface-dim: "#101416"
    surface-bright: "#363A3C"
    surface-container-lowest: "#0B0F11"
    surface-container-low: "#191C1E"
    surface-container: "#1D2022"
    surface-container-high: "#272A2D"
    surface-container-highest: "#323538"
    on-surface: "#E0E3E6"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
    inverse-surface: "#E0E3E6"
    inverse-on-surface: "#2D3133"
    inverse-primary: "#2151DA"
```

## Typography

**Rubik** drives display and section headings with energetic geometric character. **Plus Jakarta Sans** handles all UI labels, form inputs, and event descriptions for effortless readability. **Source Code Pro** is reserved for 6-digit OTP verification codes, ticket IDs, and student roll numbers.

```yaml
typography:
  display-lg:
    fontFamily: "Rubik"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Rubik"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Rubik"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Rubik"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-lg:
    fontFamily: "Source Code Pro"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a 12-column fluid-to-max-width grid (max 1280px) with 24px gutters. Authentication flows use a 50/50 Split Showcase layout on desktop (left campus event showcase panel, right elevated form card) collapsing to a single-column centered stack on mobile. A strict 4px/8px spacing scale governs all padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Surfaces rely on tonal layering (`surface` `#F7F9FC` -> `surface-container-low` `#F2F4F7` -> `surface-container-lowest` `#FFFFFF`) paired with crisp `1px` `outline-variant` borders and soft diffused shadows (`0 8px 24px -4px rgba(25, 28, 30, 0.06)`) on primary cards and modals. Avoid heavy drop shadows or glassmorphic blurs.

## Shapes

Refined Campus geometry: `12px` (`md`) for event and auth cards, `8px` (`DEFAULT`) for buttons, inputs, and selects, `6px` (`sm`) for badges and tags, and `9999px` (`full`) for avatars and status pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and responsive. Button hovers and focus rings settle in `120ms`, while form step transitions and modal panels decelerate smoothly over `220ms`. Nothing loops or bounces purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Energetic, welcoming, and grounded in Pakistani campus life ("Join 40+ Campus Societies", "Verify your .edu.pk email", "Grab Your Event Pass").
- **Capitalisation:** Title Case for headings and primary buttons; Sentence case for helper text, descriptions, and empty states.
- **Numbers & Dates:** Prices in `PKR 1,500` or `Free`; phone numbers in `+92 300 1234567`; dates in `DD MMM YYYY, h:mm A PKT`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
