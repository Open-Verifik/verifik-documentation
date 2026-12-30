# Credit 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/credits/the-credit-object/
### 개요

Credit 객체는 Verifik 계정의 크레딧 거래와 잔액을 나타냅니다. 크레딧 구매, 사용, 관리 작업을 추적합니다.

### 속성

#### `amount`
유형: Number
필수: 아니요

크레딧 수량입니다(기본값: 0).

#### `status`
유형: String
필수: 아니요

크레딧 거래의 상태입니다. 가능한 값:

* `approved` - 크레딧 거래 승인됨
* `pending` - 크레딧 거래 대기 중
* `failed` - 크레딧 거래 실패
* `postPaid` - 후불 크레딧 거래

Default: null.

#### `category`
유형: String
필수: 아니요

크레딧의 카테고리입니다. 가능한 값:

* `purchase` - 크레딧 구매 거래
* `usage` - 크레딧 사용 거래

Default: usage.

#### `client`
유형: string (참조 ID)
필수: 아니요

크레딧을 특정 클라이언트 계정과 연결하는 Client 모델에 대한 참조입니다. 기본값: null.

#### `superAdmin`
유형: string (참조 ID)
필수: 아니요

관리 감독을 위한 SuperAdmin 모델에 대한 참조입니다. 기본값: null.

#### `description`
유형: String
필수: 아니요

크레딧 거래에 대한 설명입니다.

#### `transactionId`
유형: String
필수: 아니요

크레딧 거래의 고유 식별자입니다.

#### `paymentMethod`
유형: String
필수: 아니요

크레딧 구매에 사용된 결제 수단입니다(예: "credit_card", "bank_transfer").

#### `currency`
유형: String
필수: 아니요

거래의 통화 코드입니다(예: "USD", "EUR").

#### `exchangeRate`
유형: Number
필수: 아니요

거래에 적용된 환율입니다.

#### `createdAt`
유형: Date
필수: 예

크레딧 레코드가 생성된 시각입니다.

#### `updatedAt`
유형: Date
필수: 예

크레딧 레코드가 마지막으로 업데이트된 시각입니다.

### 객체 예시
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
