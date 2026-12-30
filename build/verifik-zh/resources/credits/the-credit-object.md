# Credit 对象

> Canonical docs: https://docs.verifik.co/verifik-zh/resources/credits/the-credit-object/
### 概述

Credit 对象表示您 Verifik 账户中的额度交易和余额。该对象跟踪额度的购买、使用和管理操作。

### 属性

#### `amount`
类型：Number
必填：否

额度数量（默认值：0）。

#### `status`
类型：String
必填：否

额度交易的状态，可能的值为：

* `approved` - 额度交易已批准
* `pending` - 额度交易待处理
* `failed` - 额度交易失败
* `postPaid` - 后付费额度交易

Default: null.

#### `category`
类型：String
必填：否

额度的类别，可能的值为：

* `purchase` - 额度购买交易
* `usage` - 额度使用交易

Default: usage.

#### `client`
类型：string（引用 ID）
必填：否

对 Client 模型的引用，将额度关联到特定的客户端账户。默认值：null。

#### `superAdmin`
类型：string（引用 ID）
必填：否

对 SuperAdmin 模型的引用，用于管理监督。默认值：null。

#### `description`
类型：String
必填：否

额度交易的描述。

#### `transactionId`
类型：String
必填：否

额度交易的唯一标识符。

#### `paymentMethod`
类型：String
必填：否

购买额度所用的付款方式（例如 "credit_card"、"bank_transfer"）。

#### `currency`
类型：String
必填：否

交易的货币代码（例如 "USD"、"EUR"）。

#### `exchangeRate`
类型：Number
必填：否

交易适用的汇率。

#### `createdAt`
类型：Date
必填：是

额度记录的创建时间。

#### `updatedAt`
类型：Date
必填：是

额度记录的最后更新时间。

### 对象示例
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
