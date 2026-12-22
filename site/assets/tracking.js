// assets/tracking.js — kontrak event GA4 (A4) untuk temankita.id.
// Ditautkan SEKALIGUS saat GTM/GA4 terpasang (butuh T-IN-4).
// Sebelum GTM ada, push ke dataLayer tidak mengirim apa pun.
//
// Enum data-cta     : wa | call | form
// Enum data-service : jaringan | server | cctv | multimedia | streaming | video | kontak
// Enum data-location: hero | mid | footer | nav | faq
var CTA_EVENT = {
  wa: 'wa_click',
  call: 'call_click',
  form: 'form_submit'
};

document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-cta]');
  if (!el) return;

  var type = el.getAttribute('data-cta');
  var payload = {
    event: CTA_EVENT[type] || 'cta_click',
    cta_service: el.getAttribute('data-service') || 'unknown',
    cta_location: el.getAttribute('data-location') || 'unknown',
    page_path: location.pathname
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
});

// <form data-form-name="kontak-temankita"> atau <form name="kontak-temankita">
// Tidak mengirim nilai input apa pun (menghindari PII).
document.addEventListener('submit', function (e) {
  var form = e.target.closest('form[data-form-name], form[name]');
  if (!form) return;

  var svc = form.querySelector('[data-service]');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'form_submit',
    form_name: form.getAttribute('data-form-name') || form.getAttribute('name') || 'unknown',
    cta_service: (svc && svc.getAttribute('data-service')) || 'unknown',
    page_path: location.pathname
  });
});
