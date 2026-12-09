# Actualizar una configuración de lote

> Actualiza los pasos del flujo, formatos, notificaciones, enlace de plantilla o estado activo de una Batch Configuration

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/update-a-batch-configuration/
Actualiza una `BatchConfiguration` existente propiedad de tu cuenta de cliente. Envía solo los campos que desees cambiar; los campos omitidos conservan sus valores actuales.

Cuando se proporciona `steps`, el servidor normaliza los valores `sequence` faltantes a `index + 1` y acota `retryDelayBaseSeconds` (`>= 1`) y `timeoutSeconds` (`>= 5`). Actualizar `notification` sincroniza automáticamente el Webhook de Verifik asociado, y cambiar `executor` propaga el nuevo ejecutor a los lotes secundarios no terminales. Actualizar una configuración no ejecuta consultas y no consume créditos.

### Endpoint

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

También es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/batch-configurations/{id}` usando tu propio encabezado `Authorization: Bearer ` por cliente. La ejecución compartida x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre        | Valor                  |
| ------------- | ---------------------- |
| Content-Type  | `application/json`     |
| Authorization | `Bearer ` |

El token debe ser un **JWT de cliente**. Las credenciales faltantes o inválidas devuelven `401 Unauthorized`.

### Parámetros

| Nombre | Tipo   | Requerido | Descripción                                   |
| ------ | ------ | --------- | --------------------------------------------- |
| `id`   | string | Sí        | ObjectId de `BatchConfiguration` a actualizar. |

### Cuerpo

Todos los campos del cuerpo son opcionales. Incluye solo las propiedades que deseas actualizar.

| Nombre                    | Tipo     | Requerido | Descripción                                                                                                                                                   |
| ------------------------- | -------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`                    | string   | No        | Nombre visible de la configuración. Recortado, máximo `150` caracteres.                                                                                       |
| `description`             | string   | No        | Resumen opcional del flujo de trabajo. Máximo `800` caracteres.                                                                                               |
| `country`                 | string   | No        | Alcance de país. El servidor recorta espacios y convierte a mayúsculas.                                                                                       |
| `steps`                   | object[] | No        | Reemplaza el arreglo ordenado de pasos. Si falta `sequence`, toma por defecto `index + 1`; `retryDelayBaseSeconds` se ajusta a `>= 1` y `timeoutSeconds` a `>= 5`. |
| `inputFormat`             | string   | No        | Formato de entrada predeterminado: `csv`, `jsonl` o `xlsx`.                                                                                                 |
| `outputFormat`            | string   | No        | Formato de salida predeterminado: `csv`, `jsonl` o `xlsx`.                                                                                                  |
| `mergeStrategy`           | string   | No        | Estrategia de ejecución de pasos: `sequential`, `parallel-independent` o `parallel-with-fallback`.                                                            |
| `notification`            | object   | No        | Configuración de notificaciones de finalización (`webhookUrl` y `emailOnCompletion`). Sincroniza automáticamente un Webhook de Verifik activo cuando se establece `webhookUrl`. |
| `scheduleExpression`      | string   | No        | Expresión de programación para ejecuciones automatizadas.                                                                                                     |
| `preferredReportTemplate` | string   | No        | ObjectId de `SmartReportTemplate` vinculado a esta configuración.                                                                                             |
| `visitaFlow`              | object   | No        | Grafo visual de nodos que define el encadenamiento de pasos (las expresiones `{{results.N.field}}` se excluyen de las entradas manuales en el esquema derivado). |
| `isActive`                | boolean  | No        | Indica si la configuración está activa.                                                                                                                       |
| `executor`                | string   | No        | Destino de ejecución: `queue`, `featureRunner` o `browser` (`featureRunner` se persiste como `browser`). Sincroniza los lotes secundarios no terminales cuando cambia. |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "67d1b4a0e4f5a60718293b12";
    const res = await fetch(`https://api.verifik.co/v2/batch-configurations/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
        body: JSON.stringify({
            name: "Colombia KYC Workflow (Updated)",
            mergeStrategy: "parallel-independent",
            notification: {
                webhookUrl: "https://example.com/webhooks/smart-reports",
                emailOnCompletion: ["compliance@example.com"]
            },
            isActive: true
        }),
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "67d1b4a0e4f5a60718293b12";
$ch = curl_init("https://api.verifik.co/v2/batch-configurations/" . $id);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "name" => "Colombia KYC Workflow (Updated)",
    "mergeStrategy" => "parallel-independent",
    "notification" => [
        "webhookUrl" => "https://example.com/webhooks/smart-reports",
        "emailOnCompletion" => ["compliance@example.com"]
    ],
    "isActive" => true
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

config_id = "67d1b4a0e4f5a60718293b12"
url = f"https://api.verifik.co/v2/batch-configurations/{config_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia KYC Workflow (Updated)",
    "mergeStrategy": "parallel-independent",
    "notification": {
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "emailOnCompletion": ["compliance@example.com"],
    },
    "isActive": True,
}

r = requests.put(url, json=payload, headers=headers)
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
    id := "67d1b4a0e4f5a60718293b12"
    payload := map[string]interface{}{
        "name":          "Colombia KYC Workflow (Updated)",
        "mergeStrategy": "parallel-independent",
        "notification": map[string]interface{}{
            "webhookUrl":        "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": []string{"compliance@example.com"},
        },
        "isActive": true,
    }

    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/batch-configurations/"+id, bytes.NewReader(body))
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
curl -sS -X PUT "https://api.verifik.co/v2/batch-configurations/67d1b4a0e4f5a60718293b12" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia KYC Workflow (Updated)",
    "mergeStrategy": "parallel-independent",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": ["compliance@example.com"]
    },
    "isActive": true
  }'
```

### Respuesta

#### 200

```json
{
    "data": {
        "_id": "67d1b4a0e4f5a60718293b12",
        "name": "Colombia KYC Workflow (Updated)",
        "description": "Core Colombian identity and registry verification for citizens.",
        "country": "CO",
        "executor": "browser",
        "inputFormat": "csv",
        "outputFormat": "csv",
        "mergeStrategy": "parallel-independent",
        "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
        "notification": {
            "webhookUrl": "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": ["compliance@example.com"]
        },
        "isActive": true,
        "steps": [
            {
                "_id": "67d1b4a0e4f5a60718293b13",
                "appFeature": {
                    "_id": "65f0a1b2c3d4e5f607182901",
                    "name": "Colombian Cédula Validation",
                    "code": "co-cedula",
                    "url": "/v2/co/cedula",
                    "method": "GET",
                    "price": 0.05,
                    "smartCheckPrice": 0.05,
                    "country": "Colombia"
                },
                "sequence": 1,
                "enabled": true,
                "parameterDefaults": {},
                "queryMode": "byDocument",
                "inputFieldMapping": {},
                "outputFieldsToKeep": [],
                "maxRetries": 3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds": 30
            }
        ],
        "createdAt": "2026-10-15T14:20:00.000Z",
        "updatedAt": "2026-10-15T15:45:00.000Z"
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

#### 422

```json
{
    "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
    "code": "UnprocessableEntity"
}
```

### Notas

- Enviar `steps` reemplaza todo el arreglo `steps` de la configuración; no modifica pasos individuales parcialmente.
- Los valores `sequence` faltantes dentro de `steps` se normalizan a `index + 1`, `retryDelayBaseSeconds` se acota a `>= 1` y `timeoutSeconds` se acota a `>= 5`.
- Cambiar `executor` sincroniza cualquier lote secundario no terminal que pertenezca a esta configuración.
- Los IDs faltantes o de otro cliente devuelven `404` (`not_found`), mientras que los errores de validación de esquema de Mongoose devuelven `422` (`UnprocessableEntity`).

### Relacionado

- [Recuperar una configuración de lote](/verifik-es/smart-reports/retrieve-a-batch-configuration)
- [Recuperar el esquema de entrada de una configuración](/verifik-es/smart-reports/retrieve-configuration-input-schema)
- [Eliminar una configuración de lote](/verifik-es/smart-reports/delete-a-batch-configuration)
- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [MCP y agentes de IA](/verifik-es/smart-reports/mcp-and-ai-agents)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
