# Comparison Insert

Side-by-side or sequential reveal comparing two things.

## Pattern
- Two columns or two sequential panels
- Each side has a label, value, and optional icon/color
- Animate: slide in from opposite sides, or reveal left then right
- Color-code sides (e.g., red vs green, old vs new)

## Layout Options
- Side-by-side: two columns with a divider or "VS" badge
- Sequential: left appears first, right slides in after 15-20 frames
- Stacked: top vs bottom for portrait aspect ratios

## Animation
- Use spring() for slide entrance
- Stagger the two sides by 10-15 frames
- Optional: "VS" badge scales in between the two sides

## Example Structure
```
const leftProgress = spring({ frame, fps, config: { damping: 12 } });
const rightProgress = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12 } });
const leftX = interpolate(leftProgress, [0, 1], [-200, 0]);
const rightX = interpolate(rightProgress, [0, 1], [200, 0]);
```
