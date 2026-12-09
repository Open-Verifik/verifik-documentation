# Recuperar el esquema de entrada de una configuración

> Inspecciona los campos requeridos, campos opcionales, JSON Schema, ID de plantilla y entrada de ejemplo de una Batch Configuration

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-configuration-input-schema/
Resuelve el contrato exacto de entrada para una `BatchConfiguration` guardada antes de enviar filas. Este endpoint devuelve `preferredReportTemplate` (recurriendo a la última `SmartReportTemplate` activa vinculada a la configuración), `webhookUrl`, `stepCount`, `estimatedCreditsPerRow`, `requiredFields`, `optionalFields`, un `jsonSchema` estándar y una carga útil `exampleInput` lista para enviar.

El resolvedor omite automáticamente pasos deshabilitados, opciones de `dependencyGroup` inactivas, indicadores internos y campos ya suministrados mediante `parameterDefaults` o encadenamiento de pasos en `visitaFlow` (`{{results.N.field}}`), mientras reasigna los nombres de columnas según `inputFieldMapping`. Esta ruta está registrada antes de `/{id}` para que `/input-schema` se resuelva directamente, y también está disponible como la herramienta MCP `smart_report_get_input_schema`.

### Endpoint

```
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
```

También es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/batch-configurations/{id}/input-schema` usando tu propio encabezado `Authorization: Bearer ` por cliente. La ejecución compartida x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Authorization | `Bearer ` |

El token debe ser un **JWT de cliente**. Las credenciales faltantes o inválidas devuelven `401 Unauthorized`.

### Parámetros

| Nombre | Tipo   | Requerido | Descripción                                        |
| ------ | ------ | --------- | -------------------------------------------------- |
| `id`   | string | Sí        | ObjectId de `BatchConfiguration` a inspeccionar.   |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "67d1b4a0e4f5a60718293b12";
    const res = await fetch(`https://api.verifik.co/v2/batch-configurations/${id}/input-schema`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "67d1b4a0e4f5a60718293b12";
$ch = curl_init("https://api.verifik.co/v2/batch-configurations/" . $id . "/input-schema");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

config_id = "67d1b4a0e4f5a60718293b12"
url = f"https://api.verifik.co/v2/batch-configurations/{config_id}/input-schema"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "os"
)

func main() {
    id := "67d1b4a0e4f5a60718293b12"
    req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/batch-configurations/"+id+"/input-schema", nil)
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()

    var out map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&out)
    fmt.Println(out)
}
```

#### cURL

```bash
curl -sS "https://api.verifik.co/v2/batch-configurations/67d1b4a0e4f5a60718293b12/input-schema" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200

```json
{
    "data": {
        "configurationId": "67d1b4a0e4f5a60718293b12",
        "name": "Colombia Citizen Essential",
        "country": "CO",
        "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "stepCount": 2,
        "estimatedCreditsPerRow": 0.15,
        "requiredFields": [
            {
                "field": "documentType",
                "apiField": "documentType",
                "type": "string",
                "required": true,
                "enum": ["CC", "CE"]
            },
            {
                "field": "documentNumber",
                "apiField": "documentNumber",
                "type": "string",
                "required": true
            }
        ],
        "optionalFields": [],
        "jsonSchema": {
            "type": "object",
            "properties": {
                "documentType": {
                    "type": "string",
                    "enum": ["CC", "CE"]
                },
                "documentNumber": {
                    "type": "string"
                }
            },
            "required": ["documentType", "documentNumber"]
        },
        "exampleInput": {
            "documentType": "CC",
            "documentNumber": "123456789"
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
    "message": "Access forbidden",
    "code": "Forbidden"
}
```

#### 404

```json
{
    "message": "not_found",
    "code": "NotFound"
}
```

### Notas

- Inspeccionar el esquema de entrada no ejecuta consultas y no consume créditos.
- Si `preferredReportTemplate` no está configurado en la configuración, el servidor recurre a la última `SmartReportTemplate` activa vinculada a `{id}` (o `null` si no existe ninguna).
- Cuando `inputFieldMapping` mapea una columna de entrada a un parámetro de API, `requiredFields`, `optionalFields`, `jsonSchema` y `exampleInput` exponen el nombre de columna de entrada mapeado en lugar del nombre de parámetro sin procesar de la API.
- Los valores `{id}` faltantes o pertenecientes a otro cliente devuelven `404` (`not_found`), a diferencia de [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration) que devuelve `200` con `data: null`.
- Para agentes de IA y pipelines headless, este endpoint corresponde a la herramienta MCP `smart_report_get_input_schema`.

### Relacionado

- [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration)
- [Clonar un preset de reporte](/verifik-es/smart-reports/clone-a-report-preset)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
