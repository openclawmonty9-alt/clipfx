# ClipFX MVP Design

## Approach
Milestone-sequential build following the PRD dependency map:
- M1 (Epics 1+2): Pipeline rewrite + new skills
- M2 (Epics 3+4): Brand kit + transparent export
- M3 (Epic 6): Auth + billing + database
- M4 (Epics 5+7): Aspect ratio, library, landing, onboarding

## Section 1: Pipeline Rewrite (Epics 1+2)

### route.ts Changes
- Rewrite `SYSTEM_PROMPT`: transparent bg always, 90-150 frames default, overlay-ready, no full-screen backgrounds
- Rewrite `VALIDATION_PROMPT`: accept creator-style inputs ("I said X on camera")
- Add `INSERT_TYPE_DETECTION_PROMPT` between validation and skill detection using `generateObject()` + Zod enum for 9 insert types
- Update `FOLLOW_UP_SYSTEM_PROMPT` with insert-specific guidance
- Remove "ALWAYS set backgroundColor on AbsoluteFill" instruction
- Replace hardcoded `fontFamily: 'Inter'` with brand kit placeholder

### Skills Overhaul
- Remove: `messaging.md`, `social-media.md`, `3d.md`
- Keep: `charts.md`, `typography.md`, `spring-physics.md`, `sequencing.md`, `transitions.md`
- Add new: `stat-counter.md`, `comparison.md`, `process-flow.md`, `metric-card.md`, `callout.md`
- Add list-reveal, progress-indicator, timeline as separate skill files
- Add matching code examples in `src/examples/code/` for each new type
- Update skill detection in `src/skills/index.ts`

### Dependency Cleanup
- Remove `@remotion/three`, `@remotion/lottie`, `three`, `@react-three/fiber` from compiler globals and package.json
- Remove `falling-spheres.ts` and `lottie-animation.ts` examples

### Frontend
- Show detected insert type as badge in chat UI
- Return insert type via SSE metadata event

## Section 2: Brand Kit (Epic 3)

### Component
- `src/components/BrandKit/BrandKitSetup.tsx`: color pickers, Google Fonts dropdown, motion style selector
- Live preview with small sample Remotion animation
- New route: `/brand-kit` page

### Storage
- Phase 1 (M2): localStorage key `clipfx-brand-kit`
- Phase 2 (M3): Migrate to `brand_kits` DB table

### Generation Integration
- Frontend sends `brandKit` in POST body to `/api/generate`
- Inject `BRAND IDENTITY` block into system prompt
- Motion style -> spring presets: Snappy `{damping:15, mass:0.5}`, Smooth `{damping:20, mass:1.0}`, Bouncy `{damping:8, mass:0.8}`

### Defaults
- White text, transparent bg, Inter font, Smooth motion
- Non-blocking banner for customization

## Section 3: Transparent Output & Export (Epic 4)

### Preview
- CSS checkerboard behind Remotion Player
- Toggle: checkerboard / dark / light bg
- System prompt: "NEVER set backgroundColor"
- `DynamicComp.tsx`: no default background

### Rendering
- Lambda render: codec `vp8`, `imageFormat: "png"` for alpha
- Format selector in RenderControls: WebM (default), MOV/ProRes, MP4
- Format->codec: WebM->`vp8`, MOV->`prores` (4444), MP4->`h264`
- Update types for codec/format/transparent fields

## Section 4: Aspect Ratio & Duration (Epic 5)

### Aspect Ratio
- 3 presets in SettingsModal: Landscape (1920x1080), Portrait (1080x1920), Square (1080x1080)
- Dynamic composition dimensions in AnimationPlayer and Root.tsx
- Dimensions passed in system prompt

### Duration
- Slider: 2s, 3s, 4s, 5s, 7s, 10s (default: 3s = 90 frames)
- Included in system prompt

## Section 5: Auth, Billing & Database (Epic 6)

### Auth (Clerk)
- `@clerk/nextjs` with ClerkProvider
- `middleware.ts` for route protection
- Protected: `/generate`, `/library`, `/brand-kit`
- Public: `/`, `/pricing`
- Webhook: `/api/webhook/clerk`

### Database (Drizzle + Supabase Postgres)
- Schema: `src/db/schema.ts`
- Tables: `users`, `brand_kits`, `generations`, `renders`, `subscriptions`
- Drizzle Kit migrations, Supabase RLS

### Billing (Stripe)
- Free: 5/mo, watermarked, 720p
- Creator ($12/mo): 30/mo, 1080p
- Pro ($29/mo): 100/mo, 4K
- Stripe Checkout + webhook at `/api/webhook/stripe`
- Usage counter in UI

## Section 6: Library, Landing & Onboarding (Epic 7)

### Library (`/library`)
- Grid view with thumbnails from `capture-frame.ts`
- Cards: thumbnail, prompt, type badge, date, duration
- Detail view: player + download + re-render
- API: `GET /api/library` (paginated), `GET /api/library/[id]`

### Landing Page (`/`)
- Hero + CTA, demo section, "How it works", pricing, social proof
- New insert-specific example prompts

### Onboarding
- `OnboardingWizard.tsx`: brand kit setup -> suggested prompt
- Skip option at each step
- Completion flag in user profile
