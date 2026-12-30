# Colômbia — ADRES (filiação BDUA)

> Consulte a situação de filiação à saúde ADRES / BDUA na Colômbia via GET /v2/co/adres.
> Canonical docs: https://docs.verifik.co/verifik-pt/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

Este endpoint aceita somente GET (parâmetros de consulta).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Um dos valores CC, CE, PA, PE, PEP, PPT. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços ou pontuação. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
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
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

A Verifik consulta a situação de filiação **ADRES** (*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*) / **BDUA** usando **`documentType`** e **`documentNumber`**.

Use este endpoint quando precisar de **filiação à EPS**, **regime** e **situação** da ADRES/BDUA. Ele **não** é o mesmo que [`GET /v2/co/afiliaciones`](/verifik-pt/legal/verify-colombian-affiliations), que retorna um conjunto mais amplo de seguridade social do RUAF/SISPRO (EPS, ARL, pensão, cajas, cesantías) e exige a **`date`** de emissão do documento.

## O que esta API retorna

- Campos de **identidade**, quando presentes (`firstName`, `lastName`, `fullName`, `arrayName`, tipo e número do documento)
- **Localização** (`department`, `municipality`) quando retornada pela fonte
- **`affiliations`** — array de linhas de filiação com `status`, `entity` (EPS), `regime`, `effectiveDate`, `endDate`, `affiliationType`
- Uma resposta **assinada** da Verifik

## Notas

- **`affiliations`** pode estar vazio ou conter linhas históricas inativas, dependendo da fonte.
- Trate as respostas como **dados pessoais / de saúde sensíveis**; cumpra as normas colombianas de privacidade.
- Para o produto RUAF/SISPRO com vários blocos (EPS + ARL + pensão + …), use [`GET /v2/co/afiliaciones`](/verifik-pt/legal/verify-colombian-affiliations).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/adres
```

- Parâmetros de consulta: `documentType`, `documentNumber`
