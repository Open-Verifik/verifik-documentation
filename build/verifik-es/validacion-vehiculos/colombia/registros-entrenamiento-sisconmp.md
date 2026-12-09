# Registros de Entrenamiento SISCONMP

> Servicio de registros de entrenamiento SISCONMP
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/registros-entrenamiento-sisconmp/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sisconmp/trainings`

Verifica la capacitación y el registro de operadores de transporte y carga ante el SISCONMP (Sistema de Control y Monitoreo de Personal) en Colombia. Recupera los registros de formación del participante enviando documentType y documentNumber en la consulta (institución, nombre del curso, fechas de expedición y vencimiento, estado de la…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos: CC, CE, PA. Values: `CC`, `CE`, `PA`. |
| `documentNumber` | `string` | Yes | — | Número de documento del participante, sin espacios ni puntos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "DIVcodigHeadquarters": "11001000",
    "DIVnameHeadquarters": "BOGOTA",
    "NIDHeadquarters": "9131",
    "NIT_educationalInstitution": "901139908",
    "class": "",
    "dateExpedition": "2021/09/11",
    "dateExpeditionLicense": "2016/12/10",
    "descriptionClass": "",
    "documentNumber": "1030644022",
    "documentType": "CC",
    "expirationDate": "2023/09/11",
    "expirationDateLicense": "2026/12/10",
    "inactive": "No",
    "lastName": "URIBE SANCHEZ",
    "licenseNumber": "1030644022",
    "nameFile": "ejemplo",
    "nameHeadquarters": "INSTITUCION DE EDUCACION PARA EL TRABAJO Y EL DESARROLLO HUMANO CORPOIBEROAMERICANA S.A.S",
    "nameTraining": "CURSO BASICO",
    "names": "CHRISTIAN XAVIER",
    "numericalValueClass": "0",
    "typeTraining": "CURSO BASICO",
    "typeVehicle": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 13, 2023 4:05 PM"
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType. missing documentNumber"
}
```

### Notas

- SISCONMP es el Sistema de Control y Monitoreo de Personal que transporta mercancías peligrosas de Colombia.
- "CURSO BASICO" se refiere a cursos de entrenamiento básico requeridos para el transporte de mercancías peligrosas.
- Los certificados de entrenamiento tienen fechas de vencimiento específicas que deben renovarse.
- Los números de licencia típicamente son iguales al número de documento.
- "inactive: No" indica que el registro de entrenamiento está actualmente activo.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/sisconmp/trainings
```

- Query params: `documentType`, `documentNumber`
