# Suspensions et retraits de l'ESMA de l'UE

> Vérifiez si une personne ou une organisation figure sur Suspensions et retraits de l'ESMA de l'UE, liste publiée par l'Autorité européenne des marchés financiers (ESMA).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/esma-suspensions/

### Endpoint

**GET** `https://api.verifik.co/v2/esma-suspensions`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInEsmaSuspensions et data.details. En cas de correspondance, details contient le nom de la partie, le régulateur, le type de décision, la date et un court résumé. L'objet signa…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom légal complet de la personne ou dénomination de l'organisation. Obligatoire si documentNumber n'est pas envoyé. Example: `SAMPLE DESIGNATED NAME`. |
| `documentNumber` | `string` | Conditional | — | Numéro d'identification ou d'immatriculation, sans espaces. Obligatoire si fullName n'est pas envoyé. Example: `A1234567`. |

### Example Query

```json
{
  "fullName": "SAMPLE DESIGNATED NAME",
  "documentNumber": "A1234567"
}
```

### Sample Responses

#### 200 (Correspondance)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInEsmaSuspensions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "EU ESMA Suspensions and Removals",
      "sourceList": "esma-suspensions",
      "regulator": "the European Securities and Markets Authority",
      "actionType": "Enforcement action",
      "actionDate": "2024-06-15",
      "summary": "Sample match payload for this regulatory list."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Aucune correspondance)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInEsmaSuspensions": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Paramètres manquants)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

Vérifiez si une personne ou une organisation figure sur **Suspensions et retraits de l'ESMA de l'UE**. L'Autorité européenne des marchés financiers (ESMA) publie cette liste pour l'Union européenne.

L'ESMA publie les suspensions et retraits de négociation d'instruments financiers, tels que déclarés par les plateformes de négociation de l'Union européenne.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInEsmaSuspensions` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom de la partie, le régulateur, le type de décision, la date et un court résumé. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage prudentiel :** Contrôlez sociétés, dirigeants et contreparties au regard des décisions publiées par ce régulateur.
- **Diligence du secteur financier :** Utilisez le résultat lors de l'entrée en relation avec un correspondant, un courtier ou un fournisseur.
- **Preuve de procédure :** Conservez la réponse certifiée lorsque votre procédure cite cette source.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInEsmaSuspensions` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/esma-suspensions
```

- Paramètres de requête : `fullName`, `documentNumber`
