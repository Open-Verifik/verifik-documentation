# 🇻🇪 Venezuela - Cédula de extranjero (CEVE)

> Verificación de cédula de extranjero (CEVE) en Venezuela por número de documento mediante GET /v2/ve/foreigner-id para KYC y cumplimiento.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/venezuela-foreigner-id/

### Endpoint

**GET** `https://api.verifik.co/v2/ve/foreigner-id`

Usa este endpoint para extranjeros con cédula CEVE. Pasa el número como documentNumber; el servicio aplica CEVE y devuelve campos de identidad estructurados. Para ciudadanos venezolanos (cédula nacional CCVE), usa GET /v2/ve/cedula.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de cédula CEVE. Se eliminan puntos y espacios. No envíes documentType: esta ruta siempre usa CEVE. Example: `10000001`. |

### Example Query

```json
{
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CEVE",
    "documentNumber": "10000001",
    "fullName": "MATEO VENEZUELA VERIFIK",
    "lastName": "MATEO",
    "firstName": "VENEZUELA VERIFIK",
    "arrayName": [
      "MATEO",
      "VENEZUELA",
      "VERIFIK"
    ]
  },
  "signature": {
    "dateTime": "March 13, 2024 2:01 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "7VWXP"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "missing documentNumber"
}
```

La API de Verificación de Identidad de Verifik te permite autenticar a personas extranjeras en Venezuela usando datos oficiales. Está pensada para agilizar el **KYC**, reducir fraude y apoyar el cumplimiento normativo.

## ¿Qué valida esta API?

Nuestra API se conecta con registros oficiales para validar:

-   **Nombre completo y número de documento**: identificación de extranjeros (**CEVE**—*Cédula de Identidad de Extranjero*).
-   **Coincidencia de identidad**: los nombres devueltos coinciden con el documento en archivo.
-   **Tipo de documento**: la respuesta incluye `documentType: "CEVE"` en esta ruta.

## Referencia de API

### Notas

- `documentNumber` es obligatorio. Se eliminan puntos y espacios. No envíes `documentType`.
- Esta ruta es solo para documentos **CEVE**; la nacional **CCVE** usa `/v2/ve/cedula`.
- La respuesta incluye campos de nombre (`arrayName`, `firstName`, `lastName`, `fullName`).
- Sandbox: `10000001`–`10000010` son fijos. `90040401` responde 404. `90050001` responde 500.
- Si el servicio no está disponible temporalmente, la API responde `409` con `code: "Endpoint_out_of_service"`.

---

## Casos de uso comunes

-   **Verificación de residentes extranjeros**: validar identidad para empleo o servicios.
-   **Servicios financieros**: onboarding con cédula de extranjero.
-   **Cumplimiento**: procesos que requieren verificar CEVE.

## Confiabilidad

Cada consulta se maneja con estricto cumplimiento de estándares de seguridad y regulatorios.

## Beneficios clave

-   **KYC más rápido**: respuestas estructuradas listas para integrar.
-   **Datos confiables**: coherencia con registros oficiales cuando el documento existe.

## Cumplimiento y seguridad

Verifik utiliza HTTPS (TLS) y buenas prácticas de privacidad para proteger las consultas.

## Sobre Verifik

Verifik conecta empresas con fuentes oficiales de datos en Latinoamérica para automatizar KYC, KYB y validaciones asociadas.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ve/foreigner-id
```

- Query params: `documentNumber`
