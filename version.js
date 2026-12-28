// Menampilkan versi yang sedang dipakai dan membandingkannya dengan versi di server.
(()=>{
 const V="1.1.0", TGL="28 Des 2026", el=document.getElementById("ver");
 const show=t=>{el.textContent="v"+V+" ("+TGL+")"+t};
 const cek=async()=>{
  try{
   const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"}); if(!r.ok) throw 0;
   const baru=(await r.json()).version;
   if(baru===V){show(" · terbaru ✓"); return}
   show(" · ada v"+baru+" ");
   const b=document.createElement("button"); b.type="button"; b.textContent="Muat ulang"; b.onclick=()=>location.reload(); el.append(b);
  }catch(e){show(" · belum bisa cek pembaruan")}
 };
 show(""); cek();
 document.addEventListener("visibilitychange",()=>{if(!document.hidden) cek()});
})();
