# Verificar conformidade com medidas corretivas (Polícia — RNMC)

> Verifique medidas corretivas pendentes junto à polícia nacional (RNMC).
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia/verify-police-compliance-with-corrective-measures/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc`

O serviço RNMC da Polícia permite verificar se uma pessoa possui medidas corretivas pendentes. Informando o nome, o tipo e número do documento, e a data da consulta, é possível obter detalhes sobre quaisquer medidas corretivas pendentes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parâmetros válidos: CC, CE. |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada, sem espaços ou pontos. Example: `123456789`. |
| `date` | `string` | Yes | — | Data de expedição do documento. Formato válido: DD/MM/AAAA. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Parâmetros ausentes)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo de documento inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `date`
