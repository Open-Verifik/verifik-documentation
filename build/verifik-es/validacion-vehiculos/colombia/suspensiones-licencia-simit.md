# SIMIT — Suspensiones de licencia

> Consulta suspensiones o cancelaciones de licencia de conducción en SIMIT por documento del titular.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/colombia/suspensiones-licencia-simit/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/suspensiones`

La documentación canónica de API (inventario de endpoint) está en la versión en inglés: página /vehicle-validation/colombia/simit-suspensiones. Esta página resume el contrato para audiencia hispana.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento del titular. Valores habituales: CC, PA, CE, TI, RC, NIT. |
| `documentNumber` | `string` | Yes | — | Número sin espacios ni signos. Si excede la longitud permitida, la API puede responder 409. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/suspensiones
```

- Query params: `documentType`, `documentNumber`
