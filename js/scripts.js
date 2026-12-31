/* Theme: system, light, dark */
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const MODES = ["system", "light", "dark"];

function storedMode() {
  try {
    const mode = localStorage.getItem("theme");
    return MODES.includes(mode) ? mode : "system";
  } catch {
    return "system";
  }
}

function applyMode(mode) {
  if (mode === "system") delete root.dataset.theme;
  else root.dataset.theme = mode;
  const next = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
  toggle.dataset.mode = mode;
  toggle.title = `Theme: ${mode}`;
  toggle.setAttribute("aria-label", `Theme: ${mode}. Switch to ${next}`);
}

applyMode(storedMode());
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const next = MODES[(MODES.indexOf(toggle.dataset.mode) + 1) % MODES.length];
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage is blocked: the choice lasts for this visit only
  }
  applyMode(next);
});

/* Mark the current section in the nav */
const navLinks = new Map(
  [...document.querySelectorAll(".bar nav a")].map((a) => [a.hash.slice(1), a]),
);
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = navLinks.get(target.id);
      if (isIntersecting) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  },
  { rootMargin: "-45% 0px -55% 0px" },
);
for (const id of navLinks.keys()) sectionObserver.observe(document.getElementById(id));

/* Rows of screens that overflow need to be reachable by keyboard */
const screensObserver = new ResizeObserver((entries) => {
  for (const { target } of entries) {
    if (target.scrollWidth > target.clientWidth + 1) {
      target.tabIndex = 0;
      target.setAttribute("role", "group");
      target.setAttribute("aria-label", `${target.closest(".case").querySelector("h3").textContent} screens`);
    } else {
      target.removeAttribute("tabindex");
      target.removeAttribute("role");
      target.removeAttribute("aria-label");
    }
  }
});
for (const row of document.querySelectorAll(".screens")) screensObserver.observe(row);

/* Contact form: without JS it posts to Formspree normally */
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  formStatus.textContent = "Sending your message.";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Formspree returned ${response.status}`);
    form.reset();
    formStatus.textContent = "Message sent. Thank you for getting in touch.";
  } catch {
    formStatus.textContent = "Your message wasn't sent. Please try again, or use the email link on this page.";
  } finally {
    button.disabled = false;
  }
});
