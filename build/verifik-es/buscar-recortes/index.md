# Búsqueda Facial 1:N (Recortes)

> Búsqueda 1:N optimizada para pequeños recortes faciales (máx ~120x120)
> Canonical docs: https://docs.verifik.co/verifik-es/buscar-recortes/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/search/crops`

Realiza búsqueda 1:N optimizada para pequeños recortes faciales, ideal cuando no puedes escalar imágenes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `images` | `string[]` | Yes | — | Array de pequeños recortes faciales base64 (ej., ≤120x120). |
| `collectionid` | `string` | No | — | Restringir búsqueda a esta colección. |
| `maxresults` | `number` | No | — | Máximo de resultados a retornar. |
| `minscore` | `number` | Yes | — | Umbral de coincidencia (0.5–1.0). |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |

### Example Request Body

```json
{
  "images": [
    "<base64-small>"
  ],
  "collection_id": "<collection_id>",
  "min_score": 0.7,
  "search_mode": "FAST",
  "max_results": 10
}
```

### Sample Responses

#### 200

```json
{
  "id": "SC01",
  "data": [
    {
      "id": "person_id",
      "score": 0.91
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
  "message": "\"min_score\" is required",
  "code": "MissingParameter"
}
```

### Notas

- Proporciona caras fuertemente recortadas; las imágenes sobredimensionadas son menos efectivas aquí.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search/crops
```

- Body params: `images`, `collectionid`, `maxresults`, `minscore`, `searchmode`
