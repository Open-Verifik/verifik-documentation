# España — Validación de Identificación Fiscal (NIF, NIE, CIF)

> Valida de manera algorítmica y mediante la autoridad tributaria oficial números de identificación fiscal españoles (DNI/NIF, NIE y CIF), comprobando dígito de control, tipo de entidad, provincia y registro VIES.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

Valida de manera algorítmica y mediante la autoridad tributaria oficial números de identificación fiscal españoles (DNI/NIF, NIE y CIF), comprobando dígito de control, tipo de entidad, provincia y registro VIES.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de identificación fiscal español a validar (ej. A28015865, 12345678Z, X1234567L). |
| `documentType` | `string` | No | — | Tipo de documento opcional (NIF, NIE, CIF). Si se omite, el sistema infiere automáticamente la categoría. |

### Example Query

```json
{
  "documentNumber": "A28015865"
}
```

### Sample Responses

#### 200 (CIF Válido - Sociedad Anónima)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Identificador Inválido)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "error": "Checksum inválido para CIF español"
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

La API de **Validación de Identificación Fiscal de España** de Verifik ejecuta una verificación integral de números de identificación tributaria españoles, cubriendo:

- **DNI / NIF de Personas Físicas:** 8 dígitos numéricos más letra de control calculada mediante algoritmo Módulo 23 (`TRWAGMYFPDXBNJZSQVHLCKE`).
- **NIE de Residentes Extranjeros:** Prefijo de letra (`X`, `Y`, `Z`), 7 dígitos numéricos y letra de control Módulo 23.
- **CIF de Personas Jurídicas:** Letra de tipo de entidad (`A`–`W`), código provincial de 2 dígitos, 5 dígitos correlativos y dígito o letra de control algorítmico.

Adicionalmente, para personas jurídicas con CIF válido, el servicio realiza una comprobación enriquecida no bloqueante contra la autoridad tributaria oficial y el censo europeo VIES para corroborar el alta fiscal y razón social oficial.

---

## Casos de Uso

- **Prevención de Errores de Facturación:** Validación sintáctica y algorítmica inmediata en formularios de registro antes de enviar facturas con NIF/CIF erróneo.
- **Clasificación Automática de Entidades:** Identificación del tipo societario (Sociedad Anónima, Sociedad Limitada, Cooperativa, etc.) y provincia de origen a partir del CIF.
- **Onboarding Digital en España:** Verificación de autenticidad en tiempo real sin fricción para autónomos y empresas españolas.

---

## Perfiles de Prueba Sandbox

| Número de Documento | Tipo Inferido | Descripción de Entidad | Estatus |
| :--- | :--- | :--- | :--- |
| `A28015865` | CIF | Sociedad Anónima (Madrid) — TELEFONICA SA | `valid: true` |
| `B60123456` | CIF | Sociedad de Responsabilidad Limitada (Barcelona) | `valid: true` |
| `A28015869` | CIF | Dígito de control incorrecto | `valid: false` |

---

## Datos de Prueba (Sandbox Probes)

Utilice los siguientes parámetros de prueba en modo Sandbox para simular cada escenario de respuesta sin consumir créditos de producción:

| Escenario | Parámetros a Enviar | Estado HTTP y Resultado Esperado |
| :--- | :--- | :--- |
| **CIF Corporativo Válido (Sociedad Anónima)** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **DNI / NIF Individual Válido** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **Dígito de Control Inválido** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **No Encontrado** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **Parámetros Faltantes** | Omitir `documentNumber` | `409 Conflict` — `code: "MissingParameter"` |

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- Query params: `documentNumber`, `documentType`
