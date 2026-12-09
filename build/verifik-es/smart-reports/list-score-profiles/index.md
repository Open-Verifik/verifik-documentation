# Listar perfiles de puntaje

> Lista los perfiles de puntaje de verificación disponibles para plantillas y vistas previas de Smart Report
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-score-profiles/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/score-profiles`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "id": "cabify_driver",
      "name": "Cabify Driver"
    },
    {
      "id": "kyc",
      "name": "KYC"
    },
    {
      "id": "kyb",
      "name": "KYB"
    },
    {
      "id": "fleet",
      "name": "Fleet"
    },
    {
      "id": "vehicle_purchase",
      "name": "Vehicle Purchase"
    },
    {
      "id": "identity_lookup",
      "name": "Identity Lookup"
    },
    {
      "id": "background_check",
      "name": "Background Check"
    },
    {
      "id": "lending",
      "name": "Lending"
    },
    {
      "id": "healthcare_professional",
      "name": "Healthcare Professional"
    },
    {
      "id": "biometrics",
      "name": "Biometrics"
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

Lista todos los perfiles de puntaje de verificación compatibles que pueden vincularse a una plantilla de Smart Report (`reportTheme.scoreProfile`) o pasarse a [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html) (`scoreProfile`).

En interfaces de configuración headless y flujos de agentes de IA, consulta este endpoint antes de habilitar la puntuación para que tu aplicación valide dinámicamente los identificadores `scoreProfile` y evite errores `409` (`unknown_score_profile`) durante la vista previa HTML o el renderizado del reporte. Los perfiles disponibles cubren flujos de conductores, identidad, empresas, flotas, vehículos, crédito, salud y biometría:

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### Notas

- Usa el valor `id` devuelto en `reportTheme.scoreProfile` al crear o actualizar una plantilla, o como `scoreProfile` en [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html).
- Enviar un `scoreProfile` no reconocido a `POST /v2/smart-report-templates/preview-html` devuelve `409` (`unknown_score_profile`).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Previsualizar HTML de plantilla](/verifik-es/smart-reports/preview-template-html)
- [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```
