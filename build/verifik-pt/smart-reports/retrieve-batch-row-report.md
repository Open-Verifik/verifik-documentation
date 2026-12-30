# Obter relatório de linha do Smart Batch

> Obtenha um modelo integrado de relatório composto por linha (colombia_vehicle) com Pontuação de Verificação opcional para uma linha do lote.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/retrieve-batch-row-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch. |
| `rowIndex` | `number` | Yes | — | Índice baseado em 0 da linha dentro do lote. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `score` | `boolean ou string` | No | — | Passe true ou "1" para calcular e incluir verificationScore na resposta. |
| `scoreProfile` | `string` | No | — | Identificador do perfil de pontuação. Informar scoreProfile também habilita score. Example: `fleet_standard`. |

### Example Path Parameters

```json
{
  "id": "id_123456",
  "rowIndex": "rowIndex_123456"
}
```

### Example Query

```json
{
  "score": true,
  "scoreProfile": "fleet_standard"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "reportType": "colombia_vehicle",
    "meta": {
      "plate": "ABC123",
      "documentType": "CC",
      "documentNumber": "123456789",
      "vin": "9FB4SRAC2NM123456",
      "batchName": "Colombia Fleet Inspection",
      "rowIndex": 0,
      "generatedAt": "2026-11-24T20:30:00.000Z"
    },
    "summary": {
      "soatVigente": "VIGENTE",
      "soatVencimiento": "2027-03-15",
      "rtmVigente": "SI",
      "rtmVencimiento": "2027-04-01",
      "tieneGravamenes": "NO",
      "blindado": "NO",
      "pazSalvo": "SI",
      "comparendoCount": 0,
      "sinisterCount": 0
    },
    "blocks": {
      "runt_vehicle_by_plate": {
        "featureCode": "colombia_api_vehicle_complete_by_plate",
        "title": "RUNT — Vehículo",
        "status": "ok",
        "sequence": 1,
        "sections": [
          {
            "id": "identity",
            "title": "Identificación",
            "priority": "high"
          }
        ],
        "displayRows": [],
        "tables": []
      }
    },
    "blockOrder": [
      "runt_vehicle_by_plate"
    ],
    "verificationScore": {
      "version": 1,
      "profile": "fleet_standard",
      "profileLabel": "Fleet Standard",
      "score": 0.96,
      "score100": 96,
      "decision": "approve",
      "band": "low_risk",
      "coverage": 1,
      "coveragePercent": 100
    }
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404 (Lote)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 404 (Linha)

```json
{
  "message": "batch_row_not_found",
  "code": "NotFound"
}
```

Componha o modelo estruturado de relatório de linha para uma única linha (`rowIndex`) de um `SmartBatch`. Este endpoint executa o compositor de relatório integrado da Verifik (`colombia_vehicle`) sobre as saídas de etapas armazenadas da linha e opcionalmente anexa um `verificationScore` quando `score` ou `scoreProfile` é informado.

Se a `BatchConfiguration` do lote não corresponder a um compositor integrado, este endpoint retorna `409 Conflict` (`no_report_composer_for_configuration`). Para templates de relatório personalizados arbitrários, use `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` ou `/generate` em vez disso. Ler este endpoint não consome créditos.

### Notas

- Este endpoint serve apenas relatórios de linha compostos integrados (`colombia_vehicle`). Qualquer outra configuração retorna `409 Conflict` (`no_report_composer_for_configuration`).
- Para templates personalizados, renderização de HTML com tema ou dossiês em PDF para qualquer configuração, use `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` ou `/generate` (veja [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)).
- `verificationScore` é omitido, a menos que `score=true`, `score=1` ou `scoreProfile` seja fornecido.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Obter um Smart Batch](/verifik-pt/smart-reports/retrieve-a-smart-batch)
- [Gerar PDF do Smart Report](/verifik-pt/smart-reports/generate-smart-report-pdf)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report
```

- Parâmetros de caminho: `id`, `rowIndex`
- Parâmetros de consulta: `score`, `scoreProfile`
