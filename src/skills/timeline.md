# Timeline Insert

Horizontal or vertical timeline with animated markers appearing sequentially, used for milestones, history, and chronological events.

## Pattern
- 3-6 events on a timeline with dates/labels
- Central line/axis with markers at each event
- Events reveal sequentially along the timeline
- Each event has a date, title, and optional description

## Layout Options
- Horizontal: line across width, events above/below alternating
- Vertical: line down center/left, events to the right
- Each marker: circle/dot on the line + text label offset

## Animation
- Central line draws in first (interpolate on width or height)
- Markers appear sequentially with spring scale-in
- Text labels fade in after their marker appears
- Stagger each event by 20-30 frames

## Example Structure
```
const EVENTS = [
  { year: "2020", label: "Founded" },
  { year: "2021", label: "First 1K users" },
  { year: "2022", label: "Series A" },
];
const STAGGER = 25;
const lineProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
// For each event:
const markerProgress = spring({ frame: Math.max(0, frame - 30 - i * STAGGER), fps, config: { damping: 12 } });
```
