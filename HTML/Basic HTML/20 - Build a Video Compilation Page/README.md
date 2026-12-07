# Build a Video Compilation Page

**Source:** [freeCodeCamp — Build a Video Compilation Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-video-compilation-page)

**Subject:** HTML  
**Activity:** 20 of 23  
**Type:** Lab

## Project Overview

This project demonstrates how to create a video compilation webpage using HTML.

The page presents a curated collection of educational videos about three essential web development technologies:

- HTML — Structuring webpages.
- CSS — Styling and designing webpages.
- JavaScript — Adding interactivity and functionality.

Each topic is organized into its own section containing a heading, description, and embedded YouTube video.

## Project Structure

```text
20 - Build a Video Compilation Page/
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
- `<main>` identifies the primary content of the page.

### 2. Headings and Paragraphs

The page uses a heading hierarchy:

- `<h1>` introduces the overall topic.
- `<h2>` identifies each video section.
- `<p>` provides introductory and descriptive text.

### 3. The Section Element

The `<section>` element groups related content into meaningful thematic sections.

Each section contains three direct children in the required order:

1. An `<h2>` element for the section title.
2. A `<p>` element describing the video.
3. An `<iframe>` element embedding the video.

### 4. The iframe Element

The `<iframe>` element embeds external content within the webpage.

This project uses YouTube embed URLs to display educational videos.

Important attributes:

| Attribute | Purpose                                           |
| --------- | ------------------------------------------------- |
| `src`     | Specifies the URL of the embedded video.          |
| `title`   | Describes the embedded content for accessibility. |
| `width`   | Sets the iframe width to 560 pixels.              |
| `height`  | Sets the iframe height to 315 pixels.             |

## Video Collection

| Topic      | Technology    | Embedded Content       |
| ---------- | ------------- | ---------------------- |
| HTML       | Structure     | HTML Full Course       |
| CSS        | Styling       | CSS Full Course        |
| JavaScript | Interactivity | JavaScript Full Course |

## Project Features

- One main content container.
- A descriptive page heading.
- An introductory paragraph.
- Three organized video sections.
- Embedded YouTube videos.
- Descriptive iframe titles.
- Explicit video dimensions.

## Key Takeaways

- The `<main>` element represents the primary content of a webpage.
- The `<section>` element groups related content.
- Heading elements establish content hierarchy.
- Paragraphs provide descriptions and context.
- The `<iframe>` element embeds external resources.
- The `src`, `title`, `width`, and `height` attributes configure embedded videos.

## Resources

- [MDN — HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN — iframe Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)
- [freeCodeCamp — Responsive Web Design](https://www.freecodecamp.org/learn/responsive-web-design-v9/)
