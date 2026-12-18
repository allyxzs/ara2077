# ARA 2077 — Laboratório de Futuros da Computação Quântica

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Explore a rede de qubits: o que computadores quânticos podem fazer, quando, e o que honestamente não farão.

## O que faz

Estima qubits físicos necessários, probabilidade de sucesso em modelo simples, erro de amostragem, índice de prontidão e faixa de prazo em cenário para química, materiais, criptografia, otimização e aprendizado de máquina, com limites honestos explícitos.

![print](assets/print.png)

![chart](assets/grafico.svg)

## Saída real da demo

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

## Como rodar

Somente local, zero dependências. Requer Node 22+.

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

## Testes

```sh
make check
```

Node test runner: core math, validation, i18n key parity, READMEs and live local API endpoints.

## Privacidade

Roda só em 127.0.0.1, sem rede externa, sem CDN, sem telemetria. Suas entradas nunca saem desta máquina.

## Limites honestos

Modelo educacional simples — não é previsão de hardware, recomendação de investimento nem promessa de vantagem quântica ou de datas. Correção de erros, custo de entrada/saída e estrutura do algoritmo dominam os resultados reais.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
