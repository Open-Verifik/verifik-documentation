# Descriptografar HumanID

> Verifique um HumanID comparando-o com uma nova imagem facial
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

Verifique uma prova HumanID de conhecimento zero com uma nova captura facial ao vivo e descriptografe seus metadados privados, sem nunca armazenar nem expor templates biométricos brutos.

- Verificação biométrica de conhecimento zero
- Cobrança por usuário ativo mensal

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | Imagem facial do titular do HumanID codificada em Base64. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Sistema operacional de captura (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | Token HumanID criptografado retornado por `POST /v2/human-id/encrypt`. Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | Senha, se tiver sido definida na criptografia. Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | Chave de verificador opcional. |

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

Titular verificado e metadados privados descriptografados.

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

## Notas

- `metadata` contém os campos privados descriptografados, acessíveis somente ao dono verificado do rosto.
- `difficulty` informa o nível de dificuldade da verificação (`EASY`, `MEDIUM`, `HARD`).
- Os créditos são cobrados mensalmente por usuário ativo, e não por descriptografia individual.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `faceBase64`, `os`, `humanID`. Opcional: `password`, `verifierKey`.
