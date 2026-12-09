# Antecedentes na Polícia Nacional da Colômbia

> Consulta de antecedentes judiciais na Polícia Nacional da Colômbia via GET ou POST /v2/co/policia/consultar
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-police-record-check/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

O serviço de consulta de antecedentes na Polícia Nacional da Colômbia verifica se uma pessoa tem assuntos pendentes com as autoridades judiciais colombianas, conforme o artigo 248 da Constituição. Envie documentType e documentNumber por GET (query) ou POST (corpo JSON). Um data bem-sucedido inclui documentType, documentNumber, firstNam…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores válidos: CC, CE, PPT, PA, DP. DP é Documento Diplomático. PPT é aceito; o portal da Policía o trata como passaporte. |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada, sem espaços ou pontos. Example: `1032386359`. |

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
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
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
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409 (Origem indisponível)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Observações (Notes)

- **GET** e **POST** são suportados. O POST envia os mesmos campos no corpo JSON.
- O portal da Policía imprime **apellidos e depois nombres**. A Verifik devolve primeiro os prenomes: `firstName` `LILIA MANUELA`, `lastName` `LESPORT FERNANDEZ`, `fullName` `LILIA MANUELA LESPORT FERNANDEZ` e `arrayName` com prenomes e depois sobrenomes.
- Em produção, `data.details` é apenas a frase **NO TIENE** / **REGISTRA ASUNTOS**. A legenda constitucional é removida.
- O sandbox pode incluir também `legend`. Não trate `legend` como campo garantido em produção.
- Os `documentType` permitidos são **CC**, **CE**, **PPT**, **PA** e **DP** (Documento Diplomático). **PPT** é aceito; o portal o trata como passaporte.
- Esta rota não exige `date` de expedição (o RNMC exige).
- Falhas temporárias da origem ou do captcha retornam **409** com `Endpoint_out_of_service` ou `captcha_failed`.
- Para medidas corretivas pendentes, use [Colômbia - RNMC / medidas corretivas](/verifik-pt/background-check/colombia-police-compliance-corrective-measures) (`GET /v2/co/policia/rnmc`).

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
