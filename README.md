# AutoSkip YouTube

A cross-browser browser extension that automatically interacts
with YouTube's available Skip Ad controls.

## Project Overview

AutoSkip YouTube is an open-source project developed using
JavaScript and the WebExtensions architecture.

Its objective is to detect and automatically click YouTube's
Skip Ad button when it becomes available.

This project also serves as a beginner-friendly learning
resource for browser extension development.

## Objectives

- Detect available Skip Ad buttons.
- Automatically click eligible buttons.
- Monitor dynamic webpage changes.
- Develop a shared codebase for compatible browsers.
- Explain the programming concepts used.

## Technologies

| Technology | Purpose |
|---|---|
| JavaScript | Core functionality |
| JSON | Extension configuration |
| HTML/CSS | Future extension interface |
| WebExtensions | Browser extension architecture |
| MutationObserver | Monitor webpage changes |
| Git/GitHub | Version control |

## Project Structure

```text
AutoSkip-YouTube/
│
├── manifest.json
│
├── src/
│   ├── content.js
│   └── detector.js
│
├── README.md
└── LICENSE
```

## Understanding the Code

This project follows a learn-by-building approach. Each file introduces different concepts in browser extension development.

### 1. `manifest.json`: The Extension Configuration

Defines how the browser recognises and loads our extension.

Concepts covered:
- JSON syntax and key-value pairs
- Manifest V3
- Content script registration
- Host permissions
- JavaScript execution order

### 2. `content.js`: The Main Controller

Acts as the entry point and coordinates the extension's functionality.

Concepts covered:
- JavaScript functions
- Function invocation
- Conditional statements
- MutationObserver
- Event-driven programming
- WeakSet
- DOM interaction

### 3. `detector.js`: The Detection Module

Contains the logic responsible for locating YouTube's available Skip Ad button.

Concepts covered:
- Document Object Model (DOM)
- HTML elements
- CSS selectors
- `querySelectorAll()`
- `for...of` loops
- `getComputedStyle()`
- Boolean conditions
- Return values and `null`

### 4. How the Components Work Together

1. The browser reads `manifest.json`.
2. It loads `detector.js` and `content.js`.
3. `content.js` initializes the extension.
4. `MutationObserver` monitors changes to the webpage.
5. When the webpage changes, `content.js` calls `findSkipButton()`.
6. `detector.js` searches for an available Skip Ad button.
7. If an eligible button is found, `content.js` attempts to click it.

### 5. Learning Resources

Beginners can explore the source code alongside its comments and commit descriptions.

Recommended concepts to understand before modifying the project:
- Basic JavaScript syntax
- Functions and variables
- HTML and CSS fundamentals
- DOM manipulation
- Browser extension architecture
- JavaScript event-driven programming

The aim is to understand not only what the code does, but also why each component is necessary.
