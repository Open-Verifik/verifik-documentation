# コロンビア — PACO 腐敗防止監視機関

> コロンビアの公式腐敗防止ポータルで、統合された健全性記録、SIRI の懲戒処分、財政責任、SECOP の公共契約に関する制裁を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-paco-anticorruption/

### Endpoint

**GET** `https://api.verifik.co/v2/co/paco`

*エイリアスルート:* GET https://api.verifik.co/v2/co/anticorruption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 書類番号または納税者番号（NIT または CC、スペースやハイフンなし）。例: 900123456 または 75086330。 |
| `documentType` | `string` | No | — | 書類の種類: CC（デフォルト）、CE、NIT、TI、PAS。 |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900123456"
}
```

### Sample Responses

#### 200 (Sanctions / Penalties Detected)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "contractorName": "CONSTRUCTORA NACIONAL S.A.S.",
    "hasSanctions": true,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 1,
      "secopPenaltyCount": 1,
      "totalSanctions": 2
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 4,
        "totalValue": 1250000000
      },
      "secopII": {
        "count": 8,
        "totalValue": 3480000000
      },
      "colombiaCompraEficiente": {
        "count": 1,
        "totalValue": 150000000
      }
    },
    "sanctions": [
      {
        "type": "FISCAL",
        "entity": "CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sanctionDate": "2024-03-12",
        "description": "Fallo con responsabilidad fiscal por ejecución irregular de obra pública",
        "amount": 185000000,
        "status": "VIGENTE"
      },
      {
        "type": "PENALIDAD_SECOP",
        "entity": "ALCALDÍA MAYOR DE BOGOTÁ",
        "sanctionDate": "2025-01-20",
        "description": "Declaratoria de incumplimiento contractual con cobro de cláusula penal pecuniaria",
        "amount": 75000000,
        "status": "EN_FIRME"
      }
    ],
    "reportPdfUrl": "https://api.verifik.co/storage/reports/paco-900123456-cert.pdf"
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Compliance Record)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "contractorName": "MARIA FERNANDA ROJAS",
    "hasSanctions": false,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 0,
      "secopPenaltyCount": 0,
      "totalSanctions": 0
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 0,
        "totalValue": 0
      },
      "secopII": {
        "count": 2,
        "totalValue": 45000000
      },
      "colombiaCompraEficiente": {
        "count": 0,
        "totalValue": 0
      }
    },
    "sanctions": [],
    "reportPdfUrl": null
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Portal Anticorrupción de Colombia（PACO）** は、**Secretaría de Transparencia de la Presidencia de la República** が運営する国の透明性監視機関であり、健全性情報の集約拠点です。

PACO は、コロンビアの主要な監督機関のデータを統合し、相互に照合します。
1. **SIRI（Sistema de Información de Registro de Inhabilidades y Sanciones）**: 所管の懲戒機関が登録した資格停止および懲戒処分。
2. **Boletín de Responsables Fiscales**: Contraloría General de la República が下した、未解決の財政責任に関する決定。
3. **SECOP I、SECOP II、Tienda Virtual**: 行政契約違反の罰金、契約失効の宣言、公共調達の参加資格停止（*inhabilidades para contratar con el Estado*）。
4. **公共契約の履歴**: 市、県、国の公的機関で履行された契約の件数と総額。

---

## API リファレンス

### ユースケース

- **第三者・取引先のデューデリジェンス:** 契約を結ぶ前に、候補となるサプライヤーや請負業者を政府全体の排除リストと照合します。
- **M&A・合弁事業:** コロンビアの対象企業とその経営陣について、法令遵守の監査を行います。
- **公共調達のコンプライアンス:** Ley 80 de 1993 および Ley 1474 de 2011（腐敗防止法）のもとで法的に無効となる公共契約を避けるため、契約能力（*habilidad contractual*）を確認します。

---

## サンドボックスでのテスト

サンドボックス環境で、次のプロファイルを使って結果が固定された動作をテストできます。

| 書類番号 | 型 | 期待される動作 |
| :--- | :--- | :--- |
| `900123456` | `NIT` | 財政責任 1 件と SECOP の制裁記録 1 件がある法人請負業者のプロファイル（`hasSanctions: true`）。 |
| `75086330` | `CC` | 有効な SIRI 懲戒処分がある個人請負業者のプロファイル。 |
| `12345678` | `CC` | 問題のない公正性記録（`hasSanctions: false`、`totalSanctions: 0`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/paco
```

- クエリパラメータ: `documentNumber`、`documentType`
