# Administrateurs frappés d'interdiction de la FSA de l'île de Man

> Vérifiez si une personne ou une organisation figure sur Administrateurs frappés d'interdiction de la FSA de l'île de Man, liste publiée par l'Isle of Man Financial Services Authority.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/isle-of-man-disqualified/

### Endpoint

**GET** `https://api.verifik.co/v2/isle-of-man-disqualified`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInIsleOfManDisqualified et data.details. En cas de correspondance, details contient le nom de la personne, l'autorité, le statut d'interdiction et les dates pertinentes. L'obje…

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
    "foundInIsleOfManDisqualified": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Isle of Man FSA Disqualified Directors",
      "sourceList": "isle-of-man-disqualified",
      "authority": "the Isle of Man Financial Services Authority",
      "status": "Disqualified",
      "fromDate": "2024-01-01",
      "toDate": "2029-01-01"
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
    "foundInIsleOfManDisqualified": false,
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

Vérifiez si une personne ou une organisation figure sur **Administrateurs frappés d'interdiction de la FSA de l'île de Man**. L'Isle of Man Financial Services Authority publie cette liste pour l'île de Man.

L'autorité des services financiers de l'île de Man publie les administrateurs frappés d'interdiction d'agir comme administrateur ou d'occuper une fonction régulée.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInIsleOfManDisqualified` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom de la personne, l'autorité, le statut d'interdiction et les dates pertinentes. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage des dirigeants :** Contrôlez un administrateur ou un dirigeant au regard de ce registre d'interdictions.
- **Entrée en relation sociétaire :** Utilisez le résultat avant une nomination ou une constitution de société.
- **Dossier :** Conservez la réponse certifiée dans le dossier sociétaire.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInIsleOfManDisqualified` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/isle-of-man-disqualified
```

- Paramètres de requête : `fullName`, `documentNumber`
