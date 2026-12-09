# 巴西企业核验

> 使用 Verifik KYB API，通过 CNPJ 将巴西企业与官方登记数据比对并完成核验。
> Canonical docs: https://docs.verifik.co/verifik-zh/business-validation/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/company`

将巴西法人实体与官方 CNPJ 登记比对。请发送 documentType=CNPJ 以及不含分隔符的 14 位 documentNumber。典型字段包括登记状态、地址、法人性质及主要与次要经济活动。适用于 KYB、供应商尽职调查与合规项目。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 证件类型。允许值：CNPJ。 |
| `documentNumber` | `string` | Yes | — | 不含分隔符的 14 位 CNPJ。 Example: `09159197000180`. |

### Example Query

```json
{
  "documentType": "CNPJ",
  "documentNumber": "09159197000180"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": {
      "city": "CAMPINAS",
      "complement": "KM 98",
      "district": "JARDIM EULINA",
      "state": "SP",
      "street": "ROD ANHANGUERA KM 98",
      "zipCode": "SN"
    },
    "businessName": "ROBERT BOSCH LIMITADA",
    "documentNumber": "45990181000189",
    "documentType": "CNPJ",
    "legalNature": "206-2 - Sociedade Empresária Limitada",
    "mainActivity": [
      {
        "code": "29.41-7-00",
        "description": "Fabricação de peças e acessórios para o sistema motor de veículos automotores"
      }
    ],
    "openingDate": "21/07/1966",
    "secondaryActivities": [
      {
        "code": "18.30-0-03",
        "description": "Reprodução de software em qualquer suporte"
      },
      {
        "code": "23.99-1-02",
        "description": "Fabricação de abrasivos"
      },
      {
        "code": "25.39-0-02",
        "description": "Serviços de tratamento e revestimento em metais"
      },
      {
        "code": "26.10-8-00",
        "description": "Fabricação de componentes eletrônicos"
      },
      {
        "code": "26.40-0-00",
        "description": "Fabricação de aparelhos de recepção, reprodução, gravação e amplificação de áudio e vídeo"
      },
      {
        "code": "82.99-7-99",
        "description": "Outras atividades de serviços prestados principalmente às empresas não especificadas anteriormente"
      },
      {
        "code": "85.99-6-04",
        "description": "Treinamento em desenvolvimento profissional e gerencial"
      }
    ],
    "status": "ATIVA",
    "taxId": "45.990.181/0001-89",
    "tradeName": "",
    "type": "MATRIZ"
  },
  "signature": {
    "dateTime": "October 10, 2025 11:02 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "2EM87"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Verifik 企业核验 API 使用官方政府数据认证巴西企业，旨在简化 KYB、防范欺诈并满足合规要求。

## 本 API 核验什么？

连接官方登记数据以核验：

- **企业名称与 CNPJ 号码**：支持 *Cadastro Nacional da Pessoa Jurídica*（CNPJ）。
- **企业信息**：返回商号、法人性质、成立日期、状态与地址。
- **经济活动**：提供主要与次要行业代码及描述。
- **一致性**：企业信息与 CNPJ 号码是否一致。

## API 参考

### 备注

- `documentNumber` 必须为不含分隔符的 14 位数字。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/br/company
```

- Query params: `documentType`, `documentNumber`
