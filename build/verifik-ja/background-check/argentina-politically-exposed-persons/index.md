# アルゼンチン — 重要な公的地位を有する者（PEP / UIF Res. 35/2023）

> UIF 決議 35/2023、Decreto 823/2021、国家行政機関に基づく公式の PEP 登録簿で、アルゼンチン国民（DNI、CUIT、CUIL）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/argentina-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/politically-exposed-persons`

UIF 決議 35/2023、Decreto 823/2021、国家行政機関に基づく公式の PEP 登録簿で、アルゼンチン国民（DNI、CUIT、CUIL）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | アルゼンチンの DNI、CUIT、CUIL（例: 12063372 または 22195694）。fullName を省略する場合は必須です。 |
| `dni` | `string` | Conditional | — | documentNumber のエイリアス。 |
| `documentType` | `string` | No | — | 書類の種類: DNI（デフォルト）、CUIT、CUIL。 |
| `fullName` | `string` | Conditional | — | 照合する個人の正式な氏名。書類番号を省略する場合は必須です。 |
| `includeFormer` | `boolean` | No | `s` | 法定の 2 年間の遡及期間内にある元 PEP（*ex-PEP*）を含めます。デフォルトは true です。 |

### Example Query

```json
{
  "documentNumber": "12063372",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12063372",
    "fullName": "JAVIER GERARDO MILEI",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS"
    ],
    "matches": [
      {
        "fullName": "JAVIER GERARDO MILEI",
        "documentNumber": "12063372",
        "entity": "PRESIDENCIA DE LA NACIÓN ARGENTINA",
        "position": "PRESIDENTE DE LA NACIÓN",
        "category": "PODER EJECUTIVO NACIONAL - PRESIDENCIA Y MINISTERIOS",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de la República Argentina / Presidencia"
      }
    ],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
    "documentType": "DNI",
    "documentNumber": "35123456",
    "fullName": "MARTIN FEDERICO SANCHEZ",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Resolución UIF N° 35/2023 / Decreto N° 823/2021",
      "lookbackYears": 2,
      "authority": "Unidad de Información Financiera (UIF Argentina)"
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
  "message": "missing documentNumber (DNI/CUIT) or fullName."
}
```

マネーロンダリング・テロ資金供与対策（AML/CFT）のため、**DNI、CUIT、CUIL（`documentNumber`）** または**正式な氏名（`fullName`）** で、アルゼンチン国民を重要な公的地位を有する者（PEP）の統合公式登録簿と照合します。根拠となる規定は次のとおりです。

- **Resolución UIF N° 35/2023** (*Nómina de Personas Expuestas Políticamente de la Unidad de Información Financiera*)
- **Decreto N° 823/2021** (Régimen de Integridad y Transparencia de la Administración Pública Nacional)
- 必須の**退任後 2 年間の遡及期間**（公職終了後の *período de carencia*）。

---

## API リファレンス

### 注意事項

- 金融機関、フィンテック、両替商、保険会社、および UIF Argentina の監督下にある事業体向けの規制対応スクリーニング。
- `includeFormer=true` の場合、法定の 2 年間の遡及期間内にある元公職者は `isFormerPep: true` および `isPep: true` として返されます。
- サンドボックスモードのテスト用 DNI には、`12063372`（アルゼンチン大統領）、`22195694`（経済大臣）、`35123456`（該当なし／非 PEP）があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/ar/politically-exposed-persons
```

- クエリパラメータ: `documentNumber`、`dni`、`documentType`、`fullName`、`includeFormer`
