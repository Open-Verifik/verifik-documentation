# 🇨🇱 Chile - Información de Vehículos

> Consulta vehículo chileno por placa: datos técnicos, multas y RUT del titular cuando el registro lo expone—flotas, seguros y activos.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/chile/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/vehicle`

Consulta por placa (plate, sin espacios ni puntos). Suele devolver marca, modelo, año, chasis/VIN, motor, color, tipo, resumen de multas y RUT del titular si el proveedor lo expone—útil para flotas, garantías y siniestros. No es el permiso de circulación oficial; una placa válida puede responder 404 si no está en la fuente comercial.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Formato actual BB-CC-12 (envíe BBCC12, cuatro letras + dos dígitos, sin espacios ni puntos). |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "chasisNumber": "ME1KG0447E2066723",
    "color": "NEGRO",
    "engineNumber": "1ES3032465",
    "fines": "NO POSEE MULTAS",
    "manufacturer": "NO DISPONIBLE",
    "mark": "YAMAHA",
    "model": "FZ 16",
    "orderTheft": "NO DISPONIBLE",
    "origin": "NO DISPONIBLE",
    "owner": "",
    "plate": "BBCC12",
    "publicTrans": "NO DISPONIBLE",
    "revision": "NO DISPONIBLE",
    "rut": "26043542-6",
    "type": "MOTO",
    "typeTransPub": "NO DISPONIBLE",
    "year": "2014"
  },
  "signature": {
    "dateTime": "April 21, 2023 8:32 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

El servicio de validación de vehículos chilenos proporciona capacidades de verificación integrales para información vehicular. Este servicio te permite recuperar información detallada sobre vehículos registrados en Chile.

Endpoints vehiculares relacionados en Chile:

- **Información vehicular (`v2/cl/vehicle`)**: consulta comercial (Reale / getapi). Un **404** significa que la placa no está en esa fuente, no una caída del servicio.
- **Revisión técnica vehicular (`v3/cl/vehicle`)**: estado e historial de inspecciones técnicas. Ver [Chile - Revisión técnica vehicular](/verifik-es/validacion-vehiculos/chile/vehicle-technical-review). Usa esta ruta para ficha técnica / revisión (`GET /v3/cl/vehicle`, no `/v2/cl/vehicle/v3`).
- **SOAP vehicular (`v2/cl/vehicle-soap`)**: certificado de seguro obligatorio de accidentes personales. Ver [Chile - SOAP vehicular](/verifik-es/validacion-vehiculos/chile/vehicle-soap).

## Consulta de Información Vehicular

## Características

### Consulta de Información Vehicular

-   **Registro Vehicular**: Verificar registro de vehículos en Chile
-   **Especificaciones Técnicas**: Obtener número de chasis, número de motor, fabricante, modelo
-   **Detalles del Vehículo**: Acceder a información de año, color y tipo
-   **Información del Propietario**: Recuperar RUT del propietario y detalles
-   **Estado de Multas**: Verificar multas pendientes asociadas al vehículo
-   **Estado de Robo**: Verificar si el vehículo tiene órdenes de robo
-   **Transporte Público**: Verificar clasificación de transporte público

### Características Generales

-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Datos en Tiempo Real**: Acceder a información actual y actualizada
-   **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
-   **Respuestas Estructuradas**: Respuestas JSON bien formateadas con verificación de firma
-   **Consulta comercial**: Devuelve datos cuando Reale / getapi tiene la placa; si no está, responde 404 y no es una caída

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/vehicle
```

- Query params: `plate`
