# 🇨🇦 Canadá - Vencimiento de Placa Ontario

> Consulta de vencimiento de calcomanía de placa de Ontario vía GET /v2/ca/ontario/plate con plate y permitNumber.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/canada/placa-ontario/

Consulta el vencimiento de la calcomanía de placa de Ontario usando el **número de placa** y el **número de permiso del vehículo** (tarjeta verde / documento de registro emitido por Ontario).

Campos típicos de respuesta: `expired`, `plateNumber`, `permitNumber`, `expiryDate` y `success`. `expired` es `true` cuando `expiryDate` es anterior al momento actual.

Utiliza este servicio para confirmar rápidamente la vigencia de la calcomanía ante el registro gubernamental de Ontario. Ideal para onboarding de flotas, cumplimiento normativo y verificación de vehículos.

## Referencia de la API

### Endpoint

```
https://api.verifik.co/v2/ca/ontario/plate
```

Envía una solicitud GET con los parámetros **`plate`** y **`permitNumber`**.

### Encabezados

| Nombre          | Valor              |
| --------------- | ------------------ |
| Accept          | `application/json` |
| Authorization   | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| ------ | ---- | --------- | ----------- | ------- |
| `plate` | string | **Sí** | Placa de pasajero de Ontario en formato **ABCD123** (4 letras + 3 dígitos, sin espacios). | `BKTR456` |
| `permitNumber` | string | **Sí** | Número de permiso del documento de registro (8 caracteres). | `N9166001` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ca/ontario/plate", {
  params: { plate: "BKTR456", permitNumber: "N9166001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/ca/ontario/plate"
params = {"plate": "BKTR456", "permitNumber": "N9166001"}
headers = {"Accept": "application/json", "Authorization": "Bearer <token>"}
response = requests.get(url, params=params, headers=headers)
print(response.text)
```

### Respuesta

#### 200

```json
{
  "data": {
    "expired": false,
    "expiryDate": "2027-01-24T04:41:22.932Z",
    "permitNumber": "N9166001",
    "plateNumber": "BKTR456",
    "success": true
  },
  "signature": {
    "dateTime": "July 7, 2026 11:31 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```
