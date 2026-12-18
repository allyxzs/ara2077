
import { test } from "node:test"; import assert from "node:assert";
import { analyze, demo, graficoSvg, DEMO_CASO } from "../src/core.ts";
import { I18N, pagina } from "../src/pagina.ts";
import { readFileSync, existsSync } from "node:fs";
test("physical qubits multiply",()=>assert.equal(analyze(DEMO_CASO).physicalQubits,100000));
test("success probability in (0,1]",()=>{const s=analyze(DEMO_CASO).successProbability;assert.ok(s>0&&s<=1)});
test("worse error rate lowers success",()=>assert.ok(analyze({...DEMO_CASO,errorRate:0.01}).successProbability<analyze(DEMO_CASO).successProbability));
test("unknown problem rejected",()=>assert.throws(()=>analyze({...DEMO_CASO,problem:"x"})));
test("invalid error rate rejected",()=>assert.throws(()=>analyze({...DEMO_CASO,errorRate:0.9})));
test("demo deterministic",()=>assert.deepEqual(demo(),demo()));
test("grafico is svg with accent",()=>assert.ok(graficoSvg().includes("#fbbf24")));
test("i18n key parity en/pt/es",()=>{const k=Object.keys(I18N.en).sort();assert.deepEqual(Object.keys(I18N.pt).sort(),k);assert.deepEqual(Object.keys(I18N.es).sort(),k)});
test("page has selector + localStorage + EN default",()=>{const h=pagina();assert.ok(h.includes('data-l="pt"')&&h.includes("localStorage")&&h.includes('||"en"'))});
test("three READMEs exist and link each other",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){assert.ok(existsSync(f));const t=readFileSync(f,"utf8");assert.ok(t.includes("README.pt-BR.md")&&t.includes("README.es.md"))}});
