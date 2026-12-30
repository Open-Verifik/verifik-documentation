# Liste d'avertissement de la FINMA

> Vérifiez si une personne ou une organisation figure sur Liste d'avertissement de la FINMA, liste publiée par l'Autorité fédérale de surveillance des marchés financiers (FINMA).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/switzerland-finma-warning/

### Endpoint

**GET** `https://api.verifik.co/v2/switzerland-finma-warning`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInSwitzerlandFinmaWarning et data.details. En cas de correspondance, details contient la partie nommée, l'autorité qui a émis l'alerte, la date de l'alerte et l'activité décrit…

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
    "foundInSwitzerlandFinmaWarning": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Swiss FINMA Warning List",
      "sourceList": "switzerland-finma-warning",
      "authority": "the Swiss Financial Market Supervisory Authority",
      "warningDate": "2024-06-15",
      "activity": "Unauthorized activity",
      "summary": "Sample match payload for this public warning list."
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
    "foundInSwitzerlandFinmaWarning": false,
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

Vérifiez si une personne ou une organisation figure sur **Liste d'avertissement de la FINMA**. L'Autorité fédérale de surveillance des marchés financiers (FINMA) publie cette liste pour la Suisse.

La liste d'avertissement de la FINMA nomme des personnes et des sociétés qui pourraient fournir des services financiers en Suisse sans autorisation.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInSwitzerlandFinmaWarning` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient la partie nommée, l'autorité qui a émis l'alerte, la date de l'alerte et l'activité décrite. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Protection des consommateurs :** Vérifiez si une société figure sur cette liste publique d'alertes avant qu'un client n'envoie des fonds.
- **Prévention de la fraude :** Examinez les avertissements d'activité non autorisée lors de l'entrée en relation avec un intermédiaire financier.
- **Dossier :** Conservez la réponse certifiée dans le dossier d'entrée en relation.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInSwitzerlandFinmaWarning` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/switzerland-finma-warning
```

- Paramètres de requête : `fullName`, `documentNumber`
