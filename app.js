/**
 * ============================================================================
 * CENTRAL SITE CONFIGURATION
 * Edit these values in one place before deploying to Netlify.
 * ============================================================================
 */
const SITE_CONFIG = {
  AFFILIATE_URL: "https://sonovive24.com/text.php?aff=esdrasvv&cam=BHG_Google_US",
  BRAND_NAME: "Best Hearing Guide",
  DOMAIN: "besthearingguide.com",
  CONTACT_EMAIL: "editorial@besthearingguide.com",
  COMPLAINT_NOTICE:
    "Editorial & Compliance Notice: All reader inquiries and advertising complaints are reviewed promptly and escalated to the appropriate merchant compliance contact within 24 hours of receipt."
};

/**
 * Hydrates all matching [data-config] elements from SITE_CONFIG.
 */
function applySiteConfig(config) {
  document.querySelectorAll('[data-config="affiliate-url"]').forEach((el) => {
    el.setAttribute("href", config.AFFILIATE_URL);
    el.setAttribute("rel", "noopener noreferrer sponsored");
    el.setAttribute("target", "_blank");
  });

  document.querySelectorAll('[data-config="brand"]').forEach((el) => {
    el.textContent = config.BRAND_NAME;
  });

  document.querySelectorAll('[data-config="domain"]').forEach((el) => {
    el.textContent = config.DOMAIN;
  });

  document.querySelectorAll('[data-config="contact-email"]').forEach((el) => {
    el.textContent = config.CONTACT_EMAIL;
    el.setAttribute("href", `mailto:${config.CONTACT_EMAIL}`);
  });

  document.querySelectorAll('[data-config="complaint-notice"]').forEach((el) => {
    el.textContent = config.COMPLAINT_NOTICE;
  });

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applySiteConfig(SITE_CONFIG);

  // Track outbound affiliate-link clicks for diagnostics. This is NOT a purchase.
  document.querySelectorAll('[data-config="affiliate-url"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'affiliate_click', {
          event_category: 'engagement',
          event_label: 'SonoVive affiliate link'
        });
      }
    });
  });
});
