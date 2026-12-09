# Comparación Facial 1:1

> Comparación facial 1:1 para verificar identidad
> Canonical docs: https://docs.verifik.co/verifik-es/api-s-de-biometria/comparar/comparar-1-1/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compara una imagen de prueba contra una o más imágenes de galería y retorna un puntaje de similitud. Usa search_mode para balancear velocidad y precisión.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string[]` | Yes | — | Array con al menos una cadena de imagen base64. |
| `gallery` | `string[]` | Yes | — | Array de cadenas de imagen base64 para comparar. |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |
| `cropFace` | `boolean` | No | — | Si es compatible, intenta recortar caras antes de la comparación. |

### Example Request Body

```json
{
  "probe": [
    "<base64>"
  ],
  "gallery": [
    "<base64>",
    "<base64>"
  ],
  "search_mode": "ACCURATE"
}
```

### Sample Responses

#### 200

```json
{
  "id": "AB12C",
  "data": {
    "score": 0.91
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

### Notas

- `probe` y `gallery` deben ser cadenas base64; las imágenes más cortas que ~100 caracteres son rechazadas con `412:only_images_in_base64`.
- `search_mode` debe ser `FAST` o `ACCURATE` (requerido por validación).

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Body params: `probe`, `gallery`, `searchmode`, `cropFace`
