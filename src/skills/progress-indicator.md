# Progress Indicator Insert

Bar or circular progress with percentage count-up, used for completion rates, scores, and stats.

## Pattern
- Horizontal bar or circular/ring progress indicator
- Percentage counts up from 0 to target value
- Label text below or beside the bar
- Clean, minimal design with accent color fill

## Layout Options
- Horizontal bar: full-width bar with rounded ends, fill animates left-to-right
- Circular: SVG circle with stroke-dashoffset animation
- Both: percentage number displayed prominently, label below

## Animation
- Use interpolate() for linear fill progress (not spring — progress bars should be smooth)
- Percentage number counts up in sync with fill
- Container can fade in with spring at the start
- Optional: subtle glow or pulse when reaching 100%

## Example Structure (Bar)
```
const fillProgress = interpolate(frame, [10, 80], [0, TARGET_PERCENT / 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const displayPercent = Math.round(fillProgress * 100);
// Bar fill width: `${fillProgress * 100}%`
```

## Example Structure (Circular)
```
const circumference = 2 * Math.PI * RADIUS;
const fillProgress = interpolate(frame, [10, 80], [0, TARGET_PERCENT / 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const dashOffset = circumference * (1 - fillProgress);
// SVG circle: strokeDasharray={circumference} strokeDashoffset={dashOffset}
```
