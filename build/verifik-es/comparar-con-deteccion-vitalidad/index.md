# Comparar con Detección de Vitalidad (Secuencial)

> Comparación 1:1 más detección de vitalidad con umbrales
> Canonical docs: https://docs.verifik.co/verifik-es/comparar-con-deteccion-vitalidad/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare-with-liveness`

Realiza la comparación primero y, si la comparación cumple con compare_min_score (o si no se proporciona), procede a la detección de vitalidad en la prueba con liveness_min_score.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `probe` | `string` | Yes | — | Cadena de imagen base64 para la captura en vivo. Example: `<base64>`. |
| `gallery` | `string[]` | Yes | — | Array de cadenas de imagen base64 para comparar. Se admiten URLs y serán descargadas y convertidas internamente. |
| `searchmode` | `string` | Yes | — | Uno de FAST o ACCURATE. |
| `livenessminscore` | `number` | No | `0.6` | Umbral de vitalidad; por defecto 0.6 si no se proporciona. |
| `compareminscore` | `number` | No | `en` | Umbral de comparación opcional (0.67–0.95). El valor por defecto en SmartEnroll hospedado es 0.85. |

### Example Request Body

```json
{
  "probe": "<base64>",
  "gallery": [
    "<base64>"
  ],
  "search_mode": "FAST",
  "liveness_min_score": 0.6,
  "compare_min_score": 0.8
}
```

### Sample Responses

#### 200

```json
{
  "id": "CWL01",
  "data": {
    "comparison": {
      "score": 0.88
    },
    "liveness": {
      "liveness_score": 0.91,
      "min_score": 0.6,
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
  "message": "\"search_mode\" is required",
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

### Umbrales de comparación facial

| Contexto | Valores típicos / permitidos |
| --- | --- |
| SmartEnroll hospedado / project flow (por defecto) | **`0.85`** |
| API directa (`compare_min_score`) | **`0.67`–`0.95`** |

Las caras de documentos impresos vs selfies en vivo suelen puntuar más bajo que en vivo vs en vivo. Valores cerca del mínimo de la API (`0.67`) pueden ser apropiados para galerías de CC impresa tras validar el riesgo de falsos aceptados. `cropFace` en servidor **no está soportado** en este endpoint (se ignora si se envía); envía imágenes enfocadas en el rostro.

### Notas

- La comparación se ejecuta primero. Solo si `compare_min_score` no se proporciona o se cumple, se ejecuta la detección de vitalidad en `probe`.
- `liveness_min_score` por defecto es 0.6 si no se proporciona.
- La galería admite URLs `https` y serán descargadas y convertidas a base64 internamente.
- **No existe** `GET /v2/face-verifications/:id`. Para historial SmartEnroll, popula `compareFaceVerification` en el app registration (TTL ~**90 días** en producción).

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare-with-liveness
```

- Body params: `probe`, `gallery`, `searchmode`, `livenessminscore`, `compareminscore`
