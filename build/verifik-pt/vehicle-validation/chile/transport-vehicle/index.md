# 🇨🇱 Chile — Transporte público

> Registro RNT de transporte público no Chile via GET /v2/cl/transport-vehicle.
> Canonical docs: https://docs.verifik.co/verifik-pt/vehicle-validation/chile/transport-vehicle/

O serviço chileno de validação de veículos de transporte público permite consultar o registro **RNT** e obter detalhes do operador, do serviço e do veículo para placas de ônibus e transporte público.

## Consulta de transporte público

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

### Cabeçalhos

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parâmetros

| name | type | required | description |
| --- | --- | --- | --- |
| `plate` | string | yes | Chilean license plate. |

### Requisição

#### JavaScript

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cl/transport-vehicle", {
	params: { plate: "BBCC12" },
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

### Resposta

#### 200

```json
{
	"data": {},
	"signature": { "message": "Certified by Verifik.co" }
}
```

#### 404

```json
{ "code": "NotFound", "message": "Record not found." }
```

### Notas

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.
