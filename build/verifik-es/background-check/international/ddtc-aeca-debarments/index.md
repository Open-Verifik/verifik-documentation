# Inhabilitaciones AECA de la DDTC de EE. UU.

> Consulte si una persona u organización figura en Inhabilitaciones AECA de la DDTC de EE. UU., lista publicada por la Dirección de Controles Comerciales de Defensa (DDTC).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/ddtc-aeca-debarments/

Consulte si una persona u organización figura en **Inhabilitaciones AECA de la DDTC de EE. UU.**. La Dirección de Controles Comerciales de Defensa (DDTC) publica esta lista para Estados Unidos.

Las inhabilitaciones AECA impiden a una persona o entidad participar en el comercio de defensa de EE. UU. tras una condena que califica u otra inhabilitación legal conforme a la Ley de Control de Exportación de Armas.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInDdtcAecaDebarments` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye el nombre de la parte, la autoridad, el período de inhabilitación y el motivo indicado. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Endpoint

```http
GET https://api.verifik.co/v2/ddtc-aeca-debarments
```

Una respuesta correcta devuelve `data.fullName`, `data.firstName` y `data.lastName` cuando el registro de origen separa el nombre, `data.documentNumber` si usted lo envió, `data.foundInDdtcAecaDebarments` y `data.details`. Si hay coincidencia, `details` incluye el nombre de la parte, la autoridad, el período de inhabilitación y el motivo indicado. El objeto `signature` incluye `dateTime` y el mensaje `Certified by Verifik.co`. Cuando `foundInDdtcAecaDebarments` es `false`, `details` es un objeto vacío.

### Headers

| Nombre        | Valor              | Descripción             |
| ------------- | ------------------ | ----------------------- |
| Content-Type  | `application/json` | Formato de la solicitud |
| Accept        | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <token>`   | JWT de Verifik          |

### Parameters

| Parámetro        | Tipo   | Requerido   | Ejemplo                  | Descripción                                                                                                      |
| ---------------- | ------ | ----------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `fullName`       | string | Condicional | `SAMPLE DESIGNATED NAME` | Nombre legal completo de la persona o razón social de la organización. Obligatorio si no envía `documentNumber`. |
| `documentNumber` | string | Condicional | `A1234567`               | Número de identificación o de registro societario, sin espacios. Obligatorio si no envía `fullName`.             |

### Casos de uso

- **Cribado de compras:** Verifique proveedores y contratistas antes de la adjudicación o el pago.
- **Acceso al mercado:** Confirme si una parte está inhabilitada para la actividad que cubre esta lista.
- **Registro:** Conserve la respuesta certificada en el expediente de compra.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ddtc-aeca-debarments",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/ddtc-aeca-debarments"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ddtc-aeca-debarments?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

### Response

#### 200 (Coincidencia)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInDdtcAecaDebarments": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "US DDTC AECA Debarments",
      "sourceList": "ddtc-aeca-debarments",
      "authority": "the Directorate of Defense Trade Controls",
      "ineligibleFrom": "2024-01-01",
      "ineligibleTo": "2027-01-01",
      "reason": "Sample debarment record."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInDdtcAecaDebarments": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetros faltantes)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

### Notes

- Envíe `fullName` o `documentNumber`. Al menos uno es obligatorio. Si faltan ambos, la API responde HTTP 409 con código `MissingParameter` y el mensaje `Either fullName or documentNumber must be provided`.
- `foundInDdtcAecaDebarments` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.
