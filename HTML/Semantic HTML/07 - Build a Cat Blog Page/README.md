# Build a Cat Blog Page

**Course:** freeCodeCamp – Responsive Web Design v9  
**Section:** Semantic HTML  
**Activity:** 07 – Build a Cat Blog Page  
**Type:** Workshop

## Overview

This workshop focuses on building a simple blog page using semantic HTML elements.

The page introduces Mr. Whiskers, provides information about the cat, displays three blog posts, and includes contact information.

## Learning Objectives

- Build a webpage using semantic HTML.
- Organize content with `<header>`, `<main>`, and `<footer>`.
- Use `<nav>` to create internal navigation.
- Display images with `<figure>` and `<figcaption>`.
- Organize independent blog posts using `<article>`.
- Group related content using `<section>`.
- Represent contact information using `<address>`.
- Create telephone and email links with `tel:` and `mailto:`.

## Page Structure

| Element        | Purpose                                      |
| -------------- | -------------------------------------------- |
| `<header>`     | Introduces the blog and contains navigation. |
| `<figure>`     | Groups the cat image and its caption.        |
| `<figcaption>` | Provides a caption for the image.            |
| `<nav>`        | Contains links to page sections.             |
| `<main>`       | Contains the primary page content.           |
| `<section>`    | Groups About, Posts, and Contact content.    |
| `<article>`    | Represents an individual blog post.          |
| `<footer>`     | Contains contact information.                |
| `<address>`    | Represents contact details.                  |

## Internal Navigation

The navigation links use fragment identifiers to jump to sections on the same page.

```html
<nav>
  <ul>
    <li><a href="#about">About</a></li>
    <li><a href="#posts">Posts</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
```

Each link corresponds to an element with a matching `id`.

## Blog Articles

Each blog post is represented by an `<article>` element because it contains independent content.

The three posts are:

1. Mr. Whiskers' First Day Home
2. Mr. Whiskers' First Bath
3. Mr. Whiskers' First Birthday Party

## Contact Links

The `tel:` scheme creates a telephone link, while `mailto:` creates an email link.

```html
<a href="tel:5555555555">555-555-5555</a>

<a href="mailto:fake@email.com">fake@email.com</a>
```

## Key Takeaways

- Semantic elements give webpage content meaningful structure.
- `<article>` is useful for independent content such as blog posts.
- `<section>` groups related content.
- `<nav>` identifies a navigation area.
- `<figure>` and `<figcaption>` associate images with captions.
- Internal links can navigate to elements through their IDs.
- `<address>` represents contact information.

## Official Resource

[freeCodeCamp – Build a Cat Blog Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-blog-page)
