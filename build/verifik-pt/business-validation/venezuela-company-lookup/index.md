# Venezuela — Consulta ao registro empresarial (KYB)

> A consulta ao registro empresarial de Venezuela verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (RIF) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/venezuela-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/ve/company`

Consulte o registro oficial de empresas de Venezuela com documentNumber e um documentType opcional. Uma resposta bem-sucedida inclui a razão social, o status de registro, a data de constituição, o identificador fiscal (RIF) e o endereço registrado. Use em um onboarding KYB ou na diligência de um fornecedor. O exemplo mostra esses campo…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de registro empresarial ou identificador fiscal (RIF). Example: `J123456789`. |
| `documentType` | `string` | No | — | Tipo de documento societário ou prefixo de registro. Exemplos aceitos: RIF. Omita-o para enviar apenas o número oficial. |

### Example Query

```json
{
  "documentType": "RIF",
  "documentNumber": "J123456789"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "RIF",
    "documentNumber": "J123456789",
    "businessName": "Example C.A.",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "J123456789",
    "address": {
      "line1": "1 Example Street",
      "locality": "Caracas",
      "postalCode": "1010",
      "country": "Venezuela"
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

A **consulta ao registro empresarial de Venezuela** verifica uma pessoa jurídica no registro oficial de empresas. Envie o número de registro ou o identificador fiscal (RIF) em `documentNumber`. Use para onboarding KYB, diligência de fornecedores e triagem de contrapartes.

`documentNumber` é obrigatório. `documentType` é opcional. Quando o enviar, use a família do identificador (por exemplo `RIF`) para distinguir países com mais de um número.

## O que o registro devolve

- Razão social
- Status de registro
- Data de constituição
- Identificador fiscal ou de registro
- Endereço registrado

## Casos de uso

- Cadastrar um fornecedor ou uma contraparte em Venezuela antes do primeiro pagamento.
- Confirmar a razão social e o status de registro impressos em um contrato ou fatura.
- Reunir a data de constituição, o identificador fiscal e o endereço para um dossiê KYB.

---

## Referência da API

### Observações

- **Formato do identificador.** O RIF é uma letra (J para uma empresa, G para um órgão público, V ou E para uma pessoa), 8 dígitos e um dígito verificador. A forma impressa é J-12345678-9. Envie a letra e os dígitos juntos, por exemplo J123456789.
- Tipo de documento societário ou prefixo de registro. Exemplos aceitos: `RIF`. Omita-o para enviar apenas o número oficial.
- O rótulo de status do exemplo ilustra o campo. O registro ao vivo devolve o próprio rótulo, que pode estar no idioma local.
- Envie `documentNumber` e, quando precisar nomear a família do identificador, `documentType`. Esses são os parâmetros de cliente desta rota.
- O JSON de exemplo ilustra os campos acima. Uma chamada ao vivo devolve a ficha do registro para o identificador enviado.

---

## Testes no sandbox

Com a conta em modo sandbox, os mesmos parâmetros exercitam esta rota. A tabela descreve a resposta documentada para cada caso.

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "RIF"`, `documentNumber: "J123456789"` | 200 com nome legal, status, identificador e endereço ou atributos de identidade quando a fonte possui o número. |
| **Sem documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` quando `documentNumber` é omitido. |
| **Número desconhecido** | `documentNumber: "000000000"` | 404 `NotFound` quando o registro não tem ficha para esse número. |

401 quando o token bearer está ausente ou é recusado.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ve/company
```

- Parâmetros de consulta: `documentNumber`, `documentType`
