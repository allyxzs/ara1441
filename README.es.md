# ARA 1441 — Cosmic Distance Ladder

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Del paralaje a las velas estándar: la escalera de distancias cósmicas como calculadora.

La interfaz web es totalmente trilingüe (EN por defecto, PT, ES), con selector visible y preferencia guardada.

## Qué hace

- Cuatro peldaños: paralaje trigonométrico, período–luminosidad de Cefeidas, vela estándar tipo Ia, flujo de Hubble.
- Cada resultado en parsecs, años luz y megaparsecs, marcado con el peldaño que alcanza esa escala.
- Interfaz de peldaños: haz clic en un peldaño, completa los valores, sube.

![print](assets/print.png)

## Demo (determinista, sin conexión)

```console
$ ./bin/ara1441 demo
Cosmic Distance Ladder — demo (2026-12-18)
  Nearby star (parallax 100 mas)             10.00 pc  (parallax)
  Cepheid P=30 d, m=24                      6.948 Mpc  (cepheids)
  Type Ia supernova m=16                  114.815 Mpc  (type-ia-supernovae)
  Galaxy receding at 70000 km/s          1000.000 Mpc  (hubble-flow)
```

## Gráfico generado por el propio código

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

TypeScript on Node 22+ (native type stripping), zero dependencies. Sin paso de instalación.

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
| `GET /api/demo` | un ejemplo resuelto por peldaño |
| `POST /api/distance` | `{method, parallax_mas|period_days+apparent_mag|apparent_mag|velocity_km_s}` → distancia |

## Pruebas

La cobertura trilingüe está probada: la página servida trae los diccionarios EN/PT/ES con las mismas claves, y los tres README existen y se enlazan.

```console
make check
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:14410`, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias.

## Límites honestos

- Aproximaciones didácticas: ajuste de Cefeidas, M = −19,3 (tipo Ia) y H₀ = 70 km/s/Mpc son valores redondeados.
- Sin corrección de extinción ni propagación de error; las distancias profesionales necesitan ambas.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
