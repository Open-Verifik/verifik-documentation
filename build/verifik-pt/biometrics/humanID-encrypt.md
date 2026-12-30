# Criptografar HumanID

> Crie um HumanID (credencial verificável) criptografando metadados e armazenando-o no IPFS
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

Crie uma credencial verificável HumanID de conhecimento zero criptografando metadados privados diretamente com o rosto do titular, sem armazenar nenhum template biométrico em disco. Opcionalmente, fixa a prova criptografada no IPFS.

- Nenhum armazenamento de template biométrico
- Fixação opcional no IPFS
- Com tecnologia de criptografia ZK da zelf.world

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Mapa público de chave-valor (somente valores string) armazenado junto com o HumanID. |
| `metadata` | `object` | Yes | — | Mapa privado de chave-valor (somente valores string) criptografado no HumanID. |
| `faceBase64` | `string` | Yes | — | Imagem facial do titular codificada em Base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Sistema operacional de captura (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Identificador alfanumérico único (sem espaços ou caracteres especiais). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Exige um rosto vivo ao descriptografar este HumanID posteriormente. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Exige uma verificação de rosto vivo na criação do HumanID. |
| `tolerance` | `string` | No | `HARDENED` | Rigor da prova de vida contra falsificação. O padrão é `HARDENED` quando `requireLiveness` é `true`. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Camada opcional de senha para segurança adicional. Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | Imagem facial de referência opcional. |
| `verifierKey` | `string` | No | — | Chave de verificador opcional. |
| `storageProvider` | `string` | No | `ipfs` | Armazene no IPFS (`ipfs`) ou retorne sem persistência na Verifik (`none`). Values: `ipfs`, `none`. |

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

Token HumanID criptografado, metadados de fixação no IPFS e registro de uso de créditos.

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

## Notas

- HumanAuthn usa a criptografia da [zelf.world](https://zelf.world). O campo do produto na Verifik é `humanID`.
- O token `humanID` contém `metadata` privados criptografados, acessíveis somente ao dono do rosto.
- `identifier` deve ser somente alfanumérico; `publicData` e `metadata` aceitam apenas pares chave-valor do tipo string.
- Use `tolerance` (e não `livenessLevel`, que é ignorado por este proxy).

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`. Opcional: `livenessDetectionPriorCreation`, `tolerance`, `password`, `referenceFaceBase64`, `verifierKey`, `storageProvider`.
