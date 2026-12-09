# Verificación Internacional — Líderes Mundiales y PEPs (CIA)

> Consulta de jefes de estado, ministros de gabinete y líderes gubernamentales de más de 190 países para la identificación y debida diligencia de Personas Políticamente Expuestas (PEPs).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/cia-world-leaders/

El endpoint de **Líderes Mundiales (Chiefs of State and Cabinet Members)** proporciona acceso programático a la información oficial sobre jefes de estado, jefes de gobierno, ministros del gabinete ejecutivo y altos dignatarios de más de 190 gobiernos alrededor del mundo.

Constituye una herramienta imprescindible para cumplir con las directrices internacionales del **GAFI / FATF** en materia de identificación de **Personas Políticamente Expuestas (PEPs extranjeras)**, sus familiares cercanos y asociados estrechos en procesos de onboarding y debida diligencia intensificada (EDD).

---

## Casos de Uso

- **Identificación Automática de PEPs Extranjeras:** Cumplimiento riguroso de normativas AML/CFT en banca, seguros, casas de cambio, fintechs y plataformas cripto.
- **Debida Diligencia para Clientes de Alto Patrimonio:** Evaluación de riesgo político en banca privada, transacciones inmobiliarias de alto valor y gestión fiduciaria.
- **Prevención de Corrupción Transnacional:** Detección de vínculos gubernamentales directos en procesos de compras y contratación internacional.

---

### Endpoint

```http
GET https://api.verifik.co/v2/cia-world-leaders
```

### Headers

| Nombre | Valor | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `Accept` | `application/json` | Sí | Formato de respuesta JSON |
| `Authorization` | `Bearer <token>` | Sí | Token JWT de autenticación en Verifik |

### Parameters

| Parámetro | Tipo | Requerido | Descripción |
| :--- | :--- | :--- | :--- |
| `fullName` | string | **Sí** | Nombre completo de la persona natural a consultar (ej. `"Emmanuel Macron"` o `"Luiz Inacio Lula da Silva"`). Admite coincidencias fonéticas y variaciones ortográficas internacionales. |
| `country` | string | No | País o jurisdicción gubernamental para acotar la búsqueda (ej. `"France"`, `"Brazil"`, `"Colombia"`). |

---

### Request

#### Node.js (JavaScript)

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/cia-world-leaders",
  params: {
    fullName: "Emmanuel Macron",
    country: "France",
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
  console.error("Error al consultar líderes mundiales:", error.response?.data || error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/cia-world-leaders"

headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>"
}

params = {
    "fullName": "Emmanuel Macron",
    "country": "France"
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/cia-world-leaders?fullName=Emmanuel%20Macron&country=France" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Response

#### 200 (Identificado como PEP / Líder Mundial)

```json
{
  "data": {
    "fullName": "EMMANUEL MACRON",
    "firstName": "EMMANUEL",
    "lastName": "MACRON",
    "arrayName": ["EMMANUEL", "MACRON"],
    "foundInCIAWorldLeaders": true,
    "details": {
      "id": "cia-fr-emmanuel-macron",
      "name": "Emmanuel MACRON",
      "title": "President of the French Republic",
      "countries": ["France"],
      "aliases": [
        "Emmanuel Jean-Michel Frédéric Macron"
      ],
      "firstSeen": "2017-05-14",
      "lastSeen": "2026-10-30"
    }
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Encontrado / No es PEP)

```json
{
  "data": {
    "fullName": "JOHN DOE",
    "firstName": "JOHN",
    "lastName": "DOE",
    "arrayName": ["JOHN", "DOE"],
    "foundInCIAWorldLeaders": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 18:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Parámetro Faltante)

```json
{
  "error": {
    "message": "The fullName parameter is required",
    "code": "MISSING_REQUIRED_PARAMETER"
  }
}
```

---

## Perfiles de Prueba Sandbox

En ambiente Sandbox (`sandbox.verifik.co` o modo sandbox activo), puedes utilizar los siguientes nombres de prueba:

| Nombre | País | Comportamiento en Sandbox |
| :--- | :--- | :--- |
| `"Emmanuel Macron"` | `France` | Retorna coincidencia positiva como Jefe de Estado (`foundInCIAWorldLeaders: true`). |
| `"Luiz Inacio Lula da Silva"` | `Brazil` | Retorna coincidencia positiva como Presidente (`foundInCIAWorldLeaders: true`). |
| `"John Clean Doe"` | `US` | Retorna sin coincidencias en el registro de líderes (`foundInCIAWorldLeaders: false`). |
