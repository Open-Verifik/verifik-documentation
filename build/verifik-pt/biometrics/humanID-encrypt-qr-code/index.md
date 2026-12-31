# Criptografar QR code HumanID

> Crie um HumanID e encapsule-o em um código QR
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

Crie uma credencial verificável HumanID de conhecimento zero e receba-a encapsulada em um código QR PNG em base64 (humanIDQR), para compartilhamento offline, carteiras digitais e cartões de acesso físico.

- Retorna QR em PNG base64 (humanIDQR)
- Nenhum armazenamento de template biométrico

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Mapa público de chave-valor (strings) armazenado com o HumanID. |
| `metadata` | `object` | Yes | — | Mapa privado de chave-valor (strings) criptografado no HumanID. |
| `faceBase64` | `string` | Yes | — | Imagem facial codificada em base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Sistema operacional de captura (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Identificador alfanumérico único (sem espaços ou caracteres especiais). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Exige um rosto vivo na descriptografia posterior. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Exige um rosto vivo na criação do HumanID. |
| `tolerance` | `string` | No | `HARDENED` | Rigor antifraude da prova de vida. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Camada de senha opcional. |
| `storageProvider` | `string` | No | `ipfs` | Armazene no IPFS (`ipfs`), no armazenamento em nuvem gerenciado pela Verifik (`cloud`) ou retorne sem persistência na Verifik (`none`). Values: `ipfs`, `cloud`, `none`. |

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

Data URI de QR code em PNG base64 (humanIDQR), com metadados IPFS.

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

## Notas

- `humanIDQR` é uma imagem `data:image/png;base64,...` pronta para ser exibida diretamente em interfaces web/móveis ou salva como arquivo PNG.
- Contém exatamente o mesmo payload criptografado de conhecimento zero que `POST /v2/human-id/encrypt`.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`.
