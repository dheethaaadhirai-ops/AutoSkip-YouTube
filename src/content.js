/**
 * AutoSkip YouTube
 *
 * Main Entry Point
 *
 * Coordinates button detection and automatic clicking.
 */

console.log("AutoSkip YouTube: Extension loaded!");

// Store buttons that have already been clicked.
const clickedButtons = new WeakSet();

/**
 * Attempts to locate and click an available Skip Ad button.
 */
function attemptSkip() {

    // Call the detector module.
    const skipButton = findSkipButton();

    // Stop if no button is available.
    if (!skipButton) {
        return;
    }

    // Prevent repeated clicks on the same button element.
    if (clickedButtons.has(skipButton)) {
        return;
    }

    // Remember that this button has been handled.
    clickedButtons.add(skipButton);

    console.log("AutoSkip: Skip Ad button detected!");

    // Click the button provided by YouTube.
    skipButton.click();

    console.log("AutoSkip: Skip Ad button clicked!");
}

/**
 * Initialize the extension.
 */
function initializeAutoSkip() {

    console.log("AutoSkip: Monitoring YouTube for skippable ads...");

    // Check immediately when the extension initializes.
    attemptSkip();

    // Monitor changes to YouTube's webpage.
    const observer = new MutationObserver(() => {

        // Attempt detection whenever the page changes.
        attemptSkip();

    });

    // Start observing the webpage.
    observer.observe(document.documentElement, {

        // Monitor newly added or removed elements.
        childList: true,

        // Monitor changes inside existing elements.
        subtree: true,

        // Monitor relevant attribute changes.
        attributes: true,

        attributeFilter: [
            "class",
            "style",
            "hidden",
            "disabled",
            "aria-disabled"
        ]
    });
}

// Start AutoSkip YouTube.
initializeAutoSkip();
