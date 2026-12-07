/**
 * AutoSkip YouTube
 *
 * Main entry point of our browser extension.
 */

// Confirm that our content script is running.
console.log("AutoSkip YouTube: Extension loaded!");

function initializeAutoSkip() {

    console.log("AutoSkip: Waiting for skippable ads...");

    // Check for the Skip Ad button every second.
    const detectionInterval = setInterval(() => {

        // Call the function defined in detector.js.
        const skipButton = findSkipButton();

        // Check whether a visible Skip Ad button was found.
        if (skipButton) {

            console.log("AutoSkip: Skip Ad button detected!");

            // Stop checking after finding the button.
            clearInterval(detectionInterval);
        }

    }, 1000);
}

// Start the extension.
initializeAutoSkip();
