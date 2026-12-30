# Verificação de sanções da ONU

> Verifica se pessoas ou entidades constam nas listas de sanções das Nações Unidas.
> Canonical docs: https://docs.verifik.co/verifik-pt/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

Consulte a lista de sanções das Nações Unidas para verificar se uma pessoa ou entidade está listada usando documentType e documentNumber, ou fullName. Use os resultados em fluxos globais de conformidade, KYC e AML para triagem de contrapartes.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Tipo de documento que se deseja consultar. Example: `CC`. |
| `documentNumber` | `string` | No | — | Número do documento a ser consultado, sem espaços ou pontos. Example: `80251972`. |
| `fullName` | `string` | No | — | Em vez de documentType e documentNumber, é possível enviar diretamente o nome da pessoa/empresa. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO: Preços e Faturamento**
- **Consulta por nome (`fullName` informado):** Cobrada como `world_api_onu` (**$0.10 USD** tarifa padrão), mesmo se parâmetros de documento também forem enviados.
- **Consulta por documento (`documentType` + `documentNumber` sem `fullName`):** A Verifik resolve o nome oficial primeiro e depois consulta a lista da ONU — cobrada como `world_api_onu_document` (**$0.30 USD** tarifa padrão, registrada como `dynamic_query_premium`).
- **Indisponibilidade da lista:** Se a lista oficial da ONU não puder ser carregada, a API retorna **HTTP 409 (`data_source_unavailable_try_again`)** com **custo $0** (sem cobrança de créditos).

> **INFO**
Para a lista completa de **tipos de documento** suportados e seus parâmetros obrigatórios específicos, consulte o guia [Tipos de documento](/background-check/document-types).

## Referência da API

### Casos de uso

- **Conformidade internacional:** verificar pessoas e entidades contra sanções da ONU antes de onboarding ou transações.
- **Avaliação de risco:** reduzir exposição financeira e reputacional a partes sancionadas.
- **Programas regulatórios:** apoiar requisitos de KYC/AML em bancos, finanças e seguros.

### Observações

- **Verificação de sanções da ONU** para pessoas e entidades.
- **Respostas estruturadas** para integração; com exemplos em JavaScript, Python, PHP e Swift acima.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `fullName`
