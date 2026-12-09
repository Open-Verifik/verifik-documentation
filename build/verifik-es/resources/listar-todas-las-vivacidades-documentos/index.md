# Listar Todas las Validaciones de Vivacidad de Documento

> Recupera una lista paginada de las validaciones de Vivacidad de Documento de tu cuenta con filtros opcionales.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/listar-todas-las-vivacidades-documentos/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

Devuelve una lista paginada de los registros de Vivacidad de Documento pertenecientes a tu cliente autenticado (o AppRegistration activo). Las imágenes guardadas con saveImage: true se devuelven automáticamente como URLs prefirmadas con vigencia limitada.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | Número de página a consultar. Example: `1`. |
| `perPage` | `number` | No | `25` | Registros por página. Example: `10`. |
| `sort` | `string` | No | `-createdAt` | Criterio de ordenamiento (ej., -createdAt, aggregatedScore). |
| `whereisLive` | `boolean` | No | — | Filtra por veredicto global (true o false). |
| `whereappRegistration` | `string` | No | — | Filtra por ObjectId de AppRegistration. |
| `populates[]` | `string[]` | No | — | Relaciones opcionales a expandir (client, appRegistration). |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/document-liveness
```

- Query params: `page`, `perPage`, `sort`, `whereisLive`, `whereappRegistration`, `populates[]`
