# Verificar cara (1:1 contra persona enrolada)

> Compara imágenes de prueba contra una persona enrolada específica por ID
> Canonical docs: https://docs.verifik.co/verifik-es/verificar-cara/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/verify`

Verifica que una o más imágenes de rostro coincidan con una persona enrolada concreta identificada por id (MongoDB _id de la persona). Devuelve el perfil enrolado y un score de similitud cuando la coincidencia supera min_score. Opcionalmente usa collection_id para acotar la verificación.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | MongoDB _id de la persona enrolada contra la que verificar. Example: `<id>`. |
| `images` | `string[]` | Yes | — | Imágenes de rostro en base64 (base64 crudo; mismo sujeto que la persona enrolada). |
| `minscore` | `number` | Yes | — | Umbral entre 0.5 y 1. |
| `searchmode` | `string` | Yes | — | FAST o ACCURATE. Example: `<searchmode>`. |
| `collectionid` | `string` | No | — | Opcional para acotar cuando la persona pertenece a varias colecciones. |

### Example Request Body

```json
{
  "id": "<id>",
  "images": [],
  "minscore": 1,
  "searchmode": "<searchmode>"
}
```

### Sample Responses

#### 200

```json
{
  "id": "9DVKW",
  "data": {
    "match": {
      "id": "68defec6a9a7b4933d5652f3",
      "name": "Jane Doe",
      "score": 0.9132,
      "gender": "F",
      "date_of_birth": "1990-01-15",
      "thumbnails": [
        {
          "id": "thumb-uuid",
          "thumbnail": "<base64>"
        }
      ],
      "collections": []
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 9, 2026 12:12 AM"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409

```json
{
  "message": "\"min_score\" is required",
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

### Notas

- **1:1 frente al enrolamiento**: A diferencia de **Búsqueda facial (1:N)**, aquí ya sabes **qué persona** probar; este endpoint puntúa las imágenes de prueba contra ese registro.
- **Imágenes**: Usa una o más capturas del mismo sujeto; base64 crudo sin prefijo `data:` salvo que tu cliente lo añada de forma consistente.
- **Flujos relacionados**: Para comparar dos conjuntos de imágenes sin `id` enrolado, usa **Comparación facial**; para búsqueda en galería, usa **Búsqueda facial**.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/verify
```

- Body params: `id`, `images`, `minscore`, `searchmode`, `collectionid`
