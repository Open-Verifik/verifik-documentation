# Chile — Validación de documento de identidad

> Valida RUN o RUT chileno junto al número de serie del documento físico; devuelve un estado de vigencia para controles de alta confianza.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/chile-validate-documents/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/validate/documents`

Envía RUN o RUT, número de documento y serie impresa para obtener un estado de vigencia desde fuentes de validación civil o tributaria—úsalo cuando deba confirmarse el documento físico, no solo el número.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | RUN (flujo cédula/registro civil) o RUT (flujo tributario). |
| `documentNumber` | `string` | Yes | — | Identificador sin espacios, según guías de integración. Example: `18562530-3`. |
| `serialNumber` | `string` | Yes | — | Serie impresa en el documento; requerida por las fuentes de validación. Example: `A123456789`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "18562530-3",
  "serialNumber": "A123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "18.562.530-3",
    "serialNumber": "A123456789",
    "status": "Vigente"
  },
  "signature": {
    "dateTime": "April 9, 2026 4:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CLVAL1"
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
  "message": "documentType must be one of: [RUT, RUN]"
}
```

Este endpoint comprueba la **vigencia** del documento para **RUN** o **RUT** chileno usando el **número de serie** impreso en la cédula o tarjeta, además del identificador. Úsalo cuando debas confirmar que el **documento físico** es **válido**, no solo que el número existe—por ejemplo en **KYC de alta garantía** o pasos de **cumplimiento** que van más allá de una consulta simple a cédula.

Para verificación nominal contra registro civil **sin** serie, usa **[Verificación de identidad en Chile](/verifik-es/identidad/chile)** (`v2/cl/cedula`).

## Referencia de API

### Notas

- El texto exacto de `status` depende del registro origen; trátalo como **indicador de vigencia**, no como asesoría legal.
- Solicita **`serialNumber`** del documento físico; sin él, la validación contra **Registro Civil** no puede completarse.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/validate/documents
```

- Query params: `documentType`, `documentNumber`, `serialNumber`
