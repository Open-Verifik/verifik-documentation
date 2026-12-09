# SIMIT - Acuerdos

> Servicio de acuerdos de pago SIMIT para violaciones de tráfico
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/acuerdos-simit/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/acuerdos`

El Servicio de Acuerdos SIMIT proporciona un método eficiente para recuperar acuerdos de pago relacionados con violaciones de tráfico en el sistema SIMIT de Colombia. Al consultar el servicio con detalles relevantes, los usuarios pueden obtener información completa sobre acuerdos de pago incluyendo detalles del infractor, números de re…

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
    "acuerdosPagos": [
      {
        "estadosResoluciones": "Acuerdo de pago",
        "fechaComparendo": "1900/01/01",
        "fechaResolucion": "2018/07/05",
        "noComparendo": "NO REPORTADO",
        "nombresInfractores": "PEPE SALGADO",
        "permitePago": "N",
        "resoluciones": "0003030",
        "secretarias": "Barrancabermeja",
        "total": "558864.0"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 12:11 PM"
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

- Los Acuerdos SIMIT permiten a los infractores pagar multas de tráfico en cuotas.
- El estado "Acuerdo de pago" indica un acuerdo de pago activo.
- `permitePago: "N"` significa que el pago no está actualmente permitido.
- Los montos se proporcionan en Pesos Colombianos (COP).
- Los números de resolución se usan para rastrear acuerdos específicos.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/acuerdos
```

- Query params: `documentType`, `documentNumber`
