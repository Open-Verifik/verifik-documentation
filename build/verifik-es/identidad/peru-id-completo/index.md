# 🇵🇪 Perú - ID Completo

> Verificación extendida de identidad de ciudadano peruano con detalles completos de DNI API v3
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/peru-id-completo/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula/extra`

Devuelve datos extendidos de DNI desde fuentes oficiales derivadas de RENIEC para ciudadanos peruanos: nombre completo, estado civil, fecha de nacimiento, dirección (departamento, provincia y distrito) y campos de identidad relacionados. Envíe documentType=DNI y el documentNumber de 8 dígitos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: DNI. |
| `documentNumber` | `string` | Yes | — | Número de DNI de 8 dígitos (sin espacios). Example: `44868598`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "44868598"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "SAN MARTIN-SAN MARTIN-SHAPAJA",
    "arrayName": [
      "JORGE",
      "EDUARDO",
      "VARGAS",
      "RAMIREZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "03-04-1986",
    "documentNumber": "44868598",
    "documentType": "DNI",
    "expeditionDate": "not_available",
    "expirationDate": "not_available",
    "firstName": "JORGE EDUARDO",
    "fullName": "JORGE EDUARDO VARGAS RAMIREZ",
    "lastName": "VARGAS RAMIREZ",
    "maternalLastName": "RAMIREZ",
    "paternalLastName": "VARGAS",
    "photo": "not_available",
    "sex": "M",
    "ubigeoReniec": "not_available",
    "verificationDigit": "not_available",
    "department": "SAN MARTIN",
    "province": "SAN MARTIN",
    "district": "SHAPAJA",
    "homeDistrict": "SHAPAJA"
  },
  "signature": {
    "dateTime": "October 5, 2026 7:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "G2ZOZ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Faltan parámetros

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - Tipo de documento inválido

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNI]"
}
```

Esta llamada API realiza una verificación extendida de identidad para un ciudadano peruano usando su número de DNI (Documento Nacional de Identidad). Recupera información personal detallada: nombre completo, estado civil, fecha de nacimiento, desglose de dirección (departamento, provincia y distrito) y campos de identidad relacionados.

**El header de Authorization es requerido para autenticación para acceder a esta información de forma segura.**

## ¿Qué valida esta API?

Nuestra API se conecta directamente con fuentes oficiales derivadas de RENIEC para validar:

-   **Nombre completo y número de DNI**: admite documentos *Documento Nacional de Identidad* (DNI).
-   **Coincidencia de identidad**: confirma que el nombre proporcionado coincide con el número de DNI.
-   **Datos personales extendidos**: devuelve estado civil, fecha de nacimiento, sexo, dirección, departamento, provincia y distrito.
-   **Componentes del nombre**: devuelve `firstName`, `lastName`, `paternalLastName`, `maternalLastName` y `arrayName`.
-   **Información del documento**: devuelve tipo y número de documento.

Algunos campos siempre están presentes en la respuesta pero actualmente devuelven la cadena `not_available` (no se omiten): `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec` y `verificationDigit`. La foto no se ofrece actualmente en este endpoint.

### Campos de respuesta

| Campo | Valor típico | Notas |
| ----- | ------------ | ----- |
| `address`, `department`, `province`, `district`, `homeDistrict` | Cadenas con datos | Jerarquía oficial: `department` (departamento o región, por ejemplo `ANCASH`), `province` (provincia, por ejemplo `HUAYLAS`), `district` (distrito, por ejemplo `CARAZ`). `homeDistrict` coincide con `district`. `area` no se devuelve. |
| `arrayName`, `firstName`, `lastName`, `paternalLastName`, `maternalLastName`, `fullName` | Cadenas con datos | Componentes del nombre. |
| `civilStatus`, `dateOfBirth`, `sex` | Cadenas con datos | Datos demográficos. |
| `documentType`, `documentNumber` | Cadenas con datos | Identificador DNI. |
| `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec`, `verificationDigit` | `not_available` | Presentes en la respuesta pero no poblados en el producto actual. |

## Características

- **Verificación extendida de identidad**: verificación integral de identidad para ciudadanos peruanos usando DNI
- **Información personal detallada**: nombre completo, componentes del nombre y `arrayName`
- **Datos demográficos**: estado civil, sexo, fecha de nacimiento e información de dirección (departamento, provincia y distrito)
- **Detalles del documento**: tipo y número de documento
- **Campos no disponibles**: `photo`, `expeditionDate`, `expirationDate`, `ubigeoReniec` y `verificationDigit` devuelven `not_available` en el producto actual
- **Múltiples lenguajes de programación**: soporte para JavaScript, Python, Ruby y cURL
- **Datos en tiempo real**: información de ciudadanos actual y actualizada
- **Manejo completo de errores**: respuestas de error detalladas para varios escenarios
- **Fuentes derivadas de RENIEC**: consulta fuentes oficiales derivadas de RENIEC
- **Autenticación segura**: header de Authorization requerido para acceso seguro

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/pe/cedula/extra
```

- Query params: `documentType`, `documentNumber`
