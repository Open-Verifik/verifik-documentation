# Ciudadano Colombiano con Datos Extendidos

> Accede a información detallada sobre ciudadanos colombianos usando su identificación gubernamental con datos privados extendidos
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-identidad/colombia/ciudadano-colombiano-con-datos-extra/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/extra`

Accede a información detallada sobre un ciudadano colombiano usando su identificación gubernamental (Cédula de Ciudadanía). Este endpoint de API proporciona detalles principales—nombre completo, primer nombre, apellido y número de identificación—junto con datos privados extendidos, incluyendo fecha de nacimiento, género y estado de vid…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Tipo de documento. Parámetro válido: CC. |
| `documentNumber` | `String` | Yes | — | Número de documento de la persona a consultar, sin espacios o puntos. Example: `123456789`. |
| `date` | `String` | Yes | — | Fecha de emisión del documento. Formato válido: DD/MM/YYYY. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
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
    "expeditionDate": "2022-05-10T00:00:00.000Z",
    "expeditionPlace": {
      "municipio": "BOGOTA D.C.",
      "departamento": "BOGOTA"
    },
    "dateOfBirth": "1999-05-07T00:00:00.000Z",
    "gender": "HOMBRE",
    "isAlive": true
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - Parámetros Faltantes

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 - Tipo de Documento Inválido

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC]"
}
```

#### 409 - Formato de Fecha Inválido

```json
{
  "code": "MissingParameter",
  "message": "date format required: DD/MM/YYYY\n"
}
```

#### Caso de Uso Clave

Diseñado para empresas que requieren verificaciones de identidad profundas para procesos KYC avanzados, detección de fraude o cumplimiento en Colombia. Usar responsablemente debido a la naturaleza sensible de los datos devueltos.

**Nota:** Este endpoint es exclusivo para documentos de identificación colombianos (Cédula de Ciudadanía). Para otros países o tipos de documentos, por favor consulta nuestros servicios de validación alternativos.

### Notas

- Este endpoint requiere la fecha de emisión del documento (parámetro `date`) en formato DD/MM/YYYY
- Solo se soporta el tipo de documento `CC` (Cédula de Ciudadanía)
- Devuelve información personal sensible incluyendo fecha de nacimiento, género y estado de vida
- Usar responsablemente y asegurar cumplimiento con regulaciones de protección de datos

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/extra
```

- Query params: `documentType`, `documentNumber`, `date`
