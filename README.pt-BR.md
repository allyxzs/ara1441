# ARA 1441 — Cosmic Distance Ladder

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Da paralaxe às velas padrão: a escada de distâncias cósmicas como calculadora.

A interface web é totalmente trilíngue (EN padrão, PT, ES), com seletor visível e preferência salva.

## O que faz

- Quatro degraus: paralaxe trigonométrica, período–luminosidade das Cefeidas, vela padrão tipo Ia, fluxo de Hubble.
- Todo resultado em parsecs, anos-luz e megaparsecs, marcado com o degrau que alcança aquela escala.
- Interface de degraus: clique num degrau, preencha os valores, suba.

![print](assets/print.png)

## Demo (determinística, offline)

```console
$ ./bin/ara1441 demo
Cosmic Distance Ladder — demo (2026-12-18)
  Nearby star (parallax 100 mas)             10.00 pc  (parallax)
  Cepheid P=30 d, m=24                      6.948 Mpc  (cepheids)
  Type Ia supernova m=16                  114.815 Mpc  (type-ia-supernovae)
  Galaxy receding at 70000 km/s          1000.000 Mpc  (hubble-flow)
```

## Gráfico gerado pelo próprio código

![grafico](assets/grafico.svg)

## Como rodar

TypeScript on Node 22+ (native type stripping), zero dependencies. Sem etapa de instalação.

```console
./bin/ara1441 demo
./bin/ara1441 distance exemplo/distancia.json
./bin/ara1441 grafico assets/grafico.svg
./bin/ara1441 serve        # http://127.0.0.1:14410
make check
```

## API local

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1441","porta":14410}` |
| `GET /api/demo` | um exemplo resolvido por degrau |
| `POST /api/distance` | `{method, parallax_mas|period_days+apparent_mag|apparent_mag|velocity_km_s}` → distância |

## Testes

A cobertura trilíngue é testada: a página servida traz os dicionários EN/PT/ES com as mesmas chaves, e os três READMEs existem e se linkam.

```console
make check
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:14410`, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências.

## Limites honestos

- Aproximações didáticas: ajuste das Cefeidas, M = −19,3 (tipo Ia) e H₀ = 70 km/s/Mpc são valores arredondados.
- Sem correção de extinção nem propagação de erro; distâncias profissionais precisam dos dois.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
