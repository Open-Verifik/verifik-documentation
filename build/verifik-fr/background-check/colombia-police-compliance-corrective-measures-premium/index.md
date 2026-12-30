# Police RNMC premium

> Consultation RNMC de la Policía réservée aux CC. Envoyez le numéro du document et Verifik retrouve la date de délivrance. Coûte 1,20 crédit.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

Consultation RNMC de la Policía réservée aux CC. Envoyez le numéro du document et Verifik retrouve la date de délivrance. Coûte 1,20 crédit.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être CC. |
| `documentNumber` | `string` | Yes | — | Numéro de la carte de citoyenneté, sans espaces ni points. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

Même résultat de mesures correctives que [Police RNMC](/verifik-fr/background-check/colombia-police-compliance-corrective-measures). Vous envoyez un numéro de carte de citoyenneté colombienne. Verifik retrouve la date de délivrance. Vous n'envoyez pas `date`.

## Quelle consultation utiliser

| | RNMC standard | RNMC premium |
| --- | --- | --- |
| Endpoint | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| Crédits | **0.30** | **1.20** |
| Types de documents | `CC`, `CE`, `PPT`, `PA` | `CC` uniquement |
| Date de délivrance | Vous envoyez `date` (`DD/MM/YYYY`) | Pas un paramètre d'entrée. Verifik la retrouve |
| Résultat | Mesures correctives en attente | Les mêmes champs |

Utilisez la consultation standard si vous avez déjà la date de délivrance ou si le document est `CE`, `PPT` ou `PA`. Utilisez la version premium si vous n'avez qu'un numéro `CC` et souhaitez que Verifik retrouve la date de délivrance. La version premium coûte plus cher, car cette recherche supplémentaire est incluse.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- Paramètres de requête : `documentType`, `documentNumber`
