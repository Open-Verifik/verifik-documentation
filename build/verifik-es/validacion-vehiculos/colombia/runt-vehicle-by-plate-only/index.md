# RUNT - Registros de vehículos solo por placa

> Consulta un vehículo en RUNT usando solo la placa, sin tipo ni número de documento del propietario.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/runt-vehicle-by-plate-only/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/vehicle-by-plate-only`

Envía plate como parámetro de consulta. El manejador devuelve la forma completa de vehículo RUNT. Las secciones de identidad, técnicas y de estado se incluyen cuando están disponibles. Los campos de documento del propietario no son obligatorios y pueden volver como null.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa colombiana de 5 a 9 caracteres alfanuméricos. Example: `AA123BA`. |

### Example Query

```json
{
  "plate": "AA123BA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "datosTecnicos": {
      "noEjes": "2",
      "pasajerosSentados": "5",
      "pesoBrutoVehicular": "1650"
    },
    "documentNumber": null,
    "documentType": null,
    "garantiasFavorDe": [],
    "garantiasMobiliarias": [],
    "informacionBlindaje": {},
    "informacionGeneral": {
      "cilidraje": "1600",
      "claseVehiculo": "AUTOMOVIL",
      "clasificacion": "AUTOMOVIL",
      "color": "BLANCO PERLA",
      "estadoDelVehiculo": "ACTIVO",
      "fechaMatricula": "15/03/2018",
      "linea": "COROLLA",
      "marca": "TOYOTA",
      "modelo": "2020",
      "noChasis": "9FB10000001",
      "noLicenciaTransito": "110000001",
      "noMotor": "MTR0000001",
      "noPlaca": "AA123BA",
      "noVin": "9FB10000001",
      "organismoTransito": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
      "prendas": "NO",
      "puertas": "4",
      "repotenciado": "NO",
      "tarjetaRegistro": null,
      "tarjetaServicio": "NO",
      "tieneGravamenes": "NO",
      "tipoCarroceria": "SEDAN",
      "tipoCombustible": "GASOLINA",
      "tipoServicio": "Particular"
    },
    "limitacionPropiedad": [],
    "normalizacionSaneamiento": [],
    "plate": "AA123BA",
    "polizasResponsabilidadCivil": [],
    "soat": [
      {
        "entidadExpideSoat": "SEGUROS DEL ESTADO S.A.",
        "estado": "VIGENTE",
        "fechaExpedicion": "01/01/2024",
        "fechaVencimiento": "31/12/2024",
        "fechaVigencia": "02/01/2024",
        "noPoliza": "SOAT-000001",
        "tipoTarifa": "221"
      }
    ],
    "solicitudes": [
      {
        "entidad": "SECRETARIA DISTRITAL DE MOVILIDAD DE BOGOTA",
        "estado": "AUTORIZADA",
        "fechaSolicitud": "15/03/2018",
        "noSolicitud": "110000001",
        "tramitesRealizados": "Tramite matricula inicial"
      }
    ],
    "tarjetaOperacion": {},
    "tecnoMecanica": [
      {
        "vigente": "SI"
      }
    ],
    "vin": "9FB10000001"
  },
  "signature": {
    "dateTime": "September 16, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "missing plate"
}
```

#### 409 (no disponible)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Consulta información oficial de un vehículo en RUNT usando **solo** la placa. A diferencia de [Registros de vehículos por placa](/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente), este endpoint **no** requiere `documentType` ni `documentNumber` del propietario.

Úsalo cuando necesites los bloques de identidad, técnicos y de estado de una placa colombiana sin el documento del titular.

## Qué devuelve la API

- **`informacionGeneral`** — placa, marca, línea, modelo, clase, servicio, estado y campos de matrícula cuando existan
- **`datosTecnicos`** — campos técnicos cuando existan
- Bloques temporales como **`soat[]`** y **`tecnoMecanica[]`** cuando existan
- Otros bloques RUNT (`solicitudes`, `polizasResponsabilidadCivil` y similares) cuando la respuesta los incluya
- **`documentType`** y **`documentNumber`** pueden ser `null`
- Respuesta **firmada** por Verifik

## Referencia de API

### Notas

- El código AppFeature es **`colombia_api_runt_vehicle_by_plate_only`**.
- Esta ruta es la hermana solo-placa de [GET `/v2/co/runt/vehicle-by-plate`](/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente). No acepta `documentType` ni `documentNumber` del propietario.
- `documentType` y `documentNumber` en el payload pueden ser `null`.
- Los bloques de identidad, técnicos y de estado se devuelven cuando existen; arreglos u objetos vacíos significan que esa sección no tenía filas.
- En sandbox, **`AA123BA`** y **`ABC10001`–`ABC10010`** devuelven 200 estables. **`ERR40401`** devuelve **404** `NotFound`.
- **409** se usa para errores de validación y cuando el servicio no está disponible temporalmente.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehicle-by-plate-only
```

- Query params: `plate`
