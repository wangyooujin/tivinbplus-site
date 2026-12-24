document.addEventListener("DOMContentLoaded", () => {
  // Generic scoped tab groups: platform tabs + screenshot showcase tabs
  const bindTabs = (btnAttr, panelAttr) => {
    const buttons = Array.from(document.querySelectorAll(`[${btnAttr}]`));
    const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));
    if (!buttons.length || !panels.length) return;

    const activate = (btn, moveFocus = false) => {
      const target = btn.getAttribute(btnAttr);
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
        b.setAttribute("tabindex", isActive ? "0" : "-1");
      });
      panels.forEach((panel) => {
        panel.classList.toggle(
          "active",
          panel.getAttribute(panelAttr) === target
        );
      });
      if (moveFocus) btn.focus();
    };

    buttons.forEach((btn, idx) => {
      btn.setAttribute("tabindex", btn.classList.contains("active") ? "0" : "-1");
      btn.addEventListener("click", () => activate(btn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activate(buttons[(idx + 1) % buttons.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activate(buttons[(idx - 1 + buttons.length) % buttons.length], true);
        }
      });
    });
  };

  bindTabs("data-tab-target", "data-tab-panel");
  bindTabs("data-shot-target", "data-shot-panel");
});
