const KEYS = ["hideSidebar", "hideEndCards", "hideChips", "hideNotifBadge"];
const DEFAULTS = { hideSidebar: true, hideEndCards: true, hideChips: false, hideNotifBadge: true };

chrome.storage.sync.get(DEFAULTS, (settings) => {
  for (const key of KEYS) {
    const el = document.getElementById(key);
    if (!el) continue;
    el.checked = settings[key];
    el.addEventListener("change", () => {
      chrome.storage.sync.set({ [key]: el.checked });
    });
  }
});
