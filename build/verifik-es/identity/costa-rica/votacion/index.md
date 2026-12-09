# Costa Rica - Lugar de Votación

> Consulta el padrón electoral oficial Donde Votar del TSE por CCCR. Devuelve centro de votación, junta, provincia, cantón, distrito y coordenadas.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/costa-rica/votacion/

Verifik consulta el padrón electoral **Donde Votar del TSE** con **CCCR** (cédula costarricense, **9 a 13 dígitos**). Usa este endpoint para **verificación electoral**, **incorporación de votantes** y flujos de **cumplimiento** cuando los datos electorales costarricenses estén permitidos.

Devuelve detalles del lugar de votación cuando la fuente los proporciona:

- **`documentType`** — valor permitido: **CCCR**
- **`documentNumber`** — cédula costarricense (**9 a 13** dígitos)
- **`fullName`**, **`firstName`**, **`firstLastName`**, **`secondLastName`** — nombre del ciudadano en el padrón electoral
- **`gender`** — código de sexo cuando la fuente lo proporciona
- **`province`**, **`canton`**, **`district`** — residencia y geografía electoral
- **`pollingPlace`**, **`pollingTable`** — datos del recinto de votación
- **`electoralCode`**, **`electorNumber`**, **`schoolAddress`** — metadatos de junta del TSE
- **Campos opcionales** — `latitude`, `longitude` cuando la fuente los incluye
- Respuesta **firmada** por Verifik

### Endpoint

```
GET v2/cr/votacion
```

Consulta Donde Votar del TSE con **`documentType`** `CCCR` y un **`documentNumber`** de **9 a 13 dígitos**. Las respuestas exitosas incluyen centro de votación, junta (mesa), provincia, cantón y distrito para flujos de **KYC**, **verificación electoral** y **cumplimiento**.

### Headers

| Header | Valor | Descripción |
| --- | --- | --- |
| Accept | application/json | Formato de respuesta |
| Authorization | Bearer \<token\> | Tu JWT de Verifik |

### Parámetros

| Campo | Tipo | Requerido | Descripción | Ejemplo |
| --- | --- | --- | --- | --- |
| documentType | String | Sí | Tipo de documento. Valor permitido: `CCCR`. | `CCCR` |
| documentNumber | String | Sí | Cédula costarricense (**9 a 13** dígitos). | `401310036` |

### Request

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cr/votacion", {
  params: {
    documentType: "CCCR",
    documentNumber: "401310036",
  },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cr/votacion"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "CCCR", "documentNumber": "401310036"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "documentType": "CCCR",
    "documentNumber": "401310036",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "firstName": "MARIA",
    "firstLastName": "LOPEZ",
    "secondLastName": "GARCIA",
    "gender": "1",
    "province": "San José",
    "canton": "Central",
    "district": "Carmen",
    "pollingPlace": "Escuela República de Chile",
    "pollingTable": "12",
    "electoralCode": "210011",
    "electorNumber": "325",
    "schoolAddress": "COSTADO NORTE DE LA PLAZA DE DEPORTES",
    "latitude": 9.9281,
    "longitude": -84.0907
  },
  "signature": {
    "dateTime": "July 13, 2026 5:00 PM",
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

### Notas

- **`documentType`** debe ser **`CCCR`**; **`documentNumber`** debe tener **9 a 13** dígitos numéricos.
- **IDs de ejemplo en vivo** (padrón de producción): `401310036`, `401310030`, `401310039`, `402330708`, `114070037`.
- **Modo sandbox:** usa IDs de prueba **`010000001`** a **`010000010`** para perfiles estables; **`090040401`** devuelve **404**.
- Trata las respuestas como **datos personales sensibles**; cumple las leyes de privacidad aplicables.
- Ver también: [Consulta de identidad costarricense](/identity/costa-rica).
