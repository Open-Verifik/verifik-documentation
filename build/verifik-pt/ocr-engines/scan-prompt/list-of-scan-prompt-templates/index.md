# Lista de modelos Scan Prompt

> Consulte a lista de modelos Scan Prompt disponíveis
> Canonical docs: https://docs.verifik.co/verifik-pt/ocr-engines/scan-prompt/list-of-scan-prompt-templates/

### Endpoint

**GET** `https://api.verifik.co/v2/ocr/scan-prompt/templates`

Consulte a lista de modelos Scan Prompt disponíveis. Cada cliente vê seus próprios modelos personalizados junto com os modelos do sistema da Verifik.

- Consulta gratuita (0 créditos)
- Modelos do sistema e do cliente

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Filtro opcional por tipo de documento (por exemplo, `CC`, `DNI`). |

### Example Query

```json
{
  "documentType": "CC"
}
```

### Sample Responses

#### 200 OK

Lista de modelos do sistema e do cliente correspondentes.

```json
{
  "data": [
    {
      "_id": "template_id_123",
      "name": "CC - Escaneo de cédulas de Colombia",
      "description": "Template for scanning Colombian ID cards",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber",
        "dateOfBirth"
      ],
      "prompt": "From the provided image of the legal document, extract the fields {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": true,
      "system": true,
      "active": true,
      "version": 1
    },
    {
      "_id": "template_id_456",
      "name": "Custom CC Template",
      "description": "Custom template for CC documents",
      "documentTypes": [
        "CC"
      ],
      "fields": [
        "firstName",
        "lastName",
        "documentNumber"
      ],
      "prompt": "Extract these fields from the document: {{fields}} in {{format}} format.",
      "format": "json",
      "requiresBackSide": false,
      "system": false,
      "client": "client_id_789",
      "active": true,
      "version": 1
    }
  ]
}
```

#### 401 Unauthorized

Token Bearer ausente ou inválido.

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

## Recursos

- **Gestão de modelos**: consulte todos os modelos disponíveis
- **Filtros**: filtre os modelos por tipo de documento
- **Controle de acesso**: superadministradores veem todos os modelos; clientes veem os próprios e os do sistema
- **Modelos do sistema**: acesso a modelos do sistema já configurados
- **Modelos do cliente**: acesso a modelos personalizados criados pelo cliente

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ocr/scan-prompt/templates
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de consulta opcionais: `documentType`.
