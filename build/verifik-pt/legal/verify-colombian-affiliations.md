# Colômbia — Filiações à saúde e à seguridade social

> Consulte EPS, ARL, pensão (AP), caixas de compensação e cesantías da Colômbia via GET /v2/co/afiliaciones.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/verify-colombian-affiliations/

### Endpoint

**GET** `https://api.verifik.co/v2/co/afiliaciones`

Somente GET com parâmetros de consulta; envie documentType, documentNumber e date (DD/MM/YYYY).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um dos valores CC, CE, PA, PE. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços nem pontuação (comprimento mínimo exigido pela API). Example: `123456789`. |
| `date` | `string` | Yes | — | Data de emissão do documento no formato DD/MM/YYYY. Example: `05/05/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "05/05/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informaciónPersonal": {
      "fechaCorte": "2022-08-19",
      "documentoIdentidad": "CC 123456789",
      "primerNombre": "MATEO",
      "segundoNombre": "",
      "primerApellido": "VERIFIK",
      "segundoApellido": "",
      "sexo": "M"
    },
    "eps": {
      "fechaCorte": "2022-08-19",
      "eps": "FAMISANAR E.P.S. LTDA - CAFAM - COLSUBSIDIO -CM",
      "regimen": "Subsidiado",
      "fechaAfiliacion": "01/09/2020",
      "estadoAfiliacion": "Activo",
      "tipoAfiliado": "CABEZA DE FAMILIA",
      "departamentoMunicipio": "BOGOTA D.C."
    },
    "ap": {
      "fechaCorte": "2022-08-19",
      "pensiones": [
        {
          "regimenPensional": "PENSIONES: AHORRO INDIVIDUAL",
          "administradoraPensional": "SOCIEDAD ADMINISTRADORA DE FONDOS DE PENSIONES Y CESANTIAS PORVENIR SA",
          "fechaAfiliacionPensional": "1996-03-01",
          "estadoPensional": "Inactivo"
        }
      ]
    },
    "arl": {
      "fechaCorte": "2022-08-19",
      "riesgos": [
        {
          "administradora": "POSITIVA COMPAÑIA DE SEGUROS",
          "fecha": "2016-09-01",
          "estado": "Activa",
          "actividad": "…",
          "municipioLaboral": "Bogotá, D.C.- BOGOTÁ"
        }
      ]
    },
    "cajaCompensacion": {
      "fechaCorte": "2022-08-19",
      "cajas": []
    },
    "cesantias": {
      "fechaCorte": "2022-08-19",
      "cesantias": []
    }
  },
  "signature": {
    "dateTime": "August 30, 2022 2:49 PM",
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

#### 404 - Incorrect date

```json
{
  "code": "NotFound",
  "message": "The expedition date is incorrect."
}
```

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE]"
}
```

#### 409 - Connection

```json
{
  "code": "Conflict",
  "message": "Unable to connect to the source. Please try again later."
}
```

A Verifik retorna **dados pessoais e de filiação** de uma pessoa na Colômbia a partir de fontes oficiais de **saúde e seguridade social** (incluindo fluxos **RUAF / SISPRO**), usando **tipo de documento**, **número do documento** e **data de emissão do documento**. Os blocos típicos incluem **EPS** (saúde), **ARL** (riscos ocupacionais), **pensão (AP)**, **caja de compensación** e **cesantías**, além de campos **pessoais** quando retornados pela fonte.

Este endpoint aceita **somente GET** (parâmetros de consulta). Use-o para verificações de **emprego**, **benefícios** e **conformidade** quando o uso desses dados for permitido.

## O que esta API retorna

- Resumo **pessoal** (nomes, linha do documento, sexo, data de corte), quando disponível
- **EPS**: regime, data de filiação, situação, município etc.
- **ARL**: registros de risco com administradora, atividade e município
- **Pensão (AP)**: regimes de pensão e administradoras
- Blocos **caja de compensación** e **cesantías** (podem ser arrays vazios)
- Uma resposta **assinada** da Verifik

## Recursos

- **Tipos de documento aceitos** na validação: **CC**, **CE**, **PA**, **PE**
- A **data de emissão** deve estar no formato **`DD/MM/YYYY`**

## Casos de uso

- Admissão de **funcionários** e **prestadores de serviço**
- Verificações de elegibilidade para **benefícios** e **folha de pagamento**

### Notas

- **`date`** é a **data de emissão do documento**, não a data de nascimento.
- Esta rota é exposta como **GET** apenas com **parâmetros de consulta** (sem **POST** no backend atual).
- **`PE`** é o **permiso especial de permanencia** (conforme usado na integração), e não “PEP” no sentido de pessoas politicamente expostas.
- Um **404** (registro não encontrado ou data de expedição incorreta) é cobrado. Falhas de conexão (captcha, tempo esgotado ou indisponibilidade da fonte) retornam **409** com `Unable to connect to the source. Please try again later.` e não são cobradas.
- Os campos da resposta podem incluir **dados pessoais de categoria especial**; use-os somente quando permitido por lei e pela política aplicável.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/afiliaciones
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `date`
