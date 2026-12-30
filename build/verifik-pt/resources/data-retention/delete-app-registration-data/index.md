# Excluir dados de uma pessoa cadastrada (direito ao apagamento)

> Apague permanentemente todas as imagens de KYC, selfies e dados pessoais de uma pessoa cadastrada, em conformidade com o GDPR e o Habeas Data
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

Executa uma solicitação de direito ao apagamento (GDPR / Ley 1581) para um único registro. Todas as imagens de documentos, selfies e dados pessoais associados (nomes, datas, números de documento, OCR bruto e criptografado) são eliminados permanentemente do DigitalOcean Spaces e do MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O identificador único do registro de aplicativo |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- Parâmetros de caminho: `id`
