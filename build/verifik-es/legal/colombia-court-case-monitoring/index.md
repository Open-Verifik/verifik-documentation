# Colombia — Monitoreo de portafolios judiciales

> Cree portafolios de casos judiciales, agregue radicados o sujetos, ejecute barridos y reciba webhooks de cambios.
> Canonical docs: https://docs.verifik.co/verifik-es/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

Cree un portafolio y luego agregue ítems. El cobro es $0.10 por caso activo por mes UTC.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nombre del portafolio. Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | Horas entre barridos automáticos. Mínimo 1. Predeterminado 24. |
| `active` | `boolean` | No | — | Por defecto true. Los portafolios inactivos no se cobran. |

Las rutas de ítems usan otro cuerpo. Un ítem radicado envía type=radicado y un radicado de 20-25 dígitos. Un ítem subject envía type=subject, documentType y documentNumber.

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 crear

Portafolio creado.

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 barrido

Resumen del barrido.

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

Se rechazan tokens de flujo y el alcance sin cliente.

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

Portafolio no encontrado para esta cuenta.

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nombre

Falta el nombre del portafolio.

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

El monitoreo judicial vigila un portafolio de radicados o sujetos. Crear un portafolio no cobra. Agregar un caso a un portafolio activo cobra **$0.10** por el mes UTC actual. El mismo caso se cobra otra vez en la primera ejecución del programador de cada mes UTC posterior. Las lecturas del portafolio, de cambios y los barridos no agregan un cobro por llamada. Un barrido revisa como máximo 25 casos ya cobrados del mes actual. Estas rutas requieren un token de dueño de la cuenta.

### Endpoint

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

Rutas relacionadas: `GET /v2/court-monitoring/portfolios`, `GET /v2/court-monitoring/portfolios/:id`, `POST /v2/court-monitoring/portfolios/:id/items`, `GET /v2/court-monitoring/portfolios/:id/changes?since=` y `POST /v2/court-monitoring/portfolios/:id/sweep`.

### Encabezados

| Nombre | Valor | Descripción |
| --- | --- | --- |
| Accept | `application/json` | Formato de la respuesta. |
| Authorization | `Bearer <token>` | JWT del cliente. |

### Parámetros

| Nombre | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| `name` | string | Sí | Nombre del portafolio. | `Cartera demo` |
| `scheduleHours` | number | No | Intervalo de barrido en horas. | `24` |
| `active` | boolean | No | Si el portafolio está activo. | `true` |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### Respuesta

#### 200 crear

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 barrido

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 nombre

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 ítem

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## Sandbox

Estas rutas de monitoreo no tienen un ejemplo de sandbox separado. Un token de sandbox sí se autentica, pero el controlador no cambia a portafolios de muestra.

### Notas

- Cobro: $0.10 por caso activo monitoreado por mes UTC.
- Un ítem radicado requiere 20-25 dígitos. Un ítem subject requiere documentType y documentNumber.
- La primera captura exitosa no emite un cambio. Una actuación nueva posterior emite `court_monitoring.case.new_action`. Un proceso nuevo posterior de un sujeto emite `court_monitoring.subject.new_case`.
- Una consulta fallida se guarda y se emite como `court_monitoring.item.check_failed`, no como ausencia de cambio.
- Cuerpo del webhook: `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`.
- Si el cobro mensual falla al agregar ítems, los ítems recién agregados se eliminan.
