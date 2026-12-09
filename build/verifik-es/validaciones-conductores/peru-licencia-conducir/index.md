# Perú - Licencia de Conducir

> Consulta licencias de conducir peruanas por DNI mediante GET /v2/pe/driver-license. Devuelve categoría, estado, vencimiento, restricciones y detalles de emisión cuando están disponibles en registros oficiales.
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-conductores/peru-licencia-conducir/

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

Consulta una **licencia de conducir** peruana por **DNI**. Devuelve **categoría**, **estado**, **vencimiento**, **restricciones**, **trámites**, **cursos regulatorios** y campos relacionados cuando están disponibles en registros oficiales de transporte.

### Headers

| Nombre        | Valor              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Nombre             | Tipo   | Requerido | Descripción                                      | Ejemplo    |
| ------------------ | ------ | --------- | ------------------------------------------------ | ---------- |
| `documentType`     | string | Sí        | Tipo de documento. Valor válido: `DNI`.          | `DNI`      |
| `documentNumber`   | string | Sí        | Número de DNI (6–8 dígitos), sin espacios.       | `10000001` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/driver-license',
  params: {
    documentType: 'DNI',
    documentNumber: '10000001',
  },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <tu_token>',
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
conn.request(
    "GET",
    "/v2/pe/driver-license?documentType=DNI&documentNumber=10000001",
    headers=headers,
)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

### Respuesta

#### 200

```json
{
  "data": {
    "bloodType": "O+",
    "departmentCode": "15",
    "documentNumber": "10000001",
    "documentType": "DNI",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasLicensesAIV": false,
    "hasLicensesB": false,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "hasProvisionalPermit": false,
    "hasRegulatoryCourses": true,
    "hasSexualHarassmentCourse": false,
    "lastName": "LOPEZ GARCIA",
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "correlation": "10",
        "licenseCategory": "A IIb",
        "expirationDate": "14/12/2027",
        "licenseStatus": "Vigente",
        "electronicLicense": 0,
        "restrictions": "SIN RESTRICCIONES",
        "issuanceCenter": "Direc. Reg. Transporte - Lima",
        "issueDate": "10/05/2005"
      }
    ],
    "maternalLastName": "GARCIA",
    "organDonation": "NO",
    "paternalLastName": "LOPEZ",
    "procedures": [
      {
        "licenseNumber": "R10000001",
        "correlation": 10,
        "procedure": "Revalidación",
        "category": "A IIb",
        "issueDate": "14/12/2022",
        "expeditionDate": "10/05/2005",
        "revalidationDate": "14/12/2027",
        "status": "Vigente",
        "electronicLicense": 0,
        "restriction1": "SIN RESTRICCIONES",
        "restriction2": null,
        "issuanceCenter": "Direc. Reg. Transporte - Lima"
      }
    ],
    "proceduresAIV": null,
    "proceduresB": null,
    "provisionalPermit": null,
    "regulatoryCourses": [
      {
        "certificateStatus": "001316",
        "serviceType": "Personas",
        "enrollmentDate": "05/12/2025",
        "startDate": "05/12/2025",
        "endDate": "05/12/2025",
        "hours": 6
      }
    ],
    "sanctions": null,
    "sexualHarassmentCourses": [],
    "tickets": []
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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

#### 409 (Parámetros faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### Notas

- Solo se admite `documentType=DNI`.
- `documentNumber` debe tener **6–8** dígitos.
- `hasProcedureInProgress` es `true` si `hasProcedureInProgressA` o `hasProcedureInProgressB` indica un trámite de licencia en curso.
- En **modo sandbox**, usa `documentNumber` **10000001**–**10000010** para respuestas de ejemplo estables; `90040401` devuelve **404**.
