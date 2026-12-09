# Colombia — Consulta RUES (v3)

> Consulta básica en RUES por NIT y categoría mediante GET /v3/co/rues.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-rues-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues`

GET por query: documentType=NIT, documentNumber y category obligatoria. Para el expediente completo, usar GET /v3/co/rues-complete.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser NIT. |
| `documentNumber` | `string` | Yes | — | Número de identificación tributaria (el servidor elimina signos). Example: `800096561`. |
| `category` | `string` | Yes | — | Obligatoria. Una de RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "800096561",
  "category": "RM"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "EJEMPLO SAS",
    "documentNumber": "800096561",
    "documentType": "NIT",
    "fullNit": "800096561-7",
    "location": "…",
    "organizationType": "…",
    "status": "ACTIVA",
    "category": "RM",
    "registration": "…",
    "chamberCode": "…"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be [NIT]"
}
```

Verifik consulta **RUES** (*Registro Único Empresarial y Social*) con **`NIT`**, **categoría** de registro y devuelve un **resumen** normalizado para esa línea. Es el endpoint **básico** **`/v3/co/rues`**; para el **expediente completo** usa **`/v3/co/rues-complete`**.

## ¿Cuál endpoint usar?

| | **`GET /v3/co/rues`** (este API) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Uso** | **Resumen** rápido por categoría de registro | **Expediente completo** |
| **Datos típicos** | Campos principales de la categoría | Representantes, actividades económicas, establecimientos, etc. |
| **Parámetros** | `documentType` (**`NIT`**), `documentNumber`, `category` obligatoria | **Los mismos** |
| **Precio en catálogo** | Precio de lista **$0,30** por consulta (SmartCheck **$0,30**). Los planes pueden bajar el precio por llamada. | Precio de lista **$0,40** por consulta (SmartCheck **$0,40**). Los planes pueden bajar el precio por llamada. |

Ver [Colombia — RUES expediente completo (v3)](/verifik-es/business-validation/rues-complete-v3).

## Casos de uso

- Verificación **KYB** rápida
- Comprobar existencia en RUES antes de un **`rues-complete`**

### Notas

- Este endpoint devuelve un **resumen**, no el expediente completo. Para representantes, actividades y establecimientos, usa **`GET /v3/co/rues-complete`** ([RUES expediente completo (v3)](/verifik-es/business-validation/rues-complete-v3)).
- **`/v2/co/rues`** es legado; nuevas integraciones en **v3**.
- **`category`** es obligatoria. Valores permitidos: **`RM`**, **`PROP`**, **`RUNEOL`**, **`RNT`**, **`ESAL`**, **`RESAL`**, **`JUEGOS`**, **`EXTRANJERAS`**.
- **`GET /v2/co/rues`** es un alias de este endpoint público y exige los mismos parámetros. El contrato antiguo de solo `nit` no está en el catálogo público.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/co/rues
```

- Query params: `documentType`, `documentNumber`, `category`
