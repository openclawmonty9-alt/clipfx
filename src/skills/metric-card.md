# Metric Card Insert

Single metric with icon, large value, label, and optional trend arrow.

## Pattern
- Compact card layout: icon top, large value middle, label bottom
- Optional trend indicator (↑ green, ↓ red, → neutral)
- Entrance: scale up from 0.8 to 1.0 with spring, fade in simultaneously
- Value can animate (count up) or appear instantly

## Layout
- Centered card with subtle rounded corners (use a container div, not backgroundColor on AbsoluteFill)
- Semi-transparent backdrop (rgba) for readability — NOT on root AbsoluteFill
- Icon/emoji at top, value in middle, label at bottom
- Trend arrow to the right of the value

## Animation
- Container: spring scale from 0.8 → 1.0
- Value: count up with interpolate if numeric
- Trend arrow: slide in from left after value settles
