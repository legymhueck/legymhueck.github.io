(() => {
  const storageKey = "theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let choice = null;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") {
      choice = saved;
    }
  } catch (error) {
    console.warn("Die Farbeinstellung konnte nicht geladen werden.", error);
  }

  function applyTheme() {
    const theme = choice || (systemTheme.matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.textContent = theme === "dark" ? "Heller Modus" : "Dunkler Modus";
    }
  }

  applyTheme();
  systemTheme.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    if (!button) return;

    button.addEventListener("click", () => {
      choice = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(storageKey, choice);
      } catch (error) {
        console.warn("Die Farbeinstellung konnte nicht gespeichert werden.", error);
      }
    });
    applyTheme();
    button.hidden = false;
  });
})();
