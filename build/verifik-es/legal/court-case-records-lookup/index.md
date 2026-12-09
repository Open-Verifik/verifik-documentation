# Consulta de Expedientes Judiciales

> Retrieve details of legal processes by case number in Colombia
> Canonical docs: https://docs.verifik.co/verifik-es/legal/court-case-records-lookup/

This service allows you to retrieve details of legal processes by case number in Colombia.

### Endpoint

```
GET https://api.verifik.co/v2/co/legal-process/{caseNumber}
```

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `caseNumber` | string | **Yes** | Case number to look up. | `123456789` |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/co/legal-process/123456789',
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

### Response

#### 200

```json
{
  "data": {
    "caseNumber": "123456789",
    "status": "active",
    "details": {}
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

## Related Resources

- [Recuperar Detalles de Proceso Legal por Número](/verifik-es/legal/recuperar-detalles-proceso-legal-por-numero)
- [Procesos Legales Colombianos](/verifik-es/legal/procesos-judiciales-colombianos)
