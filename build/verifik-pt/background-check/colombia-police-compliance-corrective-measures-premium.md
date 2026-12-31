# RNMC da Polícia premium

> Consulta do RNMC da Policía somente para CC. Envie o número do documento e a Verifik obtém a data de emissão. Custa 1,20 créditos.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

Consulta do RNMC da Policía somente para CC. Envie o número do documento e a Verifik obtém a data de emissão. Custa 1,20 créditos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Deve ser CC. |
| `documentNumber` | `string` | Yes | — | Número da cédula de cidadania, sem espaços ou pontos. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

Mesmo resultado de medidas corretivas de [Polícia RNMC](/verifik-pt/background-check/colombia-police-compliance-corrective-measures). Você envia o número de uma cédula de cidadania colombiana. A Verifik obtém a data de emissão. Você não envia `date`.

## Qual consulta usar

| | RNMC padrão | RNMC premium |
| --- | --- | --- |
| Endpoint | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| Créditos | **0.30** | **1.20** |
| Tipos de documento | `CC`, `CE`, `PPT`, `PA` | Somente `CC` |
| Data de emissão | Você envia `date` (`DD/MM/YYYY`) | Não é um campo de entrada. A Verifik obtém o dado |
| Resultado | Medidas corretivas pendentes | Os mesmos campos |

Use a consulta padrão quando já tiver a data de emissão ou quando o documento for `CE`, `PPT` ou `PA`. Use a premium quando tiver apenas um número de `CC` e quiser que a Verifik obtenha a data de emissão. A premium custa mais porque inclui essa busca adicional.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- Parâmetros de consulta: `documentType`, `documentNumber`
