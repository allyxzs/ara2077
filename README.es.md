# ARA 2077 — Laboratorio de Futuros de la Computación Cuántica

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Explora la red de qubits: qué podrían hacer las computadoras cuánticas, cuándo, y qué honestamente no harán.

## Qué hace

Estima qubits físicos necesarios, probabilidad de éxito en un modelo simple, error de muestreo, índice de preparación y franja de plazo en escenario para química, materiales, criptografía, optimización y aprendizaje automático, con límites honestos explícitos.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Salida real de la demo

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

## Cómo ejecutarlo

Solo local, cero dependencias. Requiere Node 22+.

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

## Pruebas

```sh
make check
```

Node test runner: core math, validation, i18n key parity, READMEs and live local API endpoints.

## Privacidad

Se ejecuta solo en 127.0.0.1, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de esta máquina.

## Límites honestos

Modelo educativo simple — no es un pronóstico de hardware, asesoría de inversión ni promesa de ventaja cuántica o de fechas. La corrección de errores, el costo de entrada/salida y la estructura del algoritmo dominan los resultados reales.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
