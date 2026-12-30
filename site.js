document.addEventListener("DOMContentLoaded", () => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Generic scoped tab groups: platform tabs + screenshot showcase tabs + caption flow tabs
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
  bindTabs("data-cap-target", "data-cap-panel");

  // Top scroll progress hairline
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.appendChild(progressBar);

  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  if (prefersReduced) return;

  // Scroll reveal with gentle stagger
  const revealSelectors = [
    ".section-header",
    ".showcase-wrap",
    ".caption-pillars .caption-stat",
    ".caption-flow",
    ".grid-3 .card",
    ".tab-panel.active",
    ".download-grid .download-card",
    ".install-guide .card",
    ".spec-grid .spec-row",
    ".faq-item",
    ".disclaimer",
  ];
  const revealTargets = Array.from(document.querySelectorAll(revealSelectors.join(",")));
  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el) => {
      el.classList.add("reveal");
      const parent = el.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter((c) =>
          revealTargets.includes(c)
        );
        const idx = siblings.indexOf(el);
        if (idx > 0) {
          el.style.setProperty("--reveal-delay", `${Math.min(idx, 5) * 65}ms`);
        }
      }
      observer.observe(el);
    });
  }

  // Subtle 3D tilt + specular sheen on hero banner (desktop pointer only)
  const heroWrap = document.querySelector(".hero-banner-wrap");
  if (heroWrap && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    heroWrap.addEventListener("mousemove", (e) => {
      const rect = heroWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * 5;
      const rotX = (0.5 - y) * 3.5;
      heroWrap.classList.add("is-tilting");
      heroWrap.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      heroWrap.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      heroWrap.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });

    heroWrap.addEventListener("mouseleave", () => {
      heroWrap.classList.remove("is-tilting");
      heroWrap.style.transform = "";
    });
  }

  // Cursor-tracking spotlight on cards
  const cards = document.querySelectorAll(".card, .download-card, .caption-stat");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--cx", `${x.toFixed(1)}%`);
      card.style.setProperty("--cy", `${y.toFixed(1)}%`);
    });
  });
});

// Subtle Xiaohongshu QR modal (shared across Chinese pages)
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("xhs-modal");
  if (!modal) return;

  const openButtons = document.querySelectorAll("[data-xhs-open]");
  const closeButton = modal.querySelector("[data-xhs-close]");
  const copyButton = modal.querySelector("[data-copy-xhs]");

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    });
  });

  const closeModal = () => {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  };

  if (closeButton) closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  if (copyButton) {
    const defaultLabel = copyButton.textContent;
    let timer = null;
    copyButton.addEventListener("click", async () => {
      const value = copyButton.getAttribute("data-copy-xhs") || "";
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement("input");
        input.value = value;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      copyButton.textContent = "已复制";
      copyButton.classList.add("copied");
      clearTimeout(timer);
      timer = setTimeout(() => {
        copyButton.textContent = defaultLabel;
        copyButton.classList.remove("copied");
      }, 1800);
    });
  }
});
