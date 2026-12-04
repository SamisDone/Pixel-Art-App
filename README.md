<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/banner-light.svg">
    <img alt="Pixel Art. Draw on a pixel grid and export a PNG." src="docs/media/banner-light.svg" width="880">
  </picture>
</p>

<p align="center">
  A small pixel-art editor for the browser. Pick a colour, draw on a 16 to 48 pixel grid with pen, eraser or flood fill, and download the result as a PNG. Plain HTML, CSS and JavaScript, no build step.
</p>

<p align="center">
  <a href="https://pixelartweb.netlify.app/"><strong>Open Pixel Art</strong></a> ·
  <a href="#run-it-locally">Run it locally</a>
</p>

<p align="center">
  <img alt="HTML, CSS and JavaScript" src="https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-no%20dependencies-15181c?style=flat-square">
  <img alt="Export: PNG" src="https://img.shields.io/badge/export-PNG-15181c?style=flat-square">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-15181c?style=flat-square"></a>
</p>

<p align="center">
  <img alt="The editor. On the left, a palette of 36 colours, a custom colour picker set to red, the Pen, Eraser and Fill tools, and Clear All and Export buttons. On the right, a red pixel heart drawn on a 16 by 16 grid." src="docs/media/pixelart.webp" width="880">
</p>

## What you can do

| Tool or control | What it does |
|---|---|
| Palette | 36 preset colours, plus a picker for any custom colour |
| Pen | Colours a pixel. Hold the mouse button and drag to draw a line |
| Eraser | Clears a pixel back to white |
| Fill | Flood-fills the connected area of the same colour you click on |
| Grid size | 16 × 16, 24 × 24, 32 × 32 or 48 × 48. Changing it starts a new canvas |
| Show / hide grid | Toggles the grid lines so you can see the drawing on its own |
| Clear all | Wipes the canvas |
| Export | Downloads the drawing as `pixel-art-<timestamp>.png`, 20 pixels per cell on a white background |

The export is drawn on an off-screen `<canvas>` in your browser, so nothing is uploaded.

## Run it locally

There is nothing to install. Clone the repository and open `index.html` in a browser:

```sh
git clone https://github.com/SamisDone/Pixel-Art-App.git
cd Pixel-Art-App
start index.html        # Windows; use open on macOS or xdg-open on Linux
```

## How it works

The grid is a CSS grid of `<div>` cells, one per pixel. [`script.js`](script.js) holds a single `PixelArtApp` class that tracks the current colour and tool, paints cells on `mousedown` and while the mouse is held, and runs the flood fill as a breadth-first walk over the four neighbours of each cell. Export reads each cell's colour and paints it onto a canvas, then saves it with `toDataURL`.

## License

[MIT](LICENSE)
