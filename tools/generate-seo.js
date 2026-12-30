// Generate static, indexable language pages for GitHub Pages.
// Run: node tools/generate-seo.js   (from site root)
// Pages carry real localized content + canonical/hreflang/OG/JSON-LD and link
// into the interactive app (../../?lang=xx#hash). Legacy hash URLs keep working.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const src = ["assets/data.js","assets/enrich.js","assets/chain.js","assets/redesign.js"]
  .map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n");
const {SITE,I18N,ENRICH,CHAIN,REDESIGN,SITE_BASE} = eval(src+"\n;({SITE,I18N,ENRICH,CHAIN,REDESIGN,SITE_BASE})");
const langs = ["en","id","tr","ru","uz"];
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const trunc = (s,n)=>{ s=String(s).replace(/\s+/g," "); return s.length>n ? s.slice(0,n-1).trim()+"…" : s; };
const pkgSlugs = ["seven-pirs-one-day","seven-pirs-three-days","full-ziyarat","golden-chain-10-days"];
const tier2 = CHAIN.tier2;
const shrineSlug = {ghijduvani:"abdulkhaliq-ghijduvani",riwgari:"arif-riwgari",faghnawi:"mahmud-anjir-faghnawi",ramitani:"ali-ramitani",sammasi:"muhammad-baba-sammasi",kulal:"amir-kulal",naqshband:"bahauddin-naqshband",attar:"alauddin-attar",ahrar:"khoja-ahrar",zohid:"muhammad-zohid",darvesh:"darvesh-muhammad",imkanagiy:"khojagi-imkanagiy",parsa:"muhammad-parsa",chorbakr:"chor-bakr",dahbed:"makhdumi-azam-dahbed",sufiolloyor:"sufi-olloyor"};
const slugOf = id => shrineSlug[id] || id;

function page(lang, slug, title, desc, bodyHtml, jsonld, appHash, ogImage){
  const url = SITE_BASE + lang + "/" + (slug ? slug + "/" : "");
  const depth = slug ? slug.split("/").length + 1 : 1;
  const up = "../".repeat(depth);
  const alternates = langs.map(l =>
    `<link rel="alternate" hreflang="${l}" href="${SITE_BASE}${l}/${slug?slug+"/":""}">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE_BASE}en/${slug?slug+"/":""}">`;
  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Yetti Pir Ziyarat</title>
<meta name="description" content="${esc(trunc(desc,180))}">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:title" content="${esc(title)} — Yetti Pir Ziyarat">
<meta property="og:description" content="${esc(trunc(desc,180))}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage||SITE.pirs[6].img}">
<link rel="preconnect" href="https://thumb.wikimedia.org">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${up}assets/style.css">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
<header class="site-header"><div class="header-inner">
<a class="brand" href="${up}?lang=${lang}#home"><span class="brand-mark" aria-hidden="true">✦</span> Yetti Pir Ziyarat</a>
<nav class="lang-switch" aria-label="Language">${langs.map(l=>`<a class="btn btn-ghost dark" style="padding:8px 12px;min-height:44px" aria-current="${l===lang?"true":"false"}" href="${SITE_BASE}${l}/${slug?slug+"/":""}">${l.toUpperCase()}</a>`).join("")}</nav>
</div></header>
<main><section class="page-section visible">
${bodyHtml}
<p class="center"><a class="btn btn-primary" href="${up}?lang=${lang}#${appHash}">${esc(REDESIGN[lang].ctaPlan2)}</a></p>
</section></main>
<footer class="site-footer"><nav class="footer-nav">${[["",REDESIGN[lang].navGroups[0][0]],["seven-pirs/",I18N[lang].ui.pirsTitle],["golden-chain/",CHAIN.i18n[lang].labels.beyondTitle],["map/",I18N[lang].ui.mapTitle],["tours/",I18N[lang].ui.packagesTitle],["about/",I18N[lang].about.title],["contact/",I18N[lang].ui.enquireTitle]].map(x=>`<a href="${up}${lang}/${x[0]}">${esc(x[1])}</a>`).join("")}</nav><p>${esc(I18N[lang].ui.footerText)}</p><p>${esc(I18N[lang].ui.footerCredits)}</p></footer>
</body>
</html>
`;
  const dir = path.join(root, lang, slug);
  fs.mkdirSync(dir, {recursive:true});
  fs.writeFileSync(path.join(dir,"index.html"), html);
  return url;
}

const urls = [SITE_BASE];
for (const lang of langs){
  const d = I18N[lang], e = ENRICH.i18n[lang], R = REDESIGN[lang];
  const crumb = (name,slug)=>({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
    {"@type":"ListItem","position":1,"name":"Yetti Pir Ziyarat","item":SITE_BASE+lang+"/"},
    {"@type":"ListItem","position":2,"name":name,"item":SITE_BASE+lang+"/"+slug+"/"}]});
  // home
  urls.push(page(lang,"",d.ui.heroTitle,R.introText,
    `<div class="prose"><h1 class="section-title">${esc(d.ui.heroTitle)}</h1><p class="center"><i>${esc(d.ui.heroMotto)}</i></p><p>${esc(R.introText)}</p><h2 class="section-title">${esc(R.meetTitle)}</h2><ol>${d.pirText.slice(0,7).map((p,i)=>`<li><a href="shrines/${slugOf(SITE.pirs[i].id)}/">${esc(p.name)}</a> — ${esc(p.place)}</li>`).join("")}</ol></div>`,
    {"@context":"https://schema.org","@type":"WebSite","name":"Yetti Pir Ziyarat","url":SITE_BASE+lang+"/","inLanguage":lang},"home"));
  // sections
  const sections = [
    ["seven-pirs", d.ui.pirsTitle, d.ui.pirsLede,
      `<h1 class="section-title">${esc(d.ui.pirsTitle)}</h1><p class="section-lede">${esc(d.ui.pirsLede)}</p><ol class="route-list">${d.pirText.slice(0,7).map((p,i)=>`<li><a href="../shrines/${slugOf(SITE.pirs[i].id)}/"><span class="pir-num">${i+1}</span><span>${esc(p.name)}<span class="place">${esc(p.place)} · ${esc(p.century)}</span></span></a></li>`).join("")}</ol>`,"pirs"],
    ["history", d.intro.title, d.intro.paras[0],
      `<div class="prose"><h1 class="section-title">${esc(d.intro.title)}</h1>${d.intro.paras.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="note">${esc(R.lineageNote)}</p></div>`,"intro"],
    ["golden-chain", CHAIN.i18n[lang].labels.beyondTitle, CHAIN.i18n[lang].labels.beyondLede,
      `<h1 class="section-title">${esc(CHAIN.i18n[lang].labels.beyondTitle)}</h1><p class="section-lede">${esc(CHAIN.i18n[lang].labels.beyondLede)}</p><p class="note center-note">${esc(CHAIN.i18n[lang].labels.countNote)}</p><ol class="route-list">${d.pirText.slice(7,12).map((p,j)=>`<li><a href="../shrines/${slugOf(SITE.pirs[j+7].id)}/"><span class="pir-num">${j+8}</span><span>${esc(p.name)}<span class="place">${esc(p.place)}</span></span></a></li>`).join("")}</ol>`,"chain"],
    ["map", d.ui.mapTitle, d.ui.mapLede,
      `<div class="prose"><h1 class="section-title">${esc(d.ui.mapTitle)}</h1><p>${esc(d.ui.mapLede)}</p><p>${esc(R.schematic)}</p><ol>${d.pirText.slice(0,7).map((p,i)=>`<li><a href="../shrines/${slugOf(SITE.pirs[i].id)}/">${esc(p.name)}</a> — ${esc(p.place)}</li>`).join("")}</ol></div>`,"map"],
    ["tours", d.ui.packagesTitle, d.ui.packagesLede,
      `<h1 class="section-title">${esc(d.ui.packagesTitle)}</h1><p class="section-lede">${esc(d.ui.packagesLede)}</p><div class="cards">${d.packagesText.map((p,i)=>`<div class="card"><h3><a href="${pkgSlugs[i]}/">${esc(p.name)}</a></h3><p class="price">${esc(p.priceRows[0][1])}</p><p class="price-basis">${esc(p.priceRows[0][0])} · ${esc(d.ui.indicative)}</p><p>${esc(p.tagline)}</p></div>`).join("")}</div>`,"packages"],
    ["practical-information", d.practical.title, d.practical.paras[0],
      `<div class="prose"><h1 class="section-title">${esc(d.practical.title)}</h1>${d.practical.paras.map(p=>`<p>${esc(p)}</p>`).join("")}</div>`,"practical"],
    ["gallery", d.ui.galleryTitle, d.ui.galleryLede,
      `<div class="prose"><h1 class="section-title">${esc(d.ui.galleryTitle)}</h1><p>${esc(d.ui.galleryLede)}</p></div>`,"gallery"],
    ["about", d.about.title, d.about.paras[0],
      `<div class="prose"><h1 class="section-title">${esc(d.about.title)}</h1>${d.about.paras.map(p=>`<p>${esc(p)}</p>`).join("")}<h2 class="section-title">${esc(e.labels.sources)}</h2><ul class="sources">${e.sources.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`,"about"],
    ["contact", d.ui.enquireTitle, R.contactText,
      `<div class="prose"><h1 class="section-title">${esc(d.ui.enquireTitle)}</h1><p>${esc(R.contactText)}</p><p class="note">${esc(R.honestNote)}</p></div>`,"enquire"],
  ];
  for (const [slug,title,desc,body,hash] of sections)
    urls.push(page(lang,slug,title,desc,body,crumb(title,slug),hash));
  // shrines 1-12
  SITE.pirs.forEach((p,i)=>{
    const pt=d.pirText[i], ex=e.pirExtra[i];
    const body=`<div class="prose"><h1 class="section-title">${i+1}. ${esc(pt.name)}</h1>`+
      (p.img?`<div class="pir-hero"><img src="${p.img}" alt="${esc(pt.name)}" width="960" height="640" fetchpriority="high"></div><p class="center"><small>${esc(p.credit)}</small></p>`:"")+
      `<div class="pir-meta"><span>${esc(pt.place)}</span><span>${esc(pt.century)}</span></div>`+
      `<p>${esc(pt.bio)}</p><h2>${esc(e.labels.history)}</h2>${ex.history.map(h=>`<p>${esc(h)}</p>`).join("")}`+
      `<h2>${esc(e.labels.works)}</h2><p>${esc(ex.works)}</p>`+
      `<h2>${esc(d.ui.shrineToday)}</h2><p>${esc(pt.shrine)}</p>`+
      `<p><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}">${esc(R.googleMaps)}</a> · <a target="_blank" rel="noopener" href="https://yandex.com/maps/?rtext=~${p.lat},${p.lng}&rtt=auto">${esc(R.yandexMaps)}</a></p></div>`;
    urls.push(page(lang,"shrines/"+slugOf(p.id),pt.name,pt.bio,body,
      {"@context":"https://schema.org","@type":"TouristAttraction","name":pt.name,
       "description":trunc(pt.bio,300),"url":SITE_BASE+lang+"/shrines/"+slugOf(p.id)+"/",
       "geo":{"@type":"GeoCoordinates","latitude":p.lat,"longitude":p.lng},
       ...(p.img?{"image":p.img}:{})},"pir-"+p.id,p.img));
  });
  // tier2
  tier2.shrines.forEach((p,i)=>{
    const pt=tier2.i18n[lang].items[i];
    const body=`<div class="prose"><h1 class="section-title">${esc(pt.name)}</h1>`+
      (p.img?`<div class="pir-hero"><img src="${p.img}" alt="${esc(pt.name)}" width="960" height="640" fetchpriority="high"></div><p class="center"><small>${esc(p.credit)}</small></p>`:"")+
      `<div class="pir-meta"><span>${esc(pt.place)}</span><span>${esc(pt.century)}</span></div>`+
      `<p>${esc(pt.bio)}</p><h2>${esc(e.labels.history)}</h2><p>${esc(pt.history)}</p>`+
      `<h2>${esc(d.ui.shrineToday)}</h2><p>${esc(pt.shrine)}</p></div>`;
    urls.push(page(lang,"shrines/"+slugOf(p.id),pt.name,pt.bio,body,
      {"@context":"https://schema.org","@type":"TouristAttraction","name":pt.name,
       "description":trunc(pt.bio,300),"url":SITE_BASE+lang+"/shrines/"+slugOf(p.id)+"/",
       "geo":{"@type":"GeoCoordinates","latitude":p.lat,"longitude":p.lng},
       ...(p.img?{"image":p.img}:{})},"more-"+p.id,p.img));
  });
  // packages
  d.packagesText.forEach((p,i)=>{
    const body=`<div class="prose"><h1 class="section-title">${esc(p.name)}</h1><p class="center">${esc(p.tagline)}</p>`+
      `<table class="prices"><tr><th>${esc(d.ui.groupSize)}</th><th>${esc(d.ui.indicative)}</th></tr>${p.priceRows.map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join("")}</table>`+
      `<ol>${p.days.map(day=>`<li>${esc(day)}</li>`).join("")}</ol>`+
      `<p><b>${esc(d.ui.included)}:</b> ${p.included.map(esc).join("; ")}</p>`+
      `<p><b>${esc(d.ui.excluded)}:</b> ${p.excluded.map(esc).join("; ")}</p></div>`;
    urls.push(page(lang,"tours/"+pkgSlugs[i],p.name,p.tagline,body,
      {"@context":"https://schema.org","@type":"TouristTrip","name":p.name,
       "description":trunc(p.tagline,300),"url":SITE_BASE+lang+"/tours/"+pkgSlugs[i]+"/"},"packages"));
  });
}
// sitemap + robots + 404
const today="2026-12-30";
fs.writeFileSync(path.join(root,"sitemap.xml"),
`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`+
urls.map(u=>`  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")+"\n</urlset>\n");
fs.writeFileSync(path.join(root,"robots.txt"),
`User-agent: *\nAllow: /\nSitemap: ${SITE_BASE}sitemap.xml\n`);
fs.writeFileSync(path.join(root,"404.html"),
`<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Page not found — Yetti Pir Ziyarat</title><link rel="stylesheet" href="/7pirziyarat/assets/style.css"></head>\n<body><main><section class="page-section visible"><div class="prose center"><h1 class="section-title">Page not found</h1><p>The page you are looking for has moved or does not exist.</p><p><a class="btn btn-primary" href="/7pirziyarat/">Yetti Pir Ziyarat — home</a></p></div></section></main></body></html>\n`);
console.log("generated",urls.length,"urls");
