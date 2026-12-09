# SIMIT - Resoluciones

> Servicio de resoluciones de violaciones de tráfico SIMIT
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/resoluciones-simit/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/resoluciones`

El Servicio de Resoluciones SIMIT proporciona acceso a información detallada sobre resoluciones de violaciones de tráfico para una persona o empresa específica en Colombia. Este servicio devuelve datos incluyendo el nombre del infractor, el estado de la resolución, la fecha de la resolución y el monto adeudado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetros válidos: CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Número de documento a consultar, sin espacios ni puntos. Example: `123456789`. |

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
    "resoluciones": [
      {
        "estadosResoluciones": "Pendiente de pago",
        "fechaComparendo": "20190503",
        "fechaResolucion": "20191001",
        "nombresInfractores": "PEPE SALGADO",
        "NúmeroComparendo": "99999999000000000936",
        "resoluciones": "S709332197",
        "secretarias": "Barrancabermeja",
        "total": "146770.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 4:09 PM"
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

- Las Resoluciones SIMIT son decisiones oficiales sobre violaciones de tráfico.
- El estado "Pendiente de pago" indica que la resolución está pendiente de pago.
- Los números de resolución se usan para rastrear decisiones administrativas específicas.
- Los montos se proporcionan en Pesos Colombianos (COP).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/resoluciones
```

- Query params: `documentType`, `documentNumber`
