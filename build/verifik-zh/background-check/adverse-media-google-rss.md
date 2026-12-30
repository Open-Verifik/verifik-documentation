# 负面媒体与负面新闻筛查

> 面向 AML/CFT 合规的实时负面媒体与负面新闻筛查，将筛查对象与金融犯罪和腐败相关新闻源进行比对。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/adverse-media-google-rss/

### Endpoint

**GET** `https://api.verifik.co/v2/co/media/adverse`

*全球多地区新闻搜索路由：* GET https://api.verifik.co/v2/media/google-rss

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 个人全名或已注册的企业名称。省略 documentNumber 时必填。 Example: `PEDRO PABLO RAMIREZ GOMEZ`. |
| `documentNumber` | `string` | Conditional | — | 国民身份号码（CC、NIT、CE）。提供后，API 会在查询前自动从国家登记机构获取官方名称。 |
| `documentType` | `string` | No | — | 证件类型：CC（默认）、NIT、CE、PAS。 |
| `country` | `string` | No | — | 地区司法辖区过滤器：co（哥伦比亚，默认）、mx（墨西哥）、us（美国）或 global。 |
| `lang` | `string` | No | — | 媒体搜索语言：es（西班牙语，默认）或 en（英语）。 |
| `limit` | `number` | No | `20` | 返回的最大文章数（默认：20，最大：50）。 |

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

根据**金融行动特别工作组（FATF / GAFI）**的建议以及反洗钱和反恐怖融资（AML/CFT）法规，要在正式定罪或司法起诉出现在公共登记中之前发现非法活动，负面媒体筛查至关重要。

Verifik 的负面媒体 API 通过 Google News RSS 源，对已索引的新闻文章、监管机构新闻稿和调查性报道进行实时搜索，并将对象名称与特定的法律和犯罪类型相结合。API 会提取情感倾向、过滤误报、对标题去重，并计算标准化的 **AML 风险评分（0–100）**。

---

## 目标犯罪类型

引擎会使用本地化的多语言犯罪分类关键词自动扩展查询：

- **金融与企业犯罪：** 欺诈（*estafa*）、贪污挪用（*peculado*）、贿赂（*soborno*）、逃税（*evasión fiscal*）、庞氏骗局（*captación ilegal*）。
- **AML / CFT：** 洗钱（*lavado de activos*）、恐怖主义融资（*financiación del terrorismo*）、空壳公司（*empresas de fachada*）。
- **公共腐败：** 串通投标（*cartelización*）、权力寻租（*tráfico de influencias*）、非法敛财（*enriquecimiento ilícito*）。
- **有组织犯罪与刑事：** 贩毒（*narcotráfico*）、敲诈勒索（*extorsión*）、资产没收（*extinción de dominio*）、逮捕令（*orden de captura*）。

---

## API 参考

### 使用场景

- **强化尽职调查（EDD）：** 针对高风险客户、PEP 和企业交易对手，补充标准的观察名单检查。
- **商户与高管准入：** 在正式合作或聘用前识别争议事件，保护品牌声誉。
- **持续 AML 监控：** 定期扫描供应商群体，发现监管调查或刑事调查的早期预警信号。

---

## 沙盒测试

在沙盒模式下测试结果固定的风险档案：

| 输入查询 | 国家 | 预期结果 |
| :--- | :--- | :--- |
| `PEDRO PABLO RAMIREZ GOMEZ` / `75086330` | `co` | AML 高风险档案（`hasAdverseMedia: true`、`riskScore: 85`、`riskLevel: "HIGH"`）。 |
| `MARIA FERNANDA ROJAS` / `12345678` | `co` | 无不良记录（`hasAdverseMedia: false`、`riskScore: 0`、`riskLevel: "LOW"`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/media/adverse
```

- 查询参数：`fullName`、`documentNumber`、`documentType`、`country`、`lang`、`limit`
