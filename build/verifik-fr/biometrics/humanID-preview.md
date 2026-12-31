# Aperçu d'un HumanID

> Examinez un HumanID pour consulter ses métadonnées et sa configuration sans vérification biométrique
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

Consultez les paramètres publicData, passwordLayer et requireLiveness d'un jeton HumanID sans vérification biométrique ni consommation de crédits.

- Consultation gratuite (0 crédit)
- Aucune vérification biométrique effectuée

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | Le jeton HumanID chiffré à examiner. Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | Indication facultative du système d'exploitation (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | Clé de vérificateur facultative pour une validation supplémentaire. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

Métadonnées publiques et configuration de sécurité du HumanID.

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## Remarques

- `passwordLayer` indique si un mot de passe est requis (`WithPassword` ou `WithoutPassword`).
- Les `metadata` privées restent chiffrées et ne sont jamais renvoyées par `preview`.
- Aucun crédit n'est facturé pour les appels de prévisualisation.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/human-id/preview
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `humanID`. Facultatif : `os`, `verifierKey`.
