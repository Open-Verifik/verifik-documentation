# Buenos Aires - Inspección Técnica

> Consulta el historial de inspección técnica vehicular en Buenos Aires por placa argentina.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/argentina/buenos-aires-technical-inspection/

### Endpoint

```
GET https://api.verifik.co/v2/ar/buenos-aires/technical-inspection
```

Utiliza este endpoint para consultar el historial de inspección técnica vehicular en Buenos Aires por placa. La respuesta devuelve registros con identificadores de verificación, fechas de verificación y vencimiento, tipo de resultado, número de oblea, comentarios, marca y modelo del vehículo, y nombre de la planta de inspección.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre | Tipo | Requerido | Descripción |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | Formato Mercosur `AA-123-BB` (envíe `AA123BB`, sin espacios ni signos de puntuación). |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/ar/buenos-aires/technical-inspection', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/ar/buenos-aires/technical-inspection"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "plate": "AA123BB",
    "totalRecords": "1",
    "inspections": [
      {
        "verificationId": "10000001",
        "verificationDate": "2026-01-15 10:30:00",
        "resultTypeId": "2",
        "comments": "Observada",
        "stickerNumber": "OB-10000001",
        "expirationDate": "2027-01-15",
        "isReverification": false,
        "brand": "TOYOTA",
        "model": "COROLLA",
        "plantName": "Planta VTV Buenos Aires"
      }
    ]
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Campos de respuesta

| Campo | Tipo | Descripción |
| ----- | ---- | ----------- |
| `plate` | string | Placa normalizada. |
| `totalRecords` | string | Número de registros de inspección técnica devueltos. |
| `inspections` | object[] | Registros de inspección técnica. |
| `inspections[].verificationId` | string \| null | Identificador de verificación. |
| `inspections[].verificationDate` | string \| null | Fecha de verificación de la inspección. |
| `inspections[].resultTypeId` | string \| null | Identificador del tipo de resultado devuelto por la fuente. |
| `inspections[].stickerNumber` | string \| null | Número de oblea de inspección. |
| `inspections[].expirationDate` | string \| null | Fecha de vencimiento de la inspección. |
| `inspections[].brand` | string \| null | Marca del vehículo. |
| `inspections[].model` | string \| null | Modelo del vehículo. |
| `inspections[].plantName` | string \| null | Nombre de la planta de inspección. |

### Notas

- Este endpoint está limitado a registros de inspección técnica de Buenos Aires.
- Los campos de fecha se normalizan cuando la fuente devuelve un valor día/mes/año reconocible.
