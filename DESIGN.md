---
name: Aetheric Velocity
project: LaunchPad
stitch_project_id: projects/11612961937795171475
device_type: DESKTOP
color_mode: DARK
colors:
  surface: '#101221'
  surface-dim: '#101221'
  surface-bright: '#363848'
  surface-container-lowest: '#0b0d1b'
  surface-container-low: '#191b29'
  surface-container: '#1d1f2d'
  surface-container-high: '#272938'
  surface-container-highest: '#323443'
  on-surface: '#e1e1f5'
  on-surface-variant: '#cfc2d6'
  inverse-surface: '#e1e1f5'
  inverse-on-surface: '#2e2f3f'
  outline: '#988d9f'
  outline-variant: '#4d4354'
  surface-tint: '#ddb7ff'
  primary: '#ddb7ff'
  on-primary: '#490080'
  primary-container: '#b76dff'
  on-primary-container: '#400071'
  inverse-primary: '#842bd2'
  secondary: '#7bd0ff'
  on-secondary: '#00354a'
  secondary-container: '#00a6e0'
  on-secondary-container: '#00374d'
  tertiary: '#f8acff'
  on-tertiary: '#570067'
  tertiary-container: '#d164e2'
  on-tertiary-container: '#4c005a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f0dbff'
  primary-fixed-dim: '#ddb7ff'
  on-primary-fixed: '#2c0051'
  on-primary-fixed-variant: '#6900b3'
  secondary-fixed: '#c4e7ff'
  secondary-fixed-dim: '#7bd0ff'
  on-secondary-fixed: '#001e2c'
  on-secondary-fixed-variant: '#004c69'
  tertiary-fixed: '#ffd6ff'
  tertiary-fixed-dim: '#f8acff'
  on-tertiary-fixed: '#350040'
  on-tertiary-fixed-variant: '#7b0190'
  background: '#101221'
  on-background: '#e1e1f5'
  surface-variant: '#323443'
typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.04em
  display-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
    letterSpacing: -0.01em
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.04em
  label-md:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-sm:
    fontFamily: Space Grotesk
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 4rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
  space-3xl: 6rem
---

# Design System: Aetheric Velocity (LaunchPad)

## 1. Brand & Style Identity
The design system manifests an uncompromising, next-generation space-tech aesthetic: engineered, telemetry-driven, and hyper-refined. It addresses mission-critical orbital logistics, payload engineering, and enterprise aerospace telematics. The emotional response bridges absolute technical competence with awe—evoking the quiet vastness of low-Earth orbit paired with real-time launch operations precision.

The style unites futuristic glassmorphism with high-contrast orbital instrumentation. Visual planes rely on deeply stratified, translucent midnight-blue hulls punctuated by laser-sharp chromatic focal points: high-voltage electric violet, ionizing purple, and cold cosmic cyan. Surfaces are treated like precision optical panels—frosted layers with interior refractions, edge illumination, and micro-grid textures that avoid decorative clutter in favor of high-signal utility.

---

## 2. Color Palette

### 2.1 Core Palette Tokens

| Category | Token | Hex | Preview / Role |
| :--- | :--- | :--- | :--- |
| **Canvas & Backdrop** | `surface-container-lowest` | `#0B0D1B` | Non-reflective deep space void, base background |
| | `surface` / `background` | `#101221` | Base canvas and default background |
| | `surface-container-low` | `#191B29` | Recessed modules & structural wells |
| | `surface-container` | `#1D1F2D` | Standard component backdrop |
| | `surface-container-high` | `#272938` | Elevated telemetry cards, headers & nav shells |
| | `surface-container-highest` | `#323443` | Highest elevation panels & active cards |
| | `surface-bright` | `#363848` | Interactive active surface highlights |
| **Primary Energy** | `primary` | `#DDB7FF` | Primary brand accent & high-contrast elements |
| | `primary-container` | `#B76DFF` | Primary button fill & interactive energy points |
| | `on-primary` | `#490080` | Text/icons on primary fill |
| | `on-primary-container` | `#400071` | Text/icons on primary container fill |
| | `brand-electric-violet` | `#A855F7` | Primary CTA gradient start, focus rings, beacon glow |
| | `brand-deep-violet` | `#7C3AED` | Primary CTA gradient stop / pressed states |
| **Secondary Atmospheric** | `secondary` | `#7BD0FF` | Stellar cyan contrast, telemetry signals, live pings |
| | `secondary-container` | `#00A6E0` | Supporting interactive elements |
| | `on-secondary` | `#00354A` | Contrast foreground on secondary fill |
| | `brand-stellar-cyan` | `#38BDF8` | Orbital trajectories, active telemetry beacons & sparklines |
| **Tertiary Flare** | `tertiary` | `#F8ACFF` | High-priority launch alert accents & milestones |
| | `tertiary-container` | `#D164E2` | Highlight badges & special state indicators |
| | `on-tertiary` | `#570067` | Contrast foreground on tertiary fill |
| | `brand-ionizing-orchid` | `#E879F9` | Ultra-high-priority telemetry alerts & iridescent gradients |
| **Typography & Neutrals** | `on-surface` / `on-background` | `#E1E1F5` | Primary text and high-signal labels |
| | `text-pure-signal` | `#F8FAFC` | Maximum legibility headline and CTA text |
| | `on-surface-variant` | `#CFC2D6` | Secondary labels & muted structural text |
| | `text-attenuated` | `#94A3B8` | Systemic units, metadata, timestamp readouts |
| | `outline` | `#988D9F` | Border strokes and panel separators |
| | `outline-variant` | `#4D4354` | Faint divider grids & subtle structural outlines |
| **Error / Alert** | `error` | `#FFB4AB` | Critical failure, abort status, invalid inputs |
| | `error-container` | `#93000A` | Urgent error banners and danger zones |
| | `on-error` | `#690005` | High-contrast error label |

---

## 3. Typography System

### 3.1 Font Families
- **Display, Headlines & Labels:** `Space Grotesk`, sans-serif (Aerodynamic, synthetic geometry with technological cadence)
- **Body & Editorial Content:** `Plus Jakarta Sans`, sans-serif (Ultra-crisp, effortless scanability across dense data)

### 3.2 Type Scale Reference

| Style Key | Font Family | Size | Weight | Line Height | Letter Spacing | Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display` | Space Grotesk | `72px` | 700 (Bold) | `80px` | `-0.04em` | Hero landing titles |
| `display-mobile` | Space Grotesk | `40px` | 700 (Bold) | `48px` | `-0.03em` | Mobile hero titles |
| `headline-lg` | Space Grotesk | `48px` | 600 (Semi-bold) | `56px` | `-0.03em` | Major section headers |
| `headline-lg-mobile`| Space Grotesk | `32px` | 600 (Semi-bold) | `40px` | `-0.02em` | Mobile section headers |
| `headline-md` | Space Grotesk | `32px` | 600 (Semi-bold) | `40px` | `-0.02em` | Sub-section headers |
| `headline-sm` | Space Grotesk | `24px` | 500 (Medium) | `32px` | `-0.01em` | Telemetry card titles & metrics |
| `title` | Plus Jakarta Sans | `20px` | 600 (Semi-bold) | `28px` | `-0.01em` | Card titles & list headers |
| `body-lg` | Plus Jakarta Sans | `18px` | 400 (Regular) | `28px` | `normal` | Lead paragraphs & intro prose |
| `body-md` | Plus Jakarta Sans | `15px` | 400 (Regular) | `24px` | `normal` | Standard body & table content |
| `body-sm` | Plus Jakarta Sans | `13px` | 400 (Regular) | `20px` | `normal` | Footnotes, meta tags & descriptions |
| `label-lg` | Space Grotesk | `14px` | 600 (Semi-bold) | `20px` | `+0.04em` | Primary buttons & nav links |
| `label-md` | Space Grotesk | `12px` | 500 (Medium) | `16px` | `+0.06em` | Badges, table headers & status tags |
| `label-sm` | Space Grotesk | `10px` | 600 (Semi-bold) | `14px` | `+0.08em` | Micro-telemetry chips & avionics tags |

---

## 4. Spacing & Layout Architecture

### 4.1 Spacing Scale
- `space-xs`: `0.25rem` (`4px`)
- `space-sm`: `0.5rem` (`8px`)
- `space-md`: `1rem` (`16px`)
- `space-lg`: `1.5rem` (`24px`)
- `space-xl`: `2.5rem` (`40px`)
- `space-2xl`: `4rem` (`64px`)
- `space-3xl`: `6rem` (`96px`)

### 4.2 Grid & Breakpoints
- **Desktop (1024px+)**: 12 columns, `1.5rem` gutters, `4rem` outer margin, max boundary `1280px` (`1440px` for dashboards).
- **Tablet (768px – 1023px)**: 8 columns, `1.25rem` gutters, `2rem` outer margin.
- **Mobile (320px – 767px)**: 4 columns, `1rem` gutters, `1.25rem` canvas padding.

### 4.3 Corner Radii
- `sm`: `0.25rem` (`4px`) — Badges, micro-chips
- `DEFAULT` / `md`: `0.5rem` (`8px`) — Operational controls (buttons, inputs)
- `lg`: `1rem` (`16px`) — Telemetry panels, modal pods & cards
- `xl`: `1.5rem` (`24px`) — Major section containers
- `full`: `9999px` — Circular status indicators & pill badges

---

## 5. Elevation & Glassmorphism

- **Ground Zero (Canvas)**: Background `#0B0D1B` with subtle linear micro-grid pattern.
- **Tier 1 (Surface Glass)**:
  - Background: `rgba(21, 24, 56, 0.45)`
  - Backdrop Filter: `blur(16px) saturate(180%)`
  - Border: `1px solid rgba(255, 255, 255, 0.08)` along top/left, `rgba(168, 85, 247, 0.04)` on baseline edges.
- **Tier 2 (Elevated & Active Pods)**:
  - Background: `rgba(21, 24, 56, 0.75)`
  - Backdrop Filter: `blur(24px)`
  - Ambient Shadow: `0 20px 50px -10px rgba(0, 0, 0, 0.6)`
  - Photonic Aura: `0 0 30px -5px rgba(168, 85, 247, 0.15), 0 0 10px -2px rgba(56, 189, 248, 0.2)`
- **Hover Radiance**: Border shifts to `rgba(192, 132, 252, 0.5)` with localized radial sheen.

---

## 6. Key Components

### 6.1 Buttons
- **Primary Propulsion Button**:
  - Gradient: `linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)`
  - Text: `#F8FAFC`, `label-lg`, `rounded-md` (`8px`)
  - Glow: `box-shadow: 0 0 20px rgba(168, 85, 247, 0.4)`
  - Specular Hover: `inset 0 1px 1px rgba(255, 255, 255, 0.3)`
- **Secondary Atmospheric Button**:
  - Background: `rgba(21, 24, 56, 0.6)`, `backdrop-filter: blur(8px)`
  - Border: `1px solid rgba(168, 85, 247, 0.3)`
  - Hover: Border brightens to `#38BDF8` with cyan ambient glow.
- **Ghost / Telemetry Button**:
  - Transparent fill with `#94A3B8` text and monospace caret icon. Hover ignites `#F8FAFC` underline glow.

### 6.2 Cards & Telemetry Panels
- Dark frosted glass (`rgba(15, 18, 41, 0.65)`), `backdrop-filter: blur(20px)`, `rounded-lg` (`16px`).
- Header splitters: `1px solid rgba(148, 163, 184, 0.1)`.
- Metric numbers in `headline-sm`, subtext in `body-sm` (`#94A3B8`).

### 6.3 Inputs & Form Controls
- Dark well: `rgba(11, 13, 27, 0.8)`, border `1px solid rgba(148, 163, 184, 0.15)`.
- Text: `#F8FAFC`, placeholder `#94A3B8` at 60% opacity.
- Active Focus: Border `#A855F7` with ring `0 0 0 2px rgba(168, 85, 247, 0.2)`.

### 6.4 Status Badges & Chips
- Micro-pill with uppercase `label-sm` tracking.
- Active flight state: `rgba(56, 189, 248, 0.1)` fill, `1px solid rgba(56, 189, 248, 0.4)`, `#38BDF8` text with pulsing beacon dot.
