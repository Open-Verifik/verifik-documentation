# 米国国務省のテロ指定

> 米国 Department of State の Foreign Terrorist Organizations（FTO）、Terrorist Exclusion List（TEL）、および Executive Order 13224 の指定対象と照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/us-state-terrorists/

### Endpoint

**GET** `https://api.verifik.co/v2/us-terrorists`

米国 Department of State の Foreign Terrorist Organizations（FTO）、Terrorist Exclusion List（TEL）、および Executive Order 13224 の指定対象と照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 団体、グループ、または個人構成員の正式名称（例: AL-QA'IDA）。 Example: `AL-QAIDA`. |
| `documentNumber` | `string` | Conditional | — | 旅券番号または国の登録番号。 |
| `documentType` | `string` | No | — | 書類の種類（例: PAS、CC）。 |

### Example Query

```json
{
  "fullName": "AL-QAIDA"
}
```

### Sample Responses

#### 200 (Designation Detected)

```json
{
  "data": {
    "fullName": "AL-QA'IDA",
    "foundInUSTerrorists": true,
    "totalMatches": 1,
    "details": {
      "name": "Al-Qa'ida",
      "type": "Organization",
      "designationTypes": [
        "Foreign Terrorist Organization (FTO)",
        "Specially Designated Global Terrorist (SDGT)",
        "Terrorist Exclusion List (TEL)"
      ],
      "aliases": [
        "The Base",
        "Islamic Army",
        "Qa'idat al-Jihad",
        "AQ"
      ],
      "legalBasis": "INA Section 219 / E.O. 13224",
      "designationDate": "1999-10-08",
      "remarks": "Designated for transnational terrorist acts and extremist militancy."
    }
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Not Designated)

```json
{
  "data": {
    "fullName": "GLOBAL TRADING LLC",
    "foundInUSTerrorists": false,
    "totalMatches": 0,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-10-30 20:55:00",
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

**U.S. Department of State** は、Department of Justice および Department of the Treasury と連携し、次の法的権限に基づいて、国際テロに関与する個人、グループ、慈善団体を指定します。

1. **Foreign Terrorist Organizations（FTO）**: **Immigration and Nationality Act（INA）第 219 条**に基づいて指定されます。連邦法（18 U.S.C. § 2339B）により、何人も FTO に対し、それと知りながら物的支援や資源を提供することは違法です。
2. **Specially Designated Global Terrorists（SDGT）**: **Executive Order 13224** に基づいて指定され、米国の管轄下にあるすべての財産と財産上の権益が凍結されます。
3. **Terrorist Exclusion List（TEL）**: **USA PATRIOT Act** 第 411 条に基づいて作成され、関係者の米国への入国を禁止します。

---

## API リファレンス

### ユースケース

- **法定の CFT コンプライアンス:** 連邦のテロ資金供与対策義務を果たし、18 U.S.C. § 2339B に基づく重い刑事責任を回避します。
- **クロスボーダー決済・送金:** 指定されたテロネットワーク、フロント組織、不正な慈善団体への違法な資金の流れを遮断します。
- **防衛・航空宇宙・海運:** 物流や船舶のチャーターで、指定組織に貨物スペースを貸し出さないようにします。

---

## サンドボックスでのテスト

| 対象者のクエリ | 期待される結果 |
| :--- | :--- |
| `AL-QAIDA` | テロ組織に一致（`foundInUSTerrorists: true`、FTO / SDGT）。 |
| `GLOBAL TRADING LLC` | 該当なし（`foundInUSTerrorists: false`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/us-terrorists
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`
