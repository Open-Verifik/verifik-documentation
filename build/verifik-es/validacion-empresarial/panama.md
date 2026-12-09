# Verificación empresarial en Panamá

> Consulta empresas por RUC en Panamá—razón social, estado, representantes y datos registrales desde fuentes oficiales para KYB y debida diligencia.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/panama/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/company`

Consulta de empresa en Panamá por RUC. Envías documentType (RUC), el documentNumber del contribuyente y el dv (dígito verificador). Sirve para KYB, alta de proveedores y revisiones de cumplimiento cuando necesitas razón social, estado y representación en una sola respuesta HTTPS.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: RUC. |
| `documentNumber` | `string` | Yes | — | Número de registro del contribuyente (incluye el formato con guiones del RUC). Example: `155703400-2-2021`. |
| `dv` | `string` | Yes | — | Dígito verificador asociado al RUC. Example: `39`. |

### Example Query

```json
{
  "documentType": "RUC",
  "documentNumber": "155703400-2-2021",
  "dv": "39"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "PROVINCIA PANAMÁ",
    "businessName": "MATA ENTERPRISES, S.A.",
    "capital": "1,000.00",
    "currencyType": "Dólares americanos",
    "currentStatus": "DISUELTO",
    "documentNumber": "155703400-2-2021",
    "documentType": "RUC",
    "dv": "39",
    "folioOrFincaOrFicha": "(MERCANTIL) Folio Nº 126965 (S)",
    "idFolio": "1183912",
    "organizationType": "SOCIEDAD ANONIMA",
    "recordType": "Mercantil",
    "registrationDate": "13/03/1984",
    "representatives": {
      "director": "ABDIEL NU#EZ",
      "president": "JOSE ALBERTO RUIZ",
      "representative": "EL PRESIDENTE, EN SU AUSENCIA EL TESORERO O EL SECRETARIO.",
      "residentAgent": "JURGEN MOSSACK",
      "secretary": "LETICIA MONTOYA",
      "subscriber": "DIVA ARGELIS PATINO DE DONADO",
      "secretarioAsistente": "ABDIEL NU#EZ",
      "tesoreroAsistente": "CORNELIO MCKAY",
      "treasurer": "FRANCIS PEREZ",
      "vicePresident": "ABDIEL NU#EZ"
    },
    "status": "",
    "validity": "PERPETUA"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:25 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1SPK4"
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
  "message": "documentType must be one of: [RUC]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

La API de Verifik te permite validar sociedades y personas jurídicas panameñas usando el **RUC** (*Registro Único de Contribuyente*) y datos oficiales del registro mercantil. Está pensada para **KYB** (Conozca a su Negocio), onboarding de proveedores y controles de cumplimiento.

## ¿Qué valida esta API?

- **RUC y dígito verificador (`dv`)**: confirma que el identificador tiene el formato esperado antes de consultar.
- **Datos registrales**: devuelve razón social, tipo de organización, estado, capital, vigencia y metadatos clave del folio.
- **Representación**: incluye cargos y nombres de representantes cuando el registro los expone.

## Referencia de API

### Notas

- Contacta al soporte para campos completos del dataset.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pa/company
```

- Query params: `documentType`, `documentNumber`, `dv`
