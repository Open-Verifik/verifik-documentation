# Previsualizar HTML de plantilla

> Renderiza una plantilla de Smart Report a HTML en memoria sin guardar en la base de datos ni iniciar Chromium
> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

El proxy de Smart-Agent (https://ai.verifik.co) expone las mismas rutas /v2/... y requiere tu propio encabezado Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

Renderiza cualquier definición de plantilla de Smart Report en un documento HTML independiente completamente en memoria. No se crea ni actualiza ningún registro en la base de datos y no se inicia Chromium durante el renderizado de vista previa, manteniendo tiempos de respuesta rápidos para editores interactivos de plantillas, comprobaciones de verificación en CI y ciclos de diseño con IA.

En pipelines headless y de IA, usa este endpoint para iterar sobre `sections`, `reportTheme`, márgenes y ajustes del puntaje de verificación (`score`, `scoreProfile`, `scoreScale`) antes de persistir la plantilla con [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) o [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template). Si renderizas una plantilla con tema o puntuación sin proporcionar `steps` ni `results` dentro de `sampleData`, el renderizador inyecta automáticamente datos sintéticos de muestra de conductor para que tu vista previa se muestre completa.

### Notas

- `verificationScore` se incluye en `data` únicamente cuando la puntuación de verificación está activa (`score: true` o habilitada en `reportTheme`).
- Debido a que este endpoint renderiza puramente en memoria sin escrituras en base de datos ni lanzamiento de Chromium, resulta ideal para iterar rápidamente el diseño antes de llamar a [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample) para la inspección final de paginación del PDF.
- Al persistir un diseño previsualizado mediante [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template) o [Actualizar una plantilla de reporte](/verifik-es/smart-reports/update-a-report-template), ubica los campos auxiliares de vista previa de nivel superior (`scoreScale`, `themeTokens`, `scoreSettings`) dentro de `reportTheme` (`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`).

### Relacionados

- [Descripción general de SmartReports](/verifik-es/smart-reports)
- [Guía de API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y Agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de SmartReports](/verifik-es/resources/smart-reports-webhooks)
- [Listar perfiles de puntaje](/verifik-es/smart-reports/list-score-profiles)
- [Generar diseño de plantilla](/verifik-es/smart-reports/generate-template-layout)
- [Descargar muestra de plantilla](/verifik-es/smart-reports/download-template-sample)
- [Crear una plantilla de reporte](/verifik-es/smart-reports/create-a-report-template)

### Vista previa `system_dossier` y metadatos `whiteLabel`

Envía `renderMode: "system_dossier"`, `language` opcional (`"es" | "en" | "pt"`) y `systemBranding` para previsualizar el dossier A4 bloqueado sin costo (`$0.00` incluso con `hideVerifikBranding: true`). La respuesta incluye metadatos `whiteLabel` (`included`, `addonUsd`, `isSandbox`) para informar al usuario antes de generar un PDF real.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `renderMode`, `language`, `systemBranding`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
