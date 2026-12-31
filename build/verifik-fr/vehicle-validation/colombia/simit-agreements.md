# SIMIT - Accords de paiement

> Service d'accords de paiement SIMIT pour infractions routières
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-agreements/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/acuerdos`

Le service Accords SIMIT propose une méthode efficace pour récupérer les accords de paiement liés aux infractions routières dans le système SIMIT colombien. En interrogeant le service avec les détails pertinents, vous obtenez des informations complètes sur les accords de paiement, dont les coordonnées du contrevenant, les numéros de ré…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Numéro de document à interroger, sans espaces ni points. Example: `123456789`. |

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
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 12:11 PM"
  }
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
  "message": "missing documentType. missing documentNumber"
}
```

### Remarques

- Les accords SIMIT permettent aux contrevenants de régler leurs amendes routières en plusieurs versements.
- Le statut « Acuerdo de pago » indique un accord de paiement actif.
- `permitePago: "N"` signifie que le paiement n'est pas autorisé actuellement.
- Les montants sont exprimés en pesos colombiens (COP).
- Les numéros de résolution servent à suivre les accords.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/acuerdos
```

- Paramètres de requête : `documentType`, `documentNumber`
