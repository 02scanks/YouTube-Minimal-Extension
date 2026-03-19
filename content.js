const DEFAULTS = {
  hideSidebar: true,
  hideEndCards: true,
  hideChips: false,
  hideNotifBadge: true,
};

// Apply classes to <body> based on settings
function applySettings(settings) {
  const s = { ...DEFAULTS, ...settings };
  document.body.classList.toggle("yt-minimal", true); // always on
  document.body.classList.toggle("yt-hide-chips", s.hideChips);
}

// Nuke Shorts from the DOM directly (CSS isn't always enough for dynamic inserts)
function purgeShorts() {
  const SHORTS_SELECTORS = [
    "ytd-rich-shelf-renderer[is-shorts]",
    "ytd-reel-shelf-renderer",
    "ytd-reel-item-renderer",
    "ytd-rich-grid-slim-media",
    "ytd-shorts",
    // Shorts nav entries
    "ytd-guide-entry-renderer a[title='Shorts']",
    "ytd-mini-guide-entry-renderer a[title='Shorts']",
  ];

  for (const sel of SHORTS_SELECTORS) {
    // For nav links we hide the parent entry renderer
    if (sel.includes("a[title=")) {
      document.querySelectorAll(sel).forEach(el => {
        const parent = el.closest("ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer");
        if (parent) parent.style.display = "none";
      });
    } else {
      document.querySelectorAll(sel).forEach(el => (el.style.display = "none"));
    }
  }
}

// Redirect /shorts/* URLs to the normal watch page
function redirectShorts() {
  const match = location.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]+)/);
  if (match) {
    location.replace(`https://www.youtube.com/watch?v=${match[1]}`);
  }
}

// Run on navigation (YouTube is a SPA)
function onNavigate() {
  redirectShorts();
  purgeShorts();
}

// Watch for DOM mutations to catch dynamically loaded Shorts shelves
const observer = new MutationObserver(() => purgeShorts());

// Init
chrome.storage.sync.get(DEFAULTS, (settings) => {
  applySettings(settings);
  redirectShorts();
  purgeShorts();

  observer.observe(document.documentElement, { childList: true, subtree: true });

  // YouTube fires "yt-navigate-finish" on SPA navigation
  document.addEventListener("yt-navigate-finish", onNavigate);
});

// Re-apply when settings change from popup
chrome.storage.onChanged.addListener((changes) => {
  const updated = {};
  for (const [key, { newValue }] of Object.entries(changes)) updated[key] = newValue;
  chrome.storage.sync.get(DEFAULTS, (all) => applySettings({ ...all, ...updated }));
});
