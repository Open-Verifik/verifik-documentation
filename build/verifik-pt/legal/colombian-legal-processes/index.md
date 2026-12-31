# 🇨🇴 Colômbia — Processos judiciais

> Liste processos judiciais na Colômbia por CC ou NIT (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Envie documentType (CC ou NIT) e documentNumber na query. A consulta depende de correspondência por nome; a lista pode vir vazia.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC ou NIT. |
| `documentNumber` | `string` | Yes | — | Número a consultar. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [
      {
        "despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
        "departamento": "BOGOTÁ",
        "fechaProceso": "2007-09-21T00:00:00",
        "llaveProceso": "110014003XXXXXXXXX"
      }
    ],
    "pagination": {
      "page": "1",
      "pages": "2",
      "records": "21"
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 3:55 PM"
  },
  "id": "ABC12"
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
  "message": "Erro de validação (documentType deve ser CC ou NIT)."
}
```

### Notas

- Apenas **`CC`** e **`NIT`** são aceitos para **`documentType`**.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Parâmetros de consulta: `documentType`, `documentNumber`
