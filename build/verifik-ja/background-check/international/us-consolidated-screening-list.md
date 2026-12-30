# U.S. Consolidated Screening List（CSL）

> 米国の商務省、国務省、財務省が管理する 12 の連邦輸出管理リストおよび取引制限対象者リストで、個人と企業を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/us-consolidated-screening-list/

### Endpoint

**GET** `https://api.verifik.co/v2/csl`

米国の商務省、国務省、財務省が管理する 12 の連邦輸出管理リストおよび取引制限対象者リストで、個人と企業を照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 企業の正式名称または個人名（例: HUAWEI TECHNOLOGIES）。 |
| `documentNumber` | `string` | Conditional | — | 納税者番号、国の登録番号、または旅券番号。 |
| `documentType` | `string` | No | — | 書類の種類（例: NIT、PAS、EIN）。 |

### Example Query

```json
{
  "fullName": "HUAWEI TECHNOLOGIES"
}
```

### Sample Responses

#### 200 (Target Found on CSL)

```json
{
  "data": {
    "fullName": "HUAWEI TECHNOLOGIES CO., LTD.",
    "foundInCSL": true,
    "totalMatches": 1,
    "details": {
      "sourceList": "BIS Entity List (EL)",
      "entityId": "CSL-83921",
      "name": "Huawei Technologies Co., Ltd.",
      "type": "Entity",
      "programs": [
        "EAR Part 744 Supp. 4"
      ],
      "federalRegisterNotice": "84 FR 22961",
      "standardOrder": "For all items subject to the EAR, see license requirement specifics in 744.11.",
      "addresses": [
        {
          "address": "Bantian, Longgang District",
          "city": "Shenzhen",
          "country": "China"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not on CSL)

```json
{
  "data": {
    "fullName": "ACME LOGISTICS CORP",
    "foundInCSL": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:45:00",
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

> **INFO: 料金・課金モデル**
- **氏名検索（`fullName` 指定）:** ドキュメント情報が併用された場合でも、`world_api_csl`（標準料金 **$0.10**）で課金されます。
- **ドキュメント検索（`fullName` なしで `documentType` + `documentNumber` 指定）:** 公式氏名を取得した後に米国 CSL を照会するため、`world_api_csl_document`（標準料金 **$0.30**、`dynamic_query_premium` として記録）で課金されます。
- **リスト障害時:** 公式 CSL リストの取得・解析に失敗した場合、**HTTP 409（`data_source_unavailable_try_again`）** を返し、**課金は $0**（クレジット消費なし）です。

**Consolidated Screening List（CSL）** は、**U.S. International Trade Administration（ITA）** が商務省、国務省、財務省と協力して管理しています。**12 の輸出審査・貿易制限リスト**を、連邦の単一の情報基盤に統合したものです。

CSL に掲載された相手と取引すると、米国の Export Administration Regulations（EAR）、International Traffic in Arms Regulations（ITAR）、または貿易制裁制度に違反するおそれがあり、重い民事・刑事罰、貨物の差し押さえ、米国の輸出特権の剥奪につながる可能性があります。

---

## 統合された 12 の連邦リスト

Verifik の CSL API は、12 の公式リストすべてを同時に照合します。

| 機関 | リスト名 | 略称 | 規制の目的 |
| :--- | :--- | :--- | :--- |
| **DOC (BIS)** | **Entity List** | `EL` | 品目を大量破壊兵器や軍事的最終用途に転用するおそれがある当事者。 |
| **DOC (BIS)** | **Denied Persons List** | `DPL` | 米国の輸出特権を拒否された個人と団体。 |
| **DOC (BIS)** | **Unverified List** | `UVL` | BIS が最終用途の確認を完了できなかった当事者。 |
| **DOC (BIS)** | **Military End User List** | `MEU` | 特別な輸出許可要件の対象となる軍事エンドユーザー。 |
| **DOS (DDTC)** | **ITAR Debarred** | `DTC` | 防衛装備品・役務の輸出への参加資格を失った団体。 |
| **DOS (ISN)** | **Nonproliferation Sanctions** | `ISN` | 化学・生物兵器またはミサイルの不拡散違反により制裁を受けた対象。 |
| **Treasury (OFAC)** | **Sectoral Sanctions Identifications** | `SSI` | ロシア経済の特定分野（エネルギー、防衛、金融）で活動する対象。 |
| **Treasury (OFAC)** | **Foreign Sanctions Evaders** | `FSE` | シリアとイランに対する制裁の回避を助ける米国外の者。 |
| **Treasury (OFAC)** | **Non-SDN CMIC** | `CMIC` | 中国の軍産複合体に属する防衛・監視技術企業。 |
| **Treasury (OFAC)** | **Non-SDN Palestinian Legislative Council** | `PLC` | ハマスの名簿で選出され、禁止対象となっているパレスチナ立法評議会の議員。 |
| **Treasury (OFAC)** | **CAPTA List** | `CAPTA` | コルレス口座の制限対象となっている外国金融機関。 |
| **Treasury (OFAC)** | **Non-SDN Menu-Based Sanctions** | `NS-MBS` | Executive Order に基づく特定の制裁上の禁止事項。 |

---

## API リファレンス

### ユースケース

- **国際貿易・サプライチェーンのコンプライアンス:** ハードウェア、ソフトウェア、技術の禁止された輸出、移転、積み替えを防ぎます。
- **請負業者・取引先のスクリーニング:** 海外のサプライヤーや販売代理店が、BIS や ITAR の取引禁止命令を受けていないことを確認します。
- **クロスボーダー M&A:** 買収対象の企業が EAR の輸出管理違反を犯していないことを確認します。

---

## サンドボックスでのテスト

| 対象者のクエリ | 期待される結果 |
| :--- | :--- |
| `HUAWEI TECHNOLOGIES` | 掲載団体（`foundInCSL: true`、リスト: `BIS Entity List`）。 |
| `ACME LOGISTICS CORP` | 貿易関連の該当なし（`foundInCSL: false`）。 |

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/csl
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
