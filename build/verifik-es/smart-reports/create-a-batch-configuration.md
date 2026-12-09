# Crear una configuración de lote

> Crea una Batch Configuration personalizada con pasos de verificación ordenados, políticas de reintento y notificaciones opcionales

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/create-a-batch-configuration/
Crea una `BatchConfiguration` personalizada en tu cuenta de cliente autenticada. Define el país objetivo (`country`), los `steps` de verificación ordenados que referencian IDs de `AppFeature` del catálogo, los formatos opcionales de entrada y salida, los parámetros de reintento, un grafo visual `visitaFlow` y las notificaciones de finalización.

Crear una configuración no ejecuta ninguna comprobación ni consume créditos. Ten en cuenta que este endpoint devuelve HTTP `200` (no `201`) con la configuración guardada en `data`. La validación de esquemas la realiza directamente Mongoose, por lo que los campos inválidos o faltantes devuelven `422 UnprocessableEntity`.

### Endpoint

```
POST https://api.verifik.co/v2/batch-configurations
```

También es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/batch-configurations` usando tu propio encabezado `Authorization: Bearer ` por cliente. La ejecución compartida x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Authorization | `Bearer ` |

El token debe ser un **JWT de cliente**. Las credenciales faltantes o inválidas devuelven `401 Unauthorized`.

### Cuerpo

| Nombre                    | Tipo     | Requerido | Descripción                                                                                                                                                  |
| ------------------------- | -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`                    | string   | Sí        | Nombre visible de la configuración. Recortado, máximo `150` caracteres.                                                                                      |
| `country`                 | string   | Sí        | Alcance de país de la configuración. El servidor recorta espacios y convierte a mayúsculas (por ejemplo, `CO`).                                               |
| `steps`                   | object[] | Sí        | Arreglo ordenado de objetos de paso de verificación (consulta los campos de `steps[]` más abajo).                                                            |
| `description`             | string   | No        | Resumen opcional del flujo de trabajo. Máximo `800` caracteres.                                                                                              |
| `executor`                | string   | No        | Destino de ejecución: `queue`, `featureRunner` o `browser`. Por defecto `featureRunner` (persistido como `browser`, mientras que el ejecutor headless corre vía `FeatureRunner`). |
| `inputFormat`             | string   | No        | Formato de entrada predeterminado: `csv`, `jsonl` o `xlsx`. Por defecto `csv`.                                                                               |
| `outputFormat`            | string   | No        | Formato de salida predeterminado: `csv`, `jsonl` o `xlsx`. Por defecto `csv`.                                                                                |
| `mergeStrategy`           | string   | No        | Estrategia de ejecución de pasos: `sequential`, `parallel-independent` o `parallel-with-fallback`. Por defecto `sequential`.                                 |
| `notification`            | object   | No        | Configuración de notificaciones de finalización (`webhookUrl` y `emailOnCompletion`). Consulta los campos de `notification` más abajo.                        |
| `scheduleExpression`      | string   | No        | Expresión de programación opcional para ejecuciones automatizadas.                                                                                           |
| `preferredReportTemplate` | string   | No        | ObjectId de `SmartReportTemplate` vinculado como plantilla de reporte predeterminada para los lotes bajo esta configuración.                                 |
| `visitaFlow`              | object   | No        | Grafo visual de nodos que define el encadenamiento de pasos. Cualquier marcador `{{results.N.field}}` se excluye de las entradas manuales en el esquema derivado. |
| `isActive`                | boolean  | No        | Indica si la configuración está activa. Por defecto `true`.                                                                                                  |

#### Campos del objeto `steps[]`

| Nombre                  | Tipo     | Requerido | Descripción                                                                                                     |
| ----------------------- | -------- | --------- | --------------------------------------------------------------------------------------------------------------- |
| `appFeature`            | string   | Sí        | ObjectId de `AppFeature` a ejecutar para este paso.                                                             |
| `sequence`              | number   | Sí        | Orden de ejecución del paso basado en `1` (`>= 1`).                                                             |
| `enabled`               | boolean  | No        | Indica si este paso se ejecuta durante la ejecución del lote. Por defecto `true`.                               |
| `parameterDefaults`     | object   | No        | Valores de parámetros estáticos o expresiones `{{results.N.field}}` fijados a este paso. Por defecto `{}`.      |
| `queryMode`             | string   | No        | Selector opcional de grupo de dependencias cuando la funcionalidad admite múltiples modos de consulta.          |
| `inputFieldMapping`     | object   | No        | Mapea nombres de columnas de entrada a nombres de parámetros de API (`inputColumn -> apiParam`). Por defecto `{}`. |
| `outputFieldsToKeep`    | string[] | No        | Subconjunto de campos de salida a conservar en los resultados tabulares. Por defecto `[]`.                      |
| `maxRetries`            | number   | No        | Número máximo de reintentos ante fallos transitorios del paso (`>= 0`). Por defecto `3`.                        |
| `retryDelayBaseSeconds` | number   | No        | Retraso base de retroceso en segundos (`>= 1`). Por defecto `4`.                                                |
| `timeoutSeconds`        | number   | No        | Tiempo de espera de ejecución del paso en segundos (`>= 5`). Por defecto `30`.                                  |

#### Campos del objeto `notification`

| Nombre              | Tipo     | Requerido | Descripción                                                                                                          |
| ------------------- | -------- | --------- | -------------------------------------------------------------------------------------------------------------------- |
| `webhookUrl`        | string   | No        | Endpoint HTTPS al que notificar cuando se complete el lote. Al enviar `webhookUrl` se sincroniza automáticamente un Webhook de Verifik activo para tu cliente. |
| `emailOnCompletion` | string[] | No        | Lista de direcciones de correo electrónico de destinatarios a notificar cuando termine un lote.                      |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const res = await fetch("https://api.verifik.co/v2/batch-configurations", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
        body: JSON.stringify({
            name: "Colombia KYC Workflow",
            description: "Validate citizen ID and run background checks",
            country: "CO",
            inputFormat: "csv",
            outputFormat: "csv",
            mergeStrategy: "sequential",
            steps: [
                {
                    appFeature: "65f0a1b2c3d4e5f607182901",
                    sequence: 1,
                    enabled: true,
                    parameterDefaults: {
                        documentType: "CC"
                    },
                    maxRetries: 3,
                    retryDelayBaseSeconds: 4,
                    timeoutSeconds: 30
                }
            ],
            notification: {
                webhookUrl: "https://example.com/webhooks/smart-reports",
                emailOnCompletion: ["ops@example.com"]
            }
        }),
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/batch-configurations");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "name" => "Colombia KYC Workflow",
    "description" => "Validate citizen ID and run background checks",
    "country" => "CO",
    "inputFormat" => "csv",
    "outputFormat" => "csv",
    "mergeStrategy" => "sequential",
    "steps" => [
        [
            "appFeature" => "65f0a1b2c3d4e5f607182901",
            "sequence" => 1,
            "enabled" => true,
            "parameterDefaults" => [
                "documentType" => "CC"
            ],
            "maxRetries" => 3,
            "retryDelayBaseSeconds" => 4,
            "timeoutSeconds" => 30
        ]
    ],
    "notification" => [
        "webhookUrl" => "https://example.com/webhooks/smart-reports",
        "emailOnCompletion" => ["ops@example.com"]
    ]
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/batch-configurations"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia KYC Workflow",
    "description": "Validate citizen ID and run background checks",
    "country": "CO",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "steps": [
        {
            "appFeature": "65f0a1b2c3d4e5f607182901",
            "sequence": 1,
            "enabled": True,
            "parameterDefaults": {"documentType": "CC"},
            "maxRetries": 3,
            "retryDelayBaseSeconds": 4,
            "timeoutSeconds": 30,
        }
    ],
    "notification": {
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "emailOnCompletion": ["ops@example.com"],
    },
}

r = requests.post(url, json=payload, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "bytes"
    "encoding/json"
    "fmt"
    "net/http"
    "os"
)

func main() {
    payload := map[string]interface{}{
        "name":          "Colombia KYC Workflow",
        "description":   "Validate citizen ID and run background checks",
        "country":       "CO",
        "inputFormat":   "csv",
        "outputFormat":  "csv",
        "mergeStrategy": "sequential",
        "steps": []map[string]interface{}{
            {
                "appFeature":            "65f0a1b2c3d4e5f607182901",
                "sequence":              1,
                "enabled":               true,
                "parameterDefaults":     map[string]string{"documentType": "CC"},
                "maxRetries":            3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds":        30,
            },
        },
        "notification": map[string]interface{}{
            "webhookUrl":        "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": []string{"ops@example.com"},
        },
    }

    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/batch-configurations", bytes.NewReader(body))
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
curl -sS -X POST "https://api.verifik.co/v2/batch-configurations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia KYC Workflow",
    "description": "Validate citizen ID and run background checks",
    "country": "CO",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "steps": [
      {
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {
          "documentType": "CC"
        },
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": ["ops@example.com"]
    }
  }'
```

### Respuesta

#### 200

```json
{
    "data": {
        "_id": "67d1c100e4f5a60718293c01",
        "name": "Colombia KYC Workflow",
        "description": "Validate citizen ID and run background checks",
        "country": "CO",
        "executor": "browser",
        "inputFormat": "csv",
        "outputFormat": "csv",
        "mergeStrategy": "sequential",
        "steps": [
            {
                "_id": "67d1c100e4f5a60718293c02",
                "appFeature": "65f0a1b2c3d4e5f607182901",
                "sequence": 1,
                "enabled": true,
                "parameterDefaults": {
                    "documentType": "CC"
                },
                "inputFieldMapping": {},
                "outputFieldsToKeep": [],
                "maxRetries": 3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds": 30
            }
        ],
        "notification": {
            "webhookUrl": "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": ["ops@example.com"]
        },
        "isActive": true,
        "createdAt": "2026-10-15T15:00:00.000Z",
        "updatedAt": "2026-10-15T15:00:00.000Z"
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

#### 422

```json
{
    "message": "BatchConfiguration validation failed: name: Path `name` is required.",
    "code": "UnprocessableEntity"
}
```

### Notas

- El éxito devuelve HTTP **`200`** (no `201`) con el documento creado en `data`.
- Este endpoint no tiene middleware de Joi; la validación de esquemas de Mongoose exige los campos requeridos y las restricciones numéricas, devolviendo `422 UnprocessableEntity` en caso de fallo.
- Cuando `executor` es `"featureRunner"` (el valor predeterminado), el servidor persiste `"browser"` en el documento de configuración mientras que el ejecutor headless continúa ejecutando mediante `FeatureRunner`.
- Establecer `notification.webhookUrl` crea o sincroniza automáticamente un Webhook de Verifik activo para tu cliente.
- A continuación, llama a [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema) para inspeccionar los campos derivados y `exampleInput` antes de ejecutar un reporte.

### Relacionado

- [Listar configuraciones de lote](/verifik-es/smart-reports/list-batch-configurations)
- [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
