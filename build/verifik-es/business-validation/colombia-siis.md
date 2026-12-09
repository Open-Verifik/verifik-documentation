# Colombia — Sistema integrado de información societaria (SIIS)

> Lee los reportes SIIS de Supersociedades por NIT o razón social. Una sociedad que no está en el SIIS es HTTP 200 con found en false.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-siis/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersociedades/siis`

Un reporte incluye status, ciiu, dirección, financialSummary y filings. found false significa que la sociedad no está en el SIIS. Ambos son HTTP 200.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT o número de persona. Alias nit. Obligatorio si no envía nombre. Example: `900123456`. |
| `businessName` | `string` | Conditional | — | Nombre, de 2 a 200 caracteres. Alias companyName y fullName. Obligatorio si no envía número. Example: `INDUSTRIAS EJEMPLO SAS`. |
| `documentType` | `string` | No | — | Opcional: NIT, CC, CE, PAS o TI. |

### Example Query

```json
{
  "documentNumber": "900673447",
  "businessName": "INDUSTRIAS EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentNumber": "900673447",
    "businessName": "EJEMPLO SAS",
    "found": true,
    "status": "ACTIVA",
    "inLiquidationOrReorganization": false
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "missing parameter"
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "documentNumber": "800000111",
    "found": false,
    "status": "NO REGISTRADA EN SIIS SUPERSOCIEDADES",
    "filings": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

La consulta **SIIS** lee los reportes societarios supervisados por Supersociedades. Envíe un NIT o una razón social. `found` es true si hay un reporte y false si la sociedad simplemente no está en el SIIS. Esa ausencia limpia es HTTP 200, con estado `NO REGISTRADA EN SIIS SUPERSOCIEDADES`. Use `inLiquidationOrReorganization` para ver una alerta concursal.

## Qué devuelve la llamada

- `found` e `inLiquidationOrReorganization`
- `ciiu`, sector y ciudad
- `financialSummary` si hay reporte
- `filings` — vacío en una ausencia limpia

## Casos de uso

- Traiga el último reporte SIIS antes de extender crédito.
- Marque una sociedad ya en reorganización.
- Registre un no-está-en-SIIS como 200, no como página ausente.

---

## Referencia de la API

### Notas

- Envíe un NIT o un nombre.
- `found` false es una ausencia limpia exitosa.
- No mapee ese cuerpo a HTTP 404.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "900673447"` | 200 y found es true en un acierto. |
| Falta un valor obligatorio | Omit number and name | 409 si no envía ningún valor. |
| Valor desconocido | `documentNumber: "800000111"` | 200 y found es false en una ausencia limpia. Esa ausencia no es 404. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/supersociedades/siis
```

- Query params: `documentNumber`, `businessName`, `documentType`
