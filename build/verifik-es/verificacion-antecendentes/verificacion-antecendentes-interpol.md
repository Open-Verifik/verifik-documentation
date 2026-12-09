# Verificación de Antecedentes Interpol

> Este endpoint de API te permite buscar los antecedentes penales de un individuo o una empresa. Para recibir una respuesta exitosa, es necesario proporcionar el tipo de documento y el número de documento. La respuesta devuelve detalles como tipo de documento, número de documento, nombre, apellido, nombre completo y componentes del nombre para personas naturales y jurídicas.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-interpol/

### Endpoint

**GET** `https://api.verifik.co/v2/interpol`

Este endpoint de API te permite buscar los antecedentes penales de un individuo o una empresa. Para recibir una respuesta exitosa, es necesario proporcionar el tipo de documento y el número de documento. La respuesta devuelve detalles como tipo de documento, número de documento, nombre, apellido, nombre completo y componentes del nombr…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Tipo de documento que deseas solicitar Example: `CC`. |
| `documentNumber` | `string` | No | — | Número de documento a consultar, sin espacios ni puntos Example: `80251972`. |
| `fullName` | `string` | No | — | En lugar de documentType y documentNumber, puedes pasar el nombre directamente de la persona/empresa |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200 (Encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "19304877",
    "firstName": "IVAN LUCIANO MARQUEZ",
    "lastName": "MARIN ARANGO",
    "fullName": "IVAN LUCIANO MARQUEZ MARIN ARANGO",
    "arrayName": [
      "IVAN",
      "LUCIANO",
      "MARQUEZ",
      "MARIN",
      "ARANGO"
    ],
    "foundInInterpol": true,
    "details": {
      "totalCards": "2",
      "cards": [
        {
          "arrestWarrants": [
            {
              "issuingCountryId": "CO",
              "charge": "ARTICULO 162.  - RECLUTAMIENTO ILÍCITO \r\nARTICULO 135-6 - HOMICIDIO EN PERSONA PROTEGIDA \r\nARTICULO 165 y 166 causal 3 - DESAPARICIÓN FORZADA AGRAVADA POR LA MENOR EDAD DE LA VÍCTIMA"
            }
          ],
          "weight": "0",
          "languagesSpokenIds": [
            "SPA"
          ],
          "height": "1.75",
          "sexId": "M",
          "countryOfBirthId": "CO",
          "distinguishingMarks": null,
          "eyesColorsId": null,
          "hairsId": null,
          "placeOfBirth": "FLORENCIA - CAQUETA"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 16, 2025 4:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "PHVXK"
}
```

#### 200 (No Encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "fullName": "MATEO VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInInterpol": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 16, 2025 4:32 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FX5TI"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Features

- **Búsqueda de Antecedentes Penales**: Buscar antecedentes penales de individuos o empresas
- **Acceso a Base de Datos Interpol**: Acceso a la base de datos criminal de Interpol
- **Uso de Aplicación de la Ley**: Diseñado para agencias autorizadas de aplicación de la ley y seguridad
- **Registros Internacionales**: Acceso a registros criminales internacionales
- **Información Detallada**: Devuelve detalles comprensivos de antecedentes penales
- **Respuesta Estructurada**: Formato de datos organizado para fácil integración
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

## Notas Importantes

- Este servicio accede a la base de datos de Interpol y está destinado exclusivamente para agencias autorizadas de aplicación de la ley y seguridad. El uso no autorizado está estrictamente prohibido.
- Los datos recuperados son altamente sensibles y están sujetos a leyes internacionales de privacidad y protección de datos. Manejar con cuidado y asegurar cumplimiento con todas las regulaciones relevantes.
- Siempre verificar la información con canales oficiales de Interpol o autoridades locales para decisiones críticas.

## Casos de Uso

- **Verificación de Antecedentes Penales**: Esencial para organizaciones que requieren verificación de antecedentes penales para contratación, autorizaciones de seguridad o cumplimiento legal
- **Registros Internacionales**: Particularmente útil cuando se trata de registros criminales internacionales
- **Aplicación de la Ley**: Diseñado para uso seguro y autorizado por agencias de aplicación de la ley y seguridad

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/interpol
```

- Query params: `documentType`, `documentNumber`, `fullName`
