# Portfolio Website

A clean, responsive starter structure for a personal portfolio website using HTML5, CSS3, and vanilla JavaScript.

## Folder Structure

```text
swaliya-portfolio/
├── index.html          # Main page with Hero, About, Skills, Projects, and Contact sections
├── css/
│   └── style.css       # Layout, theme variables, and responsive styles
├── js/
│   └── main.js         # Mobile menu toggle, dynamic footer year, and form validation
├── assets/
│   └── images/         # Store profile photo and project screenshots here
└── README.md
```

## Getting Started

Open `index.html` directly in your browser, or run a local static server from the project root:

```bash
python -m http.server 8000
```

## Customization

1. Update your name, bio, skills, project details, and social links in `index.html`.
2. Add your profile photo and project thumbnails to `assets/images/` and replace the placeholder boxes in `index.html`.
3. Adjust colors, fonts, and spacing in the `:root` variables at the top of `css/style.css`.
4. Connect the contact form in `index.html` / `js/main.js` to a form service (e.g., Formspree or Web3Forms) or your own backend.
