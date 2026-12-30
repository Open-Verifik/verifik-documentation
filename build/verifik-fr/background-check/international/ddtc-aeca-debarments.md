# Déchéances AECA de la DDTC des États-Unis

> Vérifiez si une personne ou une organisation figure sur Déchéances AECA de la DDTC des États-Unis, liste publiée par la Directorate of Defense Trade Controls (DDTC).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/ddtc-aeca-debarments/

### Endpoint

**GET** `https://api.verifik.co/v2/ddtc-aeca-debarments`

Une réponse réussie renvoie data.fullName, data.firstName et data.lastName lorsque la source sépare le nom, data.documentNumber si vous l'avez envoyé, data.foundInDdtcAecaDebarments et data.details. En cas de correspondance, details contient le nom de la partie, l'autorité, la période d'inéligibilité et le motif indiqué. L'objet signat…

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
    "foundInDdtcAecaDebarments": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US DDTC AECA Debarments",
      "sourceList": "ddtc-aeca-debarments",
      "authority": "the Directorate of Defense Trade Controls",
      "ineligibleFrom": "2024-01-01",
      "ineligibleTo": "2027-01-01",
      "reason": "Sample debarment record."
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
    "foundInDdtcAecaDebarments": false,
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

Vérifiez si une personne ou une organisation figure sur **Déchéances AECA de la DDTC des États-Unis**. La Directorate of Defense Trade Controls (DDTC) publie cette liste pour les États-Unis.

Les déchéances AECA interdisent à une personne ou une entité de participer au commerce de défense des États-Unis après une condamnation qualifiante ou une autre déchéance prévue par l'Arms Export Control Act.

Envoyez `fullName`, `documentNumber`, ou les deux. Au moins l'un des deux est obligatoire. La réponse met `foundInDdtcAecaDebarments` à `true` lorsque la requête correspond à un enregistrement publié et à `false` dans le cas contraire. En cas de correspondance, `details` contient le nom de la partie, l'autorité, la période d'inéligibilité et le motif indiqué. Utilisez le résultat pour le KYC, la LCB-FT, l'intégration des fournisseurs et le filtrage des paiements. Examinez chaque correspondance avant de vous y fier. Cet appel ne remplace pas la liste officielle et ne constitue pas une décision juridique.

## Référence de l'API

### Cas d'usage

- **Criblage achats :** Vérifiez fournisseurs et titulaires avant l'attribution ou le paiement.
- **Accès au marché :** Confirmez si une partie est exclue de l'activité couverte par cette liste.
- **Dossier :** Conservez la réponse certifiée dans le dossier d'achat.

### Remarques

- Envoyez `fullName` ou `documentNumber`. Au moins l'un des deux est obligatoire. S'ils manquent tous les deux, l'API renvoie HTTP 409 avec le code `MissingParameter` et le message `Either fullName or documentNumber must be provided`.
- `foundInDdtcAecaDebarments` vaut `true` lorsque la requête correspond à un enregistrement de cette liste et `false` dans le cas contraire. `details` est un objet vide s'il n'y a pas de correspondance.
- L'exemple de correspondance montre la forme de la réponse. Une correspondance réelle renvoie les attributs publiés pour cet enregistrement sur cette liste.
- Une correspondance est un résultat de criblage destiné à un examen de conformité. Ce n'est pas une décision juridique et cela ne remplace pas la source officielle.
- Authentifiez-vous avec un JWT Bearer dans l'en-tête `Authorization`.
- Le résultat reflète la liste au moment de l'appel. Relancez une requête lorsque vous avez besoin d'un résultat ultérieur.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ddtc-aeca-debarments
```

- Paramètres de requête : `fullName`, `documentNumber`
