# Swaliya Sajid Mujawar — Developer Portfolio

**Live Portfolio:** [swaliya-portfolio.vercel.app](https://swaliya-portfolio.vercel.app)

Personal portfolio website for **Swaliya Sajid Mujawar**, a second-year B.Tech Computer Science and Engineering student at **Dattajirao Kadam Textile and Engineering Institute (D.K.T.E.)**, focused on full-stack web development and practical AI-enabled applications.

Built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero build step, responsive across desktop, tablet, and mobile, and respectful of `prefers-reduced-motion`.

---

## Sections & Features

1. **Interactive 2.5D Hero (`#home`)**
   - Full-screen dreamy sky background with a cursor-following night-sky reveal and click-to-toggle full night mode.
   - 2.5D floating character layer with smooth pointer parallax, orbital light rings, ambient clouds, and a lightweight `<canvas>` particle universe.
   - Direct CTAs (**Explore My Projects**, **Download Resume**) and profile links (**GitHub**, **LinkedIn**, **Email**).

2. **Scroll-Driven Storytelling (`#about`)**
   - Sticky desktop storytelling scene (`220vh`) with scrubbed progress across **About Me**, **Focus Areas**, **Career Objective**, and **My Work** (stacks naturally on mobile and reduced-motion devices).

3. **Technical Skills, Education & Coding Consistency (`#skills`)**
   - Categorized skills distinguishing working knowledge from technologies currently being learned/explored (**Programming Languages**, **Frontend**, **Backend**, **Databases**, **Tools**, **CS Fundamentals**, **AI & Emerging Technologies**).
   - Academic background (**D.K.T.E.**, B.Tech CSE, Expected Graduation **2029**, **8.20 SGPA** in FY Sem 2), C++ DSA practice, spoken languages, and a GitHub contribution consistency snapshot.

4. **Projects Bento Showcase (`#projects`)**
   - Asymmetric Bento grid featuring **LUMI**, **KrishiLens**, and **Evalify AI**.
   - Data-driven via `js/projects-data.js` with `View Details` modal (overview, problem, solution, technical approach, contribution, stack, features, screenshots, and optional video player) and dynamic `View Project` handling (`liveUrl` opens in a new tab or shows a **Coming Soon** notification when `null`).

5. **Patents & Intellectual Property (`#patents`)**
   - Displays the uploaded Design Patent certificate, metadata, download/enlarge actions, and a 3D product model gallery with full-resolution lightbox zoom.

6. **Milestones, Leadership & Certifications (`#achievements`)**
   - Highlights **Founder & Lead — Web Development WhatsApp Community** (supporting 50+ students) with a direct community link.
   - Showcases hackathon/competition milestones and interactive certificate previews (**AZUREXPLORE 2K26**, **Aarambh Hackathon 2026**, **Third Prize — Build Something Stupid**).

7. **Contact & Footer (`#contact`)**
   - Direct email (`mujawarswaliya483@gmail.com`) with one-click copy, phone, location, GitHub, and LinkedIn links.
   - Client-side validated contact form integrated with **FormSubmit** (`formsubmit.co`) for static email delivery.

---

## Project Structure

```text
swaliya-portfolio/
├── index.html                        # Main semantic HTML document and modals
├── README.md                         # Project documentation
├── css/
│   └── style.css                     # Design system, layouts, animations, and responsive rules
├── js/
│   ├── projects-data.js              # Centralized project metadata, screenshots, and URLs
│   ├── achievements-data.js          # Contact, resume, patent, leadership, and certificate config
│   └── main.js                       # Interactive hero, scroll storytelling, modals, and form logic
└── assets/
    ├── images/
    │   ├── hero-light-16x9.png       # Widescreen daytime sky hero background
    │   ├── hero-dark-16x9.png        # Widescreen night-sky hero background
    │   ├── hero-light.png            # Portrait daytime sky background
    │   ├── hero-dark.png             # Portrait night-sky background
    │   ├── character.png             # Transparent hero character layer
    │   ├── about-story.jpg           # Scroll storytelling visual
    │   ├── github-contributions.jpg  # GitHub contribution activity snapshot
    │   ├── projects/                 # Project UI screenshots (LUMI, KrishiLens)
    │   └── certificates/             # Competition and hackathon certificates
    ├── patent/                       # Patent certificate and 3D model views
    └── resume/                       # Place Swaliya_Sajid_Mujawar_Resume.pdf here
```

---

## Running Locally

Because the site uses static HTML, CSS, and JavaScript, no build tools are required:

```powershell
npx serve . -l 8000
```

Then open **http://localhost:8000** in your browser (or use **Live Server** in VS Code).

---

## Configuration & Updates

- **Projects**: Update `window.PORTFOLIO_PROJECTS` in `js/projects-data.js` (e.g., set `liveUrl`, `demoVideoUrl`, or add `screenshots`).
- **Resume**: Place `Swaliya_Sajid_Mujawar_Resume.pdf` inside `assets/resume/` and set `resumeUrl` in `js/achievements-data.js`.
- **Contact & Form Backend**: Update `window.PORTFOLIO_CONTACT` in `js/achievements-data.js` to change links or swap `formEndpoint`.
- **Achievements & Certificates**: Add entries to `window.PORTFOLIO_MILESTONES` or `window.PORTFOLIO_CERTIFICATIONS` in `js/achievements-data.js`.

---

## Connect

- **Portfolio**: [swaliya-portfolio.vercel.app](https://swaliya-portfolio.vercel.app)
- **GitHub**: [github.com/mujawarswaliya483-sys](https://github.com/mujawarswaliya483-sys)
- **LinkedIn**: [linkedin.com/in/swaliya-mujawar-218519389](https://www.linkedin.com/in/swaliya-mujawar-218519389)
- **Email**: [mujawarswaliya483@gmail.com](mailto:mujawarswaliya483@gmail.com)
