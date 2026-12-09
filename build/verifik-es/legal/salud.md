# Salud

> API de RETHUS y afiliaciones de seguridad social en Colombia.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/salud/

## Colombia — Cobertura de API

- **[Colombia — RETHUS (registro de talento humano en salud)](/legal/colombia-rethus)** — `GET /v2/co/cedula/rethus` con **tipo de documento** (CC, CE, PPT) y **número de documento**.

- **[Colombia — Afiliaciones de salud y seguridad social](./verificar-afiliaciones-colombianas.mdx)** — `GET /v2/co/afiliaciones` (EPS, ARL, pensión, cajas de compensación, cesantías) con **`documentType`**, **`documentNumber`** y **`date`** (`DD/MM/AAAA`).

## Casos de uso

- **Verificación** y **habilitación** de personal de salud (RETHUS)
- **Empleo** y **prestaciones** (afiliaciones / RUAF)
