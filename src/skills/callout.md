# Callout Insert

Highlighted text with emphasis background, used for quotes, key takeaways, and "did you know" moments.

## Pattern
- Large text centered with a subtle backdrop panel
- Optional icon or emoji before the text
- Entrance: fade + slight scale from 0.95 to 1.0
- Text may appear word-by-word or line-by-line for emphasis

## Layout
- Centered container with padding and rounded corners
- Semi-transparent background panel (rgba) — NOT on root AbsoluteFill
- Large heading text (36-56px responsive), optional subtext below
- Accent color bar on left or top edge for visual punch

## Animation
- Container fades in with spring scale
- Text can reveal word-by-word using Sequence with staggered delays
- Optional subtle highlight sweep across key words
- Keep total animation under 4 seconds for impact
