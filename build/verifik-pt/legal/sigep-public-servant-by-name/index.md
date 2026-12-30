# 🇨🇴 Colômbia — SIGEP por nome completo

> Pesquise no diretório SIGEP pelo nome completo (servidores e contratados).
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/sigep-public-servant-by-name/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/name`

Use o parâmetro fullName. Com documento, prefira SIGEP por documento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Yes | — | Nome completo para buscar. Example: `FRANCIA ELENA MARQUEZ MINA`. |

### Example Query

```json
{
  "fullName": "FRANCIA ELENA MARQUEZ MINA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "legend": "",
    "records": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:46 AM"
  },
  "id": "4ROH0"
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
  "message": "missing fullName\n"
}
```

### Notas

- **`fullName`** obrigatório.
- **200** com **`records`** vazio é possível.
- Falha no SIGEP: **409** `Endpoint_out_of_service`.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/name
```

- Parâmetros de consulta: `fullName`
