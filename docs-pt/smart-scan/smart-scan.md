---
id: smart-scan
title: "Smart Scan"
description: "Extração de documentos com IA usando o Scan Agent (POST /v2/ocr/scan-agent), Scan Prompt, integração com a vivacidade de documentos e histórico de validações do SmartScan (/v2/document-validations)."
slug: /smart-scan
---

# Smart Scan

**Smart Scan** é a suíte da Verifik para extração, autenticidade e auditoria de documentos. Combina o **Scan Agent** (`POST /v2/ocr/scan-agent`) para OCR inteligente de identidades e documentos empresariais do mundo todo, o **Scan Prompt** (`POST /v2/ocr/scan-prompt`) para extração com modelos próprios, a **vivacidade de documentos** (`POST /v2/document-liveness`) contra falsificação e a **API de histórico de validações do SmartScan** (`/v2/document-validations`) para buscar, auditar e revisar manualmente os registros extraídos.

:::tip Combine o OCR com a vivacidade de documentos
Antes de extrair campos ou consultar registros oficiais, confirme com a [vivacidade de documentos](/verifik-pt/resources/document-liveness) que a foto enviada é de um documento físico real, e não de uma tela, fotocópia, retrato trocado ou imagem editada. Você também pode repetir essa verificação em qualquer registro do SmartScan enviando `documentValidationId`.
:::

---

## Motores de OCR

| Motor | Endpoint | Ideal para | Status |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-pt/ocr-engines/scan-agent)** *(recomendado)* | `POST /v2/ocr/scan-agent` | Motor principal para identidades do mundo todo, passaportes, carteiras de motorista, MRZ, códigos de barras colombianos PDF417 (`colombianBarcodeValidation`) e extração em JSON estruturado | **Principal (recomendado)** |
| **[Scan Prompt](/verifik-pt/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | Extração por prompt ou modelo para faturas, certificados, contratos e outros documentos | **Ativo** |
| **[Scan Studio](/verifik-pt/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | Endpoint de OCR legado | **Descontinuado: migre para o Scan Agent** |

### Início rápido: Scan Agent (`POST /v2/ocr/scan-agent`)

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

Veja na [referência da API Scan Agent](/verifik-pt/ocr-engines/scan-agent) os tipos de documento aceitos, os esquemas de resposta e a verificação cruzada do código de barras colombiano PDF417.

---

## Histórico de validações de documentos do SmartScan (`/v2/document-validations`)

Cada documento processado pelo SmartScan ou SmartEnroll cria um registro `DocumentValidation` persistente com os campos extraídos por OCR, URLs de imagem pré-assinadas, resultados de verificação em fontes oficiais e a análise `documentLiveness` vinculada.

### Principais endpoints

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | Lista e busca leituras de documentos com paginação e filtros de vivacidade |
| `GET` | `/v2/document-validations/summary` | Obtém os totais dos indicadores e a divisão entre aprovados e falsificados na vivacidade de documentos |
| `GET` | `/v2/document-validations/:id` | Obtém uma leitura com campos de OCR, URLs de imagem pré-assinadas, correspondência no registro e `documentLiveness` preenchido |
| `PUT` | `/v2/document-validations/:id/manual-verification` | Aprova ou rejeita manualmente uma validação de documento |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | Registra uma decisão manual sobre a correspondência do nome (`namesMatch`, `note`); emite o webhook `document_validation_manual_name_reviewed` |

### Filtros de consulta em `GET /v2/document-validations`

| Parâmetro de consulta | Tipo | Descrição |
| --- | --- | --- |
| `search` | `string` | Busca por nome completo extraído, número do documento ou ID do registro |
| `status` | `string` | Filtra por status da validação (ex.: `VALIDATED`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `ASSESSING`) |
| `documentType` | `string` | Filtra por tipo de documento (`CC`, `CE`, `PA`, `DNI`, `INE`, `RG` etc.) |
| `hasDocumentLiveness` | `boolean` | Filtra registros com (`true`) ou sem (`false`) uma verificação `DocumentLiveness` vinculada |
| `livenessStatus` | `string` | Filtra pelo resultado da vivacidade: `live`, `spoof` ou `none` |
| `page` / `perPage` | `number` | Controles de paginação |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Repetir a vivacidade de documentos em uma leitura existente

Para executar ou repetir a vivacidade de documentos em um registro do SmartScan já capturado, chame `POST /v2/document-liveness` com `documentValidationId`:

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

O novo registro `DocumentLiveness` é vinculado automaticamente a `DocumentValidation.documentLiveness`, atualiza os filtros do SmartScan (`hasDocumentLiveness`, `livenessStatus`) e envia `document_liveness_completed` ou `document_liveness_failed` aos webhooks inscritos.

---

## SmartScan pelo MCP da Verifik

Agentes de IA conectados a `https://mcp.verifik.co/mcp` podem gerenciar o histórico do SmartScan diretamente com ferramentas próprias:
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness` (permite repetir com `documentValidationId`)

Veja as instruções de configuração no [guia de IA e MCP](/verifik-pt/ai/mcp).

---

## Documentação relacionada

- [Referência da API Scan Agent](/verifik-pt/ocr-engines/scan-agent) — Motor de OCR principal (`POST /v2/ocr/scan-agent`)
- [Referência da API Scan Prompt](/verifik-pt/ocr-engines/scan-prompt) — Extração com prompt personalizado (`POST /v2/ocr/scan-prompt`)
- [Visão geral da vivacidade de documentos](/verifik-pt/resources/document-liveness): antifalsificação de documentos com 4 análises
- [O objeto Validação de documento](/verifik-pt/resources/the-document-validation-object): esquema completo, com `documentLiveness` e `manualReviewLog`
- [Planos e preços](/verifik-pt/plans-and-pricing): descontos de assinatura globais e unificados para SmartScan e vivacidade de documentos
