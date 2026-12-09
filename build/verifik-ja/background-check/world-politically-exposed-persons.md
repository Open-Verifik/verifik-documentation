# グローバル — 政治的要人（PEP）照会

> FATF 勧告 12 に基づき、統合グローバル政治的要人名簿を氏名または文書番号で照会します。公職終了後 5 年の照合期間を含みます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/world-politically-exposed-persons/

**旅券またはその他の文書番号**（`documentNumber`）または**法的氏名**（`fullName`）で `GET /v2/world/pep` を照会します。同じ処理は `GET /v2/world/politically-exposed-persons` でも応答します。国内・外国の政治的要人について **FATF 勧告 12** に従い、公職終了後 **5 年の照合期間**を保持します。

- **根拠:** FATF / GAFI Recommendation 12 (Politically Exposed Persons — Foreign & Domestic PEPs)
- **当局:** Financial Action Task Force (FATF / GAFI) / OpenSanctions Global PEP Registry
- **主な情報源:** OpenSanctions Global Politically Exposed Persons (PEPs) Consolidated Dataset & Wikidata Officeholders（`https://data.opensanctions.org/datasets/latest/peps/targets.simple.csv`）

- 対象国に単一国 PEP エンドポイントがない場合の越境オンボーディング。
- 任意の `country`（ISO 3166-1 alpha-2）でグローバル名簿を一国に限定。
- 外国 PEP の強化デューデリジェンスと定期再照会。

---

## API リファレンス

### エンドポイント

```http
GET https://api.verifik.co/v2/world/pep
```

成功時の応答には `country`、`jurisdiction`、`documentType`、`documentNumber`、`fullName`、`isPEP`、`isActivePep`、`isFormerPep`、`totalMatches`、`matchCount`、`categories`、`includeFormer`、`lookbackYears`（5）、`matches`、`checkedSources`、`regulation`、`dateTime` が含まれます。各一致には `position`、`entity`、`category`、`categoryDescription`、`status`（`ACTIVE` または `FORMER_PEP`）、`source`、`sourceUrl` があります。ルートの判定フラグは `isPEP` です。各一致は `isPep` を使います。PEP でない場合も HTTP 200 で、`isPEP` は false、`totalMatches` は 0 です。

### ヘッダー

| 名前 | 値 |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <your_token>` |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | 条件付き | パスポート番号。3〜40 文字。`fullName` を省略する場合は必須。別名: `id`、`dni`、`cedula`。例: `WORLD-PEP-Q22686`。 |
| `fullName` | string | 条件付き | 法的氏名。3〜160 文字。`documentNumber` を省略する場合は必須。別名: `name`。例: `URSULA GERTRUD VON DER LEYEN`。 |
| `documentType` | string | いいえ | 文書種別。2〜20 文字。既定値は `PASSPORT` で、応答にそのまま返ります。 |
| `includeFormer` | boolean | いいえ | 5 年の照合期間内に任期が終わった公職者を含めます。既定値は `true` です。`false` を渡すと `ACTIVE` の役職だけが残ります。元公職だけの一致は `isPEP` が false になり、`matches` は空配列です。 |
| `country` | string | いいえ | 任意の ISO 3166-1 alpha-2 国コード。2〜10 文字（例: `PL`）。省略すると統合グローバル名簿を検索します。 |

---

## PEP 区分

各一致は役職名から次のいずれかに分類されます。

| 区分 | 説明 |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | 国家元首、政府の長、または内閣の執行権限 |
| `SENIOR_EXECUTIVE` | 行政府の高官または閣僚 |
| `LEGISLATIVE` | 国会または立法議会の議員 |
| `JUDICIAL_OR_OVERSIGHT` | 上級の司法、憲法、または最高監査機関 |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | 上級の外交、軍事、または中央銀行の職員 |
| `PUBLIC_OFFICIAL_PEP` | FATF 勧告 12 に基づく政治的要人 |

---

### リクエスト

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/world/pep",
  params: {
    documentType: "PASSPORT",
    documentNumber: "WORLD-PEP-Q22686",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/world/pep"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "PASSPORT",
    "documentNumber": "WORLD-PEP-Q22686",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/world/pep?documentType=PASSPORT&documentNumber=WORLD-PEP-Q22686&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### レスポンス

#### 200 (PEP 一致)

```json
{
  "data": {
    "country": "WORLD",
    "jurisdiction": "Otros países (Global PEP)",
    "documentType": "PASSPORT",
    "documentNumber": "WORLD-PEP-Q22686",
    "fullName": "URSULA GERTRUD VON DER LEYEN",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-world-active",
        "fullName": "URSULA GERTRUD VON DER LEYEN",
        "aliases": [],
        "country": "WORLD",
        "countries": [
          "WORLD"
        ],
        "documentNumber": "WORLD-PEP-Q22686",
        "birthDate": null,
        "position": "PRESIDENT OF THE EUROPEAN COMMISSION",
        "entity": "EUROPEAN COMMISSION / INTERNATIONAL PEP REGISTRY",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2019-12-01",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "OpenSanctions Global Politically Exposed Persons (PEPs) Consolidated Dataset & Wikidata Officeholders",
        "sourceUrl": "https://data.opensanctions.org/datasets/latest/peps/targets.simple.csv"
      }
    ],
    "checkedSources": [
      "OPENSANCTIONS_GLOBAL_PEPS",
      "WIKIDATA_PUBLIC_OFFICEHOLDERS",
      "EVERY_POLITICIAN_ARCHIVE"
    ],
    "regulation": {
      "framework": "FATF / GAFI Recommendation 12 (Politically Exposed Persons — Foreign & Domestic PEPs)",
      "lookbackYears": 5,
      "authority": "Financial Action Task Force (FATF / GAFI) / OpenSanctions Global PEP Registry"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (非該当)

```json
{
  "data": {
    "country": "WORLD",
    "jurisdiction": "Otros países (Global PEP)",
    "documentType": "PASSPORT",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "OPENSANCTIONS_GLOBAL_PEPS",
      "WIKIDATA_PUBLIC_OFFICEHOLDERS",
      "EVERY_POLITICIAN_ARCHIVE"
    ],
    "regulation": {
      "framework": "FATF / GAFI Recommendation 12 (Politically Exposed Persons — Foreign & Domestic PEPs)",
      "lookbackYears": 5,
      "authority": "Financial Action Task Force (FATF / GAFI) / OpenSanctions Global PEP Registry"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (サンドボックス未検出)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (パラメータ不足)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

---

## サンドボックス照会

アカウントがサンドボックスモードのとき、次の値は決定的です。

| 文書番号 | 氏名 | includeFormer | 結果 |
| :--- | :--- | :--- | :--- |
| `WORLD-PEP-Q22686` | `URSULA GERTRUD VON DER LEYEN` | `true` | 現職 PEP（`isPEP` true、区分 `HEAD_OF_STATE_OR_GOVERNMENT`） |
| `10000001` | `URSULA GERTRUD VON DER LEYEN` | `true` | 現職 PEP（文書 `10000001` と同じフィクスチャ） |
| `10000002` | `PEP FORMER MINISTER` | `true` | `includeFormer` が true のときの元 PEP（`isFormerPep` true） |
| `10000002` | `PEP FORMER MINISTER` | `false` | `includeFormer` が false のときの非該当 |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | 非 PEP（`isPEP` false、`totalMatches` 0） |
| `99999404` | `—` | `true` | 404 `NotFound`（サンドボックスプローブのみ） |

---

### 備考

- `documentNumber` または `fullName` を送ります。文書の別名は `id`、`dni`、`cedula`、氏名の別名は `name` です。いずれも無い場合、API は 409 `MissingParameter` とメッセージ `Either documentNumber or fullName must be provided.` を返します。
- `includeFormer` の既定値は true です。5 年以内の元公職は `status` が `FORMER_PEP`、`isFormerPep` が true、`isPEP` が true で返ります。`false` はその行を除き、現職だけを残します。
- `documentType` の既定値は `PASSPORT` です。応答の `jurisdiction` はレジストリラベル `Otros países (Global PEP)` です。`regulation.lookbackYears` は 5 です。
- サンドボックスの現職一致: 文書 `WORLD-PEP-Q22686` または氏名 `URSULA GERTRUD VON DER LEYEN`、および文書 `10000001`。元公職: 文書 `10000002`、または `PEP FORMER`、`EX MINISTRO`、`FORMER MINISTER` を含む氏名。非該当: 文書 `55555555` と氏名 `JUAN CARLOS CIUDADANO NO PEP`。`99999404` を含む文書番号、または `NOTFOUND` を含む氏名はサンドボックスで 404 です。本番の不一致は 404 ではなく、`isPEP` が false の HTTP 200 です。
- 国別エンドポイントは `/v2/` と ISO コードと `/politically-exposed-persons` を使います。このグローバル経路はそれらのページを置き換えません。このグローバル検索を絞るときだけ `country` を送ります。
- `checkedSources` はこの管轄で照会したレジストリキーです。`regulation.framework` と `regulation.authority` は結果とともに返る AML の根拠です。
