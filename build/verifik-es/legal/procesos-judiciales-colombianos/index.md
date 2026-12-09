# Colombia — Procesos judiciales

> Lista procesos judiciales en Colombia por CC o NIT (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-es/legal/procesos-judiciales-colombianos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Envía documentType y documentNumber en la query.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC o NIT. |
| `documentNumber` | `string` | Yes | — | Número de documento o NIT. Example: `123456789`. |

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
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [
      {
        "idProceso": "123456789",
        "idConexion": "262",
        "llaveProceso": "110014003XXXXXXXXX",
        "fechaProceso": "2007-09-21T00:00:00",
        "fechaUltimaActuacion": "2010-11-27T00:00:00",
        "despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
        "departamento": "BOGOTÁ",
        "sujetosProcesales": [
          "Demandante: XXXXXX  XXXXX XXXX ",
          "Demandado: XXXX XXXX XXXX XXXX "
        ],
        "esPrivado": false
      }
    ],
    "pagination": {
      "records": "21",
      "recordsPerPage": "20",
      "pages": "2",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "March 3, 2022 3:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABC12"
}
```

#### 200 (lista vacía)

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [],
    "pagination": {
      "records": "0",
      "recordsPerPage": "20",
      "pages": "0",
      "page": "1"
    }
  },
  "signature": {
    "dateTime": "August 31, 2022 3:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XYZ99"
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
  "message": "Error de validación (parámetro faltante o documentType distinto de CC o NIT)."
}
```

Este endpoint devuelve un **listado de procesos judiciales** asociados a una persona (**CC**) o empresa (**NIT**). Incluye fechas, despacho, departamento, sujetos procesales y **paginación** cuando aplica.

## Características

- Listado de procesos con despacho, fechas y partes
- Metadatos de paginación
- Soporte **CC** y **NIT**

## Casos de uso

- Investigación legal y antecedentes judiciales
- Debida diligencia en Colombia

### Notas

- Solo **`CC`** y **`NIT`** son válidos como **`documentType`**.
- La fuente puede devolver **lista vacía** o no coincidencias pese a datos válidos.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Query params: `documentType`, `documentNumber`
