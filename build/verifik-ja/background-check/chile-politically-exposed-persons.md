# チリ — 重要な公的地位を有する者（PEP / Ley 19.913・UAF）

> Ley N° 19.913、Circular UAF N° 49/2012、および高級公務員の登録簿に基づく公式の PEP 登録簿で、チリ国民（RUT）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/chile-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/politically-exposed-persons`

Ley N° 19.913、Circular UAF N° 49/2012、および高級公務員の登録簿に基づく公式の PEP 登録簿で、チリ国民（RUT）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | チリの RUT 番号（例: 16152235-6 または 7012456-8）。fullName を省略する場合は必須です。 |
| `documentNumber` | `string` | Conditional | — | rut のエイリアス。 Example: `16152235-6`. |
| `documentType` | `string` | No | — | 書類の種類: RUT（デフォルト）。 |
| `fullName` | `string` | Conditional | — | 照合する人物の正式な氏名。RUT を省略する場合は必須です。 |
| `includeFormer` | `boolean` | No | `s` | 法定の 2 年間の遡及期間内にある元 PEP（*ex-PEP*）を含めます。デフォルトは true です。 |

### Example Query

```json
{
  "documentNumber": "16152235-6",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "16152235-6",
    "fullName": "GABRIEL BORIC FONT",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "GABRIEL BORIC FONT",
        "documentNumber": "16152235-6",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE CHILE",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Chile / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / Non-PEP)

```json
{
  "data": {
    "documentType": "RUT",
    "documentNumber": "18945612-3",
    "fullName": "CAMILA ANDREA SILVA SOTO",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 19.913 / Circular UAF N° 49/2012",
      "lookbackYears": 2,
      "authority": "Unidad de Análisis Financiero (UAF Chile)"
    },
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing rut (documentNumber) or fullName."
}
```

マネーロンダリング・テロ資金供与対策（AML/CFT）のため、**RUT（`documentNumber` または `rut`）** または**正式な氏名（`fullName`）** で、チリ国民を重要な公的地位を有する者（PEP）の統合公式登録簿と照合します。根拠となる規定は次のとおりです。

- **Ley N° 19.913** (*Crea la Unidad de Análisis Financiero y modifica diversas disposiciones en materia de lavado y blanqueo de activos*)
- **Circular UAF N° 49/2012** (Instrucciones sobre Personas Expuestas Políticamente)
- 必須の**退任後 2 年間の遡及期間**（公職退任後の *período de carencia*）。

---

## API リファレンス

### 注意事項

- 金融機関、フィンテック、証券会社、および UAF Chile の規制を受ける報告義務者向けの規制対応スクリーニング。
- `includeFormer=true` の場合、過去 2 年以内に退任した元公職者は `isFormerPep: true` および `isPep: true` として返されます。
- サンドボックスモードのテスト用 RUT には、`16152235-6`（大統領）、`7012456-8`（財務大臣）、`18945612-3`（該当なし／非 PEP）があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/cl/politically-exposed-persons
```

- クエリパラメータ: `rut`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
