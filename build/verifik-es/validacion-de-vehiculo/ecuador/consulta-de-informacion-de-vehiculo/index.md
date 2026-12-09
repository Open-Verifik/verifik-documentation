# 🇪🇨 Ecuador - Multas de Vehículos

> Servicio de validación de vehículos ecuatorianos para recuperar información de multas y registro vehicular por placa de matrícula
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-de-vehiculo/ecuador/consulta-de-informacion-de-vehiculo/

### Endpoint

**GET** `https://api.verifik.co/v2/ec/vehiculo/placa/multas`

Consulta un vehículo ecuatoriano por plate (placa). Devuelve datos de registro y multas pendientes para cumplimiento, flotas y riesgo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Número de placa a consultar, sin espacios ni puntos. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "camvCpn": "T00950479",
    "class": "AUTOMOVIL",
    "cylinderCapacity": "1600",
    "information": null,
    "lastCheckUpDate": "2023/08/31",
    "lastPaymentYear": "2023",
    "lastRegistrationDate": "2019/03/21",
    "manufactureCountry": "MEXICO",
    "model": "SENTRA 1.6 M/T",
    "plate": "ABC1234",
    "purchaseDate": "2010/06/09",
    "reasonMessage": null,
    "registrationCanton": "IBARRA",
    "registrationExpirationDate": "2024/03/19",
    "remission": null,
    "service": "PARTICULAR",
    "status": "ASIGNADO",
    "total": "76.72",
    "usageType": "NO APLICA",
    "year": "2010",
    "multas": [
      {
        "id": "1",
        "infraccion": "92507343",
        "entidad": "MNO-MANCOMUNIDAD DEL NORTE",
        "citacion": "N-ACT0349-00184",
        "placa": "ABC1234",
        "documento": "VEH - 1801442417",
        "fechaDeEmision": "2024-03-11 09:43:26.0",
        "fechaNotificacion": "2024-03-11 09:43:26.0",
        "fechaLimiteDePago": "21-03-2024 09:43:26",
        "puntos": "0",
        "pag": "N",
        "anu": "N",
        "imp": "N",
        "sancion": "46",
        "multa": "0",
        "remision": "0",
        "totalAPagar": "23",
        "articuloliteral": "Art. 391 - Lit. 05.  COND. ESTACIONE EN SITIOS PROHIBIDOS POR LA LEY Y REGLAM",
        "tamanoImagen": "0",
        "bloqueo": "N"
      }
    ]
  },
  "signature": {
    "dateTime": "March 12, 2024 7:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "OB2YV"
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

El servicio de Multas de Placa de Vehículos de Ecuador te permite recuperar información sobre multas asociadas con la placa de matrícula de un vehículo en Ecuador. Puedes acceder a detalles como la información de registro del vehículo, incluyendo el número de placa, clase y modelo. El servicio también proporciona el estado actual, tipo de servicio y fecha de vencimiento del registro, junto con cualquier multa pendiente vinculada a la placa de matrícula.

Este servicio es útil para individuos y empresas que buscan mantenerse informados sobre las multas asociadas con sus vehículos y asegurar el cumplimiento de las leyes de tránsito ecuatorianas.

## Características

- **Información de Multas de Vehículos**: Recuperar información integral sobre multas asociadas con placas de matrícula de vehículos ecuatorianos
- **Detalles de Registro Vehicular**: Acceder a información de registro vehicular incluyendo número de placa, clase y modelo
- **Información de Estado del Vehículo**: Obtener estado actual del vehículo, tipo de servicio y fecha de vencimiento del registro
- **Multas Pendientes**: Ver todas las multas pendientes vinculadas a la placa de matrícula
- **Detalles de Multas**: Acceder a información detallada de multas incluyendo:
  - Números de infracción e información de entidad
  - Números de citación y documentación
  - Fechas de emisión, notificación y límites de pago
  - Puntos de penalización y estado de pago
  - Montos de sanción, multas y totales a pagar
  - Referencias de artículos legales y descripciones de violaciones
- **Especificaciones del Vehículo**: Obtener capacidad del cilindro, país de fabricación, modelo y año
- **Información de Registro**: Acceder a cantón de registro, última fecha de registro y fechas de vencimiento
- **Historial de Pagos**: Ver último año de pago y fechas de revisión
- **Monitoreo de Cumplimiento**: Mantenerse informado sobre multas y asegurar cumplimiento de leyes de tránsito ecuatorianas
- **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
- **Datos en Tiempo Real**: Acceder a información de multas actual y actualizada
- **Manejo Completo de Errores**: Respuestas de error detalladas para varios escenarios
- **Integración con Registro Ecuatoriano**: Acceso directo a base de datos oficial de multas vehiculares de Ecuador

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ec/vehiculo/placa/multas
```

- Query params: `plate`
