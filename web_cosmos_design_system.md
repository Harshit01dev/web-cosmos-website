---
name: "Web Cosmos Design System"
description: "An architectural dual-mode (Light & Dark) editorial design system for Web Cosmos, pairing cerulean brand blues from the 3D WC emblem with precision geometric typography and flat hairline surfaces."
---

## Overview

Web Cosmos is a full-service digital agency (5+ years experience) serving ambitious startups, tech founders, and enterprise teams under the tagline *"Connect, Create, Thrive."* The visual language is confident, structured, and studio-grade across both **Light** and **Dark** modes: crisp alabaster surfaces (`#F8F9FF`, `#FFFFFF`) anchored by deep cerulean (`#005C96`) in light mode, and deep slate surfaces (`#101418`, `#1D2024`) anchored by sky blue (`#9BCAFF`) in dark mode—with users able to switch seamlessly via the minimal sun/moon toggle. Hierarchy is achieved through scale, whitespace, 1px hairline borders, and subtle tonal surface steps rather than heavy drop shadows.

## Colors

The palette is derived from the Web Cosmos 3D cerulean emblem (`#1E75B8`). Both **Light mode** and **Dark mode** (`darkMode: 'class'`) are first-class experiences: light mode pairs pure white cards (`light-surface-container-lowest`) over a cool alabaster canvas (`light-surface`) with deep cerulean (`light-primary`), while dark mode pairs deep slate cards (`dark-surface-container`) over `#101418` (`dark-surface`) with high-contrast sky blue (`dark-primary`). Warm amber (`tertiary`) is reserved sparingly for highlights.

- **Primary (`#005C96` light / `#9BCAFF` dark) & Primary Container (`#1E75B8`):** Core interactive actions, active states, and brand emphasis.
- **Secondary (`#48607B` light / `#AFC9E8` dark):** Supporting metadata, secondary pills, and muted slate accents.
- **Surface Tiers:** Tonal layering without heavy drop shadows (`#F8F9FF`–`#FFFFFF` in light; `#0B0E13`–`#32353A` in dark).
- **Outline & Outline Variant:** 1px architectural grid rules and hairline card borders (`#C0C7D2` light / `#404750` dark).

```yaml
colors:
  brand-sky: "#6AC8F5"
  brand-cerulean: "#1E75B8"
  light:
    primary: "#005C96"
    on-primary: "#FFFFFF"
    primary-container: "#1E75B8"
    on-primary-container: "#F3F7FF"
    secondary: "#48607B"
    on-secondary: "#FFFFFF"
    secondary-container: "#C6DFFF"
    on-secondary-container: "#4A637E"
    tertiary: "#834B00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A66000"
    on-tertiary-container: "#FFF5EF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F9FF"
    on-background: "#191C20"
    surface: "#F8F9FF"
    surface-dim: "#D8DAE0"
    surface-bright: "#F8F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FA"
    surface-container: "#ECEEF4"
    surface-container-high: "#E6E8EE"
    surface-container-highest: "#E0E2E8"
    on-surface: "#191C20"
    surface-variant: "#DCE3EE"
    on-surface-variant: "#404750"
    outline: "#717881"
    outline-variant: "#C0C7D2"
    inverse-surface: "#2D3135"
    inverse-on-surface: "#EFF1F7"
    inverse-primary: "#9BCAFF"
  dark:
    primary: "#9BCAFF"
    on-primary: "#003256"
    primary-container: "#1E75B8"
    on-primary-container: "#F3F7FF"
    secondary: "#AFC9E8"
    on-secondary: "#18324B"
    secondary-container: "#304963"
    on-secondary-container: "#9EB7D6"
    tertiary: "#FFB872"
    on-tertiary: "#4A2800"
    tertiary-container: "#A66000"
    on-tertiary-container: "#FFF5EF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101418"
    on-background: "#E0E2E8"
    surface: "#101418"
    surface-dim: "#101418"
    surface-bright: "#36393E"
    surface-container-lowest: "#0B0E13"
    surface-container-low: "#191C20"
    surface-container: "#1D2024"
    surface-container-high: "#272A2F"
    surface-container-highest: "#32353A"
    on-surface: "#E0E2E8"
    surface-variant: "#404750"
    on-surface-variant: "#C0C7D2"
    outline: "#8A919B"
    outline-variant: "#404750"
    inverse-surface: "#E0E2E8"
    inverse-on-surface: "#2D3135"
    inverse-primary: "#0062A0"
```

## Typography

**Afacad Flux** drives display and headline levels with crisp geometric authority, paired with **Instrument Sans** for body copy, navigation, and form controls. **Spline Sans Mono** handles service indices, project metrics, and technical metadata with `tabular-nums`. Every display and headline token above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Afacad Flux"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 68px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Afacad Flux"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -1.0px
  display-md-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Afacad Flux"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Afacad Flux"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Afacad Flux"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts (`1280px`) use a centered **Fixed-Max-Width Grid** (`max-w-[1200px]`) with a 12-column structure, 24px column gutters, and generous vertical section rhythm (`48px`–`80px`). Tablet (`768px`) adapts to a 2-column grid with `24px` margins, and Mobile (`390px`) collapses to a single-column fluid grid with `16px` margins. Hero showreels adapt orientation by viewport (`16:9` landscape on desktop/tablet, `3:4` portrait on mobile). A strict `4px`/`8px` spacing scale governs all padding and gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** and **1px hairline borders** (`border-light-outline-variant dark:border-dark-outline-variant`) rather than heavy drop shadows. Primary cards sit on `light-surface-container-lowest` (`#FFFFFF`) against `light-surface` (`#F8F9FF`) in light mode, and on `dark-surface-container` (`#1D2024`) against `dark-surface` (`#101418`) in dark mode. Interactive hover states lift via border accenting (`primary`) and subtle surface shifts, never heavy blur or neon glows.

## Shapes

Crisp, modern geometry: `8px` (`DEFAULT`) for form inputs and small chips, `12px` (`md`) for service rows and case study cards, `16px` (`lg`) for featured showcase containers, and `9999px` (`full`) for primary and secondary pill CTAs.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and purposeful. Hover and focus transitions respond in `150ms` using `ease-out`; expandable service rows and panel reveals settle in `250ms` with a decelerating cubic-bezier. No decorative looping animations; honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  panel-expand:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, capable, and founder-fluent. No agency buzzwords (*"reimagine"*, *"synergy"*, *"elevate"*). Speak in concrete outcomes—conversion lifts, launch timelines, and shipped products.
- **Capitalisation:** Sentence case for body copy, subheadings, and form labels; concise title case for navigation links and service pillar titles.
- **Action labels:** Verb-first outcomes (*"Start a Project"*, *"Send Project Inquiry"*, *"Explore Case Studies"*), never generic *"Submit"* or *"Click Here"*.
- **Numbers:** Use `tabular-nums` for client metrics, timelines, and budget ranges.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
