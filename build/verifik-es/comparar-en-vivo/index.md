# Comparación Facial (En Vivo)

> Comparación 1:1 con sonda en vivo y umbral de vitalidad
> Canonical docs: https://docs.verifik.co/verifik-es/comparar-en-vivo/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-live`

Compara una imagen de prueba en vivo contra una galería y realiza validación de vitalidad en la prueba. Tanto el umbral de comparación como el de vitalidad son configurables.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Cadena de imagen base64 para la captura en vivo. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array de cadenas de imagen base64 para comparar. |
| `os` | `string` | Yes | — | Origen de captura. Sugerido: DESKTOP, IOS, ANDROID. |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |
| `livenessminscore` | `number` | Yes | — | Umbral de vitalidad (0.52–1.0). |
| `compareminscore` | `number` | No | — | Umbral de comparación opcional (0.67–0.95). |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "os": "DESKTOP",
  "search_mode": "ACCURATE",
  "liveness_min_score": 0.65,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200

```json
{
  "id": "XYZ12",
  "data": {
    "score": 0.89,
    "liveness": {
      "liveness_score": 0.92,
      "min_score": 0.65,
      "passed": true
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401/403

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 401/403 (2)

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "message": "\"liveness_min_score\" must be greater than or equal to 0.52",
  "code": "MissingParameter"
}
```

#### 412

```json
{
  "message": "only_images_in_base64",
  "code": "ERROR"
}
```

### Notas

- `probe` debe ser una sola cadena base64; `gallery` es un array de cadenas base64.
- Rango requerido de `liveness_min_score`: 0.52–1.0. `compare_min_score` opcional: 0.67–0.95.
- La respuesta incluye puntaje de comparación y resultado de vitalidad; envuelto con `id`, `data`, `signature`.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-live
```

- Body params: `probe`, `gallery`, `os`, `searchmode`, `livenessminscore`, `compareminscore`
