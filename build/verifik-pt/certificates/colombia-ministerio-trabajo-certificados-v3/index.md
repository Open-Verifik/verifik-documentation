# Colômbia — Certificados Ministério do Trabalho (v3)

> Certificados do Ministério do Trabalho colombiano, incluindo curso de alturas, via GET v3.
> Canonical docs: https://docs.verifik.co/verifik-pt/certificates/colombia-ministerio-trabajo-certificados-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados`

GET with query parameters only for this route (no POST on the v3 router). The legacy v2 path uses the same parameter names with a different response shape; see Notes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um de CC, CE, PPT, PA. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços ou pontuação. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "records": []
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PPT, PA]"
}
```

Este ponto de acesso retorna certificados do **Ministério do Trabalho** for a Colombian individual, including data associated with **height / occupational safety** training (*curso de alturas*), sourced from Verifik’s **Bogotá microservice**. The **v3** handler returns the **full microservice payload** and exposes certificate rows under **`records`** (mapped from the upstream `constances` field).

Use-o para verificações de **conformidade trabalhista**, **onboarding de prestadores** e **segurança do trabalho** onde este registro for permitido.

## O que esta API retorna

- **`records`** — lista de certificados / constâncias retornados pela integração (renomeado do campo de origem `constances`)
- Quaisquer **campos adicionais** retornados pelo microsserviço em `data` (a estrutura pode mudar conforme a fonte)
- Uma resposta **assinada** da Verifik

## Recursos

- **Tipos de documento**: **CC**, **CE**, **PPT**, **PA**
- A resposta **v3** mapeia **`constances` → `records`** no payload retornado ao cliente
- Parâmetros de consulta **GET**

## Casos de uso

- Verificação de **trabalho em altura** e **treinamento de segurança**
- Due diligence de **empregadores** e conformidade de **prestadores**

### Notas

- Quando a pessoa **não** tem informações de curso de trabalho em altura, os erros da fonte podem aparecer como **404** com uma mensagem como *“No registra información en Curso de Alturas.”*
- O endpoint **`v2`** **`/v2/co/ministerio-de-trabajo/certificados`** usa o mesmo microsserviço, mas retorna um payload **mais restrito** (somente o array de certificados em alguns casos); prefira a **v3** quando precisar do objeto **completo** e de **`records`**.
- O **token** e a **disponibilidade** do microsserviço dependem do ambiente; interrupções podem retornar erros **5xx**.
- Trate os resultados como dados **pessoais / trabalhistas** conforme a lei colombiana e suas políticas.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados
```

- Parâmetros de consulta: `documentType`, `documentNumber`
