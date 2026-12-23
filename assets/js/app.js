(()=>{"use strict";
 const key="hot7-enquiry-items";
 if(/\/(index\.html)?$/.test(location.pathname)){
 const old={"#boutique":"collections.html#boutique","#collections":"collections.html#boutique","#product-detail":"collections.html#product-detail","#size-guide":"collections.html#size-guide","#quote":"contact.html#quote"};
 if(old[location.hash]){location.replace(old[location.hash]);return;}
 }

 const catalogue={
  "Leadership Blazer":{category:"School uniforms",img:"uniforms",desc:"A premium blazer concept for leadership, ceremonies and formal school identity.",details:["Fabric and colour consultation","Crest placement by agreement","Individual or institutional measurements","Bulk-order discussion"]},
  "Daily Uniform Set":{category:"School uniforms",img:"uniforms",desc:"Coordinated shirts, skirts, trousers, dresses and supporting uniform items.",details:["Garment combinations","School colour requirements","Sizing and measurement","Order quantities and timing"]},
  "Staff Shirt Package":{category:"Corporate wear",img:"uniforms",desc:"Professional branded shirts for office, service and hospitality teams.",details:["Fabric and logo requirements","Sizing and fit","Branded apparel options","Quantity and delivery consultation"]},
  "Executive Jacket":{category:"Corporate wear",img:"uniforms",desc:"Smart outerwear for team identity, events and premium presentation.",details:["Fit and material consultation","Colour and branding options","Individual or group orders"]},
  "Custom Occasion Piece":{category:"Bespoke",img:"collections",desc:"A made-to-measure garment concept shaped around the wearer, occasion and individual style.",details:["Style and fabric consultation","Measurements and fit","Design and timing agreed before production"]},
  "Crest & Logo Embroidery":{category:"Embroidery",img:"journal",desc:"Embroidery consultation for uniforms, caps, labels, jackets and branded apparel.",details:["Artwork review","Placement and scale","Thread colours and materials","Quantities and production requirements"]}
 };
 const allowed=Object.keys(catalogue);
 function readSelection(){try{const raw=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(raw)?[...new Set(raw.filter(x=>allowed.includes(x)))]:[]}catch{return []}}
 let selected=readSelection();
 function save(){try{localStorage.setItem(key,JSON.stringify(selected))}catch{}}
 const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
 const box=q("#enquiryBox"), list=q("#enquiryList"), notes=q("#enquiryNotes"), dialog=q("#productDialog");
 let activeProduct=null;
 const toggle=(name)=>{if(!allowed.includes(name))return;if(selected.includes(name))selected=selected.filter(x=>x!==name);else selected.push(name);save();sync()};
 function message(){return ["Hello House of Tonaque, I would like to make an enquiry.",selected.length?"Selected interests:\n"+selected.map(x=>"- "+x).join("\n"):"",notes&&notes.value.trim()?"Additional details:\n"+notes.value.trim():""].filter(Boolean).join("\n\n")}
 function updateLinks(){const m=encodeURIComponent(message());qa("[data-whatsapp]").forEach(a=>a.href="https://wa.me/263776706614?text="+m);qa("[data-email]").forEach(a=>a.href="mailto:info@houseoftonaque.co.zw?subject="+encodeURIComponent("House of Tonaque enquiry")+"&body="+m)}
 function sync(){qa("[data-count]").forEach(el=>el.textContent=String(selected.length));qa("[data-wish]").forEach(b=>{const name=b.dataset.wish;const active=selected.includes(name);b.setAttribute("aria-pressed",String(active));b.textContent=active?"✓ Selected":"♡ Add to enquiry"});if(box)box.textContent=selected.length?selected.length+" selected interest"+(selected.length===1?"":"s"):"No items selected yet. You can still contact us directly.";if(list){list.replaceChildren();selected.forEach(x=>{const li=document.createElement("li");const span=document.createElement("span");span.textContent=x;const btn=document.createElement("button");btn.type="button";btn.textContent="Remove";btn.setAttribute("aria-label","Remove "+x);btn.addEventListener("click",()=>toggle(x));li.append(span,btn);list.append(li)})}updateLinks()}
 qa("[data-wish]").forEach(b=>b.addEventListener("click",()=>toggle(b.dataset.wish)));
 if(notes)notes.addEventListener("input",updateLinks);
 qa(".filter").forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.filter;qa(".filter").forEach(x=>{x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",String(x===b))});let count=0;qa(".product-card").forEach(card=>{card.hidden=f!=="all"&&card.dataset.category!==f;if(!card.hidden)count++});const status=q("#filterStatus");if(status)status.textContent=count+" catalogue options shown"}));
 let previousTrigger;
 qa("[data-detail]").forEach(b=>b.addEventListener("click",()=>{const name=b.dataset.detail, item=catalogue[name];if(!item||!dialog)return;activeProduct=name;previousTrigger=b;q("#detailImage").src="assets/images/editorial/"+item.img+".webp";q("#detailCategory").textContent=item.category;q("#detailTitle").textContent=name;q("#detailDescription").textContent=item.desc;const ul=q("#detailList");ul.replaceChildren();item.details.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li)});q("#detailWish").dataset.wish=name;sync();if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}));
 if(dialog){q("#detailClose").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener("close",()=>{if(previousTrigger)previousTrigger.focus()})}
 const nav=q("#primaryNav"),menu=q("#menuToggle");
 function closeMenu(){if(!nav||!menu)return;nav.classList.remove("active");menu.setAttribute("aria-expanded","false");menu.textContent="Menu"}
 if(nav&&menu){menu.addEventListener("click",()=>{const open=nav.classList.toggle("active");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"Close":"Menu"});nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("active")){closeMenu();menu.focus()}});document.addEventListener("click",e=>{if(nav.classList.contains("active")&&!nav.contains(e.target)&&!menu.contains(e.target))closeMenu()});}
 const intro=q("#intro");if(intro){let seen=false;try{seen=sessionStorage.getItem("hot-intro-seen")==="1";sessionStorage.setItem("hot-intro-seen","1")}catch{}if(!seen&&!matchMedia("(prefers-reduced-motion: reduce)").matches){intro.hidden=false;let done=false;const finish=()=>{if(done)return;done=true;intro.classList.add("closing");setTimeout(()=>{intro.hidden=true},450)};q("#skipIntro").addEventListener("click",finish);setTimeout(finish,1150)}}
 const reveal=qa(".reveal");if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("js");const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");ob.unobserve(e.target)}}),{threshold:.08});reveal.forEach(x=>ob.observe(x))}
 sync();window.addEventListener("storage",e=>{if(e.key===key){selected=readSelection();sync()}});
})();
