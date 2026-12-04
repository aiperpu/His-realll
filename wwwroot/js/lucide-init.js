(() => {
    function renderIcons() {
        if (!window.lucide || typeof window.lucide.createIcons !== "function") return;
        window.lucide.createIcons();
    }

    function start() {
        renderIcons();

        const observer = new MutationObserver((records) => {
            const hasNewIcon = records.some((record) =>
                Array.from(record.addedNodes).some((node) =>
                    node.nodeType === Node.ELEMENT_NODE &&
                    ((node.matches && node.matches("i[data-lucide]")) ||
                     (node.querySelector && node.querySelector("i[data-lucide]")))
                )
            );

            if (hasNewIcon) renderIcons();
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
