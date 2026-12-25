/**
 * FlatExport GitHub Pages Configuration
 *
 * Update `chromeStoreUrl` below once your Chrome Web Store listing is published.
 */
window.FLATEXPORT_CONFIG = {
  dbaName: 'FLATEXPORT',
  productName: 'FlatExport for QuickBooks Online: Export Reports to Excel & CSV',
  supportEmail: 'flatexport.help@outlook.com',
  chromeStoreUrl: '#install'
};

document.addEventListener('DOMContentLoaded', function () {
  var cfg = window.FLATEXPORT_CONFIG;
  document.querySelectorAll('[data-support-email]').forEach(function (el) {
    el.textContent = cfg.supportEmail;
    if (el.tagName === 'A') {
      el.href = 'mailto:' + cfg.supportEmail;
    }
  });
  document.querySelectorAll('[data-store-link]').forEach(function (el) {
    if (cfg.chromeStoreUrl && cfg.chromeStoreUrl !== '#install') {
      el.href = cfg.chromeStoreUrl;
    }
  });
});
