# SIBGA - Avalúo comercial de vehículo

> Avalúo comercial oficial del Ministerio de Transporte (SIBGA) para una placa colombiana, homologado automáticamente desde el RUNT.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/sibga-vehicle-valuation/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sibga/valuation`

Envíe plate como parámetro de consulta. documentType y documentNumber son opcionales y deben enviarse juntos. period es el año gravable, desde 2016 hasta el año en curso, y si se omite se usa el año actual. La respuesta incluye el avalúo, la tabla por año modelo, el registro SIBGA homologado y una marca de revisión cuando una persona d…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa colombiana, 5–9 caracteres alfanuméricos. Example: `CUT984`. |
| `documentType` | `string` | No | — | Tipo de documento del propietario. Uno de CC, CE, PA, NIT. Obligatorio junto con documentNumber. |
| `documentNumber` | `string` | No | — | Número de documento del propietario, sin espacios ni puntuación. Obligatorio junto con documentType. Example: `63535790`. |
| `period` | `number` | No | — | Año gravable, desde 2016 hasta el año en curso. Si se omite, se usa el año actual. Example: `2026`. |

### Example Query

```json
{
  "plate": "CUT984",
  "documentType": "CC",
  "documentNumber": "63535790",
  "period": "2026"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CUT984",
    "period": 2026,
    "model": 2012,
    "valuation": {
      "commercialValue": 12180000,
      "currency": "COP",
      "period": 2026,
      "model": 2012
    },
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 45200000
      },
      {
        "model": 2012,
        "commercialValue": 12180000
      },
      {
        "model": 2001,
        "commercialValue": 6100000
      }
    ],
    "matched": {
      "avalId": "63441603",
      "vehicleType": {
        "id": "1",
        "name": "AUTOMOVILES"
      },
      "vehicleClass": {
        "id": "1",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "128",
        "name": "KIA"
      },
      "line": {
        "id": "26457",
        "name": "RIO UB EX"
      },
      "cylinderCapacity": "1400",
      "score": 1
    },
    "confidence": {
      "overall": "exact",
      "line": {
        "score": 1,
        "tier": "exact"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 1,
        "tier": "exact"
      }
    },
    "needsReview": false,
    "reviewReason": null,
    "alternatives": [],
    "certificateUrl": "https://web.mintransporte.gov.co/Sibga/Home/GenerarCertificado?id=63441603&modelo=2012&periodo=2026",
    "runtSource": {
      "plate": "CUT984",
      "marca": "KIA",
      "linea": "RIO UB EX",
      "modelo": "2012",
      "cilindraje": "1396",
      "claseVehiculo": "AUTOMOVIL",
      "tipoServicio": "Particular"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 200 (sin avalúo)

```json
{
  "data": {
    "plate": "QTO942",
    "period": 2026,
    "model": 2026,
    "valuation": null,
    "valuesByModel": [
      {
        "model": 2025,
        "commercialValue": 180000000
      }
    ],
    "matched": {
      "avalId": "94222603",
      "vehicleType": {
        "id": "5",
        "name": "ELECTRICOS"
      },
      "vehicleClass": {
        "id": "726",
        "name": "AUTOMOVIL"
      },
      "brand": {
        "id": "223",
        "name": "TESLA"
      },
      "line": {
        "id": "47175",
        "name": "MODEL Y"
      },
      "cylinderCapacity": null,
      "score": 0.925
    },
    "confidence": {
      "overall": "high",
      "line": {
        "score": 0.95,
        "tier": "high"
      },
      "brand": {
        "score": 1,
        "tier": "exact"
      },
      "vehicleClass": {
        "score": 0.8,
        "tier": "high"
      }
    },
    "needsReview": true,
    "reviewReason": "model_not_valued_in_period",
    "alternatives": [],
    "certificateUrl": null,
    "runtSource": {
      "plate": "QTO942",
      "marca": "TESLA",
      "linea": "MODELO Y",
      "modelo": "2026",
      "claseVehiculo": "CAMIONETA"
    },
    "source": "SIBGA"
  },
  "signature": {
    "dateTime": "October 9, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

Devuelve el avalúo comercial oficial del **Ministerio de Transporte (SIBGA)** para un vehículo colombiano. Verifik consulta la placa en el **RUNT** y homologa marca, línea, clase, combustible y cilindraje con el catálogo SIBGA. No hace falta mantener una tabla de equivalencias.

Envíe solo la placa, o la placa junto con el documento del propietario. Con documento, el RUNT se consulta por placa y propietario, igual que [Registros de vehículo por placa](/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente). Sin documento, la consulta sigue [Vehículo solo por placa](/verifik-es/validacion-vehiculos/colombia/runt-vehicle-by-plate-only).

Úselo para suscripción de seguros, crédito y avalúo de flotas cuando la base gravable debe salir de SIBGA.

## Qué devuelve esta API

- **`valuation`** — valor comercial en **COP** para el año modelo. `null` cuando SIBGA no avalúa ese año (los vehículos más nuevos que el periodo se avalúan con la factura)
- **`valuesByModel`** — avalúo de unos **25** años modelo, hasta el año anterior al periodo
- **`matched`** — tipo, clase, marca, línea, cilindraje SIBGA y el **`avalId`** del certificado
- **`confidence`** — fuerza de la homologación de línea, marca y clase (`exact`, `high`, `medium`, `low` o `none`)
- **`needsReview`** / **`reviewReason`** — cuando la homologación es débil, SIBGA rechazó la búsqueda, no hubo línea o el modelo no está avaluado
- **`alternatives`** — otras líneas del catálogo consideradas, con puntaje
- **`certificateUrl`** — PDF oficial de SIBGA cuando hay avalúo
- **`runtSource`** — marca, línea, modelo, clase y cilindraje del RUNT usados en la homologación
- Respuesta **firmada** por Verifik

## Referencia de la API

### Notes

- El código de AppFeature es **`colombia_api_vehicle_valuation_sibga`**.
- Un cuerpo con **`valuation: null`** sigue siendo **HTTP 200**. Lea **`reviewReason`**: `model_not_valued_in_period`, `low_confidence_match`, `no_matching_line` o `sibga_search_rejected`.
- **`documentType`** y **`documentNumber`** deben enviarse juntos, u omitirse ambos.
- Las clases no soportadas, como un semirremolque, devuelven **404**.
- En sandbox, las placas **`AA123BA`–`AA123BF`**, **`AA123BH`** y **`AA123BI`** devuelven vehículos distintos con avalúo. **`AA123BG`** devuelve **200** con `reviewReason: model_not_valued_in_period`. **`AA123BJ`** y **`ERR40401`** devuelven **404**. El documento **`90040401`** devuelve **404** y **`90050001`** devuelve **500**.
- Consultas RUNT relacionadas: [vehículo por placa](/verifik-es/validacion-de-vehiculo/colombia/vehiculo-por-placa-y-cedula-unicamente) y [vehículo solo por placa](/verifik-es/validacion-vehiculos/colombia/runt-vehicle-by-plate-only).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/sibga/valuation
```

- Query params: `plate`, `documentType`, `documentNumber`, `period`
