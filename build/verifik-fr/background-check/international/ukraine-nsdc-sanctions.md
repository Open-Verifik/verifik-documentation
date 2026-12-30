# Registre d'État des sanctions du NSDC d'Ukraine

> Vérifiez si une personne ou une organisation figure sur Registre d'État des sanctions du NSDC d'Ukraine, liste publiée par le Conseil de sécurité et de défense nationale de l'Ukraine.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/ukraine-nsdc-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/ukraine-nsdc-sanctions`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInUkraineNsdcSanctions et data.details. En cas de correspondance, details contient le nom publié, le type d'entité, le régime ou le programme, les mesures, le pays, les identif…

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
    "foundInUkraineNsdcSanctions": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Ukraine NSDC State Register of Sanctions",
      "sourceList": "ukraine-nsdc-sanctions",
      "regime": "Ukraine NSDC State Register of Sanctions",
      "measures": [
        "Asset freeze"
      ],
      "country": "Ukraine",
      "identifiers": [
        "SAMPLE-ID-001"
      ],
      "remarks": "Sample match payload for this sanctions list."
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
    "foundInUkraineNsdcSanctions": false,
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

Vérifiez si une personne ou une organisation figure sur **Registre d'État des sanctions du NSDC d'Ukraine**. Le Conseil de sécurité et de défense nationale de l'Ukraine publie cette liste pour l'Ukraine.

Les décisions de sanctions du Conseil de sécurité et de défense nationale de l'Ukraine sont publiées dans le registre d'État des sanctions. Ce point d'accès interroge des noms et des identifiants dans ce registre.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInUkraineNsdcSanctions` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom publié, le type d'entité, le régime ou le programme, les mesures, le pays, les identifiants et les observations. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage de sanctions :** Vérifiez clients, contreparties et bénéficiaires avant l'entrée en relation ou le déblocage d'un paiement.
- **Revues LCB-FT :** Documentez un contrôle au regard des mesures publiées de cette juridiction.
- **Piste d'audit :** Conservez la réponse certifiée dans le dossier.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInUkraineNsdcSanctions` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ukraine-nsdc-sanctions
```

- Paramètres de requête : `fullName`, `documentNumber`
