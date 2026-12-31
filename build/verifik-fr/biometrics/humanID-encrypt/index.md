# Chiffrer un HumanID

> Créez un HumanID (justificatif vérifiable) en chiffrant des métadonnées et en le stockant dans IPFS
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

Créez un justificatif vérifiable HumanID à divulgation nulle de connaissance en chiffrant des métadonnées privées directement avec le visage du propriétaire, sans stocker de modèle biométrique sur disque. Épingle éventuellement la preuve chiffrée sur IPFS.

- Aucun stockage de gabarit biométrique
- Épinglage IPFS facultatif
- Propulsé par le chiffrement ZK de zelf.world

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Paires clé-valeur publiques (valeurs de type chaîne uniquement) stockées avec le HumanID. |
| `metadata` | `object` | Yes | — | Paires clé-valeur privées (valeurs de type chaîne uniquement) chiffrées dans le HumanID. |
| `faceBase64` | `string` | Yes | — | Image du visage du propriétaire, encodée en base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Système d'exploitation de capture (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Identifiant alphanumérique unique (sans espaces ni caractères spéciaux). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Exiger un visage vivant lors du déchiffrement ultérieur de ce HumanID. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Exiger un contrôle de visage vivant lors de la création du HumanID. |
| `tolerance` | `string` | No | `HARDENED` | Niveau de rigueur de la détection de vivacité contre l'usurpation. Valeur par défaut : `HARDENED` lorsque `requireLiveness` vaut `true`. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Mot de passe facultatif pour une couche de sécurité supplémentaire. Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | Image de visage de référence facultative. |
| `verifierKey` | `string` | No | — | Clé de vérificateur facultative. |
| `storageProvider` | `string` | No | `ipfs` | Stocker dans IPFS (`ipfs`) ou renvoyer sans conservation par Verifik (`none`). Values: `ipfs`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "requireLiveness": false,
  "tolerance": "HARDENED",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO",
    "kycTier": "level_2"
  },
  "metadata": {
    "documentNumber": "1020304050",
    "recoveryPhrase": "example-encrypted-payload"
  }
}
```

### Sample Responses

#### 200 OK

Jeton HumanID chiffré, métadonnées d'épinglage IPFS et relevé de consommation de crédits.

```json
{
  "data": {
    "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "IpfsHash": "bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "PinSize": 965,
      "pinned": true,
      "metadata": [
        "role",
        "country",
        "kycTier"
      ]
    }
  },
  "credits": {
    "amount": -0.84,
    "status": "approved",
    "product": "humanAuthn"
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
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## Remarques

- HumanAuthn utilise le chiffrement de [zelf.world](https://zelf.world). Le champ produit de Verifik est `humanID`.
- Le jeton `humanID` contient des `metadata` privées chiffrées, accessibles uniquement au propriétaire du visage.
- `identifier` doit être uniquement alphanumérique ; `publicData` et `metadata` n'acceptent que des paires clé-valeur de type chaîne.
- Utilisez `tolerance` (et non `livenessLevel`, que ce proxy ignore).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`. Facultatif : `livenessDetectionPriorCreation`, `tolerance`, `password`, `referenceFaceBase64`, `verifierKey`, `storageProvider`.
