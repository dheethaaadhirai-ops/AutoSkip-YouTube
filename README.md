# AutoSkip YouTube

A cross-browser extension designed to automatically interact with YouTube's available Skip Ad controls.

## 1. Project Overview

AutoSkip YouTube is an open-source browser extension project developed using JavaScript and WebExtensions technology.

The objective is to detect when YouTube makes its Skip Ad button available and eventually automate the clicking process.

The project also aims to help beginners understand how browser extensions work through practical implementation and code explanations.

## 2. Project Objectives

- Detect YouTube's available Skip Ad button.
- Automate clicking when the button becomes available.
- Develop a shared codebase for multiple WebExtensions-compatible browsers.
- Provide beginner-friendly explanations of the technologies and programming concepts used.

**Important:** The extension only targets advertisements that YouTube allows users to skip. It does not attempt to bypass non-skippable advertisements.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Structure of extension interfaces (planned). |
| CSS | Styling extension interfaces (planned). |
| JavaScript | Core extension functionality. |
| WebExtensions API | Browser extension architecture. |
| JSON | Extension configuration through manifest.json. |
| Git and GitHub | Version control and project collaboration. |

## 4. Project Structure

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

### Understanding the Files

**manifest.json**
- Acts as the configuration file of the browser extension.
- Defines the extension's name, version, permissions and content scripts.
- Specifies which webpages the extension can interact with.

**src/content.js**
- Acts as the main entry point.
- Coordinates the extension's functionality.
- Calls the detection function.

**src/detector.js**
- Contains the function responsible for locating YouTube's Skip Ad button.
- Uses DOM manipulation techniques to identify webpage elements.

**README.md**
- Provides project documentation and beginner-friendly explanations.

## 5. Understanding the Code

This project is also intended as a practical learning resource.

The following concepts are introduced through implementation:

| Concept | Explanation |
|---|---|
| Browser Extensions | Applications that extend browser functionality. |
| Manifest V3 | A browser extension configuration standard. |
| Content Scripts | Scripts that interact with webpages. |
| JavaScript Functions | Reusable blocks of executable code. |
| DOM | Document Object Model, representing webpage elements. |
| CSS Selectors | Patterns used to identify HTML elements. |
| querySelector() | JavaScript method for locating webpage elements. |
| setInterval() | Executes a function repeatedly at specified intervals. |
| clearInterval() | Stops a repeating interval. |

## 6. Current Development Status

| Feature | Status |
|---|---|
| Initial extension manifest | Implemented |
| Content script | Implemented |
| Skip Ad button detection logic | Implemented, pending browser testing |
| Detection and content script integration | Implemented, pending browser testing |
| Automatic button clicking | Planned |
| MutationObserver-based detection | Planned |
| Browser compatibility testing | Pending |
| Extension popup and settings | Planned |

## 7. Installation and Testing

Installation instructions will be added after the initial browser testing phase.

The project is being developed with cross-browser compatibility in mind. Actual compatibility will be verified through testing.

## 8. Future Improvements

- Implement automatic clicking of available Skip Ad buttons.
- Explore MutationObserver for efficient webpage monitoring.
- Improve detection reliability.
- Test compatibility across Firefox, Chrome, Edge and Brave.
- Develop an optional extension popup.
- Add user-configurable settings.

## 9. Learning Philosophy

This project follows a learn-by-building approach.

Each development stage introduces a programming or browser technology concept, with explanations provided through code comments, commit descriptions and project documentation.

Beginners are encouraged to explore the source code, understand each component and experiment with the implementation.

10. Contributions

Contributions, suggestions and improvements are welcome.

If you're learning browser extension development, feel free to explore the code and contribute to the project.

Project: AutoSkip YouTube
Development: Open Source
License: MIT
