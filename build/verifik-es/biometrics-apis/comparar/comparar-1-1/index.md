# Comparación Facial 1:1

> Comparación facial 1:1 para verificar identidad
> Canonical docs: https://docs.verifik.co/verifik-es/biometrics-apis/comparar/comparar-1-1/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/compare`

Compara dos imágenes faciales y retorna un score de similitud. Este servicio es ideal para verificación de identidad 1:1.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image1` | `string` | Yes | — | Primera imagen facial en base64. Example: `<base64_image1>`. |
| `image2` | `string` | Yes | — | Segunda imagen facial en base64. Example: `<base64_image2>`. |

### Example Request Body

```json
{
  "image1": "<base64_image1>",
  "image2": "<base64_image2>"
}
```

### Sample Responses

#### 200

```json
{
  "id": "CMP1",
  "data": {
    "score": 0.95,
    "match": true
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

### Notas

- Proporciona imágenes de alta calidad para mejores resultados.
- Un score mayor a 0.7 generalmente indica una coincidencia.
- Este servicio es ideal para verificación de identidad 1:1.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/compare
```

- Body params: `image1`, `image2`
