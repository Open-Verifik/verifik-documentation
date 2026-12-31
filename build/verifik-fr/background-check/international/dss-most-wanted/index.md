# Diplomatic Security Service (DSS) - Personnes les plus recherchées

> Recherchez les fugitifs et suspects recherchés pour falsification de passeport, fraude aux visas, contre-espionnage et terrorisme, avec des primes actives au titre du programme Rewards for Justice.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/dss-most-wanted/

### Endpoint

**GET** `https://api.verifik.co/v2/dss-most-wanted`

Recherchez les fugitifs et suspects recherchés pour falsification de passeport, fraude aux visas, contre-espionnage et terrorisme, avec des primes actives au titre du programme Rewards for Justice.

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
    "foundInDSS": true,
    "details": {
      "id": 10000001,
      "title": "MARIA ELENA LOPEZ GARCIA",
      "link": "https://rewardsforjustice.net/rewards/maria-elena-lopez-garcia",
      "slug": "maria-elena-lopez-garcia",
      "summary": "Wanted by DSS Rewards for Justice for transnational criminal violations."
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
    "foundInDSS": false,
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

Le **Diplomatic Security Service (DSS)** est le service de police et de sécurité du **U.S. Department of State**. Il enquête sur les crimes transnationaux qui menacent la sécurité diplomatique, notamment la fraude internationale aux passeports et visas, le trafic de migrants, le contre-espionnage et le terrorisme international.

Dans le cadre du programme **Rewards for Justice (RFJ)**, le Department of State offre d'importantes récompenses pour toute information permettant l'arrestation ou la condamnation de fugitifs internationaux de premier plan.

---

## Référence de l'API

### Cas d'usage

- **Vérification d'identité et contrôle des voyageurs :** signalez les personnes soupçonnées d'altération de passeport, de falsification de visa ou d'utilisation de documents volés.
- **Vérification d'antécédents à haut risque :** identifiez les personnes visées par des primes fédérales actives au titre du programme Rewards for Justice.
- **Vigilance en matière d'immigration et d'intégration :** contrôlez les ressortissants étrangers et les candidats prestataires dans les registres internationaux de sécurité diplomatique.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/dss-most-wanted` | Enregistrement trouvé (`foundInDSS: true`). |
| Document pair `10000002` | `/v2/dss-most-wanted` | Aucune correspondance (`foundInDSS: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/dss-most-wanted
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
