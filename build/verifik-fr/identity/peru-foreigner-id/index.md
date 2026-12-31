# 🇵🇪 Pérou — CE (résident étranger)

> Vérification d'identité des résidents étrangers au Pérou (CE).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/peru-foreigner-id/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/foreigner-id/ce`

Vérification d'identité des résidents étrangers au Pérou (CE).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger. Example: `005015372`. |
| `dateOfBirth` | `string` | Yes | — | Date de naissance du titulaire du document. Example: `16/08/1993`. |

### Example Query

```json
{
  "documentNumber": "005015372",
  "dateOfBirth": "16/08/1993"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "CORDERO",
      "SANCHEZ",
      "ANA",
      "RENE"
    ],
    "dateOfBirth": "16/08/1993",
    "documentNumber": "005015372",
    "firstName": "ANA RENE",
    "foreignerIdExpiration": "12/08/2025",
    "foreignerIdLastIssuance": "12/08/2021",
    "fullName": "ANA RENE CORDERO SANCHEZ",
    "immigrationStatus": "HUMANITARIA",
    "lastName": "CORDERO CAMPERO",
    "nationality": "VENEZOLANA",
    "residenceExpiration": "26/02/2025"
  },
  "signature": {
    "dateTime": "November 6, 2024 3:22 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "K0MMA"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber manquant

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Format dateOfBirth invalide

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

Le service de vérification d'identité péruvienne pour étrangers vous permet de vérifier l'identité d'une personne au Pérou à partir de son numéro de pièce d'étranger (CE). Le service retourne le nom complet et d'autres informations associées : statut migratoire, nationalité, date d'expiration de la résidence et détails de la pièce d'étranger, accompagnés d'une signature certifiant l'authenticité de la réponse.

Ce service est utile pour vérifier les résidents étrangers au Pérou et accéder à leur statut migratoire ainsi qu'à la validité de leur document.

## Fonctionnalités

- **Vérification de la pièce d'étranger** : confirmez l'authenticité des documents d'étrangers au Pérou.
- **Statut migratoire** : accédez au statut migratoire courant (par ex. HUMANITARIA).
- **Nationalité** : obtenez la nationalité du résident étranger.
- **Validité du document** : vérifiez la date d'expiration et la dernière date de délivrance de la pièce d'étranger.
- **Statut de résidence** : vérifiez la date d'expiration de la résidence.
- **Informations personnelles** : nom complet, prénom, nom de famille et date de naissance.
- **Validation du numéro de document** : confirmez le numéro de document d'étranger.
- **Validation du format de date** : assurez le bon format de date de naissance (JJ/MM/AAAA).
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour sur les étrangers résidents.
- **Gestion d'erreurs complète** : réponses détaillées pour chaque scénario.
- **Intégration migration péruvienne** : accès direct à la base officielle de l'immigration au Pérou.
- **Suivi du cycle de vie de la pièce d'étranger** : gestion complète des documents.
- **Conformité résidentielle** : surveillez le statut et les dates d'expiration de la résidence.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/foreigner-id/ce
```

- Paramètres de requête : `documentNumber`, `dateOfBirth`
