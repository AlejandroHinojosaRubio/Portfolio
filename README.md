# My portfolio!

Welcome to the repository for my personal portfolio website. I'm Alejandro Hinojosa, a Full-Stack Software Engineer, and this project showcases my work, experience, education, and inspirational ideas.

## Description

This portfolio is built with [Astro](https://astro.build/), [TailwindCSS](https://tailwindcss.com/), and is deployed on [Vercel](https://vercel.com/). It combines modern, responsive design with clear presentations of my projects, professional experience, and education.

## Features

- **Responsive Design:** Optimized for mobile, tablet, and desktop.
- **Vercel Integration:** Seamless deployment and continuous delivery.
- **Astro Framework:** Leverages static site generation and performance benefits.
- **TailwindCSS Styling:** Modern and customizable design.
- **Dynamic Content:** Showcases projects, professional experience, education, and inspirational quotes.

## Translations

Edit [src/studio/translations.json](src/studio/translations.json) to change the English and Spanish copy. Each key describes where the text appears. For example, `experience.rbi.details.loyalty.title` is the heading of the loyalty section in the RBI details panel. Keep placeholders such as `{current}` in both languages.

[src/studio/slides.js](src/studio/slides.js) defines the order, stable anchors, brand names, colors and links. The language switcher updates the current page in place and stores the preference in `portfolio.language` when browser storage is available.
