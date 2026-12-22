/* ===== Form kontak -> susun pesan WhatsApp (tanpa backend) ===== */
(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  if (!form) return;

  var note = document.getElementById('formNote');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nama = (form.elements.nama.value || '').trim();
    var wa = (form.elements.wa.value || '').trim();
    var kebutuhan = form.elements.kebutuhan.value;
    var pesan = (form.elements.pesan.value || '').trim();
    var nomor = form.getAttribute('data-wa') || '6281910216679';

    var teks = 'Halo Temankita, saya ' + nama + '.'
      + '\nNomor saya: ' + wa
      + '\nKebutuhan: ' + kebutuhan
      + '\nPesan: ' + pesan;

    var url = 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(teks);
    var tab = window.open(url, '_blank', 'noopener');
    if (!tab && note) note.hidden = false;
  });
})();
