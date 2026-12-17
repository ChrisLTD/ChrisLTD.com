// Assembles the contact address at runtime so that no complete email address
// appears in the HTML source for scrapers to harvest.
//
// Markup carries only the local part, inside a hidden wrapper:
//   <span class="email_link" hidden>
//     <a href="#" data-email-user="chris" data-email-label="Email">Email</a>
//   </span>
//
// The link is revealed on load, but its `mailto:` href is only assembled when
// the visitor interacts with it — hover, focus, touch, or a click. A scraper
// that just dumps the DOM after page load never sees the address, while
// middle-click, "copy link address" and keyboard activation all still work
// because the pointer or focus lands on the link first.
//
// Without JS the wrapper stays hidden, so nothing else on the page depends on
// this script.

// Hostname the page was served from, minus "www."; falls back to the
// canonical host in <meta property="og:url"> for undeployed hosts (localhost
// previews) that have no domain of their own.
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

// Every event that can precede the browser following the link.
const INTERACTIONS = ["pointerenter", "focus", "touchstart", "mousedown", "contextmenu"];

document.querySelectorAll("a[data-email-user]").forEach((link) => {
  if (!domain) return;

  const address = `${link.dataset.emailUser}@${domain}`;
  // The resume shows the address as text because it gets printed; every other
  // page shows just the word "Email".
  const show = link.dataset.emailShow === "true";
  link.textContent = show ? address : link.dataset.emailLabel;
  link.closest(".email_link").hidden = false;

  const assemble = () => {
    link.href = `mailto:${address}`;
  };

  INTERACTIONS.forEach((event) => link.addEventListener(event, assemble, { once: true }));

  // Belt and braces: a click that reached the link without any of the events
  // above still gets there.
  link.addEventListener("click", (event) => {
    if (link.protocol === "mailto:") return;
    event.preventDefault();
    assemble();
    window.location.href = link.href;
  });
});
