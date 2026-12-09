# Colombia — PEP misiones en el exterior

> Criba funcionarios de misiones y consulados de Colombia en el exterior.
> Canonical docs: https://docs.verifik.co/verifik-es/background-check/colombia-pep-foreign-missions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/pep/misiones-exterior`

Un acierto pone isPEP en true y isForeignMissionOfficial en true. Quien simplemente no está en este directorio es HTTP 200 con isPEP en false y matches vacío. Esa ausencia no es 404.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | Nombre. Basta por sí solo. También se aceptan partyName, entityName o country cuando el directorio los tiene. Example: `MARIA LOPEZ`. |
| `documentNumber` | `string` | Conditional | — | Identificador de 4 a 30 caracteres. Example: `80123456`. |
| `documentType` | `string` | No | — | Opcional: CC, NIT, CE, PAS, TI, CD. |

### Example Query

```json
{
  "fullName": "MARIA LOPEZ",
  "documentNumber": "80123456",
  "documentType": "CC"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "fullName": "MARIA LOPEZ",
    "documentNumber": "80123456",
    "isPEP": true,
    "isForeignMissionOfficial": true,
    "matches": [
      {
        "fullName": "MARIA LOPEZ"
      }
    ]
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
  "message": "At least one search parameter (documentNumber, fullName, partyName, entityName, or country) must be provided."
}
```

#### 200 (Sin coincidencia)

```json
{
  "data": {
    "fullName": "CLEAN NAME",
    "isPEP": false,
    "isForeignMissionOfficial": false,
    "matches": []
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

Criba funcionarios de misiones y consulados de Colombia en el exterior.

## Qué devuelve la llamada

- `isPEP`
- `isForeignMissionOfficial`
- `fullName` y `documentNumber`
- `matches` vacío en una ausencia limpia

## Casos de uso

- Criba un directorio PEP de Colombia antes del alta.
- Guarde a quien no está listado como HTTP 200.
- Busque por nombre o por número de documento.

---

## Referencia de la API

### Notas

- Una ausencia limpia es HTTP 200 con `isPEP` en false.
- Envíe al menos un valor de búsqueda.
- No mapee ese 200 a 404.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `fullName: "MARIA LOPEZ"` | 200 con isPEP en true si hay acierto. |
| Falta un valor obligatorio | Omit every search value | 409 si no hay valor de búsqueda. |
| Valor desconocido | `fullName: "CLEAN NAME"` | 200 con isPEP en false. La ausencia limpia no es 404. |

401 when the bearer token is missing or rejected.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/pep/misiones-exterior
```

- Query params: `fullName`, `documentNumber`, `documentType`
