# Comparación Facial 1:1

> Comparación facial 1:1 para verificar identidad
> Canonical docs: https://docs.verifik.co/verifik-es/api-s-de-biometria/comparar/comparar-1-1/

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

Compara una imagen de prueba contra una o más imágenes de galería y retorna un puntaje de similitud. Usa `search_mode` para balancear velocidad y precisión.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `probe` | string[] | Sí | Array con al menos una cadena de imagen base64. |
| `gallery` | string[] | Sí | Array de cadenas de imagen base64 para comparar. |
| `search_mode` | string | Sí | Uno de `FAST` o `ACCURATE`. |
| `cropFace` | boolean | No | Si es compatible, intenta recortar caras antes de la comparación. |

### Solicitud

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch("https://api.verifik.co/v2/face-recognition/compare", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    body: JSON.stringify({
      probe: ["<base64>"],
      gallery: ["<base64>", "<base64>"],
      search_mode: "ACCURATE"
    }),
  });
  console.log(await res.json());
}

run();
```

### Respuesta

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
