# Búsqueda Facial 1:N (Usuario Activo)

> Variante de búsqueda 1:N sin detección de vitalidad, para sesiones activas
> Canonical docs: https://docs.verifik.co/verifik-es/buscar-usuario-activo/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search-active-user`

Realiza búsqueda 1:N usando una sola imagen de prueba sin detección de vitalidad. Diseñado para flujos de verificación de usuario activo.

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
| `minscore` | `number` | Yes | — | Umbral de coincidencia (0.5–1.0). |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |

### Example Request Body

```json
{
  "image": "<base64>",
  "collection_id": "<collection_id>",
  "os": "DESKTOP",
  "min_score": 0.7,
  "search_mode": "FAST"
}
```

### Sample Responses

#### 200

```json
{
  "id": "SAU01",
  "data": [
    {
      "id": "person_id",
      "score": 0.93
    }
  ],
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

- No se realiza detección de vitalidad; usa cuando ya confías en el contexto de captura.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search-active-user
```

- Body params: `image`, `collectionid`, `os`, `minscore`, `searchmode`
