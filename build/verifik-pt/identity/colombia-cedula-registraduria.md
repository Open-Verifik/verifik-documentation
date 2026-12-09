# Colômbia — Consulta de cidadão via Registraduría (SCCRC)

> Consulte um registro civil de nascimento colombiano por número de documento via GET /v2/co/cedula/registraduria (somente Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-cedula-registraduria/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/registraduria`

Também disponível como POST. GET usa query parameters abaixo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser CC |
| `documentNumber` | `string` | Yes | — | Número da cédula colombiana Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "sexo": "FEMENINO",
    "serial": "0043721066",
    "oficina": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "expeditionPlace": "NOTARIA 1 VILLANUEVA - LA GUAJIRA",
    "fecha": "29 DE DICIEMBRE DE 2009",
    "dateOfBirth": "29 DE DICIEMBRE DE 2009",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
  },
  "signature": {
    "dateTime": "July 22, 2026 12:00 PM",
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
  "message": "missing documentNumber"
}
```

Consulte um registro civil de **nascimento** (*registro civil de nacimiento*) da **Registraduría Nacional del Estado Civil** (**SCCRC**) usando o número de **cédula (CC)**.

Diferente de [cidadão por documento](/identity-validation/colombia/colombian-citizen) (`/v2/co/cedula`), este endpoint usa **somente a Registraduría** — não tenta Procuraduría nem DIAN.

## O que esta API retorna

- **`documentNumber`**, **`documentType`**
- **`firstName`**, **`lastName`**, **`fullName`**, **`arrayName`**
- **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** / **`dateOfBirth`** quando disponíveis
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- Resposta Verifik **assinada**

## Recursos

- Consulta SCCRC em **modo documento** (somente CC)
- Sem Procuraduría nem DIAN
- Resposta de registro único
- **GET** e **POST** compartilham o mesmo handler

### Notas

- **`documentType`** deve ser **`CC`**.
- A busca SCCRC por documento pode retornar **404** mesmo quando [por nome](/identity-validation/colombia/colombian-citizen-by-name) encontra a pessoa.
- Indisponibilidade temporária pode aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Cidadão por documento](/identity-validation/colombia/colombian-citizen), [Por nome](/identity-validation/colombia/colombian-citizen-by-name), [Por serial](/identity/colombia-registraduria-serial).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/registraduria
```

- Query params: `documentType`, `documentNumber`
