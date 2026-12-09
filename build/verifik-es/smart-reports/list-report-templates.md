# Listar plantillas de reporte

> Lista las plantillas de Smart Report disponibles para tu cuenta cliente, incluidas plantillas personalizadas y plantillas base del sistema
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/list-report-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer .

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `batchConfiguration` | `string` | No | — | Filtra plantillas vinculadas a un ObjectId de configuración de SmartBatch específico. |
| `type` | `string` | No | — | Filtra por origen: "client" o "System". Cuando se omite, devuelve las plantillas de tu cliente junto con las plantillas integradas "System". |
| `country` | `string` | No | — | Filtro de país. Se convierte automáticamente a mayúsculas en el servidor (por ejemplo CO, MX o COLOMBIA). |
| `category` | `string` | No | — | Filtro de categoría de dominio: "citizen", "company" o "vehicle". |
| `tier` | `string` | No | — | Filtro de nivel de plantilla: "essential" o "comprehensive". |
| `isActive` | `boolean` | No | — | Filtra por estado activo (true o false). |
| `search` | `string` | No | — | Búsqueda regex sin distinción entre mayúsculas y minúsculas sobre name y systemKey. Al enviarse sin type, busca tanto en tus plantillas como en plantillas "System". |
| `page` | `integer` | No | — | Número de página (base 1). Deben enviarse tanto page como limit juntos para habilitar la paginación en este módulo. |
| `limit` | `integer` | No | — | Tamaño de página. Debe enviarse junto con page para paginar los resultados. Example: `20`. |
| `sort` | `string` | No | `type` | Especificación de ordenamiento. Toma por defecto type: 1, createdAt: -1 (ordenado por tipo de plantilla y más reciente primero). |

### Example Query

```json
{
  "category": "citizen",
  "isActive": "true",
  "page": 1,
  "limit": 20
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "67c1f94b2d8a1c0012a4b301",
      "name": "Driver Background Report",
      "description": "Standard onboarding report for Colombia driver checks",
      "client": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Acme Mobility"
      },
      "batchConfiguration": {
        "_id": "67c1f8102d8a1c0012a4b210",
        "name": "Colombia Driver Onboarding"
      },
      "country": "CO",
      "category": "citizen",
      "isActive": true,
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "identityColor": "#000000",
      "pageBackgroundColor": "#ffffff",
      "reportTheme": "light_cards",
      "thumbnail": {
        "image": "data:image/png;base64,iVBORw0KGgo..."
      },
      "createdAt": "2026-09-10T03:32:00.000Z",
      "updatedAt": "2026-09-10T03:35:12.000Z"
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
  "message": "\"category\" must be one of [citizen, company, vehicle]",
  "code": "MissingParameter"
}
```

Lista las plantillas de Smart Report disponibles para el cliente autenticado. De forma predeterminada, este endpoint devuelve tanto las plantillas personalizadas propiedad de tu cliente como las plantillas integradas `"System"` de Verifik para que puedas descubrir IDs de plantillas reutilizables (`_id`), inspeccionar configuraciones de diseño y tema y elegir una plantilla antes de lanzar ejecuciones de `SmartBatch` o renderizados de muestra.

En pipelines de verificación headless y flujos de agentes de IA, llama primero a este endpoint para localizar una plantilla existente vinculada a una `batchConfiguration`, filtrar plantillas `"System"` integradas por `country`, `category` o `tier`, o verificar si una plantilla personalizada está activa antes de clonarla o actualizarla. Listar plantillas no renderiza PDFs ni consume créditos.

### Notas

- Deben enviarse tanto `page` como `limit` juntos para paginar los resultados. Enviar solo un parámetro sin el otro no activa la paginación.
- Las plantillas `"System"` integradas devueltas en la lista son de solo lectura. Intentar modificarlas o eliminarlas devuelve `403` (`system_template_readonly`). Para personalizar una plantilla inicial, pasa su diseño a [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template).
- Usa [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters) cuando quieras esquemas iniciales limpios agrupados por `reportTheme`.

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)
- [Recuperar una plantilla de reporte](/verifik-es/smart-reports/retrieve-a-report-template)
- [Listar temas iniciales](/verifik-es/smart-reports/list-theme-starters)

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates
```

- Query params: `batchConfiguration`, `type`, `country`, `category`, `tier`, `isActive`, `search`, `page`, `limit`, `sort`
