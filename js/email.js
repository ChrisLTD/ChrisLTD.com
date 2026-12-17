// Assembles the contact address at runtime so that no complete email address
// appears in the HTML source for scrapers to harvest.
//
// Markup carries only the local part, inside a hidden wrapper:
//   <span class="email_link" hidden>
//     <a href="#" data-email-user="chris" data-email-label="Email">Email</a>
//   </span>
// The domain is whatever host the page was served from, minus "www.", so the
// link is right on chrisltd.com and on any other domain the site is deployed
// to. Setting href up front (rather than assembling it on click) keeps
// middle-click, "copy link address" and the print stylesheet working.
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

document.querySelectorAll("a[data-email-user]").forEach((link) => {
  if (!domain) return;

  const address = `${link.dataset.emailUser}@${domain}`;
  link.href = `mailto:${address}`;
  // The resume asks for the address itself as the link text; everywhere else
  // just the word "Email" avoids printing the address on the page.
  const show = link.dataset.emailShow === "true";
  link.textContent = show ? address : link.dataset.emailLabel;
  link.closest(".email_link").hidden = false;
});
