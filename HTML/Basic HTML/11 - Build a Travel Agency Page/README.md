# Build a Travel Agency Page

**Source:** [freeCodeCamp](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-travel-agency-page)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 11 of 23  
**Type:** Lab  
**Project:** Travel Agency Page

---

## Overview

This project involves building a simple travel agency webpage that introduces travel opportunities, presents available travel packages, and showcases popular destinations.

The page uses semantic HTML elements to organize its content and provides links to travel-related sections and destination images.

## Project Structure

```text
11 - Build a Travel Agency Page/
│
├── README.md
└── index.html
```

## Concepts Practiced

### 1. HTML Document Structure

The project uses the standard HTML document structure:

- `<!DOCTYPE html>` declares the document as HTML5.
- `<html lang="en">` identifies English as the document language.
- `<head>` contains document metadata and the page title.
- `<body>` contains the visible webpage content.

### 2. SEO Metadata

The page includes two metadata elements:

- `<meta charset="utf-8">` specifies the character encoding.
- `<meta name="description">` provides a short description of the webpage for search engines.

### 3. Headings and Paragraphs

The page uses a single `<h1>` as its primary heading, followed by `<h2>` elements for the Packages and Top Itineraries sections.

Paragraphs provide introductory information about the travel agency and its services.

### 4. Unordered Lists and Links

The `<ul>` element groups the available travel packages:

- Group Travels
- Private Tours

Each `<li>` contains an `<a>` element that links to an external destination.

### 5. Figures and Captions

Each destination is presented using a `<figure>` element containing:

- An `<a>` element wrapping an image.
- An `<img>` element with `src` and descriptive `alt` attributes.
- A `<figcaption>` element describing the destination.

The three destinations featured are Rome, the Alps, and a seaside location.

### 6. Anchor Attributes

All five links use:

- `href` to specify the destination URL.
- `target="_blank"` to open the destination in a new browsing context.

## Project Features

- Travel agency introduction.
- Travel package list.
- Three featured travel destinations.
- Descriptive image alternative text.
- Semantic HTML structure.
- SEO description metadata.
- External links.

## Key Takeaways

- Use heading elements to establish a clear content hierarchy.
- Use unordered lists for collections of related items.
- Use `<figure>` and `<figcaption>` to associate media with descriptions.
- Provide meaningful `alt` text for images.
- Use semantic HTML elements to make document structure clearer.
- Include useful metadata in the document head.

## Resources

- [freeCodeCamp — Build a Travel Agency Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-travel-agency-page)
- [MDN — HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN — The Anchor Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
- [MDN — The Figure Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/figure)

---

**Status:** Completed after passing all freeCodeCamp tests.
