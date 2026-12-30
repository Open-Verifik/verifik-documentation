# República Dominicana — Consulta ao registro empresarial (KYB)

> A consulta ao registro empresarial de República Dominicana verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (RNC) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/dominican-republic-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/do/company`

Consulte o registro oficial de empresas de República Dominicana com documentNumber e um documentType opcional. Uma resposta bem-sucedida inclui a razão social, o status de registro, a data de constituição, o identificador fiscal (RNC) e o endereço registrado. Use em um onboarding KYB ou na diligência de um fornecedor. O exemplo mostra…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de registro empresarial ou identificador fiscal (RNC). Example: `101000001`. |
| `documentType` | `string` | No | — | Tipo de documento societário ou prefixo de registro. Exemplos aceitos: RNC. Omita-o para enviar apenas o número oficial. |

### Example Query

```json
{
  "documentType": "RNC",
  "documentNumber": "101000001"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "RNC",
    "documentNumber": "101000001",
    "businessName": "Example S.R.L.",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "101000001",
    "address": {
      "line1": "1 Example Street",
      "locality": "Santo Domingo",
      "postalCode": "10101",
      "country": "Dominican Republic"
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

A **consulta ao registro empresarial de República Dominicana** verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (RNC) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.

`documentNumber` é obrigatório. `documentType` é opcional. Quando o enviar, use a família do identificador (por exemplo `RNC`) para distinguir países com mais de um número.

## O que o registro devolve

- Razão social
- Status de registro
- Data de constituição
- Identificador fiscal ou de registro
- Endereço registrado

## Casos de uso

- Cadastrar um fornecedor ou uma contraparte em República Dominicana antes do primeiro pagamento.
- Confirmar a razão social e o status de registro impressos em um contrato ou fatura.
- Reunir a data de constituição, o identificador fiscal e o endereço para um dossiê KYB.

---

## Referência da API

### Observações

- **Formato do identificador.** O RNC de uma empresa tem 9 dígitos. Envie apenas dígitos, sem traços.
- Tipo de documento societário ou prefixo de registro. Exemplos aceitos: `RNC`. Omita-o para enviar apenas o número oficial.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "RNC"`, `documentNumber: "101000001"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/do/company
```

- Parâmetros de consulta: `documentNumber`, `documentType`
