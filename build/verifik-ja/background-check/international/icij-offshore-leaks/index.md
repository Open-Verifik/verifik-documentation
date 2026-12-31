# ICIJ Offshore Leaks データベース

> Panama Papers、Pandora Papers、Paradise Papers で、最終的な実質的支配者、秘密のオフショアペーパーカンパニー、取締役、信託を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/icij-offshore-leaks/

### Endpoint

**GET** `https://api.verifik.co/v2/offshore-leaks`

Panama Papers、Pandora Papers、Paradise Papers で、最終的な実質的支配者、秘密のオフショアペーパーカンパニー、取締役、信託を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 個人名（役員、株主、受益者）またはオフショア法人の名称（例: MOSSACK FONSECA）。 |
| `documentNumber` | `string` | Conditional | — | 納税者識別番号または国の登録 ID。 |
| `documentType` | `string` | No | — | 書類の種類（例: NIT、CC、PAS）。 |

### Example Query

```json
{
  "fullName": "MOSSACK FONSECA"
}
```

### Sample Responses

#### 200 (Offshore Links Detected)

```json
{
  "data": {
    "fullName": "MOSSACK FONSECA & CO.",
    "foundInOffshoreLeaks": true,
    "totalMatches": 1,
    "details": [
      {
        "entityName": "MOSSACK FONSECA & CO. (BVI) LTD.",
        "sourceLeak": "Panama Papers",
        "role": "Intermediary / Corporate Service Provider",
        "jurisdiction": "British Virgin Islands",
        "linkedTo": "Over 14,000 offshore entities registered in Tortola and Panama",
        "serviceProvider": "Mossack Fonseca",
        "status": "Active / Historical records",
        "nodeId": "10000001"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Offshore Records)

```json
{
  "data": {
    "fullName": "BOGOTA LOGISTICS S.A.S.",
    "foundInOffshoreLeaks": false,
    "totalMatches": 0,
    "details": []
  },
  "signature": {
    "dateTime": "2026-10-30 21:10:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

守秘性の高いオフショア法域に隠された**最終的な実質的支配者（UBO）** と不透明な企業構造を明らかにすることは、EU の第 5 次・第 6 次 AML 指令、FinCEN の Corporate Transparency Act、国際的な税務透明性基準（FATCA / CRS）における規制要件です。

**International Consortium of Investigative Journalists（ICIJ）の Offshore Leaks Database** は、画期的な調査報道で流出した **800,000 以上のオフショア企業、財団、信託、仲介者**を収録しています。

- **Panama Papers** (Mossack Fonseca)
- **Pandora Papers**（オフショア法人サービス提供会社 14 社）
- **Paradise Papers**（Appleby と Asiaciti Trust）
- **Offshore Leaks と Bahamas Leaks**
- **FinCEN Files**

---

## API リファレンス

### ユースケース

- **最終的な実質的支配者（UBO）の特定:** 企業の階層をたどり、無記名株式や名義上の取締役の背後にいる真の実質的支配者を突き止めます。
- **タックスヘイブン・ペーパーカンパニーの把握:** 英領バージン諸島（BVI）、パナマ、バハマ、サモア、キプロスにある未申告のオフショア口座や資産を発見します。
- **強化されたデューデリジェンス（EDD）:** 租税回避の調査に関連する政治家、企業経営者、取引相手を特定します。

---

## サンドボックスでのテスト

| 対象者のクエリ | 期待される結果 |
| :--- | :--- |
| `MOSSACK FONSECA` | オフショア仲介者の記録あり（`foundInOffshoreLeaks: true`、Panama Papers）。 |
| `BOGOTA LOGISTICS` | 該当なし（`foundInOffshoreLeaks: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/offshore-leaks
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
