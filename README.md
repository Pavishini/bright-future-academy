# Bright Future Academy — Educational Institute Website

A modern, responsive, and animated commercial website concept built for **Bright Future Academy** as a freelance portfolio showcase by **Pavishini Karthikeyan**.

**Live Demo:** [https://pavishini.github.io/bright-future-academy/](https://pavishini.github.io/bright-future-academy/)

## Author & Ownership

- **Creator:** Pavishini Karthikeyan
- **GitHub Portfolio:** [github.com/Pavishini](https://github.com/Pavishini?tab=repositories)
- **LinkedIn:** [linkedin.com/in/pavishini-k](https://www.linkedin.com/in/pavishini-k)

> **Demo Notice:** Sample statistics, testimonials, and academy contact details are clearly labeled as illustrative placeholder data so a real educational institute can replace them with verified details before production launch.

---

## Brand Color System

Designed around a cohesive, single-family blue identity:

| Role | Color | Hex |
| :--- | :--- | :--- |
| Section Backgrounds | Light Blue | `#E3F2FD` |
| Borders & Subtle Gradients | Soft Blue | `#90CAF9` |
| Buttons, Links & Highlights | Primary Blue | `#2196F3` |
| Headings, Navbar & Footer | Deep Navy Blue | `#0D47A1` |
| Cards & Content Surfaces | White | `#FFFFFF` |

---

## Key Features

- **Sticky Navigation Bar:** Deep navy header with graduation-cap emblem, scroll progress bar, active section tracking, and an accessible mobile hamburger drawer.
- **Animated Hero Section:** Full-width light-blue gradient hero with staggered entrance animations, SVG underline draw, floating educational icons, and mouse-driven 3D illustration parallax.
- **About Us & Demo Stats:** Split layout with mentorship illustration, four highlight cards, and scroll-triggered animated demo counters.
- **Courses & Interactive Modal:** Five subject cards (`Mathematics`, `Science`, `Computer Science`, `English`, `Competitive Exam Preparation`) with a course overview modal that pre-selects the chosen course in the enquiry form.
- **Why Choose Us:** Six animated feature cards with hover highlights.
- **Learning Experience Timeline:** Horizontal 4-step timeline on desktop (vertical on mobile) with an animated connecting progress line.
- **Testimonials Carousel:** Interactive slider with previous/next controls, pagination dots, keyboard arrow support, and hover auto-pause.
- **FAQ Accordion:** Smooth CSS grid-row accordion with accessible `aria-expanded` controls.
- **Contact & Enquiry Form:** Client-side validation for name, email format, 10–15 digit phone format, course selection, and message length, plus a WhatsApp enquiry link.

---

## Tech Stack

- **HTML5** — Semantic landmarks, ARIA roles, Open Graph & author metadata
- **CSS3** — Custom properties, CSS Grid/Flexbox, keyframe animations, `prefers-reduced-motion` support
- **Vanilla JavaScript (ES6+)** — `IntersectionObserver`, `requestAnimationFrame`, accessible modal/accordion/carousel controls, and client-side form validation

---

## Running Locally

No build tools or dependencies are required.

```powershell
# Using Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser, or open `index.html` directly.
