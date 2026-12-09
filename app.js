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
    unduh: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    laptop: '<rect width="18" height="12" x="3" y="4" rx="2"/><line x1="2" x2="22" y1="20" y2="20"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    medal: '<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>',
    mata: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    tutup: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<line x1="4" x2="20" y1="7" y2="7"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="17" y2="17"/>',
    komentar: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'
  };
  function ikon(n) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IK[n] || IK.bintang) + '</svg>'; }
  function obj(src, cls, uk) { return src ? '<span class="obj ' + (cls || '') + '" aria-hidden="true"><img src="' + esc(src) + '" alt="" sizes="' + (uk || '200px') + '" loading="lazy" decoding="async"></span>' : ''; }

  function sampul(k) {
    if (Array.isArray(k.galeri) && k.galeri.length > 1) {
      var slides = k.galeri.map(function (item, idx) {
        if (item.tipe === 'video') {
          return '<div class="karya-slide" style="flex:0 0 100%;width:100%;scroll-snap-align:start;position:relative">' +
            '<video src="' + esc(item.src) + '" poster="' + esc(item.poster || k.sampul) + '" muted loop playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit"></video>' +
            '<span style="position:absolute;top:10px;left:10px;background:rgba(20,23,18,.78);color:#fff;font-size:11px;font-weight:700;padding:4px 9px;border-radius:999px;backdrop-filter:blur(6px)">▶ Slide 1: Video</span>' +
          '</div>';
        }
        return '<div class="karya-slide" style="flex:0 0 100%;width:100%;scroll-snap-align:start;position:relative">' +
          '<img src="' + esc(item.src) + '" alt="' + esc(item.alt || polos(k.judul)) + '" width="900" height="600" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">' +
          '<span style="position:absolute;top:10px;left:10px;background:rgba(20,23,18,.78);color:#fff;font-size:11px;font-weight:700;padding:4px 9px;border-radius:999px;backdrop-filter:blur(6px)">🖼 Slide ' + (idx + 1) + ': Foto</span>' +
        '</div>';
      }).join('');

      return '<div class="cover gambar karya-slider-wrap" style="position:relative">' +
        '<div class="karya-slider-track" style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch;border-radius:inherit">' +
          slides +
        '</div>' +
        '<button type="button" class="slider-nav prev" aria-label="Slide sebelumnya" style="position:absolute;left:8px;top:50%;transform:translateY(-50%);z-index:5;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.6);background:rgba(28,22,19,.72);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700">‹</button>' +
        '<button type="button" class="slider-nav next" aria-label="Slide berikutnya" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);z-index:5;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.6);background:rgba(28,22,19,.72);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700">›</button>' +
      '</div>';
    }
    return '<div class="cover gambar"><img src="' + esc(k.sampul) + '" alt="Sampul karya: ' + esc(polos(k.judul)) + '" width="900" height="600" loading="lazy"></div>';
  }

  function urlKarya(k) { return 'karya.html?id=' + encodeURIComponent(k.id); }
  var karya = D.karya || [];
  var unggulan = karya.filter(function (k) { return k.unggulan; });

  // ---------- Fitur Responsif Mobile (Nama Ringkas & Hamburger Menu Garis 3) ----------
  function pasangNavMobile() {
    if (!$('#style-nav-mobile')) {
      var st = document.createElement('style');
      st.id = 'style-nav-mobile';
      st.textContent =
        '.mobile-menu-toggle { display: none; }' +
        '.mobile-drawer { display: none; }' +
        '@media (max-width: 860px) {' +
          '.top { padding-left: 14px !important; padding-right: 14px !important; }' +
          '.top > .wrap, .top .top-inner, .top-row { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 10px !important; width: 100% !important; }' +
          '.top .nav { display: none !important; }' +
          '.mobile-menu-toggle {' +
            'display: inline-flex !important; align-items: center; justify-content: center;' +
            'width: 42px; height: 42px; border-radius: 999px;' +
            'border: 1px solid rgba(128,128,128,.24);' +
            'background: var(--tema-panel, rgba(255,255,255,.85));' +
            'color: inherit; cursor: pointer; flex-shrink: 0;' +
            'backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);' +
            'box-shadow: 0 4px 14px rgba(0,0,0,.06);' +
            'margin-left: auto;' +
          '}' +
          '.mobile-menu-toggle svg { width: 20px; height: 20px; }' +
          '.mobile-drawer {' +
            'position: fixed; top: 72px; right: 14px; left: 14px; z-index: 9990;' +
            'border-radius: 22px; padding: 14px;' +
            'background: var(--tema-panel, rgba(255,255,255,.96));' +
            'color: var(--tema-teks, #141712);' +
            'border: 1px solid rgba(128,128,128,.22);' +
            'box-shadow: 0 20px 48px rgba(0,0,0,.22);' +
            'backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);' +
            'flex-direction: column; gap: 6px;' +
          '}' +
          '.mobile-drawer.open { display: flex !important; }' +
          '.mobile-drawer a, .mobile-drawer button {' +
            'display: flex; align-items: center; justify-content: space-between;' +
            'width: 100%; padding: 11px 14px; border-radius: 14px;' +
            'font-size: .95rem; font-weight: 600; text-decoration: none;' +
            'color: inherit; background: transparent; border: none; cursor: pointer; text-align: left;' +
          '}' +
          '.mobile-drawer a:hover, .mobile-drawer button:hover { background: rgba(128,128,128,.1); }' +
          '.mobile-drawer .drawer-cta {' +
            'margin-top: 4px; justify-content: center;' +
            'background: var(--tema-aksen, #b85c38); color: #fff !important;' +
            'border-radius: 999px; padding: 12px 16px;' +
          '}' +
          '.mobile-drawer .drawer-divider { height: 1px; background: rgba(128,128,128,.16); margin: 4px 0; }' +
        '}';
      document.head.appendChild(st);
    }

    var topBar = $('.top');
    if (!topBar) return;
    var container = topBar.querySelector('.wrap') || topBar;
    var nav = $('.nav', topBar);

    if (!$('#btnHamburgerMobile', topBar)) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'btnHamburgerMobile';
      btn.className = 'mobile-menu-toggle glass-bubble';
      btn.setAttribute('aria-label', 'Buka menu navigasi');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = ikon('menu');
      container.appendChild(btn);

      var drawer = document.createElement('div');
      drawer.id = 'mobileNavDrawer';
      drawer.className = 'mobile-drawer';
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-label', 'Menu Navigasi');

      var linksHtml = '';
      if (nav) {
        $$('a', nav).forEach(function (a) {
          var isCta = a.classList.contains('btn') || a.classList.contains('active') || (/komentar/i.test(a.textContent) && a === $$('a', nav).slice(-1)[0]);
          if (!isCta) {
            linksHtml += '<a href="' + esc(a.getAttribute('href') || '#') + '">' + esc(a.textContent.trim()) + '</a>';
          }
        });
      }
      if (!linksHtml) {
        linksHtml =
          '<a href="index.html#tentang">Tentang</a>' +
          '<a href="index.html#pendidikan">Pendidikan</a>' +
          '<a href="index.html#skill">Skill</a>' +
          '<a href="index.html#karya">Karya</a>' +
          '<a href="index.html#belajar">Belajar</a>' +
          '<a href="index.html#organisasi">Organisasi</a>' +
          '<a href="index.html#prestasi">Prestasi</a>';
      }

      drawer.innerHTML =
        linksHtml +
        '<div class="drawer-divider"></div>' +
        '<button type="button" id="drawerToggleMode"><span>Ganti Tema (Terang / Gelap)</span><span>◐</span></button>' +
        '<a href="index.html#komentar" class="drawer-cta">Komentar</a>';

      document.body.appendChild(drawer);

      function setDrawer(buka) {
        drawer.classList.toggle('open', buka);
        btn.setAttribute('aria-expanded', buka ? 'true' : 'false');
        btn.innerHTML = buka ? ikon('tutup') : ikon('menu');
      }

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setDrawer(!drawer.classList.contains('open'));
      });

      $('#drawerToggleMode', drawer).addEventListener('click', function () {
        var tombolModeUtama = $('#gantiMode');
        if (tombolModeUtama) {
          tombolModeUtama.click();
        } else {
          var m = html.getAttribute('data-mode') === 'gelap' ? 'terang' : 'gelap';
          html.setAttribute('data-mode', m);
          try { localStorage.setItem('portofolio.mode', m); } catch (err) {}
        }
        setDrawer(false);
      });

      $$('a', drawer).forEach(function (link) {
        link.addEventListener('click', function () {
          setDrawer(false);
        });
      });

      document.addEventListener('click', function (e) {
        if (drawer.classList.contains('open') && !drawer.contains(e.target) && !btn.contains(e.target)) {
          setDrawer(false);
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 860 && drawer.classList.contains('open')) {
          setDrawer(false);
        }
      });
    }
  }

  // ---------- Fitur Unduh CV (Semua Data Portofolio kecuali Komentar) ----------
  function unduhCV() {
    var fotoAbs = '';
    try { fotoAbs = new URL(D.foto || 'img/foto-profill.jpg', location.href).href; } catch (e) { fotoAbs = D.foto || ''; }

    var dataPribadiHtml = (D.dataPribadi || []).map(function (item) {
      return '<tr><td style="padding:3px 12px 3px 0;color:#555;width:175px">' + esc(item.label) + '</td><td style="padding:3px 0;font-weight:600">: ' + esc(item.nilai) + '</td></tr>';
    }).join('');

    var pendidikanHtml = (D.sekolah || []).map(function (s) {
      return '<div style="margin-bottom:10px">' +
        '<div style="display:flex;justify-content:space-between;font-weight:700;font-size:13px"><span>' + esc(s.nama) + '</span><span style="color:#8b4513">' + esc(s.tahun) + '</span></div>' +
        '<div style="font-size:12px;color:#333;font-weight:600">' + esc(s.jurusan) + '</div>' +
        '<div style="font-size:11.5px;color:#555;margin-top:2px">' + esc(s.catatan) + '</div>' +
      '</div>';
    }).join('');

    var organisasiHtml = (D.jabatanOrganisasi || []).map(function (jb) {
      return '<li style="margin-bottom:6px">' +
        '<strong>' + esc(jb.jabatan) + '</strong> (' + esc(jb.status) + ')' +
        '<div style="font-size:11.5px;color:#555">' + esc(jb.tugas) + '</div>' +
      '</li>';
    }).join('');

    var prestasiHtml = (D.prestasi || []).map(function (pr) {
      return '<li style="margin-bottom:6px">' +
        '<strong>' + esc(pr.judul) + '</strong> — <span style="color:#8b4513;font-weight:600">' + esc(pr.peringkat) + '</span> (' + esc(pr.tanggal) + ')' +
        '<div style="font-size:11.5px;color:#555">' + esc(pr.penyelenggara) + ' · ' + esc(pr.catatan) + '</div>' +
      '</li>';
    }).join('');

    var skillHtml = (D.skill || []).map(function (sk) {
      return '<div style="margin-bottom:7px">' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600"><span>' + esc(sk.nama) + ' <span style="font-weight:400;color:#666">(' + esc(sk.kategori) + ')</span></span><span>' + esc(sk.persen) + '%</span></div>' +
        '<div style="width:100%;height:5px;background:#e6e2d8;border-radius:4px;overflow:hidden;margin-top:2px"><div style="width:' + esc(sk.persen) + '%;height:100%;background:#b85c38"></div></div>' +
      '</div>';
    }).join('');

    var bahasaHtml = (D.bahasa || []).map(function (bh) {
      return '<div style="margin-bottom:6px">' +
        '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600"><span>' + esc(bh.nama) + (bh.ket ? ' <span style="font-weight:400;color:#666">(' + esc(bh.ket) + ')</span>' : '') + '</span><span>' + esc(bh.persen) + '%</span></div>' +
        '<div style="width:100%;height:5px;background:#e6e2d8;border-radius:4px;overflow:hidden;margin-top:2px"><div style="width:' + esc(bh.persen) + '%;height:100%;background:#2f5d62"></div></div>' +
      '</div>';
    }).join('');

    var hobiHtml = (D.hobi || []).map(function (hb) {
      return '<span style="display:inline-block;padding:3px 9px;margin:2px 4px 2px 0;background:#f4efe6;border:1px solid #dfd7c8;border-radius:999px;font-size:11.5px;font-weight:500">' + esc(hb.nama) + '</span>';
    }).join('');

    var karyaHtml = (D.karya || []).map(function (k) {
      return '<li style="margin-bottom:6px">' +
        '<strong>' + esc(polos(k.judul)) + '</strong> <span style="color:#666;font-size:11.5px">(' + esc(k.tahun) + ' · ' + (k.tag || []).join(', ') + ')</span>' +
        '<div style="font-size:11.5px;color:#444">' + esc(k.ringkas) + '</div>' +
      '</li>';
    }).join('');

    var win = window.open('', '_blank', 'width=900,height=1050');
    if (!win) {
      alert('Izinkan pop-up pada browser untuk mengunduh / mencetak CV.');
      return;
    }

    var cvDoc =
      '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8">' +
      '<title>Curriculum Vitae — ' + esc(D.nama) + '</title>' +
      '<style>' +
        '@page { size: A4; margin: 14mm 16mm; }' +
        '* { box-sizing: border-box; }' +
        'body { font-family: "Plus Jakarta Sans", Arial, sans-serif; color: #1b1d19; margin: 0; padding: 24px; background: #f2efe9; line-height: 1.48; }' +
        '.toolbar { max-width: 800px; margin: 0 auto 14px; display: flex; justify-content: space-between; align-items: center; background: #1f221c; color: #fff; padding: 10px 16px; border-radius: 10px; }' +
        '.toolbar button { background: #b85c38; color: #fff; border: none; padding: 8px 16px; border-radius: 7px; font-weight: 700; cursor: pointer; font-size: 13px; }' +
        '.sheet { max-width: 800px; margin: 0 auto; background: #fff; padding: 32px 36px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,.08); }' +
        '.header { display: flex; gap: 20px; align-items: center; border-bottom: 2px solid #b85c38; padding-bottom: 16px; margin-bottom: 18px; }' +
        '.avatar { width: 92px; height: 112px; object-fit: cover; border-radius: 10px; border: 2px solid #e6dfd3; flex-shrink: 0; }' +
        'h1 { margin: 0; font-size: 22px; color: #141712; }' +
        '.sub { margin: 3px 0 8px; font-size: 13px; font-weight: 600; color: #b85c38; }' +
        '.kontak-bar { font-size: 11.5px; color: #444; display: flex; flex-wrap: wrap; gap: 8px 14px; }' +
        '.grid { display: grid; grid-template-columns: 1.35fr 1fr; gap: 24px; }' +
        'h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .07em; color: #b85c38; border-bottom: 1px solid #ece6da; padding-bottom: 4px; margin: 14px 0 9px; }' +
        'ul { margin: 0; padding-left: 16px; font-size: 12px; }' +
        'p { margin: 0 0 8px; font-size: 12px; color: #333; }' +
        '@media print { body { background: #fff; padding: 0; } .toolbar { display: none !important; } .sheet { box-shadow: none; padding: 0; max-width: 100%; } }' +
      '</style></head><body>' +
      '<div class="toolbar"><span>Pratinjau Curriculum Vitae (CV) — ' + esc(D.nama) + '</span><button onclick="window.print()">Simpan PDF / Cetak CV</button></div>' +
      '<div class="sheet">' +
        '<div class="header">' +
          '<img class="avatar" src="' + esc(fotoAbs) + '" alt="Foto ' + esc(D.nama) + '">' +
          '<div>' +
            '<h1>' + esc(D.nama) + '</h1>' +
            '<div class="sub">Siswi Kelas 11 PPLG / RPL — SMK Negeri 5 Malang · Sekretaris 1 PMR Wira</div>' +
            '<div class="kontak-bar">' +
              '<span>Domisili: ' + esc(D.kota) + '</span>' +
              '<span>Email: ' + esc(D.email) + '</span>' +
              '<span>Instagram: @myykuheno</span>' +
              '<span>GitHub: github.com/Insanin52010</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<h2>Profil Singkat</h2>' +
        '<p>' + esc((D.tentang || []).join(' ')) + '</p>' +

        '<div class="grid">' +
          '<div>' +
            '<h2>Detail Data Pribadi</h2>' +
            '<table style="font-size:12px;border-collapse:collapse;margin-bottom:8px">' + dataPribadiHtml + '</table>' +

            '<h2>Riwayat Pendidikan</h2>' +
            pendidikanHtml +

            '<h2>Pengalaman Berorganisasi</h2>' +
            '<ul>' + organisasiHtml + '</ul>' +

            '<h2>Prestasi & Sertifikasi Resmi</h2>' +
            '<ul>' + prestasiHtml + '</ul>' +

            '<h2>Karya & Proyek Unggulan</h2>' +
            '<ul>' + karyaHtml + '</ul>' +
          '</div>' +

          '<div>' +
            '<h2>Keahlian Pemrograman & Tools</h2>' +
            skillHtml +

            '<h2>Kemampuan Bahasa</h2>' +
            bahasaHtml +

            '<h2>Hobi & Minat</h2>' +
            '<div>' + hobiHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<script>window.onload = function(){ setTimeout(function(){ window.print(); }, 450); };<\/script>' +
      '</body></html>';

    win.document.open();
    win.document.write(cvDoc);
    win.document.close();
  }

  // ---------- Modal Preview Sertifikat & Pop-Up Lengkap Pengalaman Organisasi ----------
  function pasangModalSertifikat() {
    if (!$('#modalSertifikat')) {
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
            '<button type="button" id="tutupModalSert" aria-label="Tutup preview" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(128,128,128,.25);background:transparent;color:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0">' + ikon('tutup') + '</button>' +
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

      function tutupSert() {
        modal.style.opacity = '0';
        setTimeout(function () {
          modal.style.display = 'none';
          document.body.style.overflow = '';
        }, 220);
      }

      $('#tutupModalSert').addEventListener('click', tutupSert);
      $('#tutupModalSertBawah').addEventListener('click', tutupSert);
      modal.addEventListener('click', function (e) { if (e.target === modal) tutupSert(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.style.display === 'flex') tutupSert(); });
    }

    if (!$('#modalOrganisasi')) {
      var modalOrg = document.createElement('div');
      modalOrg.id = 'modalOrganisasi';
      modalOrg.setAttribute('role', 'dialog');
      modalOrg.setAttribute('aria-modal', 'true');
      modalOrg.setAttribute('aria-labelledby', 'modalOrgJudul');
      modalOrg.style.cssText = 'position:fixed;inset:0;z-index:9999;display:none;align-items:center;justify-content:center;padding:1.15rem;background:rgba(15,17,21,.84);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;transition:opacity .25s ease';
      modalOrg.innerHTML =
        '<div style="position:relative;width:100%;max-width:860px;max-height:92vh;overflow:auto;border-radius:22px;background:var(--tema-panel, #ffffff);color:var(--tema-teks, #141712);padding:1.4rem;box-shadow:0 24px 60px rgba(0,0,0,.4);border:1px solid rgba(128,128,128,.22)">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;margin-bottom:1rem">' +
            '<div>' +
              '<div style="display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;margin-bottom:.25rem">' +
                '<span id="modalOrgUrutan" style="font-size:.76rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--tema-aksen, #b85c38)"></span>' +
                '<span id="modalOrgStatus" style="font-size:.74rem;font-weight:600;padding:2px 9px;border-radius:999px;background:rgba(128,128,128,.14)"></span>' +
              '</div>' +
              '<h3 id="modalOrgJudul" style="margin:0;font-size:1.3rem;line-height:1.32"></h3>' +
              '<p id="modalOrgSub" style="margin:.3rem 0 0;font-size:.88rem;font-weight:600;opacity:.78"></p>' +
            '</div>' +
            '<button type="button" id="tutupModalOrg" aria-label="Tutup pop-up" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(128,128,128,.25);background:transparent;color:inherit;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0">' + ikon('tutup') + '</button>' +
          '</div>' +

          '<div id="modalOrgMediaBox" style="margin-bottom:1rem"></div>' +

          '<p id="modalOrgDesk" style="margin:0;font-size:.95rem;line-height:1.65;opacity:.92"></p>' +

          '<div id="modalOrgAlamatBox" style="margin-top:1rem;padding:.85rem 1rem;border-radius:14px;background:rgba(128,128,128,.08);border:1px solid rgba(128,128,128,.16);display:flex;align-items:flex-start;gap:.6rem;font-size:.88rem;line-height:1.5">' +
            '<span style="width:18px;height:18px;color:var(--tema-aksen, #b85c38);flex-shrink:0;margin-top:2px">' + ikon('pin') + '</span>' +
            '<span id="modalOrgAlamat"></span>' +
          '</div>' +

          '<div style="margin-top:1.25rem;display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap">' +
            '<div id="modalOrgLinks" style="display:flex;gap:.6rem;flex-wrap:wrap"></div>' +
            '<button type="button" id="tutupModalOrgBawah" class="btn ghost glass-bubble btn-sm" style="cursor:pointer">Tutup Pop-up</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modalOrg);

      function tutupOrg() {
        modalOrg.style.opacity = '0';
        setTimeout(function () {
          modalOrg.style.display = 'none';
          document.body.style.overflow = '';
        }, 220);
      }

      $('#tutupModalOrg').addEventListener('click', tutupOrg);
      $('#tutupModalOrgBawah').addEventListener('click', tutupOrg);
      modalOrg.addEventListener('click', function (e) { if (e.target === modalOrg) tutupOrg(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalOrg.style.display === 'flex') tutupOrg(); });
    }

    function bukaModalOrganisasi(idx) {
      var org = (D.organisasi || [])[idx];
      var modalOrg = $('#modalOrganisasi');
      if (!org || !modalOrg) return;

      $('#modalOrgUrutan').textContent = org.urutan || 'Pengalaman Organisasi';
      $('#modalOrgStatus').textContent = org.kehadiranFasilitator || '';
      $('#modalOrgJudul').textContent = org.judul || '';
      $('#modalOrgSub').textContent = (org.tempat || '') + (org.waktu ? ' · ' + org.waktu : '');
      $('#modalOrgDesk').textContent = org.deskripsi || '';

      var alamatBox = $('#modalOrgAlamatBox');
      if (org.alamat) {
        alamatBox.style.display = 'flex';
        $('#modalOrgAlamat').textContent = org.alamat;
      } else {
        alamatBox.style.display = 'none';
      }

      var mediaBox = $('#modalOrgMediaBox');
      if (Array.isArray(org.galeri) && org.galeri.length > 0) {
        var slidesHtml = org.galeri.map(function (sl) {
          var fitStyle = sl.contain ? 'object-fit:contain;background:#f4f1ea;padding:.5rem' : 'object-fit:cover';
          return '<div class="modal-org-slide" data-title="' + esc(sl.judulSlide || '') + '" data-ket="' + esc(sl.ketSlide || '') + '" style="flex:0 0 100%;width:100%;scroll-snap-align:start">' +
            '<img src="' + esc(sl.src) + '" alt="' + esc(sl.judulSlide || org.judul) + '" style="width:100%;max-height:52vh;display:block;' + fitStyle + '">' +
          '</div>';
        }).join('');

        var first = org.galeri[0];
        mediaBox.innerHTML =
          '<div style="position:relative;border-radius:16px;overflow:hidden;background:#191b17;border:1px solid rgba(128,128,128,.2)">' +
            '<div id="modalOrgTrack" style="display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch">' +
              slidesHtml +
            '</div>' +
            '<span id="modalOrgCounter" style="position:absolute;top:10px;left:10px;background:rgba(20,23,18,.8);color:#fff;font-size:.76rem;font-weight:700;padding:4px 10px;border-radius:999px;backdrop-filter:blur(6px)">1 / ' + org.galeri.length + ' · Geser Foto</span>' +
            (org.galeri.length > 1 ?
              '<button type="button" id="modalOrgPrev" aria-label="Slide sebelumnya" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);z-index:5;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(20,23,18,.75);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700;font-size:18px">‹</button>' +
              '<button type="button" id="modalOrgNext" aria-label="Slide berikutnya" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);z-index:5;width:36px;height:36px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(20,23,18,.75);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700;font-size:18px">›</button>'
            : '') +
          '</div>' +
          '<div style="margin-top:.75rem;padding:.85rem 1rem;border-radius:14px;background:rgba(128,128,128,.09);border:1px solid rgba(128,128,128,.16)">' +
            '<strong id="modalOrgSlideTitle" style="display:block;font-size:.86rem;color:var(--tema-aksen, #b85c38);margin-bottom:.25rem">' + esc(first.judulSlide || '') + '</strong>' +
            '<p id="modalOrgSlideKet" style="margin:0;font-size:.88rem;line-height:1.55;opacity:.9">' + esc(first.ketSlide || '') + '</p>' +
          '</div>';

        var mTrack = $('#modalOrgTrack');
        var mSlides = $$('.modal-org-slide', mTrack);
        function syncModalSlide() {
          var w = mTrack.clientWidth || 1;
          var activeIdx = Math.max(0, Math.min(mSlides.length - 1, Math.round(mTrack.scrollLeft / w)));
          var s = mSlides[activeIdx];
          $('#modalOrgCounter').textContent = (activeIdx + 1) + ' / ' + mSlides.length + ' · Geser Foto';
          if (s) {
            $('#modalOrgSlideTitle').textContent = s.getAttribute('data-title') || '';
            $('#modalOrgSlideKet').textContent = s.getAttribute('data-ket') || '';
          }
        }
        var mTimer = null;
        mTrack.addEventListener('scroll', function () {
          clearTimeout(mTimer);
          mTimer = setTimeout(syncModalSlide, 50);
        }, { passive: true });
        if ($('#modalOrgPrev')) {
          $('#modalOrgPrev').addEventListener('click', function () { mTrack.scrollBy({ left: -mTrack.clientWidth, behavior: 'smooth' }); });
        }
        if ($('#modalOrgNext')) {
          $('#modalOrgNext').addEventListener('click', function () { mTrack.scrollBy({ left: mTrack.clientWidth, behavior: 'smooth' }); });
        }
      } else if (org.foto) {
        mediaBox.innerHTML =
          '<div style="border-radius:16px;overflow:hidden;background:#191b17;border:1px solid rgba(128,128,128,.2)">' +
            '<img src="' + esc(org.foto) + '" alt="' + esc(org.judul) + '" style="width:100%;max-height:56vh;object-fit:contain;display:block">' +
          '</div>';
      } else {
        mediaBox.innerHTML =
          '<div style="padding:1rem 1.15rem;border-radius:14px;background:rgba(128,128,128,.08);border:1px dashed rgba(128,128,128,.28);display:flex;align-items:center;gap:.75rem">' +
            '<span style="width:22px;height:22px;color:var(--tema-aksen, #b85c38);flex-shrink:0">' + ikon('pin') + '</span>' +
            '<p style="margin:0;font-size:.88rem;opacity:.82;line-height:1.5">' + esc(org.catatanFoto || 'Kegiatan organisasi PMR Wira SMKN 5 Malang.') + '</p>' +
          '</div>';
      }

      var linksHtml = '';
      if (org.mapsUrl) {
        linksHtml += '<a href="' + esc(org.mapsUrl) + '" target="_blank" rel="noopener" class="btn glass-bubble btn-sm">' + ikon('pin') + 'Buka Lokasi di Google Maps' + ikon('panah') + '</a>';
      }
      if (org.verifikasiUrl) {
        linksHtml += '<a href="' + esc(org.verifikasiUrl) + '" target="_blank" rel="noopener" class="btn glass-bubble btn-sm">' + ikon('medal') + esc(org.verifikasiLabel || 'Data Resmi SerDig.id') + ikon('panah') + '</a>';
      }
      if (org.foto) {
        linksHtml += '<a href="' + esc(org.foto) + '" target="_blank" rel="noopener" class="btn ghost glass-bubble btn-sm">' + ikon('globe') + 'Buka Foto Ukuran Asli</a>';
      }
      $('#modalOrgLinks').innerHTML = linksHtml;

      modalOrg.style.display = 'flex';
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { modalOrg.style.opacity = '1'; });
    }

    document.addEventListener('click', function (e) {
      var trgSert = e.target && e.target.closest ? e.target.closest('[data-preview-sert]') : null;
      if (trgSert) {
        e.preventDefault();
        var idx = Number(trgSert.getAttribute('data-preview-sert'));
        var pr = (D.prestasi || [])[idx];
        var modal = $('#modalSertifikat');
        if (!pr || !modal) return;
        $('#modalSertBadge').textContent = pr.peringkat || '';
        $('#modalSertJudul').textContent = pr.judul || '';
        $('#modalSertSub').textContent = (pr.penyelenggara || '') + (pr.tanggal ? ' · ' + pr.tanggal : '');
        $('#modalSertImg').src = pr.foto || '';
        $('#modalSertImg').alt = 'Preview Sertifikat ' + (pr.judul || '');
        $('#modalSertKet').textContent = pr.catatan || '';
        $('#modalSertFullTab').href = pr.foto || '#';
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(function () { modal.style.opacity = '1'; });
        return;
      }

      if (e.target && e.target.closest && (e.target.closest('.org-slider-btn') || e.target.closest('a[href]'))) {
        return;
      }

      var orgCard = e.target && e.target.closest ? e.target.closest('[data-org-card-idx]') : null;
      if (orgCard) {
        e.preventDefault();
        bukaModalOrganisasi(Number(orgCard.getAttribute('data-org-card-idx')));
      }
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
    var jabatanOrg = D.jabatanOrganisasi || [];
    var organisasi = D.organisasi || [];
    var prestasi = D.prestasi || [];
    var sekolah = D.sekolah || [];
    var skill = D.skill || [];
    var dataPribadi = D.dataPribadi || [];
    var bahasa = D.bahasa || [];
    var hobi = D.hobi || [];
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
          '<button type="button" class="btn ghost glass-bubble" data-unduh-cv style="cursor:pointer">' + ikon('unduh') + 'Unduh CV</button>' +
          '</div></div>' +
        '</div></div>' +
        (klien.length ? '<div class="marquee" aria-labelledby="mq-h"><p class="marquee-title" id="mq-h">' + esc(D.judulKlien) + '</p><ul class="marquee-track">' +
          klien.map(function (k) { return '<li>' + k + '</li>'; }).join('') + klien.map(function (k) { return '<li aria-hidden="true">' + k + '</li>'; }).join('') + '</ul></div>' : '') +
      '</section>' +

      '<section class="section statement" aria-labelledby="focus-h"><div class="wrap"><p class="hallo">' + esc(p.sapa) + '</p><div class="statement-grid">' +
        '<ul class="chips l">' + (p.kiri || []).map(chip).join('') + '</ul>' +
        '<h2 id="focus-h" class="big" data-words data-bagian="teks">' + esc(p.teks) + '</h2>' +
        '<ul class="chips r">' + (p.kanan || []).map(chip).join('') + '</ul></div></div></section>' +

      '<section class="section tight-top" id="tentang" aria-labelledby="who-h"><div class="wrap about-grid"><div><figure class="about-photo"><img src="' + esc(D.foto) + '" alt="Foto ' + esc(D.nama) + '" width="512" height="640" loading="lazy"></figure>' +
        '<div class="about-foot"><div class="socials">' + sos.map(function (s) { return '<a class="glass-bubble" href="' + esc(s.url) + '" aria-label="' + esc(s.nama) + '"' + (/^http/.test(s.url) ? ' target="_blank" rel="me noopener"' : '') + '>' + ikon(s.ikon) + '</a>'; }).join('') + '</div><p class="who">' + esc(D.nama) + '<span>' + esc(D.kota) + '</span></p></div>' +
        '<div style="margin-top:1rem"><button type="button" class="btn glass-bubble" data-unduh-cv style="width:100%;justify-content:center;cursor:pointer" data-bagian="utama">' + ikon('unduh') + 'Unduh CV (PDF / Cetak)</button></div>' +
        '</div>' +
        '<div><p class="label left">/ Tentang saya</p><h2 id="who-h" class="h2 left">' + miring(D.judulTentang) + '</h2>' +
        (D.tentang || []).map(function (t, i) { return '<p class="about-text"' + (i ? '' : ' style="margin-top:1.5rem"') + '>' + esc(t) + '</p>'; }).join('') +

        (dataPribadi.length ? '<div style="margin-top:1.5rem;padding:1.15rem 1.25rem;border-radius:18px;background:var(--tema-panel, rgba(255,255,255,.55));border:1px solid rgba(128,128,128,.18)" data-bagian="panel">' +
          '<p class="label left" style="margin-bottom:.75rem">/ Detail Data Pribadi</p>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem 1.25rem">' +
            dataPribadi.map(function (dp) {
              return '<div><span style="display:block;font-size:.76rem;opacity:.68;text-transform:uppercase;letter-spacing:.04em">' + esc(dp.label) + '</span><strong style="font-size:.96rem">' + esc(dp.nilai) + '</strong></div>';
            }).join('') +
          '</div>' +
        '</div>' : '') +

        (hobi.length ? '<div style="margin-top:1.25rem">' +
          '<p class="label left" style="margin-bottom:.65rem">/ Hobi & Minat</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:.5rem">' +
            hobi.map(function (hb) {
              return '<span class="pill" data-bagian="panel" style="margin:0;display:inline-flex;align-items:center;gap:.45rem;font-size:.86rem"><i style="display:inline-flex;width:15px;height:15px;color:var(--tema-aksen, #b85c38)">' + ikon(hb.ikon) + '</i>' + esc(hb.nama) + '</span>';
            }).join('') +
          '</div>' +
        '</div>' : '') +

        '<ul class="xp">' + (D.pengalaman || []).map(function (x) { return '<li><span class="role">' + esc(x.peran) + '</span><span class="org">' + esc(x.tempat) + '</span><span class="yrs">' + bulan(x) + '</span></li>'; }).join('') + '</ul></div></div></section>' +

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

      (bahasa.length ? '<section class="section tight-top" id="bahasa" aria-labelledby="lang-h"><div class="wrap"><p class="label">/ Kemampuan Bahasa</p><h2 id="lang-h" class="h2">' + miring(D.judulBahasa) + '</h2><p class="section-sub">' + esc(D.ketBahasa) + '</p>' +
        '<div style="max-width:760px;margin:1.75rem auto 0;padding:1.5rem;border-radius:22px;background:var(--tema-panel, rgba(255,255,255,.55));border:1px solid rgba(128,128,128,.18);display:flex;flex-direction:column;gap:1.1rem" data-bagian="panel">' +
          bahasa.map(function (bh) {
            var pVal = Math.max(0, Math.min(100, Number(bh.persen) || 0));
            return '<div>' +
              '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:.75rem;margin-bottom:.42rem">' +
                '<span style="font-weight:700;font-size:.98rem">' + esc(bh.nama) + (bh.ket ? ' <span style="font-weight:400;font-size:.84rem;opacity:.72">(' + esc(bh.ket) + ')</span>' : '') + '</span>' +
                '<span style="font-weight:700;font-size:.92rem;color:var(--tema-aksen, #b85c38)">' + pVal + '%</span>' +
              '</div>' +
              '<div role="progressbar" aria-valuenow="' + pVal + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + esc(bh.nama) + ' ' + pVal + ' persen" style="width:100%;height:8px;border-radius:999px;background:rgba(128,128,128,.2);overflow:hidden">' +
                '<div style="width:' + pVal + '%;height:100%;border-radius:999px;background:var(--tema-aksen, #b85c38)"></div>' +
              '</div>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div></section>' : '') +

      '<section class="section" id="karya" aria-labelledby="work-h"><div class="wrap"><p class="label">/ Karya & Proyek</p><h2 id="work-h" class="h2">' + miring((D.judulKarya || '').replace('{n}', unggulan.length)) + '</h2><div class="works">' +
        unggulan.map(function (k) {
          var tombolAksi = '';
          if (k.youtubeUrl) {
            tombolAksi = '<div class="work-live-row" style="margin-top:.75rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
              '<a class="btn glass-bubble btn-sm" href="' + esc(k.youtubeUrl) + '" target="_blank" rel="noopener">' + ikon('youtube') + 'Tonton Sekarang</a>' +
              '<a class="btn ghost glass-bubble btn-sm" href="' + urlKarya(k) + '">Penjelasan' + ikon('panah') + '</a>' +
            '</div>';
          } else if (k.linkLive || k.videoUrl || k.demoHpUrl) {
            var ikonUtama = /unduh/i.test(k.linkLabel || '') ? ikon('unduh') : ikon('globe');
            tombolAksi = '<div class="work-live-row" style="margin-top:.75rem;display:flex;gap:.5rem;flex-wrap:wrap">' +
              (k.linkLive ? '<a class="btn glass-bubble btn-sm" href="' + esc(k.linkLive) + '" target="_blank" rel="noopener">' + ikonUtama + esc(k.linkLabel || 'Buka Proyek') + '</a>' : '') +
              (k.videoUrl ? '<a class="btn ghost glass-bubble btn-sm" href="' + esc(k.videoUrl) + '" target="_blank" rel="noopener">' + ikon('youtube') + esc(k.videoLabel || 'Video Demo') + '</a>' : '') +
              (k.demoHpUrl ? '<a class="btn ghost glass-bubble btn-sm" href="' + esc(k.demoHpUrl) + '" target="_blank" rel="noopener">' + ikon('laptop') + esc(k.demoHpLabel || 'Demo di HP') + '</a>' : '') +
              '<a class="btn ghost glass-bubble btn-sm" href="' + urlKarya(k) + '">Detail' + ikon('panah') + '</a>' +
            '</div>';
          }
          return '<div class="work-item"><a class="work in" href="' + urlKarya(k) + '"><div class="work-media" data-bagian="panel">' + sampul(k) + obj(k.objek, 'float', '210px') + '</div>' +
            '<div class="work-meta"><h3>' + esc(polos(k.judul)) + '</h3><p>' + esc(k.klien) + ' · ' + esc(k.tahun) + '</p><div class="tags">' + (k.tag || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div></div></a>' +
            tombolAksi +
            '</div>';
        }).join('') + '</div></div></section>' +

      '<section class="section tight-top" aria-labelledby="shelf-h"><div class="wrap"><div class="shelf di-utama" data-bagian="utama"><div class="shelf-head"><h2 id="shelf-h">' + esc(polos((D.judulRak || '').replace('{n}', karya.length))) + '</h2><p>' + esc(D.ketRak) + '</p></div><ul class="shelf-grid">' +
        karya.map(function (k) { return '<li style="display:contents"><a class="thing" href="' + urlKarya(k) + '" aria-label="' + esc(k.label + ': ' + polos(k.judul)) + '">' + obj(k.objek, '', '152px').replace('class="obj "', 'class="obj"') + '<span class="thing-label" aria-hidden="true">' + esc(k.label) + '</span></a></li>'; }).join('') +
        '</ul></div></div></section>' +

      (angka.length ? '<section class="section" aria-labelledby="num-h"><div class="wrap numbers"><div class="numbers-head"><h2 id="num-h" class="h2 left">' + miring(D.judulAngka) + '</h2><p>' + esc(D.ketAngka) + '</p></div><div class="numbers-list">' +
        angka.map(function (a) { return '<figure class="num"><p class="val">' + esc(a.nilai) + ' <span class="serif">' + esc(a.satuan) + '</span></p><p>' + esc(a.ket) + '</p><figcaption class="src"><i data-bagian="aksen">' + ikon('dokumen') + '</i><span><b>' + esc(a.sumber) + '</b><span>' + esc(a.sumberKet) + '</span></span></figcaption></figure>'; }).join('') +
        '</div></div></section>' : '') +

      (langkah.length ? '<section class="section process tight-top" id="belajar" aria-labelledby="how-h"><div class="wrap"><p class="label">/ Cara saya belajar</p><h2 id="how-h" class="h2">' + miring(D.judulCara) + '</h2><div class="steps">' +
        '<svg class="squiggle s1" viewBox="0 0 140 70" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="60" r="5"/><path d="M10 55C20 20 60 8 110 10"/><circle cx="118" cy="10" r="5"/></svg>' +
        '<svg class="squiggle s2" viewBox="0 0 140 70" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="30" r="5"/><path d="M13 30c30 0 40-10 60-14 18-4 22 14 10 18-14 4-8-24 4-20 10 4 16 26 24 40"/><circle cx="114" cy="58" r="5"/></svg>' +
        langkah.map(function (s, i) { return '<article class="step" data-bagian="panel"><div class="step-top"><p class="n">0' + (i + 1) + '</p>' + obj(s.objek, 'float', '120px') + '</div><div><h3>' + esc(s.judul) + '</h3><p>' + esc(s.ket) + '</p></div></article>'; }).join('') +
        '</div></div></section>' : '') +

      // ---------- PENGALAMAN BERORGANISASI (Di atas Prestasi & Sertifikat, Klik -> Pop-up) ----------
      ((jabatanOrg.length || organisasi.length) ? '<section class="section tight-top" id="organisasi" aria-labelledby="org-h"><div class="wrap"><p class="label">/ Pengalaman Berorganisasi</p><h2 id="org-h" class="h2">' + miring(D.judulOrganisasi) + '</h2><p class="section-sub">' + esc(D.ketOrganisasi) + '</p>' +
        (jabatanOrg.length ? '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:1.1rem;margin-bottom:2rem">' +
          jabatanOrg.map(function (jb) {
            return '<article data-bagian="panel" style="padding:1.35rem 1.45rem;border-radius:20px;background:var(--tema-panel, rgba(255,255,255,.65));border:1px solid rgba(128,128,128,.2);display:flex;flex-direction:column;gap:.45rem">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap">' +
                '<span style="font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--tema-aksen, #b85c38)">' + esc(jb.status) + '</span>' +
                '<span style="display:inline-flex;width:18px;height:18px;color:var(--tema-aksen, #b85c38)">' + ikon('tim') + '</span>' +
              '</div>' +
              '<h3 style="margin:0;font-size:1.12rem;line-height:1.35">' + esc(jb.jabatan) + '</h3>' +
              '<p style="margin:0;font-size:.86rem;font-weight:600;opacity:.75">' + esc(jb.tempat) + '</p>' +
              '<p style="margin:.35rem 0 0;font-size:.92rem;line-height:1.58;opacity:.9">' + esc(jb.tugas) + '</p>' +
            '</article>';
          }).join('') +
        '</div>' : '') +

        '<div class="school-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,440px),1fr))">' +
          organisasi.map(function (org, idx) {
            var mediaHtml = '';
            var slideCaptionBox = '';

            if (Array.isArray(org.galeri) && org.galeri.length > 0) {
              var slidesHtml = org.galeri.map(function (sl, sIdx) {
                var fitStyle = sl.contain ? 'object-fit:contain;background:#f4f1ea;padding:.45rem' : 'object-fit:cover';
                return '<div class="org-slide" data-slide-idx="' + sIdx + '" data-slide-title="' + esc(sl.judulSlide || '') + '" data-slide-ket="' + esc(sl.ketSlide || '') + '" style="flex:0 0 100%;width:100%;scroll-snap-align:start;position:relative">' +
                  '<img src="' + esc(sl.src) + '" alt="' + esc(sl.judulSlide || org.judul) + '" style="width:100%;height:100%;display:block;' + fitStyle + '" loading="lazy">' +
                '</div>';
              }).join('');

              mediaHtml =
                '<div class="school-media org-slider-wrap" data-org-idx="' + idx + '" style="aspect-ratio:16/10;position:relative;background:#1c1e1a">' +
                  '<div class="org-slider-track" style="display:flex;width:100%;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;-webkit-overflow-scrolling:touch">' +
                    slidesHtml +
                  '</div>' +
                  '<span class="org-slide-badge" style="position:absolute;top:10px;left:10px;z-index:4;background:rgba(20,23,18,.78);color:#fff;font-size:.74rem;font-weight:700;padding:4px 10px;border-radius:999px;backdrop-filter:blur(6px)">1 / ' + org.galeri.length + ' · Geser Foto</span>' +
                  '<button type="button" class="org-slider-btn prev" aria-label="Foto sebelumnya" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);z-index:5;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(20,23,18,.72);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700;font-size:16px">‹</button>' +
                  '<button type="button" class="org-slider-btn next" aria-label="Foto berikutnya" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);z-index:5;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(20,23,18,.72);color:#fff;cursor:pointer;display:grid;place-items:center;font-weight:700;font-size:16px">›</button>' +
                '</div>';

              var firstSlide = org.galeri[0];
              slideCaptionBox =
                '<div class="org-slide-caption" style="margin-top:.75rem;padding:.75rem .9rem;border-radius:12px;background:rgba(128,128,128,.09);border:1px solid rgba(128,128,128,.16)">' +
                  '<strong class="org-cap-title" style="display:block;font-size:.82rem;color:var(--tema-aksen, #b85c38);margin-bottom:.2rem">' + esc(firstSlide.judulSlide || '') + '</strong>' +
                  '<p class="org-cap-text" style="margin:0;font-size:.85rem;line-height:1.5;opacity:.9">' + esc(firstSlide.ketSlide || '') + '</p>' +
                '</div>';
            } else if (org.foto) {
              mediaHtml =
                '<div class="school-media" style="aspect-ratio:16/10;position:relative">' +
                  '<img src="' + esc(org.foto) + '" alt="' + esc(org.judul) + '" style="width:100%;height:100%;object-fit:cover;display:block" loading="lazy">' +
                '</div>';
            } else {
              mediaHtml =
                '<div class="school-media" style="aspect-ratio:16/6;background:rgba(128,128,128,.08);display:flex;align-items:center;justify-content:center;padding:1rem 1.25rem;text-align:center;border-bottom:1px solid rgba(128,128,128,.14)">' +
                  '<div style="max-width:340px">' +
                    '<span style="display:inline-flex;width:24px;height:24px;color:var(--tema-aksen, #b85c38);margin-bottom:.35rem">' + ikon('pin') + '</span>' +
                    '<p style="margin:0;font-size:.83rem;opacity:.78;line-height:1.45">' + esc(org.catatanFoto || 'Dokumentasi kegiatan organisasi PMR Wira SMKN 5 Malang.') + '</p>' +
                  '</div>' +
                '</div>';
            }

            return '<article class="school-card org-card" data-org-card-idx="' + idx + '" data-bagian="panel" role="button" tabindex="0" aria-label="Lihat detail pop-up ' + esc(org.judul) + '" style="cursor:pointer">' +
              mediaHtml +
              '<div class="school-body">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap">' +
                  '<span class="school-level">' + esc(org.urutan) + '</span>' +
                  '<span style="font-size:.76rem;font-weight:600;padding:3px 9px;border-radius:999px;background:rgba(128,128,128,.12)">' + esc(org.kehadiranFasilitator) + '</span>' +
                '</div>' +
                '<h3>' + esc(org.judul) + '</h3>' +
                '<p class="school-major">' + esc(org.tempat) + ' · <span>' + esc(org.waktu) + '</span></p>' +
                '<p class="school-desc">' + esc(org.deskripsi) + '</p>' +
                slideCaptionBox +
                (org.alamat ? '<div class="school-address" style="margin-top:.8rem">' + ikon('pin') + '<span>' + esc(org.alamat) + '</span></div>' : '') +
                '<div style="display:flex;gap:.55rem;flex-wrap:wrap;margin-top:.85rem">' +
                  '<button type="button" class="btn glass-bubble school-map-btn" style="cursor:pointer;margin-top:0">' + ikon('mata') + 'Lihat Detail Pop-up</button>' +
                  (org.mapsUrl ? '<a class="btn ghost glass-bubble school-map-btn" href="' + esc(org.mapsUrl) + '" target="_blank" rel="noopener" style="margin-top:0" aria-label="Buka Google Maps ' + esc(org.tempat) + '">' + ikon('pin') + 'Google Maps' + ikon('panah') + '</a>' : '') +
                  (org.verifikasiUrl ? '<a class="btn ghost glass-bubble school-map-btn" href="' + esc(org.verifikasiUrl) + '" target="_blank" rel="noopener" style="margin-top:0" aria-label="Buka SerDig.id ' + esc(org.judul) + '">' + ikon('medal') + esc(org.verifikasiLabel || 'SerDig.id') + ikon('panah') + '</a>' : '') +
                '</div>' +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +
      '</div></section>' : '') +

      // ---------- PRESTASI & SERTIFIKAT ----------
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
        }).join('') + '</div></div></section>' : '');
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
    } else if (k.linkLive || k.videoUrl || k.demoHpUrl) {
      var ikonUtamaDetail = /unduh/i.test(k.linkLabel || '') ? ikon('unduh') : ikon('globe');
      tombolDetail = '<div class="rise" style="--d:.21s;margin-top:1.2rem;display:flex;gap:.65rem;flex-wrap:wrap">' +
        (k.linkLive ? '<a class="btn glass-bubble" href="' + esc(k.linkLive) + '" target="_blank" rel="noopener">' + ikonUtamaDetail + esc(k.linkLabel || 'Kunjungi Proyek') + '</a>' : '') +
        (k.videoUrl ? '<a class="btn ghost glass-bubble" href="' + esc(k.videoUrl) + '" target="_blank" rel="noopener">' + ikon('youtube') + esc(k.videoLabel || 'Video Demo') + '</a>' : '') +
        (k.demoHpUrl ? '<a class="btn ghost glass-bubble" href="' + esc(k.demoHpUrl) + '" target="_blank" rel="noopener">' + ikon('laptop') + esc(k.demoHpLabel || 'Demo Penggunaan di HP') + '</a>' : '') +
      '</div>';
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

  // ---------- Komentar + Kontak di Bawah Komentar + Footer ----------
  function akhir() {
    var akhirEl = $('#akhir');
    if (!akhirEl) return;

    var sos = D.sosial || [];
    var kontakBawah = D.kontakBawah || [];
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

    var kartuKontakBawah = kontakBawah.map(function (kt) {
      var ext = /^http/.test(kt.url) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + esc(kt.url) + '"' + ext + ' class="glass-bubble" style="display:flex;align-items:center;gap:.85rem;padding:.95rem 1.25rem;border-radius:18px;background:var(--tema-panel, rgba(255,255,255,.65));border:1px solid rgba(128,128,128,.2);text-decoration:none;color:inherit;text-align:left">' +
        '<span style="width:42px;height:42px;border-radius:12px;background:var(--tema-aksen, #b85c38);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">' + ikon(kt.ikon) + '</span>' +
        '<span><small style="display:block;font-size:.75rem;opacity:.7;text-transform:uppercase;letter-spacing:.05em">' + esc(kt.label) + '</small><strong style="font-size:.95rem;word-break:break-all">' + esc(kt.nilai) + '</strong></span>' +
      '</a>';
    }).join('');

    akhirEl.outerHTML =
      '<section class="cta" id="kontak" aria-labelledby="cta-h"><div class="wrap cta-inner">' + obj('img/objek/envelope.webp', 'float o-envelope', '136px') + obj('img/objek/paperplane.webp', 'float o-plane', '168px') +
        '<h2 id="cta-h" data-bagian="teks">' + miring(D.judulAjak) + '</h2><p>' + esc(D.ketAjak) + '</p>' +

        '<div class="contact-box" id="komentar" data-bagian="panel">' +
          '<div class="contact-head">' +
            '<h3>KOMENTAR PENGUNJUNG</h3>' +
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

        (kartuKontakBawah ? '<div style="max-width:720px;margin:2.25rem auto 0" data-bagian="panel">' +
          '<p class="label" style="margin-bottom:.95rem">/ Kontak Saya</p>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:.9rem">' +
            kartuKontakBawah +
          '</div>' +
        '</div>' : '') +

      '</div></section>' +
      '<footer class="foot" data-bagian="nav"><div class="wrap"><div class="foot-row"><ul>' +
        '<li><a href="index.html#tentang">Tentang</a></li>' +
        '<li><a href="index.html#pendidikan">Pendidikan</a></li>' +
        '<li><a href="index.html#skill">Skill</a></li>' +
        '<li><a href="index.html#karya">Karya</a></li>' +
        '<li><a href="index.html#belajar">Cara Belajar</a></li>' +
        '<li><a href="index.html#organisasi">Organisasi</a></li>' +
        '<li><a href="index.html#prestasi">Prestasi</a></li>' +
        '<li><a href="index.html#komentar">Komentar</a></li>' +
        sos.filter(function (s) { return /^http/.test(s.url); }).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.nama) + '</a></li>'; }).join('') +
        '</ul>' +
        '<div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">' +
          '<button type="button" class="btn ghost glass-bubble btn-sm" data-unduh-cv style="display:inline-flex;align-items:center;gap:.4rem;cursor:pointer" aria-label="Unduh CV">' + ikon('unduh') + '<span>Unduh CV</span></button>' +
          '<button type="button" id="btnBackToTop" class="btn ghost glass-bubble btn-sm" style="display:inline-flex;align-items:center;gap:.4rem;cursor:pointer" aria-label="Kembali ke atas">' + ikon('panahAtas') + '<span>Kembali ke Atas</span></button>' +
        '</div></div>' +
        '<div style="margin-top:1.1rem;padding-top:.9rem;border-top:1px solid rgba(128,128,128,.16);display:flex;justify-content:space-between;align-items:center;gap:.75rem;flex-wrap:wrap">' +
          '<p class="kredit" style="margin:0">Template oleh <a href="https://malikisaputra.biz.id" target="_blank" rel="noopener">@malikisaputra</a> · Maliki Saputra</p>' +
          '<small style="font-weight:600;opacity:.88">© Portofolio <span data-tema-nama-footer>' + esc(NAMA) + '</span> ' + new Date().getFullYear() + '</small>' +
        '</div></div>' +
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

  // ---------- Slider Foto Organisasi (Sync Badge & Deskripsi Tiap Slide) ----------
  function pasangSliderOrganisasi() {
    $$('.org-slider-wrap').forEach(function (wrap) {
      var track = $('.org-slider-track', wrap);
      var card = wrap.closest('.org-card');
      var slides = $$('.org-slide', track);
      var badge = $('.org-slide-badge', wrap);
      var capTitle = card ? $('.org-cap-title', card) : null;
      var capText = card ? $('.org-cap-text', card) : null;
      if (!track || !slides.length) return;

      function updateInfoSlide() {
        var w = track.clientWidth || 1;
        var idx = Math.round(track.scrollLeft / w);
        idx = Math.max(0, Math.min(slides.length - 1, idx));
        var active = slides[idx];
        if (badge) badge.textContent = (idx + 1) + ' / ' + slides.length + ' · Geser Foto';
        if (capTitle && active) capTitle.textContent = active.getAttribute('data-slide-title') || '';
        if (capText && active) capText.textContent = active.getAttribute('data-slide-ket') || '';
      }

      var timer = null;
      track.addEventListener('scroll', function () {
        clearTimeout(timer);
        timer = setTimeout(updateInfoSlide, 60);
      }, { passive: true });
    });

    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.org-slider-btn') : null;
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var wrap = btn.closest('.org-slider-wrap');
      var track = wrap ? $('.org-slider-track', wrap) : null;
      if (!track) return;
      var arah = btn.classList.contains('next') ? 1 : -1;
      track.scrollBy({ left: arah * track.clientWidth, behavior: 'smooth' });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var orgCard = e.target && e.target.closest ? e.target.closest('[data-org-card-idx]') : null;
      if (orgCard && document.activeElement === orgCard) {
        e.preventDefault();
        orgCard.click();
      }
    });
  }

  // ---------- Interactive Liquid Glass Bubble ----------
  function pasangGlassBubble() {
    var selector = '.btn, .nav a, .mode-btn, .pill, .chip, .socials a, .back, .next-case, .case-nav a, .tag';
    function updateBubble(el, clientX, clientY) {
      var r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var x = clientX - r.left;
      var y = clientY - r.top;
      var px = (x / r.width) * 100;
      var py = (y / r.height) * 100;
      var dx = (x / r.width - 0.5) * 10;
      var dy = (y / r.height - 0.5) * 8;
      el.style.setProperty('--bx', px.toFixed(1) + '%');
      el.style.setProperty('--by', py.toFixed(1) + '%');
      el.style.setProperty('--tx', dx.toFixed(2) + 'px');
      el.style.setProperty('--ty', dy.toFixed(2) + 'px');
      el.classList.add('bubble-active');
    }
    function resetBubble(el) {
      el.classList.remove('bubble-active');
      el.style.setProperty('--tx', '0px');
      el.style.setProperty('--ty', '0px');
    }
    document.addEventListener('pointermove', function (e) {
      var el = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (el) updateBubble(el, e.clientX, e.clientY);
    }, { passive: true });
    document.addEventListener('pointerout', function (e) {
      var el = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (el && (!e.relatedTarget || !el.contains(e.relatedTarget))) {
        resetBubble(el);
      }
    }, { passive: true });

    var nav = $('.nav');
    if (nav) {
      nav.style.touchAction = 'pan-y';
      var navBubble = document.createElement('span');
      navBubble.className = 'nav-sliding-bubble';
      navBubble.setAttribute('aria-hidden', 'true');
      navBubble.style.pointerEvents = 'none';
      navBubble.style.willChange = 'transform, width, height, opacity';
      nav.insertBefore(navBubble, nav.firstChild);

      var items = $$('a, button', nav);
      var sedangTahan = false;
      var sudahDigeser = false;
      var startX = 0;
      var activeTarget = null;

      function cariItemTerdekat(clientX) {
        if (!items.length) return null;
        var terbaik = items[0];
        var jarakMin = Infinity;
        items.forEach(function (it) {
          var r = it.getBoundingClientRect();
          var tengah = r.left + r.width / 2;
          var d = Math.abs(clientX - tengah);
          if (d < jarakMin) {
            jarakMin = d;
            terbaik = it;
          }
        });
        return terbaik;
      }

      function posisikanBubbleKeItem(target, scaleVal) {
        if (!target) {
          navBubble.style.opacity = '0';
          return;
        }
        var nr = nav.getBoundingClientRect();
        var tr = target.getBoundingClientRect();
        var s = scaleVal || 1;
        navBubble.style.transition = 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), width 0.24s cubic-bezier(0.22, 1, 0.36, 1), height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease';
        navBubble.style.width = tr.width + 'px';
        navBubble.style.height = tr.height + 'px';
        navBubble.style.transform = 'translate(' + (tr.left - nr.left) + 'px, ' + (tr.top - nr.top) + 'px) scale(' + s + ')';
        navBubble.style.opacity = '1';
      }

      function ikutiJariLangsung(clientX, target) {
        var nr = nav.getBoundingClientRect();
        var tr = target.getBoundingClientRect();
        var w = tr.width;
        var h = tr.height;
        var minX = 4;
        var maxX = Math.max(minX, nr.width - w - 4);
        var posX = Math.max(minX, Math.min(maxX, clientX - nr.left - w / 2));
        var posY = tr.top - nr.top;
        navBubble.style.transition = 'width 0.14s ease, height 0.14s ease, opacity 0.15s ease';
        navBubble.style.width = w + 'px';
        navBubble.style.height = h + 'px';
        navBubble.style.transform = 'translate(' + posX.toFixed(1) + 'px, ' + posY.toFixed(1) + 'px) scale(1.07)';
        navBubble.style.opacity = '1';
      }

      nav.addEventListener('pointerdown', function (e) {
        var item = e.target.closest('a, button');
        if (!item || !nav.contains(item)) return;
        sedangTahan = true;
        sudahDigeser = false;
        startX = e.clientX;
        activeTarget = item;
        posisikanBubbleKeItem(item, 1.06);
        try { nav.setPointerCapture(e.pointerId); } catch (err) {}
      });

      nav.addEventListener('pointermove', function (e) {
        if (sedangTahan) {
          if (Math.abs(e.clientX - startX) > 6) {
            sudahDigeser = true;
          }
          var terdekat = cariItemTerdekat(e.clientX);
          if (terdekat) {
            activeTarget = terdekat;
            ikutiJariLangsung(e.clientX, terdekat);
          }
          return;
        }
        var item = e.target.closest('a, button');
        if (item && nav.contains(item)) {
          posisikanBubbleKeItem(item, 1);
        }
      }, { passive: true });

      function akhiriGeser(e) {
        if (!sedangTahan) return;
        sedangTahan = false;
        try {
          if (e && e.pointerId != null && nav.hasPointerCapture(e.pointerId)) {
            nav.releasePointerCapture(e.pointerId);
          }
        } catch (err) {}

        var tujuan = activeTarget;
        if (tujuan) {
          posisikanBubbleKeItem(tujuan, 1);
          if (sudahDigeser) {
            setTimeout(function () {
              tujuan.click();
            }, 90);
          }
        }
      }

      nav.addEventListener('pointerup', akhiriGeser);
      nav.addEventListener('pointercancel', akhiriGeser);

      nav.addEventListener('click', function (e) {
        if (sudahDigeser && e.isTrusted) {
          e.preventDefault();
          e.stopPropagation();
          sudahDigeser = false;
        }
      }, true);

      nav.addEventListener('pointerleave', function () {
        if (!sedangTahan) {
          navBubble.style.opacity = '0';
        }
      }, { passive: true });
    }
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
  function isiNama() {
    var isMobile = window.innerWidth <= 860;
    var namaHeader = isMobile ? (D.namaPanggilan || 'Insanin') : NAMA;
    $$('[data-tema-nama]').forEach(function (e) { e.textContent = namaHeader; });
    $$('[data-tema-nama-footer]').forEach(function (e) { e.textContent = NAMA; });
    if (!/karya\.html/.test(location.pathname)) document.title = NAMA + ' — ' + polos(D.peran);
  }
  window.addEventListener('resize', isiNama);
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
  pasangNavMobile();
  pasangSliderOrganisasi();
  pasangModalSertifikat();
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('[data-unduh-cv]')) {
      e.preventDefault();
      unduhCV();
    }
    var btnNav = e.target && e.target.closest ? e.target.closest('.slider-nav') : null;
    if (btnNav) {
      e.preventDefault();
      e.stopPropagation();
      var wrap = btnNav.closest('.karya-slider-wrap');
      var track = wrap ? wrap.querySelector('.karya-slider-track') : null;
      if (track) {
        var arah = btnNav.classList.contains('next') ? 1 : -1;
        track.scrollBy({ left: arah * track.clientWidth, behavior: 'smooth' });
      }
    }
  });
  isiNama(); hitungTeksBagian(); pasangMode(); pasangGlassBubble(); gerak();
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
})();