window.__start=function(){
const $=s=>document.querySelector(s);
const fmt=n=>n<1024?n+" B":n<1048576?(n/1024).toFixed(0)+" KB":(n/1048576).toFixed(2)+" MB";
const setSt=(t,c)=>{const e=$("#st");e.textContent=t||"";e.className="status"+(c?" "+c:"")};
const base=n=>n.replace(/\.pdf$/i,"");
const isPdf=f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name);
const IC={
 merge:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="11" height="11" rx="2"/><path d="M10 21h9a2 2 0 0 0 2-2v-9M17 14v4m-2-2h4"/></svg>',
 split:'<svg viewBox="0 0 24 24"><path d="M12 3v18M4 7h5M4 12h5M4 17h5M15 7h5M15 12h5M15 17h5"/></svg>',
 compress:'<svg viewBox="0 0 24 24"><path d="M4 10h6V4M20 14h-6v6M10 10 3 3M14 14l7 7"/></svg>',
 doc:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
 wm:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m8.5 17 3.5-6 3.5 6M9.7 15h4.6"/></svg>',
 rot:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>',

 i2p:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="14" height="14" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 15 4-4 4 4 2-2 4 4"/><path d="M17 8h4v12H9v-2"/></svg>',
 num:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M10 16h4M12 13v6"/></svg>',
 sign:'<svg viewBox="0 0 24 24"><path d="M3 17c3-8 5-9 6-6s-2 7 1 6 3-5 5-5 1 4 3 4"/><path d="M3 21h18"/></svg>',
 meta:'<svg viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
 txt:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8 13h8M8 17h6"/></svg>',
 crop:'<svg viewBox="0 0 24 24"><path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/></svg>',
 red:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10h6M7 14h3"/><rect x="13" y="12" width="5" height="4" fill="currentColor"/></svg>',
 nup:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>',
 hf:'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8h16M4 16h16"/></svg>',

 exi:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="14" height="14" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m3 15 4-4 4 4 2-2 4 4"/><path d="M19 3v9m0 0-3-3m3 3 3-3"/></svg>',
 blank:'<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke-dasharray="3 2"/><path d="m9.5 12.5 5 5m0-5-5 5"/></svg>',
 scan:'<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3.2"/></svg>',

 order:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="9" rx="1"/><path d="M6 16h12m0 0-3-3m3 3-3 3"/></svg>',
 resz:'<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1"/><path d="M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6"/></svg>',
 form:'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8"/><rect x="8" y="15" width="4" height="2"/></svg>',
 img:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 16-5-5-9 9"/></svg>'};
IC.info='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8v.01M11 11v3"/></svg>';
IC.cln='<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="m9 15 2 2 4-4"/></svg>';
IC.addt='<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>';
IC.bw='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>';
IC.tidy='<svg viewBox="0 0 24 24"><path d="M5 3h10l4 4v14H5z"/><path d="m8 15 8-3M8 18l8-3"/><path d="m15 3 4 4"/></svg>';
IC.cmp='<svg viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="16" rx="1"/><rect x="13" y="4" width="8" height="16" rx="1"/><path d="M6 9h2M6 13h2M16 9h2M16 14h2" /></svg>';
IC.ocr='<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 15v-4a2 2 0 0 1 4 0v4M8 13h4M15 9v6"/></svg>';
let dl=null;
try{ if(window.claude&&claude.use) claude.use("downloads").then(d=>{dl=d}).catch(()=>{}) }catch(e){}

/* tema */
$("#bTheme").onclick=()=>{const r=document.documentElement,d=r.dataset.theme==="dark"||(!r.dataset.theme&&matchMedia("(prefers-color-scheme:dark)").matches);r.dataset.theme=d?"light":"dark"; ST.set("theme",r.dataset.theme)};
$("#bOrg").onclick=()=>showGrp("Organisasi"); $("#bConv").onclick=()=>showGrp("Konversi");
$("#bHelp").onclick=()=>{const h=$("#helpBox");h.hidden=!h.hidden};

/* state */
let files=[], sel=0, results=[], tool=null, mpages=[], mergePreview=true, fid=0, dragIdx=null; const thumbs=new Map();

const TOOLS={
 merge:{g:"Organisasi",title:"Gabung",desc:"Gabungkan beberapa PDF sesuai urutan berkas. Aktifkan pratinjau untuk mengatur urutan dan menghapus per halaman.",multi:true},
 split:{g:"Organisasi",title:"Pisah",desc:"Klik halaman di pratinjau untuk memilihnya, atau ketik rentang halaman. Klik berkas untuk memilih PDF yang diproses.",multi:false},
 compress:{g:"Organisasi",title:"Kompres",desc:"Perkecil ukuran satu PDF. Klik berkas untuk memilihnya.",multi:false},
 wm:{g:"Organisasi",title:"Watermark",desc:"Tambahkan watermark teks atau gambar ke halaman PDF. Klik berkas untuk memilih PDF yang diproses.",multi:false},

 num:{g:"Organisasi",title:"Nomor Halaman",desc:"Tambahkan nomor halaman ke PDF. Klik berkas untuk memilih PDF yang diproses.",multi:false},
 sign:{g:"Organisasi",title:"Tanda Tangan",desc:"Tempel tanda tangan (digambar atau gambar unggahan) ke halaman PDF. Klik berkas untuk memilih PDF.",multi:false},
 meta:{g:"Organisasi",title:"Metadata",desc:"Lihat, ubah, atau hapus judul, penulis, dan info lain di dalam PDF. Klik berkas untuk memilih PDF.",multi:false},
 i2p:{g:"Konversi",title:"Gambar ke PDF",desc:"Gabungkan gambar PNG atau JPG menjadi satu PDF, dengan pratinjau hasil. Urutan mengikuti daftar berkas.",multi:true},
 txt:{g:"Konversi",title:"PDF ke Teks",desc:"Ambil teks dari PDF menjadi berkas .txt. PDF hasil pindai (gambar) tidak punya teks yang bisa diambil.",multi:false},
 crop:{g:"Organisasi",title:"Potong",desc:"Seret di pratinjau untuk menentukan area yang dipertahankan. Klik berkas untuk memilih PDF yang diproses.",multi:false},
 red:{g:"Organisasi",title:"Sensor",desc:"Gambar kotak hitam di atas bagian rahasia pada pratinjau. Halaman yang disensor dijadikan gambar sehingga teks di bawahnya benar-benar hilang. Klik berkas untuk memilih PDF.",multi:false},
 nup:{g:"Organisasi",title:"Banyak per Lembar",desc:"Susun beberapa halaman dalam satu lembar (2, 4, 6, atau 9). Berguna untuk mencetak hemat kertas. Klik berkas untuk memilih PDF.",multi:false},
 hf:{g:"Organisasi",title:"Header & Footer",desc:"Tambahkan teks di bagian atas dan bawah setiap halaman. Klik berkas untuk memilih PDF yang diproses.",multi:false},

 blank:{g:"Organisasi",title:"Hapus Halaman Kosong",desc:"Deteksi dan hapus halaman kosong otomatis, dengan pratinjau yang bisa disesuaikan. Klik berkas untuk memilih PDF.",multi:false},
 scan:{g:"Konversi",title:"Pindai (Kamera)",desc:"Foto dokumen dengan kamera atau pilih dari galeri, deteksi dan luruskan dokumen, rapikan, lalu jadikan PDF. Urutan mengikuti daftar berkas.",multi:true},
 exi:{g:"Konversi",title:"Ekstrak Gambar",desc:"Ambil gambar yang tertanam di PDF menjadi berkas JPG atau PNG. Klik berkas untuk memilih PDF.",multi:false},

 order:{g:"Organisasi",title:"Atur Halaman (urut, putar, hapus)",desc:"Ubah urutan halaman dengan menyeret thumbnail, putar, gandakan, sisipkan halaman kosong, atau hapus. Klik berkas untuk memilih PDF.",multi:false},
 resz:{g:"Organisasi",title:"Ubah Ukuran Halaman",desc:"Samakan semua halaman ke ukuran kertas tertentu (A4, A3, Letter, dan lainnya). Klik berkas untuk memilih PDF.",multi:false},
 form:{g:"Organisasi",title:"Isi Formulir",desc:"Isi kolom formulir PDF langsung di sini. Klik berkas untuk memilih PDF.",multi:false},
 info:{g:"Organisasi",title:"Info & Cari Teks",desc:"Lihat ringkasan isi PDF (halaman, ukuran, metadata, gambar, anotasi) dan cari kata di seluruh halaman. Klik berkas untuk memilih PDF.",multi:false},
 cln:{g:"Organisasi",title:"Bersihkan PDF",desc:"Hapus data tersembunyi dari PDF sebelum dibagikan: metadata, tautan dan anotasi, bookmark, JavaScript, dan lampiran. Klik berkas untuk memilih PDF.",multi:false},
 addt:{g:"Organisasi",title:"Tambah Teks",desc:"Tulis teks di halaman PDF: klik Tambah, lalu geser teksnya di pratinjau. Bisa banyak teks di banyak halaman. Klik berkas untuk memilih PDF.",multi:false},
 bw:{g:"Organisasi",title:"Hitam Putih (Hemat Tinta)",desc:"Ubah PDF jadi skala abu-abu atau hitam putih murni agar hemat tinta saat dicetak. Halaman dijadikan gambar, jadi teks tidak bisa dicari lagi. Klik berkas untuk memilih PDF.",multi:false},
 tidy:{g:"Organisasi",title:"Rapikan Hasil Pindai",desc:"Luruskan halaman miring, cerahkan latar kusam, dan potong tepi kosong pada PDF hasil pindai atau foto. Halaman dijadikan gambar. Klik berkas untuk memilih PDF.",multi:false},
 cmp:{g:"Organisasi",title:"Bandingkan PDF",desc:"Bandingkan dua PDF halaman demi halaman. Berkas pertama di daftar dianggap versi lama, berkas kedua versi baru. Merah = hanya ada di versi lama, hijau = hanya ada di versi baru.",multi:true},
 ocr:{g:"Konversi",title:"OCR (PDF Pindai)",desc:"Kenali teks pada PDF hasil pindai atau foto, lalu simpan sebagai PDF yang bisa dicari dan disalin, atau sebagai berkas teks. Berjalan di peramban tanpa internet; halaman besar butuh beberapa detik per halaman. Klik berkas untuk memilih PDF.",multi:false},
 p2w:{g:"Konversi",title:"PDF ke Word",desc:"Ubah PDF menjadi dokumen Word (.docx) berisi teks, paragraf, tabel, dan gambar. PDF hasil pindai (berupa gambar) tidak berisi teks, jadi belum bisa dikonversi tanpa OCR.",multi:false},
 w2p:{g:"Konversi",title:"Word ke PDF",desc:"Ubah satu atau beberapa berkas Word (.docx) menjadi PDF. Teks, judul, daftar, tabel sederhana, dan gambar ikut terbawa.",multi:true},
 img:{g:"Konversi",title:"PDF ke Gambar",desc:"Ubah halaman PDF menjadi gambar PNG atau JPG. Pilih halaman lewat pratinjau, atau biarkan kosong untuk semua halaman.",multi:false}};

(function(){const eq=document.querySelector(".eq"); if(!eq) return; const base=[...eq.children].map(e=>e.getAttribute("style")); const fit=()=>{const n=Math.max(8,Math.round((eq.clientWidth+3)/11)); while(eq.children.length<n){const i=document.createElement("i");i.setAttribute("style",base[eq.children.length%base.length]);eq.append(i)} while(eq.children.length>n) eq.lastChild.remove()}; fit(); if(window.ResizeObserver) new ResizeObserver(fit).observe(eq); else addEventListener("resize",fit)})();
let grpSel="Organisasi";
function showGrp(g){grpSel=g; if(tool) $("#back").click(); $("#q").value=""; drawList(); $("#listView").hidden=false}
function drawList(){
  const q=$("#q").value.trim().toLowerCase(), box=$("#tools"); box.innerHTML=""; let n=0, lg=null;
  $("#bOrg").classList.toggle("on",grpSel==="Organisasi"); $("#bConv").classList.toggle("on",grpSel==="Konversi"); $("#bOrg").setAttribute("aria-pressed",grpSel==="Organisasi"); $("#bConv").setAttribute("aria-pressed",grpSel==="Konversi");
  const ents=Object.entries(TOOLS), gs=[...new Set(ents.map(([,t])=>t.g))];
  const SUBS=[["Susun halaman",["merge","split","order","blank","resz","crop","nup"]],["Tambah ke halaman",["wm","num","hf","sign","addt","form"]],["Perbaiki tampilan",["compress","bw","tidy"]],["Periksa & bersihkan",["info","cmp","meta","cln","red"]]], SUBOF={}, SUBN=[]; SUBS.forEach(([s,l])=>l.forEach(k=>{SUBOF[k]=s;SUBN.push(k)}));
  const so=k=>{const i=SUBN.indexOf(k);return i<0?999:i};
  ents.sort((a,b)=>(gs.indexOf(a[1].g)-gs.indexOf(b[1].g))||(a[1].g==="Organisasi"?so(a[0])-so(b[0]):0));
  let lastSub=null;
  ents.forEach(([k,t])=>{
    if(q?!t.title.toLowerCase().includes(q):t.g!==grpSel) return; n++;
    if(q&&t.g!==lg){lg=t.g;const h=document.createElement("div");h.className="grp";h.textContent=lg;box.append(h)}
    if(!q&&t.g==="Organisasi"&&SUBOF[k]&&SUBOF[k]!==lastSub){lastSub=SUBOF[k];const h=document.createElement("div");h.className="grp";h.textContent=lastSub;box.append(h)}
    const b=document.createElement("button"); b.className="tool"; b.innerHTML=(IC[k]||IC.doc)+"<span>"+t.title+"</span>";
    b.onclick=()=>openTool(k); box.append(b);
  });
  $("#noTool").hidden=n>0;
}
$("#q").oninput=drawList;
function clearAll(){odFile=null;odL=[];frmFile=null;frmGet=[];blFile=null;blInk=null;blX=new Set();rdFile=null;rdR={};rdSel=-1;cpFile=null;sgFile=null;sgPos=null;txFile=null;txItems=[];txSel=-1;sgOv=null;rotFile=null;rotD=[];rotX=new Set();files=[];mpages=[];sel=0;results=[];selFile=null;sPick=new Set();cur=0;mcur=0;tileEls=[];try{thumbs.clear()}catch(e){}const rs=$("#res");if(rs)rs.hidden=true;setSt("")}
$("#back").onclick=()=>{clearAll();tool=null;setAccept("pdf");$("#toolView").hidden=true;$("#listView").hidden=false;drawFiles()};

function setAccept(n){
  $("#fi").accept=n==="docx"?".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document":n==="img"?"image/png,image/jpeg,.png,.jpg,.jpeg":"application/pdf,.pdf";
  const h=document.querySelector(".hint"); if(h) h.textContent=n==="docx"?"Seret berkas Word (.docx) ke sini atau klik tombol di atas":n==="img"?"Seret gambar PNG atau JPG ke sini atau klik tombol di atas":"Seret berkas PDF ke sini atau klik tombol di atas";
}
const needOf=k=>k==="w2p"?"docx":(k==="i2p"||k==="scan")?"img":"pdf";
function openTool(k){
  if(tool&&tool!==k) clearAll();
  tool=k; const t=TOOLS[k];
  const need=needOf(k);
  if(files.some(x=>(x.kind||"pdf")!==need)){files=[];mpages=[];sel=0;results=[];$("#res").hidden=true}
  setAccept(need);
  $("#listView").hidden=true; $("#toolView").hidden=false;
  $("#tTitle").textContent=t.title; $("#tDesc").textContent=t.desc;
  const o=$("#opts");
  if(k==="merge"){o.innerHTML='<label class="chk"><input type="checkbox" id="pv"> Tampilkan pratinjau halaman</label><p class="note">Dengan pratinjau, halaman bisa digeser dan dihapus satu per satu. Tanpa pratinjau, semua halaman tiap berkas digabung sesuai urutan berkas.</p><button class="btn pri full" id="go">Gabungkan</button>';$("#pv").checked=mergePreview;$("#pv").onchange=()=>{mergePreview=$("#pv").checked;drawFiles()}}
  if(k==="split") o.innerHTML='<label for="ranges">Halaman terpilih (otomatis dari pratinjau, atau ketik: 1-3, 5, 8-10)</label><input type="text" id="ranges" placeholder="1-3, 5, 8-10"><label for="sfmt">Format hasil</label><select id="sfmt"><option value="pdf">PDF</option><option value="jpg">JPG (gambar)</option></select><div id="modeBox"><label for="smode">Pengelompokan PDF</label><select id="smode"><option value="sep">Satu file per rentang</option><option value="one">Satu file gabungan</option><option value="each">Satu file per halaman</option></select></div><div id="jqBox" hidden><label for="jq">Kualitas JPG</label><select id="jq"><option value="0.92|2.5">Tinggi (file besar)</option><option value="0.8|1.8" selected>Sedang</option><option value="0.6|1.2">Rendah (file kecil)</option></select></div><p class="note" id="fmtNote"></p><button class="btn pri full" id="go">Pisahkan</button>';
  if(k==="compress") o.innerHTML='<label for="cmode">Jenis kompresi</label><select id="cmode"><option value="keep" selected>Pertahankan teks</option><option value="flat">Halaman jadi gambar</option></select><label for="level">Tingkat kompresi</label><select id="level"><option value="0">Rendah (kualitas tinggi)</option><option value="1" selected>Sedang</option><option value="2">Tinggi (ukuran terkecil)</option><option value="target">Sesuai ukuran maksimal</option></select><div id="tgtBox" hidden><label for="tgtVal">Ukuran maksimal</label><div class="two"><input type="text" id="tgtVal" inputmode="decimal" value="1"><select id="tgtUnit" style="width:86px"><option value="1048576" selected>MB</option><option value="1024">KB</option></select></div></div><p class="note" id="cmpNote">Teks, font, dan tampilan halaman tidak diubah, jadi teks tetap bisa dicari dan disalin. Hanya gambar JPEG di dalam PDF yang diperkecil. PDF yang hampir seluruhnya teks hanya menyusut sedikit.</p><button class="btn pri full" id="go">Kompres</button>';
  if(k==="split"){
    const r=$("#ranges");r.value=rangesText(sPick);r.oninput=onRanges;
    const NOTE={sep:"Tiap rentang yang dipisah koma menjadi satu PDF. Contoh \"1-3, 5\" menghasilkan 2 file: halaman 1–3 dan halaman 5.",one:"Semua halaman terpilih digabung menjadi satu PDF. Contoh \"1-3, 5\" menghasilkan 1 file berisi 4 halaman.",each:"Tiap halaman terpilih menjadi PDF sendiri. Contoh \"1-3, 5\" menghasilkan 4 file. Jika belum ada yang dipilih, semua halaman dipisah.",jpg:"JPG selalu menghasilkan satu gambar per halaman terpilih, atau semua halaman jika belum ada yang dipilih."};
    const upd=()=>{const j=$("#sfmt").value==="jpg";$("#modeBox").hidden=j;$("#jqBox").hidden=!j;$("#fmtNote").textContent=j?NOTE.jpg:NOTE[$("#smode").value]};
    $("#sfmt").onchange=upd;$("#smode").onchange=upd;upd();
  }
  if(k==="compress"){const sync=()=>{$("#tgtBox").hidden=$("#level").value!=="target";$("#cmpNote").textContent=$("#cmode").value==="keep"?"Teks, font, dan tampilan halaman tidak diubah, jadi teks tetap bisa dicari dan disalin. Hanya gambar JPEG di dalam PDF yang diperkecil. PDF yang hampir seluruhnya teks hanya menyusut sedikit.":"Tiap halaman diubah menjadi gambar JPEG. Teks tidak lagi bisa dipilih atau dicari, dan PDF yang sudah ringan bisa menjadi lebih besar."};$("#level").onchange=sync;$("#cmode").onchange=sync}
  if(k==="wm"){
    o.innerHTML='<label for="wmType">Jenis watermark</label><select id="wmType"><option value="text">Teks</option><option value="img">Gambar (logo)</option></select>'
    +'<div id="wmTx"><label for="wmText">Teks watermark</label><input type="text" id="wmText" value="RAHASIA" maxlength="80"><div class="wmrow"><div><label for="wmFont">Jenis font</label><select id="wmFont"><option value="helv">Helvetica (sans-serif)</option><option value="times">Times (serif)</option><option value="cour">Courier (monospasi)</option><option value="custom">Font sendiri (.ttf/.otf)</option></select></div><div><label>Gaya</label><label class="chk"><input type="checkbox" id="wmBold" checked> Tebal</label><label class="chk"><input type="checkbox" id="wmItalic"> Miring</label></div></div><div id="wmFf" hidden><label for="wmFontFile">Berkas font (.ttf atau .otf)</label><input type="file" id="wmFontFile" accept=".ttf,.otf"></div><div class="wmrow"><div><label for="wmSize">Ukuran (pt)</label><input type="number" id="wmSize" value="64" min="8" max="400"></div><div><label for="wmColor">Warna</label><input type="color" id="wmColor" value="#808080"></div></div></div>'
    +'<div id="wmIm" hidden><label for="wmImg">Berkas gambar (PNG atau JPG)</label><input type="file" id="wmImg" accept="image/png,image/jpeg"><label for="wmScale">Lebar gambar (% dari lebar halaman)</label><input type="number" id="wmScale" value="40" min="5" max="100"></div>'
    +'<label for="wmOp">Transparansi: <span id="wmOpV">30</span>% (makin besar makin jelas)</label><input type="range" id="wmOp" min="5" max="100" value="30">'
    +'<div class="wmrow"><div><label for="wmAng">Sudut</label><select id="wmAng"><option value="45" selected>Miring 45°</option><option value="0">Lurus 0°</option><option value="-45">Miring -45°</option><option value="90">Tegak 90°</option></select></div><div><label for="wmPos">Posisi</label><select id="wmPos"><option value="center">Di tengah</option><option value="tile">Diulang (ubin)</option></select></div></div>'
    +'<label for="wmPages">Halaman (kosong = semua halaman)</label><input type="text" id="wmPages" placeholder="1-3, 5, 8-10">'
    +'<button class="btn full" id="wmPrev" type="button" style="margin-top:12px">Pratinjau halaman pertama</button><div id="wmPv"></div>'
    +'<button class="btn pri full" id="go" style="margin-top:12px">Tambahkan watermark</button>';
    const tg=()=>{const im=$("#wmType").value==="img";$("#wmTx").hidden=im;$("#wmIm").hidden=!im};
    const fg=()=>{const c=$("#wmFont").value==="custom";$("#wmFf").hidden=!c;$("#wmBold").disabled=c;$("#wmItalic").disabled=c};$("#wmFont").onchange=fg; $("#wmType").onchange=tg; $("#wmOp").oninput=()=>{$("#wmOpV").textContent=$("#wmOp").value};
    $("#wmPrev").onclick=wmPreview;
  }
  if(k==="i2p") o.innerHTML='<label for="ipSize">Ukuran halaman</label><select id="ipSize"><option value="auto" selected>A4 otomatis (tegak/mendatar sesuai gambar)</option><option value="a4p">A4 tegak</option><option value="a4l">A4 mendatar</option><option value="img">Ikuti ukuran gambar</option></select><label for="ipMar">Margin</label><select id="ipMar"><option value="0">Tanpa margin</option><option value="24" selected>Kecil</option><option value="48">Sedang</option></select><label for="ipFit">Penyesuaian foto ke kertas</label><select id="ipFit"><option value="fit" selected>Muat utuh (bisa ada ruang kosong)</option><option value="fill">Isi penuh (tepi terpotong)</option><option value="stretch">Regangkan (bisa sedikit melar)</option></select><label class="chk" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="ipTrim"> Buang sisa tepi kosong dan gelap di sekeliling dokumen</label><p class="note">Gambar PNG atau JPG. Urutan halaman mengikuti daftar berkas: geser berkas atau pakai tombol ↑↓.</p><button class="btn pri full" id="go" style="margin-top:12px">Buat PDF</button>';
  if(k==="num") o.innerHTML='<label for="pnFmt">Format</label><select id="pnFmt"><option value="n">1</option><option value="h">Halaman 1</option><option value="nt">1 / 10</option><option value="ht">Halaman 1 dari 10</option></select><div class="wmrow"><div><label for="pnPos">Posisi</label><select id="pnPos"><option value="bc">Bawah tengah</option><option value="br">Bawah kanan</option><option value="bl">Bawah kiri</option><option value="tc">Atas tengah</option><option value="tr">Atas kanan</option><option value="tl">Atas kiri</option></select></div><div><label for="pnSize">Ukuran (pt)</label><input type="number" id="pnSize" value="11" min="6" max="48"></div></div><div class="wmrow"><div><label for="pnStart">Mulai dari nomor</label><input type="number" id="pnStart" value="1" min="0"></div><div><label for="pnCol">Warna</label><input type="color" id="pnCol" value="#000000"></div></div><label for="pnPages">Halaman bernomor (kosong = semua)</label><input type="text" id="pnPages" placeholder="2-10"><button class="btn pri full" id="go" style="margin-top:12px">Tambahkan nomor</button>';
  if(k==="sign"){
    o.innerHTML='<label for="sgC">Gambar tanda tangan di kotak ini</label><canvas id="sgC" width="320" height="140" style="width:100%;max-width:320px;background:#fff;border:1px solid var(--line);border-radius:8px;touch-action:none;display:block"></canvas><div class="wmrow" style="margin-top:6px"><button class="btn sm" id="sgClr" type="button">Hapus coretan</button><input type="color" id="sgCol" value="#1a2a6c" aria-label="Warna tinta"></div><label for="sgImg">Atau unggah gambar tanda tangan (PNG/JPG)</label><input type="file" id="sgImg" accept="image/png,image/jpeg"><label for="sgW">Lebar tanda tangan (% lebar halaman)</label><input type="number" id="sgW" value="25" min="5" max="80"><p class="note">Pratinjau halaman muncul di area kerja. Seret tanda tangan untuk memindahkannya, tarik kotak kecil di sudutnya untuk mengubah ukuran. Pindah halaman dengan ◀ ▶.</p><button class="btn pri full" id="go" style="margin-top:12px">Tempel tanda tangan</button>';
    sgInit();
  }
  if(k==="meta"){
    o.innerHTML='<button class="btn full" id="mtRead" type="button">Baca dari berkas terpilih</button><label for="mtT">Judul</label><input type="text" id="mtT"><label for="mtA">Penulis</label><input type="text" id="mtA"><label for="mtS">Subjek</label><input type="text" id="mtS"><label for="mtK">Kata kunci (pisahkan dengan koma)</label><input type="text" id="mtK"><label class="chk"><input type="checkbox" id="mtClr"> Hapus semua metadata (termasuk pembuat dan aplikasi)</label><p class="note">Isi kolom di atas yang kosong akan dihapus dari PDF. Tekan "Baca dari berkas" dulu agar nilai lama terisi.</p><button class="btn pri full" id="go" style="margin-top:12px">Terapkan metadata</button>';
    $("#mtRead").onclick=mtRead;
  }
  if(k==="txt") o.innerHTML='<p class="note">Teks diambil per halaman dengan penanda "--- Halaman N ---". Urutan baris mengikuti isi PDF dan bisa berbeda dari tampilannya untuk tata letak yang rumit.</p><button class="btn pri full" id="go" style="margin-top:12px">Ekstrak teks</button>';
  if(k==="crop"){
    o.innerHTML='<label for="cpMode">Terapkan ke</label><select id="cpMode"><option value="all">Semua halaman</option><option value="one">Hanya halaman yang tampil</option></select><p class="note" style="margin-top:12px">Area dipakai relatif terhadap ukuran tiap halaman. Jarak dari tepi halaman (%), bisa diketik atau diatur dengan menyeret di pratinjau.</p><div class="wmrow"><div><label for="cpT">Atas</label><input type="number" id="cpT" min="0" max="95" step="0.5"></div><div><label for="cpB">Bawah</label><input type="number" id="cpB" min="0" max="95" step="0.5"></div></div><div class="wmrow"><div><label for="cpL">Kiri</label><input type="number" id="cpL" min="0" max="95" step="0.5"></div><div><label for="cpR">Kanan</label><input type="number" id="cpR" min="0" max="95" step="0.5"></div></div><p class="note">Bagian di luar area hanya disembunyikan (CropBox), isinya tetap ada di berkas. Jangan andalkan ini untuk menyembunyikan data rahasia.</p><button class="btn pri full" id="go" style="margin-top:12px">Potong halaman</button>';
    ["#cpT","#cpB","#cpL","#cpR"].forEach(i=>$(i).oninput=cpInputs); cpSync();
  }
  if(k==="red") o.innerHTML='<label for="rdDpi">Kualitas halaman yang disensor</label><select id="rdDpi"><option value="100">Hemat (100 dpi, berkas kecil)</option><option value="150" selected>Sedang (150 dpi)</option><option value="200">Tinggi (200 dpi, berkas besar)</option></select><p class="note" style="margin-top:12px">Hanya halaman yang punya kotak sensor yang dijadikan gambar (teksnya tidak bisa dicari lagi). Halaman lain tidak berubah. Berkas hasil juga tidak membawa metadata asli.</p><button class="btn pri full" id="go" style="margin-top:12px">Terapkan sensor</button>';
  if(k==="nup") o.innerHTML='<label for="nuN">Halaman per lembar</label><select id="nuN"><option value="2">2</option><option value="4" selected>4</option><option value="6">6</option><option value="9">9</option></select><div class="wmrow"><div><label for="nuOri">Orientasi lembar</label><select id="nuOri"><option value="auto">Otomatis</option><option value="port">Tegak</option><option value="land">Mendatar</option></select></div><div><label for="nuMar">Margin</label><select id="nuMar"><option value="0">Tanpa</option><option value="18" selected>Kecil</option><option value="36">Sedang</option></select></div></div><label for="nuSz">Ukuran lembar</label><select id="nuSz"><option value="a4">A4</option><option value="first">Ikuti ukuran halaman pertama</option></select><label class="chk"><input type="checkbox" id="nuBd" checked> Garis tepi di setiap halaman</label><button class="btn pri full" id="go" style="margin-top:12px">Susun halaman</button>';
  if(k==="hf") o.innerHTML='<p class="note">Isi kolom yang diperlukan, sisanya kosongkan. Kode yang bisa dipakai: {n} nomor halaman, {total} jumlah halaman, {tanggal}, dan {nama} (nama berkas).</p><label for="hfH0">Header</label><div class="hf3"><input type="text" id="hfH0" placeholder="Kiri" aria-label="Header kiri" maxlength="120"><input type="text" id="hfH1" placeholder="Tengah" aria-label="Header tengah" maxlength="120"><input type="text" id="hfH2" placeholder="Kanan" aria-label="Header kanan" maxlength="120"></div><label for="hfF0">Footer</label><div class="hf3"><input type="text" id="hfF0" placeholder="Kiri" aria-label="Footer kiri" maxlength="120"><input type="text" id="hfF1" placeholder="Tengah" aria-label="Footer tengah" maxlength="120"><input type="text" id="hfF2" placeholder="Kanan" aria-label="Footer kanan" maxlength="120"></div><div class="wmrow"><div><label for="hfSize">Ukuran (pt)</label><input type="number" id="hfSize" value="10" min="6" max="36"></div><div><label for="hfCol">Warna</label><input type="color" id="hfCol" value="#555555"></div></div><label for="hfMar">Jarak dari tepi</label><select id="hfMar"><option value="20">Dekat</option><option value="32" selected>Sedang</option><option value="48">Jauh</option></select><label for="hfPages">Halaman (kosong = semua)</label><input type="text" id="hfPages" placeholder="2-10"><label class="chk"><input type="checkbox" id="hfSkip"> Lewati halaman pertama</label><button class="btn pri full" id="go" style="margin-top:12px">Tambahkan teks</button>';
  if(k==="exi") o.innerHTML='<label class="chk"><input type="checkbox" id="exMin" checked> Abaikan gambar kecil (ikon, garis, di bawah 64 px)</label><p class="note">JPEG diambil apa adanya tanpa mengubah kualitas. Gambar lain disimpan sebagai PNG. Jika hasilnya lebih dari satu, tersedia tombol Simpan ZIP. Gambar berformat khusus dilewati.</p><button class="btn pri full" id="go" style="margin-top:12px">Ekstrak gambar</button>';
  if(k==="blank"){
    o.innerHTML='<label for="blS">Kepekaan deteksi</label><select id="blS"><option value="0">Ketat (hanya yang putih bersih)</option><option value="1" selected>Sedang (abaikan nomor halaman kecil)</option><option value="2">Longgar (abaikan juga bintik hasil pindai)</option></select><p class="note">Halaman terdeteksi langsung ditandai ✕ di area kerja. Klik halaman untuk menambah atau membatalkan tanda.</p><button class="btn pri full" id="go" style="margin-top:12px">Hapus halaman bertanda</button>';
    $("#blS").onchange=()=>{if(blInk){blApply();if(blUpd)blUpd()}};
  }
  if(k==="scan"){
    o.innerHTML='<button class="btn pri full" id="scCam" type="button">📷 Ambil foto dengan kamera</button><input type="file" id="scIn" accept="image/*" capture="environment" hidden><label class="chk" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="scAuto" checked> Buka editor potong/luruskan setelah foto diambil</label><p class="note">Di ponsel tombol ini membuka kamera. Di komputer, pakai tombol Tambah untuk memilih gambar. Ambil foto satu per satu, lalu atur urutannya di daftar berkas. Tombol ✂ di tiap foto mendeteksi dokumen otomatis, meluruskannya ke ukuran kertas, dan sudutnya bisa digeser satu per satu.</p><label>Filter</label><div class="fstrip" id="scStrip" role="listbox" aria-label="Filter"></div><select id="scF" hidden><option value="orig">Original</option><option value="bright">Cerahkan</option><option value="magic">Warna Ajaib</option><option value="pro">Magic Pro</option><option value="nosh">Tanpa Bayangan</option><option value="doc" selected>Dokumen</option><option value="hp">H&amp;P</option><option value="save">Hemat</option><option value="gray">Abu-abu</option><option value="inv">Balik</option></select><div id="scBwRow" hidden><label for="scBw">Ketebalan hitam: <span id="scBwV">0</span> (tambah jika teks tipis hilang, kurangi jika foto atau latar terlalu hitam; berlaku untuk H&P dan Hemat)</label><input type="range" id="scBw" min="-40" max="40" value="0"></div><div class="wmrow"><div><label for="scSz">Ukuran halaman</label><select id="scSz"><option value="auto" selected>A4 otomatis (tegak/mendatar sesuai foto)</option><option value="a4p">A4 tegak</option><option value="a4l">A4 mendatar</option><option value="img">Ikuti foto</option></select></div><div><label for="scMar">Margin</label><select id="scMar"><option value="0" selected>Tanpa</option><option value="18">Kecil</option><option value="36">Sedang</option></select></div></div><label for="scFit">Penyesuaian foto ke kertas</label><select id="scFit"><option value="fit" selected>Muat utuh (bisa ada ruang kosong)</option><option value="fill">Isi penuh (tepi terpotong)</option><option value="stretch">Regangkan (bisa sedikit melar)</option></select><label class="chk" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="scTrim" checked> Buang sisa tepi kosong dan gelap di sekeliling dokumen</label><button class="btn pri full" id="go" style="margin-top:12px">Buat PDF</button>';
    $("#scBw").oninput=()=>{$("#scBwV").textContent=$("#scBw").value};
    buildStrip();
    $("#scCam").onclick=()=>$("#scIn").click(); $("#scIn").onchange=async e=>{
      const fs=[...e.target.files]; e.target.value=""; const n0=files.length; await addFiles(fs);
      if(!$("#scAuto")||!$("#scAuto").checked) return;
      const nf=files.slice(n0);
      for(let i=0;i<nf.length;i++){ if(!files.includes(nf[i])) continue; if(await cropEdit(nf[i],"Potong foto"+(nf.length>1?" ("+(i+1)+" dari "+nf.length+")":""))) drawFiles() }
    };
  }
  if(k==="order") o.innerHTML='<p class="note">Atur halaman di area kerja: seret thumbnail untuk memindahkan, putar dengan ↶ ↷, atau pakai tombol lain di bawahnya. Perubahan baru dipakai setelah tombol di bawah ditekan.</p><button class="btn pri full" id="go" style="margin-top:12px">Terapkan urutan</button>';
  if(k==="resz") o.innerHTML='<label for="rzSz">Ukuran kertas</label><select id="rzSz"><option value="a4" selected>A4</option><option value="a3">A3</option><option value="a5">A5</option><option value="letter">Letter</option><option value="legal">Legal</option></select><div class="wmrow"><div><label for="rzOri">Orientasi</label><select id="rzOri"><option value="auto">Ikuti tiap halaman</option><option value="port">Tegak</option><option value="land">Mendatar</option></select></div><div><label for="rzMar">Margin</label><select id="rzMar"><option value="0">Tanpa</option><option value="18" selected>Kecil</option><option value="36">Sedang</option></select></div></div><label for="rzMode">Cara menyesuaikan</label><select id="rzMode"><option value="fit" selected>Muat utuh (bisa ada ruang kosong)</option><option value="fill">Penuh (tepi bisa terpotong)</option></select><p class="note">Isi halaman tetap berupa vektor dan teks, tidak diubah jadi gambar. Margin hanya dipakai pada cara "Muat utuh".</p><button class="btn pri full" id="go" style="margin-top:12px">Ubah ukuran</button>';
  if(k==="form") o.innerHTML='<label class="chk"><input type="checkbox" id="frmFlat"> Ratakan setelah diisi (kolom tidak bisa diubah lagi)</label><p class="note">Kolom formulir muncul di area kerja. Hanya kolom yang kamu ubah yang ditulis ulang. Huruf di luar Latin tidak didukung font bawaan PDF.</p><button class="btn pri full" id="go" style="margin-top:12px">Simpan formulir</button>';
  if(k==="p2w") o.innerHTML='<label class="chk"><input type="checkbox" id="p2Img" checked> Sertakan gambar</label><label class="chk"><input type="checkbox" id="p2Tbl" checked> Deteksi tabel</label><label class="chk"><input type="checkbox" id="p2Bd" checked> Beri garis pada tabel</label><p class="note">Teks, paragraf, tabel, dan gambar dibawa ke Word. Tabel dikenali dari kolom teks yang sejajar, jadi tabel dengan tata letak rumit atau teks berkolom koran bisa kurang tepat. PDF hasil pindai tetap butuh OCR.</p><button class="btn pri full" id="go">Ubah ke Word</button>';
  if(k==="w2p") o.innerHTML='<p class="note">Hanya format .docx (bukan .doc lama). Font diganti dengan font standar PDF; header, footer, dan kotak teks tidak ikut. Beberapa berkas bisa diubah sekaligus.</p><button class="btn pri full" id="go">Ubah ke PDF</button>';
  if(k==="img"){
    o.innerHTML='<label for="ranges">Halaman terpilih (kosong = semua halaman)</label><input type="text" id="ranges" placeholder="1-3, 5, 8-10"><label for="ifmt">Format gambar</label><select id="ifmt"><option value="png">PNG (tajam, file besar)</option><option value="jpg">JPG (file lebih kecil)</option></select><label for="iq">Resolusi</label><select id="iq"><option value="1.4">Rendah (~100 dpi)</option><option value="2.1" selected>Standar (~150 dpi)</option><option value="3.1">Tinggi (~220 dpi)</option></select><p class="note">Satu gambar per halaman. Jika hasilnya lebih dari satu, tersedia tombol untuk menyimpan semuanya sebagai ZIP.</p><button class="btn pri full" id="go">Ubah ke gambar</button>';
    const r=$("#ranges");r.value=rangesText(sPick);r.oninput=onRanges;
  }
  if(k==="info") o.innerHTML='<label for="inQ">Cari kata (kosongkan untuk ringkasan saja)</label><input type="text" id="inQ" placeholder="mis. faktur"><label class="chk"><input type="checkbox" id="inCase"> Peka huruf besar/kecil</label><button class="btn pri full" id="go" style="margin-top:12px">Analisis & cari</button><div id="inOut" style="margin-top:12px"></div>';
  if(k==="cln") o.innerHTML='<label class="chk"><input type="checkbox" id="clMeta" checked> Metadata (judul, penulis, pembuat, tanggal, XMP)</label><label class="chk"><input type="checkbox" id="clAnn" checked> Tautan dan anotasi (kolom formulir tetap)</label><label class="chk"><input type="checkbox" id="clBm" checked> Bookmark / daftar isi</label><label class="chk"><input type="checkbox" id="clJs" checked> JavaScript, aksi otomatis, dan lampiran</label><p class="note">Teks dan tampilan halaman tidak berubah. Data yang dihapus benar-benar dibuang dari berkas, bukan hanya disembunyikan.</p><button class="btn pri full" id="go" style="margin-top:12px">Bersihkan PDF</button>';
  if(k==="addt"){
    o.innerHTML='<label for="txT">Teks (Enter = baris baru)</label><textarea id="txT" rows="3" style="width:100%;font:inherit;color:var(--ink);background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:8px 10px"></textarea><div class="wmrow"><div><label for="txS">Ukuran (pt)</label><input type="number" id="txS" value="18" min="4" max="200"></div><div><label for="txC">Warna</label><input type="color" id="txC" value="#000000"></div></div><label for="txF">Font</label><select id="txF"><option value="helv">Helvetica</option><option value="helvb">Helvetica Tebal</option><option value="times">Times</option><option value="timesb">Times Tebal</option><option value="cour">Courier</option></select><button class="btn full" id="txAdd" type="button">+ Tambah teks di halaman ini</button><button class="btn full" id="txDel" type="button" style="margin-top:8px">Hapus teks terpilih</button><p class="note">Klik teks di pratinjau untuk memilihnya, lalu geser atau ubah isinya di sini. Hanya huruf Latin yang didukung font standar PDF.</p><button class="btn pri full" id="go" style="margin-top:12px">Simpan teks ke PDF</button>';
    txInit();
  }
  if(k==="bw") o.innerHTML='<label for="bwM">Mode</label><select id="bwM"><option value="bw" selected>Hitam putih murni (paling hemat)</option><option value="gray">Skala abu-abu</option></select><label for="bwD">Ketajaman</label><select id="bwD"><option value="100">Hemat (100 dpi)</option><option value="150" selected>Sedang (150 dpi)</option><option value="200">Tinggi (200 dpi)</option></select><label for="bwT">Ambang hitam putih: <span id="bwTv">0</span> (tambah jika teks tipis hilang, kurangi jika latar ikut hitam)</label><input type="range" id="bwT" min="-60" max="60" value="0"><label for="bwO">Hasil</label><select id="bwO"><option value="pdf" selected>Satu PDF</option><option value="png">Gambar PNG per halaman</option></select><button class="btn pri full" id="go" style="margin-top:12px">Ubah ke hitam putih</button>';
  if(k==="tidy") o.innerHTML='<label class="chk"><input type="checkbox" id="tdD" checked> Luruskan halaman miring</label><label class="chk"><input type="checkbox" id="tdB" checked> Cerahkan latar (hilangkan bayangan dan warna kusam)</label><label class="chk"><input type="checkbox" id="tdT" checked> Potong tepi kosong</label><label for="tdM">Warna</label><select id="tdM"><option value="color" selected>Tetap berwarna</option><option value="gray">Skala abu-abu</option></select><label for="tdQ">Ketajaman</label><select id="tdQ"><option value="150">Sedang (150 dpi)</option><option value="200" selected>Tinggi (200 dpi)</option><option value="300">Sangat tinggi (300 dpi)</option></select><button class="btn pri full" id="go" style="margin-top:12px">Rapikan</button>';
  if(k==="cmp") o.innerHTML='<label class="chk"><input type="checkbox" id="cmOnly" checked> Hanya halaman yang berbeda di PDF hasil</label><p class="note">Tambahkan dua berkas PDF. Urutan bisa digeser di daftar: yang pertama = versi lama, yang kedua = versi baru. Perbandingan berdasarkan tampilan halaman, jadi perubahan kecil pada gambar atau tata letak ikut terdeteksi.</p><button class="btn pri full" id="go" style="margin-top:12px">Bandingkan</button><div id="cmOut" style="margin-top:12px"></div>';
  if(k==="bw"){ $("#bwT").oninput=()=>{$("#bwTv").textContent=$("#bwT").value} }
  if(k==="ocr") o.innerHTML='<label for="ocL">Bahasa teks</label><select id="ocL"><option value="ind+eng" selected>Indonesia + Inggris</option><option value="ind">Indonesia</option><option value="eng">Inggris</option></select><label for="ocO">Hasil</label><select id="ocO"><option value="pdf" selected>PDF yang bisa dicari (tampilan asli tetap)</option><option value="txt">Berkas teks (.txt)</option></select><label for="ocR">Halaman (kosong = semua halaman)</label><input type="text" id="ocR" placeholder="1-3, 5, 8-10"><p class="note">Pemakaian pertama menyiapkan mesin OCR dulu, sekitar beberapa detik. Hasil terbaik untuk teks cetak yang lurus dan jelas. Tulisan tangan tidak dikenali dengan baik. Di hasil PDF, teks disisipkan tak terlihat di atas gambar halaman.</p><button class="btn pri full" id="go" style="margin-top:12px">Jalankan OCR</button>';
  $("#go").onclick=()=>run(k);
  restoreOpts(k);
  setSt(""); drawFiles();
}

/* berkas */
const pick=()=>$("#fi").click();
$("#add").onclick=pick; $("#add2").onclick=pick;
$("#fi").onchange=e=>{addFiles([...e.target.files]);e.target.value=""};
const dz=$("#drop");
["dragover","dragenter"].forEach(v=>document.addEventListener(v,e=>{e.preventDefault();dz.classList.add("over")}));
["dragleave","drop"].forEach(v=>document.addEventListener(v,e=>{e.preventDefault();dz.classList.remove("over")}));
document.addEventListener("drop",e=>addFiles([...e.dataTransfer.files]));

async function addFiles(fs){
  const need=needOf(tool); fs=fs.filter(f=>need==="docx"?/\.docx$/i.test(f.name):need==="img"?(/\.(png|jpe?g)$/i.test(f.name)||/^image\/(png|jpeg)$/i.test(f.type)):isPdf(f)); if(!fs.length) return; setSt("Membaca berkas…");
  for(const f of fs){
    try{
      const bytes=new Uint8Array(await f.arrayBuffer());
      if(need==="docx"){files.push({id:++fid,name:f.name,bytes,pages:0,kind:"docx"});continue}
      if(need==="img"){files.push({id:++fid,name:f.name,bytes,pages:0,kind:"img",png:/png$/i.test(f.type)||/\.png$/i.test(f.name)});continue}
      const d=await PDFLib.PDFDocument.load(bytes,{ignoreEncryption:true});
      const o={id:++fid,name:f.name,bytes,pages:d.getPageCount()}; files.push(o); for(let i=0;i<o.pages;i++) mpages.push({f:o,i});
    }catch(e){ setSt("Tidak bisa membaca "+f.name+". Berkas mungkin rusak atau terkunci.","err"); drawFiles(); return }
  }
  setSt(""); drawFiles();
}
let fdrag=null;
function moveFile(from,to){
  if(to<0||to>=files.length||from===to) return;
  const f=files[from], target=files[to];
  files.splice(from,1); files.splice(to,0,f);
  const block=mpages.filter(p=>p.f===f), rest=mpages.filter(p=>p.f!==f);
  let at;
  if(to>from){let last=-1;rest.forEach((p,k)=>{if(p.f===target)last=k});at=last>=0?last+1:rest.length}
  else{at=rest.findIndex(p=>p.f===target);if(at<0)at=0}
  mpages=[...rest.slice(0,at),...block,...rest.slice(at)];
  drawFiles();
}
function removeFile(i){const f=files[i];files.splice(i,1);mpages=mpages.filter(p=>p.f!==f);drawFiles()}
let tq=Promise.resolve();
const jobs=new WeakMap();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const j=jobs.get(e.target);if(j)queueThumb(j)}),{rootMargin:"300px"});
async function renderThumb(f,i,w=200){
  if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
  const pdf=await f.pdfP, pg=await pdf.getPage(i+1), v1=pg.getViewport({scale:1}), v=pg.getViewport({scale:w/v1.width});
  const c=document.createElement("canvas"); c.width=Math.ceil(v.width); c.height=Math.ceil(v.height);
  const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:x,viewport:v}).promise;
  const u=c.toDataURL("image/jpeg",.7); pg.cleanup(); return u;
}
function queueThumb(j){
  tq=tq.then(async()=>{
    let u=thumbs.get(j.key);
    if(!u){u=await renderThumb(j.p.f,j.p.i);thumbs.set(j.key,u)}
    if(j.th.isConnected){[...j.th.childNodes].forEach(n=>{if(n.nodeType===3||n.tagName==="IMG")n.remove()});const im=document.createElement("img");im.src=u;im.alt="";j.th.append(im)}
  }).catch(()=>{});
}
function keepScroll(fn){const w=$("#pgw"),y=w?w.scrollTop:0;fn();const w2=$("#pgw");if(w2)w2.scrollTop=y}
function moveTo(from,to){if(to<0||to>=mpages.length)return;const [x]=mpages.splice(from,1);mpages.splice(to,0,x);keepScroll(drawFiles)}
function drawGrid(){
  const g=$("#grid"); g.hidden=false; g.innerHTML="";
  if(!mpages.length){g.innerHTML='<p class="empty">Semua halaman dihapus. Klik "Pulihkan semua halaman" untuk mengembalikannya.</p>';g.style.display="block";return}
  g.style.display="";
  zmCtxCur=ZMM; mpages.forEach((p,i)=>{
    const t=document.createElement("div"); t.className="tile"; t.draggable=true;
    const th=document.createElement("div"); th.className="th";
    const key=p.f.id+":"+p.i, u=thumbs.get(key);
    if(u){const im=document.createElement("img");im.src=u;im.alt="";im.draggable=false;th.append(im)}
    else{th.textContent="…";jobs.set(th,{th,p,key});io.observe(th)} zmTag(th,p.f,p.i);
    const lb=document.createElement("div"); lb.className="lb"; lb.textContent=(i+1)+". "+p.f.name+" · hlm "+(p.i+1); lb.title=lb.textContent;
    const tb=document.createElement("div"); tb.className="tb";
    const mk=(txt,lab,fn,dis)=>{const b=document.createElement("button");b.className="btn sm";b.textContent=txt;b.setAttribute("aria-label",lab+" halaman "+(i+1));b.disabled=!!dis;b.onclick=fn;tb.append(b)};
    mk("◀","Geser ke kiri",()=>moveTo(i,i-1),i===0);
    mk("▶","Geser ke kanan",()=>moveTo(i,i+1),i===mpages.length-1);
    mk("✕","Hapus",()=>{mpages.splice(i,1);drawFiles()});
    t.append(th,lb,tb);
    t.ondragstart=e=>{dragIdx=i;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","halaman");t.classList.add("drag")};
    t.ondragend=()=>{dragIdx=null;t.classList.remove("drag");g.querySelectorAll(".ov").forEach(x=>x.classList.remove("ov"))};
    t.ondragover=e=>{if(dragIdx!==null){e.preventDefault();t.classList.add("ov")}};
    t.ondragleave=()=>t.classList.remove("ov");
    t.ondrop=e=>{e.preventDefault();e.stopPropagation();t.classList.remove("ov");const from=dragIdx;dragIdx=null;if(from!==null&&from!==i)moveTo(from,i)};
    g.append(t);
  });
}
$("#reset").onclick=()=>{mpages=files.flatMap(f=>Array.from({length:f.pages},(_,i)=>({f,i})));drawFiles()};
let selFile=null, sPick=new Set(), splitView="grid", cur=0, tileEls=[];
function rangesText(set){
  const a=[...set].sort((x,y)=>x-y), out=[]; let st=null,p=null;
  const push=()=>out.push(st===p?""+(st+1):(st+1)+"-"+(p+1));
  for(const n of a){ if(st===null){st=p=n} else if(n===p+1){p=n} else {push();st=p=n} }
  if(st!==null) push();
  return out.join(", ");
}
function onRanges(){
  const f=selFile; if(!f) return; const v=$("#ranges").value;
  try{ sPick=v.trim()?new Set(parseRanges(v,f.pages).flatMap(r=>r.idx)):new Set() }catch(e){ return }
  updateSel();
}
function updateSel(){
  if(!selFile) return;
  const bd=document.querySelector("#selBox .badge"); if(bd) bd.textContent=sPick.size+" dipilih";
  tileEls.forEach((t,i)=>t.classList.toggle("on",sPick.has(i)));
  const tg=$("#tg"); if(tg) tg.textContent=sPick.has(cur)?"Batalkan pilihan halaman ini":"Pilih halaman ini";
}
function setPick(set){sPick=set;const r=$("#ranges");if(r)r.value=rangesText(sPick);updateSel()}
function togglePage(i){const n=new Set(sPick);n.has(i)?n.delete(i):n.add(i);setPick(n)}
let mergeView="grid", mcur=0;
function drawMergeSel(){
  const box=$("#selBox"); box.hidden=false; tileEls=[];
  box.innerHTML='<div class="sh"><div><b></b></div><div class="seg"><button data-v="grid">Grid</button><button data-v="single">Single</button></div></div><div class="pgwrap" id="pgw"></div><div class="sf"><span>Seret halaman untuk mengubah urutan. ◀ ▶ menggeser satu langkah, ✕ menghapus.</span></div>';
  box.querySelector("b").textContent=mpages.length+" halaman";
  box.querySelectorAll(".seg button").forEach(b=>{b.className=b.dataset.v===mergeView?"on":"";b.onclick=()=>{mergeView=b.dataset.v;drawMergeSel()}});
  const w=$("#pgw");
  if(!mpages.length){w.textContent='Semua halaman dihapus. Klik "Pulihkan semua halaman" untuk mengembalikannya.';return}
  mcur=Math.min(mcur,mpages.length-1);
  if(mergeView==="grid"){
    const g=document.createElement("div"); g.className="pgs";
    zmCtxCur=ZMM; mpages.forEach((p,i)=>{
      const t=document.createElement("div"); t.className="pg mg"; t.draggable=true; t.title=p.f.name+" · hlm "+(p.i+1);
      const th=document.createElement("div"); th.className="pgi";
      const key=p.f.id+":"+p.i, u=thumbs.get(key);
      if(u){const im=document.createElement("img");im.src=u;im.alt="";th.append(im)}
      else{th.textContent="…";jobs.set(th,{th,p,key});io.observe(th)} zmTag(th,p.f,p.i);
      const mk=(txt,lab,fn,dis)=>{const b=document.createElement("button");b.textContent=txt;b.setAttribute("aria-label",lab+" halaman "+(i+1));b.disabled=!!dis;b.onclick=e=>{e.stopPropagation();fn()};return b};
      const bar=document.createElement("div"); bar.className="n mv";
      const num=document.createElement("span"); num.textContent=i+1;
      bar.append(mk("◀","Geser ke kiri",()=>moveTo(i,i-1),i===0),num,mk("▶","Geser ke kanan",()=>moveTo(i,i+1),i===mpages.length-1));
      const del=document.createElement("button"); del.className="del"; del.textContent="✕"; del.setAttribute("aria-label","Hapus halaman "+(i+1));
      del.onclick=e=>{e.stopPropagation();keepScroll(()=>{mpages.splice(i,1);drawFiles()})};
      t.append(th,bar,del);
      t.ondragstart=e=>{dragIdx=i;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","halaman");t.classList.add("drag")};
      t.ondragend=()=>{dragIdx=null;t.classList.remove("drag");g.querySelectorAll(".ov").forEach(x=>x.classList.remove("ov"))};
      t.ondragover=e=>{if(dragIdx!==null){e.preventDefault();t.classList.add("ov")}};
      t.ondragleave=()=>t.classList.remove("ov");
      t.ondrop=e=>{e.preventDefault();e.stopPropagation();t.classList.remove("ov");const from=dragIdx;dragIdx=null;if(from!==null&&from!==i)moveTo(from,i)};
      g.append(t);
    });
    w.append(g);
  }else{
    const sg=document.createElement("div"); sg.className="sg";
    sg.innerHTML='<div class="sgbar"><button class="btn sm" id="pv0" aria-label="Halaman sebelumnya">◀</button><span id="pvn"></span><button class="btn sm" id="pv1" aria-label="Halaman berikutnya">▶</button></div><div class="big" id="big"></div><div class="mvbar"><button class="btn sm" id="mL">◀ Geser ke kiri</button><button class="btn sm" id="mR">Geser ke kanan ▶</button><button class="btn sm" id="mD">Hapus halaman ini</button></div>';
    w.append(sg);
    const show=()=>{
      const my=mcur, p=mpages[my], big=$("#big");
      $("#pvn").textContent="Halaman "+(my+1)+" dari "+mpages.length+" — "+p.f.name+" hlm "+(p.i+1);
      $("#pv0").disabled=$("#mL").disabled=my===0; $("#pv1").disabled=$("#mR").disabled=my===mpages.length-1;
      big.textContent="…";
      tq=tq.then(async()=>{const u=await renderThumb(p.f,p.i,560);if(mcur===my&&big.isConnected){big.textContent="";const im=document.createElement("img");im.src=u;im.alt="";big.append(im)}}).catch(()=>{});
    };
    $("#pv0").onclick=()=>{mcur--;show()}; $("#pv1").onclick=()=>{mcur++;show()};
    $("#mL").onclick=()=>{const i=mcur;mcur=i-1;moveTo(i,i-1)};
    $("#mR").onclick=()=>{const i=mcur;mcur=i+1;moveTo(i,i+1)};
    $("#mD").onclick=()=>{mpages.splice(mcur,1);mcur=Math.min(mcur,mpages.length-1);drawFiles()};
    show();
  }
}
function drawSel(){
  const box=$("#selBox"), f=files[sel];
  if(tool==="merge"&&mergePreview&&files.length){drawMergeSel();return}
  if(tool==="scan"||tool==="i2p"){drawPgPrev(tool);return}
  if(tool==="sign"&&f&&f.kind!=="docx"){drawSign(f);return}
  if(tool==="addt"&&f&&f.kind!=="docx"){drawAddt(f);return}
  if(tool==="crop"&&f&&f.kind!=="docx"){drawCrop(f);return}
  if(tool==="red"&&f&&f.kind!=="docx"){drawRed(f);return}
  if(tool==="blank"&&f&&f.kind!=="docx"){drawBlank(f);return}
  if(tool==="order"&&f&&f.kind!=="docx"){drawOrder(f);return}
  if(tool==="form"&&f&&f.kind!=="docx"){drawForm(f);return}
  if((tool!=="split"&&tool!=="img")||!f||f.kind==="docx"){box.hidden=true;box.innerHTML="";return}
  if(selFile!==f){selFile=f;sPick=new Set();cur=0;const r=$("#ranges");if(r)r.value=""}
  box.hidden=false; tileEls=[];
  box.innerHTML='<div class="sh"><div><b>'+f.pages+' halaman</b><span class="badge"></span></div><div class="seg"><button data-v="grid">Grid</button><button data-v="single">Single</button></div></div><div class="pgwrap" id="pgw"></div><div class="sf"><span>Pilih:</span><button class="btn sm" data-a="all">Semua</button><button class="btn sm" data-a="none">Tidak Ada</button><button class="btn sm" data-a="inv">Balik</button><span class="h2">Klik halaman untuk memilih/membatalkan</span></div>';
  box.querySelectorAll(".seg button").forEach(b=>{b.className=b.dataset.v===splitView?"on":"";b.onclick=()=>{splitView=b.dataset.v;drawSel()}});
  box.querySelectorAll(".sf [data-a]").forEach(b=>b.onclick=()=>{
    const all=Array.from({length:f.pages},(_,i)=>i), a=b.dataset.a;
    setPick(new Set(a==="all"?all:a==="none"?[]:all.filter(i=>!sPick.has(i))));
  });
  const w=$("#pgw");
  if(splitView==="grid"){
    const g=document.createElement("div"); g.className="pgs";
    zmCtxCur=null; for(let i=0;i<f.pages;i++){
      const key=f.id+":"+i, u=thumbs.get(key);
      const t=document.createElement("button"); t.className="pg"; t.setAttribute("aria-label","Halaman "+(i+1));
      const th=document.createElement("div"); th.className="pgi";
      if(u){const im=document.createElement("img");im.src=u;im.alt="";th.append(im)}
      else{th.textContent="…";jobs.set(th,{th,p:{f,i},key});io.observe(th)} zmTag(th,f,i);
      const n=document.createElement("div"); n.className="n"; n.textContent=i+1;
      const ck=document.createElement("div"); ck.className="ck"; ck.textContent="✓";
      t.append(th,n,ck); t.onclick=()=>togglePage(i); tileEls.push(t); g.append(t);
    }
    w.append(g);
  }else{
    const sg=document.createElement("div"); sg.className="sg";
    sg.innerHTML='<div class="sgbar"><button class="btn sm" id="pv0" aria-label="Halaman sebelumnya">◀</button><span id="pvn"></span><button class="btn sm" id="pv1" aria-label="Halaman berikutnya">▶</button></div><div class="big" id="big"></div><button class="btn" id="tg"></button>';
    w.append(sg);
    const show=()=>{
      const my=cur, big=$("#big"); $("#pvn").textContent="Halaman "+(my+1)+" dari "+f.pages; big.textContent="…";
      tq=tq.then(async()=>{const u=await renderThumb(f,my,560); if(cur===my&&big.isConnected){big.textContent="";const im=document.createElement("img");im.src=u;im.alt="Halaman "+(my+1);big.append(im)}}).catch(()=>{});
      updateSel();
    };
    $("#pv0").onclick=()=>{cur=Math.max(0,cur-1);show()};
    $("#pv1").onclick=()=>{cur=Math.min(f.pages-1,cur+1);show()};
    $("#tg").onclick=()=>togglePage(cur);
    show();
  }
  updateSel();
}
async function sgSetOv(){
  try{
    const g=await sgGet(), url=URL.createObjectURL(new Blob([g.bytes],{type:g.png?"image/png":"image/jpeg"}));
    const im=new Image(); await new Promise((ok,er)=>{im.onload=ok;im.onerror=er;im.src=url});
    if(sgOv) URL.revokeObjectURL(sgOv.url); sgOv={url,ratio:im.naturalHeight/im.naturalWidth};
  }catch(e){ sgOv=null }
  sgPlace();
}
function sgPlace(){
  const w=document.querySelector("#sgv .sgw"); if(!w) return;
  let ov=w.querySelector(".sgo"); if(ov) ov.remove();
  if(!sgOv) return;
  const pi=w.querySelector(".pgimg"), pr=(pi.naturalHeight||4)/(pi.naturalWidth||3), cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  if(!sgPos) sgPos={w:cl((Number($("#sgW").value)||25)/100,.05,.8),x:0,y:0,fresh:true};
  const hf=()=>sgPos.w*sgOv.ratio/pr;
  if(sgPos.fresh){sgPos.x=Math.max(0,1-sgPos.w-.06);sgPos.y=Math.max(0,1-hf()-.05);delete sgPos.fresh}
  sgPos.x=cl(sgPos.x,0,1-sgPos.w); sgPos.y=cl(sgPos.y,0,Math.max(0,1-hf()));
  ov=document.createElement("div"); ov.className="sgo"; ov.tabIndex=0; ov.setAttribute("role","img"); ov.setAttribute("aria-label","Tanda tangan: seret atau pakai tombol panah untuk memindahkan");
  const im=document.createElement("img"); im.src=sgOv.url; im.alt=""; const hd=document.createElement("div"); hd.className="sgh"; hd.setAttribute("aria-hidden","true");
  ov.append(im,hd); w.append(ov);
  const apply=()=>{ov.style.left=sgPos.x*100+"%";ov.style.top=sgPos.y*100+"%";ov.style.width=sgPos.w*100+"%"};
  apply();
  let m=null;
  ov.onpointerdown=e=>{if(e.target===hd)return;m={t:"d",sx:e.clientX,sy:e.clientY,ox:sgPos.x,oy:sgPos.y};ov.setPointerCapture(e.pointerId);e.preventDefault()};
  hd.onpointerdown=e=>{m={t:"r",sx:e.clientX,w0:sgPos.w};hd.setPointerCapture(e.pointerId);e.stopPropagation();e.preventDefault()};
  const mv=e=>{
    if(!m) return; const r=w.getBoundingClientRect();
    if(m.t==="d"){sgPos.x=cl(m.ox+(e.clientX-m.sx)/r.width,0,1-sgPos.w);sgPos.y=cl(m.oy+(e.clientY-m.sy)/r.height,0,Math.max(0,1-hf()))}
    else{sgPos.w=cl(m.w0+(e.clientX-m.sx)/r.width,.05,Math.min(.8,1-sgPos.x));$("#sgW").value=Math.round(sgPos.w*100);sgPos.y=cl(sgPos.y,0,Math.max(0,1-hf()))}
    apply();
  };
  ov.onpointermove=hd.onpointermove=mv; ov.onpointerup=hd.onpointerup=ov.onpointercancel=hd.onpointercancel=()=>{m=null};
  ov.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]; if(!d) return; e.preventDefault(); sgPos.x=cl(sgPos.x+d[0]*.01,0,1-sgPos.w); sgPos.y=cl(sgPos.y+d[1]*.01,0,Math.max(0,1-hf())); apply()};
}
function drawSign(f){
  const box=$("#selBox");
  if(sgFile!==f){sgFile=f;sgPg=f.pages-1;sgPos=null}
  box.hidden=false;
  box.innerHTML='<div class="sh"><div><b>Pratinjau halaman</b></div></div><div class="sgbar"><button class="btn sm" id="sg0" aria-label="Halaman sebelumnya">◀</button><span id="sgn"></span><button class="btn sm" id="sg1" aria-label="Halaman berikutnya">▶</button></div><div class="sgv" id="sgv"></div>';
  const show=()=>{
    const my=sgPg, v=$("#sgv"); $("#sgn").textContent="Halaman "+(my+1)+" dari "+f.pages; v.textContent="…";
    tq=tq.then(async()=>{
      const u=await renderThumb(f,my,640); if(sgPg!==my||!v.isConnected) return;
      v.textContent=""; const w=document.createElement("div"); w.className="sgw"; const im=document.createElement("img"); im.className="pgimg"; im.alt="Halaman "+(my+1);
      im.onload=()=>sgPlace(); im.src=u; w.append(im); v.append(w);
    }).catch(()=>{});
  };
  $("#sg0").onclick=()=>{sgPg=Math.max(0,sgPg-1);show()}; $("#sg1").onclick=()=>{sgPg=Math.min(f.pages-1,sgPg+1);show()};
  show(); sgSetOv();
}
let cpFile=null, cpPg=0, cpR={l:.1,t:.1,r:.9,b:.9};
function cpSync(){
  const set=(id,v)=>{const e=$(id); if(e&&document.activeElement!==e) e.value=Math.round(v*1000)/10};
  set("#cpL",cpR.l); set("#cpT",cpR.t); set("#cpR",1-cpR.r); set("#cpB",1-cpR.b);
  const o=document.querySelector(".cpo"); if(o){o.style.left=cpR.l*100+"%";o.style.top=cpR.t*100+"%";o.style.width=(cpR.r-cpR.l)*100+"%";o.style.height=(cpR.b-cpR.t)*100+"%"}
}
function cpInputs(){
  const v=id=>Math.min(95,Math.max(0,Number($(id).value)||0))/100, l=v("#cpL"), t=v("#cpT"), r=1-v("#cpR"), b=1-v("#cpB");
  if(r-l<.03||b-t<.03) return; cpR={l,t,r,b}; cpSync();
}
function cpAttach(w){
  const o=document.createElement("div"); o.className="cpo";
  ["tl","tr","bl","br"].forEach(c=>{const h=document.createElement("div");h.className="cph";h.dataset.c=c;h.style[c[0]==="t"?"top":"bottom"]="0";h.style[c[1]==="l"?"left":"right"]="0";h.style.cursor=(c==="tl"||c==="br")?"nwse-resize":"nesw-resize";o.append(h)});
  w.append(o); cpSync();
  let m=null; const cl=(v,a,b)=>Math.min(b,Math.max(a,v)), MIN=.03;
  const pt=e=>{const r=w.getBoundingClientRect();return [cl((e.clientX-r.left)/r.width,0,1),cl((e.clientY-r.top)/r.height,0,1)]};
  w.onpointerdown=e=>{
    const [x,y]=pt(e), c=e.target.dataset&&e.target.dataset.c;
    if(c) m={t:"h",ax:c[1]==="l"?cpR.r:cpR.l,ay:c[0]==="t"?cpR.b:cpR.t};
    else if(e.target===o) m={t:"m",x,y,r:{...cpR}};
    else m={t:"n",ax:x,ay:y};
    w.setPointerCapture(e.pointerId); e.preventDefault();
  };
  w.onpointermove=e=>{
    if(!m) return; const [x,y]=pt(e);
    if(m.t==="m"){const wd=m.r.r-m.r.l,ht=m.r.b-m.r.t,l=cl(m.r.l+x-m.x,0,1-wd),t=cl(m.r.t+y-m.y,0,1-ht);cpR={l,t,r:l+wd,b:t+ht}}
    else{const l=Math.min(m.ax,x),r=Math.max(m.ax,x),t=Math.min(m.ay,y),b=Math.max(m.ay,y); if(r-l>=MIN&&b-t>=MIN) cpR={l,t,r,b}}
    cpSync();
  };
  w.onpointerup=w.onpointercancel=()=>{m=null};
}
function drawCrop(f){
  const box=$("#selBox");
  if(cpFile!==f){cpFile=f;cpPg=0;cpR={l:.1,t:.1,r:.9,b:.9}}
  box.hidden=false;
  box.innerHTML='<div class="sh"><div><b>Pratinjau halaman</b></div></div><div class="sgbar"><button class="btn sm" id="cp0" aria-label="Halaman sebelumnya">◀</button><span id="cpn"></span><button class="btn sm" id="cp1" aria-label="Halaman berikutnya">▶</button></div><div class="sgv" id="cpv"></div><p class="note">Seret di luar kotak untuk membuat area baru. Seret kotak untuk memindahkannya, tarik titik di sudutnya untuk mengubah ukuran.</p>';
  const show=()=>{
    const my=cpPg, v=$("#cpv"); $("#cpn").textContent="Halaman "+(my+1)+" dari "+f.pages; v.textContent="…";
    tq=tq.then(async()=>{
      const u=await renderThumb(f,my,640); if(cpPg!==my||!v.isConnected) return;
      v.textContent=""; const w=document.createElement("div"); w.className="sgw cpw"; const im=document.createElement("img"); im.className="pgimg"; im.alt="Halaman "+(my+1); im.draggable=false;
      im.onload=()=>cpAttach(w); im.src=u; w.append(im); v.append(w);
    }).catch(()=>{});
  };
  $("#cp0").onclick=()=>{cpPg=Math.max(0,cpPg-1);show()}; $("#cp1").onclick=()=>{cpPg=Math.min(f.pages-1,cpPg+1);show()};
  show();
}
let rdFile=null, rdPg=0, rdR={}, rdSel=-1, rdPaint=null;
const rdCount=()=>Object.values(rdR).reduce((a,v)=>a+v.length,0);
function rdAttach(w,lab){
  const cl=(v,a,b)=>Math.min(b,Math.max(a,v)), list=()=>rdR[rdPg]||(rdR[rdPg]=[]);
  const pt=e=>{const r=w.getBoundingClientRect();return [cl((e.clientX-r.left)/r.width,0,1),cl((e.clientY-r.top)/r.height,0,1)]};
  const place=(e,r)=>{e.style.left=r.l*100+"%";e.style.top=r.t*100+"%";e.style.width=(r.r-r.l)*100+"%";e.style.height=(r.b-r.t)*100+"%"};
  const paint=rdPaint=()=>{
    w.querySelectorAll(".rdo").forEach(e=>e.remove());
    list().forEach((r,i)=>{const e=document.createElement("div");e.className="rdo"+(i===rdSel?" on":"");e.dataset.i=i;place(e,r);w.append(e)});
    lab();
  };
  paint();
  let m=null, tmp=null;
  const quad=(x,y)=>({l:Math.min(m.ax,x),t:Math.min(m.ay,y),r:Math.max(m.ax,x),b:Math.max(m.ay,y)});
  w.onpointerdown=e=>{
    const el=e.target.closest&&e.target.closest(".rdo"); if(el){rdSel=Number(el.dataset.i);paint();return}
    const [x,y]=pt(e); m={ax:x,ay:y}; rdSel=-1; tmp=document.createElement("div"); tmp.className="rdo on"; w.append(tmp); w.setPointerCapture(e.pointerId); e.preventDefault();
  };
  w.onpointermove=e=>{if(!m)return;const [x,y]=pt(e);place(tmp,quad(x,y))};
  w.onpointerup=e=>{
    if(!m) return; const [x,y]=pt(e), r=quad(x,y); tmp.remove(); tmp=null; m=null;
    if(r.r-r.l>=.01&&r.b-r.t>=.01){list().push(r);rdSel=list().length-1}
    paint();
  };
  w.onpointercancel=()=>{if(tmp)tmp.remove();tmp=null;m=null;paint()};
}
function drawRed(f){
  const box=$("#selBox");
  if(rdFile!==f){rdFile=f;rdPg=0;rdR={};rdSel=-1}
  box.hidden=false;
  box.innerHTML='<div class="sh"><div><b>Pratinjau halaman</b><span class="badge"></span></div></div><div class="sgbar"><button class="btn sm" id="rd0" aria-label="Halaman sebelumnya">◀</button><span id="rdn"></span><button class="btn sm" id="rd1" aria-label="Halaman berikutnya">▶</button></div><div class="sgv" id="rdv"></div><div class="sf"><button class="btn sm" id="rdDel">Hapus kotak terpilih</button><button class="btn sm" id="rdClr">Hapus semua di halaman ini</button></div><p class="note">Seret di halaman untuk menggambar kotak hitam di atas bagian yang mau disensor. Klik sebuah kotak untuk memilihnya, lalu hapus bila perlu.</p>';
  const lab=()=>{$("#rdn").textContent="Halaman "+(rdPg+1)+" dari "+f.pages; const bd=box.querySelector(".badge"); if(bd) bd.textContent=rdCount()+" kotak di "+Object.values(rdR).filter(v=>v.length).length+" halaman"};
  const show=()=>{
    const my=rdPg, v=$("#rdv"); rdSel=-1; lab(); v.textContent="…";
    tq=tq.then(async()=>{
      const u=await renderThumb(f,my,640); if(rdPg!==my||!v.isConnected) return;
      v.textContent=""; const w=document.createElement("div"); w.className="sgw cpw"; const im=document.createElement("img"); im.className="pgimg"; im.alt="Halaman "+(my+1); im.draggable=false;
      im.onload=()=>rdAttach(w,lab); im.src=u; w.append(im); v.append(w);
    }).catch(()=>{});
  };
  $("#rd0").onclick=()=>{rdPg=Math.max(0,rdPg-1);show()}; $("#rd1").onclick=()=>{rdPg=Math.min(f.pages-1,rdPg+1);show()};
  $("#rdDel").onclick=()=>{const l=rdR[rdPg]||[]; if(rdSel>=0&&rdSel<l.length){l.splice(rdSel,1);rdSel=-1;if(rdPaint)rdPaint()}};
  $("#rdClr").onclick=()=>{rdR[rdPg]=[];rdSel=-1;if(rdPaint)rdPaint()};
  show();
}
/* orientasi EXIF, pindai, deteksi kosong, ekstrak gambar */
function jpgOri(b){
  if(b[0]!==0xFF||b[1]!==0xD8) return 1; let i=2;
  while(i+9<b.length&&b[i]===0xFF){
    const mk=b[i+1], len=(b[i+2]<<8)|b[i+3];
    if(mk===0xE1&&b[i+4]===0x45&&b[i+5]===0x78&&b[i+6]===0x69&&b[i+7]===0x66){
      const t=i+10, le=b[t]===0x49, g16=o=>le?(b[t+o]|(b[t+o+1]<<8)):((b[t+o]<<8)|b[t+o+1]), g32=o=>le?(b[t+o]|(b[t+o+1]<<8)|(b[t+o+2]<<16)|(b[t+o+3]<<24)):((b[t+o]<<24)|(b[t+o+1]<<16)|(b[t+o+2]<<8)|b[t+o+3]);
      const ifd=g32(4), n=g16(ifd); for(let e=0;e<n;e++){const o=ifd+2+e*12; if(g16(o)===0x0112) return g16(o+8)} return 1;
    }
    if(mk===0xDA) break; i+=2+len;
  }
  return 1;
}
async function bmpOf(g){const bl=new Blob([g.bytes],{type:g.png?"image/png":"image/jpeg"}); try{return await createImageBitmap(bl,{imageOrientation:"from-image"})}catch(e){return await createImageBitmap(bl)}}
async function normImg(g){
  if(g.png||jpgOri(g.bytes)<=1) return g;
  const bmp=await bmpOf(g), c=document.createElement("canvas"); c.width=bmp.width; c.height=bmp.height; c.getContext("2d").drawImage(bmp,0,0); if(bmp.close) bmp.close();
  const bl=await new Promise(r=>c.toBlob(r,"image/jpeg",.92)); c.width=c.height=0; return {png:false,bytes:new Uint8Array(await bl.arrayBuffer())};
}


function detectQuad(rc){
  const sc=Math.min(1,360/Math.max(rc.width,rc.height)), w=Math.max(8,Math.round(rc.width*sc)), h=Math.max(8,Math.round(rc.height*sc));
  const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(rc,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data; c.width=c.height=0;
  let g=new Float32Array(w*h); for(let i=0,j=0;i<d.length;i+=4,j++) g[j]=(d[i]*299+d[i+1]*587+d[i+2]*114)/1000;
  const blur=a=>{const o=new Float32Array(w*h); for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){let s=0,n=0; for(let dy=-1;dy<=1;dy++){const yy=y+dy; if(yy<0||yy>=h) continue; for(let dx=-1;dx<=1;dx++){const x2=xx+dx; if(x2<0||x2>=w) continue; s+=a[yy*w+x2];n++}} o[y*w+xx]=s/n} return o};
  g=blur(blur(g));
  const hist=new Float64Array(256); for(let i=0;i<g.length;i++) hist[Math.max(0,Math.min(255,g[i]|0))]++;
  let sum=0; for(let i=0;i<256;i++) sum+=i*hist[i]; let wB=0,sB=0,best=-1,th=128;
  for(let t=0;t<256;t++){wB+=hist[t]; if(!wB) continue; const wF=g.length-wB; if(!wF) break; sB+=t*hist[t]; const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)*(mB-mF); if(v>best){best=v;th=t}}
  let m=new Uint8Array(w*h); for(let i=0;i<m.length;i++) m[i]=g[i]>th?1:0;
  const er=a=>{const o=new Uint8Array(w*h); for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const i=y*w+xx; o[i]=a[i]&&a[i-1]&&a[i+1]&&a[i-w]&&a[i+w]&&a[i-w-1]&&a[i-w+1]&&a[i+w-1]&&a[i+w+1]?1:0} return o};
  m=er(er(m));
  const lab=new Int32Array(w*h), st=new Int32Array(w*h); let bl=0,ba=0,nl=0;
  for(let s0=0;s0<m.length;s0++){ if(!m[s0]||lab[s0]) continue; nl++; let sp=0,ar=0; st[sp++]=s0; lab[s0]=nl;
    while(sp){const i=st[--sp]; ar++; const y=(i/w)|0, xx=i-y*w; if(xx>0&&m[i-1]&&!lab[i-1]){lab[i-1]=nl;st[sp++]=i-1} if(xx<w-1&&m[i+1]&&!lab[i+1]){lab[i+1]=nl;st[sp++]=i+1} if(y>0&&m[i-w]&&!lab[i-w]){lab[i-w]=nl;st[sp++]=i-w} if(y<h-1&&m[i+w]&&!lab[i+w]){lab[i+w]=nl;st[sp++]=i+w}}
    if(ar>ba){ba=ar;bl=nl} }
  if(!bl||ba<w*h*.12) return null;
  const pts=[]; for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx; if(lab[i]!==bl) continue; if(xx===0||y===0||xx===w-1||y===h-1||lab[i-1]!==bl||lab[i+1]!==bl||lab[i-w]!==bl||lab[i+w]!==bl) pts.push([xx,y])}
  pts.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
  const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]), lo=[],up=[];
  for(const p of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0) lo.pop(); lo.push(p)}
  for(let i=pts.length-1;i>=0;i--){const p=pts[i]; while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0) up.pop(); up.push(p)}
  const H=lo.slice(0,-1).concat(up.slice(0,-1)), n=H.length; if(n<4) return null;
  const ar4=(a,b,cc,dd)=>Math.abs((a[0]*b[1]-b[0]*a[1])+(b[0]*cc[1]-cc[0]*b[1])+(cc[0]*dd[1]-dd[0]*cc[1])+(dd[0]*a[1]-a[0]*dd[1]))/2;
  const refine=idx=>{
    for(let it=0;it<24;it++){let ch=false;
      for(let k=0;k<4;k++){const pi=idx[(k+3)%4], ni=idx[(k+1)%4]; let bi=idx[k], ba2=-1; const span=((ni-pi)%n+n)%n;
        for(let s=1;s<span;s++){const j=(pi+s)%n, A=ar4(H[idx[(k+3)%4]],H[j],H[idx[(k+1)%4]],H[idx[(k+2)%4]]); if(A>ba2){ba2=A;bi=j}}
        if(bi!==idx[k]){idx[k]=bi;ch=true}}
      if(!ch) break}
    return idx;
  };
  const ext=f=>{let bi=0,bv=-1e9; H.forEach((p,i)=>{const v=f(p); if(v>bv){bv=v;bi=i}}); return bi};
  const inits=[[ext(p=>-p[1]),ext(p=>p[0]),ext(p=>p[1]),ext(p=>-p[0])],[ext(p=>-(p[0]+p[1])),ext(p=>p[0]-p[1]),ext(p=>p[0]+p[1]),ext(p=>p[1]-p[0])],[0,Math.floor(n/4),Math.floor(n/2),Math.floor(3*n/4)]];
  let bestQ=null,bestA=-1;
  for(let idx of inits){ idx=[...new Set(idx)].sort((a,b)=>a-b); if(idx.length<4) continue; idx=refine(idx); const A=ar4(H[idx[0]],H[idx[1]],H[idx[2]],H[idx[3]]); if(A>bestA){bestA=A;bestQ=idx.map(i=>H[i])} }
  if(!bestQ||bestA<w*h*.12) return null;
  const cx0=bestQ.reduce((s,p)=>s+p[0],0)/4, cy0=bestQ.reduce((s,p)=>s+p[1],0)/4;
  bestQ.sort((p,q)=>Math.atan2(p[1]-cy0,p[0]-cx0)-Math.atan2(q[1]-cy0,q[0]-cx0));
  let k0=0,mv=1e9; bestQ.forEach((p,i)=>{if(p[0]+p[1]<mv){mv=p[0]+p[1];k0=i}}); bestQ=bestQ.slice(k0).concat(bestQ.slice(0,k0));
  const out=bestQ.map(p=>{const dx=p[0]-cx0, dy=p[1]-cy0, L=Math.hypot(dx,dy)||1, f=1+3/L; return [Math.max(0,Math.min(w,cx0+dx*f))/sc, Math.max(0,Math.min(h,cy0+dy*f))/sc]});
  return out.map(p=>[Math.max(0,Math.min(rc.width,p[0])),Math.max(0,Math.min(rc.height,p[1]))]);
}
function quadOk(q){let s=0; for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=q[(i+2)%4], z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]); if(Math.abs(z)<1e-6) return false; if(!s) s=Math.sign(z); else if(Math.sign(z)!==s) return false} return true}
function warpQuad(src,q,W,H){
  const sw=src.width, sh=src.height, sd=src.getContext("2d",{willReadFrequently:true}).getImageData(0,0,sw,sh).data;
  const [p0,p1,p2,p3]=q, dx1=p1[0]-p2[0], dx2=p3[0]-p2[0], dx3=p0[0]-p1[0]+p2[0]-p3[0], dy1=p1[1]-p2[1], dy2=p3[1]-p2[1], dy3=p0[1]-p1[1]+p2[1]-p3[1];
  let a,b,c,d,e,f,g=0,h=0;
  if(Math.abs(dx3)<1e-9&&Math.abs(dy3)<1e-9){a=p1[0]-p0[0];b=p2[0]-p1[0];c=p0[0];d=p1[1]-p0[1];e=p2[1]-p1[1];f=p0[1]}
  else{const den=dx1*dy2-dy1*dx2; g=(dx3*dy2-dy3*dx2)/den; h=(dx1*dy3-dy1*dx3)/den; a=p1[0]-p0[0]+g*p1[0]; b=p3[0]-p0[0]+h*p3[0]; c=p0[0]; d=p1[1]-p0[1]+g*p1[1]; e=p3[1]-p0[1]+h*p3[1]; f=p0[1]}
  const oc=document.createElement("canvas"); oc.width=W; oc.height=H; const ox=oc.getContext("2d"), id=ox.createImageData(W,H), od=id.data;
  for(let j=0;j<H;j++){const v=(j+.5)/H; for(let i=0;i<W;i++){const u=(i+.5)/W, den=g*u+h*v+1; let X=(a*u+b*v+c)/den-.5, Y=(d*u+e*v+f)/den-.5;
    X=X<0?0:X>sw-1?sw-1:X; Y=Y<0?0:Y>sh-1?sh-1:Y; const x0=X|0, y0=Y|0, x1=x0+1<sw?x0+1:x0, y1=y0+1<sh?y0+1:y0, fx=X-x0, fy=Y-y0, i00=(y0*sw+x0)*4, i10=(y0*sw+x1)*4, i01=(y1*sw+x0)*4, i11=(y1*sw+x1)*4, o=(j*W+i)*4;
    for(let k=0;k<3;k++) od[o+k]=(sd[i00+k]*(1-fx)+sd[i10+k]*fx)*(1-fy)+(sd[i01+k]*(1-fx)+sd[i11+k]*fx)*fy;
    od[o+3]=255}}
  ox.putImageData(id,0,0); return oc;
}
async function cropEdit(f,title){
  return new Promise(async done=>{
    let bmp; try{bmp=await bmpOf(f)}catch(e){setSt("Foto tidak bisa dibuka untuk dipotong.","err");return done(false)}
    const prevFocus=document.activeElement, ov=document.createElement("div"); ov.id="cropM"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label","Potong dan luruskan foto");
    ov.innerHTML='<div class="cmh"><b></b><span class="meta" id="cmMsg">Seret keempat sudut agar pas dengan tepi dokumen. Kotak kecil di sisi menggeser satu sisi, seret bagian dalam untuk memindahkan semuanya.</span></div><div class="cms"><canvas></canvas></div><div class="cmb"><button class="btn sm" data-a="l" aria-label="Putar kiri">↶</button><button class="btn sm" data-a="r" aria-label="Putar kanan">↷</button><button class="btn sm" data-a="auto">🔍 Deteksi dokumen</button><button class="btn sm" data-a="full">Pilih semua</button><label class="cmr">Hasil <select id="cmR"><option value="a4" selected>Luruskan ke A4 (otomatis)</option><option value="a4p">Luruskan ke A4 tegak</option><option value="a4l">Luruskan ke A4 mendatar</option><option value="nat">Luruskan, ikuti bentuk dokumen</option></select></label><button class="btn sm" data-a="orig">Kembalikan asli</button><span style="flex:1"></span><button class="btn sm" data-a="skip">Lewati</button><button class="btn pri sm" data-a="ok">Terapkan</button></div>';
    ov.querySelector("b").textContent=title||"Potong foto"; document.body.append(ov);
    const cv=ov.querySelector("canvas"), cx=cv.getContext("2d"), rc=document.createElement("canvas"), dpr=Math.min(window.devicePixelRatio||1,2), msg=ov.querySelector("#cmMsg");
    const PAD=16; let rot=0, q=[[0,0],[1,0],[1,1],[0,1]], ds=1, W=0, H=0, drag=null, touched=false, restored=false;
    const orgB=ov.querySelector('[data-a="orig"]'); orgB.hidden=!f.orig;
    const fullQ=()=>[[0,0],[rc.width,0],[rc.width,rc.height],[0,rc.height]];
    const autoQ=()=>{let a=null; try{a=detectQuad(rc)}catch(e){} if(a&&quadOk(a)){q=a; msg.textContent="Dokumen terdeteksi otomatis. Sesuaikan sudut bila perlu, lalu Terapkan."; return true} q=fullQ(); msg.textContent="Dokumen tidak terdeteksi otomatis. Seret keempat sudut ke tepi dokumen."; return false};
    const mk=(auto=true)=>{
      const sc=Math.min(1,3000/Math.max(bmp.width,bmp.height)), w=Math.max(1,Math.round(bmp.width*sc)), h=Math.max(1,Math.round(bmp.height*sc)), odd=rot%2;
      rc.width=odd?h:w; rc.height=odd?w:h; const x=rc.getContext("2d",{willReadFrequently:true}); x.fillStyle="#fff"; x.fillRect(0,0,rc.width,rc.height);
      x.save(); x.translate(rc.width/2,rc.height/2); x.rotate(rot*Math.PI/2); x.imageSmoothingQuality="high"; x.drawImage(bmp,-w/2,-h/2,w,h); x.restore();
      if(auto) autoQ(); else q=fullQ(); lay(); draw();
    };
    const lay=()=>{
      const st=ov.querySelector(".cms"), mw=Math.max(120,st.clientWidth-16-2*PAD), mh=Math.max(120,st.clientHeight-8-2*PAD);
      ds=Math.min(mw/rc.width,mh/rc.height); W=Math.round(rc.width*ds); H=Math.round(rc.height*ds);
      cv.width=(W+2*PAD)*dpr; cv.height=(H+2*PAD)*dpr; cv.style.width=(W+2*PAD)+"px"; cv.style.height=(H+2*PAD)+"px";
    };
    const draw=()=>{
      cx.setTransform(dpr,0,0,dpr,PAD*dpr,PAD*dpr); cx.clearRect(-PAD,-PAD,W+2*PAD,H+2*PAD); cx.drawImage(rc,0,0,W,H);
      const P=q.map(p=>[p[0]*ds,p[1]*ds]), ok=quadOk(q), col=ok?"#39c5bb":"#ff4d9d";
      cx.save(); cx.beginPath(); cx.rect(0,0,W,H); cx.moveTo(P[0][0],P[0][1]); for(let i=1;i<4;i++) cx.lineTo(P[i][0],P[i][1]); cx.closePath(); cx.fillStyle="rgba(0,0,0,.55)"; cx.fill("evenodd"); cx.restore();
      cx.beginPath(); cx.moveTo(P[0][0],P[0][1]); for(let i=1;i<4;i++) cx.lineTo(P[i][0],P[i][1]); cx.closePath(); cx.strokeStyle=col; cx.lineWidth=2; cx.stroke();
      for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4], mx=(a[0]+b[0])/2, my=(a[1]+b[1])/2; cx.fillStyle="#fff"; cx.strokeStyle=col; cx.lineWidth=2; cx.beginPath(); cx.rect(mx-5,my-5,10,10); cx.fill(); cx.stroke()}
      for(let i=0;i<4;i++){cx.fillStyle=col; cx.strokeStyle="#fff"; cx.lineWidth=2; cx.beginPath(); cx.arc(P[i][0],P[i][1],9,0,7); cx.fill(); cx.stroke()}
      if(drag&&drag.t==="c"){
        const p=q[drag.i], R=52, Z=3, lx=P[drag.i][0]<W/2?W-R-10:R+10, ly=R+10;
        cx.save(); cx.beginPath(); cx.arc(lx,ly,R,0,7); cx.clip(); cx.fillStyle="#000"; cx.fillRect(lx-R,ly-R,2*R,2*R);
        const sr=R/(ds*Z); cx.drawImage(rc,p[0]-sr,p[1]-sr,2*sr,2*sr,lx-R,ly-R,2*R,2*R); cx.restore();
        cx.strokeStyle="#fff"; cx.lineWidth=3; cx.beginPath(); cx.arc(lx,ly,R,0,7); cx.stroke(); cx.strokeStyle=col; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(lx-12,ly);cx.lineTo(lx+12,ly);cx.moveTo(lx,ly-12);cx.lineTo(lx,ly+12); cx.stroke();
      }
    };
    const pos=e=>{const b=cv.getBoundingClientRect(); return {x:e.clientX-b.left-PAD,y:e.clientY-b.top-PAD}};
    const inPoly=(p)=>{let c=false; const P=q.map(a=>[a[0]*ds,a[1]*ds]); for(let i=0,j=3;i<4;j=i++){const a=P[i],b=P[j]; if((a[1]>p.y)!==(b[1]>p.y)&&p.x<(b[0]-a[0])*(p.y-a[1])/(b[1]-a[1])+a[0]) c=!c} return c};
    const hit=(p,touch)=>{
      const R=touch?32:20; let bi=-1,bd=1e9;
      q.forEach((a,i)=>{const d=Math.hypot(a[0]*ds-p.x,a[1]*ds-p.y); if(d<R&&d<bd){bd=d;bi=i}}); if(bi>=0) return {t:"c",i:bi};
      for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4], d=Math.hypot((a[0]+b[0])/2*ds-p.x,(a[1]+b[1])/2*ds-p.y); if(d<R*.8) return {t:"e",i}}
      if(inPoly(p)) return {t:"m"}; return null;
    };
    const CUR={c:"crosshair",e:"move",m:"move"};
    let touchMode=false;
    cv.onpointerdown=e=>{touchMode=e.pointerType==="touch"; const p=pos(e), h=hit(p,touchMode); if(!h) return; drag={...h,p,q0:q.map(a=>[...a])}; touched=true; cv.setPointerCapture(e.pointerId); e.preventDefault(); draw()};
    cv.onpointermove=e=>{
      const p=pos(e);
      if(!drag){const h=hit(p,e.pointerType==="touch"); cv.style.cursor=h?CUR[h.t]:"default"; return}
      const dx=(p.x-drag.p.x)/ds, dy=(p.y-drag.p.y)/ds, o=drag.q0, cl=(v,m)=>Math.max(0,Math.min(m,v)), n=o.map(a=>[...a]);
      if(drag.t==="c"){n[drag.i]=[cl(o[drag.i][0]+dx,rc.width),cl(o[drag.i][1]+dy,rc.height)]}
      else{
        const idx=drag.t==="e"?[drag.i,(drag.i+1)%4]:[0,1,2,3];
        let mnx=-1e9,mxx=1e9,mny=-1e9,mxy=1e9; idx.forEach(i=>{mnx=Math.max(mnx,-o[i][0]);mxx=Math.min(mxx,rc.width-o[i][0]);mny=Math.max(mny,-o[i][1]);mxy=Math.min(mxy,rc.height-o[i][1])});
        const ddx=Math.max(mnx,Math.min(mxx,dx)), ddy=Math.max(mny,Math.min(mxy,dy)); idx.forEach(i=>{n[i]=[o[i][0]+ddx,o[i][1]+ddy]});
      }
      q=n; draw();
    };
    cv.onpointerup=cv.onpointercancel=()=>{drag=null;draw()};
    const fin=v=>{window.removeEventListener("keydown",key,true);window.removeEventListener("resize",rs);if(bmp.close)bmp.close();rc.width=rc.height=0;ov.remove();if(prevFocus&&prevFocus.focus)try{prevFocus.focus()}catch(e){};done(v)};
    const key=e=>{if(e.key==="Escape"){e.stopPropagation();fin(restored)}};
    const rs=()=>{lay();draw()};
    window.addEventListener("keydown",key,true); window.addEventListener("resize",rs);
    ov.querySelector(".cmb").onclick=async e=>{
      const el=e.target.closest("button[data-a]"); if(!el) return; const a=el.dataset.a;
      if(a==="l"||a==="r"){rot=(rot+(a==="r"?1:3))%4; mk(true)}
      else if(a==="auto"){autoQ(); draw()}
      else if(a==="full"){q=fullQ(); msg.textContent="Seluruh foto dipilih."; draw()}
      else if(a==="skip") fin(restored);
      else if(a==="orig"){
        f.bytes=f.orig.bytes; f.png=f.orig.png; f.orig=null; orgB.hidden=true; restored=true; rot=0;
        try{bmp.close&&bmp.close(); bmp=await bmpOf(f)}catch(er){} mk(true);
      }
      else if(a==="ok"){
        if(!quadOk(q)){msg.textContent="Sudut tidak valid: bentuknya harus cembung dan tidak menyilang. Geser sudut yang berwarna merah muda."; return}
        const d=(a1,b1)=>Math.hypot(a1[0]-b1[0],a1[1]-b1[1]), wTop=d(q[0],q[1]), wBot=d(q[3],q[2]), hL=d(q[0],q[3]), hR=d(q[1],q[2]), nw=(wTop+wBot)/2, nh=(hL+hR)/2, mode=ov.querySelector("#cmR").value;
        const isRect=q.every((p,i)=>Math.abs(p[0]-(i===1||i===2?rc.width:0))<1.5&&Math.abs(p[1]-(i>=2?rc.height:0))<1.5);
        if(isRect&&rot===0&&mode==="nat"&&!touched) return fin(restored);
        let ow,oh; const long=Math.max(900,Math.min(2800,Math.round(Math.max(nw,nh))));
        if(mode!=="nat"){ const land=mode==="a4l"||(mode==="a4"&&nw>nh*1.15); if(land){ow=long;oh=Math.round(long/1.41421)}else{oh=long;ow=Math.round(long/1.41421)} }
        else{const s=long/Math.max(nw,nh); ow=Math.max(2,Math.round(nw*s)); oh=Math.max(2,Math.round(nh*s))}
        el.disabled=true; msg.textContent="Meluruskan…"; await new Promise(r=>setTimeout(r,30));
        const oc=warpQuad(rc,q,ow,oh), png=!!f.png, bl=await new Promise(res=>oc.toBlob(res,png?"image/png":"image/jpeg",.92)); oc.width=oc.height=0; el.disabled=false;
        if(!bl){msg.textContent="Gagal memproses foto."; return}
        if(!f.orig) f.orig={bytes:f.bytes,png:f.png};
        f.bytes=new Uint8Array(await bl.arrayBuffer()); fin(true);
      }
    };
    mk(true); ov.querySelector('[data-a="ok"]').focus();
  });
}

function boxMax(a,w,h,r){
  const t=new Float32Array(w*h), o=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let m=-1; const x0=Math.max(0,x-r), x1=Math.min(w-1,x+r); for(let k=x0;k<=x1;k++){const v=a[y*w+k]; if(v>m)m=v} t[y*w+x]=m}
  for(let y=0;y<h;y++){const y0=Math.max(0,y-r), y1=Math.min(h-1,y+r); for(let x=0;x<w;x++){let m=-1; for(let k=y0;k<=y1;k++){const v=t[k*w+x]; if(v>m)m=v} o[y*w+x]=m}}
  return o;
}
function boxAvg(a,w,h,r){
  const t=new Float32Array(w*h), o=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0; const x0=Math.max(0,x-r), x1=Math.min(w-1,x+r); for(let k=x0;k<=x1;k++){s+=a[y*w+k];n++} t[y*w+x]=s/n}
  for(let y=0;y<h;y++){const y0=Math.max(0,y-r), y1=Math.min(h-1,y+r); for(let x=0;x<w;x++){let s=0,n=0; for(let k=y0;k<=y1;k++){s+=t[k*w+x];n++} o[y*w+x]=s/n}}
  return o;
}
function bgEst(d,w,h){
  const f=Math.max(3,Math.round(Math.max(w,h)/200)), w2=Math.ceil(w/f), h2=Math.ceil(h/f), S=[0,1,2].map(()=>new Float32Array(w2*h2)), N=new Uint16Array(w2*h2);
  for(let y=0;y<h;y++){const row=((y/f)|0)*w2; for(let x=0;x<w;x++){const ci=row+((x/f)|0), i=(y*w+x)*4; S[0][ci]+=d[i]; S[1][ci]+=d[i+1]; S[2][ci]+=d[i+2]; N[ci]++}}
  for(let i=0;i<N.length;i++){const n=N[i]||1; S[0][i]/=n; S[1][i]/=n; S[2][i]/=n}
  const r=Math.max(2,Math.round(Math.min(w2,h2)/9)), rb=Math.max(2,Math.round(r/2));
  return {f,w2,h2,B:S.map(a=>boxAvg(boxMax(a,w2,h2,r),w2,h2,rb))};
}
function applyFilter(c,x,cw,ch,mode,bwOff){
  if(mode==="orig") return false;
  const id=x.getImageData(0,0,cw,ch), d=id.data, N=cw*ch, cl=v=>v<0?0:v>255?255:v; let png=false;
  const lum=(r,g,b)=>.299*r+.587*g+.114*b;
  if(mode==="gray"){ for(let i=0;i<d.length;i+=4){const v=lum(d[i],d[i+1],d[i+2]); d[i]=d[i+1]=d[i+2]=v} }
  else if(mode==="bright"){ for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++){let v=Math.pow(d[i+k]/255,.78); v=(v-.5)*1.12+.53; d[i+k]=cl(v*255)} }
  else if(mode==="doc"){
    const gr=new Uint8Array(N); for(let i=0,j=0;i<d.length;i+=4,j++) gr[j]=lum(d[i],d[i+1],d[i+2]);
    const hist=new Uint32Array(256); for(let j=0;j<gr.length;j++) hist[gr[j]]++;
    let a=0,lo=0,hi=255,tot=gr.length; for(let v=0;v<256;v++){a+=hist[v]; if(a>=tot*.01){lo=v;break}} a=0; for(let v=255;v>=0;v--){a+=hist[v]; if(a>=tot*.02){hi=v;break}}
    if(hi-lo<20){lo=0;hi=255}
    for(let i=0,j=0;i<d.length;i+=4,j++){const v=cl((gr[j]-lo)*255/(hi-lo)); d[i]=d[i+1]=d[i+2]=v}
  }else{
    const {f,w2,h2,B}=bgEst(d,cw,ch), xs=new Int32Array(cw), xe=new Int32Array(cw), xw=new Float32Array(cw);
    for(let xx=0;xx<cw;xx++){const fx=Math.min(w2-1,Math.max(0,(xx+.5)/f-.5)); xs[xx]=fx|0; xe[xx]=Math.min(w2-1,xs[xx]+1); xw[xx]=fx-xs[xx]}
    let ra=0,rb2=0,rwy=0; const bil=(arr,xx)=>{const t=arr[ra+xs[xx]]*(1-xw[xx])+arr[ra+xe[xx]]*xw[xx], u=arr[rb2+xs[xx]]*(1-xw[xx])+arr[rb2+xe[xx]]*xw[xx]; return t*(1-rwy)+u*rwy};
    const T=.78+(bwOff||0)/200, ss=(e0,e1,v)=>{const t=Math.max(0,Math.min(1,(v-e0)/(e1-e0))); return t*t*(3-2*t)};
    for(let y=0;y<ch;y++){
      const fy=Math.min(h2-1,Math.max(0,(y+.5)/f-.5)), y0=fy|0, y1=Math.min(h2-1,y0+1); ra=y0*w2; rb2=y1*w2; rwy=fy-y0;
      for(let xx=0;xx<cw;xx++){
        const i=(y*cw+xx)*4, R=d[i], G=d[i+1], Bv=d[i+2], bR=Math.max(20,bil(B[0],xx)), bG=Math.max(20,bil(B[1],xx)), bB=Math.max(20,bil(B[2],xx)), nL=lum(R,G,Bv)/lum(bR,bG,bB);
        let o0,o1,o2;
        if(mode==="nosh"){const v=cl(Math.pow(Math.min(1.1,nL),1.25)*262); o0=o1=o2=v}
        else if(mode==="inv"){const v=255-cl(Math.pow(Math.min(1.1,nL),1.25)*262); o0=o1=o2=v}
        else if(mode==="hp"){const v=ss(T-.38,T+.02,nL)*255; o0=o1=o2=v}
        else if(mode==="save"){const v=nL<T-.07?0:255; o0=o1=o2=v}
        else{ // magic, pro
          let r0=cl(R/bR*252), g0=cl(G/bG*252), b0=cl(Bv/bB*252); const m=lum(r0,g0,b0), sat=mode==="pro"?1.3:1.2;
          r0=cl(m+(r0-m)*sat); g0=cl(m+(g0-m)*sat); b0=cl(m+(b0-m)*sat);
          if(mode==="pro"){const k=v=>cl(((v/255-.12)/.8)*255); r0=k(r0); g0=k(g0); b0=k(b0)}
          o0=r0;o1=g0;o2=b0;
        }
        d[i]=o0; d[i+1]=o1; d[i+2]=o2;
      }
    }
    png=mode==="hp"||mode==="save";
    if(mode==="pro"){ // sharpen
      const cp=new Uint8ClampedArray(d);
      for(let y=1;y<ch-1;y++)for(let xx=1;xx<cw-1;xx++){const i=(y*cw+xx)*4; for(let k=0;k<3;k++){const v=cp[i+k]*5-cp[i+k-4]-cp[i+k+4]-cp[i+k-cw*4]-cp[i+k+cw*4]; d[i+k]=cp[i+k]+(v-cp[i+k])*.5}}
    }
  }
  x.putImageData(id,0,0); return png;
}
const FILTERS=[["orig","Original"],["bright","Cerahkan"],["magic","Warna Ajaib"],["pro","Magic Pro"],["nosh","Tanpa Bayangan"],["doc","Dokumen"],["hp","H&P"],["save","Hemat"],["gray","Abu-abu"],["inv","Balik"]];
let thKey=null;
function buildStrip(){
  const st=$("#scStrip"); if(!st) return; st.textContent=""; thKey=null;
  FILTERS.forEach(([v,l])=>{
    const b=document.createElement("button"); b.type="button"; b.className="fb"; b.dataset.v=v; b.setAttribute("role","option"); b.setAttribute("aria-label","Filter "+l);
    const cv=document.createElement("canvas"); cv.width=cv.height=96; cv.dataset.v=v; const s=document.createElement("span"); s.textContent=l; b.append(cv,s);
    b.onclick=()=>{$("#scF").value=v; syncStrip(); $("#scF").dispatchEvent(new Event("change",{bubbles:true}))};
    st.append(b);
  });
  syncStrip();
}
function syncStrip(){const st=$("#scStrip"); if(!st) return; st.querySelectorAll(".fb").forEach(b=>{const on=b.dataset.v===$("#scF").value; b.classList.toggle("on",on); b.setAttribute("aria-selected",on?"true":"false")})}
async function fillThumbs(){
  const st=$("#scStrip"); if(!st) return; const f=files[0], key=f?f.bytes:"none"; if(key===thKey) return; thKey=key;
  const cvs=[...st.querySelectorAll("canvas")];
  if(!f){cvs.forEach(c=>{const x=c.getContext("2d"); x.fillStyle="#e6eceb"; x.fillRect(0,0,c.width,c.height)}); return}
  let bmp; try{bmp=await bmpOf(f)}catch(e){return}
  const S=96, base=document.createElement("canvas"); base.width=base.height=S; const bx=base.getContext("2d");
  const sc=Math.max(S/bmp.width,S/bmp.height); bx.fillStyle="#fff"; bx.fillRect(0,0,S,S); bx.imageSmoothingQuality="high"; bx.drawImage(bmp,0,0,bmp.width*sc,bmp.height*sc); if(bmp.close) bmp.close();
  if(thKey!==key) return;
  for(const c of cvs){const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(base,0,0); try{applyFilter(c,x,S,S,c.dataset.v,0)}catch(e){}}
}
function trimWhite(bmp){
  const sc=Math.min(1,420/Math.max(bmp.width,bmp.height)), w=Math.max(1,Math.round(bmp.width*sc)), h=Math.max(1,Math.round(bmp.height*sc));
  const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d",{willReadFrequently:true}); x.drawImage(bmp,0,0,w,h);
  const d=x.getImageData(0,0,w,h).data, g=new Uint8Array(w*h), hist=null;
  for(let i=0,j=0;i<d.length;i+=4,j++){g[j]=((d[i]*299+d[i+1]*587+d[i+2]*114)/1000)|0}
  c.width=c.height=0;
  const ed=new Uint8Array(w*h);
  for(let y=1;y<h-1;y++)for(let xx=1;xx<w-1;xx++){const i=y*w+xx; if(Math.abs(g[i+1]-g[i-1])+Math.abs(g[i+w]-g[i-w])>22) ed[i]=1}
  const L=Math.max(8,Math.round(Math.min(w,h)*.04));
  for(let y=0;y<h;y++){let x=0; while(x<w){if(ed[y*w+x]){const s=x; while(x<w&&ed[y*w+x]) x++; if(x-s>=L) for(let k=s;k<x;k++) ed[y*w+k]=0}else x++}}
  for(let xx=0;xx<w;xx++){let y=0; while(y<h){if(ed[y*w+xx]){const s=y; while(y<h&&ed[y*w+xx]) y++; if(y-s>=L) for(let k=s;k<y;k++) ed[k*w+xx]=0}else y++}}
  const rr=new Uint32Array(h), c2=new Uint32Array(w);
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++) if(ed[y*w+xx]){rr[y]++;c2[xx]++}
  const mn=Math.max(4,Math.round(Math.min(w,h)/50)); let t=0,b=h-1,l=0,r=w-1;
  while(t<h&&rr[t]<mn) t++; while(b>t&&rr[b]<mn) b--; while(l<w&&c2[l]<mn) l++; while(r>l&&c2[r]<mn) r--;
  if(t>=b||l>=r) return null;
  const pad=Math.round(Math.min(w,h)*.02); t=Math.max(0,t-pad); b=Math.min(h-1,b+pad); l=Math.max(0,l-pad); r=Math.min(w-1,r+pad);
  if((r-l+1)*(b-t+1)<w*h*.3) return null; if(l===0&&t===0&&r===w-1&&b===h-1) return null;
  const k=1/sc, X=Math.round(l*k), Y=Math.round(t*k);
  return {x:X,y:Y,w:Math.max(1,Math.min(bmp.width-X,Math.round((r-l+1)*k))),h:Math.max(1,Math.min(bmp.height-Y,Math.round((b-t+1)*k)))};
}
async function makePage(g,o){
  const bmp=await bmpOf(g); let sx=0,sy=0,sw=bmp.width,sh=bmp.height,trimmed=false,crop=false;
  try{
    if(o.trim){const b=trimWhite(bmp); if(b){sx=b.x;sy=b.y;sw=b.w;sh=b.h;trimmed=true}}
    const m=o.m||0; let W,H;
    if(o.sz==="img"){W=sw*o.k+2*m;H=sh*o.k+2*m}
    else{const land=o.sz==="a4l"||(o.sz==="auto"&&sw>sh); [W,H]=land?[841.89,595.28]:[595.28,841.89]}
    const iw=W-2*m, ih=H-2*m;
    if(o.fit==="fill"&&o.sz!=="img"){
      const ta=iw/ih, sa=sw/sh;
      if(sa>ta+.002){const nw=Math.max(1,Math.round(sh*ta)); sx+=Math.round((sw-nw)/2); sw=nw; crop=true}
      else if(sa<ta-.002){const nh=Math.max(1,Math.round(sw/ta)); sy+=Math.round((sh-nh)/2); sh=nh; crop=true}
    }
    let w,h;
    if(o.sz==="img"){w=sw*o.k;h=sh*o.k}
    else if(o.fit==="stretch"){w=iw;h=ih}
    else{const s=Math.min(iw/sw,ih/sh); w=sw*s; h=sh*s}
    const place={pw:W,ph:H,x:(W-w)/2,y:(H-h)/2,w,h};
    if(!(o.mode!=="orig"||trimmed||crop||o.forceProc||Math.max(sw,sh)>o.maxd)){const g2=await normImg(g); return {...place,png:!!g2.png,bytes:g2.bytes}}
    const sc=Math.min(1,o.maxd/Math.max(sw,sh)), cw=Math.max(1,Math.round(sw*sc)), ch=Math.max(1,Math.round(sh*sc)), mode=o.mode;
    const c=document.createElement("canvas"); c.width=cw; c.height=ch; const x=c.getContext("2d",{willReadFrequently:true}); x.fillStyle="#fff"; x.fillRect(0,0,cw,ch); x.imageSmoothingQuality="high"; x.drawImage(bmp,sx,sy,sw,sh,0,0,cw,ch);
    const png=applyFilter(c,x,cw,ch,mode,o.bw);
    const bl=await new Promise(r=>c.toBlob(r,png?"image/png":"image/jpeg",o.q||.82)); c.width=c.height=0;
    return {...place,png,bytes:new Uint8Array(await bl.arrayBuffer())};
  }finally{if(bmp.close) bmp.close()}
}
const pgOpts=k=>k==="scan"
  ?{k:.4,mode:$("#scF").value,sz:$("#scSz").value,m:Number($("#scMar").value)||0,fit:$("#scFit").value,trim:$("#scTrim").checked,bw:Number($("#scBw").value)||0,maxd:2200,q:.82}
  :{k:.75,mode:"orig",sz:$("#ipSize").value,m:Number($("#ipMar").value)||0,fit:$("#ipFit").value,trim:$("#ipTrim").checked,maxd:4000,q:.92};
$("#opts").addEventListener("change",e=>{if(tool==="scan"&&$("#scBwRow")) $("#scBwRow").hidden=!["hp","save"].includes($("#scF").value); if((tool==="scan"||tool==="i2p")&&e.target.id!=="scIn") drawSel()});
const pvCache=new WeakMap(); let pvTok=0;
async function drawPgPrev(k){
  const box=$("#selBox"); if(k==="scan"){syncStrip(); fillThumbs()}
  if(!files.length||!$(k==="scan"?"#scFit":"#ipFit")){box.hidden=true;box.innerHTML="";return}
  box.hidden=false; const tok=++pvTok, o=Object.assign(pgOpts(k),{maxd:560,q:.7,forceProc:true}), key=[o.mode,o.sz,o.m,o.fit,o.trim,o.bw].join("|");
  box.innerHTML='<div class="sh"><div><b>Pratinjau hasil</b><span class="badge"></span></div></div><div class="pgwrap" id="pgw"></div><p class="note">Pratinjau mengikuti pilihan di panel dan diperbarui otomatis. Hasil akhir memakai resolusi penuh.</p>';
  const g=document.createElement("div"); g.className="pvg"; $("#pgw").append(g);
  const cells=files.map((f,i)=>{
    const c=document.createElement("div"); c.className="pvc"; const p=document.createElement("div"); p.className="pvp"; p.style.aspectRatio="210/297"; p.textContent="…"; p.style.display="grid"; p.style.placeItems="center"; p.style.color="#9aa5af";
    const m=document.createElement("div"); m.className="meta"; m.textContent="Hal. "+(i+1); c.append(p,m); g.append(c); return {f,p,m};
  });
  box.querySelector(".badge").textContent=files.length+" halaman";
  for(let i=0;i<cells.length;i++){
    const {f,p,m}=cells[i]; let mp=pvCache.get(f.bytes); if(!mp){mp=new Map();pvCache.set(f.bytes,mp)}
    let r=mp.get(key);
    if(!r){try{r=await makePage(f,o); r.url=URL.createObjectURL(new Blob([r.bytes],{type:r.png?"image/png":"image/jpeg"})); r.bytes=null; mp.set(key,r)}catch(e){if(tok===pvTok){p.textContent="Gagal"}continue}}
    if(tok!==pvTok) return;
    p.textContent=""; p.style.display="block"; p.style.aspectRatio=r.pw+"/"+r.ph;
    const im=document.createElement("img"); im.alt="Pratinjau halaman "+(i+1); im.src=r.url; im.draggable=false;
    im.style.left=(r.x/r.pw*100)+"%"; im.style.top=(r.y/r.ph*100)+"%"; im.style.width=(r.w/r.pw*100)+"%"; im.style.height=(r.h/r.ph*100)+"%";
    p.append(im); m.textContent="Hal. "+(i+1)+" · "+(r.pw>r.ph?"mendatar":"tegak");
  }
}
let blFile=null, blInk=null, blX=new Set(), blUpd=null;
const BLT=[0.00001,0.0002,0.003];
function blApply(){const t=BLT[Number($("#blS").value)||0]; blX=new Set(); blInk.forEach((r,i)=>{if(r<t) blX.add(i)})}
async function blAnalyze(f){
  if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
  const pdf=await f.pdfP, ink=[];
  for(let i=1;i<=pdf.numPages;i++){
    setSt("Memeriksa halaman "+i+" dari "+pdf.numPages+"…");
    const pg=await pdf.getPage(i), v1=pg.getViewport({scale:1}), vp=pg.getViewport({scale:200/v1.width}), c=document.createElement("canvas"); c.width=Math.ceil(vp.width); c.height=Math.ceil(vp.height);
    const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); await pg.render({canvasContext:x,viewport:vp}).promise;
    const d=x.getImageData(0,0,c.width,c.height).data; let n=0; for(let j=0;j<d.length;j+=4) if((d[j]+d[j+1]+d[j+2])/3<200) n++;
    ink.push(n/(c.width*c.height)); pg.cleanup(); c.width=c.height=0;
  }
  setSt(""); blInk=ink;
}
function drawBlank(f){
  const box=$("#selBox"); box.hidden=false;
  if(blFile!==f){blFile=f;blInk=null;blX=new Set()}
  box.innerHTML='<div class="sh"><div><b>'+f.pages+' halaman</b><span class="badge"></span></div></div><div class="pgwrap" id="pgw"></div><p class="note">Halaman bertanda ✕ akan dihapus. Klik sebuah halaman untuk menandai atau membatalkan tandanya.</p>';
  const els=[], upd=blUpd=()=>{
    els.forEach((e,i)=>e.classList.toggle("del",blX.has(i)));
    const bd=box.querySelector(".badge"); if(bd) bd.textContent=blX.size+" halaman kosong ditandai";
  };
  const build=()=>{
    const g=document.createElement("div"); g.className="pgs";
    zmCtxCur={n:()=>f.pages,get:k=>({f,i:k}),mark:k=>blX.has(k),del:k=>{blX.has(k)?blX.delete(k):blX.add(k);upd()},verb:["Tandai hapus halaman ini","Batalkan tanda hapus"]};
    for(let i=0;i<f.pages;i++){
      const key=f.id+":"+i, u=thumbs.get(key), t=document.createElement("div"); t.className="pg rt bk"; t.tabIndex=0; t.setAttribute("role","button");
      const th=document.createElement("div"); th.className="pgi";
      if(u){const im=document.createElement("img");im.src=u;im.alt="";th.append(im)} else{th.textContent="…";jobs.set(th,{th,p:{f,i},key});io.observe(th)} zmTag(th,f,i);
      const n=document.createElement("div"); n.className="n"; n.textContent=i+1; const ck=document.createElement("div"); ck.className="ck"; ck.textContent="✕";
      t.append(th,n,ck);
      const tg=()=>{blX.has(i)?blX.delete(i):blX.add(i);upd()}; t.onclick=tg; t.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tg()}};
      g.append(t); els.push(t);
    }
    $("#pgw").textContent=""; $("#pgw").append(g); upd();
  };
  if(blInk) build();
  else{ $("#pgw").textContent="Memeriksa halaman…"; blAnalyze(f).then(()=>{if(blFile!==f) return; blApply(); build()}).catch(e=>setSt(e&&e.message||String(e),"err")) }
}
/* atur halaman, formulir, ubah ukuran */
let odFile=null, odL=[], odId=0, odDrag=-1, frmFile=null, frmGet=[];
function placeEmb(pg,e,a,x0,y0,sc){
  const org=a===90?[x0,y0+e.width*sc]:a===180?[x0+e.width*sc,y0+e.height*sc]:a===270?[x0+e.height*sc,y0]:[x0,y0];
  pg.drawPage(e,{x:org[0],y:org[1],xScale:sc,yScale:sc,rotate:PDFLib.degrees(-a)});
}
function drawOrder(f){
  const box=$("#selBox"); box.hidden=false;
  if(odFile!==f){odFile=f;odL=Array.from({length:f.pages},(_,i)=>({s:i,id:++odId,r:0}))}
  box.innerHTML='<div class="sh"><div><b>Urutan halaman</b><span class="badge"></span></div></div><div class="pgwrap" id="pgw"></div><div class="sf"><button class="btn sm" id="odRev">Balik urutan</button><button class="btn sm" id="odRL">↶ Putar semua</button><button class="btn sm" id="odRR">↷ Putar semua</button><button class="btn sm" id="odRes">Pulihkan</button></div><p class="note">Seret halaman untuk memindahkannya, atau pakai ◀ ▶. ↶ ↷ memutar, ⧉ menggandakan, ＋ menyisipkan halaman kosong sesudahnya, ✕ menghapus.</p>';
  const mv=(i,j)=>{if(i===j||j<0||j>=odL.length)return;const [x]=odL.splice(i,1);odL.splice(j,0,x);paint()};
  const paint=()=>{
    const bd=box.querySelector(".badge"); if(bd) {const nr=odL.filter(x=>x.r&&x.s>=0).length; bd.textContent=odL.length+" halaman"+(nr?" · "+nr+" diputar":"")}
    const g=document.createElement("div"); g.className="pgs";
    zmCtxCur={n:()=>odL.length,get:k=>({f,i:odL[k].s}),list:true,orig:true,del:k=>{if(odL.length>1){odL.splice(k,1);paint();return true}return false},verb:["Hapus halaman ini"]};
    odL.forEach((it,i)=>{
      const w=document.createElement("div"); w.className="rw"; w.draggable=true;
      w.ondragstart=e=>{odDrag=i;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(i));w.classList.add("dg")};
      w.ondragend=()=>{odDrag=-1;w.classList.remove("dg")};
      w.ondragover=e=>{e.preventDefault()}; w.ondrop=e=>{e.preventDefault();e.stopPropagation();if(odDrag>=0) mv(odDrag,i);odDrag=-1};
      const t=document.createElement("div"); t.className="pg rt"; const th=document.createElement("div"); th.className="pgi";
      if(it.s<0){th.textContent="Kosong"}
      else{const key=f.id+":"+it.s, u=thumbs.get(key); if(u){const im=document.createElement("img");im.src=u;im.alt="";im.draggable=false;th.append(im)}else{th.textContent="…";jobs.set(th,{th,p:{f,i:it.s},key});io.observe(th)} zmTag(th,f,it.s,i)}
      const n=document.createElement("div"); n.className="n"; n.textContent=(i+1)+(it.s>=0&&it.s!==i?" (asli "+(it.s+1)+")":""); t.append(th,n); w.append(t);
      const mk=(row,txt,lab,fn)=>{const b=document.createElement("button");b.className="btn sm";b.textContent=txt;b.setAttribute("aria-label",lab+" halaman "+(i+1));b.onclick=fn;row.append(b)};
      const r1=document.createElement("div"), r2=document.createElement("div"); r1.className=r2.className="tb";
      mk(r1,"◀","Geser ke kiri",()=>mv(i,i-1)); mk(r1,"▶","Geser ke kanan",()=>mv(i,i+1));
      if(it.s>=0){const d=it.r||0; if(d) th.style.transform="rotate("+d+"deg)"+(d%180?" scale(.75)":"");
        mk(r1,"↶","Putar kiri",()=>{it.r=((it.r||0)-90+360)%360;paint()}); mk(r1,"↷","Putar kanan",()=>{it.r=((it.r||0)+90)%360;paint()})}
      mk(r2,"⧉","Gandakan",()=>{odL.splice(i+1,0,{s:it.s,id:++odId,r:it.r||0});paint()}); mk(r2,"＋","Sisipkan halaman kosong setelah",()=>{odL.splice(i+1,0,{s:-1,id:++odId,r:0});paint()});
      mk(r2,"✕","Hapus",()=>{if(odL.length>1){odL.splice(i,1);paint()}});
      w.append(r1,r2); g.append(w);
    });
    $("#pgw").textContent=""; $("#pgw").append(g);
  };
  $("#odRev").onclick=()=>{odL.reverse();paint()}; $("#odRes").onclick=()=>{odL=Array.from({length:f.pages},(_,i)=>({s:i,id:++odId,r:0}));paint()};
  const rall=dg=>{odL.forEach(x=>{if(x.s>=0)x.r=((x.r||0)+dg+360)%360});paint()}; $("#odRL").onclick=()=>rall(-90); $("#odRR").onclick=()=>rall(90);
  paint();
}
async function drawForm(f){
  const box=$("#selBox"); box.hidden=false; frmFile=f; frmGet=[];
  box.innerHTML='<div class="sh"><div><b>Kolom formulir</b><span class="badge"></span></div></div><div id="frmList">Membaca formulir…</div>';
  try{
    const P=PDFLib, doc=await P.PDFDocument.load(f.bytes), fields=doc.getForm().getFields(), pages=doc.getPages(), list=$("#frmList"); if(frmFile!==f||!list) return;
    list.textContent=""; let skipped=0;
    for(const fl of fields){
      const name=fl.getName(); let pn=""; try{const wd=fl.acroField.getWidgets()[0], pr=wd&&wd.P&&wd.P(), ix=pr?pages.findIndex(q=>q.ref===pr):-1; if(ix>=0) pn=" (hal. "+(ix+1)+")"}catch(e){}
      const row=document.createElement("div"); row.className="frow"; const lb=document.createElement("label"); lb.textContent=name+pn; let el, g=null;
      if(fl instanceof P.PDFTextField){
        el=fl.isMultiline()?document.createElement("textarea"):document.createElement("input"); if(el.tagName==="INPUT") el.type="text"; else el.rows=3;
        const o0=fl.getText()||""; el.value=o0; const ml=fl.getMaxLength&&fl.getMaxLength(); if(ml) el.maxLength=ml;
        g={read:()=>el.value,changed:v=>v!==o0,apply:(x,v)=>v?x.setText(v):x.setText(undefined)};
      }else if(fl instanceof P.PDFCheckBox){
        el=document.createElement("input"); el.type="checkbox"; const o0=fl.isChecked(); el.checked=o0;
        g={read:()=>el.checked,changed:v=>v!==o0,apply:(x,v)=>v?x.check():x.uncheck()};
      }else if(fl instanceof P.PDFDropdown||fl instanceof P.PDFOptionList||fl instanceof P.PDFRadioGroup){
        el=document.createElement("select"); const op=fl.getOptions(), cur=(fl.getSelected()||[]).concat? [].concat(fl.getSelected()||[])[0]||"":"";
        const e0=document.createElement("option"); e0.value=""; e0.textContent="(kosong)"; el.append(e0);
        op.forEach(v=>{const e=document.createElement("option");e.value=v;e.textContent=v;el.append(e)}); el.value=cur;
        g={read:()=>el.value,changed:v=>v!==cur,apply:(x,v)=>{if(v){x.select(v)}else if(x.clear){x.clear()}}};
      }else{skipped++;continue}
      el.id="frm"+frmGet.length; lb.htmlFor=el.id; row.append(lb,el); list.append(row); frmGet.push({name,...g});
    }
    const bd=box.querySelector(".badge"); if(bd) bd.textContent=frmGet.length+" kolom"+(skipped?" ("+skipped+" tombol/tanda tangan dilewati)":"");
    if(!frmGet.length) list.textContent="PDF ini tidak punya kolom formulir yang bisa diisi.";
  }catch(e){const l=$("#frmList"); if(l) l.textContent="Formulir tidak bisa dibaca: "+(e&&e.message||e)}
}
function drawFiles(){
  const has=files.length>0; $("#drop").hidden=has; $("#filesBox").hidden=!has;
  if(sel>=files.length) sel=Math.max(0,files.length-1);
  const single=tool&&!TOOLS[tool].multi, isMerge=tool==="merge", reord=isMerge||tool==="i2p"||tool==="scan"||tool==="cmp", box=$("#cards"); box.innerHTML="";
  const prev=isMerge&&mergePreview;
  $("#fh").textContent=files.length+" berkas"+(prev?" · "+mpages.length+" halaman":"");
  $("#reset").hidden=!prev;
  files.forEach((f,i)=>{
    const c=document.createElement("div"); c.className="card"+(single&&i===sel?" sel":"");
    if(single){c.tabIndex=0;c.onclick=()=>{sel=i;drawFiles()};c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sel=i;drawFiles()}}}
    const nm=document.createElement("span"); nm.className="nm"; nm.textContent=f.name;
    const mt=document.createElement("span"); mt.className="meta"; mt.textContent=(f.pages?f.pages+" hlm · ":"")+fmt(f.bytes.length);
    const b=document.createElement("button"); b.className="btn sm"; b.textContent="Hapus"; b.setAttribute("aria-label","Hapus "+f.name);
    b.onclick=e=>{e.stopPropagation();removeFile(i)};
    if(reord){
      const mv=(t,lab,to,dis)=>{const x=document.createElement("button");x.className="btn sm";x.textContent=t;x.setAttribute("aria-label",lab+" "+f.name);x.disabled=dis;x.onclick=e=>{e.stopPropagation();moveFile(i,to)};return x};
      const parts=[nm,mt];
      if(f.kind==="img"&&(tool==="scan"||tool==="i2p")){
        if(f.thU&&f.thB!==f.bytes){URL.revokeObjectURL(f.thU);f.thU=null}
        if(!f.thU){f.thU=URL.createObjectURL(new Blob([f.bytes],{type:f.png?"image/png":"image/jpeg"}));f.thB=f.bytes}
        const im=document.createElement("img"); im.className="fth"; im.alt=""; im.src=f.thU; c.prepend(im);
        const ed=document.createElement("button"); ed.className="btn sm"; ed.textContent="✂ Potong/Luruskan"; ed.setAttribute("aria-label","Potong atau putar "+f.name);
        ed.onclick=async e=>{e.stopPropagation(); if(await cropEdit(f,"Potong foto")) drawFiles()}; parts.push(ed);
      }
      c.append(...parts,mv("↑","Naikkan",i-1,i===0),mv("↓","Turunkan",i+1,i===files.length-1),b);
      c.draggable=true; c.style.cursor="grab";
      c.ondragstart=e=>{fdrag=i;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain","berkas");c.classList.add("drag")};
      c.ondragend=()=>{fdrag=null;c.classList.remove("drag");box.querySelectorAll(".ov").forEach(x=>x.classList.remove("ov"))};
      c.ondragover=e=>{if(fdrag!==null){e.preventDefault();c.classList.add("ov")}};
      c.ondragleave=()=>c.classList.remove("ov");
      c.ondrop=e=>{e.preventDefault();e.stopPropagation();c.classList.remove("ov");const from=fdrag;fdrag=null;if(from!==null)moveFile(from,i)};
    }else c.append(nm,mt,b);
    box.append(c);
  });
  $("#grid").hidden=true;
  drawSel();
}

/* hasil */
async function save(name,bytes){
  let d=dl;
  if(!d&&window.claude&&typeof claude.use==="function"){try{d=await claude.use("downloads")}catch(e){}}
  if(d){
    try{await d.save({filename:name,data:bytes});return}
    catch(e){
      if(e&&e.code==="declined") return;
      if(e&&!["unavailable","not_granted","capability_disabled","capability_removed"].includes(e.code)){setSt("Gagal menyimpan: "+e.message,"err");return}
    }
  }
  /* cadangan: unduhan biasa saat halaman dibuka di luar tampilan claude.ai */
  const url=URL.createObjectURL(new Blob([bytes],{type:mime(name)}));
  const a=document.createElement("a"); a.href=url; a.download=name; document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),60000);
}
const cleanName=(v,x="pdf")=>(v.replace(new RegExp("\\."+x+"$","i"),"").replace(/[\\/:*?"<>|\u0000-\u001f]/g,"").trim().slice(0,120)||"hasil")+"."+x;
function showRes(items){
  results=items; $("#res").hidden=false; $("#bSave").disabled=false;
  $("#zrow").hidden=items.length<2; if(items.length>1) $("#zname").value=(files[sel]?files[sel].name.replace(/\.\w+$/,""):"hasil")+(tool&&TOOLS[tool]?"-"+TOOLS[tool].title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""):"");
  const box=$("#resList"); box.innerHTML="";
  items.forEach(it=>{
    const x=(it.name.match(/\.(\w+)$/)||[0,"pdf"])[1].toLowerCase();
    const strip=n=>n.replace(new RegExp("\\."+x+"$","i"),"");
    const c=document.createElement("div"); c.className="card";
    const inp=document.createElement("input"); inp.type="text"; inp.className="rn"; inp.value=strip(it.name); inp.setAttribute("aria-label","Nama berkas hasil");
    const ext=document.createElement("span"); ext.className="ext"; ext.textContent="."+x;
    const mt=document.createElement("span"); mt.className="meta"; mt.textContent=fmt(it.bytes.length);
    const b=document.createElement("button"); b.className="btn sm pri"; b.textContent="Simpan";
    b.onclick=()=>{it.name=cleanName(inp.value,x);inp.value=strip(it.name);save(it.name,it.bytes)};
    inp.oninput=()=>{it.name=cleanName(inp.value,x)};
    inp.onkeydown=e=>{if(e.key==="Enter")b.click()};
    c.append(inp,ext,mt,b); box.append(c);
  });
  buildChain(items);
}

function buildChain(items){
  const box=$("#chain"); if(!box) return; box.innerHTML="";
  const pdfs=items.filter(i=>/\.pdf$/i.test(i.name)); if(!pdfs.length||pdfs.length!==items.length){box.hidden=true;return}
  const src=tool, multi=pdfs.length>1, total=pdfs.reduce((s,i)=>s+i.bytes.length,0);
  let ks=multi?["merge"]:(src==="scan"||src==="i2p")?["compress","ocr","order","num","wm","merge"]:["compress","order","num","wm","bw","split","merge"];
  ks=ks.filter(k=>TOOLS[k]&&k!==src).slice(0,6); if(!ks.length){box.hidden=true;return}
  const lab=document.createElement("span"); lab.className="meta"; lab.textContent="Lanjutkan ke alat lain tanpa mengunduh ("+fmt(total)+"):"; box.append(lab);
  ks.forEach(k=>{
    const b=document.createElement("button"); b.type="button"; b.className="btn sm"+(k==="compress"&&total>=5*1048576?" pri":""); b.textContent=TOOLS[k].title;
    b.onclick=async()=>{
      const fs=pdfs.map(it=>new File([it.bytes],it.name,{type:"application/pdf"})), prev=TOOLS[src]?TOOLS[src].title:"";
      clearAll(); $("#res").hidden=true; $("#bSave").disabled=true; openTool(k); await addFiles(fs);
      setSt("Hasil "+prev+" langsung dipakai di "+TOOLS[k].title+", tidak perlu diunduh dulu.");
      window.scrollTo({top:0,behavior:"smooth"});
    };
    box.append(b);
  });
  box.hidden=false;
}
$("#zgo").onclick=async()=>{
  const used=new Set(), fl=results.map(r=>{let n=r.name,k=1;while(used.has(n)){k++;n=r.name.replace(/(\.\w+)$/,"-"+k+"$1")}used.add(n);return{name:n,bytes:r.bytes}});
  save(cleanName($("#zname").value,"zip"),makeZip(fl));
};
$("#bSave").onclick=async()=>{for(const r of results) await save(r.name,r.bytes)};

/* alat */
function parseRanges(s,max){
  const res=[];
  for(const part of s.split(",").map(x=>x.trim()).filter(Boolean)){
    const m=part.match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if(!m) throw new Error("Format tidak dikenali: \""+part+"\"");
    const a=+m[1], b=m[2]?+m[2]:a;
    if(a<1||b<a||b>max) throw new Error("Rentang "+part+" di luar 1–"+max);
    const r=[]; for(let i=a;i<=b;i++) r.push(i-1);
    res.push({label:part.replace(/\s/g,""),idx:r});
  }
  if(!res.length) throw new Error("Isi halaman yang ingin diambil.");
  return res;
}
/* Menyalin halaman tanpa membawa isi halaman lain (lewat tautan, formulir, atau sumber daya bersama). */
async function salinHalaman(out,src,idx){
  const L=PDFLib, N=x=>L.PDFName.of(x), ctx=src.context, pages=src.getPages(), dipilih=new Set(idx);
  const annots=pg=>{const a=pg.node.lookup(N("Annots")); return a instanceof L.PDFArray?a.asArray().filter(r=>r instanceof L.PDFRef):[]};
  const tetap=new Set(idx.flatMap(i=>annots(pages[i])).map(String)), sembunyi=new Map(), res=new Map();
  pages.forEach((pg,i)=>{ if(dipilih.has(i)) return; for(const r of [pg.ref,...annots(pg)]) if(!tetap.has(String(r))) sembunyi.set(r,ctx.lookup(r)) });
  try{
    for(const i of dipilih){ const node=pages[i].node, lama=node.get(N("Resources")), baru=pangkasSumber(src,node); if(baru){ res.set(node,lama); node.set(N("Resources"),baru) } }
    for(const r of sembunyi.keys()) ctx.assign(r,L.PDFNull);
    return await out.copyPages(src,idx);
  } finally {
    for(const [r,o] of sembunyi) if(o) ctx.assign(r,o);
    for(const [node,lama] of res){ if(lama) node.set(N("Resources"),lama); else node.delete(N("Resources")) }
  }
}
/* Buang gambar/XObject yang tidak dipakai halaman ini. Kalau ragu, kembalikan null (tidak diubah). */
function pangkasSumber(src,node){
  const L=PDFLib, N=x=>L.PDFName.of(x), ctx=src.context;
  try{
    const r=node.Resources(), xo=r&&r.lookup(N("XObject")); if(!(xo instanceof L.PDFDict)) return null;
    let c=node.lookup(N("Contents")); c=c instanceof L.PDFArray?c.asArray().map(x=>ctx.lookup(x)):c?[c]:[];
    let teks="";
    for(const st of c){ const u=st instanceof L.PDFRawStream?L.decodePDFRawStream(st).decode():st.getUnencodedContents(); for(let i=0;i<u.length;i+=32768) teks+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); teks+="\n" }
    const pakai=new Set([...teks.matchAll(/\/([^\s\/\[\]<>()]+)\s*Do(?![A-Za-z])/g)].map(m=>m[1].replace(/#([0-9a-fA-F]{2})/g,(_,h)=>String.fromCharCode(parseInt(h,16)))));
    const baru=ctx.obj({});
    for(const [k,v] of xo.entries()){
      if(!pakai.has(k.decodeText())) continue;
      const o=ctx.lookup(v); if(o&&o.dict&&o.dict.get(N("Subtype"))===N("Form")&&!o.dict.get(N("Resources"))) return null;
      baru.set(k,v);
    }
    const hasil=ctx.obj({}); for(const [k,v] of r.entries()) hasil.set(k,v); hasil.set(N("XObject"),baru); return hasil;
  }catch(e){ return null }
}
async function extract(src,idx){const o=await PDFLib.PDFDocument.create();(await salinHalaman(o,src,idx)).forEach(p=>o.addPage(p));return o.save()}
const LADDERK=[[0.85,1],[0.8,0.9],[0.7,0.8],[0.65,0.75],[0.55,0.65],[0.5,0.5],[0.4,0.4],[0.35,0.33],[0.3,0.25],[0.25,0.2],[0.2,0.15],[0.18,0.12]];
const CT={keep:[[0.8,1],[0.65,0.75],[0.5,0.5]],flat:[[0.8,1.5],[0.6,1.2],[0.4,1.0]]};
const LADDER=[[0.85,1.6],[0.75,1.4],[0.65,1.2],[0.55,1.0],[0.45,0.85],[0.35,0.7],[0.3,0.55],[0.25,0.45],[0.2,0.35]];
async function compressWith(pdf,q,sc,label){
  const out=await PDFLib.PDFDocument.create();
  for(let i=1;i<=pdf.numPages;i++){
    setSt(label+" — halaman "+i+" dari "+pdf.numPages+"…");
    const page=await pdf.getPage(i), v1=page.getViewport({scale:1}), v=page.getViewport({scale:sc});
    const c=document.createElement("canvas"); c.width=Math.ceil(v.width); c.height=Math.ceil(v.height);
    const ctx=c.getContext("2d"); ctx.fillStyle="#fff"; ctx.fillRect(0,0,c.width,c.height);
    await page.render({canvasContext:ctx,viewport:v}).promise;
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",q));
    const img=await out.embedJpg(new Uint8Array(await blob.arrayBuffer()));
    out.addPage([v1.width,v1.height]).drawImage(img,{x:0,y:0,width:v1.width,height:v1.height});
    c.width=c.height=0; page.cleanup();
  }
  return out.save();
}
/* ===== ZIP, DOCX, konversi ===== */
const CRCT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRCT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
const cat=ps=>{const o=new Uint8Array(ps.reduce((a,p)=>a+p.length,0));let k=0;ps.forEach(p=>{o.set(p,k);k+=p.length});return o};
const mime=n=>({jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",txt:"text/plain;charset=utf-8",zip:"application/zip",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",json:"application/json"})[n.split(".").pop().toLowerCase()]||"application/pdf";
function makeZip(files){
  const enc=new TextEncoder(), parts=[], cen=[]; let off=0;
  for(const f of files){
    const nm=enc.encode(f.name), crc=crc32(f.bytes), sz=f.bytes.length;
    const lh=new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(12,0x21,true);
    lh.setUint32(14,crc,true);lh.setUint32(18,sz,true);lh.setUint32(22,sz,true);lh.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(lh.buffer),nm,f.bytes);
    const c=new DataView(new ArrayBuffer(46));
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);
    c.setUint32(16,crc,true);c.setUint32(20,sz,true);c.setUint32(24,sz,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cen.push(new Uint8Array(c.buffer),nm); off+=30+nm.length+sz;
  }
  const cs=cen.reduce((a,x)=>a+x.length,0), e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return cat([...parts,...cen,new Uint8Array(e.buffer)]);
}
async function readZip(bytes){
  const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  let e=bytes.length-22; while(e>=0&&dv.getUint32(e,true)!==0x06054b50) e--;
  if(e<0) throw new Error("Berkas ini bukan .docx yang valid.");
  const n=dv.getUint16(e+10,true), ents=new Map(), dec=new TextDecoder(); let p=dv.getUint32(e+16,true);
  for(let i=0;i<n;i++){
    const m=dv.getUint16(p+10,true), cs=dv.getUint32(p+20,true), nl=dv.getUint16(p+28,true), xl=dv.getUint16(p+30,true), cl=dv.getUint16(p+32,true), lo=dv.getUint32(p+42,true);
    const name=dec.decode(bytes.subarray(p+46,p+46+nl)); p+=46+nl+xl+cl;
    ents.set(name,async()=>{
      const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true), raw=bytes.subarray(ds,ds+cs);
      if(m===0) return raw; if(m!==8) throw new Error("Metode kompresi .docx tidak didukung.");
      return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
    });
  }
  return ents;
}
const WNS="http://schemas.openxmlformats.org/wordprocessingml/2006/main", RNS="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const ch=(el,n)=>[...el.children].filter(c=>c.localName===n), c1=(el,n)=>ch(el,n)[0];
const wv=(el,a="val")=>el?el.getAttributeNS(WNS,a):null;
const isOn=el=>!!el&&!["0","false","off"].includes(wv(el));

/* PDF -> Word */
let p2wStat={img:0,tbl:0};
async function pdfToDocx(f){
  const gv=id=>{const e=$(id);return e?e.checked:true}, wantImg=gv("#p2Img"), wantTbl=gv("#p2Tbl"), wantBd=gv("#p2Bd");
  const pdf=await pdfjsLib.getDocument({data:f.bytes.slice()}).promise, blocks=[], media=[], sizes=[]; let total=0, nImg=0, nTbl=0;
  const OPS=pdfjsLib.OPS, mul=(o,m)=>[o[0]*m[0]+o[2]*m[1],o[1]*m[0]+o[3]*m[1],o[0]*m[2]+o[2]*m[3],o[1]*m[2]+o[3]*m[3],o[0]*m[4]+o[2]*m[5]+o[4],o[1]*m[4]+o[3]*m[5]+o[5]];
  const buildTable=rows=>{
    const x0=Math.floor(Math.min(...rows.map(r=>r.segs[0].x0))), x1=Math.ceil(Math.max(...rows.map(r=>r.segs[r.segs.length-1].x1))), occ=new Uint16Array(x1-x0+3);
    rows.forEach(r=>r.segs.forEach(g=>{for(let x=Math.floor(g.x0)-x0;x<=Math.ceil(g.x1)-x0;x++) occ[x]++}));
    const thr=Math.max(2,Math.ceil(rows.length*.4)), cols=[]; let s0=-1;
    for(let x=0;x<occ.length;x++){ if(occ[x]>=thr){if(s0<0)s0=x} else if(s0>=0){cols.push([s0+x0,x-1+x0]);s0=-1} }
    const cm=[]; for(const c of cols){const l=cm[cm.length-1]; if(l&&c[0]-l[1]<6) l[1]=c[1]; else cm.push([c[0],c[1]])}
    if(cm.length<2) return null;
    const colOf=g=>{const ix=[]; cm.forEach((c,i)=>{if(Math.min(g.x1,c[1])-Math.max(g.x0,c[0])>1) ix.push(i)}); if(ix.length) return ix; const mid=(g.x0+g.x1)/2; let bi=0,bd=1e9; cm.forEach((c,i)=>{const d=Math.abs((c[0]+c[1])/2-mid); if(d<bd){bd=d;bi=i}}); return [bi]};
    let multi=0; const bx=cm.map(c=>[c[0],c[1]]); const out=rows.map(r=>{
      const at=new Map(); r.segs.forEach(g=>{const ix=colOf(g); if(ix.length===1){bx[ix[0]][0]=Math.min(bx[ix[0]][0],g.x0);bx[ix[0]][1]=Math.max(bx[ix[0]][1],g.x1)} if(!at.has(ix[0])) at.set(ix[0],{t:g.text,span:ix.length,last:ix[ix.length-1]}); else at.get(ix[0]).t+=" "+g.text});
      if(new Set(r.segs.flatMap(g=>colOf(g))).size>=2) multi++;
      const cells=[]; for(let c=0;c<cm.length;){const g=at.get(c); if(g){cells.push({t:g.t,span:g.span});c+=g.span} else{cells.push({t:"",span:1});c++}} return cells;
    });
    if(multi<rows.length*.6) return null;
    const widths=bx.map((c,i)=>i<bx.length-1?Math.max(30,bx[i+1][0]-c[0]):Math.max(36,c[1]-c[0]+12));
    const num=t=>/^[\d.,\s%$()+\-–]+$|^Rp\.?\s*[\d.,]+$/i.test(t), right=cm.map((_,i)=>{const b=out.slice(1).map(r=>{let c0=0,v="";for(const c of r){if(c0===i&&c.span===1)v=c.t;c0+=c.span}return v}).filter(Boolean); return b.length>0&&b.filter(num).length>=b.length*.75});
    return {widths,rows:out,right};
  };
  for(let n=1;n<=pdf.numPages;n++){
    setSt("Membaca halaman "+n+" dari "+pdf.numPages+"…");
    const page=await pdf.getPage(n), tc=await page.getTextContent(), pb=[];
    const its=tc.items.filter(t=>t.str&&t.str.length).map(t=>({s:t.str,x:t.transform[4],y:t.transform[5],w:t.width||0,h:Math.abs(t.transform[3])||t.height||10}));
    if(its.some(t=>t.s.trim())){
      total+=its.length; its.sort((a,b)=>b.y-a.y||a.x-b.x);
      const lines=[];
      for(const it of its){const L=lines[lines.length-1]; if(L&&Math.abs(L.y-it.y)<Math.max(2,L.h*.5)){L.t.push(it);L.h=Math.max(L.h,it.h)}else lines.push({y:it.y,h:it.h,t:[it]})}
      lines.forEach(L=>{
        L.t.sort((a,b)=>a.x-b.x); const segs=[]; let end=null,cur=null;
        for(const i of L.t){
          if(!i.s.trim()) continue;
          if(end!==null&&i.x-end>Math.max(L.h*1.1,9)) cur=null;
          if(!cur){cur={x0:i.x,x1:i.x+i.w,text:""};segs.push(cur)}
          else if(end!==null&&i.x-end>i.h*.15&&!/^\s/.test(i.s)&&!/\s$/.test(cur.text)) cur.text+=" ";
          cur.text+=i.s; cur.x1=i.x+i.w; end=i.x+i.w;
        }
        segs.forEach(g=>g.text=g.text.replace(/\s+/g," ").trim()); L.segs=segs.filter(g=>g.text);
        L.text=L.segs.map(g=>g.text).join(" "); L.x=L.t[0].x; if(L.text) sizes.push(L.h);
      });
      const tblAt=new Map();
      if(wantTbl){
        let i=0; while(i<lines.length){
          if(lines[i].segs.length<2){i++;continue}
          let j=i; while(j+1<lines.length&&lines[j+1].segs.length>=2&&(lines[j].y-lines[j+1].y)<2.6*Math.max(lines[j].h,lines[j+1].h)) j++;
          if(j-i+1>=3){const tb=buildTable(lines.slice(i,j+1)); if(tb){tb.from=i;tb.to=j;for(let q=i;q<=j;q++) tblAt.set(q,tb); i=j+1; continue}}
          i=j+1;
        }
      }
      const med=[...lines.map(l=>l.h)].sort((a,b)=>a-b)[lines.length>>1]||10;
      let cur=null, prev=null;
      lines.forEach((L,q)=>{
        const tb=tblAt.get(q); if(tb){ if(q===tb.from){pb.push({type:"tbl",top:L.y,tb});nTbl++} cur=null; prev=null; return }
        if(!L.text) return;
        const big=L.h>med*1.25, bullet=/^([•▪◦●\-–]|\d+[.)])\s/.test(L.text);
        if(!cur||bullet||big!==cur.big||(prev&&prev.y-L.y>prev.h*1.8)){cur={type:"p",top:L.y,big,sz:L.h,t:L.text};pb.push(cur)} else cur.t+=" "+L.text;
        prev=L;
      });
    }
    if(wantImg){
      try{
        const ol=await page.getOperatorList(), st=[], boxes=[]; let ctm=[1,0,0,1,0,0];
        for(let i=0;i<ol.fnArray.length;i++){
          const op=ol.fnArray[i], a=ol.argsArray[i];
          if(op===OPS.save) st.push(ctm);
          else if(op===OPS.restore){if(st.length) ctm=st.pop()}
          else if(op===OPS.transform) ctm=mul(ctm,a);
          else if(op===OPS.paintFormXObjectBegin){st.push(ctm); if(a&&a[0]) ctm=mul(ctm,a[0])}
          else if(op===OPS.paintFormXObjectEnd){if(st.length) ctm=st.pop()}
          else if(op===OPS.paintImageXObject||op===OPS.paintInlineImageXObject){
            const pts=[[0,0],[1,0],[0,1],[1,1]].map(([u,v])=>[ctm[0]*u+ctm[2]*v+ctm[4],ctm[1]*u+ctm[3]*v+ctm[5]]);
            boxes.push([Math.min(...pts.map(q=>q[0])),Math.min(...pts.map(q=>q[1])),Math.max(...pts.map(q=>q[0])),Math.max(...pts.map(q=>q[1]))]);
          }
        }
        const v1=page.getViewport({scale:1}), area=v1.width*v1.height, seen=new Set();
        const good=boxes.filter(b=>{const w=b[2]-b[0],h=b[3]-b[1],k=b.map(Math.round).join(",");if(seen.has(k))return false;seen.add(k);return w>=24&&h>=24&&w*h<area*.7});
        if(good.length){
          const vp=page.getViewport({scale:2}), cv=document.createElement("canvas"); cv.width=Math.ceil(vp.width); cv.height=Math.ceil(vp.height);
          const cx=cv.getContext("2d"); cx.fillStyle="#fff"; cx.fillRect(0,0,cv.width,cv.height); await page.render({canvasContext:cx,viewport:vp}).promise;
          for(const b of good){
            const r=vp.convertToViewportRectangle(b), rx=Math.max(0,Math.floor(Math.min(r[0],r[2]))), ry=Math.max(0,Math.floor(Math.min(r[1],r[3])));
            const rw=Math.min(cv.width-rx,Math.ceil(Math.abs(r[2]-r[0]))), rh=Math.min(cv.height-ry,Math.ceil(Math.abs(r[3]-r[1]))); if(rw<4||rh<4) continue;
            const c2=document.createElement("canvas"); c2.width=rw; c2.height=rh; c2.getContext("2d").drawImage(cv,rx,ry,rw,rh,0,0,rw,rh);
            const png=rw*rh<120000, bl=await new Promise(r2=>c2.toBlob(r2,png?"image/png":"image/jpeg",.88)); c2.width=c2.height=0;
            media.push({ext:png?"png":"jpg",bytes:new Uint8Array(await bl.arrayBuffer())}); pb.push({type:"img",top:b[3],w:b[2]-b[0],h:b[3]-b[1],idx:media.length-1}); nImg++;
          }
          cv.width=cv.height=0;
        }
      }catch(e){}
    }
    pb.sort((a,b)=>b.top-a.top); blocks.push(...pb); blocks.push({pb:1}); page.cleanup();
  }
  if(!total&&!nImg) throw new Error("PDF ini tidak berisi teks yang bisa dibaca (kemungkinan hasil pindai atau gambar). Konversi ke Word butuh OCR yang belum tersedia.");
  while(blocks.length&&blocks[blocks.length-1].pb) blocks.pop();
  const base=[...sizes].sort((a,b)=>a-b)[sizes.length>>1]||11, bsz=Math.max(16,Math.min(28,Math.round(base*2)));
  const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"");
  const CW=9638;
  const tblXml=tb=>{
    const tot=tb.widths.reduce((a,x)=>a+x,0)*20, sc=Math.min(1,CW/tot), tw=tb.widths.map(w=>Math.max(300,Math.round(w*20*sc)));
    const bd=wantBd?'<w:tblBorders>'+["top","left","bottom","right","insideH","insideV"].map(x=>'<w:'+x+' w:val="single" w:sz="4" w:space="0" w:color="808080"/>').join("")+'</w:tblBorders>':"";
    return '<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/>'+bd+'<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>'+tw.map(w=>'<w:gridCol w:w="'+w+'"/>').join("")+'</w:tblGrid>'
     +tb.rows.map(r=>{let c0=0;return '<w:tr>'+r.map(c=>{const w=tw.slice(c0,c0+c.span).reduce((a,x)=>a+x,0);c0+=c.span;const rt=c.span===1&&tb.right&&tb.right[c0-c.span];return '<w:tc><w:tcPr><w:tcW w:w="'+w+'" w:type="dxa"/>'+(c.span>1?'<w:gridSpan w:val="'+c.span+'"/>':'')+'</w:tcPr><w:p><w:pPr><w:spacing w:after="0"/>'+(rt?'<w:jc w:val="right"/>':'')+'</w:pPr><w:r><w:rPr><w:sz w:val="'+bsz+'"/></w:rPr><w:t xml:space="preserve">'+esc(c.t)+'</w:t></w:r></w:p></w:tc>'}).join("")+'</w:tr>'}).join("")+'</w:tbl><w:p><w:pPr><w:spacing w:after="60"/></w:pPr></w:p>';
  };
  const imgXml=(b,k)=>{
    const wp=Math.min(b.w,481), hp=b.h*wp/b.w, cx=Math.round(wp*12700), cy=Math.round(hp*12700), id=k+1, m=media[b.idx];
    return '<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+id+'" name="Gambar '+id+'"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+id+'" name="gambar'+id+'.'+m.ext+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdImg'+(b.idx+1)+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
  };
  let ik=0;
  const body=blocks.map(p=>p.pb?'<w:p><w:r><w:br w:type="page"/></w:r></w:p>':p.type==="tbl"?tblXml(p.tb):p.type==="img"?imgXml(p,ik++):'<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:rPr>'+(p.big?'<w:b/>':'')+'<w:sz w:val="'+Math.max(18,Math.min(56,Math.round((p.big?p.sz:base)*2)))+'"/></w:rPr><w:t xml:space="preserve">'+esc(p.t)+'</w:t></w:r></w:p>').join("");
  const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const used=new Set(blocks.filter(b=>b.type==="img").map(b=>b.idx)), mf=[...used].map(i=>({name:"word/media/image"+(i+1)+"."+media[i].ext,bytes:media[i].bytes}));
  const rels=H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[...used].map(i=>'<Relationship Id="rIdImg'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image'+(i+1)+'.'+media[i].ext+'"/>').join("")+'</Relationships>';
  p2wStat={img:used.size,tbl:nTbl};
  return makeZip([
    {name:"[Content_Types].xml",bytes:U8(H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')},
    {name:"_rels/.rels",bytes:U8(H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')},
    {name:"word/_rels/document.xml.rels",bytes:U8(rels)},
    {name:"word/document.xml",bytes:U8(H+'<w:document xmlns:w="'+WNS+'" xmlns:r="'+RNS+'" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>')},
    ...mf
  ]);
}
const U8=s=>new TextEncoder().encode(s);

/* Word -> PDF (tanpa library tambahan) */
async function docxToPdf(f){
  const z=await readZip(f.bytes), rd=async n=>z.has(n)?new TextDecoder().decode(await z.get(n)()):null, P=s=>new DOMParser().parseFromString(s,"application/xml");
  const xml=await rd("word/document.xml"); if(!xml) throw new Error("Berkas ini bukan .docx yang valid.");
  const doc=P(xml), body=doc.getElementsByTagNameNS(WNS,"body")[0], rels={};
  const rx=await rd("word/_rels/document.xml.rels"); if(rx) [...P(rx).documentElement.children].forEach(r=>rels[r.getAttribute("Id")]=r.getAttribute("Target"));
  const nx=await rd("word/numbering.xml"), numFmt={}, numAbs={};
  if(nx){const nd=P(nx).documentElement; ch(nd,"abstractNum").forEach(a=>{const id=wv(a,"abstractNumId");numFmt[id]={};ch(a,"lvl").forEach(l=>numFmt[id][wv(l,"ilvl")]=wv(c1(l,"numFmt")))}); ch(nd,"num").forEach(u=>numAbs[wv(u,"numId")]=wv(c1(u,"abstractNumId")))}
  const sp=ch(body,"sectPr").pop(), pgSz=sp&&c1(sp,"pgSz"), pgMar=sp&&c1(sp,"pgMar");
  const tw=(el,a,d)=>el&&el.getAttributeNS(WNS,a)?+el.getAttributeNS(WNS,a)/20:d;
  const W=tw(pgSz,"w",595.3), H=tw(pgSz,"h",841.9), ML=tw(pgMar,"left",56), MR=tw(pgMar,"right",56), MT=tw(pgMar,"top",56), MB=tw(pgMar,"bottom",56), maxW=W-ML-MR;
  const rf=doc.getElementsByTagNameNS(WNS,"rFonts")[0], fn=(rf&&rf.getAttributeNS(WNS,"ascii"))||"", S=PDFLib.StandardFonts;
  const fam=/times|cambria|georgia|garamond|palatino|book|serif/i.test(fn)?[S.TimesRoman,S.TimesRomanBold,S.TimesRomanItalic,S.TimesRomanBoldItalic]:/courier|consolas|mono/i.test(fn)?[S.Courier,S.CourierBold,S.CourierOblique,S.CourierBoldOblique]:[S.Helvetica,S.HelveticaBold,S.HelveticaOblique,S.HelveticaBoldOblique];
  const out=await PDFLib.PDFDocument.create(), FT=[]; for(const n of fam) FT.push(await out.embedFont(n));
  const cs=new Set(FT[0].getCharacterSet()), fontOf=(b,i)=>FT[(b?1:0)+(i?2:0)];
  const clean=s=>[...s].map(c=>cs.has(c.codePointAt(0))?c:/\s/.test(c)?" ":"?").join("");
  let page=out.addPage([W,H]), y=H-MT; const need=h=>{if(y-h<MB){page=out.addPage([W,H]);y=H-MT}};
  function lay(runs,size,width){
    const lines=[]; let L={it:[],w:0,sz:size};
    const push=()=>{lines.push(L);L={it:[],w:0,sz:size}};
    for(const r of runs){
      if(r.nl){push();continue}
      const sz=r.sz||size, fo=fontOf(r.b,r.i);
      for(const tk of clean(r.t).split(/( +)/)){
        if(!tk) continue; const w=fo.widthOfTextAtSize(tk,sz);
        if(L.w+w>width&&L.it.length&&tk.trim()) push();
        if(!L.it.length&&!tk.trim()) continue;
        L.it.push({t:tk,f:fo,sz,w}); L.w+=w; L.sz=Math.max(L.sz,sz);
      }
    }
    if(L.it.length||!lines.length) push(); return lines;
  }
  function draw(lines,x0,width,al,bullet){
    lines.forEach((L,k)=>{
      const lead=L.sz*1.3; need(lead); y-=L.sz;
      const lw=L.it.reduce((a,t)=>a+t.w,0); let x=x0+(al==="center"?(width-lw)/2:al==="right"?width-lw:0);
      if(bullet&&k===0) page.drawText(clean(bullet),{x:x0-18,y,size:L.sz,font:FT[0]});
      L.it.forEach(t=>{if(t.t.trim())page.drawText(t.t,{x,y,size:t.sz,font:t.f});x+=t.w});
      y-=lead-L.sz;
    });
  }
  function runsOf(p,base){
    const runs=[], imgs=[]; let pb=false;
    const walk=el=>[...el.children].forEach(c=>{
      const n=c.localName;
      if(n==="r"){
        const rp=c1(c,"rPr"), sz=rp&&c1(rp,"sz"), st={b:base.b||isOn(rp&&c1(rp,"b")),i:isOn(rp&&c1(rp,"i")),sz:sz?+wv(sz)/2:base.sz};
        [...c.children].forEach(k=>{
          const kn=k.localName;
          if(kn==="t") runs.push({...st,t:k.textContent});
          else if(kn==="tab") runs.push({...st,t:"    "});
          else if(kn==="br"||kn==="cr"){ if(wv(k,"type")==="page") pb=true; else runs.push({nl:1}) }
          else if(kn==="drawing"||kn==="pict"){
            const bl=k.getElementsByTagNameNS("*","blip")[0];
            if(bl){const ex=k.getElementsByTagNameNS("*","extent")[0]; imgs.push({id:bl.getAttributeNS(RNS,"embed"),cx:ex?+ex.getAttribute("cx")/12700:0,cy:ex?+ex.getAttribute("cy")/12700:0})}
          }
        });
      }else if(["hyperlink","smartTag","ins","sdt","sdtContent","fldSimple"].includes(n)) walk(c);
    });
    walk(p); return {runs,imgs,pb};
  }
  async function image(im){
    const t=rels[im.id]; if(!t) return; const path="word/"+t.replace(/^\/?(word\/)?/,""); if(!z.has(path)) return;
    const bytes=await z.get(path)(), ext=path.split(".").pop().toLowerCase(); let emb=null;
    try{emb=ext==="png"?await out.embedPng(bytes):/^jpe?g$/.test(ext)?await out.embedJpg(bytes):null}catch(e){}
    if(!emb) return;
    let w=im.cx||emb.width*.75, h=im.cy||emb.height*.75; const k=Math.min(1,maxW/w,(H-MT-MB)/h); w*=k; h*=k;
    need(h); page.drawImage(emb,{x:ML,y:y-h,width:w,height:h}); y-=h+6;
  }
  const HS={title:24,heading1:20,heading2:16,heading3:14,heading4:12.5,heading5:12,heading6:11.5}, cnt={};
  async function block(p){
    const pp=c1(p,"pPr"), ps=pp&&c1(pp,"pStyle"), sty=(ps?wv(ps):"").toLowerCase().replace(/\s/g,""), hs=HS[sty], base={b:!!hs,sz:hs||11};
    const jc=pp&&c1(pp,"jc"), al=jc?wv(jc):"left", id=pp&&c1(pp,"ind"), ind=id?(+(id.getAttributeNS(WNS,"left")||id.getAttributeNS(WNS,"start")||0))/20:0;
    let indent=ind, bullet=""; const np=pp&&c1(pp,"numPr");
    if(np){const nid=wv(c1(np,"numId")), lv=wv(c1(np,"ilvl"))||"0"; if(nid&&nid!=="0"){const fm=(numFmt[numAbs[nid]]||{})[lv], key=nid+":"+lv; cnt[key]=(cnt[key]||0)+1; bullet=fm==="decimal"?cnt[key]+".":fm==="lowerLetter"?String.fromCharCode(96+((cnt[key]-1)%26+1))+".":"•"; indent=Math.max(ind,22+(+lv)*18)}}
    const {runs,imgs,pb}=runsOf(p,base);
    draw(lay(runs,base.sz,maxW-indent),ML+indent,maxW-indent,al,bullet);
    y-=base.sz*(hs?.5:.4);
    for(const im of imgs) await image(im);
    if(pb){page=out.addPage([W,H]);y=H-MT}
  }
  async function table(t){
    const tg=c1(t,"tblGrid"), grid=tg?ch(tg,"gridCol").map(g=>+wv(g,"w")/20):[];
    for(const tr of ch(t,"tr")){
      const cells=ch(tr,"tc"); if(!cells.length) continue;
      let ws=cells.map((_,k)=>grid[k]||0); if(ws.some(w=>w<30)) ws=cells.map(()=>maxW/cells.length);
      const tot=ws.reduce((a,b)=>a+b,0); if(tot>maxW) ws=ws.map(w=>w*maxW/tot);
      const data=cells.map((c,k)=>{const runs=[]; ch(c,"p").forEach((p,i)=>{if(i)runs.push({nl:1});runs.push(...runsOf(p,{b:false,sz:10}).runs)}); return lay(runs,10,ws[k]-8)});
      const h=Math.max(...data.map(l=>l.reduce((a,L)=>a+L.sz*1.3,0)))+6; need(h);
      let x=ML;
      data.forEach((lines,k)=>{
        page.drawRectangle({x,y:y-h,width:ws[k],height:h,borderWidth:.5,borderColor:PDFLib.rgb(.6,.6,.6)});
        let yy=y-3; lines.forEach(L=>{yy-=L.sz; let xx=x+4; L.it.forEach(it=>{if(it.t.trim())page.drawText(it.t,{x:xx,y:yy,size:it.sz,font:it.f});xx+=it.w}); yy-=L.sz*.3}); x+=ws[k];
      });
      y-=h;
    }
    y-=8;
  }
  for(const el of [...body.children]){ if(el.localName==="p") await block(el); else if(el.localName==="tbl") await table(el) }
  return out.save();
}
function pickIdx(f){const t=$("#ranges").value.trim();return t?[...new Set(parseRanges(t,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i)}
async function pagesToImages(f,idx,type,q,sc){
  const pdf=await pdfjsLib.getDocument({data:f.bytes.slice()}).promise, items=[], ext=type==="png"?"png":"jpg", b=base(f.name);
  for(const i of idx){
    setSt("Membuat gambar halaman "+(i+1)+" ("+(items.length+1)+" dari "+idx.length+")…");
    const pg=await pdf.getPage(i+1), v=pg.getViewport({scale:sc}), cv=document.createElement("canvas"); cv.width=Math.ceil(v.width); cv.height=Math.ceil(v.height);
    const cx=cv.getContext("2d"); cx.fillStyle="#fff"; cx.fillRect(0,0,cv.width,cv.height);
    await pg.render({canvasContext:cx,viewport:v}).promise;
    const blob=await new Promise(r=>cv.toBlob(r,type==="png"?"image/png":"image/jpeg",q));
    items.push({name:b+"-hlm"+(i+1)+"."+ext,bytes:new Uint8Array(await blob.arrayBuffer())});
    cv.width=cv.height=0; pg.cleanup();
  }
  return items;
}
/* watermark */
function wmOpts(){
  const type=$("#wmType").value, o={type,op:Math.min(1,Math.max(.05,Number($("#wmOp").value)/100||.3)),ang:Number($("#wmAng").value)||0,pos:$("#wmPos").value};
  if(type==="text"){
    o.text=$("#wmText").value.trim(); if(!o.text) throw new Error("Isi teks watermark.");
    o.size=Math.min(400,Math.max(8,Number($("#wmSize").value)||64));
    const h=$("#wmColor").value; o.color=[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
    o.font=$("#wmFont").value; o.bold=$("#wmBold").checked; o.italic=$("#wmItalic").checked;
    if(o.font==="custom"){const ff=$("#wmFontFile").files[0]; if(!ff) throw new Error("Pilih berkas font (.ttf atau .otf)."); if(!/\.(ttf|otf)$/i.test(ff.name)) throw new Error("Berkas font harus .ttf atau .otf."); o.fontFile=ff}
  }else{
    const fl=$("#wmImg").files[0]; if(!fl) throw new Error("Pilih berkas gambar untuk watermark.");
    if(!/^image\/(png|jpe?g)$/i.test(fl.type)) throw new Error("Gambar harus PNG atau JPG.");
    o.file=fl; o.scale=Math.min(100,Math.max(5,Number($("#wmScale").value)||40))/100;
  }
  return o;
}
const SF={helv:["Helvetica","HelveticaBold","HelveticaOblique","HelveticaBoldOblique"],times:["TimesRoman","TimesRomanBold","TimesRomanItalic","TimesRomanBoldItalic"],cour:["Courier","CourierBold","CourierOblique","CourierBoldOblique"]};
function ensureFontkit(){
  if(window.fontkit) return Promise.resolve();
  return new Promise((ok,er)=>{const t=document.createElement("script");t.src="https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js";
    t.onload=()=>window.fontkit?ok():er(new Error("Library fontkit gagal dimuat."));
    t.onerror=()=>er(new Error("Font sendiri butuh library fontkit dari internet dan tidak bisa dimuat sekarang. Coba pakai font bawaan."));document.head.append(t)});
}
async function applyWM(doc,idx,o){
  let draw;
  if(o.type==="text"){
    let font;
    if(o.font==="custom"){
      await ensureFontkit(); doc.registerFontkit(window.fontkit);
      try{font=await doc.embedFont(new Uint8Array(await o.fontFile.arrayBuffer()),{subset:true})}catch(e){throw new Error("Berkas font tidak bisa dibaca. Pastikan berkasnya .ttf atau .otf yang valid.")}
    }else font=await doc.embedFont(PDFLib.StandardFonts[SF[o.font||"helv"][(o.bold?1:0)+(o.italic?2:0)]]);
    try{font.widthOfTextAtSize(o.text,o.size)}catch(e){throw new Error(o.font==="custom"?"Font ini tidak mendukung sebagian karakter pada teks.":"Teks berisi karakter yang tidak didukung font bawaan PDF (hanya huruf Latin). Pakai font sendiri untuk huruf lain.")}
    const w=font.widthOfTextAtSize(o.text,o.size), h=o.size*.7;
    draw={w,h,paint:(pg,x,y,r)=>pg.drawText(o.text,{x,y,size:o.size,font,color:PDFLib.rgb(...o.color),opacity:o.op,rotate:PDFLib.degrees(r)})};
  }else{
    const b=new Uint8Array(await o.file.arrayBuffer()), im=/png$/i.test(o.file.type)?await doc.embedPng(b):await doc.embedJpg(b);
    draw={im,paint:(pg,x,y,r,w,h)=>pg.drawImage(im,{x,y,width:w,height:h,opacity:o.op,rotate:PDFLib.degrees(r)})};
  }
  const th=o.ang*Math.PI/180, cs=Math.cos(th), sn=Math.sin(th), pgs=doc.getPages();
  for(const i of idx){
    const pg=pgs[i], {width:W,height:H}=pg.getSize();
    let w,h;
    if(o.type==="text"){w=draw.w;h=draw.h}else{w=W*o.scale;h=w*draw.im.height/draw.im.width}
    const at=(cx,cy)=>draw.paint(pg,cx-(w/2)*cs+(h/2)*sn,cy-(w/2)*sn-(h/2)*cs,o.ang,w,h);
    if(o.pos==="center") at(W/2,H/2);
    else{
      const gx=w+(o.type==="text"?o.size*2:w*.4), gy=o.type==="text"?o.size*4:h*1.4, big=Math.max(W,H)*1.5;
      let n=0,row=0;
      for(let y=-big/2;y<H+big/2&&n<600;y+=gy,row++) for(let x=-big/2+(row%2?gx/2:0);x<W+big/2&&n<600;x+=gx){
        const dx=x-W/2, dy=y-H/2, rx=W/2+dx*Math.cos(th)-dy*Math.sin(th), ry=H/2+dx*Math.sin(th)+dy*Math.cos(th);
        if(rx<-w||ry<-w||rx>W+w||ry>H+w) continue;
        at(rx,ry); n++;
      }
    }
  }
}
async function wmPreview(){
  const box=$("#wmPv"); box.innerHTML="";
  try{
    if(!files.length) throw new Error("Tambahkan berkas PDF terlebih dahulu.");
    const f=files[sel]||files[0], o=wmOpts();
    setSt("Membuat pratinjau…");
    const src=await PDFLib.PDFDocument.load(f.bytes), one=await PDFLib.PDFDocument.create();
    (await salinHalaman(one,src,[0])).forEach(pg=>one.addPage(pg));
    await applyWM(one,[0],o);
    const items=await pagesToImages({name:"pv.pdf",bytes:await one.save(),pages:1},[0],"jpg",.85,.9);
    const img=document.createElement("img"); img.alt="Pratinjau watermark halaman pertama";
    img.src=URL.createObjectURL(new Blob([items[0].bytes],{type:"image/jpeg"})); box.append(img); setSt("");
  }catch(e){ setSt(/is encrypted/i.test(e&&e.message||"")?"PDF ini terkunci (berpassword atau dibatasi izinnya), jadi alat ini tidak bisa mengubahnya. Buka kuncinya dulu, lalu tambahkan lagi.":e&&e.message||String(e),"err") }
}
/* tanda tangan & metadata */
async function pgCanvas(f,i,dpi,maxPx){
  if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
  const pdf=await f.pdfP, pg=await pdf.getPage(i+1), v0=pg.getViewport({scale:1}), sc=Math.min(dpi/72,(maxPx||3400)/Math.max(v0.width,v0.height)), vp=pg.getViewport({scale:sc});
  const cv=document.createElement("canvas"); cv.width=Math.ceil(vp.width); cv.height=Math.ceil(vp.height); const cx=cv.getContext("2d",{willReadFrequently:true}); cx.fillStyle="#fff"; cx.fillRect(0,0,cv.width,cv.height);
  await pg.render({canvasContext:cx,viewport:vp}).promise; pg.cleanup(); return {cv,cx,w:v0.width,h:v0.height};
}
const cvBlob=(cv,type,q)=>new Promise(r=>cv.toBlob(r,type,q));
function otsu(g){const h=new Uint32Array(256); for(let i=0;i<g.length;i++) h[g[i]]++; let tot=g.length,sum=0; for(let i=0;i<256;i++) sum+=i*h[i]; let sb=0,wb=0,mx=0,th=127; for(let i=0;i<256;i++){wb+=h[i]; if(!wb) continue; const wf=tot-wb; if(!wf) break; sb+=i*h[i]; const mb=sb/wb, mf=(sum-sb)/wf, v=wb*wf*(mb-mf)*(mb-mf); if(v>mx){mx=v;th=i}} return th}
function grayOf(d){const n=d.length>>2, g=new Uint8Array(n); for(let i=0,j=0;i<n;i++,j+=4) g[i]=(d[j]*299+d[j+1]*587+d[j+2]*114)/1000|0; return g}
function skewOf(cv){
  const sw=Math.min(700,cv.width), sh=Math.round(cv.height*sw/cv.width), s=document.createElement("canvas"); s.width=sw; s.height=sh; const x=s.getContext("2d",{willReadFrequently:true}); x.fillStyle="#fff"; x.fillRect(0,0,sw,sh); x.drawImage(cv,0,0,sw,sh);
  const g=grayOf(x.getImageData(0,0,sw,sh).data), th=Math.min(otsu(g),200), pts=[]; for(let y=0;y<sh;y++) for(let xx=0;xx<sw;xx++) if(g[y*sw+xx]<th) pts.push(xx,y);
  if(pts.length<400) return 0; let best=0,bs=-1; const rows=new Float64Array(sh*3);
  const sc=(a)=>{const c=Math.cos(a),sn=Math.sin(a); rows.fill(0); for(let i=0;i<pts.length;i+=2){const yy=Math.round(pts[i]*sn+pts[i+1]*c+sh); if(yy>=0&&yy<rows.length) rows[yy]++} let r=0; for(let i=0;i<rows.length;i++) r+=rows[i]*rows[i]; return r};
  for(let d=-5;d<=5.001;d+=.25){const r=sc(d*Math.PI/180); if(r>bs){bs=r;best=d}}
  for(let d=best-.25;d<=best+.251;d+=.05){const r=sc(d*Math.PI/180); if(r>bs){bs=r;best=d}}
  return best;
}
function brighten(cv,cx){
  const W=cv.width,H=cv.height, k=Math.max(2,Math.round(Math.max(W,H)/180)), sw=Math.ceil(W/k), sh=Math.ceil(H/k);
  const s=document.createElement("canvas"); s.width=sw; s.height=sh; const sx=s.getContext("2d",{willReadFrequently:true}); sx.drawImage(cv,0,0,sw,sh); const sd=sx.getImageData(0,0,sw,sh).data;
  const bg=[new Float32Array(sw*sh),new Float32Array(sw*sh),new Float32Array(sw*sh)], R=3;
  for(let c=0;c<3;c++){ const a=new Float32Array(sw*sh); for(let i=0;i<sw*sh;i++) a[i]=sd[i*4+c];
    const m=new Float32Array(sw*sh); for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let mx=0; for(let dy=-R;dy<=R;dy++){const yy=y+dy; if(yy<0||yy>=sh) continue; for(let dx=-R;dx<=R;dx++){const xx=x+dx; if(xx<0||xx>=sw) continue; const v=a[yy*sw+xx]; if(v>mx) mx=v}} m[y*sw+x]=mx}
    const b=bg[c]; for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let t=0,n=0; for(let dy=-2;dy<=2;dy++){const yy=y+dy; if(yy<0||yy>=sh) continue; for(let dx=-2;dx<=2;dx++){const xx=x+dx; if(xx<0||xx>=sw) continue; t+=m[yy*sw+xx]; n++}} b[y*sw+x]=Math.max(60,t/n)} }
  const id=cx.getImageData(0,0,W,H), d=id.data;
  for(let y=0;y<H;y++){ const fy=Math.min(sh-1,y/k), y0=fy|0, y1=Math.min(sh-1,y0+1), ty=fy-y0;
    for(let x=0;x<W;x++){ const fx=Math.min(sw-1,x/k), x0=fx|0, x1=Math.min(sw-1,x0+1), tx=fx-x0, p=(y*W+x)*4;
      for(let c=0;c<3;c++){ const b=bg[c], v=(b[y0*sw+x0]*(1-tx)+b[y0*sw+x1]*tx)*(1-ty)+(b[y1*sw+x0]*(1-tx)+b[y1*sw+x1]*tx)*ty; let o=d[p+c]/v*255; o=(o-25)*(255/(225-25)); d[p+c]=o<0?0:o>255?255:o } } }
  cx.putImageData(id,0,0);
}
function trimBox(cv,cx){
  const W=cv.width,H=cv.height, g=grayOf(cx.getImageData(0,0,W,H).data), th=Math.min(210,Math.max(120,otsu(g)+30)), rc=new Uint32Array(H), cc=new Uint32Array(W);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(g[y*W+x]<th){rc[y]++;cc[x]++}
  const mn=Math.max(2,Math.round(Math.min(W,H)/400)); let t=0,b=H-1,l=0,r=W-1; while(t<H&&rc[t]<mn) t++; while(b>t&&rc[b]<mn) b--; while(l<W&&cc[l]<mn) l++; while(r>l&&cc[r]<mn) r--;
  if(t>=b||l>=r) return null; const m=Math.round(Math.min(W,H)*.03); t=Math.max(0,t-m); b=Math.min(H-1,b+m); l=Math.max(0,l-m); r=Math.min(W-1,r+m);
  if((r-l)*(b-t)<W*H*.2) return null; return {x:l,y:t,w:r-l+1,h:b-t+1};
}
let zmCtxCur=null;
const ZMM={n:()=>mpages.length,get:k=>({f:mpages[k].f,i:mpages[k].i}),idx:(f,i)=>mpages.findIndex(x=>x.f===f&&x.i===i),list:true,src:true,del:k=>{mpages.splice(k,1);keepScroll(drawFiles);return true},verb:["Hapus halaman ini"]};
function zmTag(th,f,i,k){
  if(!th||!f) return; const ctx=zmCtxCur, b=document.createElement("span"); b.className="zmb"; b.setAttribute("role","button"); b.tabIndex=0; b.textContent="🔍"; b.title="Perbesar halaman "+(i+1); b.setAttribute("aria-label","Perbesar halaman "+(i+1)); b.draggable=false;
  const go=e=>{e.stopPropagation();e.preventDefault();zmOpen(f,i,ctx,k)};
  b.onclick=go; b.onkeydown=e=>{if(e.key==="Enter"||e.key===" ") go(e)}; b.ondblclick=e=>e.stopPropagation(); b.onpointerdown=e=>e.stopPropagation(); th.append(b);
}
let zmS=null, zmEl=null, zmTok=0, zmTm=0, zmBack=null;
function zmCur(){ const s=zmS; return s.ctx?s.ctx.get(s.k):{f:s.f,i:s.i} }
function zmN(){ const s=zmS; return s.ctx?s.ctx.n():s.f.pages }
function zmPos(){ const s=zmS; return s.ctx?s.k:s.i }
function zmBuild(){
  if(zmEl) return; const o=document.createElement("div"); o.id="zmO"; o.hidden=true; o.setAttribute("role","dialog"); o.setAttribute("aria-modal","true"); o.setAttribute("aria-label","Pratinjau halaman diperbesar");
  o.innerHTML='<div class="zmbar"><button class="btn sm" id="zmP" type="button" aria-label="Halaman sebelumnya">◀</button><span id="zmN"></span><button class="btn sm" id="zmNx" type="button" aria-label="Halaman berikutnya">▶</button><button class="btn sm" id="zmD" type="button" hidden></button><span class="zmsp"></span><button class="btn sm" id="zmM" type="button" aria-label="Perkecil">−</button><span id="zmL">100%</span><button class="btn sm" id="zmPl" type="button" aria-label="Perbesar">+</button><button class="btn sm" id="zmF" type="button">Pas lebar</button><button class="btn sm" id="zmC" type="button" aria-label="Tutup">✕</button></div><div id="zmV"><canvas id="zmCv"></canvas></div>';
  document.body.append(o); zmEl=o;
  const v=o.querySelector("#zmV");
  o.querySelector("#zmC").onclick=zmClose; o.querySelector("#zmP").onclick=()=>zmGo(-1); o.querySelector("#zmNx").onclick=()=>zmGo(1); o.querySelector("#zmD").onclick=zmDel;
  o.querySelector("#zmPl").onclick=()=>zmZoom(1.25); o.querySelector("#zmM").onclick=()=>zmZoom(1/1.25); o.querySelector("#zmF").onclick=()=>zmZoom(0,1);
  o.addEventListener("keydown",e=>{
    if(e.key==="Escape"){zmClose();e.stopPropagation()} else if(e.key==="ArrowRight"){zmGo(1);e.preventDefault()} else if(e.key==="ArrowLeft"){zmGo(-1);e.preventDefault()}
    else if(e.key==="+"||e.key==="="){zmZoom(1.25);e.preventDefault()} else if(e.key==="-"){zmZoom(1/1.25);e.preventDefault()} else if(e.key==="0"){zmZoom(0,1);e.preventDefault()}
  });
  v.addEventListener("wheel",e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zmZoom(e.deltaY<0?1.12:1/1.12)}},{passive:false});
  let pan=null; const ptr=new Map(); let pd=0;
  v.addEventListener("pointerdown",e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]); if(ptr.size===2){const a=[...ptr.values()]; pd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);pan=null} else if(e.pointerType==="mouse"&&e.button===0){pan={x:e.clientX,y:e.clientY,l:v.scrollLeft,t:v.scrollTop};v.classList.add("dr");v.setPointerCapture(e.pointerId)}});
  v.addEventListener("pointermove",e=>{ if(!ptr.has(e.pointerId)) return; ptr.set(e.pointerId,[e.clientX,e.clientY]);
    if(ptr.size===2){const a=[...ptr.values()], d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]); if(pd&&Math.abs(d-pd)>8){zmZoom(d/pd); pd=d}}
    else if(pan){v.scrollLeft=pan.l-(e.clientX-pan.x); v.scrollTop=pan.t-(e.clientY-pan.y)} });
  const up=e=>{ptr.delete(e.pointerId); if(ptr.size<2) pd=0; pan=null; v.classList.remove("dr")};
  v.addEventListener("pointerup",up); v.addEventListener("pointercancel",up);
}
function zmOpen(f,i,ctx,k){
  zmBuild(); zmBack=document.activeElement; let kk=k;
  if(ctx&&kk==null) kk=ctx.idx?ctx.idx(f,i):i; if(ctx&&kk<0) return;
  zmS={f,i,z:1,ctx:ctx||null,k:kk}; zmEl.hidden=false; document.body.style.overflow="hidden"; zmEl.querySelector("#zmC").focus(); zmDraw(true);
}
function zmClose(){ if(!zmEl) return; zmEl.hidden=true; zmTok++; document.body.style.overflow=""; const c=zmEl.querySelector("#zmCv"); c.width=c.height=1; zmS=null; try{zmBack&&zmBack.focus()}catch(e){} }
function zmGo(d){ const s=zmS; if(!s) return; const n=Math.min(zmN()-1,Math.max(0,zmPos()+d)); if(n===zmPos()) return; if(s.ctx) s.k=n; else s.i=n; zmDraw(true) }
function zmDel(){
  const s=zmS; if(!s||!s.ctx) return; const c=s.ctx, r=c.del(s.k);
  if(c.list){ if(r===false){zmDraw(true);return} const n=c.n(); if(n<=0){zmClose();return} if(s.k>=n) s.k=n-1; zmDraw(true) }
  else zmDraw(false);
}
function zmZoom(m,fit){
  if(!zmS) return; const v=zmEl.querySelector("#zmV"), cx=(v.scrollLeft+v.clientWidth/2)/Math.max(1,v.scrollWidth), cy=(v.scrollTop+v.clientHeight/2)/Math.max(1,v.scrollHeight);
  zmS.z=fit?1:Math.min(6,Math.max(.4,zmS.z*m)); zmDraw(false);
  const c=zmEl.querySelector("#zmCv"); c.style.width=zmBase()*zmS.z+"px"; c.style.height=(parseFloat(c.dataset.ar||1.4)*zmBase()*zmS.z)+"px";
  v.scrollLeft=cx*v.scrollWidth-v.clientWidth/2; v.scrollTop=cy*v.scrollHeight-v.clientHeight/2;
}
const zmBase=()=>Math.max(260,Math.min(innerWidth-40,1000));
function zmDraw(now){
  const s=zmS; if(!s) return; const tok=++zmTok, cur=zmCur(), n=zmN(), pos=zmPos(), c0=s.ctx;
  const mk=c0&&c0.mark?c0.mark(pos):false;
  zmEl.querySelector("#zmN").textContent="Halaman "+(pos+1)+" dari "+n+(c0&&c0.orig&&cur.i>=0&&cur.i!==pos?" (asli "+(cur.i+1)+")":"")+(c0&&c0.src?" · "+cur.f.name+" hlm "+(cur.i+1):"")+(c0&&cur.i<0?" (kosong)":"")+(mk?" · ditandai hapus":"");
  zmEl.querySelector("#zmL").textContent=Math.round(s.z*100)+"%";
  zmEl.querySelector("#zmP").disabled=pos===0; zmEl.querySelector("#zmNx").disabled=pos>=n-1;
  const db=zmEl.querySelector("#zmD"); db.hidden=!(c0&&c0.del); if(c0&&c0.del){ db.textContent=(mk?"↺ ":"🗑 ")+c0.verb[mk&&c0.verb[1]?1:0]; db.disabled=!!(c0.list&&n<=1) }
  clearTimeout(zmTm);
  const go=async()=>{
    try{
      const cv=zmCur(), cssW=zmBase()*s.z, dpr=Math.min(2,window.devicePixelRatio||1), pw=Math.min(4200,Math.round(cssW*dpr)), c=zmEl.querySelector("#zmCv");
      if(cv.i<0){ if(tok!==zmTok||!zmS) return; c.width=pw; c.height=Math.round(pw*1.414); const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); c.dataset.ar=1.414; c.style.width=cssW+"px"; c.style.height=(cssW*1.414)+"px"; return }
      if(!cv.f.pdfP) cv.f.pdfP=pdfjsLib.getDocument({data:cv.f.bytes.slice()}).promise;
      const pdf=await cv.f.pdfP, pg=await pdf.getPage(cv.i+1), v1=pg.getViewport({scale:1}), vp=pg.getViewport({scale:pw/v1.width});
      const tmp=document.createElement("canvas"); tmp.width=Math.ceil(vp.width); tmp.height=Math.ceil(vp.height); const x=tmp.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,tmp.width,tmp.height);
      await pg.render({canvasContext:x,viewport:vp}).promise; pg.cleanup();
      if(tok!==zmTok||!zmS) return;
      c.width=tmp.width; c.height=tmp.height; c.getContext("2d").drawImage(tmp,0,0); c.dataset.ar=tmp.height/tmp.width; c.style.width=cssW+"px"; c.style.height=(cssW*tmp.height/tmp.width)+"px";
    }catch(e){}
  };
  if(now) go(); else zmTm=setTimeout(go,160);
}
let txFile=null, txItems=[], txSel=-1, txPg=0, txDim=[];
const TXCSS={helv:"Helvetica,Arial,sans-serif",helvb:"Helvetica,Arial,sans-serif",times:"'Times New Roman',Times,serif",timesb:"'Times New Roman',Times,serif",cour:"'Courier New',monospace"};
function txInit(){
  const sync=()=>{const it=txItems[txSel]; if(!it) return; it.text=$("#txT").value; it.size=Math.min(200,Math.max(4,Number($("#txS").value)||18)); it.color=$("#txC").value; it.font=$("#txF").value; txPaint()};
  ["#txT","#txS","#txC","#txF"].forEach(i=>{$(i).oninput=sync;$(i).onchange=sync});
  $("#txAdd").onclick=()=>{
    if(!txFile) {setSt("Pilih berkas lebih dulu.","err");return}
    const n=txItems.filter(x=>x.pg===txPg).length;
    txItems.push({pg:txPg,x:.1+.03*(n%8),y:.1+.05*(n%8),text:$("#txT").value||"Teks",size:Math.min(200,Math.max(4,Number($("#txS").value)||18)),color:$("#txC").value,font:$("#txF").value});
    txSel=txItems.length-1; if(!$("#txT").value) $("#txT").value="Teks"; txPaint();
  };
  $("#txDel").onclick=()=>{if(txSel<0) return; txItems.splice(txSel,1); txSel=-1; txPaint()};
}
function txPaint(){
  const w=document.querySelector("#txv .sgw"); if(!w) return; w.querySelectorAll(".txo").forEach(e=>e.remove());
  const d=txDim[txPg]; if(!d) return; const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  txItems.forEach((it,i)=>{
    if(it.pg!==txPg) return;
    const e=document.createElement("div"); e.className="txo"+(i===txSel?" on":""); e.textContent=it.text||" "; e.dataset.i=i;
    e.style.cssText+="left:"+it.x*100+"%;top:"+it.y*100+"%;font-size:"+(it.size/d.w*w.clientWidth)+"px;color:"+it.color+";font-family:"+TXCSS[it.font]+";font-weight:"+(/b$/.test(it.font)?700:400);
    let m=null;
    e.onpointerdown=ev=>{
      txSel=i; w.querySelectorAll(".txo").forEach(x=>x.classList.toggle("on",x===e));
      $("#txT").value=it.text; $("#txS").value=it.size; $("#txC").value=it.color; $("#txF").value=it.font;
      m={sx:ev.clientX,sy:ev.clientY,ox:it.x,oy:it.y}; e.setPointerCapture(ev.pointerId); ev.preventDefault();
    };
    e.onpointermove=ev=>{if(!m) return; const r=w.getBoundingClientRect(); it.x=cl(m.ox+(ev.clientX-m.sx)/r.width,0,.98); it.y=cl(m.oy+(ev.clientY-m.sy)/r.height,0,.98); e.style.left=it.x*100+"%"; e.style.top=it.y*100+"%"};
    e.onpointerup=e.onpointercancel=()=>{m=null};
    w.append(e);
  });
  const c=txItems.length; const n=$("#txn"); if(n) n.textContent=c?(" · "+c+" teks"):"";
}
window.addEventListener("resize",()=>{try{if(tool==="addt")txPaint()}catch(e){}});
async function drawAddt(f){
  const box=$("#selBox");
  if(txFile!==f){txFile=f;txPg=0;txItems=[];txSel=-1;txDim=[]; try{const d=await PDFLib.PDFDocument.load(f.bytes,{updateMetadata:false}); txDim=d.getPages().map(p=>{const s=p.getSize();return {w:s.width,h:s.height,rot:p.getRotation().angle}})}catch(e){}}
  box.hidden=false;
  box.innerHTML='<div class="sh"><div><b>Pratinjau halaman</b><span id="txn" class="meta"></span></div></div><div class="sgbar"><button class="btn sm" id="tx0" aria-label="Halaman sebelumnya">◀</button><span id="sgn"></span><button class="btn sm" id="tx1" aria-label="Halaman berikutnya">▶</button></div><div class="sgv" id="txv"></div>';
  const show=()=>{
    const my=txPg, v=$("#txv"); $("#sgn").textContent="Halaman "+(my+1)+" dari "+f.pages; v.textContent="…";
    tq=tq.then(async()=>{
      const u=await renderThumb(f,my,640); if(txPg!==my||!v.isConnected) return;
      v.textContent=""; const w=document.createElement("div"); w.className="sgw txw"; const im=document.createElement("img"); im.className="pgimg"; im.alt="Halaman "+(my+1);
      im.onload=()=>txPaint(); im.src=u; w.append(im); v.append(w);
    }).catch(()=>{});
  };
  $("#tx0").onclick=()=>{txPg=Math.max(0,txPg-1);txSel=-1;show()}; $("#tx1").onclick=()=>{txPg=Math.min(f.pages-1,txPg+1);txSel=-1;show()};
  show();
}
let sgInk=false, sgOv=null, sgPos=null, sgPg=0, sgFile=null;
function sgInit(){
  const c=$("#sgC"), x=c.getContext("2d"); sgInk=false; let dn=false;
  const pt=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  x.lineWidth=2.6; x.lineCap="round"; x.lineJoin="round";
  c.onpointerdown=e=>{dn=true;c.setPointerCapture(e.pointerId);x.strokeStyle=$("#sgCol").value;const [a,b]=pt(e);x.beginPath();x.moveTo(a,b);x.lineTo(a+.01,b+.01);x.stroke();sgInk=true};
  c.onpointermove=e=>{if(!dn)return;const [a,b]=pt(e);x.lineTo(a,b);x.stroke()};
  c.onpointerup=c.onpointercancel=()=>{dn=false;sgSetOv()};
  $("#sgClr").onclick=()=>{x.clearRect(0,0,c.width,c.height);sgInk=false;sgSetOv()};
  $("#sgImg").onchange=sgSetOv; $("#sgW").oninput=()=>{if(sgPos){sgPos.w=Math.min(.8,Math.max(.05,(Number($("#sgW").value)||25)/100));sgPlace()}};
  sgOv=null;
}
async function sgGet(){
  const fl=$("#sgImg").files[0];
  if(fl){
    if(!/^image\/(png|jpeg)$/i.test(fl.type)) throw new Error("Gambar tanda tangan harus PNG atau JPG.");
    return {bytes:new Uint8Array(await fl.arrayBuffer()),png:/png$/i.test(fl.type)};
  }
  if(!sgInk) throw new Error("Gambar tanda tangan di kotak, atau unggah gambarnya.");
  const c=$("#sgC"), d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;
  let x0=c.width,y0=c.height,x1=0,y1=0;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  const pad=4; x0=Math.max(0,x0-pad);y0=Math.max(0,y0-pad);x1=Math.min(c.width-1,x1+pad);y1=Math.min(c.height-1,y1+pad);
  const o=document.createElement("canvas"); o.width=x1-x0+1; o.height=y1-y0+1; o.getContext("2d").drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);
  const b=await new Promise(r=>o.toBlob(r,"image/png"));
  return {bytes:new Uint8Array(await b.arrayBuffer()),png:true};
}
async function mtRead(){
  try{
    if(!files.length) throw new Error("Tambahkan berkas PDF terlebih dahulu.");
    const f=files[sel]||files[0], d=await PDFLib.PDFDocument.load(f.bytes,{updateMetadata:false});
    $("#mtT").value=d.getTitle()||""; $("#mtA").value=d.getAuthor()||""; $("#mtS").value=d.getSubject()||""; $("#mtK").value=d.getKeywords()||"";
    setSt("Metadata dibaca dari "+f.name+".");
  }catch(e){setSt(e&&e.message||String(e),"err")}
}
let ckDiag=null;
const ckTxt=()=>{
  if(!ckDiag) return ""; const d=ckDiag, M=b=>fmt(b), t=[];
  t.push("Isi berkas "+M(d.total)+": gambar JPEG "+M(d.jpg.b)+" ("+d.jpg.n+")");
  if(d.fl.n) t.push("gambar PNG/Flate "+M(d.fl.b)+" ("+d.fl.n+")");
  if(d.other.n) t.push("gambar format lain yang tidak bisa diperkecil "+M(d.other.b)+" ("+d.other.n+")");
  if(d.small.n) t.push("gambar kecil yang dilewati "+M(d.small.b)+" ("+d.small.n+")");
  t.push("selain gambar (teks, font, struktur) "+M(Math.max(0,d.total-d.img)));
  return " "+t.join(", ")+".";
};
async function ckInflate(u8){ return new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()) }
function ckUnpredict(buf,colors,cols){
  const rl=cols*colors, rows=Math.floor(buf.length/(rl+1)), out=new Uint8Array(rows*rl), bpp=colors;
  for(let r=0;r<rows;r++){
    const ft=buf[r*(rl+1)], s=r*(rl+1)+1, o=r*rl, po=o-rl;
    for(let x=0;x<rl;x++){
      const v=buf[s+x], a=x>=bpp?out[o+x-bpp]:0, b=r>0?out[po+x]:0, c=(r>0&&x>=bpp)?out[po+x-bpp]:0; let p;
      if(ft===0) p=v; else if(ft===1) p=v+a; else if(ft===2) p=v+b; else if(ft===3) p=v+((a+b)>>1);
      else { const pa=Math.abs(b-c), pb=Math.abs(a-c), pc=Math.abs(a+b-2*c); p=v+((pa<=pb&&pa<=pc)?a:(pb<=pc?b:c)) }
      out[o+x]=p&255;
    }
  }
  return out;
}
async function compressKeep(f,q,sc,label){
  const P=PDFLib, doc=await P.PDFDocument.load(f.bytes,{updateMetadata:false}), ctx=doc.context, items=[], nm=o=>o&&o.toString(), N=x=>P.PDFName.of(x);
  const all=ctx.enumerateIndirectObjects(), skip=new Set();
  const dg={total:f.bytes.length,img:0,jpg:{n:0,b:0},fl:{n:0,b:0},other:{n:0,b:0},small:{n:0,b:0}};
  for(const [,obj] of all){ if(obj instanceof P.PDFRawStream&&nm(obj.dict.get(N("Subtype")))==="/Image"){ for(const key of ["SMask","Mask"]){const v=obj.dict.get(N(key)); if(v instanceof P.PDFRef) skip.add(v.toString())} } }
  const csInfo=d=>{
    let cs=d.get(N("ColorSpace")); if(cs instanceof P.PDFRef) cs=ctx.lookup(cs); let n=0;
    if(nm(cs)==="/DeviceRGB") n=3; else if(nm(cs)==="/DeviceGray") n=1; else if(nm(cs)==="/DeviceCMYK") n=4;
    else if(cs instanceof P.PDFArray&&nm(cs.get(0))==="/ICCBased"){const ic=ctx.lookup(cs.get(1)), nn=ic&&ic.dict&&ic.dict.get(N("N")); n=nn&&nn.asNumber?nn.asNumber():0}
    return n;
  };
  for(const [ref,obj] of all){
    if(!(obj instanceof P.PDFRawStream)) continue;
    const d=obj.dict; if(nm(d.get(N("Subtype")))!=="/Image") continue; const len=obj.contents.length; dg.img+=len;
    if(skip.has(ref.toString())) continue;
    let fl=d.get(N("Filter")); if(fl instanceof P.PDFArray&&fl.size()===1) fl=fl.get(0); const fn=nm(fl);
    const bad=nm(d.get(N("ImageMask")))==="true"||d.get(N("Mask")) instanceof P.PDFArray;
    const cn=csInfo(d), bpc=d.get(N("BitsPerComponent")), bpcn=bpc&&bpc.asNumber?bpc.asNumber():8;
    if(fn==="/DCTDecode"){ dg.jpg.n++; dg.jpg.b+=len; if(bad||!(cn===1||cn===3||cn===4)){dg.jpg.n--;dg.jpg.b-=len;dg.other.n++;dg.other.b+=len;continue} if(len<12000){dg.jpg.n--;dg.jpg.b-=len;dg.small.n++;dg.small.b+=len;continue} items.push({ref,obj,kind:"j",cn}); continue }
    if(fn==="/FlateDecode"){
      let dp=d.get(N("DecodeParms")); if(dp instanceof P.PDFArray) dp=dp.lookup(0); if(dp instanceof P.PDFRef) dp=ctx.lookup(dp);
      const gv=(k,df)=>{const v=dp instanceof P.PDFDict?dp.get(N(k)):null; return v&&v.asNumber?v.asNumber():df}, pred=gv("Predictor",1);
      if(bad||bpcn!==8||!(cn===1||cn===3)||!(pred===1||pred>=10)||!d.get(N("Width"))||!d.get(N("Height"))){dg.other.n++;dg.other.b+=len;continue}
      if(len<12000){dg.small.n++;dg.small.b+=len;continue}
      dg.fl.n++; dg.fl.b+=len; items.push({ref,obj,kind:"f",cn,pred,cols:gv("Columns",1)}); continue;
    }
    dg.other.n++; dg.other.b+=len;
  }
  let done=0, i=0;
  for(const it of items){
    i++; setSt((label?label+": ":"")+"Memperkecil gambar "+i+" dari "+items.length+"…");
    try{
      let src, ow, oh;
      if(it.kind==="j"){ src=await createImageBitmap(new Blob([it.obj.contents],{type:"image/jpeg"})); ow=src.width; oh=src.height }
      else{
        const W=it.obj.dict.get(N("Width")).asNumber(), H=it.obj.dict.get(N("Height")).asNumber(); let raw=await ckInflate(it.obj.contents);
        if(it.pred>=10) raw=ckUnpredict(raw,it.cn,it.cols||W);
        if(raw.length<W*H*it.cn) continue;
        const rc=document.createElement("canvas"); rc.width=W; rc.height=H; const rx=rc.getContext("2d"), id=rx.createImageData(W,H), o=id.data;
        if(it.cn===3) for(let p=0,j=0,k=0;p<W*H;p++,j+=4,k+=3){o[j]=raw[k];o[j+1]=raw[k+1];o[j+2]=raw[k+2];o[j+3]=255}
        else for(let p=0,j=0;p<W*H;p++,j+=4){const v=raw[p];o[j]=o[j+1]=o[j+2]=v;o[j+3]=255}
        rx.putImageData(id,0,0); src=rc; ow=W; oh=H;
      }
      const w=Math.max(1,Math.round(ow*sc)), h=Math.max(1,Math.round(oh*sc)), c=document.createElement("canvas"); c.width=w; c.height=h;
      const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,w,h); x.imageSmoothingQuality="high"; x.drawImage(src,0,0,w,h); if(src.close) src.close(); else src.width=src.height=0;
      const bl=await new Promise(r=>c.toBlob(r,"image/jpeg",q)); c.width=c.height=0; if(!bl) continue;
      const nb=new Uint8Array(await bl.arrayBuffer()); if(nb.length>=it.obj.contents.length*.95) continue;
      const d=it.obj.dict; d.set(N("Width"),P.PDFNumber.of(w)); d.set(N("Height"),P.PDFNumber.of(h)); d.set(N("BitsPerComponent"),P.PDFNumber.of(8));
      d.set(N("ColorSpace"),N("DeviceRGB")); d.set(N("Filter"),N("DCTDecode")); d.delete(N("Decode")); d.delete(N("DecodeParms"));
      ctx.assign(it.ref,P.PDFRawStream.of(d,nb)); done++;
    }catch(e){}
  }
  ckDiag=dg; setSt("Menyusun ulang berkas…");
  return {bytes:await doc.save(),n:done,total:items.length};
}
async function run(k){
  const go=$("#go"); $("#res").hidden=true;
  try{
    if(!files.length) throw new Error((k==="i2p"||k==="scan")?"Tambahkan gambar terlebih dahulu.":"Tambahkan berkas PDF terlebih dahulu.");
    go.disabled=true; const f=files[sel]||files[0];
    if(k==="merge"){
      const list=mergePreview?mpages:files.flatMap(f=>Array.from({length:f.pages},(_,i)=>({f,i})));
      if(!list.length) throw new Error("Tidak ada halaman untuk digabung.");
      setSt("Menggabungkan…"); const out=await PDFLib.PDFDocument.create(), docs=new Map();
      for(const p of list){
        let d=docs.get(p.f); if(!d){d=await PDFLib.PDFDocument.load(p.f.bytes);docs.set(p.f,d)}
        const [pg]=await salinHalaman(out,d,[p.i]); out.addPage(pg);
      }
      showRes([{name:files[0].name.replace(/\.\w+$/,"")+"-gabungan.pdf",bytes:await out.save()}]); setSt("Selesai: "+out.getPageCount()+" halaman.");
    }
    if(k==="split"&&$("#sfmt").value==="jpg"){
      const [q,sc]=$("#jq").value.split("|").map(Number), items=await pagesToImages(f,pickIdx(f),"jpg",q,sc);
      showRes(items); setSt("Selesai: "+items.length+" gambar JPG.");
    }
    if(k==="img"){
      const t=$("#ifmt").value, items=await pagesToImages(f,pickIdx(f),t,.92,Number($("#iq").value));
      showRes(items); setSt("Selesai: "+items.length+" gambar "+t.toUpperCase()+".");
    }
    if(k==="p2w"){
      const bytes=await pdfToDocx(f); showRes([{name:base(f.name)+"-word.docx",bytes}]);
      setSt("Selesai: "+p2wStat.tbl+" tabel dan "+p2wStat.img+" gambar ikut terbawa, selain teks dan paragraf.");
    }
    if(k==="w2p"){
      const items=[]; for(const x of files){setSt("Mengubah "+x.name+"…");items.push({name:x.name.replace(/\.docx$/i,"")+".pdf",bytes:await docxToPdf(x)})}
      showRes(items); setSt("Selesai: "+items.length+" PDF.");
    }
    if(k==="split"&&$("#sfmt").value!=="jpg"){
      const mode=$("#smode").value, b=base(f.name), items=[];
      const src=await PDFLib.PDFDocument.load(f.bytes); setSt("Memproses…");
      if(mode==="each"){const txt=$("#ranges").value.trim();const idx=txt?[...new Set(parseRanges(txt,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i);for(const i of idx) items.push({name:b+"-hlm"+(i+1)+".pdf",bytes:await extract(src,[i])})}
      else{
        const rs=parseRanges($("#ranges").value,f.pages);
        if(mode==="one") items.push({name:b+"-pilihan.pdf",bytes:await extract(src,rs.flatMap(r=>r.idx))});
        else for(const r of rs) items.push({name:b+"-hlm"+r.label+".pdf",bytes:await extract(src,r.idx)});
      }
      showRes(items); setSt("Selesai: "+items.length+" file.");
    }
    if(k==="i2p"){
      const o=pgOpts("i2p"), doc=await PDFLib.PDFDocument.create();
      for(let i=0;i<files.length;i++){
        setSt("Membuat PDF… "+(i+1)+" dari "+files.length);
        const r=await makePage(files[i],o), im=r.png?await doc.embedPng(r.bytes):await doc.embedJpg(r.bytes);
        doc.addPage([r.pw,r.ph]).drawImage(im,{x:r.x,y:r.y,width:r.w,height:r.h});
      }
      showRes([{name:files[0].name.replace(/\.\w+$/,"")+"-gambar.pdf",bytes:await doc.save()}]); setSt("Selesai: "+files.length+" halaman.");
    }
    if(k==="num"){
      const txt=$("#pnPages").value.trim(), start=Math.max(0,Math.floor(Number($("#pnStart").value)||1)), size=Math.min(48,Math.max(6,Number($("#pnSize").value)||11));
      const idx=txt?[...new Set(parseRanges(txt,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i);
      const fmt=$("#pnFmt").value, pos=$("#pnPos").value, h=$("#pnCol").value, col=PDFLib.rgb(parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255);
      setSt("Menambahkan nomor…");
      const doc=await PDFLib.PDFDocument.load(f.bytes), font=await doc.embedFont(PDFLib.StandardFonts.Helvetica), pgs=doc.getPages(), last=start+idx.length-1;
      idx.forEach((i,j)=>{
        const n=start+j, t=fmt==="n"?""+n:fmt==="h"?"Halaman "+n:fmt==="nt"?n+" / "+last:"Halaman "+n+" dari "+last;
        const {width:W,height:H}=pgs[i].getSize(), w=font.widthOfTextAtSize(t,size), m=28;
        const x=pos[1]==="l"?m:pos[1]==="r"?W-m-w:(W-w)/2, y=pos[0]==="b"?m:H-m-size*.75;
        pgs[i].drawText(t,{x,y,size,font,color:col});
      });
      showRes([{name:base(f.name)+"-nomor.pdf",bytes:await doc.save()}]); setSt("Selesai: nomor di "+idx.length+" halaman.");
    }
    if(k==="sign"){
      const sg=await sgGet(); setSt("Menempel tanda tangan…");
      const doc=await PDFLib.PDFDocument.load(f.bytes), im=sg.png?await doc.embedPng(sg.bytes):await doc.embedJpg(sg.bytes), pg=doc.getPages()[sgPg];
      if(pg.getRotation().angle) throw new Error("Halaman ini punya rotasi bawaan, sehingga posisi tanda tangan belum bisa dipastikan. Pilih halaman lain.");
      const {width:W,height:H}=pg.getSize(), P=sgPos||{x:.69,w:.25,y:null}, w=P.w*W, h=w*im.height/im.width, x=P.x*W, y=P.y==null?36:H-P.y*H-h;
      pg.drawImage(im,{x,y,width:w,height:h});
      showRes([{name:base(f.name)+"-ttd.pdf",bytes:await doc.save()}]); setSt("Selesai: tanda tangan di halaman "+(sgPg+1)+".");
    }
    if(k==="addt"){
      if(txFile!==f) throw new Error("Pilih berkas lebih dulu.");
      const its=txItems.filter(x=>x.text&&x.text.trim()); if(!its.length) throw new Error("Belum ada teks. Klik \"Tambah teks di halaman ini\" dulu.");
      setSt("Menulis teks…"); const P=PDFLib, doc=await P.PDFDocument.load(f.bytes), pgs=doc.getPages(), SF=P.StandardFonts, fm={helv:SF.Helvetica,helvb:SF.HelveticaBold,times:SF.TimesRoman,timesb:SF.TimesRomanBold,cour:SF.Courier}, fonts={};
      for(const it of its){
        const pg=pgs[it.pg]; if(pg.getRotation().angle) throw new Error("Halaman "+(it.pg+1)+" punya rotasi bawaan, sehingga posisi teks belum bisa dipastikan.");
        const fo=fonts[it.font]||(fonts[it.font]=await doc.embedFont(fm[it.font])), {width:W,height:H}=pg.getSize(), hx=it.color.replace("#",""), col=P.rgb(parseInt(hx.slice(0,2),16)/255,parseInt(hx.slice(2,4),16)/255,parseInt(hx.slice(4,6),16)/255);
        try{ it.text.split("\n").forEach((ln,i)=>{ if(ln) pg.drawText(ln,{x:it.x*W,y:H-it.y*H-.83*it.size-i*it.size,size:it.size,font:fo,color:col}) }) }
        catch(e){ throw new Error("Ada huruf yang tidak didukung font standar PDF (hanya huruf Latin) di halaman "+(it.pg+1)+".") }
      }
      showRes([{name:base(f.name)+"-teks.pdf",bytes:await doc.save()}]); setSt("Selesai: "+its.length+" teks ditambahkan.");
    }
    if(k==="bw"){
      const mode=$("#bwM").value, dpi=Number($("#bwD").value), off=Number($("#bwT").value), png=$("#bwO").value==="png", P=PDFLib, doc=png?null:await P.PDFDocument.create(), items=[];
      for(let i=0;i<f.pages;i++){
        setSt("Mengubah halaman "+(i+1)+" dari "+f.pages+"…");
        const {cv,cx,w,h}=await pgCanvas(f,i,dpi), id=cx.getImageData(0,0,cv.width,cv.height), d=id.data, g=grayOf(d), th=Math.max(1,Math.min(254,otsu(g)+off));
        for(let p=0,j=0;p<g.length;p++,j+=4){const v=mode==="bw"?(g[p]<th?0:255):g[p]; d[j]=d[j+1]=d[j+2]=v; d[j+3]=255}
        cx.putImageData(id,0,0);
        const useJpg=mode==="gray"&&!png, blob=await cvBlob(cv,useJpg?"image/jpeg":"image/png",.82), bytes=new Uint8Array(await blob.arrayBuffer());
        if(png) items.push({name:base(f.name)+"-hal"+String(i+1).padStart(3,"0")+".png",bytes});
        else{const im=useJpg?await doc.embedJpg(bytes):await doc.embedPng(bytes), pg=doc.addPage([w,h]); pg.drawImage(im,{x:0,y:0,width:w,height:h})}
        cv.width=cv.height=1;
      }
      if(png){showRes(items); setSt("Selesai: "+items.length+" gambar.")}
      else{const out=await doc.save(); showRes([{name:base(f.name)+"-hitamputih.pdf",bytes:out}]); setSt("Selesai: "+fmt(f.bytes.length)+" → "+fmt(out.length)+(out.length>f.bytes.length?" (hasil lebih besar karena PDF asli sudah kecil; coba ketajaman Hemat)":"")+".")}
    }
    if(k==="tidy"){
      const dD=$("#tdD").checked, dB=$("#tdB").checked, dT=$("#tdT").checked, gray=$("#tdM").value==="gray", dpi=Number($("#tdQ").value), P=PDFLib, doc=await P.PDFDocument.create(); const rep=[];
      for(let i=0;i<f.pages;i++){
        setSt("Merapikan halaman "+(i+1)+" dari "+f.pages+"…");
        let {cv,cx,w,h}=await pgCanvas(f,i,dpi), note=[];
        if(dD){ const a=skewOf(cv); if(Math.abs(a)>=.2){ const c2=document.createElement("canvas"); c2.width=cv.width; c2.height=cv.height; const x2=c2.getContext("2d",{willReadFrequently:true}); x2.fillStyle="#fff"; x2.fillRect(0,0,c2.width,c2.height); x2.translate(c2.width/2,c2.height/2); x2.rotate(a*Math.PI/180); x2.drawImage(cv,-cv.width/2,-cv.height/2); cv=c2; cx=x2; cx.setTransform(1,0,0,1,0,0); note.push("miring "+a.toFixed(1)+"°")} }
        if(dB) brighten(cv,cx);
        if(gray){ const id=cx.getImageData(0,0,cv.width,cv.height), d=id.data, g=grayOf(d); for(let p=0,j=0;p<g.length;p++,j+=4) d[j]=d[j+1]=d[j+2]=g[p]; cx.putImageData(id,0,0) }
        let sx=0,sy=0,sw=cv.width,sh=cv.height; if(dT){ const bx=trimBox(cv,cx); if(bx){sx=bx.x;sy=bx.y;sw=bx.w;sh=bx.h; note.push("dipotong")} }
        const o=document.createElement("canvas"); o.width=sw; o.height=sh; o.getContext("2d").drawImage(cv,sx,sy,sw,sh,0,0,sw,sh);
        const bytes=new Uint8Array(await (await cvBlob(o,"image/jpeg",.85)).arrayBuffer()), im=await doc.embedJpg(bytes), pw=w*sw/cv.width, ph=h*sh/cv.height, pg=doc.addPage([pw,ph]); pg.drawImage(im,{x:0,y:0,width:pw,height:ph});
        rep.push(note.length?note.join(", "):"tanpa perubahan besar"); cv.width=cv.height=1; o.width=o.height=1;
      }
      const out=await doc.save(); showRes([{name:base(f.name)+"-rapi.pdf",bytes:out}]); setSt("Selesai: "+f.pages+" halaman dirapikan. Hal. 1: "+rep[0]+".");
    }
    if(k==="cmp"){
      if(files.length<2) throw new Error("Tambahkan dua berkas PDF untuk dibandingkan.");
      const A=files[0], B=files[1], n=Math.min(A.pages,B.pages), only=$("#cmOnly").checked, P=PDFLib, out=$("#cmOut"); out.textContent="";
      const doc=await P.PDFDocument.create(), diffs=[]; let added=0;
      for(let i=0;i<n;i++){
        setSt("Membandingkan halaman "+(i+1)+" dari "+n+"…");
        const a=await pgCanvas(A,i,100,1700), b=await pgCanvas(B,i,100,1700), W=a.cv.width, H=a.cv.height;
        const bc=document.createElement("canvas"); bc.width=W; bc.height=H; const bx=bc.getContext("2d",{willReadFrequently:true}); bx.fillStyle="#fff"; bx.fillRect(0,0,W,H); bx.drawImage(b.cv,0,0,W,H);
        const ga=grayOf(a.cx.getImageData(0,0,W,H).data), gb=grayOf(bx.getImageData(0,0,W,H).data), N=W*H, da=new Uint8Array(N), db=new Uint8Array(N);
        for(let p=0;p<N;p++){da[p]=ga[p]<170?1:0; db[p]=gb[p]<170?1:0}
        const near=(m,x,y)=>{for(let dy=-1;dy<=1;dy++){const yy=y+dy; if(yy<0||yy>=H) continue; for(let dx=-1;dx<=1;dx++){const xx=x+dx; if(xx>=0&&xx<W&&m[yy*W+xx]) return 1}} return 0};
        const o=document.createElement("canvas"); o.width=W; o.height=H; const ox=o.getContext("2d"), oi=ox.createImageData(W,H), od=oi.data; let ch=0, ink=0;
        for(let y=0;y<H;y++)for(let x=0;x<W;x++){
          const p=y*W+x, q=p*4; let r=255,g=255,bl=255;
          if(da[p]||db[p]) ink++;
          if(da[p]&&db[p]){r=g=bl=190}
          else if(da[p]&&!near(db,x,y)){r=225;g=30;bl=30;ch++}
          else if(db[p]&&!near(da,x,y)){r=20;g=170;bl=60;ch++}
          else if(da[p]||db[p]){r=g=bl=215}
          od[q]=r;od[q+1]=g;od[q+2]=bl;od[q+3]=255;
        }
        const pct=ch/N*100, diff=ch>=Math.max(25,N*.00005); if(diff) diffs.push({pg:i+1,pct});
        if(diff||!only){ ox.putImageData(oi,0,0); const bytes=new Uint8Array(await (await cvBlob(o,"image/png")).arrayBuffer()), im=await doc.embedPng(bytes), pg=doc.addPage([a.w,a.h]); pg.drawImage(im,{x:0,y:0,width:a.w,height:a.h}); added++ }
        a.cv.width=b.cv.width=bc.width=o.width=1;
      }
      const hd=document.createElement("div"); hd.style.cssText="font-weight:600;margin-bottom:4px";
      const ex=A.pages!==B.pages?"Jumlah halaman berbeda: lama "+A.pages+", baru "+B.pages+". Hanya "+n+" halaman pertama yang dibandingkan.":"";
      hd.textContent=diffs.length?(diffs.length+" dari "+n+" halaman berbeda"):"Tidak ada perbedaan pada "+n+" halaman yang dibandingkan."; out.append(hd);
      if(ex){const e=document.createElement("p"); e.className="note"; e.textContent=ex; out.append(e)}
      for(const d of diffs){const r=document.createElement("div"); r.style.cssText="font-size:13px;padding:3px 0;border-bottom:1px solid var(--line)"; r.textContent="Halaman "+d.pg+": "+d.pct.toFixed(2).replace(".",",")+"% berubah"; out.append(r)}
      if(added){ showRes([{name:"perbandingan-"+base(A.name)+"-vs-"+base(B.name)+".pdf",bytes:await doc.save()}]); setSt("Selesai: "+diffs.length+" halaman berbeda. Merah = hanya di versi lama, hijau = hanya di versi baru.") }
      else setSt("Selesai: "+(ex||"kedua PDF tampak sama."))
    }
    if(k==="ocr"){
      const t=$("#ocR").value.trim(), idx=t?[...new Set(parseRanges(t,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i), lang=$("#ocL").value.split("+"), asPdf=$("#ocO").value==="pdf";
      setSt("Menyiapkan mesin OCR…"); const lib=await window.__ocrLoad(); let prog="", cur=0;
      const wUrl=lib.build(lang), worker=await lib.Tesseract.createWorker(lang,1,{workerBlobURL:false,workerPath:wUrl,corePath:"https://core.local/core.js",langPath:"https://lang.local/l",cacheMethod:"none",gzip:false,logger:m=>{if(m.status==="recognizing text") setSt("OCR halaman "+cur+" dari "+idx.length+"… "+Math.round(m.progress*100)+"%")}});
      try{
        if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise; const pdf=await f.pdfP;
        const P=PDFLib, doc=asPdf?await P.PDFDocument.load(f.bytes):null, font=asPdf?await doc.embedFont(P.StandardFonts.Helvetica):null, pgs=asPdf?doc.getPages():null, txt=[]; let nW=0;
        const okc=asPdf?new Set(font.getCharacterSet()):null;
        for(const i of idx){
          cur=idx.indexOf(i)+1; setSt("Menyiapkan halaman "+cur+" dari "+idx.length+"…");
          const pg=await pdf.getPage(i+1), v0=pg.getViewport({scale:1}), sc=Math.min(300/72,3400/Math.max(v0.width,v0.height)), vp=pg.getViewport({scale:sc});
          const cv=document.createElement("canvas"); cv.width=Math.ceil(vp.width); cv.height=Math.ceil(vp.height); const cx=cv.getContext("2d"); cx.fillStyle="#fff"; cx.fillRect(0,0,cv.width,cv.height);
          await pg.render({canvasContext:cx,viewport:vp}).promise; pg.cleanup();
          const {data}=await worker.recognize(cv,{},{blocks:true,text:true}); cv.width=cv.height=1;
          if(asPdf){
            const dp=pgs[i]; if(dp.getRotation().angle) throw new Error("Halaman "+(i+1)+" punya rotasi bawaan, sehingga teks belum bisa diletakkan dengan tepat. Pilih hasil .txt atau halaman lain.");
            const {width:W,height:H}=dp.getSize();
            for(const b of data.blocks||[]) for(const pa of b.paragraphs) for(const ln of pa.lines) for(const w of ln.words){
              const s=[...(w.text||"")].map(c=>okc.has(c.codePointAt(0))?c:"?").join("").trim(); if(!s) continue;
              const x0=w.bbox.x0/ sc, x1=w.bbox.x1/sc, y0=w.bbox.y0/sc, y1=w.bbox.y1/sc, bw=x1-x0, bh=y1-y0; if(!(bw>0&&bh>0)) continue;
              const size=Math.max(2,Math.min(bh*1.1,bw/Math.max(.1,font.widthOfTextAtSize(s,1))));
              dp.drawText(s,{x:x0*(W/v0.width),y:H-y1*(H/v0.height)+bh*.2*(H/v0.height),size:size*(W/v0.width),font,opacity:0}); nW++;
            }
          } else { txt.push("--- Halaman "+(i+1)+" ---\n"+(data.text||"").trim()); nW+=(data.text||"").split(/\s+/).filter(Boolean).length }
        }
        if(!nW) throw new Error("Tidak ada teks yang dikenali. Coba bahasa lain atau pastikan halaman cukup jelas.");
        if(asPdf) showRes([{name:base(f.name)+"-ocr.pdf",bytes:await doc.save()}]);
        else showRes([{name:base(f.name)+"-ocr.txt",bytes:new TextEncoder().encode("\ufeff"+txt.join("\n\n")+"\n")}]);
        setSt("Selesai: "+nW+" kata dikenali dari "+idx.length+" halaman.");
      } finally { try{await worker.terminate()}catch(e){} try{URL.revokeObjectURL(wUrl)}catch(e){} }
    }
    if(k==="meta"){
      setSt("Memproses…");
      const doc=await PDFLib.PDFDocument.load(f.bytes,{updateMetadata:false}), clr=$("#mtClr").checked;
      doc.setTitle($("#mtT").value.trim()); doc.setAuthor($("#mtA").value.trim()); doc.setSubject($("#mtS").value.trim());
      doc.setKeywords($("#mtK").value.split(",").map(x=>x.trim()).filter(Boolean));
      if(clr){doc.setTitle("");doc.setAuthor("");doc.setSubject("");doc.setKeywords([]);doc.setCreator("");doc.setProducer("")}
      showRes([{name:base(f.name)+"-metadata.pdf",bytes:await doc.save()}]); setSt(clr?"Selesai: semua metadata dihapus.":"Selesai: metadata diperbarui.");
    }
    if(k==="txt"){
      if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
      const pdf=await f.pdfP, out=[]; let tot=0;
      for(let i=1;i<=pdf.numPages;i++){
        setSt("Membaca halaman "+i+" dari "+pdf.numPages+"…");
        const pg=await pdf.getPage(i), tc=await pg.getTextContent(); let t="", ly=null;
        for(const it of tc.items){
          const y=it.transform?it.transform[5]:0;
          if(ly!==null&&Math.abs(y-ly)>2&&!t.endsWith("\n")) t+="\n";
          t+=it.str; ly=y; if(it.hasEOL&&!t.endsWith("\n")) t+="\n";
        }
        t=t.replace(/\n{3,}/g,"\n\n").trim(); tot+=t.replace(/\s/g,"").length; out.push("--- Halaman "+i+" ---\n"+t); pg.cleanup();
      }
      if(!tot) throw new Error("Tidak ada teks yang bisa diambil. PDF ini mungkin hasil pindai (gambar) dan butuh OCR.");
      showRes([{name:base(f.name)+"-teks.txt",bytes:new TextEncoder().encode("\ufeff"+out.join("\n\n")+"\n")}]); setSt("Selesai: "+tot+" karakter dari "+pdf.numPages+" halaman.");
    }
    if(k==="info"){
      const P=PDFLib, N=x=>P.PDFName.of(x), q=$("#inQ").value.trim(), cs=$("#inCase").checked, out=$("#inOut"); out.textContent="";
      const doc=await P.PDFDocument.load(f.bytes,{ignoreEncryption:true,updateMetadata:false}), ctx=doc.context, pgs=doc.getPages();
      let nImg=0; for(const [,o] of ctx.enumerateIndirectObjects()){ if(o instanceof P.PDFRawStream&&String(o.dict.get(N("Subtype")))==="/Image") nImg++ }
      let nAnn=0,nLink=0; for(const pg of pgs){ const a=pg.node.lookup(N("Annots")); if(a instanceof P.PDFArray) for(let i=0;i<a.size();i++){ const d=a.lookup(i); const st=d instanceof P.PDFDict?String(d.get(N("Subtype"))):""; if(st==="/Link") nLink++; else if(st!=="/Widget") nAnn++ } }
      let nFld=0; try{nFld=doc.getForm().getFields().length}catch(e){}
      const cat=doc.catalog, nm=cat.lookup(N("Names")), hasJs=!!cat.get(N("OpenAction"))||(nm instanceof P.PDFDict&&!!nm.get(N("JavaScript"))), hasAtt=nm instanceof P.PDFDict&&!!nm.get(N("EmbeddedFiles"));
      const mm=v=>Math.round(v*25.4/72), sz=pgs[0]?mm(pgs[0].getWidth())+" × "+mm(pgs[0].getHeight())+" mm":"-";
      const d2=d=>d?d.toLocaleString("id-ID"):"-";
      const rows=[["Berkas",f.name],["Ukuran berkas",fmt(f.bytes.length)],["Jumlah halaman",pgs.length],["Ukuran halaman pertama",sz],["Terenkripsi",doc.isEncrypted?"Ya":"Tidak"],["Judul",doc.getTitle()||"-"],["Penulis",doc.getAuthor()||"-"],["Subjek",doc.getSubject()||"-"],["Kata kunci",doc.getKeywords()||"-"],["Dibuat dengan",doc.getCreator()||"-"],["Pembuat PDF",doc.getProducer()||"-"],["Tanggal dibuat",d2(doc.getCreationDate())],["Tanggal diubah",d2(doc.getModificationDate())],["Gambar tertanam",nImg],["Tautan",nLink],["Anotasi lain",nAnn],["Kolom formulir",nFld],["Bookmark",cat.get(N("Outlines"))?"Ada":"Tidak ada"],["JavaScript / aksi otomatis",hasJs?"Ada":"Tidak ada"],["Lampiran",hasAtt?"Ada":"Tidak ada"]];
      const tb=document.createElement("table"); tb.style.cssText="width:100%;border-collapse:collapse;font-size:13px";
      for(const [a,b] of rows){const tr=tb.insertRow(),c1=tr.insertCell(),c2=tr.insertCell(); c1.textContent=a; c2.textContent=String(b); c1.style.cssText="padding:4px 8px 4px 0;opacity:.7;vertical-align:top;white-space:nowrap"; c2.style.cssText="padding:4px 0;word-break:break-word"; tr.style.borderBottom="1px solid var(--line)"}
      out.append(tb);
      if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
      const pdf=await f.pdfP, hits=[], needle=cs?q:q.toLowerCase(); let noText=0, nHit=0, chars=0; const MAX=300;
      for(let i=1;i<=pdf.numPages;i++){
        setSt("Membaca halaman "+i+" dari "+pdf.numPages+"…");
        const pg=await pdf.getPage(i), tc=await pg.getTextContent(); const t=tc.items.map(it=>it.str+(it.hasEOL?" ":"")).join(" ").replace(/\s+/g," ").trim(); pg.cleanup();
        chars+=t.length; if(!t.replace(/\s/g,"")) noText++;
        if(needle){ const h=cs?t:t.toLowerCase(); let p=0,c=0; while((p=h.indexOf(needle,p))>=0){ nHit++; c++; if(hits.length<MAX) hits.push({pg:i,pre:t.slice(Math.max(0,p-40),p),mt:t.slice(p,p+needle.length),post:t.slice(p+needle.length,p+needle.length+40)}); p+=needle.length } }
      }
      const info=document.createElement("p"); info.className="note"; info.style.marginTop="10px";
      info.textContent=!chars?"Tidak ada teks yang bisa dibaca. PDF ini kemungkinan hasil pindai (gambar) dan butuh OCR.":(noText?noText+" dari "+pdf.numPages+" halaman tidak berisi teks (kemungkinan gambar).":"Semua halaman berisi teks yang bisa dicari.");
      out.append(info);
      if(needle){
        const hd=document.createElement("div"); hd.style.cssText="font-weight:600;margin:10px 0 4px"; hd.textContent=nHit?(nHit+" kecocokan untuk \""+q+"\""+(nHit>MAX?" (ditampilkan "+MAX+" pertama)":"")):"Tidak ada kecocokan untuk \""+q+"\"."; out.append(hd);
        for(const h of hits){ const r=document.createElement("div"); r.style.cssText="font-size:13px;padding:4px 0;border-bottom:1px solid var(--line);word-break:break-word"; const b=document.createElement("b"); b.textContent="Hal. "+h.pg+"  "; const m=document.createElement("mark"); m.textContent=h.mt; r.append(b,"…"+h.pre,m,h.post+"…"); out.append(r) }
      }
      setSt(needle?"Selesai: "+nHit+" kecocokan.":"Selesai: ringkasan siap.");
    }
    if(k==="cln"){
      const P=PDFLib, N=x=>P.PDFName.of(x), doc=await P.PDFDocument.load(f.bytes,{updateMetadata:false}), ctx=doc.context, cat=doc.catalog, pgs=doc.getPages(), st={ann:0,bm:0,js:0,meta:0};
      const wMeta=$("#clMeta").checked, wAnn=$("#clAnn").checked, wBm=$("#clBm").checked, wJs=$("#clJs").checked;
      if(!(wMeta||wAnn||wBm||wJs)) throw new Error("Pilih minimal satu jenis data yang dibersihkan.");
      setSt("Membersihkan…");
      if(wMeta){
        const ir=ctx.trailerInfo.Info, inf=ir&&ctx.lookup(ir); if(inf instanceof P.PDFDict){ for(const k of [...inf.keys()]){inf.delete(k);st.meta++} }
        if(cat.get(N("Metadata"))){cat.delete(N("Metadata"));st.meta++}
        for(const pg of pgs) pg.node.delete(N("Metadata"));
      }
      if(wAnn) for(const pg of pgs){
        const a=pg.node.lookup(N("Annots")); if(!(a instanceof P.PDFArray)) continue; const keep=[];
        for(let i=0;i<a.size();i++){ const d=a.lookup(i); if(d instanceof P.PDFDict&&String(d.get(N("Subtype")))==="/Widget") keep.push(a.get(i)); else st.ann++ }
        if(keep.length) pg.node.set(N("Annots"),ctx.obj(keep)); else pg.node.delete(N("Annots"));
      }
      if(wBm){ if(cat.get(N("Outlines"))){cat.delete(N("Outlines"));st.bm++} if(String(cat.get(N("PageMode")))==="/UseOutlines") cat.delete(N("PageMode")) }
      if(wJs){
        for(const k of ["OpenAction","AA"]) if(cat.get(N(k))){cat.delete(N(k));st.js++}
        for(const pg of pgs) if(pg.node.get(N("AA"))){pg.node.delete(N("AA"));st.js++}
        const nm=cat.lookup(N("Names")); if(nm instanceof P.PDFDict) for(const k of ["JavaScript","EmbeddedFiles"]) if(nm.get(N(k))){nm.delete(N(k));st.js++}
      }
      /* buang objek yatim supaya data yang dihapus tidak tersisa di berkas */
      const seen=new Set(), stack=[ctx.trailerInfo.Root, ctx.trailerInfo.Info];
      while(stack.length){
        const o=stack.pop(); if(!o) continue;
        if(o instanceof P.PDFRef){ const key=o.toString(); if(seen.has(key)) continue; seen.add(key); stack.push(ctx.lookup(o)); continue }
        if(o instanceof P.PDFDict){ for(const [,v] of o.entries()) stack.push(v) }
        else if(o instanceof P.PDFArray){ for(let i=0;i<o.size();i++) stack.push(o.get(i)) }
        else if(o instanceof P.PDFStream){ for(const [,v] of o.dict.entries()) stack.push(v) }
      }
      for(const [ref] of [...ctx.enumerateIndirectObjects()]) if(!seen.has(ref.toString())) ctx.delete(ref);
      const bytes=await doc.save({useObjectStreams:false,updateFieldAppearances:false});
      showRes([{name:base(f.name)+"-bersih.pdf",bytes}]);
      setSt("Selesai: "+st.meta+" data metadata, "+st.ann+" anotasi/tautan, "+st.bm+" bookmark, "+st.js+" aksi/lampiran dibuang. Ukuran "+fmt(f.bytes.length)+" → "+fmt(bytes.length)+".");
    }
    if(k==="crop"){
      if(cpFile!==f) throw new Error("Pilih berkas lebih dulu.");
      setSt("Memotong…");
      const doc=await PDFLib.PDFDocument.load(f.bytes), pgs=doc.getPages(), idx=$("#cpMode").value==="one"?[cpPg]:pgs.map((_,i)=>i);
      for(const i of idx){
        const pg=pgs[i]; if(pg.getRotation().angle) throw new Error("Halaman "+(i+1)+" punya rotasi bawaan, sehingga area potong belum bisa dipastikan. Pakai opsi \"Hanya halaman yang tampil\" pada halaman lain.");
        const bx=pg.getCropBox();
        pg.setCropBox(bx.x+cpR.l*bx.width, bx.y+(1-cpR.b)*bx.height, (cpR.r-cpR.l)*bx.width, (cpR.b-cpR.t)*bx.height);
      }
      showRes([{name:base(f.name)+"-potong.pdf",bytes:await doc.save()}]); setSt("Selesai: "+idx.length+" halaman dipotong.");
    }
    if(k==="red"){
      if(rdFile!==f) throw new Error("Pilih berkas lebih dulu.");
      const tot=rdCount(); if(!tot) throw new Error("Belum ada kotak sensor. Seret di pratinjau untuk menggambar kotak.");
      const dpi=Number($("#rdDpi").value)||150;
      if(!f.pdfP) f.pdfP=pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
      const pdf=await f.pdfP, src=await PDFLib.PDFDocument.load(f.bytes), out=await PDFLib.PDFDocument.create(); let nr=0;
      const polos=[...Array(f.pages).keys()].filter(i=>!(rdR[i]||[]).length), salinan=await salinHalaman(out,src,polos), utuh=new Map(polos.map((i,n)=>[i,salinan[n]]));
      for(let i=0;i<f.pages;i++){
        const rs=rdR[i]||[]; setSt("Memproses halaman "+(i+1)+" dari "+f.pages+"…");
        if(!rs.length){out.addPage(utuh.get(i));continue}
        const pj=await pdf.getPage(i+1), v1=pj.getViewport({scale:1}), v=pj.getViewport({scale:dpi/72});
        const c=document.createElement("canvas"); c.width=Math.ceil(v.width); c.height=Math.ceil(v.height);
        const x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height);
        await pj.render({canvasContext:x,viewport:v}).promise; x.fillStyle="#000";
        rs.forEach(r=>x.fillRect(Math.floor(r.l*c.width),Math.floor(r.t*c.height),Math.ceil((r.r-r.l)*c.width)+1,Math.ceil((r.b-r.t)*c.height)+1));
        const bl=await new Promise(r=>c.toBlob(r,"image/jpeg",.92)), im=await out.embedJpg(new Uint8Array(await bl.arrayBuffer()));
        out.addPage([v1.width,v1.height]).drawImage(im,{x:0,y:0,width:v1.width,height:v1.height}); pj.cleanup(); nr++;
      }
      showRes([{name:base(f.name)+"-sensor.pdf",bytes:await out.save()}]); setSt("Selesai: "+tot+" kotak di "+nr+" halaman disensor.");
    }
    if(k==="nup"){
      const N=Number($("#nuN").value)||4, ori=$("#nuOri").value, sz=$("#nuSz").value, m=Number($("#nuMar").value)||0, gap=8, bd=$("#nuBd").checked;
      setSt("Menyusun halaman…");
      const src=await PDFLib.PDFDocument.load(f.bytes), pgs=src.getPages(), out=await PDFLib.PDFDocument.create(), emb=await out.embedPages(pgs);
      const rot=pgs.map(q=>((q.getRotation().angle%360)+360)%360), disp=emb.map((e,i)=>rot[i]%180?[e.height,e.width]:[e.width,e.height]);
      const land=ori==="land"||(ori==="auto"&&(N===2||N===6));
      let [SW,SH]=sz==="a4"?[595.28,841.89]:[disp[0][0],disp[0][1]];
      if(land!==(SW>SH)) [SW,SH]=[SH,SW];
      const [cols,rows]=(land?{2:[2,1],4:[2,2],6:[3,2],9:[3,3]}:{2:[1,2],4:[2,2],6:[2,3],9:[3,3]})[N];
      const cw=(SW-2*m-(cols-1)*gap)/cols, ch=(SH-2*m-(rows-1)*gap)/rows;
      for(let s0=0;s0<pgs.length;s0+=N){
        const sheet=out.addPage([SW,SH]);
        for(let j=0;j<N&&s0+j<pgs.length;j++){
          const i=s0+j, c=j%cols, r=Math.floor(j/cols), [dw,dh]=disp[i], sc=Math.min(cw/dw,ch/dh), w=dw*sc, h=dh*sc, e=emb[i], a=rot[i];
          const x0=m+c*(cw+gap)+(cw-w)/2, y0=SH-m-(r+1)*ch-r*gap+(ch-h)/2;
          const org=a===90?[x0,y0+e.width*sc]:a===180?[x0+e.width*sc,y0+e.height*sc]:a===270?[x0+e.height*sc,y0]:[x0,y0];
          sheet.drawPage(e,{x:org[0],y:org[1],xScale:sc,yScale:sc,rotate:PDFLib.degrees(-a)});
          if(bd) sheet.drawRectangle({x:x0,y:y0,width:w,height:h,borderColor:PDFLib.rgb(.55,.55,.55),borderWidth:.5});
        }
      }
      showRes([{name:base(f.name)+"-"+N+"up.pdf",bytes:await out.save()}]); setSt("Selesai: "+pgs.length+" halaman jadi "+Math.ceil(pgs.length/N)+" lembar.");
    }
    if(k==="hf"){
      const sel=["#hfH0","#hfH1","#hfH2","#hfF0","#hfF1","#hfF2"].map(i=>$(i).value.trim());
      if(!sel.some(Boolean)) throw new Error("Isi minimal satu kolom header atau footer.");
      const size=Math.min(36,Math.max(6,Number($("#hfSize").value)||10)), mar=Number($("#hfMar").value)||32, txt=$("#hfPages").value.trim(), h=$("#hfCol").value;
      let idx=txt?[...new Set(parseRanges(txt,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i);
      if($("#hfSkip").checked) idx=idx.filter(i=>i!==0);
      if(!idx.length) throw new Error("Tidak ada halaman yang dipilih.");
      const col=PDFLib.rgb(parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255);
      const tgl=new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
      setSt("Menambahkan teks…");
      const doc=await PDFLib.PDFDocument.load(f.bytes), font=await doc.embedFont(PDFLib.StandardFonts.Helvetica), pgs=doc.getPages();
      for(const i of idx){
        const pg=pgs[i]; if(pg.getRotation().angle) throw new Error("Halaman "+(i+1)+" punya rotasi bawaan, sehingga posisi teks belum bisa dipastikan. Kecualikan halaman itu lewat kolom Halaman.");
        const {width:W,height:H}=pg.getSize();
        sel.forEach((raw,j)=>{
          if(!raw) return;
          const t=raw.replace(/\{n\}/gi,i+1).replace(/\{total\}/gi,f.pages).replace(/\{tanggal\}/gi,tgl).replace(/\{nama\}/gi,base(f.name));
          let w; try{w=font.widthOfTextAtSize(t,size)}catch(e){throw new Error("Teks berisi karakter yang tidak didukung font standar PDF (hanya huruf Latin).")}
          const c=j%3, x=c===0?mar:c===2?W-mar-w:(W-w)/2, y=j<3?H-mar-size*.75:mar;
          pg.drawText(t,{x,y,size,font,color:col});
        });
      }
      showRes([{name:base(f.name)+"-hf.pdf",bytes:await doc.save()}]); setSt("Selesai: teks ditambahkan di "+idx.length+" halaman.");
    }
    if(k==="scan"){
      const o=pgOpts("scan"), doc=await PDFLib.PDFDocument.create();
      for(let i=0;i<files.length;i++){
        setSt("Memproses foto "+(i+1)+" dari "+files.length+"…");
        const r=await makePage(files[i],o), im=r.png?await doc.embedPng(r.bytes):await doc.embedJpg(r.bytes);
        const pg=doc.addPage([r.pw,r.ph]); if(o.mode!=="orig") pg.drawRectangle({x:0,y:0,width:r.pw,height:r.ph,color:PDFLib.rgb(1,1,1)});
        pg.drawImage(im,{x:r.x,y:r.y,width:r.w,height:r.h});
      }
      showRes([{name:files[0].name.replace(/\.\w+$/,"")+"-pindai.pdf",bytes:await doc.save()}]); setSt("Selesai: "+files.length+" halaman.");
    }
    if(k==="blank"){
      if(blFile!==f||!blInk) throw new Error("Tunggu sampai pemeriksaan halaman selesai.");
      if(!blX.size) throw new Error("Tidak ada halaman yang ditandai untuk dihapus.");
      if(blX.size>=f.pages) throw new Error("Semua halaman ditandai. Sisakan minimal satu halaman.");
      setSt("Memproses…");
      const src=await PDFLib.PDFDocument.load(f.bytes), doc=await PDFLib.PDFDocument.create(); (await salinHalaman(doc,src,src.getPageIndices().filter(i=>![...blX].includes(i)))).forEach(p=>doc.addPage(p));
      showRes([{name:base(f.name)+"-tanpa-kosong.pdf",bytes:await doc.save()}]); setSt("Selesai: "+blX.size+" halaman dihapus, tersisa "+(f.pages-blX.size)+".");
    }
    if(k==="exi"){
      const P=PDFLib, N=x=>P.PDFName.of(x), nm=o=>o&&o.toString(), num=o=>o&&o.asNumber?o.asNumber():0, minpx=$("#exMin").checked?64:1;
      const doc=await P.PDFDocument.load(f.bytes), ctx=doc.context, all=ctx.enumerateIndirectObjects(), skip=new Set(), out=[]; let skipped=0, seen=0;
      const isImg=o=>o instanceof P.PDFRawStream&&nm(o.dict.get(N("Subtype")))==="/Image";
      for(const [,o] of all){ if(isImg(o)) for(const key of ["SMask","Mask"]){const v=o.dict.get(N(key)); if(v instanceof P.PDFRef) skip.add(v.toString())} }
      const pad=n=>String(n).padStart(3,"0"), unPng=(d,w,n)=>{const rb=w*n,h=Math.floor(d.length/(rb+1)),o=new Uint8Array(h*rb);for(let y=0;y<h;y++){const ft=d[y*(rb+1)];for(let x=0;x<rb;x++){const v=d[y*(rb+1)+1+x],a=x>=n?o[y*rb+x-n]:0,b=y?o[(y-1)*rb+x]:0,c=(x>=n&&y)?o[(y-1)*rb+x-n]:0;let r;if(ft===0)r=v;else if(ft===1)r=v+a;else if(ft===2)r=v+b;else if(ft===3)r=v+((a+b)>>1);else{const p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);r=v+(pa<=pb&&pa<=pc?a:pb<=pc?b:c)}o[y*rb+x]=r&255}}return o};
      for(const [ref,o] of all){
        if(!isImg(o)||skip.has(ref.toString())) continue; const d=o.dict, w=num(d.get(N("Width"))), h=num(d.get(N("Height")));
        if(!w||!h||nm(d.get(N("ImageMask")))==="true"||w<minpx||h<minpx) continue; seen++; setSt("Membaca gambar "+seen+"…");
        let fl=d.get(N("Filter")); const fs=fl instanceof P.PDFArray?fl.asArray().map(nm):fl?[nm(fl)]:[];
        if(fs.length===1&&fs[0]==="/DCTDecode"){out.push({name:base(f.name)+"-gambar-"+pad(out.length+1)+".jpg",bytes:o.contents});continue}
        if(fs.length===1&&fs[0]==="/FlateDecode"&&num(d.get(N("BitsPerComponent")))===8){
          let cs=d.get(N("ColorSpace")); if(cs instanceof P.PDFRef) cs=ctx.lookup(cs); let n=0;
          if(nm(cs)==="/DeviceRGB"||nm(cs)==="/CalRGB") n=3; else if(nm(cs)==="/DeviceGray"||nm(cs)==="/CalGray") n=1;
          else if(cs instanceof P.PDFArray&&nm(cs.get(0))==="/ICCBased"){const ic=ctx.lookup(cs.get(1)), nv=num(ic&&ic.dict&&ic.dict.get(N("N"))); if(nv===3||nv===1) n=nv}
          let dp=d.get(N("DecodeParms")); if(dp instanceof P.PDFArray) dp=dp.size()?dp.lookup(0):null; if(dp instanceof P.PDFRef) dp=ctx.lookup(dp);
          const pr=dp&&dp.get?num(dp.get(N("Predictor"))):0;
          if(!n||(pr&&pr<10&&pr!==1)){skipped++;continue}
          try{
            let raw=new Uint8Array(await new Response(new Blob([o.contents]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());
            if(pr>=10) raw=unPng(raw,w,n); if(raw.length<w*h*n){skipped++;continue}
            const c=document.createElement("canvas"); c.width=w; c.height=h; const x=c.getContext("2d"), id=x.createImageData(w,h);
            for(let i=0,j=0;i<w*h;i++,j+=4){const s0=i*n; id.data[j]=raw[s0]; id.data[j+1]=n===3?raw[s0+1]:raw[s0]; id.data[j+2]=n===3?raw[s0+2]:raw[s0]; id.data[j+3]=255}
            x.putImageData(id,0,0); const bl=await new Promise(r=>c.toBlob(r,"image/png")); c.width=c.height=0;
            out.push({name:base(f.name)+"-gambar-"+pad(out.length+1)+".png",bytes:new Uint8Array(await bl.arrayBuffer())});
          }catch(e){skipped++}
          continue;
        }
        skipped++;
      }
      if(!out.length) throw new Error(seen?"Gambar di PDF ini berformat khusus yang belum didukung ("+skipped+" gambar dilewati).":"Tidak ada gambar yang tertanam di PDF ini"+($("#exMin").checked?" (gambar kecil diabaikan).":"."));
      showRes(out); setSt("Selesai: "+out.length+" gambar diambil"+(skipped?", "+skipped+" dilewati (format belum didukung).":"."));
    }
    if(k==="order"){
      if(odFile!==f) throw new Error("Pilih berkas lebih dulu.");
      setSt("Menyusun halaman…");
      const src=await PDFLib.PDFDocument.load(f.bytes), out=await PDFLib.PDFDocument.create(), sz=odL.map(it=>it.s>=0?src.getPage(it.s).getSize():null);
      let first=sz.find(Boolean)||{width:595.28,height:841.89}, prev=null;
      for(let i=0;i<odL.length;i++){
        if(odL[i].s>=0){const [cp]=await salinHalaman(out,src,[odL[i].s]); if(odL[i].r) cp.setRotation(PDFLib.degrees((((cp.getRotation().angle||0)+odL[i].r)%360+360)%360)); out.addPage(cp); prev=sz[i]}
        else{const z=prev||first; out.addPage([z.width,z.height])}
      }
      showRes([{name:base(f.name)+"-atur.pdf",bytes:await out.save()}]); setSt("Selesai: "+odL.length+" halaman"+(odL.some(x=>x.r)?", "+odL.filter(x=>x.r&&x.s>=0).length+" diputar":"")+".");
    }
    if(k==="resz"){
      const SZ={a4:[595.28,841.89],a3:[841.89,1190.55],a5:[419.53,595.28],letter:[612,792],legal:[612,1008]}, [TW,TH]=SZ[$("#rzSz").value], ori=$("#rzOri").value, m=Number($("#rzMar").value)||0, fill=$("#rzMode").value==="fill";
      setSt("Mengubah ukuran…");
      const src=await PDFLib.PDFDocument.load(f.bytes), pgs=src.getPages(), out=await PDFLib.PDFDocument.create(), emb=await out.embedPages(pgs);
      pgs.forEach((q,i)=>{
        const a=((q.getRotation().angle%360)+360)%360, e=emb[i], [dw,dh]=a%180?[e.height,e.width]:[e.width,e.height];
        const land=ori==="land"||(ori==="auto"&&dw>dh), [W,H]=land?[TH,TW]:[TW,TH], sc=fill?Math.max(W/dw,H/dh):Math.min((W-2*m)/dw,(H-2*m)/dh);
        placeEmb(out.addPage([W,H]),e,a,(W-dw*sc)/2,(H-dh*sc)/2,sc);
      });
      showRes([{name:base(f.name)+"-"+$("#rzSz").value+".pdf",bytes:await out.save()}]); setSt("Selesai: "+pgs.length+" halaman diubah ke "+$("#rzSz").value.toUpperCase()+".");
    }
    if(k==="form"){
      if(frmFile!==f) throw new Error("Pilih berkas lebih dulu.");
      if(!frmGet.length) throw new Error("PDF ini tidak punya kolom formulir yang bisa diisi.");
      setSt("Mengisi formulir…");
      const doc=await PDFLib.PDFDocument.load(f.bytes), form=doc.getForm(), font=await doc.embedFont(PDFLib.StandardFonts.Helvetica); let n=0; const bad=[];
      for(const g of frmGet){const v=g.read(); if(!g.changed(v)) continue; try{g.apply(form.getField(g.name),v); n++}catch(e){bad.push(g.name)}}
      if(bad.length&&!n) throw new Error("Kolom tidak bisa diisi: "+bad.slice(0,3).join(", ")+".");
      if(!n&&!$("#frmFlat").checked) throw new Error("Belum ada kolom yang diubah.");
      try{form.updateFieldAppearances(font); if($("#frmFlat").checked) form.flatten()}catch(e){throw new Error("Teks berisi karakter yang tidak didukung font standar PDF (hanya huruf Latin).")}
      showRes([{name:base(f.name)+"-isi.pdf",bytes:await doc.save()}]); setSt("Selesai: "+n+" kolom diisi"+($("#frmFlat").checked?" dan formulir diratakan.":".")+(bad.length?" Gagal: "+bad.slice(0,3).join(", ")+".":""));
    }
    if(k==="wm"){
      const o=wmOpts(), txt=$("#wmPages").value.trim();
      const idx=txt?[...new Set(parseRanges(txt,f.pages).flatMap(r=>r.idx))].sort((a,c)=>a-c):Array.from({length:f.pages},(_,i)=>i);
      setSt("Menambahkan watermark…");
      const doc=await PDFLib.PDFDocument.load(f.bytes);
      await applyWM(doc,idx,o);
      showRes([{name:base(f.name)+"-watermark.pdf",bytes:await doc.save()}]); setSt("Selesai: watermark di "+idx.length+" halaman.");
    }
    if(k==="compress"){
      
      const mode=$("#cmode").value, keep=mode==="keep", lv=$("#level").value, before=f.bytes.length;
      const pdf=keep?null:await pdfjsLib.getDocument({data:f.bytes.slice()}).promise;
      let bytes, note="", ok="", cnt=0;
      const one=async(q,sc,label)=>{if(keep){const r=await compressKeep(f,q,sc,label);cnt=Math.max(cnt,r.n);return r.bytes}return compressWith(pdf,q,sc,label)};
      if(lv!=="target"){const [q,sc]=CT[mode][Number(lv)||0]; bytes=await one(q,sc,"Mengompres")}
      else{
        const val=parseFloat(($("#tgtVal").value||"").replace(",","."));
        if(!(val>0)) throw new Error("Isi ukuran maksimal dengan angka lebih dari 0.");
        const target=val*Number($("#tgtUnit").value), L=keep?LADDERK:LADDER;
        let lo=0,hi=L.length-1,best=null,smallest=null,tries=0,bestIdx=-1;
        while(lo<=hi){
          const mid=(lo+hi)>>1; tries++;
          const r=await one(L[mid][0],L[mid][1],"Percobaan "+tries+" (target "+fmt(target)+")");
          if(!smallest||r.length<smallest.length) smallest=r;
          if(keep&&cnt===0) break;
          if(r.length<=target){best=r;bestIdx=mid;hi=mid-1}else lo=mid+1;
        }
        if(best&&bestIdx>0&&!(keep&&cnt===0)&&best.length<target*.96){
          let A=L[bestIdx-1], B=L[bestIdx];
          for(let it=0;it<5&&best.length<target*.97;it++){
            const q2=(A[0]+B[0])/2, s2=(A[1]+B[1])/2, r=await one(q2,s2,"Menyempurnakan "+(it+1)+" dari 5 (target "+fmt(target)+")");
            if(r.length<=target){ if(r.length>best.length) best=r; B=[q2,s2] } else A=[q2,s2];
          }
        }
        if(best) bytes=best; else{bytes=smallest;if(!(keep&&cnt===0)) note=" Target belum tercapai bahkan di kualitas terendah; ini hasil terkecil yang bisa dicapai."}
      }
      if(keep){ if(cnt) ok=" "+cnt+" gambar diperkecil; teks tetap bisa dicari."+ckTxt(); else note=" Tidak ada gambar yang bisa diperkecil di PDF ini, jadi ukurannya nyaris tidak berubah. Coba jenis \"Halaman jadi gambar\" jika teks tidak perlu dicari."+ckTxt() }
      const after=bytes.length, pct=Math.round((1-after/before)*100);
      if(after>=before) setSt("Hasil ("+fmt(after)+") tidak lebih kecil dari aslinya ("+fmt(before)+"). Pakai berkas asli, atau turunkan ukuran maksimal."+note,"warn");
      else setSt(fmt(before)+" → "+fmt(after)+" (hemat "+pct+"%)."+note+ok,note?"warn":"");
      showRes([{name:base(f.name)+"-kompres.pdf",bytes}]);
    }
  }catch(e){ setSt(/is encrypted/i.test(e&&e.message||"")?"PDF ini terkunci (berpassword atau dibatasi izinnya), jadi alat ini tidak bisa mengubahnya. Buka kuncinya dulu, lalu tambahkan lagi.":e&&e.message||String(e),"err") }
  go.disabled=false;
}
let mUrl=null, art="bg";
try{art=localStorage.getItem("art2")||"bg"}catch(e){}
function applyArt(){
  document.body.classList.toggle("bgmode",art==="bg");
  $("#mascot").hidden=art!=="card"; $("#bImgX").hidden=false; $("#bMode").hidden=art==="off";
  const x=$("#bImgX"), off=art==="off"; x.setAttribute("aria-label",off?"Tampilkan gambar tema":"Sembunyikan gambar tema"); x.title=off?"Tampilkan gambar tema":"Sembunyikan gambar tema"; x.querySelector("svg").innerHTML=off?'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>':'<path d="M6 6l12 12M18 6 6 18"/>';
  try{localStorage.setItem("art2",art)}catch(e){}
}
$("#bMode").onclick=()=>{art=art==="bg"?"card":"bg";applyArt()};
$("#bImg").onclick=()=>$("#imgIn").click();
$("#imgIn").onchange=e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f||!/^image\//.test(f.type)) return;
  if(mUrl) URL.revokeObjectURL(mUrl); mUrl=URL.createObjectURL(f);
  $("#mascot").src=mUrl; document.documentElement.style.setProperty("--art",'url("'+mUrl+'")');
  if(art==="off") art="bg"; applyArt(); idbSet("img",f);
};
$("#bImgX").onclick=()=>{art=art==="off"?"bg":"off";applyArt()};

const ST={get(k,d){try{const v=localStorage.getItem("mp_"+k); return v===null?d:JSON.parse(v)}catch(e){return d}}, set(k,v){try{localStorage.setItem("mp_"+k,JSON.stringify(v))}catch(e){}}, del(k){try{localStorage.removeItem("mp_"+k)}catch(e){}}};
const idbOpen=()=>new Promise((ok,er)=>{try{const r=indexedDB.open("mypdf",1); r.onupgradeneeded=()=>r.result.createObjectStore("kv"); r.onsuccess=()=>ok(r.result); r.onerror=()=>er(r.error)}catch(e){er(e)}});
async function idbGet(k){try{const d=await idbOpen(); return await new Promise((ok,er)=>{const r=d.transaction("kv").objectStore("kv").get(k); r.onsuccess=()=>ok(r.result); r.onerror=()=>er(r.error)})}catch(e){return undefined}}
async function idbSet(k,v){try{const d=await idbOpen(); await new Promise((ok,er)=>{const t=d.transaction("kv","readwrite"); if(v===undefined) t.objectStore("kv").delete(k); else t.objectStore("kv").put(v,k); t.oncomplete=ok; t.onerror=()=>er(t.error)})}catch(e){}}
const OPT_TOOLS=new Set(["compress","bw","tidy","scan","i2p","resz","nup","num","hf","img","cln","cmp","txt","exi","p2w","w2p","ocr"]);
const OPT_SKIP=new Set(["scIn","fi","imgIn","cmR","setIn"]);
let restoring=false;
const optEls=()=>[...document.querySelectorAll("#opts select,#opts input")].filter(e=>e.id&&!OPT_SKIP.has(e.id)&&!["file","text","button","password","search"].includes(e.type));
function saveOpts(){
  if(restoring||!tool||!OPT_TOOLS.has(tool)) return;
  const all=ST.get("opts",{})||{}, o={}; optEls().forEach(e=>{o[e.id]=e.type==="checkbox"?e.checked:e.value}); all[tool]=o; ST.set("opts",all);
}
function restoreOpts(k){
  if(!OPT_TOOLS.has(k)) return; const o=(ST.get("opts",{})||{})[k]; if(!o) return; restoring=true;
  try{
    optEls().forEach(e=>{
      if(!(e.id in o)) return;
      if(e.type==="checkbox") e.checked=!!o[e.id];
      else if(e.tagName==="SELECT"){ if([...e.options].some(op=>op.value===o[e.id])) e.value=o[e.id]; else return }
      else e.value=o[e.id];
      e.dispatchEvent(new Event("input",{bubbles:true})); e.dispatchEvent(new Event("change",{bubbles:true}));
    });
    if(k==="scan"){syncStrip(); if($("#scBwRow")) $("#scBwRow").hidden=!["hp","save"].includes($("#scF").value); if($("#scBwV")) $("#scBwV").textContent=$("#scBw").value}
  }finally{restoring=false}
}
$("#opts").addEventListener("change",saveOpts); $("#opts").addEventListener("input",saveOpts);
{const t=ST.get("theme",null); if(t==="dark"||t==="light") document.documentElement.dataset.theme=t}
function useImg(b){ if(!(b instanceof Blob)) return; if(mUrl) URL.revokeObjectURL(mUrl); mUrl=URL.createObjectURL(b); $("#mascot").src=mUrl; document.documentElement.style.setProperty("--art",'url("'+mUrl+'")') }

const dimEl=document.createElement("div"); dimEl.id="dim"; document.body.append(dimEl);
function setBri(v){v=Math.max(30,Math.min(100,Math.round(Number(v)||100))); dimEl.style.opacity=String(1-v/100); document.documentElement.style.setProperty("--bri",String(v/100)); return v}
setBri(ST.get("bri",100));
$("#bBri").onclick=e=>{
  e.stopPropagation(); const old=document.getElementById("briP"); if(old){old.remove();return}
  const b=$("#bBri").getBoundingClientRect(), p=document.createElement("div"); p.id="briP"; p.setAttribute("role","dialog"); p.setAttribute("aria-label","Kecerahan layar");
  const cur=Math.max(30,Math.min(100,Number(ST.get("bri",100))||100));
  p.innerHTML='<label for="briR"><span>Kecerahan layar</span><b id="briV">'+cur+'%</b></label><input type="range" id="briR" min="30" max="100" step="1" value="'+cur+'"><div class="row"><button class="btn sm" id="briRs">Normal (100%)</button><button class="btn sm" id="briX">Tutup</button></div>';
  document.body.append(p);
  const w=window.innerWidth, h=window.innerHeight, pw=p.offsetWidth, ph=p.offsetHeight;
  p.style.left=Math.max(8,Math.min(w-pw-8,b.left-pw-10))+"px"; p.style.top=Math.max(8,Math.min(h-ph-8,b.top))+"px";
  if(w<640){p.style.left=Math.max(8,Math.min(w-pw-8,b.left-pw/2))+"px"; p.style.top=Math.max(8,b.top-ph-10)+"px"}
  const r=p.querySelector("#briR"), v=p.querySelector("#briV");
  r.oninput=()=>{const x=setBri(r.value); v.textContent=x+"%"; ST.set("bri",x)};
  p.querySelector("#briRs").onclick=()=>{r.value=100; r.oninput()};
  const close=()=>{p.remove(); document.removeEventListener("pointerdown",out,true); window.removeEventListener("keydown",key,true)};
  const out=ev=>{if(!p.contains(ev.target)&&!$("#bBri").contains(ev.target)) close()};
  const key=ev=>{if(ev.key==="Escape"){ev.stopPropagation();close()}};
  p.querySelector("#briX").onclick=close; document.addEventListener("pointerdown",out,true); window.addEventListener("keydown",key,true); r.focus();
};
idbGet("img").then(useImg);
const blobData=b=>new Promise(ok=>{const r=new FileReader(); r.onload=()=>ok(r.result); r.onerror=()=>ok(null); r.readAsDataURL(b)});
$("#bSet").onclick=()=>{
  const prevFocus=document.activeElement, ov=document.createElement("div"); ov.id="setM"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label","Pengaturan tersimpan");
  ov.innerHTML='<div class="box"><h3>Pengaturan tersimpan</h3><p>Tema, kecerahan layar, gambar tema, mode gambar, dan pilihan di tiap alat (filter, kertas, margin, tingkat kompres, dan sebagainya) tersimpan otomatis di peramban ini. Alat ini berjalan sepenuhnya di peramban tanpa server, jadi tidak ada akun atau login. Untuk memindahkan pengaturan ke HP atau komputer lain, simpan ke berkas cadangan lalu muat di sana.</p><div class="row"><button class="btn sm pri" id="stEx">Simpan cadangan ke berkas</button><button class="btn sm" id="stIm">Muat dari berkas</button></div><div class="row"><button class="btn sm" id="stRs">Atur ulang semua</button><span style="flex:1"></span><button class="btn sm" id="stX">Tutup</button></div><p class="msg" id="stMsg" aria-live="polite"></p><input type="file" id="setIn" accept=".json,application/json" hidden></div>';
  document.body.append(ov); const msg=t=>{ov.querySelector("#stMsg").textContent=t};
  const close=()=>{window.removeEventListener("keydown",key,true); ov.remove(); if(prevFocus&&prevFocus.focus) try{prevFocus.focus()}catch(e){}};
  const key=e=>{if(e.key==="Escape"){e.stopPropagation();close()}}; window.addEventListener("keydown",key,true);
  ov.onclick=e=>{if(e.target===ov) close()}; ov.querySelector("#stX").onclick=close; ov.querySelector("#stX").focus();
  ov.querySelector("#stEx").onclick=async()=>{
    const b=await idbGet("img"), data={app:"mypdf",v:1,theme:ST.get("theme",null),bri:ST.get("bri",100),art:(()=>{try{return localStorage.getItem("art2")}catch(e){return null}})(),opts:ST.get("opts",{}),image:b instanceof Blob?await blobData(b):null};
    await save("mypdf-pengaturan.json",new TextEncoder().encode(JSON.stringify(data))); msg("Cadangan disimpan: mypdf-pengaturan.json");
  };
  ov.querySelector("#stIm").onclick=()=>ov.querySelector("#setIn").click();
  ov.querySelector("#setIn").onchange=async e=>{
    const f=e.target.files[0]; e.target.value=""; if(!f) return;
    try{
      const d=JSON.parse(await f.text()); if(!d||d.app!=="mypdf") throw 0;
      if(d.theme==="dark"||d.theme==="light"){ST.set("theme",d.theme); document.documentElement.dataset.theme=d.theme}
      if(typeof d.bri==="number"){ST.set("bri",setBri(d.bri))}
      if(d.art==="bg"||d.art==="card"||d.art==="off"){art=d.art; applyArt()}
      if(d.opts&&typeof d.opts==="object") ST.set("opts",d.opts);
      if(typeof d.image==="string"&&d.image.startsWith("data:image/")){const bl=await (await fetch(d.image)).blob(); await idbSet("img",bl); useImg(bl)}
      if(tool&&OPT_TOOLS.has(tool)) restoreOpts(tool);
      msg("Pengaturan dimuat.");
    }catch(er){msg("Berkas bukan cadangan pengaturan MY PDF yang valid.")}
  };
  let sure=false; const rs=ov.querySelector("#stRs");
  rs.onclick=async()=>{
    if(!sure){sure=true; rs.textContent="Yakin? Tekan lagi"; setTimeout(()=>{sure=false;rs.textContent="Atur ulang semua"},4000); return}
    ["theme","opts","bri"].forEach(k=>ST.del(k)); try{localStorage.removeItem("art2")}catch(e){} await idbSet("img",undefined); msg("Diatur ulang. Memuat ulang…"); setTimeout(()=>location.reload(),400);
  };
};
applyArt();
drawList(); drawFiles();
};

