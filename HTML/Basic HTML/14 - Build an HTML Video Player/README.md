# Build an HTML Video Player

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-html-video-player)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 14 of 23  
**Type:** Workshop  
**Project:** HTML Video Player

---

## Overview

This project involves building a video player using the HTML `<video>` element.

The webpage displays a video with built-in playback controls, looping, muted audio, and a preview image. It also provides multiple video formats to improve browser compatibility.

## Project Structure

```text
14 - Build an HTML Video Player/
│
├── README.md
└── index.html
```

## Concepts Practiced

### 1. HTML Document Structure

The project uses the standard HTML5 document structure:

- `<!DOCTYPE html>` declares the document as HTML5.
- `<html lang="en">` specifies the document language.
- `<head>` contains metadata and the page title.
- `<body>` contains the visible webpage content.
- `<main>` identifies the primary content.
- `<section>` groups related content.

### 2. The Video Element

The `<video>` element embeds video content into an HTML document.

```html
<video src="video.mp4" controls></video>
```

The `src` attribute can specify a video file directly. Alternatively, nested `<source>` elements can provide multiple formats.

### 3. Video Playback Attributes

The project uses several attributes to configure video playback.

| Attribute  | Purpose                                   |
| ---------- | ----------------------------------------- |
| `width`    | Sets the displayed video width            |
| `controls` | Displays browser playback controls        |
| `loop`     | Restarts the video when playback finishes |
| `muted`    | Starts the video without sound            |
| `poster`   | Displays a preview image before playback  |

Example:

```html
<video width="640" controls loop muted poster="preview.jpg">
  <source src="video.mp4" type="video/mp4" />
</video>
```

### 4. The Poster Attribute

The `poster` attribute specifies an image displayed before the video starts playing or while video data is unavailable.

```html
<video controls poster="video-preview.jpg">
  <source src="video.mp4" type="video/mp4" />
</video>
```

Unlike the `src` attribute, which points to the video file, `poster` points to an image.

### 5. The Source Element

The `<source>` element allows an audio or video element to reference multiple media files.

```html
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <source src="video.webm" type="video/webm" />
  <source src="video.ogg" type="video/ogg" />

  Your browser does not support the video element.
</video>
```

The browser checks the available sources and selects a format it can play.

The `type` attribute identifies the media format and helps the browser determine compatibility.

### 6. Video Formats and MIME Types

The project demonstrates four video formats:

| Format | MIME Type         |
| ------ | ----------------- |
| MP4    | `video/mp4`       |
| WebM   | `video/webm`      |
| OGG    | `video/ogg`       |
| MOV    | `video/quicktime` |

Providing multiple formats can improve compatibility across browsers and devices.

## Project Features

- Embedded HTML video player.
- Video width set to 640 pixels.
- Native playback controls.
- Continuous playback using `loop`.
- Muted playback using `muted`.
- Preview image using `poster`.
- Multiple video sources and formats.
- Fallback text for unsupported browsers.

## Key Takeaways

- Use `<video>` to embed video content in webpages.
- Use `controls` to display playback controls.
- Use `loop` to repeat video playback.
- Use `muted` to start video without sound.
- Use `poster` to display a preview image.
- Use `<source>` to provide alternative video formats.
- Use `type` to identify media formats.
- Use fallback text to provide information when the browser cannot display the video.

## Resources

- [freeCodeCamp — Build an HTML Video Player](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-html-video-player)
- [MDN — The Video Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
- [MDN — The Source Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source)

---

**Status:** Completed after passing all freeCodeCamp tests.
