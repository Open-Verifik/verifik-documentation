# SIMIT - Résolutions

> Service de résolutions d'infractions routières SIMIT
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-resolutions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/resoluciones`

Le service Résolutions SIMIT donne accès aux informations détaillées sur les résolutions d'infractions routières d'une personne ou d'une entreprise en Colombie. Il retourne le nom du contrevenant, le statut de la résolution, sa date et le montant dû.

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
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 4:09 PM"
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

- Les résolutions SIMIT sont les décisions officielles relatives aux infractions routières.
- Le statut « Pendiente de pago » indique que la résolution est en attente de paiement.
- Les numéros de résolution servent à suivre les décisions administratives.
- Les montants sont exprimés en pesos colombiens (COP).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/resoluciones
```

- Paramètres de requête : `documentType`, `documentNumber`
