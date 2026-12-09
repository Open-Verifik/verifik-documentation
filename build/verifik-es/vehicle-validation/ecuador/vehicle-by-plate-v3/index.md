# Ecuador — Vehículo por placa (v3)

> Lee un vehículo ecuatoriano por placa en GET /v3/ec/vehiculo/placa, con identificación, revision y technicalSheet.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/ecuador/vehicle-by-plate-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

Espere plate, campos de identificación, revision y technicalSheet. Una placa desconocida es 404 NotFound.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa ecuatoriana. Obligatoria. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consulta de **vehículo v3 de Ecuador** es `GET /v3/ec/vehiculo/placa`. `plate` es obligatoria. El cuerpo incluye campos de identificación (`vin`, `brand`, `model`, `year`, `color` y datos de placa), un objeto `revision` con fechas de inspección y un `technicalSheet` con motor, desempeño y dimensiones.

## Qué devuelve la llamada

- Identificación: `vin`, `brand`, `model`, `year`, `color`
- `revision` con inspecciones
- `technicalSheet.engine`, `performance` y `dimensions`

## Casos de uso

- Confirme un vehículo antes del seguro.
- Lea el último año de inspección.
- Guarde el VIN con la placa.

---

## Referencia de la API

### Notas

- La ruta es versión 3: `/v3/ec/vehiculo/placa`.
- `plate` es el único parámetro obligatorio.
- Una placa desconocida es 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `plate: "ABC1234"` | 200 con identificación, revision y technicalSheet. |
| Falta un valor obligatorio | Omit `plate` | 409 MissingParameter. |
| Valor desconocido | `plate: "ZZZ0000"` | 404 NotFound si la placa es desconocida. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
