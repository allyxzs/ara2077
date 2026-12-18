# ARA 2077 — Quantum Computing Futures Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Poke the qubit lattice: what quantum computers might do, when, and what they honestly won't.

## What it does

Estimates physical-qubit needs, a toy success probability, sampling error, readiness score and a scenario timeline band for chemistry, materials, cryptography, optimization and machine-learning problems, with explicit honest limits.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Real demo output

```json
{
  "agent": "ara2077",
  "referenceDate": "2026-12-18",
  "input": {
    "problem": "chemistry",
    "logicalQubits": 100,
    "physicalPerLogical": 1000,
    "errorRate": 0.001,
    "circuitDepth": 10000,
    "shots": 10000
  },
  "result": {
    "problem": "chemistry",
    "physicalQubits": 100000,
    "logicalErrorPerGate": 0.0001,
    "successProbability": 0.3679,
    "samplingError": 0.01,
    "readinessScore": 58.3,
    "timeline": "fault-tolerant prototypes (toy band, years, uncertain)",
    "useNote": "Molecular simulation is the canonical early fault-tolerant use.",
    "honestLimits": [
      "Toy error model, not a hardware forecast.",
      "Timelines in quantum computing have repeatedly slipped; treat bands as scenarios, not dates.",
      "No speedup is guaranteed: input/output and error-correction overhead can erase it.",
      "This lab does not run quantum circuits and has no quantum hardware."
    ]
  }
}
```

Example input: `exemplo/caso.json`

## Run it

Local only, zero dependencies. Requires Node 22+.

```sh
make check
./bin/ara2077 demo
./bin/ara2077 analyze exemplo/caso.json
./bin/ara2077 grafico > assets/grafico.svg
./bin/ara2077 serve   # http://127.0.0.1:20770
./bin/ara2077 --version
```

The web UI is fully trilingual (EN/PT/ES selector, saved in localStorage, English by default).

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2077","porta":20770}`
- `GET /api/demo`
- `POST /api/analyze` with the example JSON shape

## Tests

```sh
make check
```

Node test runner: core math, validation, i18n key parity, READMEs and live local API endpoints.

## Privacy

Runs only on 127.0.0.1, no external network, no CDN, no telemetry. Your inputs never leave this machine.

## Honest limits

Toy educational model only — not a hardware forecast, investment advice or a promise of quantum advantage or dates. Error correction, input/output overhead and algorithm structure dominate real outcomes.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
