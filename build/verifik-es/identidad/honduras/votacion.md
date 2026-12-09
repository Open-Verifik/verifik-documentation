# Honduras - Lugar de Votación

> Consulta el padrón electoral hondureño (Donde Me Toca Votar) por DNIHN. Devuelve centro de votación, JRV, habilitación para votar y datos de residencia.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/honduras/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/hn/votacion`

Consulta el registro nacional con documentType DNIHN y un documentNumber de 13 dígitos. Las respuestas exitosas incluyen centro de votación, JRV (mesa), departamento, municipio y habilitación para votar en flujos de KYC, verificación electoral y cumplimiento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer \<token\>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `String` | Yes | — | Tipo de documento. Valor permitido: DNIHN. |
| `documentNumber` | `String` | Yes | — | Número de identidad hondureño (13 dígitos). Example: `0501199705651`. |

### Example Query

```json
{
  "documentType": "DNIHN",
  "documentNumber": "0501199705651"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNIHN",
    "documentNumber": "0501199705651",
    "fullName": "CHRISTOPHER ALEXANDER RUBIO ROMERO",
    "gender": "MASCULINO",
    "department": "ESPAÑA",
    "municipality": "MADRID",
    "electoralSector": "MADRID",
    "pollingPlace": "CONSULADO DE MADRID EN ESPAÑA",
    "pollingTable": "12",
    "lineNumber": "42",
    "enabled": true,
    "fullAddress": "CONSULADO DE MADRID EN ESPAÑA, MADRID, ESPAÑA, Honduras"
  },
  "signature": {
    "dateTime": "July 9, 2026 5:00 PM",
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
  "message": "missing documentNumber\n"
}
```

Verifik consulta el registro nacional de consulta electoral **Donde Me Toca Votar** usando **DNIHN** (número de identidad de **13 dígitos**). Usa este endpoint para **verificación electoral**, **incorporación de votantes** y **cumplimiento** cuando los datos electorales hondureños estén permitidos.

Devuelve detalles del lugar de votación cuando la fuente los proporciona:

- **`documentType`** — valor permitido: **DNIHN**
- **`documentNumber`** — número de identidad hondureño (**13** dígitos)
- **`fullName`** — nombre completo del ciudadano en el padrón electoral
- **`gender`** — sexo cuando la fuente lo proporciona
- **`department`**, **`municipality`**, **`electoralSector`** — residencia y sector electoral
- **`pollingPlace`**, **`pollingTable`** (JRV), **`lineNumber`** — datos del recinto de votación
- **`enabled`** — si el ciudadano está habilitado para votar
- **`fullAddress`** — dirección formateada del recinto
- **Campos opcionales** — `latitude`, `longitude` cuando la fuente los incluye
- Respuesta **firmada** por Verifik

### Notas

- **`documentType`** debe ser **`DNIHN`**; **`documentNumber`** debe tener exactamente **13** dígitos numéricos.
- **IDs de ejemplo en vivo** (padrón de producción): `0501199705651`, `0828200300064`, `0801198000420`, `0801198000427`, `0801198000428`, `0801197302222`, `0801198000421`.
- **Modo sandbox:** usa IDs de prueba con relleno **`0000010000001`** a **`0000010000010`** para perfiles estables; **`0000090040401`** devuelve **404**.
- **Límites de la fuente:** si el registro electoral limita solicitudes, Verifik puede devolver **409** con `Endpoint_out_of_service` (temporal; reintenta más tarde).
- Trata las respuestas como **datos personales sensibles**; cumple las leyes de privacidad aplicables.
- Ver también: [Ciudadano Hondureño](/verifik-es/identidad/honduras).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/hn/votacion
```

- Query params: `documentType`, `documentNumber`
