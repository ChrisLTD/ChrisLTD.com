// Delay mailto assembly to keep addresses out of static HTML and loaded DOM links.
// Keep the resume address printable without adding it to DOM text.

// Local previews use the canonical host for the email domain.
function emailDomain() {
  const served = location.hostname.replace(/^www\./, "");
  if (served.includes(".")) return served;

  const canonical = document.querySelector('meta[property="og:url"]')?.content;
  try {
    return new URL(canonical).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

const domain = emailDomain();

const INTERACTIONS = ["pointerenter", "focus", "touchstart", "mousedown", "contextmenu"];

document.querySelectorAll("a[data-email-user]").forEach((link) => {
  if (!domain) return;

  const address = `${link.dataset.emailUser}@${domain}`;
  if (link.dataset.emailShow === "true") {
    link.dataset.emailDomain = domain;
    link.textContent = "";
  } else {
    link.textContent = link.dataset.emailLabel;
  }
  link.closest(".email_link").hidden = false;

  const assemble = () => {
    link.href = `mailto:${address}`;
  };

  INTERACTIONS.forEach((event) => link.addEventListener(event, assemble, { once: true }));

  // Programmatic clicks may bypass the pointer and focus events.
  link.addEventListener("click", (event) => {
    if (link.protocol === "mailto:") return;
    event.preventDefault();
    assemble();
    window.location.href = link.href;
  });
});
