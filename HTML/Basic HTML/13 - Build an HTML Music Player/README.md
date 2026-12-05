# Build an HTML Music Player

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-html-music-player)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 13 of 23  
**Type:** Workshop  
**Project:** HTML Music Player

---

## Overview

This project involves building a simple music player webpage using the HTML `<audio>` element.

The page presents three songs by Quincy Larson. Each song has a title, artist information, and an audio player with playback controls.

The project demonstrates how HTML can embed audio files and provide users with native browser playback functionality.

## Project Structure

```text
13 - Build an HTML Music Player/
│
├── README.md
└── index.html
```

## Concepts Practiced

### 1. HTML Document Structure

The project uses a standard HTML5 document structure:

- `<!DOCTYPE html>` declares the document as HTML5.
- `<html lang="en">` specifies the document language.
- `<head>` contains metadata and the page title.
- `<body>` contains the visible webpage content.
- `<main>` identifies the primary content of the page.

### 2. Headings and Paragraphs

The page uses:

- `<h1>` for the main page heading.
- `<h2>` for individual song titles.
- `<p>` for displaying artist information.

This creates a clear content hierarchy.

### 3. The Audio Element

The `<audio>` element embeds an audio file into an HTML document.

```html
<audio src="audio.mp3" controls></audio>
```

The `src` attribute specifies the location of the audio file.

### 4. Audio Playback Controls

The `controls` attribute displays the browser's built-in audio player interface.

It allows users to:

- Play audio.
- Pause playback.
- Resume playback.
- Navigate through the audio timeline.
- Adjust volume when supported by the browser.

### 5. The Loop Attribute

The `loop` attribute makes an audio file restart automatically after reaching the end.

```html
<audio src="audio.mp3" controls loop></audio>
```

In this project, all three songs use the `loop` attribute.

### 6. Semantic HTML Sections

Each song is wrapped in a `<section>` element.

This groups related content together and makes the page structure easier to understand.

## Project Features

- Three embedded audio tracks.
- Song titles and artist information.
- Native browser audio controls.
- Continuous playback using the `loop` attribute.
- Semantic HTML structure.

## Songs Included

| Song                   | Artist        |
| ---------------------- | ------------- |
| Can't Stay Down        | Quincy Larson |
| Cruising for a Musing  | Quincy Larson |
| Scratching the Surface | Quincy Larson |

## Key Takeaways

- Use `<audio>` to embed audio content in webpages.
- Use `src` to specify the location of an audio file.
- Use `controls` to display playback controls.
- Use `loop` to repeat audio continuously.
- Use semantic elements such as `<main>` and `<section>` to organize webpage content.
- Use heading elements to establish a meaningful content hierarchy.

## Resources

- [freeCodeCamp — Build an HTML Music Player](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-html-music-player)
- [MDN — The Audio Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio)
- [MDN — HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)

---

**Status:** Completed after passing all freeCodeCamp tests.
