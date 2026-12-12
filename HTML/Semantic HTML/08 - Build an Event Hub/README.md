# Build an Event Hub

**Course:** freeCodeCamp – Responsive Web Design v9  
**Section:** Semantic HTML  
**Activity:** 08 – Build an Event Hub  
**Type:** Lab

## Overview

This lab focuses on building an event hub webpage using semantic HTML.

The page displays upcoming and past technology-related events, with navigation links that allow visitors to move between the two sections.

## Learning Objectives

- Structure a webpage using semantic HTML.
- Use `<header>`, `<nav>`, and `<main>` to organize page content.
- Create internal navigation using anchor links and element IDs.
- Group related content using `<section>`.
- Represent individual events using `<article>`.
- Organize content with heading elements.
- Display images with descriptive alternative text.
- Represent event dates using the `<time>` element.

## Page Structure

| Element     | Purpose                                  |
| ----------- | ---------------------------------------- |
| `<header>`  | Contains the page title and navigation.  |
| `<nav>`     | Provides links to the event sections.    |
| `<main>`    | Contains the main event content.         |
| `<section>` | Separates upcoming and past events.      |
| `<article>` | Represents an individual event.          |
| `<h1>`      | Defines the main page heading.           |
| `<h2>`      | Defines section headings.                |
| `<h3>`      | Defines individual event titles.         |
| `<p>`       | Contains event descriptions.             |
| `<time>`    | Represents machine-readable event dates. |
| `<img>`     | Displays images for past events.         |

## Internal Navigation

The navigation uses fragment identifiers to link to sections within the same document.

```html
<nav>
  <ul>
    <li><a href="#upcoming-events">Upcoming Events</a></li>
    <li><a href="#past-events">Past Events</a></li>
  </ul>
</nav>
```

Each link points to a section with a matching ID.

## Event Organization

Each event is represented by an `<article>` element containing:

- An `<h3>` element for its title.
- A `<p>` element for its description.
- An optional date.
- An image for past events.

## Using the Time Element

The `<time>` element represents a date in a machine-readable format.

```html
<time datetime="2027-01-20">January 20, 2027</time>
```

The `datetime` attribute provides the machine-readable date, while the text inside the element provides the human-readable version.

## Key Takeaways

- Use semantic elements to give webpage content meaningful structure.
- Use IDs to identify specific sections.
- Use anchor links for internal navigation.
- Use `<article>` for independent content such as events.
- Use descriptive `alt` attributes for images.
- Use `<time>` to represent dates in HTML.

## Official Resource

[freeCodeCamp – Build an Event Hub](https://www.freecodecamp.org/learn/responsive-web-design-v9/#lab-event-hub)
