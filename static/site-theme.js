document.addEventListener('DOMContentLoaded', () => {
    if (document.documentElement.dataset.blogLayout !== 'search') return;
    const input = document.querySelector('.subnav-search-input');
    const button = document.querySelector('button.btn.float-left');
    input?.addEventListener('keyup', event => {
        if (event.key === 'Enter') button?.click();
    });
});
/* Shared article index loader. The home-page hover preview was removed 2026-11-29. */
document.addEventListener('DOMContentLoaded', () => {
    let indexPromise;
    function loadIndex() {
        if (!indexPromise) {
            indexPromise = (async () => {
                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 8000);
                try {
                    const response = await fetch('/postList.json', { signal: controller.signal, credentials: 'omit' });
                    if (!response.ok) throw new Error('Index unavailable');
                    return response.json();
                } finally { clearTimeout(timeout); }
            })().catch(error => { indexPromise = null; throw error; });
        }
        return indexPromise;
    }
    window.blogLoadIndex = loadIndex;
});
