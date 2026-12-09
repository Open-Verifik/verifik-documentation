# Verificación de SSN en Estados Unidos

> Valida Números de Seguro Social en Estados Unidos con la API KYC de Verifik. Conecta con fuentes oficiales y verifica datos de SSN en segundos.
> Canonical docs: https://docs.verifik.co/verifik-es/identity-validation/united-states/ssn-verification-social-security-number/

La API de Verificación de SSN de Verifik te ayuda a autenticar Números de Seguro Social (SSN) emitidos en Estados Unidos usando datos oficiales del gobierno. Está diseñada para agilizar tus procesos de KYC (Conozca a su Cliente), prevenir fraudes y asegurar el cumplimiento normativo sin complicaciones.

Creamos esta integración para empresas que necesitan una forma rápida, segura y automatizada de confirmar la validez de Números de Seguro Social.

## ¿Qué valida esta API?

Nuestra API se conecta directamente con registros oficiales para validar:

-   **Número SSN**: Verifica la autenticidad de Números de Seguro Social.
-   **Estado Emisor**: Identifica qué estado emitió el SSN.
-   **Primer Año Emitido**: Retorna el año cuando el SSN fue emitido por primera vez.
-   **Estado de Validez**: Confirma si el SSN es válido y activo.

Al verificar estos detalles, puedes tener la certeza de que el Número de Seguro Social es auténtico y válido, reduciendo significativamente el riesgo de fraude.

### Endpoint

```
GET https://api.verifik.co/v2/usa/ssn
```

Valida un Número de Seguro Social (SSN) de EE. UU. Pasando el SSN como parámetro de consulta `documentNumber` (tal como figura en el documento).

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parámetros

| Name | Type | Required | Description | Example |
| ---- | ---- | -------- | ----------- | ------- |
| `documentNumber` | string | **Sí** | SSN a consultar, debe escribirse exactamente como aparece en el documento. | `123-45-678` |

### Solicitud

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/usa/ssn',
  params: {
    documentNumber: '123-45-678'
  },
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

### Respuesta

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```
