# Clonar um preset de relatório

> Clone um preset de sistema do Smart Report para uma Configuração de Lote editável e um Template do Smart Report vinculado

> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/clone-a-report-preset/
Clone um preset de sistema selecionado do Smart Report para a sua conta de cliente. A operação retorna tanto uma `BatchConfiguration` quanto um `SmartReportTemplate` vinculado, prontos para executar imediatamente ou personalizar posteriormente.

Este endpoint é **idempotente** para contas de cliente. Se já existir um template de cliente ativo clonado de `{systemKey}`, o servidor reutiliza essa configuração e esse template (remapeando as sequências de etapas se necessário) e retorna `reused: true`. Caso contrário, cria uma nova `BatchConfiguration` (com `inputFormat: "csv"`, `outputFormat: "csv"`, `mergeStrategy: "sequential"`) e um novo `SmartReportTemplate` do cliente (`clonedFromSystemKey` definido como `{systemKey}`) vinculado via `preferredReportTemplate` com `reused: false`. Este endpoint também é exposto como a ferramenta MCP `smart_report_clone_preset`.

### Endpoint

```
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
```

Também acessível pelo proxy do Smart-Agent em `https://ai.verifik.co/v2/smart-batch-presets/{systemKey}/clone` usando seu próprio cabeçalho `Authorization: Bearer ` por cliente. A execução compartilhada via x402 é bloqueada com `403 Forbidden`.

### Cabeçalhos

| Nome | Valor |
| ---- | ----- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

O token deve ser um **JWT de cliente**. Credenciais ausentes ou inválidas retornam `401 Unauthorized`.

### Parâmetros

| Nome | Tipo | Obrigatório | Descrição |
| ---- | ---- | ----------- | --------- |
| `systemKey` | string | Sim | Chave do preset obtida em [Listar presets de relatório](/verifik-pt/smart-reports/list-report-presets). Aparada, máximo de `120` caracteres, deve corresponder a `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. |

### Corpo

Nenhum corpo de requisição é obrigatório para este endpoint.

### Requisição

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const systemKey = "co.citizen.essential";
    const res = await fetch(`https://api.verifik.co/v2/smart-batch-presets/${encodeURIComponent(systemKey)}/clone`, {
        method: "POST",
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
$systemKey = "co.citizen.essential";
$ch = curl_init("https://api.verifik.co/v2/smart-batch-presets/" . rawurlencode($systemKey) . "/clone");
curl_setopt($ch, CURLOPT_POST, true);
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

system_key = "co.citizen.essential"
url = f"https://api.verifik.co/v2/smart-batch-presets/{system_key}/clone"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.post(url, headers=headers)
print(r.json())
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
    systemKey := "co.citizen.essential"
    endpoint := fmt.Sprintf("https://api.verifik.co/v2/smart-batch-presets/%s/clone", url.PathEscape(systemKey))
    req, _ := http.NewRequest("POST", endpoint, nil)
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
curl -sS -X POST "https://api.verifik.co/v2/smart-batch-presets/co.citizen.essential/clone" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### Resposta

#### 200 criado

```json
{
    "data": {
        "batchConfiguration": {
            "_id": "67d1b4a0e4f5a60718293b12",
            "name": "Colombia Citizen Essential",
            "description": "Core Colombian identity and registry verification for citizens.",
            "country": "CO",
            "executor": "browser",
            "inputFormat": "csv",
            "outputFormat": "csv",
            "mergeStrategy": "sequential",
            "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
            "isActive": true,
            "steps": [
                {
                    "_id": "67d1b4a0e4f5a60718293b13",
                    "appFeature": {
                        "_id": "65f0a1b2c3d4e5f607182901",
                        "name": "Colombian Cédula Validation",
                        "code": "co-cedula",
                        "price": 0.05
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
            "updatedAt": "2026-10-15T14:20:00.000Z"
        },
        "template": {
            "_id": "67d1b4a1e4f5a60718293b15",
            "name": "Colombia Citizen Essential",
            "clonedFromSystemKey": "co.citizen.essential",
            "batchConfiguration": "67d1b4a0e4f5a60718293b12",
            "isActive": true,
            "createdAt": "2026-10-15T14:20:00.000Z",
            "updatedAt": "2026-10-15T14:20:00.000Z"
        },
        "reused": false
    }
}
```

#### 200 reutilizado

```json
{
    "data": {
        "batchConfiguration": {
            "_id": "67d1b4a0e4f5a60718293b12",
            "name": "Colombia Citizen Essential",
            "country": "CO",
            "executor": "browser",
            "inputFormat": "csv",
            "outputFormat": "csv",
            "mergeStrategy": "sequential",
            "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
            "isActive": true,
            "steps": []
        },
        "template": {
            "_id": "67d1b4a1e4f5a60718293b15",
            "name": "Colombia Citizen Essential",
            "clonedFromSystemKey": "co.citizen.essential",
            "batchConfiguration": "67d1b4a0e4f5a60718293b12",
            "isActive": true
        },
        "reused": true
    }
}
```

#### 401

```json
{
    "message": "unauthorized",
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
    "message": "preset_not_found",
    "code": "NotFound"
}
```

#### 409

```json
{
    "message": "\"systemKey\" with value \"bad!key\" fails to match the required pattern: /^[a-z0-9][a-z0-9._-]{1,118}$/i",
    "code": "MissingParameter"
}
```

#### 409 sem etapas

```json
{
    "message": "preset_has_no_steps",
    "code": "Conflict"
}
```

#### 500

```json
{
    "message": "Internal Server Error",
    "code": "InternalServerError"
}
```

### Notas

- Clonar um preset não executa consultas e não consome créditos.
- Chamar este endpoint repetidamente com o mesmo `{systemKey}` é seguro e idempotente para uma conta de cliente: a configuração e o template clonados existentes são retornados com `reused: true`.
- `409 MissingParameter` é retornado quando `{systemKey}` falha na validação de caminho do Joi (por exemplo, exceder `120` caracteres ou conter caracteres não suportados). `409` com `preset_has_no_steps` é retornado se o preset correspondente não tiver etapas configuradas.
- `500 InternalServerError` pode ocorrer se um recurso obrigatório do preset não estiver disponível na sua conta.
- Após clonar, chame [Obter schema de entrada da configuração](/verifik-pt/smart-reports/retrieve-configuration-input-schema) com `batchConfiguration._id` antes de enviar linhas, ou use a ferramenta MCP `smart_report_clone_preset`.

### Relacionado

- [Listar presets de relatório](/verifik-pt/smart-reports/list-report-presets)
- [Obter schema de entrada da configuração](/verifik-pt/smart-reports/retrieve-configuration-input-schema)
- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [MCP e agentes de IA](/verifik-pt/smart-reports/mcp-and-ai-agents)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
