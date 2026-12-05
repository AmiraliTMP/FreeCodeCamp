# Build a Heart Icon

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-build-a-heart-icon)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 17 of 23  
**Type:** Workshop

## Overview

This workshop focuses on creating a heart icon using Scalable Vector Graphics (SVG).

Instead of using an external image file, the heart is drawn directly inside the HTML document using SVG markup.

## Concepts Covered

### 1. SVG Element

The `<svg>` element defines the container for vector graphics.

```html
<svg width="24" height="24" viewBox="0 0 24 24">
  <!-- SVG content -->
</svg>
```

Important attributes:

- `width`: Sets the displayed width.
- `height`: Sets the displayed height.
- `viewBox`: Defines the internal coordinate system.
- `fill`: Sets the default fill color of SVG shapes.

### 2. Path Element

The `<path>` element creates shapes using drawing commands.

```html
<path d="M12 21 L12 21" />
```

The `d` attribute contains the path instructions that define the shape.

Common path commands:

| Command | Meaning                       |
| ------- | ----------------------------- |
| M       | Move to a coordinate          |
| L       | Draw a line                   |
| H       | Draw a horizontal line        |
| V       | Draw a vertical line          |
| C       | Draw a cubic Bézier curve     |
| Q       | Draw a quadratic Bézier curve |
| Z       | Close the path                |

Lowercase commands use coordinates relative to the current position, while uppercase commands use absolute coordinates.

### 3. Fill Attribute

The `fill` attribute determines the interior color of an SVG shape.

Example:

```html
<svg viewBox="0 0 24 24" fill="red">
  <path d="..." />
</svg>
```

The heart uses `fill="red"` to display a red shape.

### 4. ViewBox

The `viewBox` attribute defines the coordinate system used inside the SVG.

```html
viewBox="0 0 24 24"
```

The four values represent:

1. Minimum horizontal coordinate.
2. Minimum vertical coordinate.
3. Width of the coordinate system.
4. Height of the coordinate system.

The viewBox allows the SVG to scale while preserving its internal proportions.

## Project Features

- A standalone HTML document.
- An SVG drawing container.
- A custom heart shape created with the path element.
- A red fill color.
- A 24 × 24 SVG viewport.

## Project Structure

```text
17 - Build a Heart Icon/
├── README.md
└── index.html
```

## Key Takeaways

- SVG graphics can be written directly inside HTML.
- The `<svg>` element defines the drawing area.
- The `<path>` element creates custom shapes.
- The `d` attribute contains drawing commands.
- The `fill` attribute controls the interior color.
- The `viewBox` defines the SVG coordinate system.
- SVG icons can scale without losing visual quality.

## Resources

- [MDN - SVG Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial)
- [MDN - SVG Path](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/path)
- [MDN - SVG ViewBox](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox)
- [MDN - SVG Fill](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/fill)
