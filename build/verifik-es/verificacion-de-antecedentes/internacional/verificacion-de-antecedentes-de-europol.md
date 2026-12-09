# Verificación de Antecedentes Europol

> El servicio de verificación de antecedentes de Europol permite a los desarrolladores realizar verificaciones en tiempo real contra la base de datos de registros criminales de Europol. Al proporcionar el tipo de documento y número de documento de una persona, o el nombre completo, los usuarios pueden verificar si la información coincide con alguna entrada en el sistema de Europol.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-de-antecedentes/internacional/verificacion-de-antecedentes-de-europol/

### Endpoint

**GET** `https://api.verifik.co/v2/europol`

El servicio de verificación de antecedentes de Europol permite a los desarrolladores realizar verificaciones en tiempo real contra la base de datos de registros criminales de Europol. Al proporcionar el tipo de documento y número de documento de una persona, o el nombre completo, los usuarios pueden verificar si la información coincide…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInEuropol": true,
    "urlEuropol": "https://eumostwanted.eu/es#/es/node/162"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:40 PM",
    "message": "Certified by Verifik.co"
  }
}
```

### Casos de Uso

- **Prevención de Fraude:** Identificar individuos marcados en la base de datos criminal de Europol antes de proceder con transacciones sensibles.
- **Verificación de Identidad:** Asegurar que la información personal proporcionada por los usuarios sea precisa y legítima.
- **Cumplimiento:** Cumplir con los requisitos regulatorios para verificaciones KYC (Conoce a tu Cliente) y AML (Anti-Lavado de Dinero) en industrias como banca, finanzas y bienes raíces.

#### Consulta por Documento

| Nombre             | Tipo   | Requerido | Descripción                                                                 |
| ------------------ | ------ | --------- | --------------------------------------------------------------------------- |
| `documentType`     | string | No        | El tipo de documento que desea solicitar.                                   |
| `documentNumber`   | string | No        | Número de documento a consultar, sin espacios ni puntos.                     |

#### Consulta por Nombre Completo

| Nombre       | Tipo   | Requerido | Descripción                                                                 |
| ------------ | ------ | --------- | --------------------------------------------------------------------------- |
| `fullName`   | string | No        | En lugar de documentType y documentNumber, puede pasar el nombre directamente de la persona/empresa. |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/europol
```
