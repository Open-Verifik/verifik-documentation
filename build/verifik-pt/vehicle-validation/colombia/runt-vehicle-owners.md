# RUNT — Proprietários do veículo por placa

> Consulte um veículo colombiano e seus registros de propriedade usando somente a placa.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/colombia/runt-vehicle-owners/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/propietarios`

A resposta inclui plate, brand, line, model e um array owners com identidade, período de propriedade, financiamento, gravame e registro quando disponíveis. GET /v2/co/runt/vehiculo/owners é um alias legado do mesmo handler; novas integrações devem usar propietarios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa colombiana com 5 a 9 caracteres alfanuméricos. Example: `CRL299`. |

### Example Query

```json
{
  "plate": "CRL299"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CRL299",
    "brand": "CHEVROLET",
    "line": "CRUZE",
    "model": "2012",
    "owners": [
      {
        "documentIssueDate": null,
        "documentNumber": "********",
        "documentType": "CC",
        "entity": "ENTIDADE FINANCEIRA",
        "financingTime": 42.03,
        "financingType": "Prenda",
        "firstName": "PROPRIETARIO",
        "fullName": "PROPRIETARIO EXEMPLO",
        "lastName": "EXEMPLO",
        "ownerId": 10000001,
        "ownershipDuration": {
          "days": 23,
          "months": 6,
          "years": 8
        },
        "ownershipEndDate": "2020-02-13T05:00:00.000+0000",
        "ownershipStartDate": "2011-07-21T05:00:00.000+0000",
        "pledge": "Prenda levantada",
        "registraduriaStatus": null,
        "vehicleRegistryNumber": "15514772"
      }
    ]
  },
  "signature": {
    "dateTime": "September 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "missing plate"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Consulte os dados básicos de um veículo colombiano e seus registros de propriedade usando somente a placa. O serviço é indicado para verificar titularidade, integrar veículos e realizar diligência prévia.

### Observações

- O código AppFeature é **`colombia_api_runt_owners`**.
- Use **`CRL299`** no sandbox.
- Os campos do proprietário podem ser `null`, e `owners` pode conter vários registros históricos.
- **`GET /v2/co/runt/vehiculo/owners`** é um alias legado do mesmo endpoint; não altera o resultado nem a cobrança.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

- Parâmetros de consulta: `plate`
