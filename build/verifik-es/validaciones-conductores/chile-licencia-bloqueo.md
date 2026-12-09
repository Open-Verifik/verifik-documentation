# 🇨🇱 Chile - Bloqueo de Licencia de Conducir (Registro Civil)

> Consulta el registro nacional de bloqueo de licencias de conducir del Registro Civil de Chile por RUN: verifica si existe bloqueo o suspensión, nombre del titular y detalles legales.
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-conductores/chile-licencia-bloqueo/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/driver-license/block`

Consulta el registro nacional de bloqueo de licencias de conducir del Registro Civil de Chile por RUN: verifica si existe bloqueo o suspensión, nombre del titular y detalles legales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | RUN chileno con dígito verificador (DV). Puntos y guión son opcionales (18.347.440-5 o 18347440-5). El dígito verificador debe ser válido. |
| `force` | `boolean` | No | — | Opcional booleano o 1/true para omitir la caché y consultar en tiempo real al Registro Civil. Example: `false`. |

### Example Query

```json
{
  "documentNumber": "18347440-5",
  "force": "false"
}
```

### Sample Responses

#### 200 (Sin bloqueo)

```json
{
  "data": {
    "documentNumber": "18347440-5",
    "fullName": "MACÍAS IBARRA LEONARDO ANTONIO",
    "hasBlock": false,
    "blockStatusText": "NO SE REGISTRA BLOQUEO para los datos ingresados"
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "B752U"
}
```

#### 200 (Con bloqueo)

```json
{
  "data": {
    "documentNumber": "10000001-6",
    "fullName": "GONZÁLEZ PÉREZ JUAN CARLOS",
    "licenseNumber": "10000001",
    "hasBlock": true,
    "blockStatusText": "REGISTRA BLOQUEO",
    "block": {
      "date": "15/03/2024",
      "type": "JUDICIAL",
      "reason": "ORDEN JUDICIAL JUZGADO POLICIA LOCAL",
      "status": "REGISTRA BLOQUEO",
      "code": "1"
    }
  },
  "signature": {
    "dateTime": "October 27, 2026 10:07 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "A1B2C"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Dígito verificador inválido)

```json
{
  "code": "invalid_check_digit",
  "message": "documentNumber has a check digit (DV) that does not match the RUN/RUT. Send the number with the correct check digit, or without it."
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber must be a Chilean RUN with a valid check digit, e.g. 12345678-5"
}
```

Consulta el registro nacional de bloqueo de licencias de conducir del **Servicio de Registro Civil e Identificación** de Chile mediante el RUN del conductor.

A diferencia de las consultas municipales que solo abarcan una comuna específica, este servicio ofrece **cobertura nacional** sobre suspensiones o bloqueos de licencias ordenados por juzgados de policía local o autoridades judiciales en todo Chile.

## Características

- **Registro Nacional Oficial**: Fuente directa del Registro Civil e Identificación de Chile.
- **Detección Inmediata de Bloqueos**: Indica de forma binaria (`hasBlock: true/false`) el estado de la licencia.
- **Identificación del Titular**: Devuelve el nombre legal asociado a la credencial de conductor.
- **Metadatos de la Medida**: Detalla fecha de la orden, tipo y motivo judicial cuando existe restricción.
- **Validación Automática de Módulo 11**: Evita llamadas innecesarias y consumo de créditos si el dígito verificador es incorrecto.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/driver-license/block
```

- Query params: `documentNumber`, `force`
