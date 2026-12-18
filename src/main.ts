
import { readFileSync } from "node:fs";
import { analyze, demo, graficoSvg } from "./core.ts";
import { servidor } from "./servidor.ts";
const [cmd,arg]=process.argv.slice(2);
if(cmd==="--version"||cmd==="version") console.log("ara2077 1.0.0");
else if(cmd==="demo") console.log(JSON.stringify(demo(),null,2));
else if(cmd==="analyze"){ if(!arg){console.error("usage: ara2077 analyze exemplo/caso.json");process.exit(2)}
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(arg,"utf8"))),null,2)); }
else if(cmd==="grafico") process.stdout.write(graficoSvg());
else if(cmd==="serve"){ const p=20770; servidor(p).listen(p,"127.0.0.1",()=>console.log("ARA 2077 at http://127.0.0.1:"+p)); }
else { console.log("ARA 2077 Quantum Computing Futures Lab\nusage: demo | analyze <caso.json> | grafico | serve | --version"); if(cmd) process.exit(2); }
