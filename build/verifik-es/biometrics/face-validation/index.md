# Detección facial

> Detecta rostros con POST /v2/face-recognition/face-validation. image es obligatoria. Los valores por defecto son min_score 0.5 y search_mode FAST.
> Canonical docs: https://docs.verifik.co/verifik-es/biometrics/face-validation/

**Detección facial** es `POST /v2/face-recognition/face-validation`, un alias del motor de detección. `image` es obligatoria. Si los omite, esta ruta pone `min_score` en `0.5` y `search_mode` en `FAST`. La carga real es `face_count`, `faces` (cada uno con `score` y `bbox`), `imageDimensions` y `engine`.

## Qué devuelve la llamada

- `face_count`
- `faces[].score` y `faces[].bbox`
- `imageDimensions` y `engine`

## Casos de uso

- Cuente rostros antes de la prueba de vida.
- Lea la caja del rostro principal.
- Use el puntaje y el modo por defecto si solo tiene la imagen.

---

## Referencia de la API

### Endpoint

```http
POST https://api.verifik.co/v2/face-recognition/face-validation
```

Lea primero `face_count`. Cada elemento de `faces` tiene `score` y `bbox`. `imageDimensions` es el ancho y alto decodificados. `engine` nombra el detector.

### Headers

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | JWT del cliente |

### Parameters

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `image` | string | **Sí** | `data:image/jpeg;base64,AAAA` | Imagen del rostro en base64 o data URI. Obligatoria. |
| `min_score` | number | No | `0.5` | Opcional. Esta ruta lo deja en `0.5` por defecto. |
| `search_mode` | string | No | `FAST` | Opcional. Esta ruta lo deja en `FAST` por defecto. El otro valor es `ACCURATE`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/face-recognition/face-validation",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "image": "data:image/jpeg;base64,AAAA"
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/face-recognition/face-validation"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "image": "data:image/jpeg;base64,AAAA",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/face-recognition/face-validation" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"image":"data:image/jpeg;base64,AAAA"}'
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "face_count": 1,
    "faces": [
      {
        "score": 0.97,
        "bbox": [
          80,
          60,
          280,
          320
        ]
      }
    ],
    "imageDimensions": {
      "width": 640,
      "height": 480
    },
    "engine": "insightface"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### Notas

- `image` es el único campo obligatorio.
- Si omite `min_score` queda en `0.5` y si omite `search_mode` queda en `FAST`.
- La respuesta usa `bbox`, no un objeto de puntos aparte.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `image` only | 200 con face_count, faces, imageDimensions y engine. |
| Falta un valor obligatorio | Omit `image` | 409 MissingParameter. |
| Valor desconocido | `min_score: 0.8`, `search_mode: "ACCURATE"` | 200 con el puntaje y el modo que envió. |

401 when the bearer token is missing or rejected.
