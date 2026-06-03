let currentCSS = null;

export function loadCSS(href) {

    if (currentCSS) {
        currentCSS.remove();
    }

    currentCSS = document.createElement("link");
    currentCSS.rel = "stylesheet";
    currentCSS.href = href;

    document.head.appendChild(currentCSS);
}