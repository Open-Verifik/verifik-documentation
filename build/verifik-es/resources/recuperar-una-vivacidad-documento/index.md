# Recuperar una Validación de Vivacidad de Documento

> Recupera una validación almacenada de Vivacidad de Documento por su ID con aislamiento por cliente y URLs prefirmadas.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-una-vivacidad-documento/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

Recupera un registro individual de Vivacidad de Documento perteneciente a tu cliente autenticado (o a tu registro AppRegistration activo). Si la verificación se ejecutó con saveImage: true, imageUrl se devuelve automáticamente como una URL prefirmada con vigencia limitada.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 ID inválido

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 No encontrado

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

### Parámetros de Ruta y Consulta

| Parámetro | Ubicación | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `id` | Ruta | `string` | **Sí** | ObjectId hexadecimal de 24 caracteres del registro (ej., `69001b0d3440483cbaae2d68`). Un ID con formato inválido devuelve `400:invalid_id`. |
| `populates[]` | Consulta | `string[]` | No | Relaciones opcionales a expandir (`client`, `appRegistration`). |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- Path params: `id`
