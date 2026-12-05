# Build a Video Display Using iframe

**Source:** [freeCodeCamp — Build a Video Display Using iframe](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-build-a-video-display-using-iframe)

**Subject:** HTML  
**Activity:** 19 of 23  
**Type:** Workshop

## Project Overview

This project demonstrates how to embed a YouTube video into an HTML webpage using the `<iframe>` element.

The page contains a heading and an embedded YouTube video with specified dimensions and playback permissions.

## Project Structure

```text
19 - Build a Video Display Using iframe/
│
├── README.md
└── index.html
```

## Concepts Practiced

### 1. HTML Document Structure

The project uses the standard HTML5 document structure:

- `<!DOCTYPE html>` declares the document type.
- `<html lang="en">` identifies the document language.
- `<head>` contains metadata and the page title.
- `<body>` contains the visible webpage content.

### 2. The iframe Element

The `<iframe>` element embeds external content within the current webpage.

In this project, it is used to display a YouTube video.

### 3. iframe Attributes

| Attribute         | Purpose                                                     |
| ----------------- | ----------------------------------------------------------- |
| `width`           | Sets the iframe width to 560 pixels.                        |
| `height`          | Sets the iframe height to 315 pixels.                       |
| `src`             | Specifies the YouTube embed URL.                            |
| `title`           | Provides an accessible description of the embedded content. |
| `allow`           | Specifies permitted browser features.                       |
| `referrerpolicy`  | Controls referrer information sent with the request.        |
| `allowfullscreen` | Allows the embedded video to enter fullscreen mode.         |

## Project Features

- Standard HTML5 document structure.
- Main heading identifying the page.
- Embedded YouTube video.
- Explicit iframe dimensions.
- Accessible iframe title.
- Fullscreen support.

## Key Takeaways

- iframe stands for Inline Frame.
- The `src` attribute specifies the resource to embed.
- YouTube provides dedicated embed URLs.
- The `title` attribute improves accessibility.
- The `allowfullscreen` attribute enables fullscreen playback.

## Resources

- [MDN — iframe Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)
- [YouTube — Embed Videos](https://support.google.com/youtube/answer/171780)
- [freeCodeCamp — Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
