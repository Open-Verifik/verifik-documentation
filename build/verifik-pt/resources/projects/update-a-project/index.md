# Atualizar projeto

> Atualize a configuração do projeto passo a passo, seguindo o assistente do frontend
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/update-a-project/

### Endpoint

**PUT** `https://api.verifik.co/v3/projects/{id}`

Atualize a configuração do projeto passo a passo, da mesma forma que o assistente do frontend do SmartEnroll. Este endpoint aceita atualizações parciais, permitindo modificar seções específicas sem afetar as demais.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único do projeto |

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

### Notas

- **Atualizações passo a passo**: o endpoint aceita o mesmo processo de configuração em 6 etapas usado no assistente do frontend do SmartEnroll (Proteção de dados, Formulário de cadastro, Documentos, Prova de vida, Integração, Identidade visual).
- **Atualizações parciais**: você pode atualizar qualquer combinação de campos. Somente os campos especificados serão atualizados; os demais permanecem inalterados.
- **Criação de fluxo de projeto**: se você atualizar campos de `projectFlow` em um projeto que não tem projectFlow, um novo será criado automaticamente.
- **Modo de demonstração**: pode ser habilitado/atualizado com `demoMode: true`. O sistema gera automaticamente um OTP de 6 dígitos se ele não for informado, ou você pode definir um `demoOTP` personalizado.
- **Validação**: ao atualizar um projeto com configuração projectFlow, todos os campos são validados em relação à configuração completa para garantir consistência.
- **Valores das etapas**: `steps.document` e `steps.liveness` podem ser `mandatory`, `optional` ou `skip`.
- **Métodos de verificação**: obrigatório quando `steps.document` não é "skip". Opções: `SCAN_ZERO`, `SCAN_PROMPT`, `SCAN_STUDIO`.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v3/projects/{id}
```

- Parâmetros de caminho: `id`
