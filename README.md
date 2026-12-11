# Fuad811.github.io

My personal portfolio website for **SITE 1101: Principles of Information Systems** (Project 4).
It's a static site made with plain HTML, CSS and JavaScript and hosted on GitHub Pages.

**Live site:** https://fuad811.github.io

## Pages

| Page | File | What's on it |
|------|------|--------------|
| Home | `index.html` | Photo, short intro, quick facts |
| About | `about.html` | Background, education, activities, skills |
| Campus Walk | `game.html` | Interactive version of the About page (bonus) |
| Projects | `projects.html` | Project 1, Hour of Code, Robotics, and this website |

## Campus Walk (gamified About page)

A small top-down campus map. You walk a token around with the arrow keys / WASD,
the on-screen buttons, or by clicking a tile (the route is found with a
breadth-first search). Each of the seven buildings opens a part of my resume and
stamps a "passport"; filling it unlocks a final card.

All of the text and the map layout live in `js/game-data.js`, so the content can
be changed without touching the game logic in `js/game.js`.

## Folder structure

```
.
├── index.html          Home
├── about.html          About
├── projects.html       Projects
├── game.html           Campus Walk (interactive About)
├── css/
│   ├── style.css       Shared styles: colours, typography, navbar, footer
│   ├── home.css        Home page only
│   ├── about.css       About page only
│   ├── projects.css    Projects page only
│   └── game.css        Campus Walk only
├── js/
│   ├── layout.js       Builds the shared navbar + footer on every page
│   ├── game-data.js    Map and text content for Campus Walk
│   └── game.js         Campus Walk logic (movement, pathfinding, passport)
└── images/
    ├── profile-placeholder.svg
    ├── favicon.svg
    └── projects/       Project images
```

The navbar and footer are written once in `js/layout.js` and injected into each
page's `<header id="site-header">` and `<footer id="site-footer">`, so a menu
change only has to be made in one place.

## Running locally

No build step. Open `index.html` in a browser, or use the VS Code **Live Server**
extension for auto-reload.

## Built with

- HTML5, CSS3 (Grid, Flexbox, custom properties), vanilla JavaScript
- Git for version control, GitHub Pages for hosting
- Developed with help from an AI coding assistant (chat log submitted with the project)
