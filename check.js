// Yetti Pir Ziyarat static-site checker. Run: node check.js
const fs = require("fs");
const path = require("path");
const root = __dirname;
let failures = 0;
function ok(cond, msg){ console.log((cond?"PASS":"FAIL")+"  "+msg); if(!cond) failures++; }

const dataSrc = fs.readFileSync(path.join(root,"assets/data.js"),"utf8");
const enrichSrc = fs.readFileSync(path.join(root,"assets/enrich.js"),"utf8");
const chainSrc = fs.readFileSync(path.join(root,"assets/chain.js"),"utf8");
const {SITE, I18N, ENRICH, CHAIN} = eval(dataSrc + "\n" + enrichSrc + "\n" + chainSrc + "\n;({SITE, I18N, ENRICH, CHAIN})");
const langs = ["en","id","tr","ru","uz"];

ok(JSON.stringify(Object.keys(I18N).sort())===JSON.stringify([...langs].sort()), "five languages present: "+Object.keys(I18N).join(","));
ok(SITE.pirs.length===12, "twelve Golden Chain shrines in data");
ok(SITE.packages.length===4, "four packages in data");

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
  ok(I18N[l].pirText.length===12, "twelve shrine texts: "+l);
  ok(I18N[l].packagesText.length===4, "four package texts: "+l);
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
const allText = ["index.html","assets/app.js","assets/data.js","assets/enrich.js","assets/chain.js","assets/style.css","README.md"]
  .map(f=>fs.existsSync(path.join(root,f))?fs.readFileSync(path.join(root,f),"utf8"):"").join("\n");
["index.html","assets/style.css","assets/data.js","assets/enrich.js","assets/chain.js","assets/app.js","README.md",".nojekyll"].forEach(f=>{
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
  ok(e.pirExtra.length===12, "enrich twelve shrine extras: "+l);
  ok(e.pirExtra.every(p=>p.history.length===2 && p.works.length>80), "enrich shrine history/works: "+l);
  ok(e.pirExtra.slice(0,7).every(p=>p.sayings.length>=2), "seven pirs sayings: "+l);
  ok(I18N[l].wisdom.length + e.wisdomExtra.length >= 32, "wisdom pool >=32: "+l+" ("+(I18N[l].wisdom.length+e.wisdomExtra.length)+")");
  ok(e.timeline.length===13, "timeline 12 shrines + Charkhi gap: "+l);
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
ok(!/o'|g'|sh|ch/i.test(uzText.replace(/shahizinda|chorminor|darvesh|Charkhi|Ya'qub/g,"")), "uzbek enrich latest orthography (no o'/g'/sh/ch)");
const uzChain = JSON.stringify(CHAIN.i18n.uz).replace(/"shrine"|"prevShrine"|"nextShrine"|darvesh|Khwaja|Charkhi|Ya'qub/g,"");
ok(!/o'|g'|sh|ch/i.test(uzChain), "uzbek chain latest orthography");
// --- Golden Chain + tier-2 invariants ---
ok(CHAIN.shrines.length===5, "five extra Golden Chain shrines");
CHAIN.shrines.forEach((p,i)=>{
  ok(typeof p.lat==="number" && typeof p.lng==="number" && typeof p.approx==="boolean", "chain shrine "+(i+8)+" coordinates + precision flag");
  if (p.img) ok(p.img.includes("wikimedia.org") && !!p.credit, "chain shrine "+(i+8)+" Commons photo with credit");
  else ok(!!p.photoSource, "chain shrine "+(i+8)+" medallion + source link");
});
langs.forEach(l=>{
  const c=CHAIN.i18n[l];
  ok(c.pirText.length===5 && c.pirExtra.length===5 && c.timelineExtra.length===6, "chain texts/extras/timeline: "+l);
  ok(c.labels.countNote.includes("13") && c.labels.countNote.length>200, "12 vs 13 count note: "+l);
  ok(!!c.packageText && c.packageText.days.length===10, "golden chain package 10 days: "+l);
});
ok(allText.includes("$1,199") || allText.includes("1 199"), "golden chain indicative price present");
if (CHAIN.tier2){
  ok(CHAIN.tier2.shrines.length>=3, "tier-2 shrines >=3 ("+CHAIN.tier2.shrines.length+")");
  CHAIN.tier2.shrines.forEach((p,i)=>{
    ok(typeof p.lat==="number" && typeof p.approx==="boolean", "tier-2 "+p.id+" coordinates + precision flag");
    if (p.img) ok(p.img.includes("wikimedia.org") && !!p.credit, "tier-2 "+p.id+" Commons photo with credit");
    else ok(!!p.photoSource, "tier-2 "+p.id+" medallion + source link");
  });
  langs.forEach(l=> ok(CHAIN.tier2.i18n[l].items.length===CHAIN.tier2.shrines.length, "tier-2 items: "+l));
}
let total=0;
(function walk(d){ fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{
  const p=path.join(d,e.name);
  if(e.isDirectory()) walk(p); else total+=fs.statSync(p).size;
});})(root);
ok(total < 16*1024*1024, "total size under 16MiB: "+(total/1024).toFixed(1)+" KiB");
console.log(failures? "\n"+failures+" FAILURE(S)" : "\nALL CHECKS PASSED");
process.exit(failures?1:0);
