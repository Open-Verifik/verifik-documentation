# Excluir uma Biometric Validation

> Exclua permanentemente um registro de Biometric Validation e desvincule a App Registration e a Person associadas via DELETE /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

Exclui permanentemente a Biometric Validation associada a uma App Registration e remove com segurança os vínculos de biometricValidation e person para que o usuário possa se recadastrar ou ser removido.

- Exclusão permanente irreversível
- Desvincula AppRegistration e Person

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadecimal de 24 caracteres da App Registration / Biometric Validation a excluir. Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

Biometric Validation excluída e desvinculada da App Registration.

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

Token sem o claim appRegistrationId ou sem permissão de exclusão.

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

App Registration ou Biometric Validation não encontrada.

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: Ação permanente**
Excluir uma Biometric Validation remove permanentemente o registro biométrico e limpa o vínculo `biometricValidation` na `AppRegistration` associada.

Referência Markdown em texto simples

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- Cabeçalhos: `Accept: application/json`, `Authorization: Bearer <token>`
- Parâmetros de caminho: `id` (obrigatório).
