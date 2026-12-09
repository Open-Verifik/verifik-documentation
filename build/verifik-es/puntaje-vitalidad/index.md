# Puntaje de Vitalidad

> Puntaje de vitalidad para una imagen facial (API pública estable)
> Canonical docs: https://docs.verifik.co/verifik-es/puntaje-vitalidad/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness-score`

Devuelve un puntaje de vitalidad y un resultado de aprobado/rechazado para una imagen facial usando el stack de detección de ataques de presentación (PAD) de Verifik. Úsalo cuando necesites el contrato de vitalidad enfocado en el puntaje.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | Origen de captura. Sugerido: DESKTOP, IOS, ANDROID. |
| `image` | `string` | Yes | — | Datos de imagen Base64 (data URI o base64 crudo). Si se proporciona una URL https, será descargada y convertida internamente. Example: `<base64 or https url>`. |
| `collectionid` | `string` | No | — | Colección opcional para asociar con el intento de vitalidad. |
| `livenessminscore` | `number` | No | `0.6` | Umbral para aprobado/rechazado. Por defecto: 0.6. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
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
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

### vs `/liveness`

| | `POST .../liveness` | `POST .../liveness-score` |
| --- | --- | --- |
| Uso | Detección de vitalidad estándar | Respuesta de vitalidad enfocada en el puntaje |
| Facturación | AppFeature de liveness | El mismo AppFeature (ruta reescrita para créditos) |
| Cuerpo | `os`, `image`, opcionales `collection_id`, `liveness_min_score` | Igual |

### Detección de ataques de presentación (PAD)

La vitalidad facial de Verifik (incluido este endpoint y [`/liveness`](/verifik-es/deteccion-vitalidad)) usa nuestro stack biométrico con detección de ataques de presentación (PAD). La vitalidad está **certificada iBeta Level 2** y alineada con **ISO 30107 Level 1 y Level 2**. Está diseñada para detectar vectores de spoofing comunes como **fotos impresas, reproducción de video y máscaras 3D**, mediante una verificación de vitalidad de una sola imagen.

### Notas

- Asegura `Authorization: Bearer <token>`; de lo contrario recibirás 401/403.
- `image` puede ser base64 o una URL `https`. Si es URL, el servicio la descarga y convierte internamente.
- Aprobado/rechazado se determina con `liveness_score > min_score` (por defecto `min_score` es 0.6, configurable con `liveness_min_score`).
- Los créditos se cobran contra el mismo feature que [`/liveness`](/verifik-es/deteccion-vitalidad).
- El `collection_id` opcional se valida para el cliente autenticado.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/liveness-score
```

- Body params: `os`, `image`, `collectionid`, `livenessminscore`
