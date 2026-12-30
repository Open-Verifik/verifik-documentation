# Vote

> Récupérez les informations de vote des citoyens colombiens auprès de la Registraduría Nacional del Estado Civil.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/voting/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/votacion`

Le service d'informations de vote permet de récupérer les détails de vote auprès de la « Registraduría Nacional del Estado Civil » pour les citoyens colombiens. En fournissant le numéro de document du citoyen, vous pouvez accéder à des informations telles que l'adresse, le département, la municipalité, la table de vote et le bureau de…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Numéro de document de la personne, sans espaces ni points. Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "address": "Calle 123 #45-67",
    "department": "Cundinamarca",
    "municipality": "Bogotá D.C.",
    "pollingTable": "123",
    "votingStation": "Colegio San José",
    "votingStationAddress": "Carrera 7 #32-16",
    "status": "active"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Voter not found",
  "code": "VOTER_NOT_FOUND"
}
```

## Informations de vote pour les citoyens colombiens

## Cas d'usage

- **Vérification d'inscription électorale** : confirmer le statut d'inscription
- **Support le jour du scrutin** : aider les électeurs à trouver leur bureau
- **Analyse démographique** : analyser la répartition des électeurs
- **Suivi électoral** : suivre la participation et l'inscription
- **Engagement civique** : soutenir les processus démocratiques et l'éducation électorale

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```

- Paramètres de requête : `documentNumber`
