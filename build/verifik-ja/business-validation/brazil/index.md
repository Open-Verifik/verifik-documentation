# ブラジルの法人検証

> Verifik の KYB API でブラジル企業を CNPJ により公式登記と照合し、数秒で検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/company`

ブラジル法人を公式の CNPJ 登記と照合します。documentType=CNPJ と、区切りなしの 14 桁の documentNumber を送ります。典型的なフィールドには登記上の状況、住所、法人格、主・従たる経済活動などが含まれます。KYB、取引先デューデリジェンス、コンプライアンス プログラムに利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: CNPJ。 |
| `documentNumber` | `string` | Yes | — | 区切りなしの 14 桁 CNPJ。 Example: `09159197000180`. |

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

Verifik の法人検証 API は、公的データを用いてブラジルの企業を認証します。KYB（Know Your Business）の効率化、不正防止、規制対応を支援します。

企業、パートナー、ベンダーの適法性を迅速・安全に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

公式記録と接続し、次を検証します。

- **企業名と CNPJ 番号**: *Cadastro Nacional da Pessoa Jurídica*（CNPJ）に対応します。
- **企業情報**: 商号、法人格、開設日、ステータス、住所などを返します。
- **経済活動**: 主たる付帯の業種コードと説明を提供します。
- **企業の一致**: 企業情報が CNPJ 番号と一致するかを確認します。

## API リファレンス

### メモ

- `documentNumber` は区切りなしの 14 桁である必要があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/br/company
```

- Query params: `documentType`, `documentNumber`
