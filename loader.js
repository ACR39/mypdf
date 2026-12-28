(async()=>{
 const V="1.1.0";
 const url=p=>new URL(p+"?v="+V,document.baseURI).href;
 await new Promise((ok,er)=>{const t=document.createElement("script");t.src=url("lib/pdf-lib.js");t.onload=ok;t.onerror=()=>er(new Error("pdf-lib gagal dimuat"));document.head.append(t)});
 window.pdfjsLib=await import(url("lib/pdf.mjs"));
 pdfjsLib.GlobalWorkerOptions.workerSrc=url("lib/pdf.worker.mjs");
 window.__ocrLoad=(()=>{let p=null;return()=>p||(p=(async()=>{
  if(typeof DecompressionStream==="undefined") throw new Error("Peramban ini terlalu lama untuk OCR. Pakai Chrome, Edge, Firefox, atau Safari terbaru.");
  if(!WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]))) throw new Error("Peramban ini belum mendukung WebAssembly SIMD yang dibutuhkan OCR. Perbarui peramban.");
  const get=async p=>{const r=await fetch(url(p)); if(!r.ok) throw new Error("File OCR gagal diunduh ("+p+"). Periksa internet lalu coba lagi."); return r};
  const b64=async p=>{const u=new Uint8Array(await (await get(p)).arrayBuffer()); let t=""; for(let i=0;i<u.length;i+=32768) t+=String.fromCharCode.apply(null,u.subarray(i,i+32768)); return btoa(t)};
  const txt=async p=>await (await get(p)).text();
  const [tjs,wj,core,eng,ind]=await Promise.all([txt("ocr/tesseract.js"),txt("ocr/worker.js"),txt("ocr/core.js"),b64("ocr/eng.gzdata"),b64("ocr/ind.gzdata")]);
  const mod={exports:{}}; new Function("module","exports",tjs)(mod,mod.exports);
  const build=langs=>{
   const D={}; for(const l of langs) D[l]=l==="eng"?eng:ind;
   const pre="self.__D="+JSON.stringify(D)+";(()=>{const f=self.fetch.bind(self);const dec=async b=>{const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())};self.fetch=(u,...a)=>{const m=/\\/(\\w+)\\.traineddata$/.exec(String(u));if(m&&self.__D[m[1]])return dec(self.__D[m[1]]).then(x=>new Response(x));return f(u,...a)};const is=self.importScripts.bind(self);self.importScripts=(...u)=>{const r=u.filter(x=>x!=='https://core.local/core.js');if(r.length<u.length)self.__loadCore();if(r.length)is(...r)}})();\nself.__loadCore=function(){";
   return URL.createObjectURL(new Blob([pre,core,"\n;self.TesseractCore=TesseractCore;};\n",wj],{type:"text/javascript"}));
  };
  return {Tesseract:mod.exports,build};
 })().catch(e=>{p=null;throw e}))})();
 window.__start();
})().catch(e=>{const x=document.getElementById("libErr");x.hidden=false;x.textContent="Gagal menyiapkan library: "+(e&&e.message||e)});
