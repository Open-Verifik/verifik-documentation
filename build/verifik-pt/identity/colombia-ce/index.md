# 🇨🇴 Colômbia — CE (Cédula de Extranjería)

> Consulte a CE junto à Migración Colombia.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-ce/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/ce`

Envie documentNumber e expeditionDate (DD/MM/YYYY) na query. O mesmo payload em POST (JSON).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número CE, somente dígitos. Geralmente 6–7 dígitos na Colômbia. Exemplos: 712046, 1156043. Example: `987654321`. |
| `expeditionDate` | `string` | Yes | — | Data de expedição DD/MM/AAAA (ex. 15/06/2020). Deve coincidir com o documento. |

### Example Query

```json
{
  "documentNumber": "987654321",
  "expeditionDate": "15/06/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CE",
    "documentNumber": "987654321",
    "status": "VIGENTE",
    "fullName": "MARIA EJEMPLO PEREZ"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "CE01A"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "expeditionDate must be a valid date in DD/MM/YYYY format"
}
```

### Requisitos do documento

**Para quem?** **Estrangeiros** legalmente residentes na Colômbia com *Cédula de Extranjería* (**CE**). **Não** serve para cidadãos colombianos (**`CC`** via `/v2/co/cedula`) nem para **PPT** ou **PEP** de imigração venezuelanos.

| Campo | Orientação |
| --- | --- |
| **`documentNumber`** | Número CE, **somente dígitos** (sem espaços ou pontuação). Na Colômbia, o CE costuma ter **6 ou 7 dígitos** (comprimento variável). Exemplos: `712046`, `1156043`. |
| **`expeditionDate`** | Data de expedição no formato **`DD/MM/AAAA`** (ex. `15/06/2020`). Obrigatória — formato incorreto costuma retornar **409**. |

Comparação completa: [Guia de documentos de identidade](/verifik-pt/identity-validation/colombia/colombia-identity-documents-guide).

### Notas

- Data em **`DD/MM/YYYY`**.
- **`GET`** e **`POST`** usam o mesmo fluxo.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/ce
```

- Parâmetros de consulta: `documentNumber`, `expeditionDate`
