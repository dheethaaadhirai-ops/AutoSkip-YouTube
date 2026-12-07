function findSkipButton() {
    // Search the webpage for YouTube's Skip Ad button.
    const button = document.querySelector(".ytp-skip-ad-button");

    // Return the button if it exists and is visible.
    if (button && button.offsetParent !== null) {
        return button;
    }

    // Return null if no visible button is found.
    return null;
}
