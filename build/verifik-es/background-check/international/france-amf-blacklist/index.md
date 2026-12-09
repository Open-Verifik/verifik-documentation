# Lista de servicios financieros ilegales de la AMF de Francia

> Consulte si una persona u organización figura en Lista de servicios financieros ilegales de la AMF de Francia, lista publicada por la Autorité des marchés financiers (AMF).
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/international/france-amf-blacklist/

Consulte si una persona u organización figura en **Lista de servicios financieros ilegales de la AMF de Francia**. La Autorité des marchés financiers (AMF) publica esta lista para Francia.

La lista negra de la AMF nombra personas y sitios que ofrecen en Francia servicios de inversión, criptoactivos u otros servicios financieros no autorizados.

Envíe `fullName`, `documentNumber` o ambos. Al menos uno de los dos es obligatorio. La respuesta establece `foundInFranceAmfBlacklist` en `true` cuando la consulta coincide con un registro publicado y en `false` cuando no coincide. Si hay coincidencia, `details` incluye la parte nombrada, la autoridad que emitió la alerta, la fecha de la alerta y la actividad descrita. Use el resultado en KYC, ALA/CFT, alta de proveedores y filtrado de pagos. Revise cada coincidencia antes de depender de ella. Esta llamada no sustituye la lista oficial y no es una determinación legal.

## Referencia de la API

### Endpoint

```http
GET https://api.verifik.co/v2/france-amf-blacklist
```

Una respuesta correcta devuelve `data.fullName`, `data.firstName` y `data.lastName` cuando el registro de origen separa el nombre, `data.documentNumber` si usted lo envió, `data.foundInFranceAmfBlacklist` y `data.details`. Si hay coincidencia, `details` incluye la parte nombrada, la autoridad que emitió la alerta, la fecha de la alerta y la actividad descrita. El objeto `signature` incluye `dateTime` y el mensaje `Certified by Verifik.co`. Cuando `foundInFranceAmfBlacklist` es `false`, `details` es un objeto vacío.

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

- **Protección al consumidor:** Compruebe si una firma figura en esta lista pública de alertas antes de que un cliente envíe fondos.
- **Prevención de fraude:** Revise avisos de actividad no autorizada al dar de alta un intermediario financiero.
- **Registro:** Conserve la respuesta certificada en el expediente de alta.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/france-amf-blacklist",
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

url = "https://api.verifik.co/v2/france-amf-blacklist"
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
curl -X GET "https://api.verifik.co/v2/france-amf-blacklist?fullName=SAMPLE%20DESIGNATED%20NAME" \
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
    "foundInFranceAmfBlacklist": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "France AMF Illegal Financial Services List",
      "sourceList": "france-amf-blacklist",
      "authority": "the Autorité des marchés financiers",
      "warningDate": "2024-06-15",
      "activity": "Unauthorized activity",
      "summary": "Sample match payload for this public warning list."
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
    "foundInFranceAmfBlacklist": false,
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
- `foundInFranceAmfBlacklist` es `true` cuando la consulta coincide con un registro de esta lista y `false` cuando no coincide. `details` es un objeto vacío si no hay coincidencia.
- El ejemplo de coincidencia muestra la forma de la respuesta. Una coincidencia real devuelve los atributos publicados para ese registro en esta lista.
- Una coincidencia es un resultado de cribado para revisión de cumplimiento. No es una determinación legal y no sustituye la fuente oficial.
- Autentique con un JWT Bearer en el encabezado `Authorization`. Cree o renueve el JWT con la [API de autenticación](/verifik-es/autenticacion/renovar-tu-token-jwt).
- El resultado refleja la lista en el momento de la llamada. Haga una nueva solicitud cuando necesite un resultado posterior.
