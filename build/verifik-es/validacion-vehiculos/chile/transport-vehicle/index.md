# 🇨🇱 Chile - Vehículo de transporte público

> Consulta registro RNT de vehículos de transporte público en Chile por placa: tipo de servicio, capacidad, marca/modelo, fechas de certificado y estado del operador.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/chile/transport-vehicle/

El servicio de validación de vehículos de transporte público en Chile permite consultar el registro **RNT** (*Registro Nacional de Transporte*) y obtener datos del operador, del servicio y del vehículo para patentes de buses y transporte público.

## Consulta de vehículo de transporte público

### Endpoint

```
https://api.verifik.co/v2/cl/transport-vehicle
```

Consulta por **placa** (`plate`, sin espacios ni puntos). Suele devolver **marca**, **modelo**, **serviceType**, **vehicleStatus**, **capacity**, **region**, **serviceFolio**, **serviceResponsibleName**, **serviceExpiryDate** y **plate**—útil para **cumplimiento de flotas**, **onboarding de operadores** y **debida diligencia** de transporte.

### Encabezados

| Nombre | Valor |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `plate` | string | **Sí** | Formato actual `BB-CC-12` (envíe `BBCC12`, cuatro letras + dos dígitos). | `BBCC12` |

### Solicitud

#### Node.js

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

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/cl/transport-vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "BBCC12"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
	"data": {
		"plate": "BBCC12",
		"brand": "MERCEDES BENZ",
		"model": "O500 RS",
		"serviceType": "TRANSPORTE URBANO DE PASAJEROS",
		"vehicleStatus": "VIGENTE",
		"capacity": "45",
		"region": "METROPOLITANA DE SANTIAGO",
		"serviceStatus": "HABILITADO"
	},
	"signature": {
		"dateTime": "January 16, 2024 3:44 PM",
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

### Notas

- **Sandbox:** placas **`BBCC12`**–**`BBCC21`**; **`ERR404`** → **404**.
- Para consulta de vehículo **particular** en Chile, ver [🇨🇱 Chile - Información de Vehículos](/verifik-es/validacion-vehiculos/chile).
