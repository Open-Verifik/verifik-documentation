# Liste des utilisateurs finaux du METI du Japon

> Vérifiez si une personne ou une organisation figure sur Liste des utilisateurs finaux du METI du Japon, liste publiée par le ministère de l'Économie, du Commerce et de l'Industrie (METI).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/japan-meti-end-user/

### Endpoint

**GET** `https://api.verifik.co/v2/japan-meti-end-user`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInJapanMetiEndUser et data.details. En cas de correspondance, details contient le nom publié, le type d'entité, le régime ou le programme, les mesures, le pays, les identifiant…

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
    "foundInJapanMetiEndUser": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Japan METI End User List",
      "sourceList": "japan-meti-end-user",
      "regime": "Japan METI End User List",
      "measures": [
        "Asset freeze"
      ],
      "country": "Japan",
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
    "foundInJapanMetiEndUser": false,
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

Vérifiez si une personne ou une organisation figure sur **Liste des utilisateurs finaux du METI du Japon**. Le ministère de l'Économie, du Commerce et de l'Industrie (METI) publie cette liste pour le Japon.

Le METI publie la liste des utilisateurs finaux d'entités étrangères préoccupantes pour le contrôle des exportations japonais. Les exportateurs s'en servent pour évaluer si une licence peut être exigée.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInJapanMetiEndUser` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom publié, le type d'entité, le régime ou le programme, les mesures, le pays, les identifiants et les observations. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage de sanctions :** Vérifiez clients, contreparties et bénéficiaires avant l'entrée en relation ou le déblocage d'un paiement.
- **Revues LCB-FT :** Documentez un contrôle au regard des mesures publiées de cette juridiction.
- **Piste d'audit :** Conservez la réponse certifiée dans le dossier.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInJapanMetiEndUser` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/japan-meti-end-user
```

- Paramètres de requête : `fullName`, `documentNumber`
