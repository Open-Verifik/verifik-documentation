# Mettre à jour un projet

> Mettez à jour la configuration du projet étape par étape, comme dans l'assistant de l'interface
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/update-a-project/

### Endpoint

**PUT** `https://api.verifik.co/v3/projects/{id}`

Mettez à jour la configuration d'un projet étape par étape, comme dans l'assistant de l'interface SmartEnroll. Cet endpoint prend en charge les mises à jour partielles, ce qui vous permet de modifier certaines sections sans toucher aux autres.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identifiant unique du projet |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Updated Project Name",
  "allowedCountries": [
    "United States",
    "Canada"
  ],
  "dataProtection": {
    "name": "Updated DPO",
    "email": "updated-dpo@example.com",
    "address": "789 New St",
    "city": "Toronto",
    "country": "Canada",
    "postalCode": "M5H 2N2"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Updated Project Name",
    "identifier": null,
    "contactEmail": "new-admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 6,
    "lastStep": 6,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada",
      "Mexico"
    ],
    "dataProtection": {
      "name": "Updated DPO",
      "email": "updated-dpo@example.com",
      "address": "789 New St",
      "address2": "",
      "city": "Toronto",
      "country": "Canada",
      "postalCode": "M5H 2N2"
    },
    "branding": {
      "bgColor": "#1a365d",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#3182ce",
      "buttonTxtColor": "#ffffff",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#1a202c",
      "logo": "https://example.com/logo.png",
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T16:45:00.000Z"
  },
  "status": "completed"
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound",
  "status": 404,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

### Remarques

- **Mises à jour étape par étape** : l'endpoint prend en charge le même processus de configuration en 6 étapes que l'assistant de l'interface SmartEnroll (Protection des données, Formulaire d'inscription, Documents, Vivacité, Intégration, Image de marque).
- **Mises à jour partielles** : vous pouvez mettre à jour n'importe quelle combinaison de champs. Seuls les champs indiqués sont modifiés ; les autres restent inchangés.
- **Création d'un flux de projet** : si vous mettez à jour des champs `projectFlow` sur un projet qui n'a pas de projectFlow, un nouveau est créé automatiquement.
- **Mode démo** : peut être activé ou mis à jour avec `demoMode: true`. Le système génère automatiquement un OTP à 6 chiffres s'il n'est pas fourni ; vous pouvez aussi définir un `demoOTP` personnalisé.
- **Validation** : lors de la mise à jour d'un projet avec une configuration projectFlow, tous les champs sont validés par rapport à la configuration complète afin de garantir la cohérence.
- **Valeurs des étapes** : `steps.document` et `steps.liveness` peuvent valoir `mandatory`, `optional` ou `skip`.
- **Méthodes de vérification** : requis lorsque `steps.document` n'est pas "skip". Options : `SCAN_ZERO`, `SCAN_PROMPT`, `SCAN_STUDIO`.

Référence Markdown en texte brut

### Endpoint

```
PUT https://api.verifik.co/v3/projects/{id}
```

- Paramètres de chemin : `id`
