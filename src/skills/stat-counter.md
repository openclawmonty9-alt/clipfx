# Stat Counter Insert

Animated number that counts up from 0 to a target value, with a label below.

## Pattern
- Use `spring()` to drive progress from 0 to 1
- Multiply progress by target number, use `Math.round()` for display
- Large number (48-80px responsive), label below (18-24px)
- Optional prefix ($, #) or suffix (%, K, M, /mo)
- Fade in label slightly after number starts

## Spring Config
- Use spring({ frame, fps, config: { damping: 15, stiffness: 80 } })
- This gives a satisfying settle without excessive bounce

## Layout
- Center vertically and horizontally in AbsoluteFill
- Number and label stacked with gap
- Optional subtle scale entrance on the container

## Example Structure
```
const progress = spring({ frame, fps, config: { damping: 15, stiffness: 80 } });
const displayNumber = Math.round(interpolate(progress, [0, 1], [0, TARGET_NUMBER]));
const labelOpacity = interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
```
