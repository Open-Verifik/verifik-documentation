# Búsqueda Facial 1:N (En Vivo)

> Búsqueda 1:N con detección de vitalidad en imagen de prueba
> Canonical docs: https://docs.verifik.co/verifik-es/buscar-cara-en-vivo/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-live-face`

Ejecuta detección de vitalidad en una sola imagen de prueba y, si pasa, realiza búsqueda 1:N en una colección.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Cadena de imagen base64. Example: `<base64>`. |
| `collectionid` | `string` | No | — | Restringir búsqueda a esta colección. |
| `os` | `string` | Yes | — | ANDROID, IOS, o DESKTOP. |
| `livenessminscore` | `number` | Yes | — | Umbral de vitalidad (0.5–1.0). |
| `minscore` | `number` | Yes | — | Umbral de coincidencia (0.5–1.0). |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_id>",
  "os": "DESKTOP",
  "liveness_min_score": 0.6,
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200

```json
{
  "id": "SLF01",
  "data": {
    "persons": [
      {
        "id": "person_id",
        "score": 0.97
      }
    ],
    "liveness_score": 0.92
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 409

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

### Notas

- Los umbrales de vitalidad y búsqueda deben proporcionarse y estar dentro de los rangos permitidos.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-live-face
```

- Body params: `image`, `collectionid`, `os`, `livenessminscore`, `minscore`, `searchmode`
