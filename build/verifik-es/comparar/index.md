# Comparación Facial

> Comparación facial 1:1 para verificar identidad
> Canonical docs: https://docs.verifik.co/verifik-es/comparar/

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
| `compareminscore` | `number` | No | `0.85` | Umbral de aprobación del score de comparación (0.67–0.95). Por defecto: 0.85. |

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
  "search_mode": "FAST"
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
| SmartEnroll hospedado / project flow (por defecto) | **`0.85`** (`compareMinScore`) |
| SmartEnroll hospedado / project flow (rango permitido) | **`0.65`–`0.95`** |
| API directa (`compare_min_score`) | **`0.67`–`0.95`** (por defecto `0.85` si se omite) |

Los retratos impresos en documentos suelen estar desgastados, rayados o a baja resolución. Algunas cédulas colombianas son especialmente pobres, y el mismo problema de calidad puede aparecer en otros países. Un selfie en vivo vs una foto impresa puntúa **más bajo** que en vivo vs en vivo. Un score alrededor de **0.65–0.75** puede ser una coincidencia válida para galerías de documentos impresos. Bajar el umbral hospedado hacia **`0.65`** aumenta la aceptación de coincidencias genuinas y puede subir falsos aceptados. Conserva `0.85` salvo que veas fallos reales. Prefiere imágenes enfocadas en el rostro; `cropFace` en servidor **no está soportado** en los endpoints de face-recognition compare (omite el campo; prepara recortes en el cliente si hace falta).

### Notas

- `probe` y `gallery` deben ser cadenas base64; las imágenes más cortas que ~100 caracteres son rechazadas con `412:only_images_in_base64`.
- `search_mode` debe ser `FAST` o `ACCURATE` (requerido por validación).
- La respuesta está envuelta con `id`, `data`, y `signature` según el middleware estándar.
- **No existe** `GET /v2/face-verifications/:id`. Para leer el resultado de comparación en SmartEnroll, usa `GET /v2/app-registrations/:id?populates[]=compareFaceVerification`. Los registros FaceVerification expiran en unos **90 días** en producción (menos en desarrollo).

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Body params: `probe`, `gallery`, `searchmode`, `compareminscore`
