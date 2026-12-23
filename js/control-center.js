/* Control Center (admin UI, Live Preview wiring, editors). */
const TABS=[["dash","Overview"],["cont","Profile"],["conn","Connections"],["highlights","Highlights"],["now","Now"],["sec","Navigation"],["stack","Tech Stack"],["look","Look & Motion"],["seo","SEO"],["data","Backup & Security"]];
const HINT={dash:"Your site at a glance.",cont:"Name, role, tagline, About text, and availability.",sec:"Show, hide, rename, and reorder sections.",highlights:"Tap an item to edit it. Use + to add one.",stack:"Technologies for the marquee and categories.",now:"What you are doing right now.",conn:"Your platforms, links, and neon colors.",look:"Glass blur and animation settings.",seo:"Title and description for search engines.",data:"Export, import, or reset everything."};
const TGO={dash:"home",cont:"home",sec:"home",highlights:"highlights",stack:"skills",now:"now",conn:"connect",look:"home",seo:"home",data:"home"},DW={desk:1280,tab:820,mob:390};
const AIC={dash:"M4 4h7v7H4zM13 4h7v4h-7zM13 12h7v8h-7zM4 15h7v5H4z",cont:"M5 20c1-8 13-8 14 0M12 4a3.5 3.5 0 1 1 0 7a3.5 3.5 0 1 1 0-7z",conn:"M10.5 11L6 6.5M13.5 11L18 6.5M12 14v4.5M12 10.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 1 1 0-3zM5.5 6h.01M18.5 6h.01M12 20h.01",highlights:"M12 3q0 9 9 9q-9 0-9 9q0-9-9-9q9 0 9-9z",now:"M12 4a8 8 0 1 0 8 8M12 8v4l3 2",stack:"M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",sec:"M4 6h16M4 12h16M4 18h10",look:"M4 8h9M17 8h3M4 16h3M11 16h9M15 6v4M9 14v4",seo:"M11 4a7 7 0 1 1 0 14a7 7 0 1 1 0-14zM16 16l4 4",data:"M12 3l8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6z",more:"M5 12h.01M12 12h.01M19 12h.01"};
const aic=k=>`<svg class="aic" viewBox="0 0 24 24" aria-hidden="true"><path d="${AIC[k]}"/></svg>`;
const tabBtn=(k,label)=>`<button type="button" role="tab" data-tab="${k}">${aic(k)}<span>${label||TABS.find(t=>t[0]===k)[1]}</span></button>`;
const NAV=[["",["dash"]],["Content",["cont","conn","highlights","now","stack"]],["Website",["sec","look","seo"]],["System",["data"]]];
const LOGKEY="lp_admin_log";
const readLog=()=>{try{const a=JSON.parse(localStorage.getItem(LOGKEY)||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}};
const addLog=t=>{try{localStorage.setItem(LOGKEY,JSON.stringify([{t,at:Date.now()},...readLog()].slice(0,6)))}catch(e){}};
const when=v=>{const d=new Date(v);return isNaN(d)?"Unknown":d.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})};
function dashHTML(){const d=draft,pub=d.connections.filter(x=>x.show&&x.pub&&x.url).length,hl=d.highlights.filter(h=>h.show!==false).length,sec=d.sections.filter(s=>s.show).length;
  const stat=(v,l,k)=>`<button type="button" class="kpi" data-tab="${k}"><b>${v}</b><span>${l}</span></button>`;
  const todo=[];if(d.maint)todo.push(["Maintenance mode is on. Visitors see “Back soon”.","dash"]);
  if(!LOCAL&&Auth.aal!=="aal2")todo.push(["MFA is not verified, so saving is blocked.","data"]);
  const noUrl=d.connections.filter(x=>x.show&&!x.url).length;if(noUrl)todo.push([`${noUrl} enabled connection${noUrl>1?"s have":" has"} no URL.`,"conn"]);
  const noLink=d.highlights.filter(h=>h.show!==false&&!h.url).length;if(noLink)todo.push([`${noLink} highlight${noLink>1?"s have":" has"} no original link.`,"highlights"]);
  const sb_=LOCAL?`<p class="state warn">Local mode</p><p class="mu">Not connected to Supabase. Changes stay in this browser.</p>`:`<p class="state ${Auth.aal==="aal2"?"good":"warn"}">${Auth.aal==="aal2"?"Connected":"Connected, read only"}</p><dl><dt>Account</dt><dd>${esc(Auth.user?.email||"Unknown")}</dd><dt>MFA</dt><dd>${Auth.aal==="aal2"?"Verified (AAL2)":"Not verified"}</dd><dt>Server version</dt><dd>${DB.ver?when(DB.ver):"Unavailable"}</dd></dl><div class="tl"><button type="button" data-a="sbcheck">Check connection</button></div>`;
  const act=readLog(),latest=[...d.highlights].filter(h=>h.date).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);
  return `<div class="dash"><div class="kpis">${stat(d.maint?"Paused":"Live","Site status","dash")}${stat(pub,"Public links","conn")}${stat(hl,"Highlights","highlights")}${stat(`${sec}/${d.sections.length}`,"Sections shown","sec")}</div>
  <section class="panel"><h3>Supabase</h3>${sb_}</section>
  <section class="panel"><h3>Needs attention</h3>${todo.length?`<ul class="rows">${todo.map(([t,k])=>`<li><button type="button" data-tab="${k}">${t}</button></li>`).join("")}</ul>`:`<p class="mu">Nothing to fix.</p>`}</section>
  <section class="panel wide"><h3>Shortcuts</h3><div class="quick">${tabBtn("highlights","Highlights")}${tabBtn("conn","Connections")}${tabBtn("cont","Profile")}${tabBtn("look","Look & Motion")}</div></section>
  <section class="panel"><h3>Recent activity</h3>${act.length?`<ul class="log">${act.map(a=>`<li><b>${esc(a.t)}</b><span>${when(a.at)}</span></li>`).join("")}</ul>`:`<p class="mu">Saves and imports made on this device appear here.</p>`}</section>
  <section class="panel"><h3>Latest highlights</h3>${latest.length?`<ul class="log">${latest.map(h=>`<li><b>${esc(h.t)}</b><span>${esc(fmt(h.date))}</span></li>`).join("")}</ul>`:`<p class="mu">No dated highlights yet.</p>`}</section>
  <section class="panel wide">${chk("Maintenance mode","maint",d.maint)}${NOTE()}</section></div>`}
const SPEC={highlights:[["t","Title"],["cat","Category"],["date","Date"],["d","Description","area"]],now:[["k","Label"],["v","Text"]],skills:[["k","Group"],["v","Tools (comma separated)"]],links:[["u","URL"]]};
const fld=(l,p,v,t,o)=>t==="area"?`<label class="f"><span>${l}</span><textarea rows="3" data-p="${p}">${esc(v)}</textarea></label>`:t==="sel"?`<label class="f"><span>${l}</span><select data-p="${p}">${o.map(x=>`<option ${x===v?"selected":""}>${x}</option>`).join("")}</select></label>`:`<label class="f"><span>${l}</span><input data-p="${p}" value="${esc(v)}"></label>`;
const chk=(l,p,v)=>`<label class="f"><input type="checkbox" data-p="${p}" ${v?"checked":""}> ${l}</label>`;
const tools=(n,i,d)=>`<div class="tl"><button data-a="up" data-arr="${n}" data-i="${i}" aria-label="Up">▲</button><button data-a="dn" data-arr="${n}" data-i="${i}" aria-label="Down">▼</button>${d?`<button data-a="del" data-arr="${n}" data-i="${i}">Delete</button>`:""}</div>`;
function list(n){const add=n!=="links";return (add?`<button class="btn" data-a="add" data-arr="${n}">Add</button><div style="height:12px"></div>`:"")+draft[n].map((x,i)=>`<div class="bx">${n==="links"?`<b>${esc(x.l)}</b>`:""}${SPEC[n].map(([k,l,t,o])=>fld(l,`${n}.${i}.${k}`,x[k],t,o)).join("")}${chk("Visible",`${n}.${i}.show`,x.show)}${tools(n,i,add)}</div>`).join("")}
function bodyHTML(){const d=draft;
  if(tab==="dash")return dashHTML();
  if(tab==="sec")return d.sections.map((s,i)=>`<div class="bx">${fld("Title",`sections.${i}.t`,s.t)}${chk("Visible",`sections.${i}.show`,s.show)}${chk("In search and menu",`sections.${i}.nav`,s.nav)}${tools("sections",i,false)}</div>`).join("");
  if(tab==="cont")return fld("Name","name",d.name)+fld("Role","role",d.role)+fld("Tagline","tagline",d.tagline)+fld("About","about",d.about,"area")+fld("Contact message","contact",d.contact,"area")+fld("Footer","footer",d.footer)+chk("Show availability","avail.show",d.avail.show)+fld("Availability text","avail.text",d.avail.text);
  if(tab==="conn")return connAdmin();
  if(tab==="highlights")return hlAdmin();
  if(tab==="stack")return chk("Show technology marquee","stack.marquee",d.stack.marquee)+d.stack.cats.map((x,i)=>`<div class="bx">${fld("Category",`stack.cats.${i}.k`,x.k)}${fld("Technologies (comma separated)",`stack.cats.${i}.v`,x.v,"area")}</div>`).join("")+`<div class="note">Only list tools you actually use. Official logos are available for: ${ICON_NAMES.join(", ")}. Other names appear as text only, with no substitute icon.</div>`;
  if(SPEC[tab])return list(tab);
  if(tab==="look")return `<label class="f"><span>Glass blur: ${d.look.glass}px</span><input type="range" min="6" max="40" data-p="look.glass" value="${d.look.glass}"></label>`+chk("Animation","anim.on",d.anim.on)+chk("Opening animation (Star Chaser, plays once per visit)","anim.intro",d.anim.intro)+`<div class="tl" style="margin-bottom:12px"><button data-a="replay">Replay intro in preview</button></div>`+chk("Scroll reveal","anim.reveal",d.anim.reveal)+fld("Speed","anim.speed",String(d.anim.speed),"sel",["0.5","1","1.5","2"])+`<div class="note">Reduced-motion on the device always wins. Light theme, parallax, and page transitions are not in this prototype.</div>`;
  if(tab==="seo")return fld("Title","seo.title",d.seo.title)+fld("Description","seo.desc",d.seo.desc,"area");
  return (LOCAL?`<div class="note"><b>Publishing (local mode).</b> Edits are saved only in this browser. Copy the JSON below into <code>site-config.json</code> to publish.</div>`:`<div class="note"><b>Backup &amp; import.</b> The JSON below is a full export of the current draft. Importing only changes the draft until you press Save.</div>`)+`<label class="f"><span>JSON (copy to export, paste then Apply to import)</span><textarea id="json" rows="10">${esc(JSON.stringify(draft,null,1))}</textarea></label><div class="tl"><button data-a="copyj">Copy JSON</button><button data-a="imp">Apply import</button><button data-a="reset">Restore published defaults</button></div>`+dataExtra()}
function shell(){const base=location.pathname.includes("/admin/")?"./":"./admin/",brand=`<span class="admin-brand-logos"><img class="admin-brand-logo logo-light" src="${base}admin-icons/brand/lp-nav-light.jpg" alt="Lucky Praditya" width="34" height="34"><img class="admin-brand-logo logo-dark" src="${base}admin-icons/brand/lp-nav-dark.jpg" alt="Lucky Praditya" width="34" height="34"></span>`;
  const out=`<button type="button" data-theme-toggle>Theme</button><button type="button" data-a="exit">View site</button>${LOCAL?"":`<button type="button" data-au="logout">Log out</button>`}`;
  $("#adm").innerHTML=`<div class="ax" id="ax"><nav class="nav" aria-label="Control Center"><div class="brand">${brand}<b>Control Center</b></div><div class="navl" role="tablist">${NAV.map(([g,ks])=>(g?`<p>${g}</p>`:"")+ks.map(k=>tabBtn(k)).join("")).join("")}</div><div class="navf">${out}</div></nav><aside class="ae"><div class="ah">${brand}<div class="ttl"><h2 id="ttl"></h2><p class="hint" id="hint"></p></div><button type="button" class="mb" data-a="mv">Preview</button></div><div class="bd" id="bd"></div><div class="sv"><span id="dirty">${SAVEDTXT()}</span><button type="button" data-a="disc">Discard</button><button type="button" class="pr" data-a="save">Save</button></div></aside><section class="ap"><div class="ph"><b>Live preview</b>${[["desk","Desktop"],["tab","Tablet"],["mob","Mobile"]].map(([k,l])=>`<button class="dv" data-dev="${k}">${l}</button>`).join("")}<button class="mb" data-a="mv">Back to editor</button></div><div class="pf"><iframe id="pvf" name="lpv" title="Live preview of your website"></iframe></div></section><div class="sheet" id="sheet" hidden><div class="sheetb" role="dialog" aria-label="More pages">${["now","stack","sec","look","seo","data"].map(k=>tabBtn(k)).join("")}<div class="navf">${out}</div></div></div><nav class="bot" aria-label="Sections">${tabBtn("dash","Home")}${tabBtn("cont","Profile")}${tabBtn("conn","Links")}${tabBtn("highlights","Highlights")}<button type="button" data-a="more" aria-expanded="false">${aic("more")}<span>More</span></button></nav></div>`;
  const f=$("#pvf");f.onload=()=>post();f.srcdoc=SRC;fit();admin();toast(LOCAL?"Changes are saved only in this browser. Use Backup to export and publish.":"Signed in. Changes are saved to Supabase when you press Save.");
  setTimeout(()=>{if(!ready&&$("#pvf")){FB=true;$("#pvf").remove();$(".pf").append($("#site"));post()}},2500)}
function fit(){const f=$("#pvf"),b=f&&f.parentElement;if(!f||!b)return;const w=b.clientWidth,h=b.clientHeight;if(innerWidth<960){Object.assign(f.style,{width:w+"px",height:h+"px",transform:"none",left:"0px"});return}const W=DW[dev],k=Math.min(1,w/W);Object.assign(f.style,{width:W+"px",height:(h/k)+"px",transform:`scale(${k})`,transformOrigin:"top left",left:Math.max(0,(w-W*k)/2)+"px"})}
addEventListener("resize",fit);
function post(go){clearTimeout(pt);pt=setTimeout(()=>{if(FB){const c=clone(draft);c.anim.reveal=false;render(c,true)}else{const f=$("#pvf");if(f&&f.contentWindow)f.contentWindow.postMessage({lpv:1,cfg:draft,go},"*")}
  const d=$("#dirty");if(d){const x=JSON.stringify(draft)!==JSON.stringify(saved);d.textContent=x?"● Unsaved changes":SAVEDTXT();$("#ax").classList.toggle("dirty",x)}},120)}
function fold(){[...$("#bd").children].filter(x=>x.classList.contains("bx")&&x.querySelector("[data-p]")).forEach((x,i)=>{const t=x.querySelector("h3,.cx b")?.textContent||x.querySelector('input[data-p]:not([type=checkbox]):not([type=color]):not([type=range]):not([type=file]):not([type=date])')?.value||"Item "+(i+1),k=tab+"."+i,d=document.createElement("details"),sm=document.createElement("summary"),n=document.createElement("div");d.className="bx";d.dataset.k=k;if(OPEN.has(k))d.open=true;sm.textContent=t;n.className="in";while(x.firstChild)n.append(x.firstChild);d.append(sm,n);x.replaceWith(d)})}
function admin(go){const bd=$("#bd");if(!bd)return;const L=({conn:draft.connections,highlights:draft.highlights,now:draft.now}[tab]||[]).length;if(prevCnt[tab]!=null&&L>prevCnt[tab])OPEN.add(tab+"."+(tab==="conn"?L-1:0));prevCnt[tab]=L;
  bd.innerHTML=bodyHTML();fold();$("#hint").textContent=HINT[tab]||"";
  document.querySelectorAll("#adm [role=tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  $("#ax").dataset.view=tab;$("#ttl").textContent=TABS.find(t=>t[0]===tab)[1];fit();
  document.querySelectorAll("#adm .dv").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dev===dev));post(go)}
$("#adm").addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.k){d.open?OPEN.add(d.dataset.k):OPEN.delete(d.dataset.k)}},true);
const sheet=on=>{const s=$("#sheet");if(!s)return;s.hidden=!on;$("#adm [data-a=more]").setAttribute("aria-expanded",on)};
$("#adm").addEventListener("click",e=>{if(e.target.id==="sheet")sheet(false)});
addEventListener("keydown",e=>{if(e.key==="Escape")sheet(false)});
const clone=o=>JSON.parse(JSON.stringify(o)),mv=(a,i,d)=>{const j=i+d;if(j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]]};
$("#adm").addEventListener("input",e=>{const p=e.target.dataset.p;if(!p)return;const k=p.split(".");let t=draft;k.slice(0,-1).forEach(x=>t=t[x]);let v=e.target.type==="checkbox"?e.target.checked:e.target.value;if(p==="anim.speed"||p==="look.glass"||/\.glow$/.test(p))v=+v;t[k.at(-1)]=v;PV(k);if(e.target.type==="checkbox"||e.target.tagName==="SELECT")admin();else post()});
$("#adm").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset,A=d.a;
  if(d.tab){tab=d.tab;sheet(false);$("#ax").classList.remove("pvw");admin(TGO[tab]);$("#bd").scrollTop=0;return}
  if(A==="more"){sheet($("#sheet").hidden);return}
  if(d.dev){dev=d.dev;fit();document.querySelectorAll("#adm .dv").forEach(x=>x.setAttribute("aria-pressed",x.dataset.dev===dev));return}
  if(A==="mv"){$("#ax").classList.toggle("pvw");setTimeout(fit,50);post(TGO[tab])}
  else if(A==="replay"){$("#ax").classList.add("pvw");setTimeout(()=>{fit();if(FB)startIntro(true);else $("#pvf")?.contentWindow.postMessage({lpv:1,replay:1},"*")},150)}
  else if(A==="save"){if(LOCAL){if(persist(draft)){saved=clone(draft);addLog("Saved in this browser");toast("Saved in this browser.");admin()}else toast("Could not save: browser storage is blocked.")}else saveRemote(b)}
  else if(A==="disc"){draft=clone(saved);admin();toast("Unsaved changes discarded.")}
  else if(A==="exit"){if(location.pathname.includes("/admin/")){if(JSON.stringify(draft)===JSON.stringify(saved)||confirm("You have unsaved changes. Leave anyway?"))location.assign("../")}else{location.hash="";route()}}
  else if(A==="addc"){const p=$("#newp").value;draft.connections.push({id:"c"+Date.now().toString(36),p,name:p==="custom"?"New platform":"",user:"",url:"",color:"",icon:"",glow:40,show:true,pub:true,hl:true});admin()}
  else if(A==="addh"){draft.highlights.unshift({t:"New highlight",d:"",date:new Date().toISOString().slice(0,10),url:"",plat:"",type:"Announcement",pin:false,thumb:"",sync:false,show:true});admin()}
  else if(A==="clr"){draft[d.arr][+d.i][d.f]="";admin()}
  else if(A==="up"||A==="dn"){mv(draft[d.arr],+d.i,A==="up"?-1:1);admin()}
  else if(A==="del"){draft[d.arr].splice(+d.i,1);admin()}
  else if(A==="add"){const n=clone(DEF()[d.arr][0]);draft[d.arr].unshift(n);admin()}
  else if(A==="sbcheck"){b.disabled=true;Auth.probe().then(st=>{toast(st==="ok"?"Supabase connection is working.":st==="mfa"?"Connected. MFA verification is required.":"Could not verify the connection.");admin()})}
  else if(A==="copyj")navigator.clipboard?.writeText($("#json").value).then(()=>toast("JSON copied."),()=>toast("Select the text and copy manually."));
  else if(A==="imp"){try{draft=normCfg(JSON.parse($("#json").value));addLog("Imported JSON into draft");admin();toast("Imported into draft. Press Save to keep.")}catch(x){toast("Invalid JSON. Nothing changed.")}}
  else if(A==="reset"){draft=PUB?clone(PUB):DEF();admin();toast("Defaults restored in draft. Press Save to keep.")}
  else if(A&&ADM_EXT[A])ADM_EXT[A](b)});
let SAVING=false;
async function saveRemote(btn){if(SAVING)return;SAVING=true;const t=btn.textContent;btn.disabled=true;btn.textContent="Saving…";toast("Saving to Supabase…");
  try{const r=await DB.save(draft);saved=clone(r.cfg);draft=clone(r.cfg);PUB=clone(r.cfg);addLog(r.verified?"Saved and verified":"Saved, read-back differs");admin();
    toast(r.verified?"Saved and verified"+(r.uploaded?" ("+r.uploaded+" image"+(r.uploaded>1?"s":"")+" uploaded).":"."):"Saved, but the read-back differs. Download a backup and check.");
    if(r.warnings.length)setTimeout(()=>toast(r.warnings.slice(0,2).join(" · ")),3200)}
  catch(e){if(!Auth.handle(e))toast(Auth.msg(e))}
  finally{SAVING=false;btn.disabled=false;btn.textContent=t}}
$("#adm").addEventListener("change",e=>{const f=e.target;if(f.type!=="file"||!f.files[0])return;readImg(f.files[0],+f.dataset.w,f.dataset.fmt).then(u=>{const k=f.dataset.up.split(".");draft[k[0]][k[1]][k[2]]=u;admin()},()=>toast("Could not read that image."))});
