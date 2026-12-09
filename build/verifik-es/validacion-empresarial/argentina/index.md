# Verificación empresarial en Argentina

> Valida empresas argentinas con la API KYB de Verifik. Conecta con fuentes oficiales y verifica datos empresariales en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/argentina/

La API de Verificación Empresarial de Verifik te ayuda a autenticar empresas argentinas usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYB (Conozca a su Empresa), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la legitimidad de compañías, socios o proveedores.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Razón Social y Número de CUIT**: Soporta *Código Único de Identificación Tributaria* (CUIT).
-   **Información Empresarial**: Devuelve razón social, forma jurídica, fecha de contrato y actividades económicas.
-   **Actividades Económicas**: Proporciona códigos y descripciones de actividades principales y secundarias.
-   **Coincidencia de Empresa**: Confirma que la información de la empresa coincide con el número de CUIT.

Al verificar estos detalles, puedes tener la certeza de que la empresa con la que tratas es legítima y está debidamente registrada, reduciendo significativamente el riesgo de fraude y asegurando el cumplimiento.

## Referencia de API

### Endpoint

```
GET https://api.verifik.co/v2/ar/company
```

Consulta una empresa argentina con **`documentType`** `CUIT` y **`documentNumber`**. Devuelve campos de registro para **KYB**, **evaluación de proveedores** y **cumplimiento**.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Yes | Permitido: `CUIT`. |
| `documentNumber` | string | Yes | CUIT de 11 dígitos sin separadores. |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/ar/company", {
  params: { documentType: "CUIT", documentNumber: "33516727409" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ar/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CUIT", "documentNumber": "33516727409"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
    "data": {
        "businessName": "MERCADOLIBRE S.R.L.",
        "contractDate": "15-07-1999",
        "documentNumber": "30703088534",
        "documentType": "CUIT",
        "economicActivities": {
            "mainActivity": [
                {
                    "code": "620900 (F-883)",
                    "description": "SERVICIOS DE INFORMÁTICA N.C.P.",
                    "startDate": "04/2015"
                }
            ],
            "secondaryActivity": [
                {
                    "code": "731009 (F-883)",
                    "description": "SERVICIOS DE PUBLICIDAD N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "649999 (F-883)",
                    "description": "SERVICIOS DE FINANCIACIÓN Y ACTIVIDADES FINANCIERAS N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "829900 (F-883)",
                    "description": "SERVICIOS EMPRESARIALES N.C.P.",
                    "startDate": "12/2014"
                },
                {
                    "code": "523090 (F-883)",
                    "description": "SERVICIOS DE GESTIÓN Y LOGÍSTICA PARA EL TRANSPORTE DE MERCADERÍAS N.C.P.",
                    "startDate": "08/2017"
                }
            ]
        },
        "legalForm": "S.R.L."
    },
    "signature": {
        "dateTime": "October 10, 2025 10:26 AM",
        "message": "Certified by Verifik.co"
    },
    "id": "AXR7A"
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

- `documentNumber` debe ser de 11 dígitos sin guiones.
