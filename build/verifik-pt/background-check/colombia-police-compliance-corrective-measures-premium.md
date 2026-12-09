# Police RNMC premium

> CC-only Policía RNMC lookup. Send the document number and Verifik resolves the issue date. Costs 1.20 credits.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

CC-only Policía RNMC lookup. Send the document number and Verifik resolves the issue date. Costs 1.20 credits.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Must be CC. |
| `documentNumber` | `string` | Yes | — | Citizenship card number, without spaces or dots. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

Same corrective-measures result as [Police RNMC](/background-check/colombia-police-compliance-corrective-measures). You send a Colombian citizenship card number. Verifik resolves the issue date. You do not send `date`.

## Which lookup to use

| | Standard RNMC | RNMC premium |
| --- | --- | --- |
| Endpoint | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| Credits | **0.30** | **1.20** |
| Document types | `CC`, `CE`, `PPT`, `PA` | `CC` only |
| Expedition date | You send `date` (`DD/MM/YYYY`) | Not an input. Verifik resolves it |
| Result | Pending corrective measures | The same fields |

Use the standard lookup when you already have the expedition date, or when the document is `CE`, `PPT`, or `PA`. Use premium when you only have a `CC` number and want Verifik to resolve the issue date. Premium costs more because that extra resolution is included.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- Query params: `documentType`, `documentNumber`
