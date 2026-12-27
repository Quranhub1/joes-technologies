(() => {
  "use strict";
  const CONSENT_COOKIE = "joes_cookie_consent";
  const MAX_AGE = 60 * 60 * 24 * 180;
  const ADS_CLIENT = "ca-pub-9651439714273887";
  const readConsent = () => {
    const item = document.cookie.split("; ").find((part) => part.startsWith(CONSENT_COOKIE + "="));
    if (!item) return null;
    try {
      const value = JSON.parse(decodeURIComponent(item.slice(CONSENT_COOKIE.length + 1)));
      return value && value.v === 1 ? value : null;
    } catch { return null; }
  };
  const writeConsent = (analytics, advertising) => {
    const value = { v: 1, necessary: true, analytics: !!analytics, advertising: !!advertising, updated: new Date().toISOString() };
    document.cookie = CONSENT_COOKIE + "=" + encodeURIComponent(JSON.stringify(value)) + "; Max-Age=" + MAX_AGE + "; Path=/; SameSite=Lax; Secure";
    return value;
  };
  const loadAdvertising = (consent) => {
    if (!consent || !consent.advertising || document.querySelector('script[data-joes-ads="true"]')) return;
    const script = document.createElement("script");
    script.async = true;
    script.dataset.joesAds = "true";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS_CLIENT;
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  };
  const make = (tag, attrs = {}, text = "") => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === "className") node.className = value;
      else if (key === "checked") node.checked = value;
      else node.setAttribute(key, value);
    });
    if (text) node.textContent = text;
    return node;
  };
  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "/assets/css/cookie-consent.css";
  document.head.appendChild(style);

  const existing = readConsent();
  if (existing) loadAdvertising(existing);

  const panel = make("section", { className: "cookie-panel", role: "dialog", "aria-modal": "false", "aria-labelledby": "cookie-title", "aria-describedby": "cookie-description", hidden: "" });
  const inner = make("div", { className: "cookie-panel-inner" });
  const copy = make("div", { className: "cookie-copy" });
  copy.append(make("span", { className: "cookie-eyebrow" }, "JOES TECHNOLOGIES · PRIVACY"));
  copy.append(make("h2", { id: "cookie-title" }, "YOUR COOKIE PREFERENCES"));
  const description = make("p", { id: "cookie-description" });
  description.append(document.createTextNode("We use cookies for a better experience. Read our "));
  const privacy = make("a", { href: "/privacy/" }, "Privacy Policy");
  const policy = make("a", { href: "/cookies/" }, "Cookie Policy");
  description.append(privacy, document.createTextNode(" and "), policy, document.createTextNode(". Essential storage keeps your choice. Optional advertising cookies are used only if you allow them."));
  copy.append(description);
  const controls = make("div", { className: "cookie-actions" });
  const confirm = make("button", { type: "button", className: "cookie-btn cookie-confirm" }, "Confirm");
  const customize = make("button", { type: "button", className: "cookie-btn cookie-customize", "aria-expanded": "false" }, "Customize");
  const dismiss = make("button", { type: "button", className: "cookie-btn cookie-dismiss" }, "Dismiss");
  controls.append(confirm, customize, dismiss);
  inner.append(copy, controls);
  const details = make("div", { className: "cookie-details", hidden: "" });
  details.append(make("p", { className: "cookie-details-intro" }, "Choose which optional categories you allow. Necessary storage is always active so the site can remember your choice."));
  const category = (id, title, detail, checked, disabled = false) => {
    const row = make("label", { className: "cookie-category", for: id });
    const text = make("span", { className: "cookie-category-copy" });
    text.append(make("strong", {}, title), make("small", {}, detail));
    const input = make("input", { id, type: "checkbox" });
    input.checked = checked;
    input.disabled = disabled;
    row.append(text, input);
    return { row, input };
  };
  const necessary = category("cookie-necessary", "Strictly necessary", "Stores your cookie preference. Required for this control to work.", true, true);
  const analytics = category("cookie-analytics", "Analytics", "Not currently enabled on this website. If introduced, it will remain off until you consent.", false);
  const advertising = category("cookie-advertising", "Advertising", "Allows Google AdSense to load and use advertising-related storage.", !!existing?.advertising);
  details.append(necessary.row, analytics.row, advertising.row);
  const save = make("button", { type: "button", className: "cookie-btn cookie-save" }, "Save preferences");
  details.append(save);
  panel.append(inner, details);
  document.body.append(panel);

  const settings = make("button", { type: "button", className: "cookie-settings-link" }, "Cookie settings");
  settings.addEventListener("click", () => openPanel(true));
  const policyLink = make("a", { className: "cookie-settings-link", href: "/cookies/" }, "Cookie Policy");
  const footer = document.querySelector("footer .footer-legal, footer nav, footer .wrap");
  if (footer) footer.append(policyLink, settings);
  else {
    settings.classList.add("cookie-settings-floating");
    policyLink.classList.add("cookie-settings-floating");
    policyLink.style.left = "auto";
    policyLink.style.right = "12px";
    document.body.append(policyLink, settings);
  }

  function openPanel(showDetails = false) {
    panel.hidden = false;
    details.hidden = !showDetails;
    customize.setAttribute("aria-expanded", String(showDetails));
    if (showDetails) {
      const current = readConsent();
      analytics.input.checked = !!current?.analytics;
      advertising.input.checked = !!current?.advertising;
    }
  }
  function closePanel() { panel.hidden = true; }
  function saveChoice(allowAnalytics, allowAds) {
    const consent = writeConsent(allowAnalytics, allowAds);
    if (allowAds) loadAdvertising(consent);
    else if (document.querySelector('script[data-joes-ads="true"]')) {
      // A reload is required to stop an already loaded third-party advertising script.
      window.location.reload();
      return;
    }
    closePanel();
  }
  confirm.addEventListener("click", () => saveChoice(false, true));
  dismiss.addEventListener("click", () => saveChoice(false, false));
  customize.addEventListener("click", () => {
    const show = details.hidden;
    details.hidden = !show;
    customize.setAttribute("aria-expanded", String(show));
    if (show) {
      const current = readConsent();
      analytics.input.checked = !!current?.analytics;
      advertising.input.checked = !!current?.advertising;
    }
  });
  save.addEventListener("click", () => saveChoice(analytics.input.checked, advertising.input.checked));

  if (!existing) openPanel(false);
  if (document.querySelector("[data-open-cookie-settings]")) {
    document.querySelectorAll("[data-open-cookie-settings]").forEach((el) => el.addEventListener("click", (event) => {
      event.preventDefault();
      openPanel(true);
    }));
  }
})();