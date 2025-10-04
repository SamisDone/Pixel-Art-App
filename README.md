# 🎨 Pixel Art Doodle Pad

Hey! This is my super cool pixel art maker thing I built for fun. It's like a digital coloring book but with pixels! You can draw stuff and export it as pictures.

## What is this?

This is a web app where you can make pixel art. It's got a bunch of colors and tools to draw with. I made it with HTML, CSS, and JavaScript - no fancy frameworks or anything.

## How to use it

1. **Open the app**: Just double-click `index.html` in your browser
2. **Pick colors**: Click on any color button or use the color picker at the bottom
3. **Draw**: Click and drag on the grid to color pixels
4. **Tools**:
   - ✏️ **Pen**: Normal drawing
   - 🧽 **Eraser**: Remove colors (makes pixels white)
   - 🪣 **Fill**: Fill areas with the same color
5. **Other stuff**:
   - Change grid size (16x16, 24x24, 32x32, 48x48)
   - Clear everything with the trash button
   - Export your art as a PNG file
   - Toggle grid lines on/off

## Features I added

- **36 different colors** - pastels, brights, and some grays for shading
- **Responsive design** - works on phone and computer
- **Smooth animations** - buttons look cool when you hover
- **Export function** - save your creations!
- **Fill tool** - flood fill like in MSPaint
- **Multiple grid sizes** - from small 16x16 to big 48x48

## Technical stuff

- **HTML**: Structure and layout
- **CSS**: Styling with gradients and animations
  - Used CSS Grid for the color palette
  - Flexbox for the main layout
  - Custom properties for colors
- **JavaScript**: All the interactive stuff
  - Event listeners for clicks and drags
  - Canvas API for exporting (kinda)
  - Local state management for pixel colors

## Bugs I know about

- Sometimes the fill tool acts weird if colors are similar
- Mobile version could be better optimized
- No undo button (oops!)


