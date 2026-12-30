# Chiffrer un code QR HumanID

> Créez un HumanID et encapsulez-le dans un code QR
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

Créez un justificatif vérifiable HumanID à divulgation nulle de connaissance et obtenez-le encapsulé dans un code QR PNG en base64 (humanIDQR), pour le partage hors ligne, les portefeuilles mobiles et les cartes d'accès physiques.

- Renvoie un QR PNG en base64 (humanIDQR)
- Aucun stockage de gabarit biométrique

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Paires clé-valeur publiques (chaînes) stockées avec le HumanID. |
| `metadata` | `object` | Yes | — | Paires clé-valeur privées (chaînes) chiffrées dans le HumanID. |
| `faceBase64` | `string` | Yes | — | Image du visage encodée en base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Système d'exploitation de capture (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Identifiant alphanumérique unique (sans espaces ni caractères spéciaux). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Exiger un visage vivant lors du déchiffrement ultérieur. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Exiger un visage vivant lors de la création du HumanID. |
| `tolerance` | `string` | No | `HARDENED` | Niveau d'exigence antifraude de la détection de vivacité. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Couche de mot de passe facultative. |
| `storageProvider` | `string` | No | `ipfs` | Stocker dans IPFS (`ipfs`), dans le stockage cloud géré par Verifik (`cloud`) ou renvoyer sans conservation par Verifik (`none`). Values: `ipfs`, `cloud`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "tolerance": "HARDENED",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO"
  },
  "metadata": {
    "documentNumber": "1020304050"
  },
  "requireLiveness": false
}
```

### Sample Responses

#### 200 OK

URI de données d'un code QR PNG en base64 (humanIDQR), avec métadonnées IPFS.

```json
{
  "data": {
    "humanIDQR": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAI...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "IpfsHash": "bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "PinSize": 14231,
      "pinned": true,
      "metadata": [
        "role",
        "country"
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

#### 409 MissingParameter

```json
{
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## Remarques

- `humanIDQR` est une image `data:image/png;base64,...` prête à être affichée directement dans une interface web/mobile ou enregistrée en fichier PNG.
- Contient exactement la même charge chiffrée à divulgation nulle de connaissance que `POST /v2/human-id/encrypt`.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`.
