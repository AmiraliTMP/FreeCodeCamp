# Working with Images and SVGs

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 16 of 23  
**Type:** Theory

## Overview

This lesson introduces image optimization, image licensing, raster graphics, vector graphics, and Scalable Vector Graphics (SVG).

It explains how to prepare images for websites, choose appropriate image formats, respect copyright restrictions, and use SVGs to create scalable graphics directly in HTML.

---

## 1. Optimizing Media Assets

When preparing images for a website, three important factors should be considered:

1. Image dimensions and size
2. Image format
3. Image compression

### 1.1 Image Dimensions

Image dimensions determine the width and height of an image, usually measured in pixels.

For example:

- Width: 640 pixels
- Height: 480 pixels
- Resolution: 640 × 480

Images should ideally be prepared at the same dimensions as their rendered size on the webpage.

Serving unnecessarily large images increases download size and wastes bandwidth.

For example, if an image is displayed at 640 × 480 pixels, serving a 1920 × 1080 version may require users to download considerably more data than necessary.

### 1.2 Image Formats

Common image formats include:

| Format     | Description                                                         |
| ---------- | ------------------------------------------------------------------- |
| PNG        | Raster format supporting lossless compression and transparency      |
| JPG / JPEG | Raster format commonly used for photographs; uses lossy compression |
| WebP       | Modern format supporting lossy and lossless compression             |
| AVIF       | Modern image format offering efficient compression                  |
| SVG        | Vector format that scales without losing quality                    |
| GIF        | Raster format supporting simple animations                          |

WebP and AVIF are often good choices for modern websites because they can provide smaller file sizes while maintaining good visual quality.

### 1.3 Image Compression

Image compression reduces file size and can improve website loading performance.

There are two main types:

**Lossless compression**

- Reduces file size without permanently losing image information.
- The original data can be reconstructed.
- Commonly used with PNG.

**Lossy compression**

- Reduces file size by permanently discarding some image information.
- Repeated saving or recompression can further reduce image quality.
- Commonly associated with JPG.

Tools such as `pngcrush` can optimize PNG images without losing image data.

### Key Takeaways

- Match image dimensions to their rendered dimensions.
- Prefer modern formats such as WebP and AVIF when appropriate.
- Use lossless compression when preserving original image data is important.
- Avoid repeatedly recompressing lossy images.

---

## 2. Image Licenses and Copyright

Images are intellectual property and are generally protected by copyright.

Before using an image on a website, you must understand its license and the permissions it provides.

### 2.1 All Rights Reserved

This is the default copyright status for most images.

The creator or copyright holder retains the rights to the image.

You generally need permission or an appropriate license before using the image.

Possible legal exceptions, such as fair use, depend on the circumstances and applicable law.

### 2.2 Permissive Licenses

Permissive licenses allow people to use copyrighted works under specified conditions.

Examples include certain Creative Commons licenses and BSD-licensed works.

However, the conditions vary between licenses.

Depending on the license, you may need to:

- Give credit to the original creator.
- Include the license notice.
- Share derivative works under particular conditions.
- Follow restrictions on modifications or redistribution.

Always read the specific license before using an image.

### 2.3 Public Domain

Public domain works are not protected by enforceable copyright restrictions in the relevant jurisdiction, or their copyright has expired or been waived.

They can generally be used without requesting copyright permission.

### 2.4 Creative Commons Zero (CC0)

CC0 is a legal tool that allows creators to waive their copyright and related rights as fully as possible, dedicating their work to the public domain.

### 2.5 Finding Images You Can Use

Some platforms provide images under licenses that permit reuse.

Examples:

- [Unsplash](https://unsplash.com/)
- [Pixabay](https://pixabay.com/)

You should still check the applicable license and any additional restrictions before using an image.

### Key Takeaways

- Images are generally protected by copyright by default.
- All Rights Reserved means permission is normally required.
- Permissive licenses allow reuse under specific conditions.
- Public domain works can generally be reused without copyright permission.
- CC0 is a public-domain dedication tool.
- Never assume an image is free to use simply because it appears in a search result.

---

## 3. Raster and Vector Images

Digital images can be divided into two major categories: raster images and vector images.

### 3.1 Raster Images

Raster images are made up of pixels.

Each pixel stores color information, and the complete collection of pixels creates the image.

Common raster formats include:

- PNG
- JPG / JPEG
- WebP
- AVIF
- GIF

**Main disadvantage:** Raster images can become blurry or pixelated when enlarged beyond their original resolution.

### 3.2 Vector Images

Vector images store graphical information using mathematical descriptions, such as paths, points, lines, and curves.

Instead of storing the color of every pixel, vector graphics describe how shapes should be drawn.

**Main advantage:** Vector graphics can be scaled to different sizes without losing their visual quality.

SVG is one of the most widely used vector image formats on the web.

---

## 4. Understanding SVG

SVG stands for **Scalable Vector Graphics**.

SVG is an XML-based vector image format that can be embedded directly into HTML.

Unlike raster images, SVG graphics can be resized without becoming pixelated.

### 4.1 The SVG Element

The `<svg>` element is the container for an SVG graphic.

It defines the drawing area and coordinate system.

Example:

```html
<svg
  width="100"
  height="100"
  viewBox="0 0 100 100"
  xmlns="http://www.w3.org/2000/svg"
>
  <!-- SVG shapes go here -->
</svg>
```

Important attributes:

- `width`: Sets the displayed width.
- `height`: Sets the displayed height.
- `viewBox`: Defines the coordinate system of the SVG.
- `xmlns`: Declares the SVG XML namespace.

### 4.2 Common SVG Elements

| Element    | Purpose                                       |
| ---------- | --------------------------------------------- |
| `<svg>`    | Defines the SVG drawing container             |
| `<circle>` | Draws a circle                                |
| `<rect>`   | Draws a rectangle                             |
| `<line>`   | Draws a straight line                         |
| `<path>`   | Creates complex shapes using paths and curves |

### 4.3 The Circle Element

The `<circle>` element draws a circle.

Example:

```html
<circle cx="50" cy="50" r="45" stroke="black" stroke-width="4" fill="yellow" />
```

Attributes:

- `cx`: Horizontal position of the center.
- `cy`: Vertical position of the center.
- `r`: Radius.
- `stroke`: Outline color.
- `stroke-width`: Outline thickness.
- `fill`: Interior color.

### 4.4 The Path Element

The `<path>` element defines shapes using a series of drawing commands.

For example:

```html
<path
  d="M35 65 Q50 80 65 65"
  stroke="black"
  stroke-width="4"
  fill="transparent"
/>
```

Some common path commands:

| Command | Meaning                       |
| ------- | ----------------------------- |
| M       | Move to a coordinate          |
| L       | Draw a line                   |
| H       | Draw a horizontal line        |
| V       | Draw a vertical line          |
| C       | Draw a cubic Bézier curve     |
| Q       | Draw a quadratic Bézier curve |
| Z       | Close the path                |

### 4.5 Changing SVG Colors

The `fill` attribute controls the interior color of SVG shapes.

For example:

```html
<circle cx="50" cy="50" r="40" fill="red" />
```

You can also use CSS to style SVG elements.

This makes SVG useful for customizable icons, illustrations, and logos.

---

## 5. When Should You Use SVG?

SVG is especially useful for graphics that need to remain sharp at different sizes.

Common use cases include:

- Website logos
- Interface icons
- Social media icons
- Custom bullet points
- Simple illustrations
- Diagrams and charts

### Advantages of SVG

- Scales without losing visual quality.
- Usually works well for simple graphics and icons.
- Can be embedded directly into HTML.
- Can be styled using CSS.
- Individual shapes can be manipulated programmatically.
- Can be animated using CSS or JavaScript.

### Raster vs. Vector Comparison

| Feature              | Raster                            | Vector                          |
| -------------------- | --------------------------------- | ------------------------------- |
| Image representation | Pixels                            | Paths and mathematical shapes   |
| Scaling              | Can lose quality                  | Maintains quality               |
| Best suited for      | Photographs and detailed textures | Logos, icons, and illustrations |
| Examples             | PNG, JPG, WebP                    | SVG                             |

---

## 6. Quiz Questions and Answers

### Image Optimization

**1. How should you scale, or size, your images?**

Answer: Your images should be the same scale as the rendered size on the page.

**2. Which of the following is NOT a valid image file type?**

Answer: TS.

**3. Which file format uses lossy compression, meaning re-saving or re-compressing it degrades image quality?**

Answer: JPG.

### Image Licenses

**4. What is the default license for images?**

Answer: All rights reserved.

**5. Which license releases works to the public domain?**

Answer: Creative Commons 0 (CC0).

**6. How can you find images that you are allowed to use?**

Answer: Use websites like Pixabay or Unsplash, while checking their applicable licenses.

### SVG and Image Types

**7. What is a raster image?**

Answer: An image which stores color data for each pixel.

**8. What is a vector image?**

Answer: An image which stores paths, lines, points, and curves.

**9. How does an SVG store data?**

Answer: As XML.

---

## 7. Key Takeaways

After completing this lesson, you should understand:

- How image dimensions affect website performance.
- The differences between PNG, JPG, WebP, and AVIF.
- The distinction between lossy and lossless compression.
- Why copyright and image licensing matter.
- The differences between raster and vector graphics.
- What SVG stands for and how it works.
- How to create SVG graphics using HTML.
- How SVG elements such as `circle` and `path` work.
- Why SVG is particularly useful for logos and icons.

## 8. Resources

- [MDN - Image File Type and Format Guide](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types)
- [MDN - SVG Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial)
- [MDN - SVG Element](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg)
- [Creative Commons](https://creativecommons.org/)
- [Creative Commons CC0](https://creativecommons.org/public-domain/cc0/)
- [Unsplash](https://unsplash.com/)
- [Pixabay](https://pixabay.com/)
