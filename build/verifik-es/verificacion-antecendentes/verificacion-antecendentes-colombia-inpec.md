# Colombia - Consulta INPEC Población Privada de la Libertad

> Consulte la población privada de la libertad a cargo del INPEC (Instituto Nacional Penitenciario y Carcelario de Colombia)
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-inpec/

### Endpoint

**GET** `https://api.verifik.co/v2/co/inpec`

El servicio de Consulta de la Población Privada de la Libertad INPEC permite verificar el estado actual de privación de libertad de personas en establecimientos administrados por el Instituto Nacional Penitenciario y Carcelario (INPEC) de Colombia. Este endpoint de API valida si una persona se encuentra actualmente privada de la libert…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetros válidos: CC, CE. |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar, sin espacios ni puntos. Example: `80086615`. |
| `firstSurname` | `string` | Yes | — | Primer apellido de la persona a consultar. Example: `MURCIA`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80086615",
  "firstSurname": "MURCIA"
}
```

### Sample Responses

#### 200 - Registro Encontrado

```json
{
  "data": {
    "documentNumber": "80086615",
    "documentType": "CC",
    "firstSurname": "MURCIA",
    "legend": "Se encontró un registro de Persona privada de la libertad con los siguientes datos",
    "records": [
      {
        "admissionStatus": "INTRAMURAL",
        "gender": "MASCULINO",
        "identification": "80086615",
        "legalStatus": "CONDENADO",
        "name": "DAVID EDUARDO HELMUT MURCIA GUZMAN",
        "prison": "COMPLEJO CARCELARIO Y PENITENCIARIO BOGOTA",
        "uniqueNumber": "277351"
      }
    ]
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "YKOR5"
}
```

#### 200 - Sin Registros

```json
{
  "data": {
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstSurname": "EJEMPLO",
    "legend": "No se encontraron registros de Persona privada de la libertad",
    "records": []
  },
  "signature": {
    "dateTime": "October 27, 2025 12:53 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Parámetros Faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n. missing firstSurname\n"
}
```

#### 409 (Tipo de Documento Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
Para consultar la lista completa de **Tipos de Documento** soportados y sus parámetros obligatorios específicos, visita la guía de [Tipos de Documento](/verifik-es/verificacion-antecendentes/tipos-documento).

## Referencia de API

### Campos de Respuesta

#### Objeto Data

| Campo            | Tipo   | Descripción                                           |
| ---------------- | ------ | ----------------------------------------------------- |
| `documentNumber` | string | Número de documento de la persona consultada          |
| `documentType`   | string | Tipo de documento (CC o CE)                           |
| `firstSurname`   | string | Primer apellido de la persona consultada              |
| `legend`         | string | Mensaje indicando si se encontraron registros         |
| `records`        | array  | Array de registros carcelarios (vacío si no hay)      |

#### Objeto Records (cuando se encuentra)

| Campo             | Tipo   | Descripción                                                                                  |
| ----------------- | ------ | -------------------------------------------------------------------------------------------- |
| `admissionStatus` | string | Estado de admisión (ej: "INTRAMURAL" para internos dentro del establecimiento)               |
| `gender`          | string | Género del interno (MASCULINO/FEMENINO)                                                      |
| `identification`  | string | Número de identificación                                                                     |
| `legalStatus`     | string | Estado legal (ej: "CONDENADO" para condenado, "SINDICADO" para sindicado)                    |
| `name`            | string | Nombre completo del interno                                                                  |
| `prison`          | string | Nombre de la cárcel o complejo penitenciario donde se encuentra detenida la persona          |
| `uniqueNumber`    | string | Número único de identificación dentro del sistema INPEC                                      |

### Características

- **Estado Carcelario en Tiempo Real**: Consulte el estado actual de privación de la libertad en establecimientos INPEC
- **Información Completa**: Retorna estado legal, tipo de admisión, género y ubicación penitenciaria
- **Cumplimiento Legal**: Datos oficiales del INPEC para fines judiciales y de seguridad
- **Respuesta Estructurada**: Formato de datos organizado para fácil integración
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Manejo de Errores**: Respuestas de error completas para varios escenarios

### Casos de Uso

- **Verificación de Antecedentes**: Verificar si un individuo tiene registros de privación de la libertad actuales
- **Debida Diligencia Legal**: Confirmar estado legal para procedimientos judiciales
- **Filtrado de Seguridad**: Validar información para contratación o autorizaciones de seguridad
- **Verificación Familiar**: Permitir a familiares confirmar el estado de detención
- **Verificación de Cumplimiento**: Asegurar cumplimiento regulatorio para posiciones sensibles

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/inpec
```

- Query params: `documentType`, `documentNumber`, `firstSurname`
