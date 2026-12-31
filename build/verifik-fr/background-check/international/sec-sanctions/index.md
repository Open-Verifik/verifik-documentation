# Sanctions et mesures d'exécution de la SEC (États-Unis)

> Recherchez des personnes et des entités dans les mesures d'exécution de la U.S. Securities and Exchange Commission, les suspensions de cotation et la liste d'alerte PAUSE.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/sec-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/sec`

*Route alias :* GET https://api.verifik.co/v2/sec-sanctions

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom de la personne (dirigeant, courtier, conseiller) ou raison sociale enregistrée. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro d'identification fiscale ou code d'enregistrement de l'entreprise. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (par ex. EIN, PAS, CC). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Enforcement Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSEC": true,
    "details": {
      "id": "us-sec-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "LOPEZ GARCIA CAPITAL CORP",
      "addresses": "100 Wall Street, New York, NY",
      "phones": "+1-800-555-0199",
      "emails": "compliance@sample-sec-entity.com",
      "sanctions": "SEC PAUSE Alert and Enforcement Action",
      "dataset": "us_sec_pause",
      "firstSeen": "2019-02-14",
      "lastSeen": "2024-01-01"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Found)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "foundInSEC": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

La **U.S. Securities and Exchange Commission (SEC)** est l'organisme fédéral de régulation chargé de protéger les investisseurs, de maintenir des marchés équitables, ordonnés et efficaces, et de faciliter la formation de capital.

Le registre des mesures d'exécution de la SEC recense les actions civiles en injonction, les procédures administratives, les suspensions de cotation et la **liste PAUSE** (*Public Alert: Unregistered Soliciting Entities*), qui identifie les entités prétendant faussement être enregistrées ou agréées aux États-Unis.

---

## Référence de l'API

### Cas d'usage

- **Vigilance sur les marchés de capitaux :** contrôlez les courtiers-négociants, conseillers en investissement et gestionnaires de fonds avant l'entrée en relation institutionnelle.
- **Protection des investisseurs :** repérez les sollicitations émanant d'entités non enregistrées figurant sur la liste PAUSE de la SEC.
- **Contrôle des dirigeants lors de fusions-acquisitions :** assurez-vous que les dirigeants et administrateurs de la société cible ne font l'objet d'aucune interdiction active de la SEC ni d'exclusion du marché des penny stocks.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/sec` | Enregistrement SEC trouvé (`foundInSEC: true`). |
| Document pair `10000002` | `/v2/sec` | Aucune correspondance (`foundInSEC: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/sec
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
