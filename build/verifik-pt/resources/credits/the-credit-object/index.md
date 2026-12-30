# O objeto Credit

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/credits/the-credit-object/
### Visão geral

O objeto Credit representa as transações e os saldos de crédito da sua conta Verifik. Ele registra compras, uso e operações administrativas de créditos.

### Atributos

#### `amount`
Tipo: Number
Obrigatório: não

A quantidade de créditos (padrão: 0).

#### `status`
Tipo: String
Obrigatório: não

O status da transação de crédito, com os valores possíveis:

* `approved` - Transação de créditos aprovada
* `pending` - Transação de créditos pendente
* `failed` - Falha na transação de créditos
* `postPaid` - Transação de créditos pós-paga

Default: null.

#### `category`
Tipo: String
Obrigatório: não

A categoria do crédito, com os valores possíveis:

* `purchase` - Transação de compra de créditos
* `usage` - Transação de uso de créditos

Default: usage.

#### `client`
Tipo: string (id de referência)
Obrigatório: não

Referência ao modelo Client, que vincula os créditos a uma conta de cliente específica. Padrão: null.

#### `superAdmin`
Tipo: string (id de referência)
Obrigatório: não

Referência ao modelo SuperAdmin para supervisão administrativa. Padrão: null.

#### `description`
Tipo: String
Obrigatório: não

Descrição da transação de crédito.

#### `transactionId`
Tipo: String
Obrigatório: não

Identificador único da transação de crédito.

#### `paymentMethod`
Tipo: String
Obrigatório: não

Forma de pagamento usada na compra de créditos (por exemplo, "credit_card", "bank_transfer").

#### `currency`
Tipo: String
Obrigatório: não

Código da moeda da transação (por exemplo, "USD", "EUR").

#### `exchangeRate`
Tipo: Number
Obrigatório: não

Taxa de câmbio aplicada à transação.

#### `createdAt`
Tipo: Date
Obrigatório: sim

Data e hora de criação do registro de crédito.

#### `updatedAt`
Tipo: Date
Obrigatório: sim

Data e hora da última atualização do registro de crédito.

### Objeto de exemplo
```json
{
  "_id": "credit_123456789",
  "amount": 1000,
  "status": "approved",
  "category": "purchase",
  "client": "client_123456789",
  "superAdmin": "admin_123456789",
  "description": "Credit purchase for API usage",
  "transactionId": "txn_123456789",
  "paymentMethod": "credit_card",
  "currency": "USD",
  "exchangeRate": 1.0,
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
