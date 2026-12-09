# Estados Unidos — Servicio Secreto Más Buscados

> Verificación de fugitivos más buscados ante el Servicio Secreto de los Estados Unidos (USSS) por grandes fraudes financieros, ciberdelitos y falsificación de activos.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/secret-service/

El **Servicio Secreto de los Estados Unidos (USSS)**, agencia federal dependiente del **Departamento de Seguridad Nacional (DHS)**, investiga delitos financieros transnacionales de gran escala, delincuencia organizada cibernética, fraudes a procesadores de pago, ataques de ransomware y falsificación de activos monetarios.

El registro de fugitivos más buscados del Servicio Secreto incluye a individuos procesados por tribunales federales con órdenes de captura vigentes y recompensas activas.

---

## Casos de Uso

- **Prevención de Fraude Bancario y Ciberdelincuencia:** Detección de cabecillas de redes de fraude electrónico financiero y compromiso de sistemas de pago.
- **Debida Diligencia Tecnológica y Corporativa:** Evaluación de personal técnico clave y proveedores con acceso privilegiado a infraestructura crítica.
- **Investigaciones Especiales de Cumplimiento (AML):** Cotejo de transacciones atípicas frente a actores requeridos por autoridades federales.

---

### Endpoint

```http
GET https://api.verifik.co/v2/secret-service
```

### Headers

| Nombre | Valor | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `Accept` | `application/json` | Sí | Formato de respuesta JSON |
| `Authorization` | `Bearer <token>` | Sí | Token JWT de autenticación en Verifik |

### Parameters

| Parámetro | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `fullName` | string | **Condicional** | Nombre completo de la persona a consultar. Requerido si no se envían datos de documento. |
| `documentNumber` | string | **Condicional** | Número de documento de identidad o pasaporte. Requerido si no se envía fullName. |
| `documentType` | string | No | Tipo de documento (ej. `PAS`, `CC`, `DNI`). Predeterminado: `CC`. |

---

### Request

#### Node.js (JavaScript)

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/secret-service",
  params: {
    fullName: "MARIA ELENA LOPEZ GARCIA",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(JSON.stringify(data, null, 2));
} catch (error) {
  console.error("Error al consultar Servicio Secreto:", error.response?.data || error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/secret-service"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>"
}
params = {
    "fullName": "MARIA ELENA LOPEZ GARCIA"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/secret-service?fullName=MARIA%20ELENA%20LOPEZ%20GARCIA" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Response

#### 200 (Registro Encontrado)

```json
{
  "data": {
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "foundInSecretService": true,
    "details": {
      "name": "MARIA ELENA LOPEZ GARCIA",
      "reward": "$1,000,000",
      "image": "https://www.secretservice.gov/sites/default/files/styles/wanted/sample.jpg",
      "link": "https://www.secretservice.gov/investigations/mostwanted/maria-elena-lopez-garcia"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin Registros / Limpio)

```json
{
  "data": {
    "fullName": "JUAN PEREZ",
    "firstName": "JUAN",
    "lastName": "PEREZ",
    "foundInSecretService": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:50:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

---

## Perfiles de Prueba Sandbox

| Consulta de Sujeto | Endpoint | Resultado Esperado |
| :--- | :--- | :--- |
| Documento impar `10000001` | `/v2/secret-service` | Fugitivo de alto perfil (`foundInSecretService: true`). |
| Documento par `10000002` | `/v2/secret-service` | Registro limpio (`foundInSecretService: false`). |
