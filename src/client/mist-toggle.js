/**
 * Mist control: one button lifts the atmospheric ground layers from the
 * reading frame. The choice persists in localStorage so a reader who prefers
 * a flat page keeps it. Client modules run their top-level code at load.
 */

if (typeof document !== 'undefined') {
  const KEY = 'mist-cleared';
  const root = document.documentElement;

  const readCleared = () => {
    try {
      return localStorage.getItem(KEY) === '1';
    } catch {
      return false;
    }
  };

  const sync = () => {
    const cleared = root.classList.contains('mist-cleared');
    document.querySelectorAll('.mist-toggle').forEach((btn) => {
      const pressed = String(!cleared);
      if (btn.getAttribute('aria-pressed') !== pressed) btn.setAttribute('aria-pressed', pressed);
      const title = cleared ? 'Restore the mist' : 'Lift the mist';
      if (btn.getAttribute('title') !== title) btn.setAttribute('title', title);
      if (btn.getAttribute('aria-label') !== title) btn.setAttribute('aria-label', title);
      const label = btn.querySelector('.mist-toggle-label');
      const text = cleared ? 'Mist off' : 'Mist on';
      if (label && label.textContent !== text) label.textContent = text;
    });
  };

  const apply = (cleared) => {
    root.classList.toggle('mist-cleared', cleared);
    sync();
  };

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('.mist-toggle');
    if (!btn) return;
    const next = !root.classList.contains('mist-cleared');
    try {
      localStorage.setItem(KEY, next ? '1' : '0');
    } catch {
      // Private browsing: the state still holds for this page.
    }
    apply(next);
  });

  apply(readCleared());

  if (document.body) {
    // Client-side navigation can re-render the navbar; keep new buttons in sync.
    new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
  }
}
