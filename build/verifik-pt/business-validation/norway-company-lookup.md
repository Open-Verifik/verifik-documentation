# Noruega — Consulta ao registro empresarial (KYB)

> A consulta ao registro empresarial de Noruega verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (Organisasjonsnummer) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/norway-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/no/company`

Consulte o registro oficial de empresas de Noruega com documentNumber e um documentType opcional. Uma resposta bem-sucedida inclui a razão social, o status de registro, a data de constituição, o identificador fiscal (Organisasjonsnummer) e o endereço registrado. Use em um onboarding KYB ou na diligência de um fornecedor. O exemplo most…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de registro empresarial ou identificador fiscal (Organisasjonsnummer). Example: `974760673`. |
| `documentType` | `string` | No | — | Tipo de documento societário ou prefixo de registro. Exemplos aceitos: ORGNR. Omita-o para enviar apenas o número oficial. |

### Example Query

```json
{
  "documentType": "ORGNR",
  "documentNumber": "974760673"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "ORGNR",
    "documentNumber": "974760673",
    "businessName": "Example AS",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "974760673",
    "address": {
      "line1": "1 Example Street",
      "locality": "Oslo",
      "postalCode": "0150",
      "country": "Norway"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

A **consulta ao registro empresarial de Noruega** verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (Organisasjonsnummer) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.

`documentNumber` é obrigatório. `documentType` é opcional. Quando o enviar, use a família do identificador (por exemplo `ORGNR`) para distinguir países com mais de um número.

## O que o registro devolve

- Razão social
- Status de registro
- Data de constituição
- Identificador fiscal ou de registro
- Endereço registrado

## Casos de uso

- Cadastrar um fornecedor ou uma contraparte em Noruega antes do primeiro pagamento.
- Confirmar a razão social e o status de registro impressos em um contrato ou fatura.
- Reunir a data de constituição, o identificador fiscal e o endereço para um dossiê KYB.

---

## Referência da API

### Observações

- **Formato do identificador.** O organisasjonsnummer tem 9 dígitos. Envie apenas dígitos, sem espaços.
- Tipo de documento societário ou prefixo de registro. Exemplos aceitos: `ORGNR`. Omita-o para enviar apenas o número oficial.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "ORGNR"`, `documentNumber: "974760673"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/no/company
```

- Parâmetros de consulta: `documentNumber`, `documentType`
