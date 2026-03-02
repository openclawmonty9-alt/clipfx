# Process Flow Insert

Step-by-step visualization (1 → 2 → 3) with sequential reveal.

## Pattern
- 2-5 numbered steps with labels
- Each step appears after the previous one
- Connecting lines or arrows between steps
- Horizontal layout for landscape, vertical for portrait

## Animation
- Each step fades + scales in with spring()
- Stagger by 20-30 frames between steps
- Connecting line draws in (use interpolate on width/height)
- Number circle appears first, then label text

## Layout
- Steps evenly spaced across width
- Circle with number + label text below
- Line/arrow connecting circles

## Example Structure
```
const steps = [{ num: 1, label: "Research" }, { num: 2, label: "Plan" }, { num: 3, label: "Execute" }];
const STAGGER = 25;
// For each step:
const stepProgress = spring({ frame: Math.max(0, frame - i * STAGGER), fps, config: { damping: 12 } });
```
