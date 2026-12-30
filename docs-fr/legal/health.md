---
id: health
title: "Santé (Colombie)"
description: "API du registre RETHUS des professionnels de santé et des affiliations à la sécurité sociale en Colombie."
slug: /legal/health
---

# Santé

## Colombie — Couverture de l'API

- **[Colombie — RETHUS (registre des professionnels de santé)](/verifik-fr/legal/colombia-rethus)** — `GET /v2/co/cedula/rethus` avec le **type de document** (CC, CE, PPT) et le **numéro du document**.

- **[Colombie — Affiliations santé et sécurité sociale](/verifik-fr/legal/verify-colombian-affiliations)** — `GET /v2/co/afiliaciones` (EPS, ARL, pension, caisses de compensation, indemnités de fin d'emploi) avec le **type de document**, le **numéro du document** et la **date de délivrance** (`DD/MM/YYYY`).

## Cas d'usage

- **Vérification dans le secteur de la santé** et **vérification des qualifications** (RETHUS)
- Contrôles liés à l'**emploi** et aux **prestations** (affiliations / RUAF)
