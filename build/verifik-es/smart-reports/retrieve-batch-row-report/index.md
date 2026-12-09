# Recuperar reporte de fila de Smart Batch

> Recupera un modelo de reporte de fila compuesto integrado (colombia_vehicle) con Verification Score opcional para una fila de lote.

> Canonical docs: https://docs.verifik.co/verifik-es/smart-reports/retrieve-batch-row-report/
Compone el modelo estructurado de reporte de fila para una sola fila (`rowIndex`) de un `SmartBatch`. Este endpoint ejecuta el compositor de reportes integrado de Verifik (`colombia_vehicle`) sobre las salidas de pasos almacenadas de la fila y adjunta opcionalmente un `verificationScore` cuando se pasa `score` o `scoreProfile`.

Si la `BatchConfiguration` del lote no coincide con un compositor integrado, este endpoint devuelve `409 Conflict` (`no_report_composer_for_configuration`). Para plantillas de reporte personalizadas arbitrarias, usa en su lugar `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` o `/generate`. Consultar este endpoint no consume créditos.

### Endpoint

```text
GET https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report
```

Este endpoint también es accesible a través del proxy de Smart-Agent en `https://ai.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report` usando tu propio encabezado `Authorization: Bearer ` por cliente. La ejecución compartida x402 está bloqueada con `403 Forbidden`.

### Encabezados

| Nombre          | Valor                  | Descripción                                         |
| --------------- | ---------------------- | --------------------------------------------------- |
| `Content-Type`  | `application/json`     | Formato de carga útil de la solicitud.              |
| `Authorization` | `Bearer ` | JWT delimitado al cliente (`authUser.clientId`).    |

### Parámetros de ruta

| Nombre     | Tipo   | Requerido | Descripción                                    |
| ---------- | ------ | --------- | ---------------------------------------------- |
| `id`       | string | Sí        | ObjectId de `SmartBatch`.                      |
| `rowIndex` | number | Sí        | Índice en base `0` de la fila dentro del lote. |

### Parámetros de consulta

| Nombre         | Tipo               | Requerido | Descripción |
| -------------- | ------------------ | --------- | ----------- |
| `score`        | boolean o string   | No        | Pasa `true` o `"1"` para calcular e incluir `verificationScore` en la respuesta. |
| `scoreProfile` | string             | No        | Identificador del perfil de puntuación. Proporcionar `scoreProfile` también habilita `score`. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";
  const rowIndex = 0;

  const { data } = await axios.get(
    `https://api.verifik.co/v2/smart-batches/${batchId}/rows/${rowIndex}/report`,
    {
      params: {
        score: true,
        scoreProfile: "fleet_standard",
      },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$batchId = "6801a2b3c4d5e6f7a8b9c0d3";
$rowIndex = 0;
$query = http_build_query([
    "score" => "true",
    "scoreProfile" => "fleet_standard",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/rows/" . $rowIndex . "/report?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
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

batch_id = "6801a2b3c4d5e6f7a8b9c0d3"
row_index = 0
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/rows/{row_index}/report"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "score": "true",
    "scoreProfile": "fleet_standard",
}

response = requests.get(url, params=params, headers=headers)
print(response.json())
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
)

func main() {
	batchID := "6801a2b3c4d5e6f7a8b9c0d3"
	rowIndex := "0"
	params := url.Values{}
	params.Set("score", "true")
	params.Set("scoreProfile", "fleet_standard")

	endpoint := fmt.Sprintf("https://api.verifik.co/v2/smart-batches/%s/rows/%s/report?%s", batchID, rowIndex, params.Encode())
	req, _ := http.NewRequest("GET", endpoint, nil)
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
curl -X GET "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/rows/0/report?score=true&scoreProfile=fleet_standard" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Respuesta

#### 200 OK

```json
{
  "data": {
    "reportType": "colombia_vehicle",
    "meta": {
      "plate": "ABC123",
      "documentType": "CC",
      "documentNumber": "1032386359",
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

#### 404 (Fila)

```json
{
  "message": "batch_row_not_found",
  "code": "NotFound"
}
```

#### 409 (Sin compositor)

```json
{
  "message": "no_report_composer_for_configuration",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"rowIndex\" must be a number",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

### Notas

- Este endpoint solo sirve reportes de fila compuestos integrados (`colombia_vehicle`). Cualquier otra configuración devuelve `409 Conflict` (`no_report_composer_for_configuration`).
- Para plantillas personalizadas, renderizado HTML temático o expedientes PDF en cualquier configuración, usa `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` o `/generate` (consulta [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)).
- `verificationScore` se omite a menos que se proporcione `score=true`, `score=1` o `scoreProfile`.

### Relacionado

- [Descripción general de Smart Reports](/verifik-es/smart-reports)
- [Guía de la API Headless](/verifik-es/smart-reports/headless-api-guide)
- [Webhooks de Smart Reports](/verifik-es/resources/smart-reports-webhooks)
- [Ejecutar un Smart Report](/verifik-es/smart-reports/run-a-smart-report)
- [Recuperar un Smart Batch](/verifik-es/smart-reports/retrieve-a-smart-batch)
- [Generar PDF de Smart Report](/verifik-es/smart-reports/generate-smart-report-pdf)
