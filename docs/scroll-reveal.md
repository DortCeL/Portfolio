# Scroll Reveal — How It Works

This portfolio uses a small custom `Reveal` component so sections and cards animate in as you scroll. This doc explains the current approach, why it works, and what teams often use instead.

---

## What you see

When an element scrolls into view, it:

1. Starts invisible and slightly offset (or scaled / rotated).
2. Gets a CSS class when it enters the viewport.
3. Transitions to full opacity and its normal position.

Hero content uses a one-shot CSS keyframe on load (`hero-enter`). Everything below the fold uses `Reveal` + Intersection Observer.

---

## The two pieces

### 1. `app/components/Reveal.tsx` (when to animate)

`Reveal` wraps children in a tag (`div`, `li`, etc.) and watches that element with the browser’s **Intersection Observer API**.

```
┌─────────────────────────────────────┐
│  Viewport                           │
│                                     │
│   ┌──────────────┐                  │
│   │  .reveal     │  ← observer watches this
│   │  children…   │
│   └──────────────┘                  │
│                                     │
└─────────────────────────────────────┘
         ↓ intersects (threshold + rootMargin)
   setState(inView = true)
         ↓
   className includes "is-in"
```

Important options in our code:

| Prop / option | Role |
|---|---|
| `variant` | Which starting transform: `up`, `left`, `right`, `scale`, `pop` |
| `delay` | Sets CSS variable `--reveal-delay` for stagger |
| `once` | Default `true` — animate once, then stop observing |
| `rootMargin: "0px 0px -8% 0px"` | Fires a bit before the element is fully on screen (bottom inset) |
| `threshold: 0.12` | Needs ~12% of the element visible to count as “in view” |
| `prefers-reduced-motion` | If the user wants less motion, skip observer and show content immediately |

Flow in plain terms:

1. Mount → `inView` is `false` → element has classes `reveal reveal--up` (for example).
2. Observer fires when the element crosses into view.
3. `inView` becomes `true` → class `is-in` is added.
4. If `once`, we `unobserve` so it doesn’t re-trigger on scroll up/down.

### 2. `app/app.css` (how it looks)

CSS owns the motion. JS only flips a class.

- `.reveal` — `opacity: 0` + transition on opacity/transform  
- `.reveal--*` — starting transform per variant  
- `.reveal.is-in` — `opacity: 1; transform: none`  
- `transition-delay: var(--reveal-delay)` — stagger without more JS  

That split matters: **detection in JS, animation in CSS**. It stays easy to tweak timing and easing without rewriting React.

---

## How to use it in a section

```tsx
import { Reveal } from "./Reveal";

<Reveal variant="up">
  <h2>Projects</h2>
</Reveal>

<Reveal variant="left" delay={80}>
  <ProjectCard />
</Reveal>
```

Patterns we use:

- **Section titles** — one `Reveal`, usually `up`
- **Cards / chips** — one `Reveal` each, with increasing `delay` for stagger
- **Hero** — not `Reveal`; uses `.hero-enter` keyframes on first paint (already on screen)

Avoid wrapping a big parent *and* every child in nested `Reveal`s. Parent opacity can hide children, then children animate again — double motion and empty gaps. Prefer one reveal per visual unit.

---

## Is this “the” way to do it?

**Yes — this is a solid, production-valid pattern** for a marketing/portfolio site.

You’re using:

- A native browser API (`IntersectionObserver`) — no scroll listeners every frame
- CSS transitions — GPU-friendly opacity/transform
- Reduced-motion support — accessibility baseline
- A reusable wrapper — consistent behavior across sections

This is the same *idea* behind many “scroll reveal” libraries: observe → toggle class → CSS animates.

For a personal portfolio, a ~70-line component is often better than adding a dependency.

---

## Other / more “professional” approaches

“Professional” usually means: maintainable, accessible, performant, and consistent with the stack — not “more libraries.”

### A. Pure CSS (`animation-timeline: view()`)

Modern CSS can drive scroll-linked animations without JS:

```css
.reveal {
  animation: fade-up linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
```

**Pros:** No React state, very little JS  
**Cons:** Browser support still maturing; harder to do one-shot “play once then stay”; less control for complex stagger logic  

Good for progressive enhancement; many teams still keep an IO fallback.

### B. Libraries (GSAP ScrollTrigger, Framer Motion, Motion One)

| Tool | When teams pick it |
|---|---|
| **Framer Motion / Motion** | Already in a React design system; layout animations, exit animations, gestures |
| **GSAP + ScrollTrigger** | Complex timelines, scrubbing (animation tied to scroll position), pin/sticky scenes |
| **AOS / react-awesome-reveal** | Quick drop-in; less control; another dependency |

Example mindset with Framer Motion:

```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.55, delay: 0.08 }}
>
  {children}
</motion.div>
```

Same model as our `Reveal`: in-view → animate. The library adds variants, orchestration, and layout animations you don’t need yet.

### C. CSS class + small hook (what we have, refined)

What many codebases ship:

- `useInView` hook (or `react-intersection-observer`)
- Presentational classes only
- Optional `data-reveal` attributes for design tokens

Our `Reveal` is already this pattern, inlined.

### D. Scroll-scrubbed / parallax (different feature)

“Reveal on enter” ≠ “move as you scroll.”

- **Enter once** (ours): element appears, then sits still  
- **Scrubbed**: progress 0→1 maps to scroll position (GSAP ScrollTrigger, CSS scroll-driven animations)

Use scrubbing for storytelling landing pages; keep enter-once for portfolios so reading isn’t distracting.

---

## Comparison (quick)

| Approach | Complexity | Bundle | Best for |
|---|---|---|---|
| Custom Reveal + IO (ours) | Low | ~0 | Portfolios, marketing, most sites |
| CSS `view()` timelines | Low–medium | 0 | Simple fades when support is OK |
| Framer Motion `whileInView` | Medium | Medium | Apps already on Motion |
| GSAP ScrollTrigger | Higher | Higher | Cinematic / scrubbed / pinned scenes |

---

## Pitfalls to watch

1. **Nested reveals** — parent and child both animating opacity  
2. **Transform conflicts** — don’t animate `transform` on an element that also uses Tailwind translate for layout (that’s what broke the centered navbar briefly)  
3. **`overflow: hidden` parents** — can clip the incoming motion or confuse visibility  
4. **Too much motion** — animate section blocks and key cards, not every paragraph and icon  
5. **SEO / no-JS** — content is in the DOM either way; only visibility is delayed. Still respect `prefers-reduced-motion`  
6. **`will-change`** — fine for short reveals; don’t leave it on hundreds of nodes forever if you ever animate repeatedly  

---

## Mental model (one sentence)

**Intersection Observer decides *when*; CSS decides *how*.**

That’s the standard way to do scroll-in UI. Libraries mostly wrap the same idea with more features. For this portfolio, the custom `Reveal` component is an appropriate, professional choice.
