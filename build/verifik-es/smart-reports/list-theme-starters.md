# Listar temas iniciales

> Recupera plantillas iniciales integradas con tema visual de Smart Report listas para previsualizar o clonar en plantillas personalizadas
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-theme-starters/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/theme-starters`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | No | — | Filtro de tema opcional: "premium_dark", "light_cards", "editorial", "dashboard" o "smart_enroll_v2" (alias de "light_cards"; se recomienda usar el identificador canónico "light_cards"). |

### Example Query

```json
{
  "theme": "light_cards"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
      }
    }
  ]
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

Recupera las plantillas iniciales integradas con tema visual de Verifik, filtradas opcionalmente por `theme`. Cada plantilla inicial incluye `sections`, `reportTheme`, `sampleData`, propiedades de diseño de página y colores preconfigurados para que puedas lanzar diseños de reporte listos para producción sin armar árboles de secciones desde cero.

En flujos de onboarding headless y agentes de IA, llama a este endpoint para elegir un punto de partida visual curado, previsualízalo de inmediato mediante [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html), personaliza colores de marca o logotipos y guarda tu propia plantilla editable mediante [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template).

### Notas

- `"smart_enroll_v2"` se acepta como alias de `"light_cards"`, aunque se recomienda filtrar por el ID de tema canónico `"light_cards"`.
- Los elementos iniciales devueltos aquí tienen `type: "System"` como referencia. Al guardar una copia personalizada mediante [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template), envía únicamente tu `name` y los campos de diseño (`sections`, `reportTheme`, `sampleData`, colores y ajustes de PDF).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar plantillas de reporte](/verifik-es/smart-reports/list-report-templates)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Listar perfiles de puntaje](/verifik-es/smart-reports/list-score-profiles)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

- Query params: `theme`
