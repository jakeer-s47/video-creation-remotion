# Dinobot.ai Video Creation Guide

Complete documentation of how the launch video was built, the design system, styling requirements, and how to create new videos.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [How We Created the Video](#how-we-created-the-video)
5. [Design System](#design-system)
6. [Scene-by-Scene Breakdown](#scene-by-scene-breakdown)
7. [Reusable Components](#reusable-components)
8. [Audio System](#audio-system)
9. [Animation Patterns](#animation-patterns)
10. [Transition System](#transition-system)
11. [How to Create a New Video](#how-to-create-a-new-video)
12. [Render Commands](#render-commands)

---

## Project Overview

- **Product:** Dinobot.ai — Managed OpenClaw AI Hosting
- **Purpose:** 45-second launch video for India's Biggest AI Summit 2026
- **Resolution:** 1920x1080 (Full HD)
- **FPS:** 30
- **Font:** Satoshi (5 weights: 300, 400, 500, 700, 900)
- **Framework:** Remotion v4 (React-based video rendering)

### Voice Versions

| Voice | Gender | Style | Duration | Output |
|-------|--------|-------|----------|--------|
| Gaurav | Male | Professional, Calm | 43.8s | `out/dinobot-gaurav.mp4` |
| Vanishree | Female | Energetic | 53.5s | `out/dinobot-vanishree.mp4` |
| Aami | Female | Clear, Vibrant | 45.1s | `out/dinobot-aami.mp4` |

---

## Tech Stack

```json
{
  "remotion": "^4.0.421",
  "@remotion/cli": "^4.0.421",
  "@remotion/transitions": "^4.0.421",
  "@remotion/fonts": "^4.0.421",
  "react": "^19.2.4",
  "typescript": "^5.9.3"
}
```

- **Remotion** — React-based programmatic video creation
- **@remotion/transitions** — Scene-to-scene transitions (fade, slide, wipe)
- **ElevenLabs API** — AI voiceover generation (eleven_v2_5_flash model)
- **ffprobe** — Audio duration measurement

---

## Project Structure

```
video-maker/
├── package.json
├── tsconfig.json
├── remotion.config.ts              # JPEG format, overwrite enabled
├── music.mp3                       # Background music (original)
├── softmusic.mp3                   # Soft background music (alternative)
├── generate-elevenlabs-audio.py    # Gaurav voice generation script
├── generate-aami-audio.py          # Aami voice generation script
├── VOICEOVER_SCRIPT.md             # Full voiceover script with timestamps
├── VIDEO_CREATION_GUIDE.md         # This file
│
├── public/
│   ├── logo.png                    # Dinobot.ai logo (250x250)
│   ├── bg-music.mp3                # Background music for video
│   ├── softmusic.mp3               # Soft background music alternative
│   ├── fonts/
│   │   ├── Satoshi-Light.woff2     # weight 300
│   │   ├── Satoshi-Regular.woff2   # weight 400
│   │   ├── Satoshi-Medium.woff2    # weight 500
│   │   ├── Satoshi-Bold.woff2      # weight 700
│   │   └── Satoshi-Black.woff2     # weight 900
│   ├── screenshots/
│   │   ├── step1-create-bot.png
│   │   ├── step2-deploy.png
│   │   ├── step3-pair.png
│   │   └── step4-done.png
│   ├── audio/                      # Gaurav voice clips
│   ├── audio-vanishree/            # Vanishree voice clips
│   └── audio-aami/                 # Aami voice clips
│
├── src/
│   ├── index.ts                    # registerRoot entry point
│   ├── Root.tsx                    # Composition registration (3 voice variants)
│   ├── Video.tsx                   # Scene orchestrator + audio sync
│   ├── lib/
│   │   ├── colors.ts              # Brand color palette
│   │   ├── typography.ts          # Font family + type scale
│   │   ├── fonts.ts               # Satoshi font loader (FontFace API)
│   │   └── animations.ts          # Reusable animation helpers
│   ├── components/
│   │   ├── Background.tsx         # Animated gradient backgrounds
│   │   ├── BigText.tsx            # Animated text (spring/fade/slideUp/slam)
│   │   ├── ScreenshotFrame.tsx    # Screenshot with shadow frame
│   │   ├── FeatureCard.tsx        # Feature grid card with emoji icon
│   │   └── StatsCounter.tsx       # Animated number counter
│   └── scenes/
│       ├── Scene01_Opener.tsx     # Event intro
│       ├── Scene02_Problem.tsx    # Pain points with strikethrough
│       ├── Scene03_Intro.tsx      # Product logo + tagline
│       ├── Scene04_SetupWizard.tsx # 4-step wizard with screenshots
│       ├── Scene05_Features.tsx   # 8-feature grid
│       ├── Scene06_Social.tsx     # Waitlist counter + pricing
│       └── Scene07_CTA.tsx        # Logo + CTA button
│
└── out/                            # Rendered videos
    ├── dinobot-gaurav.mp4
    ├── dinobot-vanishree.mp4
    ├── dinobot-aami.mp4
    └── dinobot-aami-softmusic.mp4
```

---

## How We Created the Video

### Step 1: Project Setup
```bash
npx create-video@latest --blank video-maker
cd video-maker
npm install @remotion/transitions @remotion/fonts
```

### Step 2: Font Setup
- Downloaded Satoshi font family (5 weights) as woff2 files to `public/fonts/`
- Created `src/lib/fonts.ts` to load fonts via the native `FontFace` API
- Called `loadSatoshiFonts()` once in `Root.tsx`

### Step 3: Design System
Created shared lib files:
- `colors.ts` — Brand color palette (red, green, dark, light, text colors)
- `typography.ts` — Font family constant + type scale (unused by scenes but available)
- `animations.ts` — Reusable spring/interpolation helpers

### Step 4: Reusable Components
Built 5 components used across scenes:
- `Background` — Subtle gradient glows (2 variants)
- `BigText` — Animated text with 4 animation modes
- `ScreenshotFrame` — Image with rounded shadow frame
- `FeatureCard` — Grid card with emoji + label
- `StatsCounter` — Animated counting number

### Step 5: Scene Development
Built 7 scenes one by one, each as a standalone component with:
- `AbsoluteFill` container (full 1920x1080)
- `Background` component for consistent look
- Spring-based animations using `useCurrentFrame()` + `spring()` + `interpolate()`
- No CSS animations — everything driven by Remotion's frame system

### Step 6: Scene Orchestration (Video.tsx)
- Connected all 7 scenes using `TransitionSeries` with transitions between each
- Added individual `<Audio>` components inside `<Sequence>` for frame-perfect voiceover sync
- Added background music at 0.2 volume

### Step 7: Audio Generation
- Used ElevenLabs API to generate voiceover clips per scene
- Measured each clip's duration with ffprobe
- Calculated scene durations to fit each voice actor's pacing
- Registered separate compositions per voice in `Root.tsx`

### Step 8: Rendering
```bash
npx remotion render DinobotLaunchVideo out/dinobot-gaurav.mp4
npx remotion render DinobotLaunchVideo-Aami out/dinobot-aami.mp4
```

---

## Design System

### Color Palette

```
PRIMARY BRAND
  dinobotRed:       #E53935    — CTAs, titles, highlights, strikethroughs
  dinobotRedDark:   #C62828    — Hover/pressed states
  dinobotRedLight:  #FF5252    — Lighter accents

SUCCESS GREEN
  successGreen:     #4CAF50    — Completion states, wizard step 4
  successGreenDark: #388E3C    — Darker green accent
  successGreenLight:#81C784    — Lighter green accent

BACKGROUNDS
  bgDark:           #0D0D0D    — Dark backgrounds
  bgDarkAlt:        #1A1A2E    — Alternative dark
  bgLight:          #FFFFFF    — Primary white background
  bgLightGray:      #F5F5F5    — Subtle gray
  bgLightGreen:     #E8F5E9    — Green-tinted cards/badges
  bgLightRed:       #FFEBEE    — Red-tinted cards

TEXT
  textWhite:        #FFFFFF    — Text on dark backgrounds
  textDark:         #1A1A1A    — Primary text color
  textGray:         #666666    — Secondary/label text
  textLightGray:    #B0B0B0    — Muted text

ACCENTS (Glows)
  accentGlow:       rgba(229, 57, 53, 0.3)    — Red glow effect
  accentGreenGlow:  rgba(76, 175, 80, 0.3)    — Green glow effect
```

### Typography

```
FONT FAMILY: "Satoshi", sans-serif (loaded from local woff2 files)

WEIGHTS AVAILABLE:
  300 — Light
  400 — Regular
  500 — Medium
  700 — Bold
  900 — Black

SIZES USED ACROSS SCENES:
  180px  — "ENOUGH." slam text (Scene02)
  160px  — "Dinobot.ai" brand name (Scene03)
  150px  — Waitlist counter "2,100+" (Scene06)
  140px  — "$9/mo" price (Scene06)
  130px  — "dinobot.ai" brand in CTA (Scene07)
  110px  — "Bharat Mandapam" heading (Scene01)
  82px   — "What Your OpenClaw Can Do" title (Scene05)
  80px   — Pain point items (Scene02), step titles (Scene04)
  62px   — Feature card emoji icons (FeatureCard)
  56px   — "Your OpenClaw Ready for You" tagline (Scene03)
  54px   — "New Delhi, India" subtitle (Scene01)
  46px   — Tagline in CTA (Scene07)
  42px   — "On the Waitlist" label (Scene06)
  40px   — "Presents" text (Scene01), completion text (Scene04)
  38px   — "Starting at" label (Scene06), top line (Scene01)
  34px   — Subtitle badge (Scene03), CTA button text (Scene07)
  30px   — Feature card label text (FeatureCard)
  26px   — "Step X of 4" label (Scene04)
  24px   — Feature pill text (Scene06)
```

### Layout Patterns

```
FULL-SCREEN CONTAINER:
  <AbsoluteFill> — Every scene starts with this (fills 1920x1080)

CENTERING (most scenes):
  display: flex
  flexDirection: column
  alignItems: center
  justifyContent: center

HORIZONTAL SPLIT (Scene04, Scene06):
  display: flex
  flexDirection: row
  alignItems: center
  justifyContent: center
  gap: 60px

GRID LAYOUT (Scene05 features):
  display: grid
  gridTemplateColumns: repeat(4, 1fr)
  gap: 28px

ABSOLUTE POSITIONING:
  Used for: background glows, strikethrough lines, sweep highlights
```

### Shadow Styles

```
SCREENSHOT FRAME:
  boxShadow: 0 20px 60px rgba(0, 0, 0, 0.12),
             0 6px 20px rgba(0, 0, 0, 0.08)

CTA BUTTON:
  boxShadow: 0 8px 30px rgba(229, 57, 53, 0.3)

BACKGROUND GLOWS:
  filter: blur(50px) to blur(60px)
```

### Border Radius

```
  2px   — Divider lines
  3px   — Strikethrough lines
  7px   — Progress dots (Scene04)
  14px  — CTA button (Scene07)
  16px  — Feature cards
  18px  — Step number badge (Scene04)
  20px  — Screenshot frame, pill badges
  40px  — Subtitle badge (Scene03)
  50%   — Background glow circles
```

---

## Scene-by-Scene Breakdown

### Scene 01: Opener
**Purpose:** Event introduction — "India's Biggest AI Summit"
**Background:** "subtle" variant (animated red + green glows)

| Element | Style | Animation |
|---------|-------|-----------|
| "India's Biggest AI Summit 2026" | 38px, 600w, red, uppercase, 10px letter-spacing | Spring slide-up (0 delay) |
| "Bharat Mandapam" | 110px, 900w, dark, -2px letter-spacing | Spring slide-up (12f delay) |
| "New Delhi, India" | 54px, 600w, dark | Spring slide-up (24f delay) |
| Red divider line | 4px height, red, 2px radius | Grows 0→400px width (frames 30-60) |
| "Presents" | 40px, 700w, red, uppercase, 14px letter-spacing | Fade in (frames 60-80) |

**Spring config:** `{ damping: 14, mass: 1 }`
**Stagger:** 12 frames between each text line

---

### Scene 02: Problem
**Purpose:** Pain points crossed out, then "ENOUGH."
**Background:** "subtle" variant

| Element | Style | Animation |
|---------|-------|-----------|
| Pain point text (×3) | 80px, 600w, gray | Spring slide from left (-120px), stagger 15f |
| Strikethrough line (×3) | 6px height, red | Grows 0→100% width over 15 frames, 25f after entry |
| "ENOUGH." | 180px, 900w, red (BigText) | Slam: scale 3→1, spring damping 8, stiffness 200, at 70f |

**Spring config (entry):** `{ damping: 14, mass: 0.8 }`
**Key effect:** Text slides in from left, gets crossed out, then "ENOUGH." bounces in dramatically

---

### Scene 03: Product Intro
**Purpose:** Logo reveal + brand name + tagline
**Background:** "light" variant (static green glow)

| Element | Style | Animation |
|---------|-------|-----------|
| Logo (logo.png) | 250×250px, contain | Scale 0.3→1.0, spring damping 12, mass 2 |
| "Dinobot.ai" | 160px, 900w, red, -3px letter-spacing | Spring slide-up 50px (15f delay) |
| Tagline | 56px, 500w, dark | Fade + slide 25px (frames 45-65) |
| Subtitle badge | 34px, 600w, gray, green bg, 40px radius | Fade in (frames 70-90) |

**Badge styling:** `padding: 12px 30px, background: #E8F5E9, border: 1px solid rgba(76,175,80,0.2)`

---

### Scene 04: Setup Wizard
**Purpose:** 4-step setup process with screenshots
**Background:** "light" variant
**Layout:** Side-by-side (left: text, right: screenshot)

| Element | Style | Animation |
|---------|-------|-----------|
| Step badge (1-3) | 76×76px, 18px radius, red bg, white text | Scale 0.5→1.0, spring damping 12 |
| Step badge (4) | Same but green bg + checkmark "✓" | Same animation |
| "Step X of 4" | 26px, 600w, gray, uppercase, 5px spacing | Same as badge |
| Step title | 80px, 900w, dark, line-height 1.1 | Slide-up 40px (8f delay), damping 14 |
| Progress dots | 14px height, 7px radius, active=48px wide | Instant (no animation) |
| Completion text | 40px, 700w, green | Scale bounce (40f delay), damping 10 |
| Screenshot | 800px wide, ScreenshotFrame | Scale 0.85→1.0 (10f delay) |

**Internal timing:**
- `STEP_DURATION = 70` frames per step
- `STEP_GAP = 5` frames between steps
- Last step gets extra `+75` frames
- Total: 3 × (70+5) + 70 + 75 = 370 frames

---

### Scene 05: Features
**Purpose:** 2×4 grid of 8 product capabilities
**Background:** "light" variant

| Element | Style | Animation |
|---------|-------|-----------|
| Title | 82px, 900w, dark, -1px letter-spacing | Spring slide-up 60px, damping 14 |
| Feature cards (×8) | 340×210px, 16px radius, alternating green/red bg | Staggered spring: 15 + i×5 delay |
| Card emoji | 62px | Part of card animation |
| Card label | 30px, 600w, dark, centered | Part of card animation |
| Sweep highlight | 200px wide gradient overlay | Slides left→right (frames 60-120) |

**Grid:** `gridTemplateColumns: repeat(4, 1fr), gap: 28px`
**Card spring:** `{ damping: 14, mass: 0.6 }` — slides up 40px + scales 0.8→1.0
**Card backgrounds:** Even index = `#E8F5E9` (green), Odd index = `#FFEBEE` (red)

**Feature icons (hardcoded):**
```
Workflow Automation  ⚙️    Code & Dev Tools  💻
Browser Control      🌐    File Management   📁
Smart Home           🏠    API Integration   🔗
Content Creation     ✏️    Personal Assistant 🤖
```

---

### Scene 06: Social Proof
**Purpose:** Waitlist counter + pricing
**Background:** "light" variant
**Layout:** Horizontal split with red gradient divider

| Element | Style | Animation |
|---------|-------|-----------|
| Counter "2,100+" | 150px, 900w, green (StatsCounter) | Counts 0→2100 over 50f (starts 5f) |
| "On the Waitlist" | 42px, 600w, gray | Part of left section slide-up |
| Red divider | 2px × 200px, gradient red line | Fade in (frames 10-30) |
| "Starting at" | 38px, 500w, gray | Scale 0.5→1.0 (15f delay) |
| "$9/mo" | 140px, 900w, red, -2px letter-spacing | Part of right section scale |
| Feature pills (×3) | 24px, 600w, dark, green bg, 20px radius | Staggered fade, 8f apart (starts 35f) |

**Left section spring:** `{ damping: 14, mass: 1 }` — slide up 60px
**Right section spring:** `{ damping: 10, mass: 1.2 }` — scale 0.5→1.0
**Pill styling:** `padding: 10px 24px, bg: #E8F5E9, border: 1px solid rgba(76,175,80,0.2)`

---

### Scene 07: CTA (Call to Action)
**Purpose:** Final logo + website + booth CTA
**Background:** "light" variant

| Element | Style | Animation |
|---------|-------|-----------|
| Logo (logo.png) | 200×200px, contain | Scale 0.3→1.0, spring damping 14, mass 1.2 |
| "dinobot.ai" | 130px, 900w, red, -2px letter-spacing | Same as logo (unified) |
| Tagline | 46px, 500w, gray | Fade in (frames 15-30) |
| CTA button | 34px, 700w, white on red, 14px radius | Fade + slide-up 20px (frames 25-40) |

**Button styling:**
```
padding: 20px 60px
borderRadius: 14px
background: #E53935
color: #FFFFFF
boxShadow: 0 8px 30px rgba(229, 57, 53, 0.3)
```

---

## Reusable Components

### Background (`src/components/Background.tsx`)
Two variants of animated gradient backgrounds.

**Props:** `variant?: "light" | "subtle"`

| Variant | Description |
|---------|-------------|
| "subtle" | Red glow top-right + animated green glow that moves horizontally |
| "light" | Static green glow top-right at 40% opacity |

**Glow styling:** `filter: blur(50-60px)`, radial gradient circles, 600-1200px diameter

---

### BigText (`src/components/BigText.tsx`)
Animated text display with 4 animation modes.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string | required | Text content |
| fontSize | number | 72 | Font size in px |
| fontWeight | number | 900 | Font weight |
| color | string | "#FFFFFF" | Text color |
| delay | number | 0 | Animation delay in frames |
| animation | string | "spring" | "spring" / "fade" / "slideUp" / "slam" |
| style | CSSProperties | {} | Additional styles |

**Animation modes:**
| Mode | Effect | Spring Config |
|------|--------|---------------|
| spring | Fade + slide up 60px | damping: 15, mass: 0.8 |
| fade | Simple opacity fade over 20 frames | Linear interpolation |
| slideUp | Fade + slide up 100px | damping: 14, mass: 1 |
| slam | Scale 3x→1x bounce + fade | damping: 8, stiffness: 200 |

---

### ScreenshotFrame (`src/components/ScreenshotFrame.tsx`)
Displays an image with a rounded shadow frame and scale-in animation.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| src | string | required | Image path (relative to public/) |
| delay | number | 0 | Animation delay in frames |
| width | number | 580 | Container width in px |

**Styling:** `borderRadius: 20px, border: 1px solid #E8E8E8, shadow: 0 20px 60px rgba(0,0,0,0.12)`
**Animation:** Scale 0.85→1.0 + fade in, spring damping 14, mass 1.2

---

### FeatureCard (`src/components/FeatureCard.tsx`)
A card for the feature grid with emoji icon and label.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | required | Feature name |
| index | number | required | Position (for alternating colors) |
| delay | number | 0 | Animation delay in frames |

**Styling:** `340×210px, borderRadius: 16px, padding: 28px 24px`
**Colors:** Even index = green bg (#E8F5E9), Odd index = red bg (#FFEBEE)
**Animation:** Slide up 40px + scale 0.8→1.0 + fade, spring damping 14, mass 0.6

---

### StatsCounter (`src/components/StatsCounter.tsx`)
Animated counting number from 0 to target.

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| target | number | required | Final number |
| suffix | string | "" | Text after number ("+") |
| prefix | string | "" | Text before number ("$") |
| color | string | "#FFFFFF" | Text color |
| fontSize | number | 96 | Font size in px |
| startFrame | number | 0 | When counting starts |
| duration | number | 60 | Frames to count over |

**Styling:** `fontWeight: 900, fontVariantNumeric: tabular-nums` (monospace digits)
**Animation:** Linear interpolation from 0→target, clamped at both ends

---

## Audio System

### Architecture
Audio sync uses **individual `<Sequence>` + `<Audio>` components** (not a combined voiceover file).

```
Video.tsx
├── <Audio> bg-music.mp3 at volume 0.2 (plays entire duration)
├── <Sequence from={frame8}> <Audio> scene1.mp3 at volume 1.0
├── <Sequence from={frame163}> <Audio> scene2.mp3 at volume 1.0
├── ...
└── <Sequence from={frame1273}> <Audio> scene7.mp3 at volume 1.0
```

### How Audio Frame Positions Are Calculated

The `computeAudioFrames()` function in Video.tsx:

1. Calculates scene start frames accounting for 15-frame transition overlaps
2. Maps 7 scene starts to 10 audio clip starts (Scene04 has 4 sub-clips)
3. Adds small offsets (+8 frames for most, +5 for last scene)

```
Scene04 sub-clips use stepOffset = 75 (STEP_DURATION 70 + STEP_GAP 5):
  scene4a → sceneStart + 8
  scene4b → sceneStart + 75 + 8
  scene4c → sceneStart + 150 + 8
  scene4d → sceneStart + 225 + 8
```

### ElevenLabs Voice Settings

```python
model_id = "eleven_v2_5_flash"
voice_settings = {
    "stability": 0.6,
    "similarity_boost": 0.85,
    "style": 0.4,
    "use_speaker_boost": True,
}
```

### Voice IDs (ElevenLabs)

| Voice | ID | Style |
|-------|----|-------|
| Gaurav | SXuKWBhKoIoAHKlf6Gt3 | Professional, Calm Indian English |
| Vanishree | TmPeb2hSxdVrThJLywkg | Energetic Indian English |
| Aami | 4lxiwACZjh4nni3fNTjx | Clear, Engaging, Vibrant |

### Scene Durations Per Voice (in frames at 30fps)

| Scene | Gaurav | Vanishree | Aami |
|-------|--------|-----------|------|
| 1 - Opener | 150 | 300 | 170 |
| 2 - Problem | 150 | 210 | 175 |
| 3 - Intro | 210 | 250 | 210 |
| 4 - Wizard | 370 | 400 | 380 |
| 5 - Features | 265 | 250 | 255 |
| 6 - Social | 168 | 180 | 168 |
| 7 - CTA | 90 | 105 | 84 |
| **Total frames** | **1313** | **1605** | **1352** |
| **Duration** | **43.8s** | **53.5s** | **45.1s** |

Formula: `totalFrames = sum(durations) - 6 * 15` (subtract 6 transition overlaps)

---

## Animation Patterns

### Spring Animations (Primary)

All animations use Remotion's `spring()` + `interpolate()` — no CSS animations.

| Pattern | Config | Usage |
|---------|--------|-------|
| Text entry | damping: 14, mass: 0.8-1.0 | Most text slide-ups |
| Logo bounce | damping: 12, mass: 2 | Logo scale-in (Scene03) |
| Card entry | damping: 14, mass: 0.6 | Feature card pop-in |
| Slam/bounce | damping: 8, stiffness: 200 | "ENOUGH." text |
| Scale bounce | damping: 10-12, mass: 1-1.2 | Badges, checkmarks |
| Smooth transition | damping: 200 | Scene-to-scene transitions |

### Stagger Pattern

Items appear sequentially with frame delays:
- Pain points: 15 frames apart
- Feature cards: 5 frames apart
- Feature pills: 8 frames apart
- Opener text lines: 12 frames apart

### Common Transform Patterns

```
SLIDE UP:     translateY: [60-100px, 0px] + opacity: [0, 1]
SLIDE LEFT:   translateX: [-120px, 0px] + opacity: [0, 1]
SCALE IN:     scale: [0.3-0.85, 1.0] + opacity: [0, 1]
SLAM:         scale: [3.0, 1.0] + opacity: [0, 1]
GROW WIDTH:   width: [0, targetPx] (strikethroughs, dividers)
```

---

## Transition System

6 transitions between 7 scenes, all using `springTiming({ damping: 200, durationInFrames: 15 })`:

| From → To | Transition | Effect |
|-----------|------------|--------|
| Scene01 → Scene02 | `fade()` | Cross-dissolve |
| Scene02 → Scene03 | `wipe({ direction: "from-left" })` | Left wipe |
| Scene03 → Scene04 | `slide({ direction: "from-right" })` | Right slide |
| Scene04 → Scene05 | `fade()` | Cross-dissolve |
| Scene05 → Scene06 | `slide({ direction: "from-bottom" })` | Bottom slide |
| Scene06 → Scene07 | `fade()` | Cross-dissolve |

Each transition overlaps 15 frames (0.5s) between adjacent scenes.

---

## How to Create a New Video

### Quick Method (Copy & Edit)

1. **Copy scene files** to new names or edit content directly
2. **Add new assets** to `public/` (logo, screenshots)
3. **Generate audio** using the ElevenLabs script (update text and voice ID)
4. **Measure clip durations** with ffprobe
5. **Calculate scene durations** — each scene must be long enough for its audio
6. **Register composition** in Root.tsx with new durations
7. **Render** with `npx remotion render CompositionId out/filename.mp4`

### Proper Method (Data-Driven)

Refactor scenes to accept content as props (see plan in `.claude/plans/`):
1. Define a `VideoContent` type with all text/images per scene
2. Extract current Dinobot content into a config file
3. Create new config for new product
4. Pass content as props through Video.tsx to each scene

### Adding a New Voice

1. Generate audio clips using ElevenLabs:
   ```python
   VOICE_ID = "new-voice-id"
   AUDIO_DIR = "public/audio-newvoice"
   # Run generate script
   ```
2. Measure clip durations with ffprobe
3. Calculate scene durations (scene must be >= audio + offset)
4. Add to Root.tsx:
   ```tsx
   const NEW_DURATIONS = [d1, d2, d3, d4, d5, d6, d7];
   const NEW_FRAMES = totalFrames(NEW_DURATIONS);

   <Composition
     id="DinobotLaunchVideo-NewVoice"
     component={DinobotVideo}
     durationInFrames={NEW_FRAMES}
     fps={30} width={1920} height={1080}
     defaultProps={{
       audioDir: "audio-newvoice",
       sceneDurations: NEW_DURATIONS,
     }}
   />
   ```

### Adding Background Music

1. Place MP3 in `public/` directory
2. In Video.tsx: `<Audio src={staticFile("bg-music.mp3")} volume={0.1} />`
3. Recommended volume: 0.1–0.2 (subtle behind voiceover)

---

## Render Commands

```bash
# Preview in browser
npx remotion studio

# Render specific composition
npx remotion render DinobotLaunchVideo out/dinobot-gaurav.mp4
npx remotion render DinobotLaunchVideo-Vanishree out/dinobot-vanishree.mp4
npx remotion render DinobotLaunchVideo-Aami out/dinobot-aami.mp4

# Export a single frame (for thumbnails)
npx remotion still DinobotLaunchVideo --frame=100 out/thumbnail.png

# Render with custom settings
npx remotion render DinobotLaunchVideo out/video.mp4 --codec=h264 --quality=80
```

---

## Voiceover Script

Full script with scene-by-scene dialogue:

| Scene | Voiceover Text |
|-------|---------------|
| 1 | "Welcome to India's biggest AI summit, live from Bharat Mandapam, New Delhi." |
| 2 | "Tired of Docker configs, CLI commands, and endless server maintenance? Enough." |
| 3 | "Introducing Dinobot dot AI. Your OpenClaw, ready for you. Fully managed AI hosting." |
| 4a | "Just create your Telegram bot." |
| 4b | "Watch it deploy automatically." |
| 4c | "Connect with a simple pairing code." |
| 4d | "And you're all set. Thirty seconds. Zero Docker. Zero CLI." |
| 5 | "From workflow automation to browser control, smart home to API integrations. Your OpenClaw can do it all." |
| 6 | "Over twenty one hundred people on the waitlist. Starting at just nine dollars a month." |
| 7 | "Dinobot dot AI. Visit our booth." |
