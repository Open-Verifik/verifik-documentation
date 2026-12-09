# Perú - Permiso de Taxi SETARE Arequipa

> Valida si un vehículo cuenta con permiso de operación SETARE vigente para servicio de taxi en Arequipa, Perú mediante GET /v2/pe/vehiculo/setare-arequipa.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/setare-arequipa/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/setare-arequipa`

Valida si un vehículo cuenta con permiso de operación SETARE para servicio de taxi en Arequipa, Perú a partir de su número de placa (plate). Retorna el indicador booleano de vigencia (hasActivePermit), el permiso más reciente (latestPermit) y el listado completo de autorizaciones registradas (permits) en registros municipales oficiales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número de placa a consultar (6 caracteres alfanuméricos, ej. V3D236). |

### Example Query

```json
{
  "plate": "V3D236"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Notas

- Envía `plate` sin espacios ni guiones (6 caracteres alfanuméricos).
- `hasActivePermit` es `true` cuando al menos un permiso registrado tiene estado activo (`Vigente`, `Activo` o `Habilitado`).
- En **modo sandbox**, `ABC10001` devuelve un permiso `Definitivo` activo (`Vigente`) y `ABC10002` devuelve un permiso `Transitorio` vencido (`Vencido`).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

- Query params: `plate`
