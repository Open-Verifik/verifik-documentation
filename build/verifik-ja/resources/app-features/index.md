# Smart-Agent App Features カタログ

> Verifik の App Features カタログ、エンドポイント定義、動的なパラメータ依存関係、料金、実行モードに関する総合ガイド。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-features/

> **INFO: カタログエンジン**
App Features は、Verifik プラットフォームを構成する最小単位です。本人確認、身元調査、車両登録、企業確認、生体認証のすべての確認エンドポイントが **App Feature** として登録され、[ai.verifik.co/postman](https://ai.verifik.co/postman) の **Smart-Agent** における入力検証、料金、動的な UI 表示を制御します。

Verifik のエコシステムでは、**App Feature** が特定の確認サービスの仕様と実行時の動作を定義します。検証ルール、UI フォーム、パラメータ定義をクライアントアプリケーションにハードコードする代わりに、Verifik がカタログをプログラムから利用できる形で公開します。

クライアント、連携システム、Smart-Agent のウェブプラットフォームは、App Features を動的に取得し、フォームフィールドの表示、送信前のペイロード検証、クレジットコストの計算、適切なサービスエンドポイントへのリクエストの振り分けを行います。

---

## AppFeature スキーマの構造

各 App Feature レコードには、ライフサイクル、実行パイプライン、入力スキーマを決定する豊富な構造メタデータが含まれます。

```json
{
  "_id": "64e3f190bc1e92001a123456",
  "code": "co_citizen",
  "name": "Colombia - Citizen Identity Validation",
  "nameES": "Colombia - Validación de Cédula de Ciudadanía",
  "description": "Validates official identification credentials against national civil registries.",
  "descriptionES": "Valida documentos de identidad oficiales contra registros civiles nacionales.",
  "country": "CO",
  "baseCategory": "identity",
  "group": "smartCheck",
  "url": "v2/colombia/citizen",
  "price": 0.15,
  "smartCheckPrice": 0.15,
  "feeType": "fixed",
  "dependencies": [
    {
      "name": "documentType",
      "label": "Document Type",
      "labelES": "Tipo de Documento",
      "type": "string",
      "required": true,
      "enum": ["CC", "TI", "CE"],
      "default": "CC"
    },
    {
      "name": "documentNumber",
      "label": "Document Number",
      "labelES": "Número de Documento",
      "type": "string",
      "required": true,
      "regex": "^[0-9]{6,12}$",
      "placeholder": "e.g. 1234567890"
    }
  ]
}
```

### 主要なスキーマフィールド

| フィールド | 型 | 説明 |
|---|---|---|
| `code` | `string` | 機能を一意に識別する英数字の識別子（例: `co_citizen`、`world_api_dea`、`mx_curp`）。 |
| `name` / `nameES` | `string` | カタログやダッシュボードに表示される、英語とスペイン語のわかりやすいタイトル。 |
| `description` / `descriptionES` | `string` | 確認の範囲と想定される出力の詳しい説明。 |
| `country` | `string` | ISO 3166-1 alpha-2 の国コード（例: `CO`、`US`、`MX`、`BR`、`CL`）、または国際的な監視リストの場合は `ALL`。 |
| `baseCategory` | `string` | 領域の分類: `identity`、`background-check`、`vehicle`、`business`、`financial`、`biometrics`。 |
| `group` | `string` | 実行モード: `apiRequest`（直接の REST エンドポイント）、`smartCheck`（対話型 UI サービス）、`biometrics`。 |
| `url` | `string` | 対応する REST API 実行エンドポイントの相対パス。 |
| `price` / `smartCheckPrice` | `number` | 成功した照会 1 件あたりのクレジット消費量。 |
| `feeType` | `string` | 課金モデル（`fixed`、`hybrid`、`tiered`）。 |
| `dependencies` | `Array` | フォーム生成と入力検証に使用される、構造化されたパラメータ定義。 |

---

## 依存関係の仕組み

`dependencies` 配列を使うと、エンドポイントごとに専用コードを書かずに、自動検証を備えた動的なインターフェースを構築できます。

### 依存関係オブジェクトのプロパティ
- `name`: リクエスト本文またはクエリ文字列で渡す、正確なパラメータキー。
- `label` と `labelES`: 入力フィールドの表示に使うローカライズ済みラベル。
- `type`: データ型（`string`、`number`、`boolean`、`date`、`file`、`select`）。
- `required`: フィールドが必須かどうかを示すブール値。
- `enum`: ドロップダウンや選択入力で受け付けるスカラー値の一覧。
- `regex`: クライアント側とサーバー側の検証に使う正規表現の文字列。
- `requiredWhen`: 条件付きロジックのルール（例: フィールド $X$ の値が `"CE"` の場合にのみ、フィールド $Y$ が必須）。
- `placeholder`: ユーザーに表示される入力例。

---

## Smart-Agent での動的 UI 生成

Smart-Agent（[ai.verifik.co/chat](https://ai.verifik.co/chat)）は、App Features カタログを使ってコード不要の確認ワークフローを提供します。

1. **カタログの閲覧**: ユーザーは国、カテゴリー、料金でサービスを探せます。
2. **フォームの生成**: サービスを選択すると、Smart-Agent の UI が `dependencies` 配列に基づいて入力欄を動的に構成し、適切な正規表現バリデーターとドロップダウンを設定します。
3. **SmartBatch の CSV 生成**: 一括処理用の CSV テンプレートを準備する際、`dependencies` スキーマが必要なヘッダー列と検証条件を自動的に定義します。

---

## API による App Features カタログの照会

公開エンドポイントと認証付きエンドポイントを使って、利用可能な機能、料金、必須パラメータをプログラムから確認できます。

### 1. 公開されているすべての機能を一覧表示
有効な確認機能の全カタログを取得します。

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features?country=CO&category=identity" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
const axios = require('axios');

async function fetchCatalog() {
  try {
    const response = await axios.get('https://api.verifik.co/v2/public/app-features', {
      params: { country: 'CO', category: 'identity' }
    });
    console.log(`Found ${response.data.data.length} services:`);
    response.data.data.forEach(feature => {
      console.log(`- [${feature.code}] ${feature.name} (${feature.url})`);
    });
  } catch (error) {
    console.error('Error fetching catalog:', error.message);
  }
}

fetchCatalog();
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/public/app-features"
params = {"country": "CO", "category": "identity"}

response = requests.get(url, params=params)
data = response.json()

for feature in data.get("data", []):
    print(f"- [{feature.get('code')}] {feature.get('name')} -> {feature.get('url')}")
```

### 2. 特定の App Feature を確認
1 つのサービスコードに必要な依存関係を正確に取得します。

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. 組織が契約している機能を一覧表示
個別に合意したクレジット料金を含め、API トークンで有効な機能の一覧を取得します。

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. 対応国を一覧表示
カタログで現在対応しているすべての国の一覧を取得します。

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## 機能のメタデータからエンドポイントを呼び出す

アプリケーションが App Feature の定義を確認したら、サービスを動的に実行できます。

```javascript
const axios = require('axios');

async function executeDynamicFeature(featureCode, inputValues, userJwt) {
  // 1. Get feature metadata
  const metaRes = await axios.get(`https://api.verifik.co/v2/public/app-features/${featureCode}`);
  const feature = metaRes.data.data;

  // 2. Validate required dependencies
  for (const dep of feature.dependencies) {
    if (dep.required && !inputValues[dep.name]) {
      throw new Error(`Missing mandatory parameter: ${dep.name}`);
    }
  }

  // 3. Dispatch execution to target URL
  const executionRes = await axios.post(
    `https://api.verifik.co/${feature.url}`,
    inputValues,
    {
      headers: {
        'Authorization': `Bearer ${userJwt}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return executionRes.data;
}
```

---

## ベストプラクティス

1. **カタログのレスポンスをキャッシュする**: App Feature の定義はめったに変わりません。パフォーマンスを最適化するため、レスポンスをメモリまたは Redis に最長 1 時間キャッシュしてください。
2. **正規表現の制約を活用する**: クライアントのフォームで `dep.regex` を使うと、API にリクエストを送る前に、入力中の内容へ即座にフィードバックできます。
3. **クレジットコストに配慮する**: `price` または `smartCheckPrice` を確認し、確定前にエンドユーザーへクレジットの消費量を通知してください。
