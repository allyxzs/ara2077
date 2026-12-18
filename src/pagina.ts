
export const I18N = {
 en:{title:"Quantum Computing Futures Lab",sub:"Uses, timelines and honest limits — a qubit lattice you can poke.",problem:"Problem",logical:"Logical qubits",perLogical:"Physical per logical",err:"Physical error rate",depth:"Circuit depth",shots:"Shots",run:"Run the lab",result:"Result",physical:"Physical qubits needed",success:"Success probability (toy)",readiness:"Readiness score",timeline:"Timeline band",limits:"Honest limits",note:"A toy model. No quantum hardware, no guaranteed speedup, no date promises."},
 pt:{title:"Laboratório de Futuros da Computação Quântica",sub:"Usos, prazos e limites honestos — uma rede de qubits para explorar.",problem:"Problema",logical:"Qubits lógicos",perLogical:"Físicos por lógico",err:"Taxa de erro física",depth:"Profundidade do circuito",shots:"Amostras (shots)",run:"Executar o laboratório",result:"Resultado",physical:"Qubits físicos necessários",success:"Probabilidade de sucesso (modelo simples)",readiness:"Índice de prontidão",timeline:"Faixa de prazo",limits:"Limites honestos",note:"Modelo simples. Sem hardware quântico, sem aceleração garantida, sem promessa de data."},
 es:{title:"Laboratorio de Futuros de la Computación Cuántica",sub:"Usos, plazos y límites honestos — una red de qubits para explorar.",problem:"Problema",logical:"Qubits lógicos",perLogical:"Físicos por lógico",err:"Tasa de error física",depth:"Profundidad del circuito",shots:"Muestras (shots)",run:"Ejecutar el laboratorio",result:"Resultado",physical:"Qubits físicos necesarios",success:"Probabilidad de éxito (modelo simple)",readiness:"Índice de preparación",timeline:"Franja de plazo",limits:"Límites honestos",note:"Modelo simple. Sin hardware cuántico, sin aceleración garantizada, sin promesas de fecha."}
};
export function pagina(): string { return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>ARA 2077</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#0a0c14;color:#f3f4f6;
background-image:radial-gradient(#fbbf2433 1.5px,transparent 1.6px);background-size:34px 34px}
.wrap{max-width:1180px;margin:auto;padding:24px}header{display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;align-items:start}
h1{font-size:clamp(28px,5vw,52px);margin:6px 0;color:#fbbf24}.sub{color:#cbd5e1;max-width:640px}
.pills{display:flex;gap:8px}.pills button{background:#1c1917;color:#fde68a;border:1px solid #fbbf2466;border-radius:999px;padding:8px 16px;cursor:pointer}
.pills button.on{background:#fbbf24;color:#111827;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:18px;margin-top:20px}
.card{background:rgba(28,25,23,.82);backdrop-filter:blur(10px);border:1px solid #fbbf2433;border-radius:24px;padding:22px}
label{display:block;color:#d6d3d1;margin:12px 0 5px}input,select{width:100%;padding:11px;border-radius:12px;border:1px solid #44403c;background:#0c0a09;color:#fff}
button.run{margin-top:18px;width:100%;padding:14px;border:0;border-radius:999px;background:linear-gradient(90deg,#f59e0b,#fbbf24);font-weight:800;cursor:pointer}
.lattice{display:grid;grid-template-columns:repeat(10,1fr);gap:10px;margin:14px 0}.node{aspect-ratio:1;border-radius:50%;background:#292524;border:2px solid #57534e}
.node.on{background:#fbbf24;box-shadow:0 0 18px #fbbf24}.big{font-size:44px;font-weight:800;color:#fbbf24}
li{color:#e7e5e4;margin:6px 0}.note{color:#a8a29e}
</style></head><body><div class="wrap"><header><div><div>ARA 2077 · 127.0.0.1:20770</div>
<h1 data-i="title"></h1><p class="sub" data-i="sub"></p></div>
<nav class="pills" id="langs"><button data-l="en">EN</button><button data-l="pt">PT</button><button data-l="es">ES</button></nav></header>
<div class="grid"><section class="card">
<label data-i="problem"></label><select id="problem"><option>chemistry</option><option>materials</option><option>cryptography</option><option>optimization</option><option>machine-learning</option></select>
<label data-i="logical"></label><input id="logicalQubits" type="number" value="100">
<label data-i="perLogical"></label><input id="physicalPerLogical" type="number" value="1000">
<label data-i="err"></label><input id="errorRate" type="number" step="0.0001" value="0.001">
<label data-i="depth"></label><input id="circuitDepth" type="number" value="10000">
<label data-i="shots"></label><input id="shots" type="number" value="10000">
<button class="run" id="run" data-i="run"></button><p class="note" data-i="note"></p></section>
<section class="card"><h2 data-i="result"></h2><div class="lattice" id="lat"></div>
<div class="big" id="score">—</div><div data-i="readiness"></div><ul id="out"></ul>
<h3 data-i="limits"></h3><ul id="lim"></ul></section></div></div>
<script>
const I18N=${JSON.stringify(I18N)};let lang=localStorage.getItem("ara2077-lang")||"en";if(!I18N[lang])lang="en";
const $=id=>document.getElementById(id);
for(let i=0;i<60;i++){const d=document.createElement("div");d.className="node";$("lat").appendChild(d)}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;document.querySelectorAll("[data-i]").forEach(e=>e.textContent=I18N[lang][e.dataset.i]);
document.querySelectorAll("#langs button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang))}
document.querySelectorAll("#langs button").forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem("ara2077-lang",lang);apply()});
async function run(){const body={problem:$("problem").value};["logicalQubits","physicalPerLogical","errorRate","circuitDepth","shots"].forEach(k=>body[k]=Number($(k).value));
const r=await (await fetch("/api/analyze",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)})).json();
$("score").textContent=r.readinessScore??"—";
[...$("lat").children].forEach((d,i)=>d.classList.toggle("on",i<Math.round((r.readinessScore||0)/100*60)));
$("out").innerHTML=[[I18N[lang].physical,r.physicalQubits],[I18N[lang].success,r.successProbability],[I18N[lang].timeline,r.timeline]].map(x=>"<li><b>"+x[0]+":</b> "+x[1]+"</li>").join("");
$("lim").innerHTML=(r.honestLimits||[r.error]).map(x=>"<li>"+x+"</li>").join("")}
$("run").onclick=run;apply();run();
</script></body></html>`; }
