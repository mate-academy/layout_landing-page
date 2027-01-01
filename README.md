# MyBike Landing Page

A responsive landing page for a bike brand, built from a Figma design as part of the Mate Academy course.

**Live:** https://byushchak.github.io/layout_landing-page/ · **Design:** [Figma](https://www.figma.com/file/NZQAIydtHo5QkINyGLHNcq/BIKE-New-Version?node-id=0%3A1)

## What I built

- Responsive layout for desktop, tablet and phone
- Full-screen menu that opens and closes with JavaScript
- Scroll animations with `IntersectionObserver`; each element animates once
- Contact form with required fields and browser validation (demo only, nothing is sent)
- SCSS split by section, with shared variables and mixins, and BEM class names

## Tech stack

HTML, SCSS, JavaScript and Parcel. The linters and the project setup come from the Mate Academy template.

## Getting started

```bash
npm install
npm start
```

## Structure

```
src/index.html   page markup
src/styles/      SCSS, one file per section
src/scripts/     menu, scroll animations, form
src/img/         images and icons
```
