# PixelShow

A dark, responsive photo gallery with a click-to-enlarge lightbox. Built with HTML, CSS and a little JavaScript.

## Live demo

[View the live site](https://YOUR-VERCEL-LINK.vercel.app/)

## Features

- 9 photos in a CSS grid: 3 columns on a laptop, 2 on a tablet, 1 on a phone, with no media query
- Same shape for every photo, with a caption under each
- Hover zoom clipped to the rounded corners
- Lightbox: click a photo to see it large, close it with the × button, a click outside, or Escape
- Own colour palette with CSS variables

## Built with

- HTML5 (`figure`, `figcaption`, `dialog`, lazy-loaded images with `alt` text)
- CSS3 (grid with `auto-fit` and `minmax`, `aspect-ratio`, `object-fit`, `overflow`, `transform`, `::backdrop`)
- JavaScript (`querySelector`, `forEach`, `addEventListener`, `showModal`)
- Placeholder photos from picsum.photos
- Git, GitHub and Vercel

## What I learned

- How `repeat(auto-fit, minmax(260px, 1fr))` makes a grid responsive by itself.
- How `aspect-ratio` with `object-fit: cover` gives every photo the same shape.
- How one `<dialog>` can be reused for every photo by copying the clicked image's source, alt text and caption into it.
- How `event.target` tells a click on the backdrop from a click on the content.

## Run locally

Clone the repo with `git clone https://github.com/RahulPatil-15/pixelshow.git`, then open `index.html` in your browser. No build step is needed.