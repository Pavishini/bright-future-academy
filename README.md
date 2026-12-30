# Bright Future Academy — Educational Institute Website

[![Open Live Website](https://img.shields.io/badge/Open_Live_Website-Bright_Future_Academy-2196F3?style=for-the-badge&logo=googlechrome&logoColor=white)](https://pavishini.github.io/bright-future-academy/)
[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-0D47A1?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Pavishini/bright-future-academy)

A modern, fully responsive, and richly animated commercial website concept built for **Bright Future Academy** as a freelance portfolio showcase by **Pavishini Karthikeyan**.

### Open the Live Website
**[Click here to open Bright Future Academy Live →](https://pavishini.github.io/bright-future-academy/)**  
Direct URL: `https://pavishini.github.io/bright-future-academy/`

---

## Visual Preview

[![Bright Future Academy Hero Illustration](assets/images/hero-students.jpg)](https://pavishini.github.io/bright-future-academy/)

> **Demo Content Notice:** Sample metrics, student testimonials, and academy contact details are clearly labeled as illustrative placeholder data so a real educational institution can replace them with verified details prior to launch.

---

## Author & Freelance Ownership

- **Designed & Developed by:** Pavishini Karthikeyan
- **GitHub Portfolio:** [github.com/Pavishini](https://github.com/Pavishini?tab=repositories)
- **LinkedIn:** [linkedin.com/in/pavishini-k](https://www.linkedin.com/in/pavishini-k)

---

## Brand Color System

Built strictly around a cohesive five-color blue identity with zero unrelated hues:

| Role | Color | Hex |
| :--- | :--- | :--- |
| Section Backgrounds & Hero Gradient | Light Blue | `#E3F2FD` |
| Borders, Shadows & Decorative Accents | Soft Blue | `#90CAF9` |
| Buttons, Links & Interactive Highlights | Primary Blue | `#2196F3` |
| Headings, Sticky Navbar & Footer | Deep Navy Blue | `#0D47A1` |
| Cards & Content Containers | White | `#FFFFFF` |

---

## Implemented Sections & Features

1. **Sticky Navigation Bar** — Deep navy header with graduation-cap emblem, live scroll-progress bar, active section highlighting, sheen CTA button, and an accessible mobile hamburger drawer.
2. **Hero Section** — Light-blue gradient backdrop, SVG underline draw animation, floating educational icons/chips, mouse-driven 3D illustration parallax, dual CTAs, and scroll-down indicator.
3. **About Us & Demo Statistics** — Split layout with mentorship illustration, four core value cards, and scroll-triggered animated number counters clearly labeled as illustrative demo data.
4. **Courses & Interactive Details Modal** — Five subject cards (`Mathematics`, `Science`, `Computer Science`, `English`, `Competitive Exam Preparation`). Clicking **Learn More** opens a course overview modal that pre-selects that course in the enquiry form.
5. **Why Choose Us** — Six animated white feature cards with icon hover halo rings and top accent bars.
6. **Learning Experience Timeline** — Four-step student journey arranged as a horizontal timeline on desktop and a vertical timeline on mobile, featuring an animated connecting line draw.
7. **Testimonials Carousel** — Smooth slide-and-scale carousel with previous/next controls, pagination dots, Left/Right keyboard arrow support, and hover/focus auto-pause.
8. **FAQ Accordion** — Smooth CSS grid-row accordion with accessible `aria-expanded` toggles and editable placeholder answers.
9. **Contact & Enquiry Form** — Validated form (`Full Name`, `Email Address`, `Phone Number`, `Select Course`, `Message`) checking required fields, email format, and 10–15 digit phone numbers locally, alongside a WhatsApp enquiry link and static-demo confirmation notice.
10. **Footer & Portfolio Badge** — Deep navy footer with quick/course links, contact placeholders, social icons, creator attribution, back-to-top button, and a dismissible portfolio ownership badge.

---

## Animations & Accessibility

- Staggered scroll-triggered card reveals via `IntersectionObserver`
- Directional slide-ins for split layouts and timeline progress drawing
- Button light-sheen sweeps, stat completion pops, and icon hover micro-interactions
- Semantic HTML5 landmarks, keyboard-accessible modal/accordion/carousel controls, and full `prefers-reduced-motion` support

---

## Project Structure

```text
Bright Future Academy/
├── index.html                        # Semantic single-page application markup & metadata
├── css/
│   └── styles.css                    # Brand palette, responsive grids, & CSS animations
├── js/
│   └── main.js                       # Interactive UI controls, observers, & form validation
├── assets/
│   └── images/
│       ├── hero-students.jpg         # Custom blue-palette hero illustration
│       ├── about-mentorship.jpg      # Custom mentorship illustration
│       └── contact-support.jpg       # Custom admissions support illustration
└── README.md                         # Project documentation
```

---

## Tech Stack

- **HTML5** — Semantic structure, ARIA roles, canonical & Open Graph / Twitter social metadata
- **CSS3** — Custom properties, CSS Grid & Flexbox, keyframe animations, responsive breakpoints
- **Vanilla JavaScript (ES6+)** — Zero external runtime dependencies

---

## Running Locally

No build tools or package installation required:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser, or open `index.html` directly.

---

## Customizing for a Real Client Deployment

- Replace placeholder phone, email, campus address, and WhatsApp number in `index.html`.
- Replace demo statistics and sample testimonials with verified institute metrics and reviews.
- Connect `#enquiry-form` in `js/main.js` to a backend API or form service (such as Formspree or Web3Forms) to receive live submissions.
