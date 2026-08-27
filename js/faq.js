function setPanel(trigger, panel, open) {
  trigger.setAttribute("aria-expanded", String(open));
  panel.hidden = !open;
}

function initAccordion(root) {
  const triggers = Array.from(root.querySelectorAll("[data-faq-trigger]"));

  if (triggers.length === 0) {
    return;
  }

  const panels = triggers.map((trigger) =>
    document.getElementById(trigger.getAttribute("aria-controls"))
  );

  // Một listener duy nhất cho cả nhóm (event delegation), không phải
  // mỗi nút một listener riêng.
  root.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const trigger = event.target.closest("[data-faq-trigger]");

    if (!trigger || !root.contains(trigger)) {
      return;
    }

    const index = triggers.indexOf(trigger);

    if (index === -1) {
      return;
    }

    const willOpen = trigger.getAttribute("aria-expanded") !== "true";

    triggers.forEach((t, i) => setPanel(t, panels[i], false)); // đóng hết
    if (willOpen) {
      setPanel(trigger, panels[index], true); // rồi mở đúng cái vừa bấm
    }
  });
}

export function initFaq() {
  document.querySelectorAll("[data-faq]").forEach(initAccordion);
}
