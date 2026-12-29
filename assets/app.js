(function(){
"use strict";
var lang = localStorage.getItem("ypz-lang") || "en";
if (!I18N[lang]) lang = "en";
if (typeof ENRICH!=="undefined") SITE.gallery = SITE.gallery.concat(ENRICH.galleryExtra);
function enrich(){ return ENRICH.i18n[lang]; }
function allWisdom(){ return t().wisdom.concat(enrich().wisdomExtra); }
var wisdomIdx = Math.floor(Math.random()*28);
var lastWisdom = wisdomIdx;
var map = null, mapMarkers = [];
var sections = ["home","intro","pirs","packages","guide","practical","about","enquire"];
var galleryFilter = "all";

function t(){ return I18N[lang]; }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function $(id){ return document.getElementById(id); }

function pirImg(p, i, alt){
  if (p.img) return '<img src="'+p.img+'" alt="'+esc(alt)+'" loading="lazy">';
  return '<div class="medallion" role="img" aria-label="'+esc(alt)+'">✦</div>';
}

function renderNav(){
  var nav = $("mainNav");
  nav.innerHTML = sections.map(function(s,i){
    return '<a href="#'+s+'" data-section="'+s+'">'+esc(t().nav[i])+'</a>';
  }).join("");
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    b.classList.toggle("active", b.dataset.lang===lang);
  });
  document.documentElement.lang = lang==="id" ? "id" : lang;
}

function renderHome(){
  var u = t().ui;
  $("heroTitle").textContent = u.heroTitle;
  $("heroSub").textContent = u.heroSub;
  $("heroMotto").textContent = u.heroMotto;
  $("heroCta1").textContent = u.ctaPlan;
  $("heroCta2").textContent = u.ctaPirs;
  $("wisdomLabel").textContent = u.wisdomLabel;
  $("wisdomBtn").textContent = u.wisdomAnother;
  renderWisdom();
  $("mapTitle").textContent = u.mapTitle;
  $("mapLede").textContent = u.mapLede;
  $("mapLegend").innerHTML =
    '<span>● '+esc(u.legendPir)+'</span><span>● '+esc(u.legendTown)+'</span><span>— '+esc(u.legendRoute)+'</span>';
  $("routeLegs").innerHTML = SITE.legs.map(function(leg,i){
    return '<span>'+(i+1)+' → '+(i+2)+': ~'+leg.km+' km · ~'+leg.min+' min</span>';
  }).join("");
  $("homePackagesTitle").textContent = u.homePackagesTitle;
  $("homePackages").innerHTML = t().packagesText.map(function(p,i){
    return '<div class="card"><h3>'+esc(p.name)+'</h3><p class="price">'+esc(p.priceRows[0][1])+'</p><p>'+esc(p.tagline)+'</p><p class="center"><a class="btn btn-ghost dark" href="#packages">'+esc(u.visitPir)+'</a></p></div>';
  }).join("");
  $("whyTitle").textContent = u.whyTitle;
  $("whyCards").innerHTML = u.why.map(function(w){
    return '<div class="card"><h3>'+esc(w[0])+'</h3><p>'+esc(w[1])+'</p></div>';
  }).join("");
  $("departuresTitle").textContent = u.departuresTitle;
  $("departuresText").textContent = u.departuresText;
  $("departuresCta").textContent = u.departuresCta;
  $("stripTitle").textContent = u.stripTitle;
  $("stripCta").textContent = u.stripCta;
  $("photoStrip").innerHTML = SITE.gallery.slice(0,8).map(function(g,gi){
    var cap = galleryCaption(g);
    return '<figure data-gallery="'+gi+'"><img src="'+g.img+'" alt="'+esc(cap)+'" loading="lazy"><figcaption>'+esc(cap)+'<br>'+esc(g.credit)+'</figcaption></figure>';
  }).join("");
  document.querySelectorAll("#photoStrip figure").forEach(function(f){
    f.addEventListener("click",function(){ openLightbox(SITE.gallery[+f.dataset.gallery]); });
  });
}

function renderWisdom(){
  var w = allWisdom()[wisdomIdx % allWisdom().length];
  $("wisdomText").textContent = "“"+w.text+"”";
  $("wisdomAttr").textContent = "— "+w.attr;
}
$("wisdomBtn").addEventListener("click",function(){
  var n;
  do { n = Math.floor(Math.random()*allWisdom().length); } while (n===lastWisdom);
  wisdomIdx = n; lastWisdom = n; renderWisdom();
});

function initMap(){
  if (map || typeof L==="undefined") return;
  $("map").innerHTML = "";
  map = L.map("map",{scrollWheelZoom:false, tap:true});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom:18
  }).addTo(map);
  var pts = SITE.pirs.map(function(p){ return [p.lat,p.lng]; });
  L.polyline(pts,{color:"#0f4c4c",weight:3,dashArray:"6 6"}).addTo(map);
  renderMarkers();
  map.fitBounds(L.latLngBounds(pts.concat([[SITE.bukhara.lat,SITE.bukhara.lng]])).pad(0.12));
}
function renderMarkers(){
  if (!map) return;
  mapMarkers.forEach(function(m){ map.removeLayer(m); });
  mapMarkers = [];
  SITE.pirs.forEach(function(p,i){
    var icon = L.divIcon({className:"", html:'<div class="pin-num">'+(i+1)+'</div>', iconSize:[28,28], iconAnchor:[14,14]});
    var m = L.marker([p.lat,p.lng],{icon:icon}).addTo(map);
    m.bindPopup("<b>"+(i+1)+". "+esc(t().pirText[i].name)+"</b><br>"+esc(t().pirText[i].place)+
      (p.approx ? "<br><i>"+esc(t().ui.approxNote)+"</i>" : ""));
    m.on("click",function(){ location.hash = "#pir-"+p.id; });
    mapMarkers.push(m);
  });
  var townIcon = L.divIcon({className:"", html:'<div class="pin-num pin-town">✦</div>', iconSize:[28,28], iconAnchor:[14,14]});
  var tm = L.marker([SITE.bukhara.lat,SITE.bukhara.lng],{icon:townIcon}).addTo(map);
  tm.bindPopup("<b>"+esc(t().ui.legendTown)+"</b>");
  mapMarkers.push(tm);
}

function proseSection(id, data, extra){
  $(id).innerHTML = '<div class="prose"><h2 class="section-title">'+esc(data.title)+'</h2>'+
    data.paras.map(function(p){ return "<p>"+esc(p)+"</p>"; }).join("") + (extra||"") + "</div>";
}

function renderIntro(){
  var d = t().intro;
  var extra = '<h2 class="section-title">'+esc(d.principlesTitle)+'</h2><div class="principles">'+
    d.principles.map(function(p,i){ return '<div class="principle"><b>'+(i+1)+'. '+esc(p[0])+'</b><br>'+esc(p[1])+'</div>'; }).join("")+
    '</div><p class="section-lede">'+esc(d.principlesNote)+'</p>'+
    '<h2 class="section-title">'+esc(enrich().labels.timeline)+'</h2><div class="timeline">'+
    enrich().timeline.map(function(r,i){ return '<div class="timeline-row"><span class="tl-when">'+esc(r[0])+'</span><span><a href="#pir-'+SITE.pirs[i].id+'"><b>'+esc(r[1])+'</b></a> — '+esc(r[2])+'<br><small>'+esc(r[3])+'</small></span></div>'; }).join("")+
    '</div><p class="note">'+esc(enrich().labels.timelineNote)+'</p>';
  proseSection("intro", d, extra);
}

function renderPirs(){
  var u = t().ui;
  $("pirs").innerHTML = '<h2 class="section-title">'+esc(u.pirsTitle)+'</h2><p class="section-lede">'+esc(u.pirsLede)+'</p><div class="pir-grid">'+
    SITE.pirs.map(function(p,i){
      var pt = t().pirText[i];
      return '<div class="pir-card">'+pirImg(p,i,pt.name)+
        '<h3><span class="pir-num">'+(i+1)+'</span> '+esc(pt.name)+'</h3>'+
        '<div class="place">'+esc(pt.place)+' · '+esc(pt.century)+'</div>'+
        '<p><a class="btn btn-ghost dark" href="#pir-'+p.id+'">'+esc(u.visitPir)+'</a></p></div>';
    }).join("")+"</div>";
}

function pirPhotos(p,idx){
  var photos = (ENRICH.photos[p.id]||[]);
  if (!photos.length) return "";
  return '<h3>'+esc(enrich().labels.photos)+'</h3><div class="gallery-grid pir-photos">'+
    photos.map(function(ph){
      var cap = t().pirText[idx].name+" — "+t().pirText[idx].place;
      return '<figure><img src="'+ph.img+'" alt="'+esc(cap)+'" loading="lazy"><figcaption>'+esc(cap)+"<br>"+esc(ph.credit)+"</figcaption></figure>";
    }).join("")+"</div>";
}
function renderPirDetail(idx){
  var u = t().ui, p = SITE.pirs[idx], pt = t().pirText[idx];
  var prev = idx>0 ? SITE.pirs[idx-1] : null, next = idx<6 ? SITE.pirs[idx+1] : null;
  var html = '<div class="prose"><p><a href="#pirs">'+esc(u.backToPirs)+'</a></p>'+
    '<h2 class="section-title">'+(idx+1)+'. '+esc(pt.name)+'</h2>'+
    '<div class="pir-hero">'+pirImg(p,idx,pt.name)+'</div>'+
    (p.img ? '<p class="center"><small>'+esc(pt.name)+' — '+esc(p.credit)+'</small></p>'
           : '<p class="center"><small>'+esc(u.noPhoto)+
             (p.photoSource ? ' <a target="_blank" rel="noopener" href="'+p.photoSource+'">'+
               esc({en:"View a photo of the mausoleum at its source",id:"Lihat foto makam di sumbernya",tr:"Türbenin fotoğrafını kaynağında görün",ru:"Посмотреть фото мавзолея у источника",uz:"Maqbara suratini manbada köriş"}[lang]||"View photo at source")+'</a>' : "")+
             '</small></p>')+
    '<div class="pir-meta"><span>'+esc(pt.place)+'</span><span>'+esc(pt.century)+'</span>'+
    '<span>~'+p.distKm+' km '+esc(u.distFromBukhara)+'</span>'+
    (prev?'<span>'+esc(u.teacher)+': <a href="#pir-'+prev.id+'">'+esc(t().pirText[idx-1].name)+'</a></span>':"")+
    (next?'<span>'+esc(u.successor)+': <a href="#pir-'+next.id+'">'+esc(t().pirText[idx+1].name)+'</a></span>':"")+
    '</div><p>'+esc(pt.bio)+'</p>'+
    '<h3>'+esc(enrich().labels.history)+'</h3>'+enrich().pirExtra[idx].history.map(function(h){return '<p>'+esc(h)+'</p>';}).join("")+
    '<h3>'+esc(enrich().labels.works)+'</h3><p>'+esc(enrich().pirExtra[idx].works)+'</p>'+
    '<h3>'+esc(enrich().labels.sayings)+'</h3>'+enrich().pirExtra[idx].sayings.map(function(sy){return '<blockquote class="saying">“'+esc(sy.text)+'”<footer>'+esc(sy.note)+'</footer></blockquote>';}).join("")+
    pirPhotos(p,idx)+
    '<h3>'+esc(u.shrineToday)+'</h3><p>'+esc(pt.shrine)+'</p>'+
    '<h3>'+esc(u.ziyaratHere)+' · '+esc(u.adab)+'</h3><p>'+esc(t().guide.paras[1])+'</p>'+
    '<h3>'+esc(u.packagesIncluding)+'</h3><ul>'+
    t().packagesText.map(function(pk){ return '<li><a href="#packages">'+esc(pk.name)+'</a> — '+esc(pk.priceRows[0][1])+'</li>'; }).join("")+
    '</ul><p><a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+p.lat+','+p.lng+'">'+esc(u.openMaps)+'</a></p>'+
    '<div class="prev-next">'+
    (prev?'<a href="#pir-'+prev.id+'">← '+esc(t().pirText[idx-1].name)+'</a>':"<span></span>")+
    (next?'<a href="#pir-'+next.id+'">'+esc(t().pirText[idx+1].name)+' →</a>':"<span></span>")+
    "</div></div>";
  $("pir-detail").innerHTML = html;
}

function renderPackages(){
  var u = t().ui;
  var html = '<h2 class="section-title">'+esc(u.packagesTitle)+'</h2><p class="section-lede">'+esc(u.packagesLede)+'</p>';
  html += t().packagesText.map(function(p){
    return '<div class="card" style="margin-bottom:18px"><h3>'+esc(p.name)+'</h3><p class="center">'+esc(p.tagline)+'</p>'+
      '<table class="prices"><tr><th>'+esc(u.groupSize)+'</th><th>'+esc(u.indicative)+'</th></tr>'+
      p.priceRows.map(function(r){ return "<tr><td>"+esc(r[0])+"</td><td><b>"+esc(r[1])+"</b></td></tr>"; }).join("")+"</table>"+
      "<ol>"+p.days.map(function(d){ return "<li>"+esc(d)+"</li>"; }).join("")+"</ol>"+
      "<p><b>"+esc(u.included)+":</b> "+p.included.map(esc).join("; ")+"</p>"+
      "<p><b>"+esc(u.excluded)+":</b> "+p.excluded.map(esc).join("; ")+"</p></div>";
  }).join("");
  html += '<div class="prose"><p class="note">'+esc(u.hotelNote)+"<br>"+esc(u.guideLang)+"</p>"+
    '<h2 class="section-title">'+esc(u.bookingTitle)+'</h2><ol>'+
    u.bookingSteps.map(function(s){ return "<li>"+esc(s)+"</li>"; }).join("")+"</ol>"+
    '<p class="note">'+esc(u.termsNote)+"</p>"+
    '<h2 class="section-title">'+esc(u.departuresTitle)+'</h2><p>'+esc(u.departuresText)+'</p>'+
    '<p class="center"><a class="btn btn-primary" href="#enquire">'+esc(u.departuresCta)+"</a></p></div>";
  $("packages").innerHTML = html;
}

function galleryCaption(g){
  if (typeof g.pir==="number") return t().pirText[g.pir].name+" — "+t().pirText[g.pir].place;
  return t().ui.places[g.place] || enrich().placesExtra[g.place] || g.place;
}
function renderGallery(){
  var u = t().ui;
  var filters = ["all","pirs","bukhara","samarkand"];
  var items = SITE.gallery.filter(function(g){ return galleryFilter==="all" || g.cat===galleryFilter; });
  var medallions = "";
  if (galleryFilter==="all" || galleryFilter==="pirs"){
    medallions = SITE.pirs.map(function(p,i){
      if (p.img) return "";
      return '<figure><div class="medallion" role="img" aria-label="'+esc(t().pirText[i].name)+'">✦</div><figcaption>'+
        esc(t().pirText[i].name)+" — "+esc(t().pirText[i].place)+"<br>"+esc(u.noPhoto)+"</figcaption></figure>";
    }).join("");
  }
  $("gallery").innerHTML = '<h2 class="section-title">'+esc(u.galleryTitle)+'</h2><p class="section-lede">'+esc(u.galleryLede)+'</p>'+
    '<div class="gallery-filters">'+filters.map(function(f){
      return '<button data-filter="'+f+'" class="'+(galleryFilter===f?"active":"")+'">'+esc(u.filters[f])+"</button>";
    }).join("")+'</div><div class="gallery-grid">'+
    items.map(function(g){
      var gi = SITE.gallery.indexOf(g), cap = galleryCaption(g);
      return '<figure data-gallery="'+gi+'"><img src="'+g.img+'" alt="'+esc(cap)+'" loading="lazy"><figcaption>'+esc(cap)+"<br>"+esc(g.credit)+"</figcaption></figure>";
    }).join("")+medallions+"</div>";
  document.querySelectorAll(".gallery-filters button").forEach(function(b){
    b.addEventListener("click",function(){ galleryFilter=b.dataset.filter; renderGallery(); });
  });
  document.querySelectorAll("#gallery figure[data-gallery]").forEach(function(f){
    f.addEventListener("click",function(){ openLightbox(SITE.gallery[+f.dataset.gallery]); });
  });
}
function openLightbox(g){
  var cap = galleryCaption(g);
  $("lightboxImg").src = g.img;
  $("lightboxImg").alt = cap;
  $("lightboxCap").textContent = cap+" — "+g.credit;
  $("lightbox").hidden = false;
}
$("lightboxClose").addEventListener("click",function(){ $("lightbox").hidden=true; });
$("lightbox").addEventListener("click",function(e){ if(e.target===this) this.hidden=true; });

function renderAbout(){
  var d = t().about;
  var extra = '<h2 class="section-title">'+esc(d.faqTitle)+"</h2>"+
    d.faq.map(function(f){ return "<h3>"+esc(f[0])+"</h3><p>"+esc(f[1])+"</p>"; }).join("")+
    '<h2 class="section-title">'+esc(enrich().labels.sources)+'</h2><p>'+esc(enrich().labels.sourcesNote)+'</p><ul class="sources">'+
    enrich().sources.map(function(src){ return '<li>'+esc(src)+'</li>'; }).join("")+'</ul>'+
    '<p class="note">'+esc(t().ui.contactPending)+"</p>";
  proseSection("about", d, extra);
}

function renderEnquire(){
  var u = t().ui;
  $("enquire").innerHTML = '<h2 class="section-title">'+esc(u.enquireTitle)+'</h2><p class="section-lede">'+esc(u.enquireLede)+'</p>'+
    '<form class="enquiry" id="enquiryForm" novalidate>'+
    field("name",u.fName,"text",true)+field("country",u.fCountry,"text",true)+
    field("contact",u.fContact,"text",true)+
    '<label for="f-package">'+esc(u.fPackage)+' <span class="req">*</span></label><select id="f-package" required>'+
      t().packagesText.map(function(p){ return "<option>"+esc(p.name)+"</option>"; }).join("")+
      "<option>"+esc(u.departuresTitle)+"</option></select>"+
    field("dates",u.fDates,"text",false)+field("group",u.fGroup,"number",true)+
    '<label for="f-message">'+esc(u.fMessage)+'</label><textarea id="f-message" rows="4"></textarea>'+
    '<p class="form-error" id="formError"></p>'+
    '<p class="center"><button class="btn btn-primary" type="submit">'+esc(u.fSubmit)+"</button></p>"+
    '<p class="note">'+esc(u.contactPending)+"</p></form>"+
    '<div class="summary-box" id="summaryBox" hidden><h3 class="center">'+esc(u.fSummaryTitle)+'</h3>'+
    '<textarea id="summaryText" readonly></textarea>'+
    '<p class="center"><button class="btn btn-ghost dark" id="copyBtn" type="button">'+esc(u.fCopy)+'</button> '+
    '<a class="btn btn-primary" id="mailtoBtn" href="#">'+esc(u.fMailto)+"</a></p>"+
    '<p class="note">'+esc(u.fNote)+"</p></div>";
  function field(id,label,type,req){
    return '<label for="f-'+id+'">'+esc(label)+(req?' <span class="req">*</span>':"")+
      '</label><input id="f-'+id+'" type="'+type+'"'+(req?" required":"")+(type==="number"?' min="1"':"")+">";
  }
  $("enquiryForm").addEventListener("submit",function(e){
    e.preventDefault();
    var v = function(id){ return $("f-"+id).value.trim(); };
    if (!v("name")||!v("country")||!v("contact")||!v("group")){
      $("formError").textContent = u.fError; return;
    }
    $("formError").textContent = "";
    var lines = [
      "Yetti Pir Ziyarat — "+u.enquireTitle,
      u.fName+": "+v("name"), u.fCountry+": "+v("country"), u.fContact+": "+v("contact"),
      u.fPackage+": "+$("f-package").value, u.fDates+": "+v("dates"),
      u.fGroup+": "+v("group"), u.fMessage+": "+v("message")
    ];
    var text = lines.join("\n");
    $("summaryText").value = text;
    $("mailtoBtn").href = "mailto:?subject="+encodeURIComponent("Yetti Pir Ziyarat — "+$("f-package").value)+
      "&body="+encodeURIComponent(text);
    $("summaryBox").hidden = false;
    $("summaryBox").scrollIntoView({behavior:"smooth"});
  });
  $("copyBtn").addEventListener("click",function(){
    var ta = $("summaryText"); ta.select();
    if (navigator.clipboard) navigator.clipboard.writeText(ta.value);
    else document.execCommand("copy");
  });
}

function renderFooter(){
  $("siteFooter").innerHTML = "<p>"+esc(t().ui.footerText)+"</p><p>"+esc(t().ui.footerCredits)+
    '</p><p><a href="#gallery">'+esc(t().ui.galleryTitle)+'</a> · <a href="#about">'+esc(t().nav[6])+
    '</a> · <a href="#enquire">'+esc(t().nav[7])+"</a></p>";
}

function renderAll(){
  renderNav(); renderHome(); renderIntro(); renderPirs(); renderPackages();
  proseSection("guide", t().guide);
  proseSection("practical", t().practical);
  renderGallery(); renderAbout(); renderEnquire(); renderFooter();
  if (map) renderMarkers();
  route();
}

function route(){
  var hash = (location.hash||"#home").slice(1);
  var target = "home";
  if (hash.indexOf("pir-")===0){
    var idx = SITE.pirs.findIndex(function(p){ return p.id===hash.slice(4); });
    if (idx>=0){ renderPirDetail(idx); target="pir-detail"; }
  } else if (sections.indexOf(hash)>=0 || hash==="gallery"){
    target = hash;
  }
  document.querySelectorAll(".page-section").forEach(function(s){
    s.classList.toggle("visible", s.id===target);
  });
  document.querySelectorAll(".main-nav a").forEach(function(a){
    a.classList.toggle("active", a.dataset.section===target ||
      (target==="pir-detail" && a.dataset.section==="pirs"));
  });
  if (target==="home"){
    initMap();
    if (map) setTimeout(function(){ map.invalidateSize(); },60);
  }
  window.scrollTo(0,0);
  setTimeout(function(){ window.scrollTo(0,0); },30);
}

document.querySelectorAll(".lang-switch button").forEach(function(b){
  b.addEventListener("click",function(){
    lang = b.dataset.lang;
    localStorage.setItem("ypz-lang",lang);
    renderAll();
  });
});
window.addEventListener("hashchange",route);
renderAll();
})();
