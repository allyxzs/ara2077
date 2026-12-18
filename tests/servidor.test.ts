
import { test } from "node:test"; import assert from "node:assert";
import { servidor } from "../src/servidor.ts";
test("health/demo/analyze endpoints", async ()=>{
 const s=servidor(0); await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));
 const port=(s.address() as any).port;
 try{
  const h=await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
  assert.equal(h.agente,"ara2077");
  const d=await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
  assert.equal(d.result.physicalQubits,100000);
  const p=await (await fetch(`http://127.0.0.1:${port}/api/analyze`,{method:"POST",body:JSON.stringify(d.input)})).json();
  assert.ok(p.readinessScore>0);
  const html=await (await fetch(`http://127.0.0.1:${port}/`)).text();
  assert.ok(html.includes("Quantum")||html.includes("I18N")||html.includes("ara2077-lang"));
 } finally { s.close(); }
});
