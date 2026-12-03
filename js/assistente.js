/* assistente virtual: responde só sobre a Phil-supplier, a partir dos dados do site */
const bn=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const wl='<a href="'+wa("Olá, Phil-supplier! Preciso de ajuda.")+'" target="_blank" rel="noopener">WhatsApp</a>';
const STOP="quanto custa preco precos valor tem tens voces quero queria gostava saber sobre para fazer fazem como onde qual quais isso esta esse essa uma uns umas com sem mais mesmo ainda favor servico servicos".split(" ");
const pr2=s=>s.p==null?"preço combinado no WhatsApp":kz(s.p)+" por "+s.u;
const RULES=[
[/historia|fundador|fundou|quem criou|quem fundou|quem somos|quem e a phil|sobre a phil|sobre nos|origem|missao|visao|filemon|quando (foi|comecou|nasceu|abriu)|desde quando|criada/,()=>"A Phil-supplier foi fundada a 1 de fevereiro de 2026, em Luanda, por Filemon Canjungo Kavanack, como cyber café e centro de serviços gráficos. Hoje reúne também formação, design gráfico, desenvolvimento de sites, cursos online, venda de produtos, e-books e serviços digitais. A visão é ser uma empresa multifuncional, reconhecida pela qualidade, inovação e diversidade. A história completa está na secção “Sobre nós”."],
[/formacao|cursos? online|design grafico|desenvolvimento de sites?|criar (um )?site|fazer (um )?site|e-?books?|loja online/,()=>"Além do cyber e da gráfica, a Phil-supplier trabalha com formação, design gráfico, desenvolvimento de sites, cursos online, venda de produtos, e-books e serviços digitais. Para detalhes, preços e disponibilidade, fala com a equipa no "+wl+"."],
[/pagamento|pagar|pago|paga |multicaixa|transferencia|dinheiro|cartao/,()=>"Não tenho informação sobre as formas de pagamento. Confirma com a equipa no "+wl+"."],
[/entrega|entregar|domicilio|delivery|levar a casa/,()=>"Não tenho informação sobre entregas. Pergunta à equipa no "+wl+"."],
[/desconto|promocao|oferta|barato/,()=>"Não tenho informação sobre descontos ou promoções. Fala com a equipa no "+wl+"."],
[/prazo|demora|quanto tempo|rapido|urgente|urgencia/,()=>"O prazo depende do serviço e da quantidade. Indica o prazo na descrição do pedido e a equipa confirma contigo no WhatsApp."],
[/quem es tu|es uma ia|es um robo|es humano|es real|como te chamas|teu nome/,()=>"Sou o assistente virtual automático da Phil-supplier. Não sou uma pessoa: respondo só sobre a empresa, com a informação que está no site. Para falar com a equipa, usa o "+wl+"."],
[/ajuda|o que (podes|sabes)|que perguntas/,()=>"Posso falar sobre: serviços e preços, horário, localização, contactos, como fazer o pedido, envio de ficheiros, prazos e a história da Phil-supplier. Experimenta, por exemplo: “quanto custa uma cópia a cores?”"],
[/tchau|adeus|ate logo|ate ja/,()=>"Até logo! Quando precisares, a Phil-supplier está aqui."],
[/cyber digital|como funciona o site|o que e o site/,()=>"O cyber digital é a versão online do nosso cyber: vês os serviços e preços no site, fazes o pedido, escolhes o dia e a hora, e tudo segue para o WhatsApp da Phil-supplier, sem precisares de te deslocar."],
[/obrigad|valeu|agradec/,()=>"De nada! Se precisares de mais alguma coisa sobre a Phil-supplier, é só perguntar."],
[/horario|abre|fecha|aberto|funciona|domingo|sabado/,()=>"Atendemos de segunda a sábado, das 08:00 às 17:00. Ao domingo estamos fechados. Podes marcar o teu horário em “Fazer pedido”."],
[/onde|local|morada|endereco|fica |mapa|chegar|viana|kapalanca|colegio|porto seco/,()=>"Estamos em Viana, Kapalanca, no interior do Colégio Fé, rua direita do Porto Seco, perto dos 3 prédios. Na secção Contactos há o botão “Ver no mapa”."],
[/contact|telefone|numero|whatsapp|e-?mail|ligar|chamada|falar com/,()=>"Contactos da Phil-supplier:\nWhatsApp: +244 953 909 671\nChamadas: +244 921 306 255\nE-mail: philsuppliersuport@gmail.com\n"+wl],
[/ficheiro|documento|imagem|anexar|carregar/,()=>"No formulário de pedido há um campo para juntares documentos ou imagens (até 10). Depois de enviares o pedido, anexa os ficheiros no chat do WhatsApp que se abre."],
[/pedido|pedir|encomend|marcar|agendar|reservar|como fa[cz]o|como funciona/,()=>"É simples: 1) escolhe o serviço; 2) descreve o que precisas; 3) escolhe o dia e a hora livres; 4) envia, e o pedido segue para o WhatsApp da Phil-supplier. Vai a “Fazer pedido”."]
];
function botReply(q){const t=bn(q).trim();
if(/^(ola|oi|ei|bom dia|boa tarde|boa noite)\b/.test(t)&&t.length<25)return "Olá! Sou o assistente da Phil-supplier. Posso ajudar com serviços, preços, horário, localização e pedidos.";
for(const [re,fn] of RULES)if(re.test(t))return fn();
const w=t.split(/[^a-z0-9]+/).filter(x=>(x.length>3||["bi","cv","a4","a5","cor"].includes(x))&&!STOP.includes(x)).map(x=>x==="cv"?"curriculum":(/^cor(es)?$/.test(x)||x.startsWith("color"))?"color":x.replace(/s$/,""));
if(w.length){const sc=s=>w.reduce((a,x)=>a+(bn(s.n+" "+(s.d||"")).includes(x)?2:bn(s.c).includes(x)?1:0),0),m0=SERV.map(s=>[s,sc(s)]).filter(r=>r[1]>0),mx=Math.max(0,...m0.map(r=>r[1])),m=m0.filter(r=>r[1]===mx).map(r=>r[0]);
if(m.length)return m.slice(0,7).map(s=>"• "+s.n+(s.d?" ("+s.d+")":"")+": "+pr2(s)).join("\n")+(m.length>7?"\n… e mais "+(m.length-7)+". Vê tudo em “Serviços e preços”.":"")+"\nPara pedir, vai a “Fazer pedido”."}
if(/servico|catalogo|o que (fazem|tem|oferecem|vendem)/.test(t))return "Temos: cópias, impressão e digitalização, plastificação e encadernação, documentos e trabalhos escolares, fotos, lonas e vinil, placas, letras em corte, reclames e luminosos, brindes e vestuário, e montagem. Diz-me qual te interessa e dou os detalhes.";
if(/preco|quanto|custa|valor/.test(t))return "Diz-me qual serviço te interessa (cópia, impressão, plastificação, lona…) e eu digo o preço. A lista completa está em “Serviços e preços”.";
return "Só posso ajudar com assuntos da Phil-supplier: serviços, preços, horário, localização, pedidos, prazos e a nossa história. Para outro assunto, fala com a equipa no "+wl+"."}
const cm=$("cm");
function addMsg(x,w,h){const d=document.createElement("div");d.className="m "+w;if(h)d.innerHTML=x;else d.textContent=x;cm.appendChild(d);cm.scrollTop=cm.scrollHeight}
function ask(q){q=q.trim().slice(0,300);if(!q)return;addMsg(q,"u");setTimeout(()=>addMsg(botReply(q),"b",1),350)}
$("cq").innerHTML=["Serviços e preços","Horário","Localização","Como pedir","Contactos","Sobre nós","Ajuda"].map(x=>'<button type="button">'+x+'</button>').join("");
$("cq").onclick=e=>{if(e.target.tagName==="BUTTON")ask(e.target.textContent)};
$("bk").onclick=()=>{const o=$("cb").classList.toggle("on");$("bk").setAttribute("aria-expanded",o);
if(o&&!cm.children.length)addMsg("Olá! Sou o assistente da Phil-supplier. Posso ajudar com serviços, preços, horário, localização e pedidos. O que queres saber?","b");if(o)$("ci").focus()};
$("cx").onclick=()=>{$("cb").classList.remove("on");$("bk").setAttribute("aria-expanded","false")};
const send2=()=>{ask($("ci").value);$("ci").value=""};$("cs").onclick=send2;$("ci").onkeydown=e=>{if(e.key==="Enter")send2()};
