document.addEventListener("DOMContentLoaded", () => {
  // Generic scoped tab groups: platform tabs + screenshot showcase tabs
  const bindTabs = (btnAttr, panelAttr) => {
    const buttons = document.querySelectorAll(`[${btnAttr}]`);
    const panels = document.querySelectorAll(`[${panelAttr}]`);
    if (!buttons.length || !panels.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute(btnAttr);
        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        panels.forEach((panel) => {
          panel.classList.toggle(
            "active",
            panel.getAttribute(panelAttr) === target
          );
        });
      });
    });
  };

  bindTabs("data-tab-target", "data-tab-panel");
  bindTabs("data-shot-target", "data-shot-panel");
});
