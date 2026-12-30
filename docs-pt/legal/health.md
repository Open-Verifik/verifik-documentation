---
id: health
title: "Saúde (Colômbia)"
description: "APIs do registro RETHUS de profissionais de saúde e de filiações à seguridade social na Colômbia."
slug: /legal/health
---

# Saúde

## Colômbia — Cobertura da API

- **[Colômbia — RETHUS (registro de profissionais de saúde)](/verifik-pt/legal/colombia-rethus)** — `GET /v2/co/cedula/rethus` com **tipo de documento** (CC, CE, PPT) e **número do documento**.

- **[Colômbia — Filiações à saúde e seguridade social](/verifik-pt/legal/verify-colombian-affiliations)** — `GET /v2/co/afiliaciones` (EPS, ARL, pensão, caixas de compensação, cesantías) com **tipo de documento**, **número do documento** e **data de emissão** (`DD/MM/YYYY`).

## Casos de uso

- **Verificação na área da saúde** e **verificação de credenciais** (RETHUS)
- Verificações de **emprego** e **benefícios** (filiações / RUAF)
