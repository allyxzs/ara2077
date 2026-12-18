
import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { pagina } from "./pagina.ts";
export function servidor(porta=20770){
 return createServer(async (req,res)=>{
  const send=(code:number,type:string,body:string)=>{res.writeHead(code,{"content-type":type});res.end(body)};
  if(req.url==="/") return send(200,"text/html; charset=utf-8",pagina());
  if(req.url==="/api/health") return send(200,"application/json",JSON.stringify({ok:true,agente:"ara2077",porta}));
  if(req.url==="/api/demo") return send(200,"application/json",JSON.stringify(demo()));
  if(req.url==="/api/analyze"&&req.method==="POST"){
    let b=""; for await (const ch of req) b+=ch;
    try{ return send(200,"application/json",JSON.stringify(analyze(JSON.parse(b)))); }
    catch(e){ return send(400,"application/json",JSON.stringify({error:String((e as Error).message||e)})); }
  }
  return send(404,"application/json",JSON.stringify({error:"not found"}));
 });
}
