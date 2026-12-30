# Terroristes présumés de Roumanie au titre de la décision 1.272/2005

> Vérifiez si une personne ou une organisation figure sur Terroristes présumés de Roumanie au titre de la décision 1.272/2005, liste publiée par le gouvernement de la Roumanie.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/romania-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/romania-terrorists`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInRomaniaTerrorists et data.details. En cas de correspondance, details contient le nom désigné, l'autorité, la date de désignation, les alias lorsque la source les fournit, et…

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
    "foundInRomaniaTerrorists": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Romania Suspected Terrorists under Decision 1.272/2005",
      "sourceList": "romania-terrorists",
      "authority": "the Government of Romania",
      "designationDate": "2024-01-01",
      "aliases": [
        "SAMPLE ALIAS"
      ],
      "remarks": "Sample designation payload."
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
    "foundInRomaniaTerrorists": false,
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

Vérifiez si une personne ou une organisation figure sur **Terroristes présumés de Roumanie au titre de la décision 1.272/2005**. Le gouvernement de la Roumanie publie cette liste pour la Roumanie.

La Roumanie publie les terroristes présumés désignés au titre de la décision gouvernementale 1.272/2005. Une correspondance signifie que le nom interrogé figure sur cette liste publiée.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInRomaniaTerrorists` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom désigné, l'autorité, la date de désignation, les alias lorsque la source les fournit, et les observations. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage des désignations terroristes :** Contrôlez les parties au regard de cette liste publiée.
- **Contrôles CFT :** Utilisez le résultat dans le filtrage des paiements et les revues de financement du terrorisme.
- **Escalade :** Transmettez une correspondance à la conformité avant de poursuivre.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInRomaniaTerrorists` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/romania-terrorists
```

- Paramètres de requête : `fullName`, `documentNumber`
