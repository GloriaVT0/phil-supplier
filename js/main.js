/* Phil-supplier: funcionamento do site (menu, serviços, pedido, horários, ficheiros) */
const $=s=>document.getElementById(s),kz=n=>n.toLocaleString("pt-PT").replace(/\u00a0/g," ")+" Kz",wa=m=>"https://wa.me/"+CFG.zap+(m?"?text="+encodeURIComponent(m):"");
["wl","zp"].forEach(i=>$(i).href=wa("Olá, Phil-supplier! Gostava de falar sobre um serviço."));
$("bg").onclick=()=>{const o=$("nv").classList.toggle("open");$("bg").setAttribute("aria-expanded",o)};
$("nv").onclick=e=>{if(e.target.tagName==="A")$("nv").classList.remove("open")};
/* serviços */
const cats=["Todos",...new Set(SERV.map(s=>s.c))];let cat="Todos";
function drawTabs(){$("tabs").innerHTML=cats.map(c=>`<button class="tab${c===cat?" on":""}" data-c="${c}">${c}</button>`).join("")}
function drawGrid(){$("grid").innerHTML=SERV.map((s,i)=>({s,i})).filter(x=>cat==="Todos"||x.s.c===cat).map(({s,i})=>
`<div class="card"><div class="ic"><svg viewBox="0 0 24 24">${IC[s.c]||IC["Documentos"]}</svg></div><h3>${s.n}</h3>${s.d?`<div class="note">${s.d}</div>`:""}<div class="price">${s.p==null?"<small>Preço combinado no WhatsApp</small>":kz(s.p)+" <small>por "+s.u+"</small>"}</div><button class="btn p" data-i="${i}">${s.p==null?"Pedir orçamento":"Pedir este serviço"}</button></div>`).join("")}
$("tabs").onclick=e=>{if(e.target.dataset.c){cat=e.target.dataset.c;drawTabs();drawGrid()}};
$("grid").onclick=e=>{const i=e.target.dataset.i;if(i!==undefined){$("sv").value=i;sync();$("pedido").scrollIntoView()}};
drawTabs();drawGrid();
/* pedido */
$("sv").innerHTML=SERV.map((s,i)=>`<option value="${i}">${s.n}${s.d?" ("+s.d+")":""}${s.p==null?"":" · "+kz(s.p)}</option>`).join("");
const sync=()=>{const s=SERV[$("sv").value];$("un").textContent=s.u?"(por "+s.u+")":""};$("sv").onchange=sync;sync();
$("mn").onclick=()=>$("qt").value=Math.max(1,(+$("qt").value||1)-1);$("pl").onclick=()=>$("qt").value=(+$("qt").value||0)+1;
let cart=[],sel=null;
function drawCart(){$("cl").innerHTML=cart.map((c,i)=>`<li><span>${c.q} × ${c.n}</span><span>${c.p==null?"A combinar":kz(c.q*c.p)} <button class="x" data-r="${i}" aria-label="Remover">✕</button></span></li>`).join("");
$("em").style.display=cart.length?"none":"block";const pr=cart.filter(c=>c.p!=null),np=cart.length-pr.length;$("tt").textContent=kz(pr.reduce((a,c)=>a+c.q*c.p,0))+(np?" + a combinar":"")}
$("add").onclick=()=>{const s=SERV[$("sv").value],q=Math.max(1,+$("qt").value||1);cart.push({n:s.n+(s.d?" ("+s.d+")":""),p:s.p,q,u:s.u});$("qt").value=1;$("er").textContent="";drawCart()};
$("cl").onclick=e=>{if(e.target.dataset.r!==undefined){cart.splice(+e.target.dataset.r,1);drawCart()}};
/* horários: guarda marcações neste aparelho. Para partilhar entre todos os clientes é preciso base de dados (ver instruções). */
const KEY="phil_marcacoes_v1";
const lerM=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){return{}}};
const gravM=m=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(e){}};
function ocupados(d){const h=[...d].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7),r=[],t=[];
for(let m=CFG.abre*60;m<CFG.fecha*60;m+=CFG.passo)t.push(m);for(let k=0;k<3;k++)r.push(fmt(t[Math.abs(h*(k+3)+k*7)%t.length]));
return r.concat((lerM()[d]||[]))}
const fmt=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const hoje=new Date(),fim=new Date(Date.now()+CFG.janela*864e5);$("dt").min=iso(hoje);$("dt").max=iso(fim);
$("dt").onchange=()=>{sel=null;const v=$("dt").value;if(!v)return;const wd=new Date(v+"T12:00").getDay();
if(!CFG.dias.includes(wd)){$("slots").innerHTML='<span class="note">Domingo estamos fechados. Escolhe outro dia.</span>';return}
const occ=ocupados(v),b=[];for(let m=CFG.abre*60;m<CFG.fecha*60;m+=CFG.passo){const h=fmt(m);b.push(`<button type="button" class="slot" data-h="${h}"${occ.includes(h)?" disabled":""}>${h}</button>`)}$("slots").innerHTML=b.join("")};
$("slots").onclick=e=>{const h=e.target.dataset.h;if(!h||e.target.disabled)return;sel=h;document.querySelectorAll(".slot").forEach(s=>s.classList.toggle("on",s.dataset.h===h))};
$("send").onclick=()=>{const er=$("er");
if(!cart.length){const s=SERV[$("sv").value];cart.push({n:s.n+(s.d?" ("+s.d+")":""),p:s.p,q:Math.max(1,+$("qt").value||1),u:s.u});drawCart()}
const nm=$("nm").value.trim(),tl=$("tl").value.trim(),d=$("dt").value;
if(nm.length<2)return er.textContent="Escreve o teu nome.";
if(tl.replace(/\D/g,"").length<9)return er.textContent="Escreve um telefone válido com 9 dígitos.";
if(!d)return er.textContent="Escolhe o dia.";if(!sel)return er.textContent="Escolhe uma hora livre.";
er.textContent="";const m=lerM();(m[d]=m[d]||[]).push(sel);gravM(m);
const tot=cart.filter(c=>c.p!=null).reduce((a,c)=>a+c.q*c.p,0),ac=cart.some(c=>c.p==null),dd=d.split("-").reverse().join("/");
const msg=`Olá, Phil-supplier! Quero fazer um pedido:\n\nNome: ${nm}\nTelefone: ${tl}\nServiços:\n${cart.map(c=>`- ${c.q} × ${c.n}`).join("\n")}\nDescrição: ${$("ds").value.trim()||"(sem descrição)"}${files.length?"\nFicheiros: "+files.map(f=>f.name).join(", ")+" (envio a seguir neste chat)":""}\nDia e hora: ${dd} às ${sel}\nTotal estimado: ${kz(tot)}${ac?" (mais itens a combinar)":""}\n\nPeço que confirmem o pedido.`;
$("dt").onchange();window.open(wa(msg),"_blank","noopener");afterSend()};
drawCart();
/* ficheiros do cliente */
let files=[];
$("fl").onchange=e=>{files=[...e.target.files].slice(0,10);$("fls").textContent=files.length?files.map(f=>f.name+" ("+Math.max(1,Math.round(f.size/1024))+" KB)").join("\n"):"Podes juntar até 10 ficheiros. No fim, anexa-os no chat do WhatsApp."};
function afterSend(){const fn=$("fn");fn.textContent="";if(!files.length)return;
fn.textContent="Falta só um passo: anexa os teus ficheiros no chat do WhatsApp que acabou de abrir.";
if(navigator.canShare&&navigator.canShare({files})){const b=document.createElement("button");b.type="button";b.className="btn o2";b.style.marginTop="10px";b.textContent="Partilhar ficheiros no WhatsApp";b.onclick=()=>navigator.share({files}).catch(()=>{});fn.appendChild(b)}}
