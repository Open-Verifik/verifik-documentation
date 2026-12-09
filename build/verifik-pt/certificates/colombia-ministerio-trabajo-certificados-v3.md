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

Use it for **employment compliance**, **contractor onboarding**, and **workplace safety** checks where this registry is allowed.

## O que esta API retorna

- **`records`** — list of certificate / constance rows returned by the integration (renamed from upstream `constances`)
- Any **additional fields** returned by the microservice on `data` (structure may evolve with the source)
- A **signed** Verifik response

## Recursos

- **Document types**: **CC**, **CE**, **PPT**, **PA**
- **v3** response maps **`constances` → `records`** on the payload returned to the client
- **GET** query parameters

## Casos de uso

- **Height-work** and **safety training** verification
- **Employer** due diligence and **contractor** compliance

### Notas

- Upstream errors when the person has **no** height-course information may surface as **404** with a message such as *“No registra información en Curso de Alturas.”*
- The **`v2`** endpoint **`/v2/co/ministerio-de-trabajo/certificados`** uses the same microservice but returns a **narrower** payload (certificate array only in some paths); prefer **v3** when you need the **full** object plus **`records`**.
- Microservice **token** and **availability** are environment-dependent; outages may return **5xx** errors.
- Treat results as **personal / labor** data under Colombian law and your policies.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/co/ministerio-de-trabajo/certificados
```

- Query params: `documentType`, `documentNumber`
