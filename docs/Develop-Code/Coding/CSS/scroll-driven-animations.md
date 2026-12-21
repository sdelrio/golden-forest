---
title: "Scroll-Driven Animations in CSS"
description: "Link CSS keyframes to scroll position with animation-timeline, scroll() and view(). Native, off-main-thread scroll effects without JavaScript."
tags: [web-development, performance]
sidebar_position: 10
---

# Scroll-Driven Animations in CSS

Scroll-driven animations tie the progress of a CSS `@keyframes` animation to scroll position instead of time. The same animation syntax you already use runs along a scroll timeline: scrolling down advances the animation, scrolling up rewinds it, and stopping pauses it.

For years this required `scroll` listeners, `IntersectionObserver`, or a library like GSAP ScrollTrigger, all competing with the main thread. The native version runs off the main thread with a few lines of CSS. As of October 2026 it is Baseline Newly Available: Chrome and Edge 115+, Safari 26+, and Firefox 159+.

:::tip
This article is inspired by [midudev's post celebrating scroll animations in CSS across all modern browsers](https://x.com/midudev/status/2121999392471212151).
:::

## What it solves

A normal CSS animation moves from `from` to `to` as the clock ticks. A scroll-driven animation swaps that clock for a scrollbar. Two timelines are available:

| Timeline | Tracks | Typical use |
| :--- | :--- | :--- |
| `scroll()` | Progress through a scroll container, 0% at the start, 100% at the end | Reading progress bar, carousel step indicator |
| `view()` | An element's position as it crosses the scrollport, from entering to leaving | Fade-in reveals, parallax, stacking cards |

Both are attached with `animation-timeline`, either as an anonymous function (`scroll()`, `view()`) or as a named timeline declared on an ancestor.

## When to use it

Reach for CSS scroll-driven animations when:

- The effect is purely visual and derives from scroll position: progress bars, reveals, parallax, zoom or clip-path scrubbing.
- You want it to stay in sync with scrolling, including reversing when scrolling up.
- You want zero JavaScript and no main-thread work.

Keep JavaScript when:

- You need side effects at a scroll point, such as lazy loading, analytics events, or fetching data.
- The animation must play on its own after a trigger (a one-shot entrance) rather than scrub with the scrollbar.
- You need orchestration across many elements, dynamic timelines, or physics.

:::info
Scroll-driven animations are not a replacement for `IntersectionObserver`. They animate CSS properties; they cannot run callbacks. Use them for motion, not logic.
:::

## scroll(): progress through a container

`scroll()` links the animation to how far a scroll container has been scrolled. The optional arguments are the scroller (`nearest` by default, `root` for the viewport, `self`) and the axis (`block` by default, `inline`, `y`, `x`).

A reading progress bar fixed to the top of the page:

```html
<div class="progress"></div>
```

```css
@keyframes grow-progress {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

.progress {
  position: fixed;
  inset: 0 0 auto 0;
  height: 4px;
  background: #2e8555;
  transform-origin: 0 50%;

  animation: grow-progress 1ms linear both;
  animation-timeline: scroll(root block);
}
```

Animating `transform` instead of `width` keeps the effect on the compositor. `scroll(root block)` tracks the document viewport; `scroll()` with no arguments tracks the nearest scroll container.

### Named scroll timelines

When you want to share one scroller between several animations, or reference it by name, declare the timeline on the scroller and point `animation-timeline` at it:

```css
.carousel {
  overflow-x: auto;
  scroll-timeline: --carousel inline;
}

.carousel-progress {
  animation: grow-progress 1ms linear both;
  animation-timeline: --carousel;
}
```

For an element outside the scroller's subtree, declare the name on a common parent with `timeline-scope: --carousel;` so descendants can resolve it.

## view(): reveal as elements enter

`view()` creates a timeline from the element's own journey through the nearest scroll container. Progress is 0% when it starts entering and 100% when it has completely left. By default the animation spans that whole `cover` range, which usually finishes long after the element is readable. `animation-range` narrows it:

```css
@keyframes reveal {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.reveal {
  animation: reveal 1ms linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 100%;
}
```

`animation-range` accepts a start and an end, each made of a range name and an optional offset. The useful names are:

- `cover`: the full journey, from entering to fully leaving.
- `entry`: from first entering to fully inside the viewport.
- `exit`: from starting to leave to fully gone.
- `contain`: while the element is fully inside (or fully covers) the viewport.
- `entry-crossing` / `exit-crossing`: while crossing the viewport edges.

When both ends use the same range at 0% and 100%, the shorthand is just the name: `animation-range: entry;`. A common reveal uses `animation-range: entry 25% cover 50%;` to delay the fade and finish it before the element reaches the middle of the screen.

## Syntax rules that bite

- Declare `animation-timeline` after the `animation` shorthand. The shorthand resets `animation-timeline` to `auto`, silently turning your scroll animation back into a time-based one.
- Keep `animation-duration` at `1ms` (or `auto`). A scroll timeline ignores the duration, but Firefox needs a non-zero duration, and a 1ms duration makes unsupported browsers jump straight to the end state instead of playing a timed animation.
- Use `animation-fill-mode: both` (or `forwards`) when the animation should hold its final keyframe outside the range. `both` also holds the first keyframe before the range starts, so elements do not flash in before their reveal.
- Keyframes can carry their own ranges: `entry 0% { ... }` and `entry 100% { ... }` inside `@keyframes` work too, letting one animation handle both entry and exit.
- Ranges are measured on the untransformed box. Transforming the element does not change the timeline or cause flicker.

## Accessibility and fallback

Always respect `prefers-reduced-motion`. Disable the timeline, not just the keyframes:

```css
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .progress {
    animation-timeline: none;
  }
}
```

Setting `animation-timeline: none` removes the animation entirely, leaving the element in its base styles, which should be the readable final state. Never hide content only through animation; if the animation never runs, the content must still be visible and usable.

For older browsers, the feature degrades cleanly: a browser that does not understand `animation-timeline` ignores it, runs the `1ms` animation, and lands on the final keyframe with `both`. If you need a richer fallback, guard with `@supports (animation-timeline: view())` and provide a JavaScript or static version.

## Browser support

| Browser | First version |
| :--- | :--- |
| Chrome / Edge | 115 |
| Safari | 26 |
| Firefox | 159 |

Baseline Newly Available since October 2026. The Web Animations API also exposes `ScrollTimeline` and `ViewTimeline` for the same effects in JavaScript, but if CSS can express the effect, CSS is the smaller and faster option.

## References

- [MDN: CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations)
- [MDN: Scroll-driven animation timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations/Timelines)
- [MDN: timeline range names](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/timeline-range-name)
- [Chrome for Developers: Scroll-driven animations](https://developer.chrome.com/docs/css-ui/scroll-driven-animations)
- [Scroll-driven Animations demos and tools](https://scroll-driven-animations.style/)
- [web.dev: New to the web platform in October 2026](https://web.dev/blog/web-platform-10-2026)
- [midudev on X](https://x.com/midudev/status/2121999392471212151)
