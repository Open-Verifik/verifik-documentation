# Colômbia — Classificação RUI

> Consulte a classificação do Registro Universal de Ingresos (RUI) da DNP Ventanilla Social via GET /v2/co/rui.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

Este endpoint usa GET (parâmetros de consulta). POST também é aceito com os mesmos campos no corpo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um destes valores: CC, CE, TI, PPT, PEP, RC. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços ou pontuação (5 a 15 caracteres). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

A Verifik consulta o **Registro Universal de Ingresos (RUI)** pela **DNP Ventanilla Social** usando **`documentType`** e **`documentNumber`**.

> **INFO: Substitui o SISBEN**
Este produto substitui a consulta SISBEN descontinuada (`GET /v2/co/sisben`). Use **`GET /v2/co/rui`** para obter a classificação atual por grupo de renda da Ventanilla Social.

## O que esta API retorna

- **`grupoIngresos`** — descrição do grupo de renda, quando retornada pela fonte
- **`grupRui`** / **`nivelRui`** — letra do grupo RUI e nível de classificação (por exemplo, `A` / `A01`)
- **Localização** — `municipio`, `departamento`, `codMpio`
- **Campos da pessoa** — `nombre`, `sexo`, `edad`, quando presentes
- Identificadores do documento (`documentType`, `documentNumber`) e uma resposta **assinada** da Verifik

## Notas

- **Sandbox**: use os números de documento **`10000001`–`10000010`** (e os casos de erro padrão do sandbox) para testar respostas de classificação sem consultar a fonte real.
- Trate as respostas como **dados pessoais sensíveis** e cumpra as normas de privacidade da Colômbia.
- A presença dos campos pode variar conforme a disponibilidade da fonte; sempre trate valores nulos nos campos opcionais de pessoa/localização.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/rui
```

- Parâmetros de consulta: `documentType`, `documentNumber`
