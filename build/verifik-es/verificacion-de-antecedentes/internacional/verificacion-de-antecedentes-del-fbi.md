# Verificación de Antecedentes FBI

> El servicio de verificación de antecedentes del FBI permite a los desarrolladores verificar si una persona o documento aparece en la base de datos del FBI. Al proporcionar el tipo de documento y número de documento, o el nombre completo, los usuarios pueden recuperar información sobre el individuo, incluyendo su nombre completo, primer nombre y apellido, si se encuentra una coincidencia.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-de-antecedentes/internacional/verificacion-de-antecedentes-del-fbi/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

El servicio de verificación de antecedentes del FBI permite a los desarrolladores verificar si una persona o documento aparece en la base de datos del FBI. Al proporcionar el tipo de documento y número de documento, o el nombre completo, los usuarios pueden recuperar información sobre el individuo, incluyendo su nombre completo, primer…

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
    "message": "Certified by Verifik.co"
  }
}
```

### Casos de Uso

- **Verificación de Identidad:** Asegurar que los documentos presentados por individuos sean válidos y consistentes con los registros del FBI.
- **Cumplimiento:** Cumplir con los requisitos regulatorios mediante la realización de verificaciones exhaustivas de antecedentes en individuos involucrados en transacciones sensibles.
- **Prevención de Fraude:** Proteger su negocio verificando las identidades de los individuos antes de establecer relaciones o procesar operaciones críticas.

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
GET https://api.verifik.co/v2/fbi
```
