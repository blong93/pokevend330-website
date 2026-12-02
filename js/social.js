// Stage 19: GTM data layer event for outbound social clicks (no personal data).
document.addEventListener('click', function(event) {
  const link = event.target.closest && event.target.closest('a[data-social-platform]');
  if (!link) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event: 'social_click', social_platform: link.dataset.socialPlatform, social_placement: link.dataset.socialPlacement, link_url: link.href});
});
