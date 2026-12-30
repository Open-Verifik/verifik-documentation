# Exclusions de santé des États-Unis (HHS OIG LEIE)

> Recherchez des prestataires et entités de santé dans la List of Excluded Individuals and Entities (LEIE) de l'Office of Inspector General du HHS américain.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/health-exclusions/

### Endpoint

**GET** `https://api.verifik.co/v2/health-exclusions`

Recherchez des prestataires et entités de santé dans la List of Excluded Individuals and Entities (LEIE) de l'Office of Inspector General du HHS américain.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nom complet du prestataire de santé ou nom de l'entreprise à rechercher. Requis si les paramètres du document ne sont pas fournis. Example: `MARIA ELENA LOPEZ GARCIA`. |
| `documentNumber` | `string` | Conditional | — | National Provider Identifier (NPI), numéro fiscal ou numéro de pièce d'identité. Requis si fullName n'est pas fourni. |
| `documentType` | `string` | No | `CC` | Type de document (par ex. NPI, EIN, PAS, CC). Par défaut : CC. |

### Example Query

```json
{
  "fullName": "MARIA ELENA LOPEZ GARCIA"
}
```

### Sample Responses

#### 200 (Exclusion Record Found)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInHealthExclusions": true,
    "details": {
      "id": "us-hhs-10000001",
      "name": "MARIA ELENA LOPEZ GARCIA",
      "schema": "Person",
      "aliases": "LOPEZ GARCIA, MARIA ELENA",
      "birthDate": "1980-05-15",
      "addresses": "123 Federal Way, Miami, FL 33101",
      "identifiers": "NPI:10000001",
      "sanctions": "1128(a)(1) - Conviction of program-related crimes",
      "firstSeen": "2016-07-20",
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
    "foundInHealthExclusions": false,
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

La **List of Excluded Individuals and Entities (LEIE)** est administrée par le **U.S. Department of Health and Human Services Office of Inspector General (HHS OIG)** en application des sections 1128 et 1156 du Social Security Act.

Les professionnels de santé, cliniques, pharmacies et sociétés de facturation inscrits sur la LEIE ne peuvent ni participer aux programmes fédéraux de santé (dont Medicare, Medicaid et TRICARE) ni en recevoir des paiements. Employer une partie exclue ou contracter avec elle expose les organismes de santé à des sanctions pécuniaires civiles (Civil Monetary Penalties, CMP) obligatoires.

---

## Référence de l'API

### Cas d'usage

- **Accréditation des prestataires de santé :** contrôlez les médecins, infirmiers, spécialistes et personnels administratifs avant leur intégration, puis périodiquement pendant leur emploi.
- **Contrôle des fournisseurs :** assurez-vous que les fournisseurs de matériel médical, pharmacies et sociétés de facturation sont autorisés à facturer les programmes fédéraux de santé.
- **Prévention des sanctions CMP :** évitez les pénalités légales liées à la conclusion de contrats avec des entités de santé exclues au niveau fédéral.

---

## Tests en sandbox

| Personne recherchée | Endpoint | Résultat attendu |
| :--- | :--- | :--- |
| Document impair `10000001` | `/v2/health-exclusions` | Exclusion trouvée (`foundInHealthExclusions: true`). |
| Document pair `10000002` | `/v2/health-exclusions` | Aucune correspondance (`foundInHealthExclusions: false`). |

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/health-exclusions
```

- Paramètres de requête : `fullName`, `documentNumber`, `documentType`
