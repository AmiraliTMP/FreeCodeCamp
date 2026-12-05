# Build a Bookstore Page

**Source:** [freeCodeCamp — Build a Bookstore Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-bookstore-page)

**Subject:** HTML  
**Curriculum:** Basic HTML  
**Activity:** 09  
**Type:** Workshop  
**Status:** Completed

## Overview

This project involves building a simple bookstore webpage that displays a collection of books and provides buttons for purchasing books, viewing a shopping cart, and proceeding to checkout.

The main purpose is to practice grouping HTML elements using containers, organizing content with headings and paragraphs, and identifying elements using IDs and classes.

## Concepts Learned

### 1. Container Elements

The `<div>` element is used to group related HTML elements into containers.

This project uses:

- `card-container` to group the book cards.
- `card` to group the information and purchase button for each book.
- `btn-container` to group the shopping cart and checkout buttons.

### 2. IDs and Classes

The `class` attribute groups elements that share common characteristics.

Examples:
- `card-container`
- `card`
- `btn`
- `btn-container`

The `id` attribute identifies a specific element.

Examples:
- `sally-adventure-book`
- `dave-cooking-book`
- `view-cart-btn`
- `checkout-btn`

Unlike classes, IDs should be unique within an HTML document.

### 3. Headings and Paragraphs

- `<h1>` represents the main page heading.
- `<h2>` represents individual book titles.
- `<p>` displays descriptions and supporting information.

### 4. Buttons

The `<button>` element creates an interactive control that users can activate.

Examples in this project:

- Buy Now
- View Cart
- Checkout

The buttons are currently presentational controls. They do not perform purchasing or checkout operations because JavaScript functionality has not been implemented.

## Project Features

- Bookstore heading and introduction.
- Two individual book cards.
- Book titles and descriptions.
- Individual purchase buttons.
- Shopping cart button.
- Checkout button.

## Project Structure

```text
09 - Build a Bookstore Page/
├── README.md
└── index.html
```

## Key Takeaways

- How to group related content using `<div>`.
- How to organize webpage content into reusable containers.
- How to use classes to identify groups of elements.
- How to use unique IDs to identify individual elements.
- How to create buttons using HTML.
- How to structure a simple bookstore webpage.

## Resources

- [freeCodeCamp — Build a Bookstore Page](https://www.freecodecamp.org/learn/responsive-web-design-v9/#workshop-bookstore-page)
- [MDN — div Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)
- [MDN — id Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id)
- [MDN — class Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/class)
- [MDN — Button Element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)
