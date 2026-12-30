# Sanctions financières consolidées de l'UE (FSF)

> Recherchez des personnes et des entités dans les fichiers consolidés de sanctions financières de l'Union européenne (FSF), tenus par le SEAE et la DG FISMA.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/eu-financial-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/eu-financial-sanctions`

Recherchez des personnes et des entités dans les fichiers consolidés de sanctions financières de l'Union européenne (FSF), tenus par le SEAE et la DG FISMA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet ou nom d'entreprise à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro du document. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (par ex. PAS, CC, DNI, NIT). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Sanctions Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInEUFinancialSanctions": true,
    "details": {
      "id": "NK-EU-FSF-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "EU SANCTIONS ALIAS",
      "birthDate": "1980-05-12",
      "countries": "eu",
      "addresses": "Rue de la Loi 175, 1048 Brussels, Belgium",
      "identifiers": "FSF-12345",
      "programs": "EU-GLOBAL",
      "sanctions": "Council Regulation (EU) 2020/1998",
      "firstSeen": "2020-12-07T00:00:00",
      "lastSeen": "2026-10-30T00:00:00"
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
    "foundInEUFinancialSanctions": false,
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

La **base de données consolidée des sanctions financières de l'Union européenne (FSF)** est la base officielle tenue par le **Service européen pour l'action extérieure (EEAS)** et la direction générale de la stabilité financière, des services financiers et de l'union des marchés des capitaux (**DG FISMA**).

Elle contient toutes les personnes, tous les groupes et toutes les entités soumis à des sanctions financières de l'UE en vertu de règlements du Conseil, notamment les gels d'avoirs, l'interdiction de fournir des fonds ou des ressources économiques et les restrictions sectorielles.

---

## Référence de l'API

### Cas d'usage

- **Contrôle obligatoire des sanctions de l'UE :** respectez les gels d'avoirs et les restrictions commerciales de l'Union européenne dans les institutions financières.
- **Vigilance commerciale et à l'exportation :** contrôlez les partenaires commerciaux, destinataires et acheteurs pour éviter toute transaction interdite avec des acteurs sanctionnés par l'UE.
- **KYC des fournisseurs et des entreprises :** contrôlez les bénéficiaires effectifs et les personnes morales au regard des mesures restrictives européennes.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/eu-financial-sanctions` | Sanction trouvée (`foundInEUFinancialSanctions: true`). |
| Document pair `10000002` | `/v2/eu-financial-sanctions` | Aucune correspondance (`foundInEUFinancialSanctions: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/eu-financial-sanctions
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
