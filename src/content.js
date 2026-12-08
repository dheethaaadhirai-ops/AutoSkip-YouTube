/**
 * AutoSkip YouTube
 *
 * Main Entry Point
 *
 * Coordinates button detection and automatic clicking.
 */

console.log("AutoSkip YouTube: Extension loaded!");

const clickedAttempts = new WeakMap();

/**
 * Attempts to locate and click an available Skip Ad button.
 */
function attemptSkip() {
    const skipButton = findSkipButton();

    if (!skipButton) {
        return;
    }

    const now = Date.now();
    const lastAttempt = clickedAttempts.get(skipButton) || 0;

    // Retry a visible button after a short delay. This avoids a one-time
    // .click() call failing silently when YouTube is still updating the control.
    if (now - lastAttempt < 500) {
        return;
    }

    clickedAttempts.set(skipButton, now);

    console.log("AutoSkip: Skip Ad button detected!");

    // Dispatch both the pointer and click events used by YouTube controls.
    skipButton.dispatchEvent(new MouseEvent("pointerdown", {
        bubbles: true,
        cancelable: true,
        view: window
    }));
    skipButton.dispatchEvent(new MouseEvent("pointerup", {
        bubbles: true,
        cancelable: true,
        view: window
    }));
    skipButton.click();

    console.log("AutoSkip: Skip Ad button clicked!");
}

/**
 * Initialize the extension.
 */
function initializeAutoSkip() {
    console.log("AutoSkip: Monitoring YouTube for skippable ads...");

    attemptSkip();

    const observer = new MutationObserver(() => {
        attemptSkip();
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: [
            "class",
            "style",
            "hidden",
            "disabled",
            "aria-disabled"
        ]
    });

    // YouTube can update button state without causing an observable mutation.
    setInterval(attemptSkip, 500);
}

initializeAutoSkip();
