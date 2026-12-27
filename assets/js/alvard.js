(function(){
"use strict";
var d=document,h=d.documentElement,L=h.lang||"en",AR=L==="ar",ROOT=window.ALV_ROOT||"";
h.classList.remove("no-js");
var T=AR?{none:"لا توجد نتائج — اكتب لنا وسنساعدك",all:"عرض كل الخدمات",ok:"تم فتح الرسالة — شكراً لك",sent:"تم الإرسال. سنتواصل معك قريباً."}:
         {none:"No match — tell us what you need and we'll help",all:"Browse all services",ok:"Message opened — thank you",sent:"Sent. We will contact you shortly."};

/* ---- theme ---- */
function setTheme(t){h.setAttribute("data-theme",t);h.setAttribute("data-bs-theme",t);try{localStorage.setItem("alvTheme",t)}catch(e){}
  var m=d.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#0a0b0f":"#f8f5ee"}
d.querySelectorAll("[data-theme-toggle]").forEach(function(b){b.addEventListener("click",function(){setTheme(h.getAttribute("data-theme")==="dark"?"light":"dark")})});

/* ---- nav ---- */
var nv=d.querySelector(".nav-alv");
function navState(){if(!nv)return;var s=scrollY>30||(d.querySelector("#nv.show"));nv.classList.toggle("solid",!!s)}
addEventListener("scroll",navState,{passive:true});navState();
var nvc=d.getElementById("nv");if(nvc){nvc.addEventListener("shown.bs.collapse",navState);nvc.addEventListener("hidden.bs.collapse",navState)}

/* ---- reveal + counters ---- */
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}})},{threshold:.12}):null;
d.querySelectorAll(".rv,[data-count]").forEach(function(el){io?io.observe(el):el.classList.add("in")});
function count(el){var to=+el.dataset.count,s=performance.now();(function f(t){var p=Math.min(1,(t-s)/1600);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}

/* ---- rotator ---- */
var r=d.querySelector("[data-rotate]");
if(r&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var w=r.dataset.rotate.split("|"),i=0;setInterval(function(){i=(i+1)%w.length;r.style.opacity=0;setTimeout(function(){r.textContent=w[i];r.style.opacity=1},300)},2600)}

/* ---- hero canvas: drifting gold triangle lattice ---- */
var c=d.getElementById("net");
if(c&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  var x=c.getContext("2d"),P=[],W,H,dpr=Math.min(2,devicePixelRatio||1),mx=-1e4,my=-1e4,vis=true;
  function size(){W=c.offsetWidth;H=c.offsetHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.min(70,Math.round(W*H/20000));P=[];for(var k=0;k<n;k++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28})}
  size();addEventListener("resize",size);
  c.parentElement.addEventListener("mousemove",function(e){var b=c.getBoundingClientRect();mx=e.clientX-b.left;my=e.clientY-b.top;var mk=d.querySelector(".hero-mark");if(mk)mk.style.transform="translateY(-50%) translate("+((mx/W-.5)*-24)+"px,"+((my/H-.5)*-24)+"px)"});
  if(io)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(c);
  (function loop(){requestAnimationFrame(loop);if(!vis)return;x.clearRect(0,0,W,H);
    for(var a=0;a<P.length;a++){var p=P[a];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      var dm=Math.hypot(p.x-mx,p.y-my);if(dm<150){p.x+=(p.x-mx)/dm*.5;p.y+=(p.y-my)/dm*.5}
      for(var b=a+1;b<P.length;b++){var q=P[b],dd=Math.hypot(p.x-q.x,p.y-q.y);if(dd<140){x.strokeStyle="rgba(212,174,85,"+(1-dd/140)*.28+")";x.lineWidth=.8;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
      x.fillStyle=a%7===0?"rgba(232,207,140,.95)":"rgba(212,174,85,.55)";x.beginPath();x.arc(p.x,p.y,a%7===0?2:1.2,0,7);x.fill()}})();
}

/* ---- search ---- */
var IDX=window.ALV_INDEX||null,idxLoading=false;
function loadIdx(cb){if(IDX){cb&&cb();return}if(idxLoading){return}idxLoading=true;var s=d.createElement("script");s.src=ROOT+"assets/js/search-"+L+".js";s.onload=function(){IDX=window.ALV_INDEX||[];cb&&cb()};d.head.appendChild(s)}
function norm(s){return(s||"").toLowerCase().replace(/[ً-ْ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function find(q){q=norm(q).trim();if(!q||!IDX)return[];var ws=q.split(/\s+/);
  return IDX.map(function(e){var hs=norm(e.t+" "+e.d+" "+e.k),s=0;ws.forEach(function(w){if(norm(e.t).indexOf(w)>-1)s+=3;else if(hs.indexOf(w)>-1)s+=1;else s-=5});return[s,e]}).filter(function(a){return a[0]>0}).sort(function(a,b){return b[0]-a[0]}).slice(0,8).map(function(a){return a[1]})}
function bind(inp,box){if(!inp)return;var sel=-1;
  function draw(){if(!IDX){loadIdx(draw);return}var res=find(inp.value);sel=-1;if(!inp.value.trim()){box.classList.remove("show");box.innerHTML="";return}
    box.innerHTML=res.length?res.map(function(e){return'<a href="'+ROOT+e.u+'"><i class="bi '+e.i+'"></i><div>'+esc(e.t)+'<small>'+esc(e.d)+'</small></div></a>'}).join(""):
      '<a href="'+ROOT+(AR?"ar/":"")+'contact.html"><i class="bi bi-comment-dots"></i><div>'+T.none+'</div></a><a href="'+ROOT+(AR?"ar/":"")+'sitemap.html"><i class="bi bi-diagram-project"></i><div>'+T.all+'</div></a>';
    box.classList.add("show")}
  inp.addEventListener("input",draw);inp.addEventListener("focus",draw);
  inp.addEventListener("keydown",function(e){var as=box.querySelectorAll("a");if(!as.length)return;
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();sel=(sel+(e.key==="ArrowDown"?1:-1)+as.length)%as.length;as.forEach(function(a,k){a.classList.toggle("on",k===sel)})}
    if(e.key==="Enter"){e.preventDefault();(as[sel]||as[0]).click()}});
  d.addEventListener("click",function(e){if(!box.contains(e.target)&&e.target!==inp&&!box.closest(".modal"))box.classList.remove("show")})}
bind(d.getElementById("heroFind"),d.getElementById("heroResults"));bind(d.getElementById("modalFind"),d.getElementById("modalResults"));
var sm=d.getElementById("searchModal");
if(sm){sm.addEventListener("shown.bs.modal",function(){d.getElementById("modalFind").focus()});
  d.addEventListener("keydown",function(e){var inField=/input|textarea|select/i.test(d.activeElement.tagName);if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k")||(e.key==="/"&&!inField)){e.preventDefault();bootstrap.Modal.getOrCreateInstance(sm).show()}})}

/* ---- filters ---- */
d.querySelectorAll("[data-filter]").forEach(function(b){b.addEventListener("click",function(){var f=b.dataset.filter;
  d.querySelectorAll("[data-filter]").forEach(function(o){o.classList.toggle("active",o===b)});
  d.querySelectorAll("[data-cat]").forEach(function(p){p.style.display=(f==="all"||p.dataset.cat===f)?"":"none"})})});

/* ---- lead form: endpoint (if configured) else WhatsApp / email ---- */
var EP=(d.querySelector('meta[name="alvard-form-endpoint"]')||{}).content||"";
d.querySelectorAll("form[data-lead]").forEach(function(f){f.addEventListener("submit",function(e){e.preventDefault();
  if(!f.checkValidity()){f.classList.add("was-validated");return}
  var v=function(n){var el=f.elements[n];return el?el.value.trim():""};
  var msg=(AR?"طلب استشارة — موقع الفرد جروب":"Consultation request — Alvard Group website")+"\n"+(AR?"الاسم: ":"Name: ")+v("name")+"\n"+(AR?"الشركة: ":"Company: ")+v("company")+"\n"+(AR?"التواصل: ":"Contact: ")+v("contact")+"\n"+(AR?"الخدمة: ":"Service: ")+v("service")+"\n"+v("message");
  var via=(e.submitter&&e.submitter.value)||"wa",note=f.querySelector(".form-note");
  if(EP&&via==="send"){fetch(EP,{method:"POST",headers:{"Accept":"application/json","Content-Type":"application/json"},body:JSON.stringify({name:v("name"),company:v("company"),contact:v("contact"),service:v("service"),message:v("message"),lang:L,page:location.href,ref:document.referrer,hp:v("website"),utm:location.search.slice(1)})}).then(function(r){if(!r.ok)throw 0;location.href=ROOT+(AR?"ar/":"")+"thanks.html"}).catch(function(){if(note)note.textContent=AR?"تعذّر الإرسال — تواصل معنا عبر واتساب.":"Could not send — please use WhatsApp instead."});return}
  if(note)note.textContent=T.ok;
  location.href=via==="mail"?"mailto:info@alvardgroup.com?subject="+encodeURIComponent((AR?"طلب استشارة: ":"Consultation: ")+v("service"))+"&body="+encodeURIComponent(msg):"https://wa.me/201222787727?text="+encodeURIComponent(msg)})});

/* ---- home-climate savings estimator: upper bounds only (30% system, up to 60% with good insulation), never a promise ---- */
var cr=d.getElementById("bill");
if(cr){var out=d.getElementById("saveOut"),bo=d.getElementById("billOut"),ins=d.getElementById("ins");
  var nf=function(n){return Math.round(n/10)*10};
  function upd(){var b=+cr.value,pct=ins.checked?.60:.30,loc=AR?"ar-EG":"en-US";
    bo.textContent=b.toLocaleString(loc);out.textContent=nf(b*pct).toLocaleString(loc)}
  cr.addEventListener("input",upd);ins.addEventListener("change",upd);upd()}

/* ---- home-climate size guide (indicative range only) ---- */
var ar_=d.getElementById("area");
if(ar_){var ao=d.getElementById("areaOut"),so=d.getElementById("sizeOut");
  var sz=function(){var a=+ar_.value,loc=AR?"ar-EG":"en-US",lo=a*.12,hi=a*.18,f=function(n){return n.toLocaleString(loc,{maximumFractionDigits:0})},g=function(n){return(n/3.517).toLocaleString(loc,{maximumFractionDigits:0})};
    ao.textContent=a.toLocaleString(loc);so.textContent=f(lo)+" – "+f(hi)+(AR?" كيلوواط":" kW")+"\n"+g(lo)+" – "+g(hi)+(AR?" طن تبريد":" TR")};
  ar_.addEventListener("input",sz);sz()}

/* ---- Bitrix24 chat / open-line widget (opt-in via <meta name="alvard-chat" content="https://cdn.bitrix24.com/...loader.js">), loaded on first interaction ---- */
var CH=(d.querySelector('meta[name="alvard-chat"]')||{}).content||"";
if(/^https:\/\/[a-z0-9.-]*bitrix24\.[a-z.]+\//i.test(CH)){var ld=function(){["scroll","pointerdown","keydown"].forEach(function(t){removeEventListener(t,ld)});var s=d.createElement("script");s.async=true;s.src=CH+"?"+(Date.now()/60000|0);d.head.appendChild(s)};["scroll","pointerdown","keydown"].forEach(function(t){addEventListener(t,ld,{once:true,passive:true})})}
/* ---- analytics (opt-in via <meta name="alvard-analytics" content="plausible:domain | ga:G-XXXX">) + event hooks ---- */
var AN=(d.querySelector('meta[name="alvard-analytics"]')||{}).content||"";
window.dataLayer=window.dataLayer||[];
function track(n,p){p=p||{};window.dataLayer.push(Object.assign({event:n},p));try{if(window.plausible)window.plausible(n,{props:p});if(window.gtag)window.gtag("event",n,p)}catch(e){}}
window.alvTrack=track;
if(AN){var kind=AN.split(":")[0],val=AN.slice(kind.length+1),sc=d.createElement("script");sc.async=true;
  if(kind==="plausible"){sc.defer=true;sc.dataset.domain=val;sc.src="https://plausible.io/js/script.js";d.head.appendChild(sc);window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}}
  else if(kind==="ga"){sc.src="https://www.googletagmanager.com/gtag/js?id="+val;d.head.appendChild(sc);window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",val)}}
d.addEventListener("click",function(e){var a=e.target.closest("a,button");if(!a)return;var h=a.getAttribute("href")||"",pg={page:location.pathname};
  if(h.indexOf("wa.me")>-1)track("click_whatsapp",pg);else if(h.indexOf("tel:")===0)track("click_phone",pg);else if(h.indexOf("mailto:")===0)track("click_email",pg);else if(a.dataset.track)track(a.dataset.track,pg)});
d.querySelectorAll("form[data-lead]").forEach(function(f){f.addEventListener("submit",function(){if(f.checkValidity())track("lead_submit",{service:(f.elements.service||{}).value||"",lang:L})})});
})();
