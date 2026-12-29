// Yetti Pir Ziyarat static-site checker. Run: node check.js
const fs = require("fs");
const path = require("path");
const root = __dirname;
let failures = 0;
function ok(cond, msg){ console.log((cond?"PASS":"FAIL")+"  "+msg); if(!cond) failures++; }

const dataSrc = fs.readFileSync(path.join(root,"assets/data.js"),"utf8");
const enrichSrc = fs.readFileSync(path.join(root,"assets/enrich.js"),"utf8");
const {SITE, I18N, ENRICH} = eval(dataSrc + "\n" + enrichSrc + "\n;({SITE, I18N, ENRICH})");
const langs = ["en","id","tr","ru","uz"];

ok(JSON.stringify(Object.keys(I18N).sort())===JSON.stringify([...langs].sort()), "five languages present: "+Object.keys(I18N).join(","));
ok(SITE.pirs.length===7, "seven pirs in data");
ok(SITE.packages.length===3, "three packages in data");

function keyPaths(obj, prefix, out){
  out = out || [];
  if (Array.isArray(obj)){
    out.push(prefix+"[len="+obj.length+"]");
    obj.forEach((v,i)=>{ if(v && typeof v==="object") keyPaths(v, prefix+"["+i+"]", out); });
  } else if (obj && typeof obj==="object"){
    Object.keys(obj).sort().forEach(k=>keyPaths(obj[k], prefix?prefix+"."+k:k, out));
  } else {
    out.push(prefix);
    if (typeof obj==="string" && obj.trim()==="") out.push(prefix+" EMPTY");
  }
  return out;
}
const base = keyPaths(I18N.en,"").sort().join("\n");
langs.slice(1).forEach(l=>{
  const kp = keyPaths(I18N[l],"").sort().join("\n");
  ok(kp===base, "dictionary keys match en: "+l+(kp===base?"":"\n"+kp.split("\n").filter(x=>!base.split("\n").includes(x)).join("\n")));
  ok(!kp.includes("EMPTY"), "no empty strings: "+l);
});
langs.forEach(l=>{
  ok(I18N[l].nav.length===8, "nav has 8 labels: "+l);
  ok(I18N[l].pirText.length===7, "seven pir texts: "+l);
  ok(I18N[l].packagesText.length===3, "three package texts: "+l);
  ok(I18N[l].wisdom.length>=8, "wisdom sayings >=8: "+l+" ("+I18N[l].wisdom.length+")");
  ok(I18N[l].intro.principles.length===11, "eleven principles: "+l);
});
SITE.pirs.forEach((p,i)=>{
  ok(typeof p.lat==="number" && typeof p.lng==="number", "pir "+(i+1)+" coordinates present");
  if (p.img) ok(p.img.includes("wikimedia.org") && !!p.credit, "pir "+(i+1)+" image is Commons with credit");
});
const allGallery = SITE.gallery.concat(ENRICH.galleryExtra);
ok(allGallery.length>=20, "gallery photos >=20 ("+allGallery.length+")");
allGallery.forEach((g,i)=>{
  ok(g.img.includes("wikimedia.org") && !!g.credit, "gallery "+i+" Commons image with credit");
});
const allText = ["index.html","assets/app.js","assets/data.js","assets/enrich.js","assets/style.css","README.md"]
  .map(f=>fs.existsSync(path.join(root,f))?fs.readFileSync(path.join(root,f),"utf8"):"").join("\n");
["index.html","assets/style.css","assets/data.js","assets/enrich.js","assets/app.js","README.md",".nojekyll"].forEach(f=>{
  ok(fs.existsSync(path.join(root,f)), "file exists: "+f);
});
ok(!/licence no\.|license no\.|licence number: \d|★|rating of \d|5 stars/i.test(allText), "no invented licence number or star rating");
ok(!/Sobir|Shukurov/i.test(allText), "no personal author name");
ok(allText.includes("$199") && allText.includes("$399"), "anchor prices $199 / $399 present");
ok(!fs.existsSync(path.join(root,".github")), "no .github workflow directory");

// --- enrichment invariants ---
const ebase = keyPaths(ENRICH.i18n.en,"").sort().join("\n");
langs.slice(1).forEach(l=>{
  const kp = keyPaths(ENRICH.i18n[l],"").sort().join("\n");
  ok(kp===ebase, "enrich dictionary keys match en: "+l);
  ok(!kp.includes("EMPTY"), "enrich no empty strings: "+l);
});
langs.forEach(l=>{
  const e = ENRICH.i18n[l];
  ok(e.pirExtra.length===7, "enrich seven pir extras: "+l);
  ok(e.pirExtra.every(p=>p.history.length===2 && p.works.length>80 && p.sayings.length>=2), "enrich pir history/works/sayings: "+l);
  ok(I18N[l].wisdom.length + e.wisdomExtra.length >= 25, "wisdom pool >=25: "+l+" ("+(I18N[l].wisdom.length+e.wisdomExtra.length)+")");
  ok(e.timeline.length===7, "timeline seven rows: "+l);
  ok(e.sources.length>=8, "sources listed: "+l);
});
let pirPhotoCount = 0;
SITE.pirs.forEach(p=>{
  const photos = ENRICH.photos[p.id] || [];
  pirPhotoCount += photos.length;
  photos.forEach((ph,i)=> ok(ph.img.includes("wikimedia.org") && !!ph.credit && /CC|Public domain/i.test(ph.credit), "pir photo credit "+p.id+" "+i));
});
ok(pirPhotoCount>=8, "pir-page photos >=8 ("+pirPhotoCount+")");
ok(!/three visits[^"]*(equal|equals)[^"]*hajj/i.test(allText.replace(/three visits[^"]*hajj[^"]*(not doctrine|folk belief)[^"]*/gi,"")), "no 3-visits-equals-Hajj doctrine claim");
const uzText = JSON.stringify(ENRICH.i18n.uz);
ok(!/o'|g'|sh|ch/i.test(uzText.replace(/shahizinda|chorminor/g,"")), "uzbek enrich latest orthography (no o'/g'/sh/ch)");
let total=0;
(function walk(d){ fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{
  const p=path.join(d,e.name);
  if(e.isDirectory()) walk(p); else total+=fs.statSync(p).size;
});})(root);
ok(total < 16*1024*1024, "total size under 16MiB: "+(total/1024).toFixed(1)+" KiB");
console.log(failures? "\n"+failures+" FAILURE(S)" : "\nALL CHECKS PASSED");
process.exit(failures?1:0);
