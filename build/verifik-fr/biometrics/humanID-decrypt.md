# Déchiffrer un HumanID

> Vérifiez un HumanID en le comparant à une nouvelle image du visage
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

Vérifiez une preuve HumanID à divulgation nulle de connaissance avec une nouvelle capture en direct du visage et déchiffrez ses métadonnées privées, sans jamais stocker ni exposer de modèles biométriques bruts.

- Vérification biométrique à divulgation nulle de connaissance
- Facturation par utilisateur actif mensuel

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | Image du visage du propriétaire du HumanID, encodée en base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Système d'exploitation de capture (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | Jeton HumanID chiffré renvoyé par `POST /v2/human-id/encrypt`. Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | Mot de passe, s'il a été défini lors du chiffrement. Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | Clé de vérificateur facultative. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8..."
}
```

### Sample Responses

#### 200 OK

Propriétaire vérifié et métadonnées privées déchiffrées.

```json
{
  "data": {
    "identifier": "613375a1eab2fe08527f81e2_zk_usr88421_93558",
    "metadata": {
      "documentNumber": "1020304050",
      "recoveryPhrase": "example-encrypted-payload"
    },
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "faceCropBase64": "/9j/4AAQSkZJRgABAgAAAQABAAD...",
    "difficulty": "EASY"
  },
  "credits": null,
  "charged": false,
  "requiredLiveness": false
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

```json
{
  "message": "Access Forbidden",
  "code": "FORBIDDEN"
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

- `metadata` contient les champs privés déchiffrés, accessibles uniquement au propriétaire vérifié du visage.
- `difficulty` indique le niveau de difficulté de la vérification (`EASY`, `MEDIUM`, `HARD`).
- Les crédits sont facturés mensuellement par utilisateur actif, et non à chaque déchiffrement.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `faceBase64`, `os`, `humanID`. Facultatif : `password`, `verifierKey`.
