# ネガティブ報道・ニュースのスクリーニング

> AML/CFT コンプライアンスのためのリアルタイムなネガティブ報道スクリーニング。対象者を金融犯罪や汚職に関するニュースフィードと照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/adverse-media-google-rss/

### Endpoint

**GET** `https://api.verifik.co/v2/co/media/adverse`

*世界各地域のニュース検索ルート:* GET https://api.verifik.co/v2/media/google-rss

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 個人の氏名または登録済みの商号。documentNumber を省略する場合は必須です。 Example: `PEDRO PABLO RAMIREZ GOMEZ`. |
| `documentNumber` | `string` | Conditional | — | 国民識別番号（CC、NIT、CE）。指定すると、照会の前に API が国の登録簿から公式の氏名を自動的に取得します。 |
| `documentType` | `string` | No | — | 書類の種類: CC（デフォルト）、NIT、CE、PAS。 |
| `country` | `string` | No | — | 地域の管轄フィルター: co（コロンビア、デフォルト）、mx（メキシコ）、us（米国）、global。 |
| `lang` | `string` | No | — | メディア検索の言語: es（スペイン語、デフォルト）または en（英語）。 |
| `limit` | `number` | No | `20` | 返される記事の最大数（デフォルト: 20、最大: 50）。 |

### Example Query

```json
{
  "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
  "country": "co",
  "lang": "es"
}
```

### Sample Responses

#### 200 (Adverse Media Detected - High Risk)

```json
{
  "data": {
    "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
    "hasAdverseMedia": true,
    "riskScore": 85,
    "riskLevel": "HIGH",
    "totalArticles": 2,
    "matchedKeywords": [
      "captura",
      "fiscalia",
      "lavado de activos",
      "extincion de dominio"
    ],
    "articles": [
      {
        "title": "Fiscalía ocupó bienes por presunto lavado de activos en Bogotá",
        "url": "https://www.eltiempo.com/justicia/investigacion-lavado-activos-bogota-2025",
        "sourceName": "El Tiempo",
        "publishedAt": "2025-08-14T14:32:00.000Z",
        "snippet": "En operativo conjunto con la Policía Judicial, fue ordenada la captura de presuntos implicados vinculados a operaciones comerciales irregulares...",
        "matchedKeywords": [
          "fiscalia",
          "captura",
          "lavado de activos"
        ],
        "severity": "HIGH"
      },
      {
        "title": "Medida cautelar sobre activos societarios en investigación financiera",
        "url": "https://www.elespectador.com/judicial/medida-cautelar-sociedades-2025",
        "sourceName": "El Espectador",
        "publishedAt": "2025-06-20T09:15:00.000Z",
        "snippet": "Sociedades vinculadas entraron a proceso de extinción de dominio por solicitud de autoridades judiciales...",
        "matchedKeywords": [
          "extincion de dominio"
        ],
        "severity": "MEDIUM"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Adverse Media)

```json
{
  "data": {
    "fullName": "MARIA FERNANDA ROJAS",
    "hasAdverseMedia": false,
    "riskScore": 0,
    "riskLevel": "LOW",
    "totalArticles": 0,
    "matchedKeywords": [],
    "articles": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Query Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**金融活動作業部会（FATF / GAFI）** の勧告と、マネーロンダリング・テロ資金供与対策（AML/CFT）の法規制のもとでは、正式な有罪判決や起訴が公的記録に現れる前に不正行為を検知するために、ネガティブ報道のスクリーニングが不可欠です。

Verifik のネガティブ報道 API は、Google News の RSS フィードを通じて、インデックス済みのニュース記事、規制当局のプレスリリース、調査報道をリアルタイムで検索し、対象者の名前を特定の法的・犯罪類型と組み合わせます。API は論調を抽出し、誤検知を除外し、見出しの重複を排除して、標準化された **AML リスクスコア（0～100）** を算出します。

---

## 対象となる犯罪類型

エンジンは、現地化された多言語の犯罪分類キーワードで検索を自動的に拡張します。

- **金融・企業犯罪:** 詐欺（*estafa*）、横領（*peculado*）、贈収賄（*soborno*）、脱税（*evasión fiscal*）、ポンジスキーム（*captación ilegal*）。
- **AML / CFT:** マネーロンダリング（*lavado de activos*）、テロ資金供与（*financiación del terrorismo*）、ペーパーカンパニー（*empresas de fachada*）。
- **公務の腐敗:** 入札談合（*cartelización*）、影響力の不正利用（*tráfico de influencias*）、不正蓄財（*enriquecimiento ilícito*）。
- **組織犯罪・刑事:** 麻薬取引（*narcotráfico*）、恐喝（*extorsión*）、資産没収（*extinción de dominio*）、逮捕状（*orden de captura*）。

---

## API リファレンス

### ユースケース

- **強化されたデューデリジェンス（EDD）:** 高リスク顧客、PEP、法人の取引相手に対する標準的なウォッチリスト照合を補完します。
- **加盟店・役員のオンボーディング:** 正式な提携や採用の前に問題を把握し、ブランドの評判を守ります。
- **継続的な AML モニタリング:** 規制当局の調査や犯罪捜査の早期の兆候がないか、サプライヤーを定期的にスキャンします。

---

## サンドボックスでのテスト

サンドボックスモードで、結果が固定されたリスクプロファイルをテストできます。

| 入力クエリ | 国 | 期待される結果 |
| :--- | :--- | :--- |
| `PEDRO PABLO RAMIREZ GOMEZ` / `75086330` | `co` | AML 高リスクのプロファイル（`hasAdverseMedia: true`、`riskScore: 85`、`riskLevel: "HIGH"`）。 |
| `MARIA FERNANDA ROJAS` / `12345678` | `co` | 該当なしの記録（`hasAdverseMedia: false`、`riskScore: 0`、`riskLevel: "LOW"`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/media/adverse
```

- クエリパラメータ: `fullName`、`documentNumber`、`documentType`、`country`、`lang`、`limit`
