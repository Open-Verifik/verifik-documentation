# U.S. Secret Service - Fugitifs les plus recherchés

> Recherchez les fugitifs recherchés par le U.S. Secret Service pour grande fraude financière, réseaux de rançongiciels, fraude bancaire et contrefaçon de monnaie.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/secret-service/

### Endpoint

**GET** `https://api.verifik.co/v2/secret-service`

Recherchez les fugitifs recherchés par le U.S. Secret Service pour grande fraude financière, réseaux de rançongiciels, fraude bancaire et contrefaçon de monnaie.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet ou alias connu de la personne à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | Numéro du document. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (p. ex. PAS, CC, DNI). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Fugitive Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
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
    "foundInSecretService": false,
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

Le **United States Secret Service (USSS)**, agence du **Department of Homeland Security**, enquête sur les grands crimes financiers, la cybercriminalité transnationale, la fraude aux systèmes de paiement, les attaques par rançongiciel, l'usurpation d'identité et la contrefaçon de monnaie.

La liste Most Wanted de l'USSS recense les suspects internationaux et cybercriminels inculpés au niveau fédéral, visés par des mandats d'arrêt actifs et des récompenses de plusieurs millions de dollars.

---

## Référence de l'API

### Cas d'usage

- **Lutte contre la fraude et la criminalité financière :** détectez les suspects recherchés pour fraude électronique à grande échelle, exploitation de prestataires de paiement ou intrusions bancaires.
- **Cybersécurité et vigilance sur les dirigeants :** contrôlez les techniciens clés et les prestataires tiers dans les listes fédérales de surveillance de la cybercriminalité.
- **Enquêtes AML / SAR :** recoupez les transactions signalées avec les fugitifs du Secret Service.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/secret-service` | Fugitif de premier plan (`foundInSecretService: true`). |
| Document pair `10000002` | `/v2/secret-service` | Aucune correspondance (`foundInSecretService: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/secret-service
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
