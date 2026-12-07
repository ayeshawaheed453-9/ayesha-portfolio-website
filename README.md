# Ayesha Waheed — Portfolio

A responsive personal portfolio built with semantic HTML, modular CSS, and vanilla JavaScript. Deployed with GitHub Pages.

## Project structure

```text
ayesha-portfolio-website/
├── .github/                 # GitHub workflows and repository configuration
├── assets/
│   ├── css/
│   │   └── style.css        # Global styles, responsive layout, animations
│   ├── js/
│   │   └── script.js        # Navigation and interactive behaviours
│   ├── images/              # Future image assets
│   └── icons/               # Favicons and interface icons
├── docs/                    # Project and maintenance documentation
├── index.html               # Portfolio entry point
├── SMO.html                 # Smart Manufacturing Optimization artifact
└── ayesha-profile.jpg       # Existing profile image (kept in place for compatibility)
```

## Run locally

Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deployment

The site is configured for GitHub Pages. Keep asset paths relative (for example, `./assets/css/style.css`) so the site works from the repository Pages URL.

## Maintenance notes

- Keep page styling in `assets/css/style.css`.
- Keep browser interactions in `assets/js/script.js`.
- Store new images in `assets/images/` and update their references before removing any existing files.
- Keep the existing `SMO.html` path unless its link in the portfolio is updated at the same time.
