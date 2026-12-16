const grid=document.querySelector("#products");
const cfg=window.STORE_CONFIG||{products:[]};
for(const item of (cfg.products||[])){
  const card=document.createElement("article");card.className="product";
  const symbol=document.createElement("div");symbol.className="symbol";symbol.textContent=item.icon||"✦";
  const title=document.createElement("h3");title.textContent=item.name;
  const desc=document.createElement("p");desc.textContent=item.description;
  const link=document.createElement("a");link.className="button "+(item.robloxUrl?"gold":"disabled");
  link.textContent=item.robloxUrl?"VER NO ROBLOX ↗":"LINK EM BREVE";
  if(item.robloxUrl){link.href=item.robloxUrl;link.target="_blank";link.rel="noopener";}
  else{link.href="#";link.addEventListener("click",e=>e.preventDefault());}
  card.append(symbol,title,desc,link);grid.append(card);
}
const community=document.querySelector("#community-link");
if(cfg.communityUrl){community.href=cfg.communityUrl;}else{community.hidden=true;}
document.querySelector("#year").textContent=new Date().getFullYear();