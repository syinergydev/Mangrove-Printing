/* Katalog — filter kategori, pencarian, dan tombol WhatsApp per produk */
(function () {
  "use strict";
  var WA = { umum: "6287782531980", ganci: "6285179875902" };
  var CATS = [
    { id: "dokumen", name: "Dokumen, Buku & Kertas", pict: "doc" },
    { id: "banner", name: "Banner & Media Promosi", pict: "banner" },
    { id: "stiker", name: "Stiker & Kemasan", pict: "sticker" },
    { id: "akrilik", name: "Akrilik, Laser & Merchandise", pict: "acrylic" },
    { id: "apparel", name: "Apparel", pict: "shirt" }
  ];
  /* img: isi dengan path foto produk asli (mis. "assets/img/produk/spanduk.jpg") bila sudah ada dari Mangrove */
  var P = [
    ["dokumen", "Print A3+", "Cetak ukuran A3+ untuk poster, desain, dan materi visual berukuran besar."],
    ["dokumen", "Brosur & Flyer", "Materi promosi cetak untuk memperkenalkan produk atau usaha."],
    ["dokumen", "Poster", "Poster cetak untuk promosi, acara, atau dekorasi."],
    ["dokumen", "Sertifikat", "Cetak sertifikat untuk acara, pelatihan, atau penghargaan."],
    ["dokumen", "Undangan", "Undangan cetak untuk berbagai jenis acara."],
    ["dokumen", "Kartu Ucapan", "Kartu ucapan cetak untuk momen spesial."],
    ["dokumen", "Buku Custom", "Buku dengan isi dan tampilan sesuai kebutuhan Anda."],
    ["dokumen", "Modul", "Cetak modul pelatihan atau pembelajaran."],
    ["dokumen", "Skripsi", "Cetak skripsi. Tanyakan opsi penyelesaian ke CS."],
    ["dokumen", "Laporan", "Cetak laporan untuk kebutuhan kerja, kuliah, atau instansi."],
    ["dokumen", "Proposal", "Cetak proposal untuk usaha, kegiatan, atau kerja sama."],
    ["dokumen", "Katalog", "Katalog cetak untuk menampilkan produk atau layanan usaha."],
    ["dokumen", "Buku Menu", "Buku menu cetak untuk kafe, restoran, dan usaha kuliner."],
    ["dokumen", "Blocknote Custom", "Blocknote dengan desain sesuai identitas usaha atau acara."],
    ["dokumen", "Buku Tulis Custom", "Buku tulis dengan desain sesuai kebutuhan Anda."],
    ["banner", "Spanduk", "Media promosi untuk usaha, acara, dan pengumuman."],
    ["banner", "Banner", "Banner cetak untuk promosi dan informasi."],
    ["banner", "X-Banner", "Banner berdiri dengan rangka X, praktis untuk promosi."],
    ["banner", "Mini X-Banner", "Versi lebih kecil dari X-Banner."],
    ["banner", "Backdrop", "Latar visual untuk acara dan sesi foto."],
    ["banner", "Fabric Sign", "Media tampilan promosi berbahan kain."],
    ["banner", "Standing Lightbox", "Papan tampilan berdiri dengan lightbox."],
    ["stiker", "Stiker Label Produk", "Label stiker untuk kemasan dan identitas produk."],
    ["stiker", "Stiker Makanan & Minuman", "Stiker label untuk produk makanan dan minuman."],
    ["stiker", "Stiker Botol", "Stiker label untuk botol produk."],
    ["stiker", "Halfcut Sticker", "Stiker dengan potongan half cut."],
    ["stiker", "Stiker Cromo", "Pilihan bahan stiker cromo."],
    ["stiker", "Stiker Vinyl", "Pilihan bahan stiker vinyl."],
    ["stiker", "Stiker Transparan", "Pilihan bahan stiker transparan."],
    ["akrilik", "Gantungan Kunci Custom", "Gantungan kunci dengan desain sesuai keinginan Anda.", "ganci"],
    ["akrilik", "Plakat Akrilik", "Plakat berbahan akrilik untuk apresiasi dan dekorasi."],
    ["akrilik", "Name Tag", "Name tag custom untuk acara, kantor, atau komunitas."],
    ["akrilik", "ID Card", "ID card custom untuk kebutuhan organisasi atau acara."],
    ["akrilik", "Kartu Nama", "Kartu nama untuk keperluan profesional dan usaha."],
    ["akrilik", "Nomor Rumah", "Nomor rumah custom."],
    ["akrilik", "Signboard", "Papan nama dan penunjuk untuk usaha atau ruangan."],
    ["akrilik", "Produk Akrilik, Kulit & Plywood", "Produk custom berbahan akrilik, kulit, atau plywood dengan laser engraving."],
    ["apparel", "Cetak Kaos DTF", "Cetak kaos dengan teknik DTF. Satuan maupun partai sesuai layanan yang tersedia."],
    ["apparel", "Hoodie DTF", "Cetak hoodie dengan teknik DTF. Satuan maupun partai sesuai layanan yang tersedia."]
  ];
  var PRODUCTS = P.map(function (p, i) {
    return { id: i + 1, cat: p[0], name: p[1], desc: p[2], cs: p[3] || "umum", img: null };
  });

  var PICT = {
    doc: '<svg class="pict" viewBox="0 0 64 64" aria-hidden="true"><path d="M16 8h24l10 10v38H16z"/><path d="M40 8v10h10M23 30h20M23 38h20M23 46h13"/></svg>',
    banner: '<svg class="pict" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="9" width="44" height="30"/><path d="M32 39v17M20 56h24M18 18h28M18 25h18"/></svg>',
    sticker: '<svg class="pict" viewBox="0 0 64 64" aria-hidden="true"><path d="M12 12h30l10 10v30H12z"/><path d="M42 12v10h10M22 34h20M22 42h12"/></svg>',
    acrylic: '<svg class="pict" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="12" r="6"/><path d="M32 18v6"/><rect x="17" y="24" width="30" height="31" rx="4"/><path d="M24 36h16M24 44h10"/></svg>',
    shirt: '<svg class="pict" viewBox="0 0 64 64" aria-hidden="true"><path d="M22 10 8 18l6 10 6-3v29h24V25l6 3 6-10-14-8c-2 5-6 7-10 7s-8-2-10-7z"/></svg>'
  };
  var WAICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  var state = { cat: "all", q: "" };
  var grid = document.getElementById("grid");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var chips = document.getElementById("chips");
  var input = document.getElementById("q");
  if (!grid) return;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function catOf(id) { return CATS.filter(function (c) { return c.id === id; })[0]; }
  function waLink(p) {
    var msg = "Halo Mangrove Printing, saya ingin bertanya mengenai " + p.name + ". Mohon informasi harga dan spesifikasinya. Terima kasih.";
    return "https://wa.me/" + WA[p.cs] + "?text=" + encodeURIComponent(msg);
  }
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  function buildChips() {
    var html = '<button class="chip" type="button" data-cat="all" aria-pressed="true">Semua<span class="ct">' + PRODUCTS.length + "</span></button>";
    CATS.forEach(function (c) {
      var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
      html += '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.name) + '<span class="ct">' + n + "</span></button>";
    });
    chips.innerHTML = html;
  }

  function render() {
    var q = norm(state.q.trim());
    var list = PRODUCTS.filter(function (p) {
      if (state.cat !== "all" && p.cat !== state.cat) return false;
      if (!q) return true;
      return norm(p.name + " " + p.desc + " " + catOf(p.cat).name).indexOf(q) !== -1;
    });
    var html = "";
    list.forEach(function (p, i) {
      var c = catOf(p.cat);
      var no = ("0" + p.id).slice(-2);
      var wide = i % 7 === 0 && list.length > 3 ? " wide" : "";
      var vis = p.img
        ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" width="640" height="480">'
        : PICT[c.pict];
      html += '<article class="card' + wide + '"><div class="vis"><span class="no mono">No. ' + no + "</span>" + vis + '</div>' +
        '<div class="body"><span class="cat mono">' + esc(c.name) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.desc) +
        '</p><span class="mono muted" style="font-size:.68rem;line-height:1.5">Hubungi CS untuk informasi harga dan spesifikasi</span>' +
        '<a class="btn wa sm" href="' + waLink(p) + '" target="_blank" rel="noopener">' + WAICON + "Tanyakan Produk</a></div></article>";
    });
    grid.innerHTML = html;
    empty.hidden = list.length !== 0;
    var label = state.cat === "all" ? "semua kategori" : catOf(state.cat).name;
    count.textContent = list.length + " produk · " + label + (state.q ? " · “" + state.q.trim() + "”" : "");
    if (window.MangroveMotion) window.MangroveMotion.cards(grid.children);
  }

  function setCat(id, push) {
    state.cat = id;
    Array.prototype.forEach.call(chips.children, function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-cat") === id ? "true" : "false");
    });
    if (push) { try { history.replaceState(null, "", id === "all" ? location.pathname : "#" + id); } catch (e) {} }
    render();
  }

  buildChips();
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (b) setCat(b.getAttribute("data-cat"), true);
  });
  input.addEventListener("input", function () { state.q = input.value; render(); });
  document.getElementById("reset").addEventListener("click", function () {
    input.value = ""; state.q = ""; setCat("all", true);
  });
  var h = location.hash.replace("#", "");
  var start = catOf(h) ? h : "all";
  setCat(start, false);
})();
