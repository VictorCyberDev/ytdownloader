# Design system

Status: initial visual foundation implemented; accessibility and visual QA pending.

## Visual principles
- Light-first, warm-neutral canvas.
- Graphite text with restrained indigo/blue accent.
- Fine borders, restrained shadows, compact status treatments.
- Clear hierarchy, spacious hero, functional two-column workspace.
- Mobile-first collapse to one column.
- Reduced-motion preference respected.

## Tokens currently in CSS
- Background: `#f7f8fa`
- Surface: `#ffffff`
- Text: `#171b25`
- Muted: `#727b8b`
- Border: `#e6e9ef`
- Accent: `#405be8`
- Success: `#16845b`
- Base radius: `16px`

## Components
- Header and wordmark.
- Hero CTA.
- Upload/drop zone.
- File queue rows.
- Processing and status labels.
- Settings panel.
- Quick target-size controls.
- Result summary and ZIP export.
- How-it-works cards.
- Privacy explanation.

## Accessibility requirements still to verify
- Keyboard operation of upload zone and all controls.
- Focus-visible styling.
- Accessible names for file actions.
- Contrast against WCAG 2.2 AA.
- Screen-reader announcements for processing and result changes.
- Reduced motion.
- Mobile zoom and reflow at 320 CSS px.
- Do not rely on color alone for status.
