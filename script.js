const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function closeMenu({ restoreFocus = false } = {}) {
  if (!navLinks || !menuButton) return;
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  if (restoreFocus) menuButton.focus();
}

function getFocusableMenuItems() {
  return [...navLinks.querySelectorAll("a")];
}

menuButton?.addEventListener("click", () => {
  const opening = !navLinks.classList.contains("open");
  navLinks.classList.toggle("open", opening);
  menuButton.setAttribute("aria-expanded", String(opening));
  menuButton.setAttribute("aria-label", opening ? "Close navigation" : "Open navigation");
  if (opening) getFocusableMenuItems()[0]?.focus();
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (!navLinks?.classList.contains("open")) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeMenu({ restoreFocus: true });
    return;
  }

  if (event.key === "Tab") {
    const items = [menuButton, ...getFocusableMenuItems()].filter(Boolean);
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

document.addEventListener("click", (event) => {
  if (!navLinks?.classList.contains("open")) return;
  if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) {
    closeMenu();
  }
});

const tabs = [...document.querySelectorAll(".filter-tabs button")];
const rows = [...document.querySelectorAll(".blueprint-row")];
const detail = document.querySelector("#architecture-detail");

const details = {
  all: "Edge processing · consent · escalation · de-identification",
  pes: "Physical Exercise System · MediaPipe in the browser · 0 camera video uploads",
  mutual: "Mutual · staged access · explicit risk checks · one-tap human handoff",
  eldercare: "Ambient SOS · 433 MHz · 4G LTE · fixed physical caregiver alarm",
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const product = tab.dataset.product;
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    rows.forEach((row) => {
      const active = product === "all" || row.dataset.node === product;
      row.classList.toggle("blueprint-row-active", active);
      row.classList.toggle("blueprint-row-selected", active && product !== "all");
    });
    if (detail) detail.textContent = details[product] || details.all;
  });

  tab.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(tab);
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex !== null) {
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }
  });
});
