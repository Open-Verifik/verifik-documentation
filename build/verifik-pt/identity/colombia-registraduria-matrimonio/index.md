# Colômbia — Registro civil de casamento (SCCRC)

> Pesquise registros civis de casamento colombianos por documento, nome ou serial via GET /v2/co/registraduria/matrimonio (Registraduría SCCRC).
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/colombia-registraduria-matrimonio/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/matrimonio`

Use este endpoint para consultas do registro de casamento. A mesma integração está disponível como POST com corpo JSON. GET usa parâmetros de consulta conforme mostrado abaixo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NUIP/CC; exige sexo Example: `10000001`. |
| `sexo` | `string` | Conditional | — | Obrigatório para busca por documento ou nome (MASCULINO / FEMENINO) |
| `serial` | `string` | Conditional | — | Serial do registro de casamento Example: `0042012345`. |
| `primerNombre` | `string` | Conditional | — | Primeiro nome (modo nome) Example: `JUAN`. |
| `primerApellido` | `string` | Conditional | — | Primeiro sobrenome (modo nome) Example: `PEREZ`. |
| `fecha` | `string` | Conditional | — | Data do casamento DD/MM/YYYY (modo nome) Example: `20/06/2015`. |
| `segundoNombre` | `string` | No | — | Segundo nome Example: `CARLOS`. |
| `segundoApellido` | `string` | No | — | Segundo sobrenome Example: `GOMEZ`. |

### Example Query

```json
{
  "documentNumber": "10000001",
  "sexo": "MASCULINO",
  "serial": "0042012345",
  "primerNombre": "JUAN",
  "primerApellido": "PEREZ",
  "fecha": "20/06/2015",
  "segundoNombre": "CARLOS",
  "segundoApellido": "GOMEZ"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ GOMEZ",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "PEREZ",
      "GOMEZ"
    ],
    "sexo": "MASCULINO",
    "serial": "0042012345",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "20/06/2015",
    "recordType": "REGISTRO CIVIL DE MATRIMONIO"
  },
  "signature": {
    "dateTime": "July 20, 2026 12:00 PM",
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
  "message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

Consulte o **registro civil de casamento** (*registro civil de matrimonio*) da **Registraduría Nacional del Estado Civil** (**SCCRC**).

Forneça **um** modo de busca:

1. **`documentNumber` + `sexo`** — busca por documento (registro único)
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — busca por nome (pode retornar **`matches`**)
3. **`serial`** — busca por serial (registro único)

## O que esta API retorna

- Registro único **ou** um array **`matches`** (modo nome)
- **`documentNumber`**, **`documentType`**, nomes, **`sexo`**, **`serial`**
- **`oficina`** / **`expeditionPlace`**, **`fecha`** quando disponíveis
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- Um wrapper de resposta Verifik **assinado**

## Recursos

- Três modos de busca: **documento**, **nome** ou **serial**
- O modo nome pode retornar **`matches`**; documento/serial retornam um único objeto
- **GET** e **POST** compartilham o mesmo handler

## Casos de uso

- Confirmar um resultado do **registro de casamento** para KYC / conformidade
- Resolver serials de casamento vinculados a um documento conhecido
- Triagem por nome quando apenas dados biográficos estão disponíveis

### Observações

- Forneça **exatamente um** modo de busca (não misture serial com campos de documento/nome).
- **Sandbox:** números de documento **`10000001`–`10000010`**; o modo nome segue os mesmos perfis sandbox que [por nome](/identity-validation/colombia/colombian-citizen-by-name).
- Problemas temporários de disponibilidade da fonte podem aparecer como **409** (`Endpoint_out_of_service`).
- Relacionado: [Cidadão por documento](/identity-validation/colombia/colombian-citizen), [Cidadão por nome](/identity-validation/colombia/colombian-citizen-by-name), [Registro civil por serial](/identity/colombia-registraduria-serial), [Certificado Registraduría](/identity/colombia-registraduria-certificate).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

- Parâmetros de consulta: `documentNumber`, `sexo`, `serial`, `primerNombre`, `primerApellido`, `fecha`, `segundoNombre`, `segundoApellido`
