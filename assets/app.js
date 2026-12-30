(function(){
"use strict";
var lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("ypz-lang") || "en";
if (!I18N[lang]) lang = "en";
if (typeof ENRICH!=="undefined") SITE.gallery = SITE.gallery.concat(ENRICH.galleryExtra);
function enrich(){ return ENRICH.i18n[lang]; }
function allWisdom(){ return t().wisdom.concat(enrich().wisdomExtra); }
var wisdomIdx = Math.floor(Math.random()*32);
var lastWisdom = wisdomIdx;
var map = null, mapMarkers = [], chainMap = null, chainMarkers = [], tier2Map = null;
var sections = ["home","intro","pirs","packages","planner","guide","practical","about","enquire"];
var aliases = {chain:["pirs","chainSection"],more:["pirs","moreSection"],map:["home","mapTitle"],departures:["packages","departuresBlock"],sources:["about","sourcesBlock"],faq:["about","faqBlock"]};
var formState = {}, plannerState = null, selectedPackage = 0, lightboxList = [], lightboxIdx = 0, lastFocus = null;
function r(){ return REDESIGN[lang]; }
var galleryFilter = "all";

function t(){ return I18N[lang]; }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }
function $(id){ return document.getElementById(id); }

function imgSrcset(url){
  if (url.indexOf("/960px-")<0) return "";
  return ' srcset="'+url.replace("/960px-","/480px-")+' 480w, '+url+' 960w" sizes="(max-width:640px) 92vw, 360px"';
}
function pirImg(p, i, alt){
  if (p.img) return '<img src="'+p.img+'"'+imgSrcset(p.img)+' alt="'+esc(alt)+'" loading="lazy" decoding="async" width="960" height="640">';
  return '<div class="medallion" role="img" aria-label="'+esc(alt)+'">✦</div>';
}

function renderNav(){
  var nav = $("mainNav");
  nav.innerHTML = r().navGroups.map(function(g){
    if (typeof g[1]==="string"){
      var cls = g[1]==="#enquire" ? "nav-item nav-contact" : "nav-item";
      return '<div class="'+cls+'"><a href="'+g[1]+'" data-hash="'+g[1].slice(1)+'">'+esc(g[0])+'</a></div>';
    }
    return '<div class="nav-item has-drop"><button type="button" aria-haspopup="true" aria-expanded="false">'+esc(g[0])+' <span aria-hidden="true">▾</span></button>'+
      '<div class="dropdown" role="menu">'+g[1].map(function(l){
        return '<a role="menuitem" href="'+l[1]+'" data-hash="'+l[1].slice(1)+'">'+esc(l[0])+'</a>';
      }).join("")+'</div></div>';
  }).join("");
  nav.querySelectorAll(".has-drop > button").forEach(function(b){
    b.addEventListener("click",function(){
      var item=b.parentElement, open=item.classList.contains("open");
      nav.querySelectorAll(".nav-item.open").forEach(function(x){x.classList.remove("open");x.querySelector("button").setAttribute("aria-expanded","false");});
      if(!open){item.classList.add("open");b.setAttribute("aria-expanded","true");}
    });
  });
  nav.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click",function(){ closeMobileNav(); });
  });
  document.querySelectorAll(".lang-switch button").forEach(function(b){
    b.classList.toggle("active", b.dataset.lang===lang);
    b.setAttribute("aria-pressed", b.dataset.lang===lang ? "true":"false");
  });
  document.documentElement.lang = lang;
  $("skipLink").textContent = r().skip;
  $("hamburger").setAttribute("aria-label", r().menu);
}
function closeMobileNav(){
  $("mainNav").classList.remove("open");
  $("hamburger").setAttribute("aria-expanded","false");
}
document.addEventListener("click",function(e){
  if(!e.target.closest(".nav-item.has-drop")){
    document.querySelectorAll(".nav-item.open").forEach(function(x){x.classList.remove("open");var b=x.querySelector("button");if(b)b.setAttribute("aria-expanded","false");});
  }
});
$("hamburger").addEventListener("click",function(){
  var open=$("mainNav").classList.toggle("open");
  this.setAttribute("aria-expanded", open?"true":"false");
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){ closeMobileNav();
    document.querySelectorAll(".nav-item.open").forEach(function(x){x.classList.remove("open");var b=x.querySelector("button");if(b)b.setAttribute("aria-expanded","false");});
    if(!$("lightbox").hidden) closeLightbox();
  }
  if(!$("lightbox").hidden){
    if(e.key==="ArrowRight") stepLightbox(1);
    if(e.key==="ArrowLeft") stepLightbox(-1);
    if(e.key==="Tab"){
      var btns=[$("lightboxClose"),$("lightboxPrev"),$("lightboxNext")];
      var i=btns.indexOf(document.activeElement);
      e.preventDefault();
      btns[(i+(e.shiftKey?-1:1)+btns.length)%btns.length].focus();
    }
  }
});

function renderHome(){
  var u = t().ui;
  $("heroEyebrow").textContent = r().eyebrow;
  $("heroTitle").textContent = u.heroTitle;
  $("heroSub").textContent = u.heroSub;
  $("heroMotto").textContent = u.heroMotto;
  $("heroCta1").textContent = r().ctaRoute;
  $("heroCta2").textContent = r().ctaPlan2;
  $("heroCredit").textContent = t().pirText[6].name+" — "+SITE.pirs[6].credit;
  $("homeIntroTitle").textContent = r().introTitle;
  $("homeIntroText").textContent = r().introText;
  $("homeIntroCta").textContent = r().introCta;
  $("wisdomLabel").textContent = u.wisdomLabel;
  $("wisdomBtn").textContent = u.wisdomAnother;
  $("wisdomNote").textContent = r().wisdomNote;
  $("wisdomCta").textContent = r().teachingsCta;
  renderWisdom();
  $("mapTitle").textContent = u.mapTitle;
  $("mapLede").textContent = u.mapLede;
  $("schematicNote").textContent = r().schematic;
  $("routeListTitle").textContent = r().routeListTitle;
  $("routeList").innerHTML = SITE.pirs.slice(0,7).map(function(p,i){
    return '<li><a href="#pir-'+p.id+'" data-pir="'+i+'"><span class="pir-num">'+(i+1)+'</span><span>'+esc(t().pirText[i].name)+'<span class="place">'+esc(t().pirText[i].place)+' · '+esc(t().pirText[i].century)+(p.approx?' · '+esc(r().approxShort):'')+'</span></span></a></li>';
  }).join("");
  $("routeList").querySelectorAll("a").forEach(function(a){
    a.addEventListener("mouseenter",function(){ highlightMarker(+a.dataset.pir,true); });
    a.addEventListener("mouseleave",function(){ highlightMarker(+a.dataset.pir,false); });
    a.addEventListener("focus",function(){ highlightMarker(+a.dataset.pir,true); });
    a.addEventListener("blur",function(){ highlightMarker(+a.dataset.pir,false); });
  });
  $("mapLegend").innerHTML =
    '<span>● '+esc(u.legendPir)+'</span><span>● '+esc(u.legendTown)+'</span><span>— '+esc(u.legendRoute)+'</span>';
  $("routeLegs").innerHTML = SITE.legs.map(function(leg,i){
    return '<span>'+(i+1)+' → '+(i+2)+': ~'+leg.km+' km · ~'+leg.min+' min</span>';
  }).join("")+'<span><b>Σ ~181 km · ~3 h 24 min</b></span>';
  $("meetTitle").textContent = r().meetTitle;
  $("homePirs").innerHTML = SITE.pirs.slice(0,7).map(function(p,i){ return pirCard(p,i); }).join("");
  $("homePackagesTitle").textContent = u.homePackagesTitle;
  $("homePackages").innerHTML = packageCards();
  $("homeCompare").innerHTML = compareTable();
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
    return '<figure data-gallery="'+gi+'" tabindex="0" role="button" aria-label="'+esc(cap)+'"><img src="'+g.img+'"'+imgSrcset(g.img)+' alt="'+esc(cap)+'" loading="lazy" decoding="async" width="960" height="640"><figcaption>'+esc(cap)+'<br>'+esc(g.credit)+'</figcaption></figure>';
  }).join("");
  document.querySelectorAll("#photoStrip figure").forEach(function(f){
    f.addEventListener("click",function(){ openLightbox(SITE.gallery[+f.dataset.gallery]); });
    f.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openLightbox(SITE.gallery[+f.dataset.gallery]); } });
  });
  $("homeFaq").innerHTML = '<h2 class="section-title">'+esc(r().faqTitle)+'</h2>'+
    t().about.faq.slice(0,4).map(function(f){ return "<h3>"+esc(f[0])+"</h3><p>"+esc(f[1])+"</p>"; }).join("")+
    '<p class="center"><a href="#faq">'+esc(r().faqTitle)+' →</a></p>';
  $("homeContactTitle").textContent = r().contactTitle;
  $("homeContactText").textContent = r().contactText;
  $("homeContactCta").textContent = t().nav[7];
}

function packageMeta(i){
  var durations=[1,3,"6–8",10];
  return {duration:durations[i], start:i<2?r().startsBukhara:r().startsTashkent};
}
function packageCards(){
  var u=t().ui;
  return t().packagesText.map(function(p,i){
    var m=packageMeta(i);
    return '<div class="card"><h3>'+esc(p.name)+'</h3>'+
      '<p class="price">'+esc(p.priceRows[0][1])+'</p>'+
      '<p class="price-basis">'+esc(p.priceRows[0][0])+' · '+esc(u.indicative)+'</p>'+
      '<p class="center">'+m.duration+' '+(m.duration===1?r().day:r().days)+' · '+esc(m.start)+'</p>'+
      '<p>'+esc(p.tagline)+'</p>'+
      '<p class="center"><a class="btn btn-ghost dark" href="#packages">'+esc(u.visitPir)+'</a> '+
      '<a class="btn btn-primary" href="#enquire" data-enquire-pkg="'+i+'">'+esc(t().nav[7])+'</a></p></div>';
  }).join("");
}
function compareTable(){
  var cols=r().compareCols;
  return '<h3 class="section-title" style="font-size:1.6rem">'+esc(r().compareTitle)+'</h3><div class="compare-wrap"><table class="compare"><thead><tr>'+
    cols.map(function(c){return "<th>"+esc(c)+"</th>";}).join("")+'</tr></thead><tbody>'+
    t().packagesText.map(function(p,i){ var m=packageMeta(i);
      return "<tr><td><b>"+esc(p.name)+"</b></td><td>"+m.duration+" "+(m.duration===1?r().day:r().days)+"</td><td>"+esc(m.start)+"</td><td>"+esc(p.priceRows[0][0])+"</td><td><b>"+esc(p.priceRows[0][1])+"</b></td></tr>";
    }).join("")+'</tbody></table></div><p class="schematic-note">'+esc(t().ui.indicative)+'</p>';
}
function bindEnquireButtons(scope){
  (scope||document).querySelectorAll("[data-enquire-pkg]").forEach(function(a){
    a.addEventListener("click",function(){ selectedPackage=+a.dataset.enquirePkg; formState.package=selectedPackage; });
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

var leafletLoading=false, leafletQueue=[];
function ensureLeaflet(cb){
  if (typeof L!=="undefined"){ cb(true); return; }
  leafletQueue.push(cb);
  if (leafletLoading) return; leafletLoading=true;
  var css=document.createElement("link"); css.rel="stylesheet";
  css.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"; document.head.appendChild(css);
  var js=document.createElement("script"); js.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
  js.onload=function(){ leafletQueue.splice(0).forEach(function(f){f(true);}); };
  js.onerror=function(){ leafletLoading=false; leafletQueue.splice(0).forEach(function(f){f(false);}); };
  document.head.appendChild(js);
}
var routesLoading=false, routesQueue=[];
function ensureRoutes(cb){
  if (window.ROUTES){ cb(true); return; }
  routesQueue.push(cb);
  if (routesLoading) return; routesLoading=true;
  var js=document.createElement("script"); js.src="assets/routes.js";
  js.onload=function(){ routesQueue.splice(0).forEach(function(f){f(true);}); };
  js.onerror=function(){ routesLoading=false; routesQueue.splice(0).forEach(function(f){f(false);}); };
  document.head.appendChild(js);
}
function drawRoute(m,circuit,fallbackPts){
  if (window.ROUTES && ROUTES.circuits[circuit]){
    ROUTES.circuits[circuit].legs.forEach(function(leg){
      L.polyline(leg.geometry,{color:"#103F3A",weight:3,opacity:.85,dashArray:leg.schematic?"6 8":null}).addTo(m);
    });
  } else if (fallbackPts) {
    L.polyline(fallbackPts,{color:"#103F3A",weight:3,dashArray:"6 8"}).addTo(m);
  }
}
function mapFallback(id){
  var el=$(id); if(el && !el.dataset.fallback){ el.dataset.fallback="1";
    el.innerHTML='<p class="section-lede" style="padding:40px 16px">'+esc({en:"Map unavailable right now — please use the route list and directions links.",id:"Peta tidak tersedia saat ini — gunakan daftar rute dan tautan arah.",tr:"Harita şu anda kullanılamıyor — lütfen rota listesini ve yol tarifi bağlantılarını kullanın.",ru:"Карта сейчас недоступна — воспользуйтесь списком маршрута и ссылками на маршруты.",uz:"Xarita hozir mavjud emas — yöl röyxati va yönaliş havolalaridan foydalaning."}[lang])+'</p>'; }
}
function initMap(){
  if (map) return;
  if (typeof L==="undefined"){ ensureLeaflet(function(ok){ if(ok) initMap(); else mapFallback("map"); }); return; }
  $("map").innerHTML = "";
  map = L.map("map",{scrollWheelZoom:false, tap:true});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom:18
  }).addTo(map);
  var pts = SITE.pirs.slice(0,7).map(function(p){ return [p.lat,p.lng]; });
  ensureRoutes(function(){ drawRoute(map,"seven",pts); });
  map._ypzBounds = L.latLngBounds(pts.concat([[SITE.bukhara.lat,SITE.bukhara.lng]])).pad(0.12);
  renderMapTools();
  renderMarkers();
  map.fitBounds(L.latLngBounds(pts.concat([[SITE.bukhara.lat,SITE.bukhara.lng]])).pad(0.12));
}
function renderMarkers(){
  if (!map) return;
  mapMarkers.forEach(function(m){ map.removeLayer(m); });
  mapMarkers = [];
  SITE.pirs.slice(0,7).forEach(function(p,i){
    var icon = L.divIcon({className:"", html:'<div class="pin-num">'+(i+1)+'</div>', iconSize:[28,28], iconAnchor:[14,14]});
    var m = L.marker([p.lat,p.lng],{icon:icon}).addTo(map);
    m.bindPopup(popupHtml(i,p));
    m.on("click",function(){ highlightMarker(i,true); });
    mapMarkers.push(m);
  });
  var townIcon = L.divIcon({className:"", html:'<div class="pin-num pin-town">✦</div>', iconSize:[28,28], iconAnchor:[14,14]});
  var tm = L.marker([SITE.bukhara.lat,SITE.bukhara.lng],{icon:townIcon}).addTo(map);
  tm.bindPopup("<b>"+esc(t().ui.legendTown)+"</b>");
  mapMarkers.push(tm);
}

function directionsLinks(p){
  return '<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng+'">'+esc(r().googleMaps)+'</a> · '+
    '<a target="_blank" rel="noopener" href="https://yandex.com/maps/?rtext=~'+p.lat+','+p.lng+'&rtt=auto">'+esc(r().yandexMaps)+'</a>';
}
function popupHtml(i,p){
  return "<b>"+(i+1)+". "+esc(t().pirText[i].name)+"</b><br>"+esc(t().pirText[i].place)+
    (p.approx ? "<br><i>"+esc(t().ui.approxNote)+"</i>" : "")+
    '<br><a href="#pir-'+p.id+'">'+esc(t().ui.visitPir)+'</a>'+directionsLinks(p);
}
function highlightMarker(i,on){
  var m=mapMarkers[i]; if(!m||!m.getElement) return;
  var el=m.getElement(); if(el){ var pin=el.querySelector(".pin-num"); if(pin) pin.classList.toggle("active-pin",!!on); }
  document.querySelectorAll("#routeList a").forEach(function(a){ a.classList.toggle("active", on && +a.dataset.pir===i); });
}
function renderMapTools(){
  var tools=$("mapTools"); if(!tools) return;
  tools.innerHTML='<button type="button" id="mapReset">'+esc(r().resetMap)+'</button><button type="button" id="mapFs">'+esc(r().fullscreen)+'</button>';
  $("mapReset").addEventListener("click",function(){ if(map&&map._ypzBounds) map.fitBounds(map._ypzBounds); });
  $("mapFs").addEventListener("click",function(){ var el=$("map"); if(el.requestFullscreen) el.requestFullscreen(); });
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
    enrich().timeline.map(function(r,i){ var pid = r.length>4 ? r[4] : SITE.pirs[i].id; var nm = pid ? '<a href="#pir-'+pid+'"><b>'+esc(r[1])+'</b></a>' : '<b>'+esc(r[1])+'</b>'; return '<div class="timeline-row"><span class="tl-when">'+esc(r[0])+'</span><span>'+nm+' — '+esc(r[2])+'<br><small>'+esc(r[3])+'</small></span></div>'; }).join("")+
    '</div><p class="note">'+esc(enrich().labels.timelineNote)+'</p><p class="note">'+esc(CHAIN.i18n[lang].labels.countNote)+'</p><p class="note">'+esc(r().lineageNote)+'</p>';
  proseSection("intro", d, extra);
}

function pirCard(p,i){
  var u = t().ui, pt = t().pirText[i];
  return '<div class="pir-card">'+pirImg(p,i,pt.name)+
    '<h3><span class="pir-num">'+(i+1)+'</span> '+esc(pt.name)+'</h3>'+
    '<div class="place">'+esc(pt.place)+' · '+esc(pt.century)+'</div>'+
    '<p><a class="btn btn-ghost dark" href="#pir-'+p.id+'">'+esc(u.visitPir)+'</a></p></div>';
}
function renderPirs(){
  var u = t().ui, c = CHAIN.i18n[lang].labels;
  chainMap = null; chainMarkers = [];
  $("pirs").innerHTML = '<h2 class="section-title">'+esc(u.pirsTitle)+'</h2><p class="section-lede">'+esc(u.pirsLede)+'</p><div class="pir-grid">'+
    SITE.pirs.slice(0,7).map(function(p,i){ return pirCard(p,i); }).join("")+"</div>"+
    '<h2 class="section-title" id="chainSection">'+esc(c.beyondTitle)+'</h2><p class="section-lede">'+esc(c.beyondLede)+'</p>'+
    '<p class="note center-note">'+esc(c.countNote)+'</p><div class="pir-grid">'+
    SITE.pirs.slice(7,12).map(function(p,j){ return pirCard(p,j+7); }).join("")+"</div>"+
    '<h2 class="section-title">'+esc(c.mapTitle)+'</h2><p class="section-lede">'+esc(c.mapLede)+'</p>'+
    '<div id="chainMap" aria-label="Map"><p class="section-lede" style="padding-top:40px">Denov · Samarkand · Oltinsoy · Kitob</p></div>'+
    '<div class="route-legs">'+SITE.pirs.slice(7,12).map(function(p,j){
      return '<span><a href="#pir-'+p.id+'">'+(j+8)+'. '+esc(t().pirText[j+7].name)+'</a>'+(p.approx?' ('+esc(u.approxNote)+')':'')+'</span>';
    }).join("")+"</div>"+renderTier2();
}
function initChainMap(){
  if (chainMap || !$("chainMap")) return;
  if (typeof L==="undefined"){ ensureLeaflet(function(ok){ if(ok) initChainMap(); else mapFallback("chainMap"); }); return; }
  $("chainMap").innerHTML = "";
  chainMap = L.map("chainMap",{scrollWheelZoom:false, tap:true});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom:18
  }).addTo(chainMap);
  var pts = [];
  SITE.pirs.slice(7,12).forEach(function(p,j){
    var i=j+7; pts.push([p.lat,p.lng]);
    var icon = L.divIcon({className:"", html:'<div class="pin-num">'+(i+1)+'</div>', iconSize:[28,28], iconAnchor:[14,14]});
    var m = L.marker([p.lat,p.lng],{icon:icon}).addTo(chainMap);
    m.bindPopup(popupHtml(i,p));
    chainMarkers.push(m);
  });
  ensureRoutes(function(){ drawRoute(chainMap,"chain",pts); });
  chainMap.fitBounds(L.latLngBounds(pts).pad(0.15));
}

function tier2(){ return (typeof CHAIN!=="undefined" && CHAIN.tier2) ? CHAIN.tier2 : null; }
function renderTier2(){
  var T=tier2(); if(!T) return "";
  var u=t().ui, L=T.i18n[lang].labels;
  tier2Map=null;
  return '<h2 class="section-title" id="moreSection">'+esc(L.title)+'</h2><p class="section-lede">'+esc(L.lede)+'</p><div class="pir-grid">'+
    T.shrines.map(function(p,i){ var pt=T.i18n[lang].items[i];
      return '<div class="pir-card">'+pirImg(p,i,pt.name)+'<h3>'+esc(pt.name)+'</h3>'+
      '<div class="place">'+esc(pt.place)+' · '+esc(pt.century)+'</div>'+
      '<p><a class="btn btn-ghost dark" href="#more-'+p.id+'">'+esc(u.visitPir)+'</a></p></div>';
    }).join("")+"</div>"+
    '<h2 class="section-title">'+esc(L.mapTitle)+'</h2><p class="section-lede">'+esc(L.mapLede)+'</p>'+
    '<div id="tier2Map" aria-label="Map"></div><div class="route-legs">'+
    T.shrines.map(function(p,i){ return '<span><a href="#more-'+p.id+'">'+esc(T.i18n[lang].items[i].name)+'</a>'+(p.approx?' ('+esc(u.approxNote)+')':'')+'</span>'; }).join("")+"</div>";
}
function initTier2Map(){
  var T=tier2(); if(!T || tier2Map || !$("tier2Map")) return;
  if (typeof L==="undefined"){ ensureLeaflet(function(ok){ if(ok) initTier2Map(); else mapFallback("tier2Map"); }); return; }
  $("tier2Map").innerHTML="";
  tier2Map=L.map("tier2Map",{scrollWheelZoom:false,tap:true});
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:18}).addTo(tier2Map);
  var pts=[];
  T.shrines.forEach(function(p,i){ pts.push([p.lat,p.lng]);
    var icon=L.divIcon({className:"",html:'<div class="pin-num pin-town">✦</div>',iconSize:[28,28],iconAnchor:[14,14]});
    var m=L.marker([p.lat,p.lng],{icon:icon}).addTo(tier2Map);
    m.bindPopup("<b>"+esc(T.i18n[lang].items[i].name)+"</b><br>"+esc(T.i18n[lang].items[i].place)+(p.approx?"<br><i>"+esc(t().ui.approxNote)+"</i>":"")+'<br><a href="#more-'+p.id+'">'+esc(t().ui.visitPir)+'</a>'+directionsLinks(p));
  });
  tier2Map.fitBounds(L.latLngBounds(pts).pad(0.15));
}
function renderTier2Detail(idx){
  var T=tier2(), u=t().ui, p=T.shrines[idx], pt=T.i18n[lang].items[idx], L=T.i18n[lang].labels;
  $("pir-detail").innerHTML='<div class="prose"><p><a href="#pirs">'+esc(u.backToPirs)+'</a></p>'+
    '<h2 class="section-title">'+esc(pt.name)+'</h2><div class="pir-hero">'+pirImg(p,idx,pt.name)+'</div>'+
    (p.img?'<p class="center"><small>'+esc(pt.name)+' — '+esc(p.credit)+'</small></p>'
          :'<p class="center"><small>'+esc(u.noPhoto)+(p.photoSource?' <a target="_blank" rel="noopener" href="'+p.photoSource+'">'+esc({en:"View a photo at its source",id:"Lihat foto di sumbernya",tr:"Fotoğrafı kaynağında görün",ru:"Посмотреть фото у источника",uz:"Suratni manbada köriş"}[lang])+'</a>':"")+'</small></p>')+
    '<div class="pir-meta"><span>'+esc(pt.place)+'</span><span>'+esc(pt.century)+'</span></div>'+
    '<p>'+esc(pt.bio)+'</p><h3>'+esc(enrich().labels.history)+'</h3><p>'+esc(pt.history)+'</p>'+
    '<h3 id="sec-shrine">'+esc(u.shrineToday)+'</h3><p>'+esc(pt.shrine)+'</p>'+
    '<h3 id="sec-adab">'+esc(u.ziyaratHere)+' · '+esc(u.adab)+'</h3><p>'+esc(t().guide.paras[1])+'</p>'+
    '<p class="note">'+esc(L.addon)+'</p>'+
    '<p><b>'+esc(r().directions)+':</b> <a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng+'">'+esc(r().googleMaps)+'</a> '+
    '<a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://yandex.com/maps/?rtext=~'+p.lat+','+p.lng+'&rtt=auto">'+esc(r().yandexMaps)+'</a></p></div>';
}

function pirPhotos(p,idx){
  var photos = (ENRICH.photos[p.id]||[]);
  if (!photos.length) return "";
  return '<h3>'+esc(enrich().labels.photos)+'</h3><div class="gallery-grid pir-photos">'+
    photos.map(function(ph){
      var cap = t().pirText[idx].name+" — "+t().pirText[idx].place;
      return '<figure><img src="'+ph.img+'"'+imgSrcset(ph.img)+' alt="'+esc(cap)+'" loading="lazy" decoding="async" width="960" height="640"><figcaption>'+esc(cap)+"<br>"+esc(ph.credit)+"</figcaption></figure>";
    }).join("")+"</div>";
}
function tocHtml(){
  var ids=["sec-bio","sec-history","sec-works","sec-sayings","sec-shrine","sec-adab","sec-packages","sec-refs"];
  return '<nav class="toc" aria-label="'+esc(r().toc)+'"><h3>'+esc(r().toc)+'</h3><ol>'+
    r().tocItems.map(function(label,i){ return '<li><a href="#'+ids[i]+'" data-scroll="'+ids[i]+'">'+esc(label)+'</a></li>'; }).join("")+'</ol></nav>';
}
function renderPirDetail(idx){
  var u = t().ui, p = SITE.pirs[idx], pt = t().pirText[idx];
  var prev = idx>0 ? SITE.pirs[idx-1] : null, next = idx<SITE.pirs.length-1 ? SITE.pirs[idx+1] : null;
  var html = '<div class="prose"><p><a href="#pirs">'+esc(u.backToPirs)+'</a></p>'+
    '<h2 class="section-title">'+(idx+1)+'. '+esc(pt.name)+'</h2>'+
    '<div class="pir-hero">'+pirImg(p,idx,pt.name)+'</div>'+
    (p.img ? '<p class="center"><small>'+esc(pt.name)+' — '+esc(p.credit)+'</small></p>'
           : '<p class="center"><small>'+esc(u.noPhoto)+
             (p.photoSource ? ' <a target="_blank" rel="noopener" href="'+p.photoSource+'">'+
               esc({en:"View a photo of the mausoleum at its source",id:"Lihat foto makam di sumbernya",tr:"Türbenin fotoğrafını kaynağında görün",ru:"Посмотреть фото мавзолея у источника",uz:"Maqbara suratini manbada köriş"}[lang]||"View photo at source")+'</a>' : "")+
             '</small></p>')+
    '<div class="pir-meta"><span>'+esc(pt.place)+'</span><span>'+esc(pt.century)+'</span>'+
    (p.distKm ? '<span>~'+p.distKm+' km '+esc(u.distFromBukhara)+'</span>' : '')+
    (prev?'<span>'+esc(idx===8?CHAIN.i18n[lang].labels.prevShrine:u.teacher)+': <a href="#pir-'+prev.id+'">'+esc(t().pirText[idx-1].name)+'</a></span>':"")+
    (next?'<span>'+esc(idx===7?CHAIN.i18n[lang].labels.nextShrine:u.successor)+': <a href="#pir-'+next.id+'">'+esc(t().pirText[idx+1].name)+'</a></span>':"")+
    '</div>'+tocHtml()+'<p id="sec-bio">'+esc(pt.bio)+'</p>'+
    '<h3 id="sec-history">'+esc(enrich().labels.history)+'</h3>'+enrich().pirExtra[idx].history.map(function(h){return '<p>'+esc(h)+'</p>';}).join("")+
    '<h3 id="sec-works">'+esc(enrich().labels.works)+'</h3><p>'+esc(enrich().pirExtra[idx].works)+'</p>'+
    '<h3 id="sec-sayings">'+esc(enrich().labels.sayings)+'</h3>'+(enrich().pirExtra[idx].sayings.length ? enrich().pirExtra[idx].sayings.map(function(sy){return '<blockquote class="saying">“'+esc(sy.text)+'”<footer>'+esc(sy.note)+'</footer></blockquote>';}).join("") : '<p>'+esc(CHAIN.i18n[lang].labels.noSaying)+'</p>')+
    pirPhotos(p,idx)+
    '<h3 id="sec-shrine">'+esc(u.shrineToday)+'</h3><p>'+esc(pt.shrine)+'</p>'+
    '<h3 id="sec-adab">'+esc(u.ziyaratHere)+' · '+esc(u.adab)+'</h3><p>'+esc(t().guide.paras[1])+'</p>'+
    '<h3 id="sec-packages">'+esc(u.packagesIncluding)+'</h3><ul>'+
    t().packagesText.filter(function(pk,pi){ return idx<7 || pi===3 || (idx===8 && pi===2); }).map(function(pk){ return '<li><a href="#packages">'+esc(pk.name)+'</a> — '+esc(pk.priceRows[0][1])+'</li>'; }).join("")+
    '</ul><h3 id="sec-refs">'+esc(r().references)+'</h3><ul class="sources">'+enrich().sources.slice(0,4).map(function(src){return '<li>'+esc(src)+'</li>';}).join("")+'</ul><p><a href="#sources">'+esc(r().navGroups[5][1][1][0])+' →</a></p>'+
    '<p><b>'+esc(r().directions)+':</b> <a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng+'">'+esc(r().googleMaps)+'</a> '+
    '<a class="btn btn-ghost dark" target="_blank" rel="noopener" href="https://yandex.com/maps/?rtext=~'+p.lat+','+p.lng+'&rtt=auto">'+esc(r().yandexMaps)+'</a>'+
    (p.approx?' <small>'+esc(u.approxNote)+'</small>':"")+'</p>'+
    '<div class="prev-next">'+
    (prev?'<a href="#pir-'+prev.id+'">← '+esc(t().pirText[idx-1].name)+'</a>':"<span></span>")+
    (next?'<a href="#pir-'+next.id+'">'+esc(t().pirText[idx+1].name)+' →</a>':"<span></span>")+
    "</div></div>";
  $("pir-detail").innerHTML = html;
}

function renderPackages(){
  var u = t().ui;
  var html = '<h2 class="section-title">'+esc(u.packagesTitle)+'</h2><p class="section-lede">'+esc(u.packagesLede)+'</p>';
  html += '<div class="cards">'+packageCards()+'</div>'+compareTable();
  html += t().packagesText.map(function(p,i){
    return '<div class="card" style="margin:18px 0"><h3>'+esc(p.name)+'</h3><p class="center">'+esc(p.tagline)+'</p>'+
      '<table class="prices"><tr><th>'+esc(u.groupSize)+'</th><th>'+esc(u.indicative)+'</th></tr>'+
      p.priceRows.map(function(row){ return "<tr><td>"+esc(row[0])+"</td><td><b>"+esc(row[1])+"</b></td></tr>"; }).join("")+"</table>"+
      p.days.map(function(d,di){ return '<details class="day"'+(di===0?" open":"")+'><summary>'+esc(d.split("—")[0].split(":")[0])+'</summary><p>'+esc(d)+'</p></details>'; }).join("")+
      "<p><b>"+esc(u.included)+":</b> "+p.included.map(esc).join("; ")+"</p>"+
      "<p><b>"+esc(u.excluded)+":</b> "+p.excluded.map(esc).join("; ")+"</p>"+
      '<p class="center"><a class="btn btn-primary" href="#enquire" data-enquire-pkg="'+i+'">'+esc(t().nav[7])+'</a></p></div>';
  }).join("");
  if (tier2()) html += '<p class="note center-note">'+esc(tier2().i18n[lang].labels.addon)+'</p>';
  html += '<div class="prose"><p class="note">'+esc(u.hotelNote)+"<br>"+esc(u.guideLang)+"</p>"+
    '<h2 class="section-title">'+esc(u.bookingTitle)+'</h2><ol>'+
    u.bookingSteps.map(function(step){ return "<li>"+esc(step)+"</li>"; }).join("")+"</ol>"+
    '<p class="note">'+esc(u.termsNote)+"</p>"+
    '<h2 class="section-title" id="departuresBlock">'+esc(u.departuresTitle)+'</h2><p>'+esc(u.departuresText)+'</p>'+
    '<p class="center"><a class="btn btn-primary" href="#enquire">'+esc(u.departuresCta)+"</a></p></div>";
  $("packages").innerHTML = html;
  bindEnquireButtons($("packages"));
}

function renderPlanner(){
  var R=r();
  function sel(id,label,opts,val){
    return '<label for="pl-'+id+'">'+esc(label)+'</label><select id="pl-'+id+'">'+
      opts.map(function(o,i){ return '<option value="'+i+'"'+(String(val)===String(i)?" selected":"")+'>'+esc(o)+'</option>'; }).join("")+'</select>';
  }
  $("planner").innerHTML='<h2 class="section-title">'+esc(R.plannerTitle)+'</h2><p class="section-lede">'+esc(R.plannerLede)+'</p>'+
    '<form class="planner-form" id="plannerForm">'+
    sel("arrival",R.pArrival,R.pArrivalOpts,plannerState?plannerState.arrival:0)+
    '<label for="pl-days">'+esc(R.pDays)+'</label><input id="pl-days" type="number" min="1" max="30" value="'+(plannerState?plannerState.days:3)+'" required>'+
    '<label for="pl-group">'+esc(R.pGroup)+'</label><input id="pl-group" type="number" min="1" step="1" value="'+(plannerState?plannerState.group:2)+'" required>'+
    sel("style",R.pStyle,R.pStyleOpts,plannerState?plannerState.style:2)+sel("mobility",R.pMobility,R.pMobilityOpts,plannerState?plannerState.mobility:0)+sel("lang",R.pLang,R.pLangOpts,plannerState?plannerState.lang:0)+
    '<p class="form-error" id="plannerError" role="alert"></p>'+
    '<p class="center"><button class="btn btn-primary" type="submit">'+esc(R.pFind)+'</button></p></form>'+
    '<div class="planner-result" id="plannerResult"></div>';
  $("plannerForm").addEventListener("submit",function(e){
    e.preventDefault();
    var days=parseInt($("pl-days").value,10), group=parseInt($("pl-group").value,10);
    if(!Number.isInteger(days)||days<1||!Number.isInteger(group)||group<1||String(group)!==$("pl-group").value.trim()){
      $("plannerError").textContent=R.formGroupError; return;
    }
    $("plannerError").textContent="";
    plannerState={arrival:+$("pl-arrival").value,days:days,group:group,style:+$("pl-style").value,mobility:+$("pl-mobility").value,lang:+$("pl-lang").value};
    var idx = days<=1?0 : days<=4?1 : days<=8?2 : 3;
    var p=t().packagesText[idx];
    selectedPackage=idx; formState.package=idx; formState.group=String(group);
    $("plannerResult").innerHTML='<div class="card"><h3>'+esc(R.pResult)+': '+esc(p.name)+'</h3>'+
      '<p class="price">'+esc(p.priceRows[0][1])+'</p><p class="price-basis">'+esc(p.priceRows[0][0])+' · '+esc(t().ui.indicative)+'</p>'+
      '<ol>'+p.days.map(function(d){return "<li>"+esc(d)+"</li>";}).join("")+'</ol>'+
      "<p><b>"+esc(t().ui.included)+":</b> "+p.included.map(esc).join("; ")+"</p>"+
      "<p><b>"+esc(t().ui.excluded)+":</b> "+p.excluded.map(esc).join("; ")+"</p>"+
      '<p class="note">'+esc(R.pQuote)+' — '+esc(t().ui.indicative)+'</p>'+
      '<p class="center"><a class="btn btn-primary" href="#enquire" data-enquire-pkg="'+idx+'">'+esc(R.pEnquire)+'</a> '+
      '<button class="btn btn-ghost dark" type="button" id="plannerPrint">'+esc(R.pPrint)+'</button></p></div>';
    bindEnquireButtons($("plannerResult"));
    $("plannerPrint").addEventListener("click",function(){ window.print(); });
    $("plannerResult").scrollIntoView({behavior:"smooth"});
  });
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
      return '<button data-filter="'+f+'" aria-pressed="'+(galleryFilter===f)+'" class="'+(galleryFilter===f?"active":"")+'">'+esc(u.filters[f])+"</button>";
    }).join("")+'</div><div class="gallery-grid">'+
    items.map(function(g){
      var gi = SITE.gallery.indexOf(g), cap = galleryCaption(g);
      return '<figure data-gallery="'+gi+'" tabindex="0" role="button" aria-label="'+esc(cap)+'"><img src="'+g.img+'"'+imgSrcset(g.img)+' alt="'+esc(cap)+'" loading="lazy" decoding="async" width="960" height="640"><figcaption>'+esc(cap)+"<br>"+esc(g.credit)+"</figcaption></figure>";
    }).join("")+medallions+"</div>";
  document.querySelectorAll(".gallery-filters button").forEach(function(b){
    b.addEventListener("click",function(){ galleryFilter=b.dataset.filter; renderGallery(); });
  });
  document.querySelectorAll("#gallery figure[data-gallery]").forEach(function(f){
    f.addEventListener("click",function(){ openLightbox(SITE.gallery[+f.dataset.gallery]); });
    f.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openLightbox(SITE.gallery[+f.dataset.gallery]); } });
  });
}
function openLightbox(g){
  lightboxList = SITE.gallery.slice();
  lightboxIdx = Math.max(0, lightboxList.indexOf(g));
  lastFocus = document.activeElement;
  showLightbox();
  $("lightbox").hidden = false;
  $("lightboxClose").focus();
}
function showLightbox(){
  var g=lightboxList[lightboxIdx]; if(!g) return;
  var cap=galleryCaption(g);
  $("lightboxImg").src=g.img; $("lightboxImg").alt=cap;
  $("lightboxCap").textContent=cap+" — "+r().photoCredit+": "+g.credit;
  $("lightboxPrev").setAttribute("aria-label",r().prev);
  $("lightboxNext").setAttribute("aria-label",r().next);
  $("lightboxClose").setAttribute("aria-label",r().close);
}
function stepLightbox(d){
  lightboxIdx=(lightboxIdx+d+lightboxList.length)%lightboxList.length; showLightbox();
}
function closeLightbox(){
  $("lightbox").hidden=true;
  if(lastFocus&&lastFocus.focus) lastFocus.focus();
}
$("lightboxClose").addEventListener("click",closeLightbox);
$("lightboxPrev").addEventListener("click",function(){stepLightbox(-1);});
$("lightboxNext").addEventListener("click",function(){stepLightbox(1);});
$("lightbox").addEventListener("click",function(e){ if(e.target===this) closeLightbox(); });
(function(){ var sx=null;
  $("lightbox").addEventListener("touchstart",function(e){ sx=e.changedTouches[0].clientX; },{passive:true});
  $("lightbox").addEventListener("touchend",function(e){
    if(sx===null) return; var dx=e.changedTouches[0].clientX-sx;
    if(Math.abs(dx)>50) stepLightbox(dx<0?1:-1); sx=null;
  },{passive:true});
})();

function renderAbout(){
  var d = t().about;
  var extra = '<h2 class="section-title" id="faqBlock">'+esc(d.faqTitle)+"</h2>"+
    d.faq.map(function(f){ return "<h3>"+esc(f[0])+"</h3><p>"+esc(f[1])+"</p>"; }).join("")+
    '<h2 class="section-title" id="sourcesBlock">'+esc(enrich().labels.sources)+'</h2><p>'+esc(enrich().labels.sourcesNote)+'</p><ul class="sources">'+
    enrich().sources.map(function(src){ return '<li>'+esc(src)+'</li>'; }).join("")+'</ul>'+
    '<p class="note">'+esc(r().honestNote)+"</p>";
  proseSection("about", d, extra);
}

function captureForm(){
  ["name","country","contact","dates","group","message","langpref","accom","mobility"].forEach(function(id){
    var el=$("f-"+id); if(el) formState[id]=el.value;
  });
  var pkg=$("f-package"); if(pkg) formState.package=+pkg.value;
  var pr=$("f-privacy"); if(pr) formState.privacy=pr.checked;
  if($("pl-days")) plannerState={arrival:+$("pl-arrival").value,days:$("pl-days").value,group:$("pl-group").value,style:+$("pl-style").value,mobility:+$("pl-mobility").value,lang:+$("pl-lang").value};
}
function renderEnquire(){
  var u = t().ui, R=r();
  if (typeof formState.package==="number") selectedPackage=formState.package;
  function val(id){ return esc(formState[id]||""); }
  function field(id,label,type,req){
    return '<label for="f-'+id+'">'+esc(label)+(req?' <span class="req">*</span>':"")+
      '</label><input id="f-'+id+'" type="'+type+'" value="'+val(id)+'"'+(req?" required":"")+
      (type==="number"?' min="1" step="1" inputmode="numeric"':"")+' autocomplete="'+
      (id==="name"?"name":id==="country"?"country-name":id==="contact"?"email":"off")+'">';
  }
  function sel(id,label,opts){
    return '<label for="f-'+id+'">'+esc(label)+'</label><select id="f-'+id+'">'+
      opts.map(function(o,i){ return '<option value="'+i+'"'+(String(formState[id])===String(i)?" selected":"")+'>'+esc(o)+'</option>'; }).join("")+'</select>';
  }
  $("enquire").innerHTML = '<h2 class="section-title">'+esc(u.enquireTitle)+'</h2><p class="section-lede">'+esc(R.contactText)+'</p>'+
    '<form class="enquiry" id="enquiryForm" novalidate>'+
    field("name",u.fName,"text",true)+field("country",u.fCountry,"text",true)+
    field("contact",u.fContact,"text",true)+
    sel("langpref",R.formLang,R.pLangOpts)+
    '<label for="f-package">'+esc(u.fPackage)+' <span class="req">*</span></label><select id="f-package" required>'+
      t().packagesText.map(function(pk,i){ return '<option value="'+i+'"'+(i===selectedPackage?" selected":"")+'>'+esc(pk.name)+'</option>'; }).join("")+
      '<option value="4"'+(selectedPackage===4?" selected":"")+'>'+esc(u.departuresTitle)+"</option></select>"+
    field("dates",u.fDates,"text",false)+field("group",u.fGroup,"number",true)+
    sel("accom",R.formAccom,["—",R.pStyleOpts[0],R.pStyleOpts[1]])+
    sel("mobility",R.formMobility,R.pMobilityOpts)+
    '<label for="f-message">'+esc(u.fMessage)+'</label><textarea id="f-message" rows="4">'+val("message")+'</textarea>'+
    '<label class="check-label"><input type="checkbox" id="f-privacy"'+(formState.privacy?" checked":"")+'> '+esc(R.formPrivacy)+'</label>'+
    '<p class="form-error" id="formError" role="alert"></p>'+
    '<p class="center"><button class="btn btn-primary" type="submit">'+esc(u.fSubmit)+"</button></p>"+
    '<p class="note">'+esc(R.honestNote)+"</p></form>"+
    '<div class="summary-box" id="summaryBox" hidden><h3 class="center">'+esc(u.fSummaryTitle)+'</h3>'+
    '<textarea id="summaryText" readonly aria-label="'+esc(u.fSummaryTitle)+'"></textarea>'+
    '<p class="center"><button class="btn btn-ghost dark" id="copyBtn" type="button">'+esc(u.fCopy)+'</button> '+
    (CONTACT.email ? '<a class="btn btn-primary" id="mailtoBtn" href="#">'+esc(u.fMailto)+"</a>" : "")+"</p>"+
    '<p class="note">'+esc(R.honestNote)+"</p></div>";
  $("enquiryForm").addEventListener("input",captureForm);
  $("enquiryForm").addEventListener("change",captureForm);
  $("enquiryForm").addEventListener("submit",function(e){
    e.preventDefault(); captureForm();
    var v=function(id){ return ($("f-"+id).value||"").trim(); };
    var err="";
    if(!v("name")||!v("country")||!v("contact")||!v("group")) err=u.fError;
    else if(!/^[1-9][0-9]*$/.test(v("group"))) err=R.formGroupError;
    else if(v("contact").indexOf("@")>=0 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("contact"))) err=R.formEmailError;
    else if(!$("f-privacy").checked) err=R.formPrivacyError;
    if(err){ $("formError").textContent=err; return; }
    $("formError").textContent="";
    var pkgName=$("f-package").options[$("f-package").selectedIndex].text;
    var lines=["Yetti Pir Ziyarat — "+u.enquireTitle,
      u.fName+": "+v("name"),u.fCountry+": "+v("country"),u.fContact+": "+v("contact"),
      R.formLang+": "+$("f-langpref").options[$("f-langpref").selectedIndex].text,u.fPackage+": "+pkgName,u.fDates+": "+v("dates"),
      u.fGroup+": "+v("group"),R.formAccom+": "+$("f-accom").options[$("f-accom").selectedIndex].text,
      R.formMobility+": "+$("f-mobility").options[$("f-mobility").selectedIndex].text,u.fMessage+": "+v("message")];
    var text=lines.join("\n");
    $("summaryText").value=text;
    var mb=$("mailtoBtn");
    if(mb&&CONTACT.email) mb.href="mailto:"+CONTACT.email+"?subject="+encodeURIComponent("Yetti Pir Ziyarat — "+pkgName)+"&body="+encodeURIComponent(text);
    $("summaryBox").hidden=false;
    $("summaryBox").scrollIntoView({behavior:"smooth"});
  });
  $("copyBtn").addEventListener("click",function(){
    var ta=$("summaryText"); ta.select();
    if(navigator.clipboard) navigator.clipboard.writeText(ta.value);
    else document.execCommand("copy");
  });
}

function renderFooter(){
  var links=r().navGroups.map(function(g){
    var href=typeof g[1]==="string"?g[1]:g[1][0][1];
    return '<a href="'+href+'">'+esc(g[0])+'</a>';
  }).join("");
  $("siteFooter").innerHTML="<p><b>Yetti Pir Ziyarat</b></p><nav class=\"footer-nav\" aria-label=\"Footer\">"+links+"</nav>"+
    "<p>"+esc(t().ui.footerText)+"</p><p>"+esc(t().ui.footerCredits)+"</p>"+
    "<p>"+esc(r().honestNote)+"</p>";
}

function renderAll(){
  renderNav(); renderHome(); renderIntro(); renderPirs(); renderPackages(); renderPlanner(); bindEnquireButtons(document);
  proseSection("guide", t().guide);
  proseSection("practical", t().practical);
  renderGallery(); renderAbout(); renderEnquire(); renderFooter();
  if (map) renderMarkers();
  route();
}

function bindToc(){
  document.querySelectorAll("[data-scroll]").forEach(function(a){
    a.addEventListener("click",function(e){ e.preventDefault();
      var el=$(a.dataset.scroll); if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
}
function route(){
  var hash=(location.hash||"#home").slice(1);
  var target="home", scrollId=null;
  if(aliases[hash]){ target=aliases[hash][0]; scrollId=aliases[hash][1]; }
  else if(hash.indexOf("more-")===0 && tier2()){
    var midx=tier2().shrines.findIndex(function(p){ return p.id===hash.slice(5); });
    if(midx>=0){ renderTier2Detail(midx); target="pir-detail"; document.title=tier2().i18n[lang].items[midx].name+" — Yetti Pir Ziyarat"; }
  } else if(hash.indexOf("pir-")===0){
    var idx=SITE.pirs.findIndex(function(p){ return p.id===hash.slice(4); });
    if(idx>=0){ renderPirDetail(idx); bindToc(); target="pir-detail";
      document.title=t().pirText[idx].name+" — Yetti Pir Ziyarat"; }
  } else if(sections.indexOf(hash)>=0 || hash==="gallery"){
    target=hash;
  }
  if(target!=="pir-detail") document.title="Yetti Pir Ziyarat — "+t().ui.heroTitle;
  document.querySelectorAll(".page-section").forEach(function(sec){
    sec.classList.toggle("visible", sec.id===target);
  });
  document.querySelectorAll(".main-nav a").forEach(function(a){
    a.classList.toggle("active", a.dataset.hash===hash ||
      (target==="pir-detail" && a.dataset.hash==="pirs"));
  });
  if(target==="pirs"){
    initChainMap(); initTier2Map();
    if(chainMap) setTimeout(function(){ chainMap.invalidateSize(); },60);
    if(tier2Map) setTimeout(function(){ tier2Map.invalidateSize(); },60);
  }
  if(target==="home"){
    initMap();
    if(map) setTimeout(function(){ map.invalidateSize(); },60);
  }
  if(scrollId){
    setTimeout(function(){ var el=$(scrollId); if(el) el.scrollIntoView({behavior:"smooth",block:"start"}); },80);
  } else {
    window.scrollTo(0,0);
    setTimeout(function(){ window.scrollTo(0,0); },30);
  }
}

document.querySelectorAll(".lang-switch button").forEach(function(b){
  b.addEventListener("click",function(){
    captureForm();
    lang = b.dataset.lang;
    localStorage.setItem("ypz-lang",lang);
    renderAll();
  });
});
window.addEventListener("hashchange",route);
window.addEventListener("load",function(){ route(); });
renderAll();
})();
