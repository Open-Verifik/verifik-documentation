# Carteira de motorista (Peru)

> Consulte carteiras de motorista peruanas por DNI via GET /v2/pe/driver-license. Retorna categoria, status, validade, restrições e detalhes de emissão quando disponíveis nos registros oficiais.
> Canonical docs: https://docs.verifik.co/verifik-pt/driver-validation/peru-driver-license/

### Endpoint

```
GET https://api.verifik.co/v2/pe/driver-license
```

Consulta uma **carteira de motorista** peruana por **DNI** (categoria, status, validade, restrições, etc.).

### Cabeçalhos (Headers)

| Nome           | Valor              |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### Parâmetros

| Nome              | Tipo   | Obrigatório | Descrição                         | Exemplo    |
| ----------------- | ------ | ----------- | --------------------------------- | ---------- |
| `documentType`    | string | **Sim**     | Tipo de documento. Valor: `DNI`.  | `DNI`      |
| `documentNumber`  | string | **Sim**     | Número DNI (6–8 dígitos).         | `10000001` |

### Requisição (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/pe/driver-license', {
  params: { documentType: 'DNI', documentNumber: '10000001' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <seu_token>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <seu_token>"}
conn.request("GET", "/v2/pe/driver-license?documentType=DNI&documentNumber=10000001", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### Resposta (Response)

#### 200

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "10000001",
    "firstName": "MARIA ELENA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "hasLicensesA": true,
    "hasProcedureInProgress": false,
    "hasProcedureInProgressA": false,
    "hasProcedureInProgressB": false,
    "licenses": [
      {
        "licenseNumber": "R10000001",
        "licenseCategory": "A IIb",
        "licenseStatus": "Vigente",
        "expirationDate": "14/12/2027",
        "restrictions": "SIN RESTRICCIONES"
      }
    ],
    "procedures": [
      {
        "procedure": "Revalidación",
        "category": "A IIb",
        "status": "Vigente"
      }
    ],
    "regulatoryCourses": [{ "hours": 6 }],
    "tickets": [],
    "sanctions": null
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

### Notas

- Apenas `documentType=DNI` é suportado.
- `hasProcedureInProgress` é `true` quando `hasProcedureInProgressA` ou `hasProcedureInProgressB` indica um trâmite de habilitação em andamento.
- Em **modo sandbox**: `documentNumber` **10000001**–**10000010**; `90040401` → **404**.
