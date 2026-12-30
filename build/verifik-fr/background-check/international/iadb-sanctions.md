# Sanctions de la Banque interaméricaine de développement (IDB)

> Recherchez les entreprises et personnes sanctionnées par le Groupe de la Banque interaméricaine de développement pour des pratiques de corruption, de fraude ou de coercition.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/iadb-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/iadb-sanctions`

Recherchez les entreprises et personnes sanctionnées par le Groupe de la Banque interaméricaine de développement pour des pratiques de corruption, de fraude ou de coercition.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet de l'entreprise ou de la personne à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro fiscal de l'entreprise ou numéro d'identité national. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (par ex. NIT, EIN, CC, PAS). Par défaut : CC. |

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
    "foundInIADB": true,
    "details": {
      "id": "NK-IADB-001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "LegalEntity",
      "aliases": "IADB SANCTIONED ALIAS",
      "countries": "us",
      "sanctions": "Sanctioned for Prohibited Practices - Fraud",
      "programs": "IDB-SANCTIONS",
      "firstSeen": "2022-06-01T00:00:00",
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
    "foundInIADB": false,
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

La liste des sanctions de la **Banque interaméricaine de développement (IDB / BID)** regroupe les entreprises et personnes sanctionnées par le Comité des sanctions du Groupe de la BID pour des pratiques interdites, notamment la fraude, la corruption, la collusion et la coercition, en lien avec des activités financées par la BID.

Les sanctions imposées par le Groupe de la BID comprennent l'exclusion publique, la non-exclusion conditionnelle et les blâmes. Elles sont appliquées à l'échelle mondiale par les banques multilatérales de développement participantes en vertu de l'accord d'exclusion croisée de 2010.

---

## Référence de l'API

### Cas d'usage

- **Vigilance sur les infrastructures en Amérique latine :** contrôlez les entrepreneurs et sociétés d'ingénierie qui soumissionnent à des projets d'infrastructure en Amérique latine et dans les Caraïbes.
- **Vérification des exclusions croisées :** assurez-vous du respect des sanctions des banques multilatérales avant de conclure des accords de consortium ou de coentreprise.
- **Programmes d'intégrité des fournisseurs :** conservez une piste d'audit automatisée de la conformité des fournisseurs selon les directives anticorruption institutionnelles.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/iadb-sanctions` | Sanction trouvée (`foundInIADB: true`). |
| Document pair `10000002` | `/v2/iadb-sanctions` | Aucune correspondance (`foundInIADB: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/iadb-sanctions
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
