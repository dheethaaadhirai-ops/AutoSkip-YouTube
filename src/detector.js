/**
 * AutoSkip YouTube
 * 
 * Detector Module
 *
 * Responsible for finding YouTube's available Skip Ad button.
 */

function findSkipButton() {

    // Possible selectors used by YouTube's Skip Ad interface.
    const selectors = [
        ".ytp-skip-ad-button",
        ".ytp-ad-skip-button-modern"
    ];

    // Search for each possible button.
    for (const selector of selectors) {

        const buttons = document.querySelectorAll(selector);

        for (const button of buttons) {

            // Check whether the element is visible.
            const isVisible =
                button.getClientRects().length > 0 &&
                window.getComputedStyle(button).visibility !== "hidden" &&
                window.getComputedStyle(button).display !== "none";

            // Check whether the button is enabled.
            const isEnabled =
                !button.disabled &&
                button.getAttribute("aria-disabled") !== "true";

            if (isVisible && isEnabled) {
                return button;
            }
        }
    }

    // No available Skip Ad button was found.
    return null;
}
