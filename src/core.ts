
export type Caso = { problem: string; logicalQubits: number; physicalPerLogical: number; errorRate: number; circuitDepth: number; shots: number };
export const USES: Record<string, {fit:number; note:string}> = {
  chemistry:{fit:0.9,note:"Molecular simulation is the canonical early fault-tolerant use."},
  optimization:{fit:0.45,note:"Quantum advantage for generic optimization is unproven."},
  cryptography:{fit:0.8,note:"Shor threatens RSA/ECC only at large fault-tolerant scale."},
  "machine-learning":{fit:0.35,note:"Data loading often erases any speedup."},
  materials:{fit:0.85,note:"Strongly correlated materials suit quantum simulation."},
};
const r=(x:number,d=4)=>Math.round(x*10**d)/10**d;
export function analyze(c: Caso) {
  if (!USES[c.problem]) throw new Error("problem must be one of: "+Object.keys(USES).join(", "));
  for (const k of ["logicalQubits","physicalPerLogical","circuitDepth","shots"] as const)
    if (!(c[k]>0)) throw new Error(k+" must be > 0");
  if (!(c.errorRate>0 && c.errorRate<0.5)) throw new Error("errorRate must be in (0, 0.5)");
  const physicalQubits = c.logicalQubits * c.physicalPerLogical;
  // Toy model: each logical gate fails with prob ~ errorRate^2 after correction (distance-3-ish toy).
  const logicalError = Math.min(0.5, c.errorRate*c.errorRate*100);
  const successProbability = Math.exp(-logicalError * c.circuitDepth);
  const samplingError = 1/Math.sqrt(c.shots);
  const scaleScore = Math.max(0, 1 - Math.log10(physicalQubits)/8); // 10^8 physical = 0
  const readiness = r(100*(0.4*USES[c.problem].fit + 0.35*successProbability + 0.25*scaleScore),1);
  const timeline = physicalQubits<=10000 && successProbability>0.5 ? "near-term experiments (toy band)"
    : physicalQubits<=1000000 ? "fault-tolerant prototypes (toy band, years, uncertain)"
    : "large fault-tolerant era (toy band, decade-scale, highly uncertain)";
  return { problem:c.problem, physicalQubits, logicalErrorPerGate:r(logicalError,8),
    successProbability:r(successProbability), samplingError:r(samplingError),
    readinessScore:readiness, timeline, useNote:USES[c.problem].note,
    honestLimits:["Toy error model, not a hardware forecast.","Timelines in quantum computing have repeatedly slipped; treat bands as scenarios, not dates.",
      "No speedup is guaranteed: input/output and error-correction overhead can erase it.",
      "This lab does not run quantum circuits and has no quantum hardware."] };
}
export const DEMO_CASO: Caso = {problem:"chemistry",logicalQubits:100,physicalPerLogical:1000,errorRate:0.001,circuitDepth:10000,shots:10000};
export function demo(){ return {agent:"ara2077",referenceDate:"2026-12-18",input:DEMO_CASO,result:analyze(DEMO_CASO)}; }
export function graficoSvg(): string {
  const rows=Object.entries(USES).map(([k,v],i)=>{
    const w=Math.round(v.fit*520);
    return `<text x="30" y="${70+i*52}" fill="#e5e7eb" font-family="sans-serif" font-size="17">${k}</text><rect x="230" y="${52+i*52}" width="${w}" height="26" rx="8" fill="#fbbf24" opacity="${0.45+v.fit*0.55}"/><text x="${245+w}" y="${70+i*52}" fill="#fbbf24" font-family="sans-serif" font-size="16">${v.fit.toFixed(2)}</text>`;}).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 360"><rect width="860" height="360" fill="#0a0c14"/><text x="30" y="36" fill="#fbbf24" font-family="sans-serif" font-size="22" font-weight="bold">Quantum use-case fit (toy scores, not forecasts)</text>\n${rows}\n</svg>\n`;
}
