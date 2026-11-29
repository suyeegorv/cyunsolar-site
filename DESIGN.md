---
version: alpha
name: CHUNYUN New Energy — SUYEEGO-aligned Solar Systems
 description: Dark-first solar product and inquiry design system aligned to the SUYEEGO visual palette.
 colors:
  primary: "#0C1310"
  primary-dark: "#07100C"
  secondary: "#1A2620"
  tertiary: "#E8B44A"
  brand: "#70C455"
  brand-hover: "#8AD36F"
  brand-press: "#5AA63F"
  neutral: "#0C1310"
  surface: "#131C17"
  surface-muted: "#1A2620"
  on-surface: "#E8EFEA"
  on-surface-muted: "#9BAAA2"
  on-primary: "#E8EFEA"
  on-tertiary: "#0C1310"
  border: "#32423A"
  focus: "#70C455"
  paper: "#F4F7F5"
  paper-ink: "#1A221D"
typography:
  headline-lg:
    fontFamily: "system-ui, sans-serif"
    fontSize: 2.25rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  body-md:
    fontFamily: "system-ui, sans-serif"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: "system-ui, sans-serif"
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
rounded:
  sm: 0.25rem
  md: 0.5rem
  full: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 2rem
  xl: 4rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 0.75rem
    height: 2.75rem
  surface-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 1rem
---

# CHUNYUN New Energy Design System

## Overview

CHUNYUN follows the same dark-first solar product visual language as www.suyeegorv.com: forest-green canvas, light-green brand actions, paper surfaces for technical content, and restrained amber data accents. The identity is aligned rather than copied; CHUNYUN keeps its own company name, content and product presentation.

## Colors

Use the SUYEEGO-aligned palette exactly: `#0C1310` canvas, `#131C17` surfaces, `#70C455` brand green, `#8AD36F` hover, `#5AA63F` pressed, and `#E8B44A` amber for sparse data emphasis. Use `#F4F7F5` and `#1A221D` only for readable technical tables or light content panels. Do not return to a light teal/amber primary system.

## Typography

Use the system font stack with a compact three-level hierarchy for headings, body copy, and labels.

## Layout

Use a mobile-first fluid layout, a consistent spacing rhythm, safe viewport padding, and a readable maximum content width on larger screens.

## Elevation & Depth

Express hierarchy with tonal surface changes and borders. Use shadows only when a project-specific design explicitly requires them.

## Shapes

Use restrained corner rounding for controls and containers. Reserve full rounding for circular controls and pills.

## Components

Primary buttons use strong contrast and a minimum 44px height. Cards use the surface token, readable text, and consistent internal spacing.

## Do's and Don'ts

- Do maintain at least 4.5:1 contrast for normal text.
- Do keep interactive touch targets at least 44x44 CSS pixels.
- Do replace this scaffold design for new visual work.
- Don't invent a second design system in implementation CSS.
