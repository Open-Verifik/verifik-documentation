# União Europeia — Validação de VAT no VIES

> Valide em tempo real números de IVA da União Europeia no sistema oficial europeu de intercâmbio de informações sobre o IVA (VIES).
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/european-union-vies-vat/

### Endpoint

**GET** `https://api.verifik.co/v2/eu/vat`

Consulte o registro oficial das autoridades fiscais europeias para confirmar a validade e o registro ativo de um número de IVA da UE.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | Código ISO de duas letras do país membro (por exemplo, IE, FR, ES, DE, IT, NL, XI). |
| `vatNumber` | `string` | Yes | — | Número de identificação do IVA sem o prefixo do código do país (ex.: 6388047V). |

### Example Query

```json
{
  "countryCode": "IE",
  "vatNumber": "6388047V"
}
```

### Sample Responses

#### 200 (Active VAT Number)

```json
{
  "data": {
    "valid": true,
    "countryCode": "IE",
    "vatNumber": "6388047V",
    "fullVatNumber": "IE6388047V",
    "businessName": "GOOGLE IRELAND LIMITED",
    "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
    "status": "ACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid / Inactive VAT Number)

```json
{
  "data": {
    "valid": false,
    "countryCode": "IE",
    "vatNumber": "0000000X",
    "fullVatNumber": "IE0000000X",
    "businessName": null,
    "address": null,
    "status": "INACTIVE"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "InvalidParameter",
  "message": "countryCode must be a valid 2-letter ISO EU country code (e.g., IE, FR, ES, DE, IT)."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official European authority service is temporarily unavailable. Please retry shortly."
}
```

A **API de validação de IVA VIES da União Europeia** oferece verificação em tempo real de números de imposto sobre valor agregado (IVA) de empresas registradas nos 27 Estados-membros da União Europeia e na Irlanda do Norte (`XI`).

Ao consultar o sistema oficial europeu de intercâmbio de informações sobre o IVA, este endpoint confirma se um número de IVA está legalmente ativo, verifica nomes comerciais registrados e obtém endereços empresariais padronizados para apoiar o faturamento B2B intracomunitário, a conformidade Know Your Business (KYB) e a prevenção de fraudes fiscais.

---

## Referência da API

### Notas

- **Isenção fiscal intracomunitária:** validar o registro de IVA pela autoridade europeia oficial é obrigatório para aplicar a autoliquidação com IVA de 0% em transações internacionais entre Estados-membros da UE.
- **Tratamento do prefixo do país:** informe `countryCode` como código ISO (ex.: `IE`) e `vatNumber` sem o prefixo do país (ex.: `6388047V`). A API monta `fullVatNumber` automaticamente.
- **Protocolo da Irlanda do Norte:** empresas da Irlanda do Norte que comercializam bens no âmbito do Mercado Único da UE usam o código territorial especial `XI`.
- **Proteções nacionais de dados:** em alguns Estados-membros (como Alemanha ou Espanha), a autoridade pode não divulgar publicamente nomes e endereços de empresas, a menos que haja um consentimento bilateral específico registrado.

---

## Testes no sandbox

Use os seguintes parâmetros de teste no modo Sandbox para simular cada cenário de resposta sem consumir créditos de produção:

| Cenário | Parâmetros a enviar | Status HTTP e resultado esperados |
| :--- | :--- | :--- |
| **VAT ativo da UE (Irlanda)** | `countryCode: "IE"`, `vatNumber: "6388047V"` | `200 OK` — `valid: true`, `businessName: "GOOGLE IRELAND LIMITED"`, `fullVatNumber: "IE6388047V"` |
| **VAT ativo da UE (França)** | `countryCode: "FR"`, `vatNumber: "81775670417"` | `200 OK` — `valid: true`, `businessName: "SE LVMH MOET HENNESSY LOUIS VUITTON"`, `fullVatNumber: "FR81775670417"` |
| **Não encontrado / IVA inválido** | `countryCode: "IE"`, `vatNumber: "999999999"` | `404 Not Found` — `code: "NotFound"`, registro de IVA não encontrado |
| **Parâmetros ausentes / inválidos** | Omita `countryCode` ou `vatNumber` | `409 Conflict` — `code: "MissingParameter"` |

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/eu/vat
```

- Parâmetros de consulta: `countryCode`, `vatNumber`
