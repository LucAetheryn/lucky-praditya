/* Shared runtime state (EMB = running inside the Live Preview iframe). */
const EMB=window.name==="lpv";
let PUB=null,PVM=false,introOn=false,built=false,FB=false,ready=false,pt;const OPEN=new Set(),prevCnt={};


/* Lucky Praditya brand theme switcher. */
const applyTheme=t=>{
  if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;
};
try{applyTheme(localStorage.getItem("lp_theme"))}catch(e){}
addEventListener("storage",e=>{
  if(e.key==="lp_theme")applyTheme(e.newValue);
});
document.addEventListener("click",e=>{
  if(!e.target.closest||!e.target.closest("[data-theme-toggle]"))return;
  const cur=document.documentElement.dataset.theme||
    (matchMedia("(prefers-color-scheme:light)").matches?"light":"dark");
  const next=cur==="light"?"dark":"light";
  applyTheme(next);
  try{localStorage.setItem("lp_theme",next)}catch(x){}
});
