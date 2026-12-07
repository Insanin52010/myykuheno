/* kredit-maliki: Template oleh Maliki Saputra (@malikisaputra) — https://malikisaputra.biz.id. Lisensi Nonkomersial Maliki Studio: wajib kredit, dilarang dijual (lihat LICENSE). */
/* Render beranda (index.html) & detail karya (karya.html?id=...) dari window.DATA, lalu gerak, glass bubble, & tema. */
(function () {
  'use strict';
  var D = window.DATA || {}, T = window.TEMA || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;
  var REDUKSI = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAMA = T.nama || D.nama || 'Portofolio';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function miring(s) { return esc(s).replace(/\{([^}]*)\}/g, '<span class="serif">$1</span>'); }
  function tebal(s) { return esc(s).replace(/\{([^}]*)\}/g, '<b>$1</b>'); }
  function polos(s) { return String(s || '').replace(/[{}]/g, ''); }

  var IK = {
    email: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    bintang: '<path d="M12 3v18"/><path d="M3 12h18"/><path d="m5.6 5.6 12.8 12.8"/><path d="m18.4 5.6-12.8 12.8"/>',
    megafon: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    tim: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    labu: '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>',
    grafik: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    dokumen: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    panah: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    panahAtas: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    laptop: '<rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    medal: '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
    mata: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    tutup: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    komentar: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
  };
  function ikon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IK[n] || IK.bintang) + '</svg>'; }
  function obj(src, cls, uk) { return src ? '<span class="obj ' + (cls || '') + '" aria-hidden="true"><img src="' + esc(src) + '" alt="" sizes="' + (uk || '200px') + '" loading="lazy" decoding="async"></span>' : ''; }
  function sampul(k) { return '<div class="cover gambar"><img src="' + esc(k.sampul) + '" alt="Sampul karya: ' + esc(polos(k.judul)) + '" width="900" height="600" loading="lazy"></div>'; }
  function urlKarya(k) { return 'karya.html?id=' + encodeURIComponent(k.id); }
  var karya = D.karya || [];
  var unggulan = karya.filter(function (k) { return k.unggulan; });

  // ---------- Modal Preview Sertifikat ----------
  function pasangModalSertifikat() {
    if ($('#modalSertifikat')) return;
    var modal = document.createElement('div');
    modal.id = 'modalSertifikat';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'modalSertJudul');
    modal.style.cssText = 'position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:1.25rem;background:rgba(15,17,21,.84);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transition:opacity .25s ease';
    modal.innerHTML =
      '<div style="position:relative;width:100%;max-width:860px;max-height:92vh;overflow:auto;border-radius:22px;background:var(--tema-panel, #ffffff);color:var(--tema-teks, #141712);padding:1.35rem;box-shadow:0 24px 60px rgba(0,0,0,.38);border:1px solid rgba(128,128,128,.2)">' +
        '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1rem">' +
          '<div>' +
            '<span id="modalSertBadge" style="display:inline-block;font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--tema-aksen, #b85c38);margin-bottom:.2rem"></span>' +
            '<h3 id="modalSertJudul" style="margin:0;font-size:1.25rem;line-height:1.3"></h3>' +
            '<p id="modalSertSub" style="margin:.25rem 0 0;font-size:.86rem;opacity:.75"></p>' +
          '</div>' +
          '<button type="button" id="tutupModalSert" aria-label="Tutup preview sertifikat" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(128,128,128,.25);background:transparent;color:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0">' + ikon('tutup') + '</button>' +
        '</div>' +
        '<div style="border-radius:14px;overflow:hidden;background:#f4f1ea;border:1px solid rgba(128,128,128,.16);display:flex;align-items:center;justify-content:center">' +
          '<img id="modalSertImg" src="" alt="Preview Sertifikat" style="width:100%;max-height:60vh;object-fit:contain;display:block">' +
        '</div>' +
        '<p id="modalSertKet" style="margin:1rem 0 0;font-size:.93rem;line-height:1.6;opacity:.9"></p>' +
        '<div style="margin-top:1.15rem;display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap">' +
          '<a id="modalSertFullTab" href="#" target="_blank" rel="noopener" class="btn ghost glass-bubble btn-sm">' + ikon('globe') + 'Buka Ukuran Asli di Tab Baru</a>' +
          '<button type="button" id="tutupModalSertBawah" class="btn glass-bubble btn-sm" style="cursor:pointer">Tutup Preview</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    function tutup() {
      modal.style.opacity = '0';
      setTimeout(function () {
        modal.style.display = 'none';
        document.body.style.overflow = '';
      }, 220);
    }

    $('#tutupModalSert').addEventListener('click', tutup);
    $('#tutupModalSertBawah').addEventListener('click', tutup);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) tutup();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.style.display === 'flex') tutup();
    });

    document.addEventListener('click', function (e) {
      var trg = e.target && e.target.closest ? e.target.closest('[data-preview-sert]') : null;
      if (!trg) return;
      e.preventDefault();
      var idx = Number(trg.getAttribute('data-preview-sert'));
      var pr = (D.prestasi || [])[idx];
      if (!pr) return;
      $('#modalSertBadge').textContent = pr.peringkat || '';
      $('#modalSertJudul').textContent = pr.judul || '';
      $('#modalSertSub').textContent = (pr.penyelenggara || '') + (pr.tanggal ? ' · ' + pr.tanggal : '');
      $('#modalSertImg').src = pr.foto || '';
      $('#modalSertImg').alt = 'Preview Sertifikat ' + (pr.judul || '');
      $('#modalSertKet').textContent = pr.catatan || '';
      $('#modalSertFullTab').href = pr.foto || '#';
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () {
        modal.style.opacity = '1';
      });
    });
  }

  // ---------- Beranda ----------
  function beranda() {
    var sos = D.sosial || [];
    var klien = (D.klien || []).map(function (c) { return '<img src="' + esc(c.logo) + '" alt="" height="48"><span class="nama-klien">' + esc(c.nama) + '</span>' + ikon('bintang'); });
    var p = D.pernyataan || {};
    var chip = function (c) { return '<li class="chip" data-bagian="panel"><i>' + ikon(c.ikon) + '</i>' + esc(c.teks) + '</li>'; };
    var langkah = D.cara || [];
    var angka = D.angka || [];
    var prestasi = D.prestasi || [];
    var sekolah = D.sekolah || [];
    var skill = D.skill || [];
    var bulan = function (x) { return x.selesai ? esc(x.mulai) + ikon('panah') + esc(x.selesai) : esc(x.mulai); };

    var mainEl = $('#main');
    if (!mainEl) return;

    mainEl.innerHTML =
      '<section class="hero" id="top" aria-labelledby="hero-h"><div class="wrap">' +
        (D.lencana ? '<p class="badge rise">' + obj(D.lencana.objek, '', '42px').replace('loading="lazy"', 'loading="eager"') + esc(D.lencana.teks) + '</p>' : '') +
        '<h1 id="hero-h" data-bagian="teks"><span class="h-sans rise" style="--d:.05s">' + esc(D.sapaan) + '</span><span class="h-serif serif rise" style="--d:.12s">' + esc(polos(D.peran)) + '</span></h1>' +
        '<div class="stage"><div class="stage-side">' +
          (D.pil || []).map(function (t, i) { return '<p class="pill rise" style="--d:' + (.35 + i * .05) + 's" data-bagian="panel"><span class="dot' + (i ? ' ink' : '') + '" aria-hidden="true"></span>' + esc(t) + '</p>'; }).join('') +
          '<p class="trained rise" style="--d:.45s">' + tebal(D.latar) + '</p></div>' +
          '<div class="portrait-wrap">' + obj((karya[0] || {}).objek, 'float o-flask', '144px') + '<figure class="portrait rise" style="--d:.2s"><img src="' + esc(D.foto) + '" alt="' + esc(D.fotoAlt || D.nama) + '" width="512" height="640" fetchpriority="high"></figure></div>' +
          '<div class="stage-side right"><p class="lead rise" style="--d:.4s">' + esc(D.lead) + '</p><div class="hero-cta rise" style="--d:.5s">' +
          '<a class="btn glass-bubble" href="https://ekskul-khaki.vercel.app/" target="_blank" rel="noopener" data-bagian="utama">' + ikon('globe') + 'Website Ekskul</a>' +
          '<a class="btn ghost glass-bubble" href="#tentang">' + ikon('panah') + 'Tentang Saya</a>' +
          '</div></div>' +
        '</div></div>' +
        (klien.length ? '<div class="marquee" aria-labelledby="mq-h"><p class="marquee-title" id="mq-h">' + esc(D.judulKlien) + '</p><ul class="marquee-track">' +
          klien.map(function (k) { return '<li>' + k + '</li>'; }).join('') + klien.map(function (k) { return '<li aria-hidden="true">' + k + '</li>'; }).join('') + '</ul></div>' : '') +
      '</section>' +

      '<section class="section statement" aria-labelledby="focus-h"><div class="wrap"><p class="hallo">' + esc(p.sapa) + '</p><div class="statement-grid">' +
        '<ul class="chips l">' + (p.kiri || []).map(chip).join('') + '</ul>' +
        '<h2 id="focus-h" class="big" data-words data-bagian="teks">' + esc(p.teks) + '</h2>' +
        '<ul class="chips r">' + (p.kanan || []).map(chip).join('') + '</ul></div></div></section>' +

      // 1. TENTANG SAYA
      '<section class="section tight-top" id="tentang" aria-labelledby="who-h"><div class="wrap about-grid"><div><figure class="about-photo"><img src="' + esc(D.foto) + '" alt="Foto ' + esc(D.nama) + '" width="512" height="640" loading="lazy"></figure>' +
        '<div class="about-foot"><div class="socials">' + sos.map(function (s) { return '<a class="glass-bubble" href="' + esc(s.url) + '" aria-label="' + esc(s.nama) + '"' + (/^http/.test(s.url) ? ' target="_blank" rel="me noopener"' : '') + '>' + ikon(s.ikon) + '</a>'; }).join('') + '</div><p class="who">' + esc(D.nama) + '<span>' + esc(D.kota) + '</span></p></div></div>' +
        '<div><p class="label left">/ Tentang saya</p><h2 id="who-h" class="h2 left">' + miring(D.judulTentang) + '</h2>' +
        (D.tentang || []).map(function (t, i) { return '<p class="about-text"' + (i ? '' : ' style="margin-top:1.5rem"') + '>' + esc(t) + '</p>'; }).join('') +
        '<ul class="xp">' + (D.pengalaman || []).map(function (x) { return '<li><span class="role">' + esc(x.peran) + '</span><span class="org">' + esc(x.tempat) + '</span><span class="yrs">' + bulan(x) + '</span></li>'; }).join('') + '</ul></div></div></section>' +

      // 2. LATAR BELAKANG PENDIDIKAN
      (sekolah.length ? '<section class="section" id="pendidikan" aria-labelledby="edu-h"><div class="wrap"><p class="label">/ Latar Belakang Pendidikan</p><h2 id="edu-h" class="h2">' + miring(D.judulSekolah) + '</h2><p class="section-sub">' + esc(D.ketSekolah) + '</p><div class="school-grid">' +
        sekolah.map(function (s) {
          return '<article class="school-card" data-bagian="panel">' +
            '<div class="school-media"><img src="' + esc(s.foto) + '" alt="Foto ' + esc(s.nama) + '" loading="lazy">' +
              '<div class="school-logo-badge"><img src="' + esc(s.logo) + '" alt="Logo ' + esc(s.nama) + '" loading="lazy"></div>' +
            '</div>' +
            '<div class="school-body">' +
              '<span class="school-level">' + esc(s.jenjang) + '</span>' +
              '<h3>' + esc(s.nama) + '</h3>' +
              '<p class="school-major">' + esc(s.jurusan) + ' · <span>' + esc(s.tahun) + '</span></p>' +
              '<p class="school-desc">' + esc(s.catatan) + '</p>' +
              '<div class="school-address">' + ikon('pin') + '<span>' + esc(s.alamat) + '</span></div>' +
              '<a class="btn glass-bubble school-map-btn" href="' + esc(s.mapsUrl) + '" target="_blank" rel="noopener" aria-label="Buka Google Maps ' + esc(s.nama) + '">' + ikon('pin') + 'Buka di Google Maps' + ikon('panah') + '</a>' +
            '</div>' +
          '</article>';
        }).join('') + '</div></div></section>' : '') +

      // 3. BAHASA PEMROGRAMAN
      (skill.length ? '<section class="section tight-top" id="skill" aria-labelledby="skill-h"><div class="wrap"><p class="label">/ Bahasa Pemrograman</p><h2 id="skill-h" class="h2">' + miring(D.judulSkill) + '</h2><p class="section-sub">' + esc(D.ketSkill) + '</p><div class="skill-grid">' +
        skill.map(function (sk) {
          var nilaiPersen = typeof sk.persen === 'number' ? Math.max(0, Math.min(100, sk.persen)) : 0;
          var barSkill = typeof sk.persen === 'number'
            ? '<div style="margin-top:auto;padding-top:1rem">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;font-size:.82rem;margin-bottom:.42rem;font-weight:600">' +
                  '<span style="opacity:.75">' + esc(sk.level || 'Tingkat Penguasaan') + '</span>' +
                  '<span style="color:var(--tema-aksen, #b85c38);font-weight:700">' + nilaiPersen + '%</span>' +
                '</div>' +
                '<div role="progressbar" aria-valuenow="' + nilaiPersen + '" aria-valuemin="0" aria-valuemax="100" aria-label="Penguasaan ' + esc(sk.nama) + ' ' + nilaiPersen + ' persen" style="width:100%;height:7px;border-radius:999px;background:rgba(128,128,128,.2);overflow:hidden">' +
                  '<div style="width:' + nilaiPersen + '%;height:100%;border-radius:999px;background:var(--tema-aksen, #b85c38);transition:width .6s ease"></div>' +
                '</div>' +
              '</div>'
            : '';
          return '<article class="skill-card" data-bagian="panel" style="display:flex;flex-direction:column">' +
            '<div class="skill-top-row">' +
              (sk.foto ? '<div class="skill-photo"><img src="' + esc(sk.foto) + '" alt="Ikon ' + esc(sk.nama) + '" loading="lazy"></div>' : '') +
              '<span class="skill-cat">' + esc(sk.kategori) + '</span>' +
            '</div>' +
            '<h3>' + esc(sk.nama) + '</h3><p>' + esc(sk.ket) + '</p>' +
            barSkill +
          '</article>';
        }).join('') + '</div></div></section>' : '') +

      // 4. KARYA & PROYEK + PRESTASI & SERTIFIKAT
      '<section class="section" id="karya" aria-labelledby="work-h"><div class="wrap"><p class="label">/ Karya & Proyek</p><h2 id="work-h" class="h2">' + miring((D.judulKarya || '').replace('{n}', unggulan.length)) + '</h2><div class="works">' +
        unggulan.map(function (k) {
          var tombolAksi = '';
          if (k.youtubeUrl) {
            tombolAksi = '<div class="work-live-row" style="margin-top:.75rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
              '<a class="btn glass-bubble btn-sm" href="' + esc(k.youtubeUrl) + '" target="_blank" rel="noopener">' + ikon('youtube') + 'Tonton Sekarang</a>' +
              '<a class="btn ghost glass-bubble btn-sm" href="' + urlKarya(k) + '">Penjelasan' + ikon('panah') + '</a>' +
            '</div>';
          } else if (k.linkLive) {
            tombolAksi = '<div class="work-live-row" style="margin-top:.75rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
              '<a class="btn glass-bubble btn-sm" href="' + esc(k.linkLive) + '" target="_blank" rel="noopener">' + ikon('globe') + esc(k.linkLabel || 'Buka Proyek') + '</a>' +
              '<a class="btn ghost glass-bubble btn-sm" href="' + urlKarya(k) + '">Detail Karya' + ikon('panah') + '</a>' +
            '</div>';
          }
          return '<div class="work-item"><a class="work in" href="' + urlKarya(k) + '"><div class="work-media" data-bagian="panel">' + sampul(k) + obj(k.objek, 'float', '210px') + '</div>' +
            '<div class="work-meta"><h3>' + esc(polos(k.judul)) + '</h3><p>' + esc(k.klien) + ' · ' + esc(k.tahun) + '</p><div class="tags">' + (k.tag || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></div></a>' +
            tombolAksi +
            '</div>';
        }).join('') + '</div></div></section>' +

      (prestasi.length ? '<section class="section tight-top" id="prestasi" aria-labelledby="ach-h"><div class="wrap"><p class="label">/ Prestasi & Sertifikat</p><h2 id="ach-h" class="h2">' + miring(D.judulPrestasi) + '</h2><p class="section-sub">' + esc(D.ketPrestasi) + '</p><div class="school-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))">' +
        prestasi.map(function (pr, idx) {
          return '<article class="school-card" data-bagian="panel">' +
            '<div class="school-media" data-preview-sert="' + idx + '" title="Klik untuk preview sertifikat" style="aspect-ratio:4/3;background:#f4f1ea;cursor:zoom-in;position:relative">' +
              '<img src="' + esc(pr.foto) + '" alt="Sertifikat ' + esc(pr.judul) + '" style="object-fit:contain;width:100%;height:100%;padding:.5rem" loading="lazy">' +
              (pr.objek ? '<div class="school-logo-badge" style="padding:4px">' + obj(pr.objek, '', '48px') + '</div>' : '') +
            '</div>' +
            '<div class="school-body">' +
              '<span class="school-level">' + esc(pr.peringkat) + '</span>' +
              '<h3>' + esc(pr.judul) + '</h3>' +
              '<p class="school-major">' + esc(pr.kategori) + ' · <span>' + esc(pr.tanggal) + '</span></p>' +
              '<p class="school-desc">' + esc(pr.catatan) + '</p>' +
              '<div class="school-address">' + ikon('dokumen') + '<span>' + esc(pr.penyelenggara) + (pr.nomor ? ' (' + esc(pr.nomor) + ')' : '') + '</span></div>' +
              '<div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.85rem">' +
                '<button type="button" class="btn glass-bubble school-map-btn" data-preview-sert="' + idx + '" style="cursor:pointer;margin-top:0" aria-label="Preview Sertifikat ' + esc(pr.judul) + '">' + ikon('mata') + 'Preview Sertifikat</button>' +
                (pr.verifikasiUrl ? '<a class="btn ghost glass-bubble school-map-btn" href="' + esc(pr.verifikasiUrl) + '" target="_blank" rel="noopener" style="margin-top:0" aria-label="Cek Daftar Prestasi ' + esc(pr.judul) + '">' + ikon('medal') + 'Data Resmi SerDig.id' + ikon('panah') + '</a>' : '') +
              '</div>' +
            '</div>' +
          '</article>';
        }).join('') + '</div></div></section>' : '') +

      '<section class="section tight-top" aria-labelledby="shelf-h"><div class="wrap"><div class="shelf di-utama" data-bagian="utama"><div class="shelf-head"><h2 id="shelf-h">' + esc(polos((D.judulRak || '').replace('{n}', karya.length))) + '</h2><p>' + esc(D.ketRak) + '</p></div><ul class="shelf-grid">' +
        karya.map(function (k) { return '<li style="display:contents"><a class="thing" href="' + urlKarya(k) + '" aria-label="' + esc(k.label + ': ' + polos(k.judul)) + '">' + obj(k.objek, '', '152px').replace('class="obj "', 'class="obj"') + '<span class="thing-label" aria-hidden="true">' + esc(k.label) + '</span></a></li>'; }).join('') +
        '</ul></div></div></section>' +

      // 5. CARA SAYA BELAJAR & RINGKASAN
      (angka.length ? '<section class="section" aria-labelledby="num-h"><div class="wrap numbers"><div class="numbers-head"><h2 id="num-h" class="h2 left">' + miring(D.judulAngka) + '</h2><p>' + esc(D.ketAngka) + '</p></div><div class="numbers-list">' +
        angka.map(function (a) { return '<figure class="num"><p class="val">' + esc(a.nilai) + ' <span class="serif">' + esc(a.satuan) + '</span></p><p>' + esc(a.ket) + '</p><figcaption class="src"><i data-bagian="aksen">' + ikon('dokumen') + '</i><span><b>' + esc(a.sumber) + '</b><span>' + esc(a.sumberKet) + '</span></span></figcaption></figure>'; }).join('') +
        '</div></div></section>' : '') +

      (langkah.length ? '<section class="section process tight-top" id="belajar" aria-labelledby="how-h"><div class="wrap"><p class="label">/ Cara saya belajar</p><h2 id="how-h" class="h2">' + miring(D.judulCara) + '</h2><div class="steps">' +
        '<svg class="squiggle s1" viewBox="0 0 140 70" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="60" r="5"/><path d="M10 55C20 20 60 8 110 10"/><circle cx="118" cy="10" r="5"/></svg>' +
        '<svg class="squiggle s2" viewBox="0 0 140 70" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="30" r="5"/><path d="M13 30c30 0 40-10 60-14 18-4 22 14 10 18-14 4-8-24 4-20 10 4 16 26 24 40"/><circle cx="114" cy="58" r="5"/></svg>' +
        langkah.map(function (s, i) { return '<article class="step" data-bagian="panel"><div class="step-top"><p class="n">0' + (i + 1) + '</p>' + obj(s.objek, 'float', '120px') + '</div><div><h3>' + esc(s.judul) + '</h3><p>' + esc(s.ket) + '</p></div></article>'; }).join('') +
        '</div></div></section>' : '');
  }

  // ---------- Detail karya ----------
  var PORSI = { sendiri: ['own', 'Sendiri'], pimpin: ['led', 'Memimpin'], tim: ['team', 'Tim'] };
  function detail() {
    var mainEl = $('#main');
    if (!mainEl) return;
    var id = new URLSearchParams(location.search).get('id');
    var i = -1; karya.forEach(function (k, j) { if (k.id === id) i = j; });
    if (i < 0) { if (karya.length) { i = 0; } else { mainEl.innerHTML = '<p class="kosong">Belum ada karya di data.js.</p>'; return; } }
    var k = karya[i], lanjut = karya[(i + 1) % karya.length];
    document.title = polos(k.judul) + ' — ' + NAMA;
    var fakta = [k.klien, k.peran, k.tahun].filter(Boolean);
    var as = k.angkaSamping || [];
    var fig = function (a) { return a ? '<p class="margin-fig"><b>' + esc(a.b) + '</b><span>' + esc(a.t) + '</span></p>' : ''; };
    var blok = [];
    if (k.tantangan) blok.push(['tantangan', 'Tantangannya', '<p class="text">' + esc(k.tantangan) + '</p>', '']);
    if (k.dilakukan) blok.push(['dilakukan', 'Yang saya lakukan', '<p class="text">' + esc(k.dilakukan) + '</p>', '']);
    if ((k.hasil || []).length || (k.statistik || []).length) blok.push(['hasil', 'Hasilnya', '<div class="prose" style="margin-top:.8rem">' + (k.hasil || []).map(function (h) { return '<p>' + esc(h) + '</p>'; }).join('') + '</div>' +
      ((k.statistik || []).length ? '<ul class="stats">' + k.statistik.map(function (s) { return '<li class="stat" data-bagian="panel"><b>' + esc(s.b) + '</b><span>' + esc(s.t) + '</span></li>'; }).join('') + '</ul>' : ''), ' full']);
    if ((k.bagian || []).length) blok.push(['bagian', 'Bagian saya', '<ul class="scope" style="margin-top:1.2rem">' + k.bagian.map(function (b) { var p = PORSI[b.p] || PORSI.tim; return '<li><span>' + esc(b.t) + '</span><span class="portion" data-p="' + p[0] + '">' + p[1] + '</span></li>'; }).join('') + '</ul>', ' full']);
    if (k.pelajaran) blok.push(['pelajaran', 'Yang saya pelajari', '<p class="lesson" data-words>' + esc(k.pelajaran) + '</p>', ' full']);

    var tombolDetail = '';
    if (k.youtubeUrl) {
      tombolDetail = '<div class="rise" style="--d:.21s;margin-top:1.2rem"><a class="btn glass-bubble" href="' + esc(k.youtubeUrl) + '" target="_blank" rel="noopener">' + ikon('youtube') + 'Tonton Sekarang</a></div>';
    } else if (k.linkLive) {
      tombolDetail = '<div class="rise" style="--d:.21s;margin-top:1.2rem"><a class="btn glass-bubble" href="' + esc(k.linkLive) + '" target="_blank" rel="noopener">' + ikon('globe') + esc(k.linkLabel || 'Kunjungi Website') + '</a></div>';
    }

    mainEl.innerHTML =
      '<section class="case-hero" id="top"><div class="wrap"><a class="back rise" href="index.html#karya">' + ikon('panah') + '<span>Semua karya</span></a>' +
        '<h1 class="rise" style="--d:.05s" data-bagian="teks">' + miring(k.judul) + '</h1>' +
        '<ul class="case-meta rise" style="--d:.12s" aria-label="Fakta proyek">' + fakta.map(function (f) { return '<li class="pill" data-bagian="panel">' + esc(f) + '</li>'; }).join('') + '</ul>' +
        '<p class="case-summary rise" style="--d:.18s">' + esc(k.ringkas) + '</p>' +
        tombolDetail +
        '<div class="case-cover rise di-utama" style="--d:.24s" data-bagian="utama">' + obj(lanjut && lanjut !== k ? lanjut.objek : '', 'float side', '160px') + sampul(k).replace('loading="lazy"', 'loading="eager"') + obj(k.objek, 'float main', '256px') + '</div>' +
      '</div></section>' +
      '<div class="wrap case-body"><aside class="case-nav" aria-label="Di halaman ini">' + blok.slice(0, 4).map(function (b) { return '<a href="#' + b[0] + '">' + b[1] + '</a>'; }).join('') +
        '<dl><div><dt>Kategori / Sekolah</dt><dd>' + esc(k.klien) + '</dd></div><div><dt>Peran</dt><dd>' + esc(k.peran) + '</dd></div><div><dt>Waktu</dt><dd>' + esc(k.tahun) + '</dd></div></dl></aside>' +
        '<article class="case-article">' + blok.map(function (b, j) { return '<section class="block' + b[3] + '" aria-labelledby="' + b[0] + '"><h2 id="' + b[0] + '">' + b[1] + '</h2>' + b[2] + '</section>' + (j < 2 ? fig(as[j]) : ''); }).join('') + '</article></div>' +
      (lanjut && lanjut !== k ? '<div class="wrap" style="padding-bottom:var(--sp-tight)"><a class="next-case glass-bubble" href="' + urlKarya(lanjut) + '"><small>Karya berikutnya</small><span>' + esc(polos(lanjut.judul)) + ikon('panah') + '</span></a></div>' : '');
  }

  // ---------- Media Sosial + Komentar Otomatis + Footer + Kembali ke Atas ----------
  function akhir() {
    var akhirEl = $('#akhir');
    if (!akhirEl) return;

    var sos = D.sosial || [];
    var STORAGE_KEY = 'portofolio_insanin_komentar_v1';

    function ambilKomentar() {
      var bawaan = Array.isArray(D.komentarAwal) ? D.komentarAwal.slice() : [];
      try {
        var tersimpan = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (Array.isArray(tersimpan) && tersimpan.length) {
          return tersimpan.concat(bawaan);
        }
      } catch (e) {}
      return bawaan;
    }

    function simpanKomentarBaru(item) {
      try {
        var lama = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (!Array.isArray(lama)) lama = [];
        lama.unshift(item);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lama));
      } catch (e) {}
    }

    function formatWaktuSekarang() {
      var d = new Date();
      var bln = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      var jam = String(d.getHours()).padStart(2, '0');
      var mnt = String(d.getMinutes()).padStart(2, '0');
      return d.getDate() + ' ' + bln[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + jam + ':' + mnt;
    }

    function renderDaftarKomentar() {
      var wadah = $('#daftar-komentar');
      if (!wadah) return;
      var list = ambilKomentar();
      if (!list.length) {
        wadah.innerHTML = '<p style="opacity:.7;font-size:.92rem;text-align:center;margin:0">Belum ada komentar. Jadilah yang pertama menulis komentar!</p>';
        return;
      }
      wadah.innerHTML = list.map(function (km) {
        var inisial = (km.nama || 'P').trim().charAt(0).toUpperCase();
        return '<article style="padding:1rem 1.15rem;border-radius:16px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.16);text-align:left">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:.75rem;margin-bottom:.45rem">' +
            '<div style="display:flex;align-items:center;gap:.6rem">' +
              '<span style="width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:700;font-size:.82rem;background:var(--tema-aksen, #b85c38);color:#fff">' + esc(inisial) + '</span>' +
              '<strong style="font-size:.95rem">' + esc(km.nama) + '</strong>' +
            '</div>' +
            '<span style="font-size:.78rem;opacity:.68">' + esc(km.waktu || 'Baru saja') + '</span>' +
          '</div>' +
          '<p style="margin:0;font-size:.93rem;line-height:1.55;opacity:.92;white-space:pre-line">' + esc(km.isi) + '</p>' +
        '</article>';
      }).join('');
    }

    var barSosmed = sos.map(function (s) {
      var ext = /^http/.test(s.url) ? ' target="_blank" rel="noopener"' : '';
      return '<a class="btn ghost glass-bubble" href="' + esc(s.url) + '"' + ext + ' aria-label="' + esc(s.nama) + '" style="display:inline-flex;align-items:center;gap:.5rem">' +
        ikon(s.ikon) + '<span>' + esc(s.nama) + '</span>' +
      '</a>';
    }).join('');

    akhirEl.outerHTML =
      '<section class="cta" id="kontak" aria-labelledby="cta-h"><div class="wrap cta-inner">' + obj('img/objek/envelope.webp', 'float o-envelope', '136px') + obj('img/objek/paperplane.webp', 'float o-plane', '168px') +
        '<h2 id="cta-h" data-bagian="teks">' + miring(D.judulAjak) + '</h2><p>' + esc(D.ketAjak) + '</p>' +

        '<div style="margin-top:1.75rem">' +
          '<p class="label" style="margin-bottom:.85rem">/ Media Sosial & Komentar</p>' +
          '<div class="hero-cta" style="justify-content:center;flex-wrap:wrap;gap:.75rem">' +
            barSosmed +
          '</div>' +
        '</div>' +

        '<div class="contact-box" id="komentar" data-bagian="panel">' +
          '<div class="contact-head">' +
            '<h3>KOMENTAR</h3>' +
            '<span class="contact-star" aria-hidden="true">' + ikon('komentar') + '</span>' +
          '</div>' +
          '<p style="margin:0 0 1.25rem;font-size:.9rem;opacity:.85;display:flex;align-items:center;gap:.45rem">' +
            '<span style="display:inline-flex;width:16px;height:16px">' + ikon('komentar') + '</span>' +
            '<span>Tulis komentar kamu dan akan langsung tampil otomatis di bawah.</span>' +
          '</p>' +
          '<form id="formKomentar" class="contact-form">' +
            '<div class="field-group">' +
              '<label for="km-nama">NAMA KAMU</label>' +
              '<input type="text" id="km-nama" name="name" placeholder="Masukkan nama kamu" required>' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="km-isi">KOMENTAR</label>' +
              '<textarea id="km-isi" name="comment" rows="3" placeholder="Tuliskan komentar, masukan, atau saran kamu..." required></textarea>' +
            '</div>' +
            '<button type="submit" id="km-btn" class="btn-kirim-pesan" data-bagian="utama">' +
              '<span id="km-btn-text">KIRIM KOMENTAR</span>' +
              '<span aria-hidden="true">↗</span>' +
            '</button>' +
            '<p class="contact-note" id="km-status">Komentar yang dikirim akan otomatis muncul di daftar komentar di bawah.</p>' +
          '</form>' +

          '<div style="margin-top:1.75rem;padding-top:1.4rem;border-top:1px solid rgba(128,128,128,.2)">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem">' +
              '<strong style="font-size:.85rem;letter-spacing:.06em;text-transform:uppercase;opacity:.8">Komentar Masuk</strong>' +
              '<span id="jumlah-komentar" style="font-size:.82rem;opacity:.7"></span>' +
            '</div>' +
            '<div id="daftar-komentar" style="display:flex;flex-direction:column;gap:.85rem"></div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +
      '<footer class="foot" data-bagian="nav"><div class="wrap"><div class="foot-row"><ul>' +
        '<li><a href="index.html#tentang">Tentang</a></li>' +
        '<li><a href="index.html#pendidikan">Pendidikan</a></li>' +
        '<li><a href="index.html#skill">Skill</a></li>' +
        '<li><a href="index.html#karya">Karya</a></li>' +
        '<li><a href="index.html#belajar">Cara Belajar</a></li>' +
        '<li><a href="index.html#komentar">Komentar</a></li>' +
        sos.filter(function (s) { return /^http/.test(s.url); }).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.nama) + '</a></li>'; }).join('') +
        '</ul>' +
        '<div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">' +
          '<button type="button" id="btnBackToTop" class="btn ghost glass-bubble btn-sm" style="display:inline-flex;align-items:center;gap:.4rem;cursor:pointer" aria-label="Kembali ke atas">' + ikon('panahAtas') + '<span>Kembali ke Atas</span></button>' +
          '<small>© ' + new Date().getFullYear() + ' <span data-tema-nama>' + esc(NAMA) + '</span></small>' +
        '</div></div>' +
        '<p class="kredit">Template oleh <a href="https://malikisaputra.biz.id" target="_blank" rel="noopener">@malikisaputra</a> · Maliki Saputra</p></div>' +
        '<p class="giant" aria-hidden="true">' + esc(D.namaRaksasa || 'Portofolio') + '</p></footer>';

    renderDaftarKomentar();
    var jmlEl = $('#jumlah-komentar');
    if (jmlEl) jmlEl.textContent = ambilKomentar().length + ' komentar';

    var formKomentar = $('#formKomentar');
    if (formKomentar) {
      formKomentar.addEventListener('submit', function (e) {
        e.preventDefault();
        var inputNama = $('#km-nama');
        var inputIsi = $('#km-isi');
        var st = $('#km-status');
        var namaVal = (inputNama.value || '').trim();
        var isiVal = (inputIsi.value || '').trim();
        if (!namaVal || !isiVal) return;

        simpanKomentarBaru({
          nama: namaVal,
          waktu: formatWaktuSekarang(),
          isi: isiVal
        });

        inputIsi.value = '';
        renderDaftarKomentar();
        if (jmlEl) jmlEl.textContent = ambilKomentar().length + ' komentar';
        if (st) st.textContent = 'Terima kasih, ' + namaVal + '! Komentar kamu sudah berhasil masuk di bawah.';
      });
    }

    var btnTop = $('#btnBackToTop');
    if (btnTop) {
      btnTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // ---------- Interactive Liquid Glass Bubble (Hover + Tekan-Tahan-Geser di Menu) ----------
  
// ---------- Interactive Liquid Glass Bubble ----------
function pasangGlassBubble() {
  var selector = '.btn, .nav a, .nav button, .mode-btn, .pill, .chip, .socials a, .back, .next-case, .case-nav a, .tag';

  var nav = $('.nav');
  var drag = false;
  var moved = false;
  var startX = 0;
  var startY = 0;
  var activeTarget = null;
  var suppressClick = false;
  var clickTimer = null;

  // Efek pantulan cahaya
  function updateBubble(el, x, y) {
    if (!el) return;

    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;

    var px = ((x - r.left) / r.width) * 100;
    var py = ((y - r.top) / r.height) * 100;

    el.style.setProperty('--bx', px + '%');
    el.style.setProperty('--by', py + '%');
    el.style.setProperty('--tx', ((px / 100 - .5) * 6) + 'px');
    el.style.setProperty('--ty', ((py / 100 - .5) * 5) + 'px');

    el.classList.add('bubble-active');
  }

  function resetBubble(el) {
    if (!el) return;
    el.classList.remove('bubble-active');
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
  }

  // Buat bubble navigasi
  if (!nav) return;

  nav.style.position = 'relative';
  nav.style.touchAction = 'pan-y';

  var navBubble = nav.querySelector('.nav-sliding-bubble');

  if (!navBubble) {
    navBubble = document.createElement('span');
    navBubble.className = 'nav-sliding-bubble';
    navBubble.setAttribute('aria-hidden', 'true');
    nav.insertBefore(navBubble, nav.firstChild);
  }

  Object.assign(navBubble.style, {
    position: 'absolute',
    top: '0',
    left: '0',
    pointerEvents: 'none',
    zIndex: '1',
    opacity: '0',
    willChange: 'transform, width, height'
  });

  var items = function () {
    return Array.from(nav.querySelectorAll('a, button'))
      .filter(function (el) {
        return !el.disabled && el.getClientRects().length > 0;
      });
  };

  // Posisi bubble mengikuti item
  function moveToItem(target, scale) {
    if (!target) return;

    var nr = nav.getBoundingClientRect();
    var tr = target.getBoundingClientRect();

    navBubble.style.transition =
      'transform .32s cubic-bezier(.22,1,.36,1), ' +
      'width .32s cubic-bezier(.22,1,.36,1), ' +
      'height .32s cubic-bezier(.22,1,.36,1), ' +
      'opacity .2s ease';

    navBubble.style.width = tr.width + 'px';
    navBubble.style.height = tr.height + 'px';

    navBubble.style.transform =
      'translate3d(' +
      (tr.left - nr.left) + 'px,' +
      (tr.top - nr.top) + 'px,0) scale(' +
      (scale || 1) + ')';

    navBubble.style.opacity = '1';
  }

  // Mencari menu berdasarkan posisi jari
  function nearestItem(x) {
    var list = items();
    if (!list.length) return null;

    var closest = null;
    var minDistance = Infinity;

    list.forEach(function (el) {
      var r = el.getBoundingClientRect();

      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;

      var distance = Math.sqrt(
        Math.pow(x - cx, 2) +
        Math.pow(cy - (startY), 2)
      );

      if (distance < minDistance) {
        minDistance = distance;
        closest = el;
      }
    });

    return closest;
  }

  // Bubble mengikuti jari secara langsung
  function followPointer(x, target) {
    if (!target) return;

    var nr = nav.getBoundingClientRect();
    var tr = target.getBoundingClientRect();

    var w = tr.width;
    var h = tr.height;

    var minX = 3;
    var maxX = Math.max(minX, nr.width - w - 3);

    var posX = Math.max(
      minX,
      Math.min(maxX, x - nr.left - w / 2)
    );

    var posY = tr.top - nr.top;

    navBubble.style.transition =
      'width .12s ease, height .12s ease, opacity .12s ease';

    navBubble.style.width = w + 'px';
    navBubble.style.height = h + 'px';

    navBubble.style.transform =
      'translate3d(' +
      posX + 'px,' +
      posY + 'px,0) scale(1.06)';

    navBubble.style.opacity = '1';
  }

  // Hover biasa
  document.addEventListener('pointermove', function (e) {
    if (drag) return;

    var el = e.target.closest(selector);
    if (el) {
      updateBubble(el, e.clientX, e.clientY);
    }
  }, { passive: true });

  document.addEventListener('pointerout', function (e) {
    var el = e.target.closest(selector);

    if (el && (!e.relatedTarget || !el.contains(e.relatedTarget))) {
      resetBubble(el);
    }
  }, { passive: true });

  // Hover navbar
  nav.addEventListener('pointerover', function (e) {
    if (drag) return;

    var target = e.target.closest('a, button');
    if (target && nav.contains(target)) {
      moveToItem(target, 1);
    }
  });

  nav.addEventListener('pointerleave', function () {
    if (!drag) {
      navBubble.style.opacity = '0';
    }
  });

  // MULAI DRAG
  nav.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;

    var target = e.target.closest('a, button');

    if (!target || !nav.contains(target)) return;

    drag = true;
    moved = false;

    startX = e.clientX;
    startY = e.clientY;

    activeTarget = target;

    clearTimeout(clickTimer);

    e.preventDefault();

    target.focus({ preventScroll: true });

    moveToItem(target, 1.06);
  });

  // GERAKKAN BUBBLE
  document.addEventListener('pointermove', function (e) {
    if (!drag) return;

    if (Math.abs(e.clientX - startX) > 7 ||
        Math.abs(e.clientY - startY) > 7) {
      moved = true;
    }

    var target = nearestItem(e.clientX);

    if (target) {
      activeTarget = target;

      followPointer(e.clientX, target);
    }

    e.preventDefault();
  }, { passive: false });

  // CEGAH KLIK ASLI BROWSER SETELAH DRAG
  document.addEventListener('click', function (e) {
    if (!suppressClick || !e.isTrusted) return;

    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();

    suppressClick = false;
    clearTimeout(clickTimer);
  }, true);

  // LEPAS JARI / MOUSE
  function endDrag(e) {
    if (!drag) return;

    drag = false;

    var target = activeTarget;
    var wasMoved = moved;

    activeTarget = null;

    if (!target) {
      navBubble.style.opacity = '0';
      return;
    }

    moveToItem(target, 1);

    // Aktifkan target yang benar
    suppressClick = true;

    clearTimeout(clickTimer);

    clickTimer = setTimeout(function () {
      suppressClick = false;
    }, 700);

    // Klik manual untuk mencegah klik pada menu awal
    target.click();

    if (wasMoved) {
      navBubble.style.opacity = '1';
    }
  }

  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);

  // Bersihkan saat jendela kehilangan fokus
  window.addEventListener('blur', function () {
    drag = false;
    moved = false;
    activeTarget = null;
    navBubble.style.opacity = '0';
    suppressClick = false;
    clearTimeout(clickTimer);
  });
}

  // ---------- Gerak ----------
  function gerak() {
    var mo = html.classList.contains('mo');
    var antre = '.shelf-head,.shelf-grid .thing,.statement-grid .chip,.steps .step,.numbers-head,.numbers-list .num,.works .work,.school-card,.skill-card,.about-grid > *,.xp li,.case-body .block,.case-nav,.stats .stat,.scope li,.next-case'.split(',');
    var judul = ['main .h2', '.cta h2', '.num .val', '.margin-fig b', '.lesson', '.hallo', '.label:not(.rise)'];
    var benda = ['.section .obj.float', '.cta .obj.float'];
    if (mo) {
      var nk = 0;
      $$('.hero h1 .rise').forEach(function (sp) {
        var ws = sp.textContent.split(/(\s+)/); sp.textContent = '';
        ws.forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) { sp.append(w); return; } var k = document.createElement('span'); k.className = 'kt'; k.textContent = w; k.style.setProperty('--kd', (nk++ * .07).toFixed(2) + 's'); sp.append(k); });
      });
      var io = new IntersectionObserver(function (es) {
        es.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; })
          .sort(function (a, b) { var r = a.getBoundingClientRect(), s = b.getBoundingClientRect(); return r.top - s.top || r.left - s.left; })
          .forEach(function (t, n) { t.style.setProperty('--rv-d', Math.min(n, 8) * .06 + 's'); t.classList.add('in'); io.unobserve(t); });
      }, { rootMargin: '0px 0px -10% 0px', threshold: .08 });
      $$('.rise').forEach(function (t) { io.observe(t); });
      $$(antre.concat(benda).join(',')).forEach(function (t) { io.observe(t); });
      var grup = new Map();
      $$(judul.join(',')).forEach(function (e) { var p = e.parentElement || e; grup.set(p, (grup.get(p) || []).concat(e)); });
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (r) { if (!r.isIntersecting) return; (grup.get(r.target) || []).forEach(function (e, n) { e.style.setProperty('--rv-d', n * .08 + 's'); e.classList.add('in'); }); io2.unobserve(r.target); });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
      grup.forEach(function (_, p) { io2.observe(p); });
    }
    var kata = $$('[data-words]').map(function (el) {
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (tw.nextNode()) nodes.push(tw.currentNode);
      nodes.forEach(function (n) {
        var f = document.createDocumentFragment();
        (n.textContent || '').split(/(\s+)/).forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { var s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); } });
        n.replaceWith(f);
      });
      el.classList.add('words'); return { el: el, w: $$('.w', el), lit: -1 };
    });
    var top = $('.top'), y0 = scrollY, tunggu = false;
    function gulir() {
      if (tunggu) return; tunggu = true;
      requestAnimationFrame(function () {
        tunggu = false; var h = innerHeight;
        kata.forEach(function (k) {
          var r = k.el.getBoundingClientRect(), p = Math.min(1, Math.max(0, (h * .85 - r.top) / (r.height + h * .4))), n = REDUKSI ? k.w.length : Math.round(p * k.w.length);
          if (n !== k.lit) { k.w.forEach(function (e, i) { e.classList.toggle('on', i < n); }); k.lit = n; }
        });
        if (top) { var y = scrollY, lewat = y > 160; top.classList.toggle('pinned', lewat); top.classList.toggle('away', lewat && y > y0 + 2 && !top.contains(document.activeElement)); if (y < y0 - 2 || !lewat) top.classList.remove('away'); y0 = y; }
      });
    }
    addEventListener('scroll', gulir, { passive: true }); addEventListener('resize', gulir, { passive: true }); gulir();
    if (!REDUKSI && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      $$('.hero, .case-hero').forEach(function (z) {
        var os = $$('.obj', z).map(function (e, i) { return { el: e, k: (i % 2 ? -1 : 1) * (10 + i % 3 * 6) }; });
        if (!os.length) return;
        var tx = 0, ty = 0, x = 0, y = 0, raf = 0;
        function langkah() { x += (tx - x) * .08; y += (ty - y) * .08; os.forEach(function (o) { o.el.style.translate = (x * o.k).toFixed(2) + 'px ' + (y * o.k).toFixed(2) + 'px'; }); raf = Math.abs(tx - x) + Math.abs(ty - y) > .001 ? requestAnimationFrame(langkah) : 0; }
        z.addEventListener('pointermove', function (e) { var r = z.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; raf = raf || requestAnimationFrame(langkah); });
        z.addEventListener('pointerleave', function () { tx = 0; ty = 0; raf = raf || requestAnimationFrame(langkah); });
      });
    }
    html.classList.add('mo-ready');
  }

  // ---------- Mode terang/gelap ----------
  function pasangMode() {
    var b = $('#gantiMode'); if (!b) return;
    b.addEventListener('click', function () {
      var m = html.getAttribute('data-mode') === 'gelap' ? 'terang' : 'gelap';
      html.setAttribute('data-mode', m); try { localStorage.setItem('portofolio.mode', m); } catch (e) {}
    });
  }

  // ---------- Tema ----------
  var FONT_OK = ['Plus Jakarta Sans', 'Inter', 'Poppins', 'DM Sans', 'Space Grotesk', 'Nunito'];
  function terapkanTema(t) {
    var st = html.style;
    if (t.utama) st.setProperty('--tema-utama', t.utama);
    if (t.aksen) st.setProperty('--tema-aksen', t.aksen);
    if (t.radius != null) st.setProperty('--tema-radius', typeof t.radius === 'number' ? t.radius + 'px' : t.radius);
    if (t.font) {
      var f = String(t.font).split(',')[0].replace(/["']/g, '').trim();
      st.setProperty('--tema-font', '"' + f + '", system-ui, sans-serif');
      var l = $('#fontTema'); if (l && FONT_OK.indexOf(f) >= 0) l.href = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + ':wght@300;400;500;600;700&display=swap';
    }
    if (t.mode) html.setAttribute('data-mode', t.mode === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'gelap' : 'terang') : t.mode);
    if (t.bagian) terapkanBagian(t.bagian);
    if (t.nama) { NAMA = t.nama; isiNama(); }
    setTimeout(hitungTeksBagian, 0);
  }
  function isiNama() { $$('[data-tema-nama]').forEach(function (e) { e.textContent = NAMA; }); if (!/karya\.html/.test(location.pathname)) document.title = NAMA + ' — ' + polos(D.peran); }
  window.addEventListener('message', function (e) { if (e.data && e.data.tipe === 'tema') terapkanTema(e.data); });

  var NAMA_BAGIAN = { nav: 'Navigasi', latar: 'Latar', panel: 'Panel', utama: 'Warna utama', aksen: 'Aksen', teks: 'Teks' };
  var BAGIAN = ['latar', 'panel', 'nav', 'teks'];
  function warnaNyata(v) {
    var p = document.createElement('i'); p.style.cssText = 'position:absolute;width:0;height:0;background:var(' + v + ')';
    document.body.appendChild(p); var c = getComputedStyle(p).backgroundColor; p.remove();
    var m = (c.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
    if (/^color\(srgb/.test(c)) m = m.map(function (x) { return x * 255; });
    return m.slice(0, 3);
  }
  function terang(v) {
    var l = warnaNyata(v).map(function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return (0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]) > 0.4;
  }
  function hitungTeksBagian() {
    var st = html.style, u = terang('--tema-utama');
    st.setProperty('--tema-nav-teks', terang('--tema-nav') ? '#141712' : '#ffffff');
    st.setProperty('--tema-utama-teks', u ? '#141712' : '#ffffff');
    st.setProperty('--tema-utama-lawan', u ? '#fafbf8' : '#141712');
  }
  function terapkanBagian(bg) {
    var st = html.style;
    BAGIAN.forEach(function (k) { if (bg[k] === undefined) return; if (bg[k]) st.setProperty('--tema-' + k, bg[k]); else st.removeProperty('--tema-' + k); });
  }
  function sorot(b) {
    $$('[data-sorot]').forEach(function (e) { e.removeAttribute('data-sorot'); });
    $$('.label-sorot').forEach(function (e) { e.remove(); });
    if (!b) return;
    $$('[data-bagian="' + b + '"]').forEach(function (e) {
      e.setAttribute('data-sorot', '');
      var r = e.getBoundingClientRect(); if (!r.width || !r.height) return;
      var lb = document.createElement('span'); lb.className = 'label-sorot'; lb.textContent = NAMA_BAGIAN[b] || b;
      lb.style.left = Math.max(2, r.left + 4) + 'px'; lb.style.top = Math.max(2, r.top + 4) + 'px';
      document.body.appendChild(lb);
    });
  }
  var modePilih = false, hoverEl = null;
  function bagianDari(t) { return t && t.closest ? t.closest('[data-bagian]') : null; }
  function setPilih(on) {
    modePilih = !!on; html.classList.toggle('mode-pilih', modePilih);
    if (!modePilih && hoverEl) { hoverEl.removeAttribute('data-pilih-hover'); hoverEl = null; }
  }
  ['click', 'pointerdown', 'mousedown', 'touchstart', 'submit', 'keydown'].forEach(function (tipe) {
    document.addEventListener(tipe, function (e) {
      if (!modePilih) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      if (tipe === 'click') { var el = bagianDari(e.target); if (el) parent.postMessage({ tipe: 'bagian-dipilih', bagian: el.getAttribute('data-bagian') }, '*'); }
    }, { capture: true, passive: false });
  });
  document.addEventListener('mouseover', function (e) {
    if (!modePilih) return; var el = bagianDari(e.target);
    if (hoverEl && hoverEl !== el) hoverEl.removeAttribute('data-pilih-hover');
    hoverEl = el; if (el) el.setAttribute('data-pilih-hover', '');
  }, true);
  window.addEventListener('message', function (e) {
    var d = e.data; if (!d) return;
    if (d.tipe === 'sorot') sorot(d.bagian || null);
    else if (d.tipe === 'mode-pilih') setPilih(d.aktif);
  });
  new MutationObserver(hitungTeksBagian).observe(html, { attributes: true, attributeFilter: ['data-mode'] });

  // ---------- Mulai ----------
  var ikonFav = document.querySelector('link[rel=icon]'); if (ikonFav && D.logo) ikonFav.href = D.logo;
  if ($('#logo') && D.logo) $('#logo').src = D.logo;
  if (D.og) { var og = document.createElement('meta'); og.setAttribute('property', 'og:image'); og.content = D.og; document.head.appendChild(og); }
  if (/karya\.html/.test(location.pathname)) detail(); else beranda();
  akhir();
  pasangModalSertifikat();
  isiNama(); hitungTeksBagian(); pasangMode(); pasangGlassBubble(); gerak();
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
})();

pasangGlassBubble();
gerak();