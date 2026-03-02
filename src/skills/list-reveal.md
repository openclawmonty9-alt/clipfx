# List Reveal Insert

Items appearing one-by-one with staggered animation, used for rankings, top-N lists, and bullet points.

## Pattern
- 3-7 items displayed as a vertical list
- Each item slides in and fades with spring animation
- Optional numbering (1, 2, 3...) or bullet markers
- Items staggered by 15-25 frames each

## Layout
- Left-aligned or centered list with consistent spacing
- Each item: optional number/icon + text label
- Items stack vertically with 12-20px gap
- Optional subtle separator lines between items

## Animation
- Each item uses spring() for entrance with frame offset: `frame - i * STAGGER`
- translateX from -30 to 0 + opacity fade for slide-in effect
- Numbers/icons can have a separate scale-in animation
- Optional: highlight the "winner" or top item with accent color after all items appear

## Example Structure
```
const ITEMS = ["Research", "Plan", "Execute", "Review", "Ship"];
const STAGGER = 20;
// For each item:
const progress = spring({ frame: Math.max(0, frame - i * STAGGER), fps, config: { damping: 12 } });
const opacity = interpolate(progress, [0, 1], [0, 1]);
const translateX = interpolate(progress, [0, 1], [-30, 0]);
```
