# パナマ — 重要な公的地位を有する者（PEP / Ley 23 de 2015・SBP 10-2015）

> Ley N° 23 de 2015、Acuerdo SBP N° 10-2015、国会議員、行政府高官に関する公式の PEP 登録簿で、パナマ国民（Cédula / CCPA）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/panama-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/politically-exposed-persons`

Ley N° 23 de 2015、Acuerdo SBP N° 10-2015、国会議員、行政府高官に関する公式の PEP 登録簿で、パナマ国民（Cédula / CCPA）と氏名を照合します。退任後 2 年間の遡及期間が適用されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | パナマの Cédula（例: 8-204-1062 または 8-0204-01062）。fullName を省略する場合は必須です。 |
| `documentNumber` | `string` | Conditional | — | cedula のエイリアス。 Example: `8-204-1062`. |
| `documentType` | `string` | No | — | 書類の種類: CEDULA（デフォルト）または CCPA。 |
| `fullName` | `string` | Conditional | — | 照合する個人の正式な氏名。cédula を省略する場合は必須です。 |
| `includeFormer` | `boolean` | No | `s` | 退任後 2 年間の法定期間内にある元 PEP（*ex-PEP*）を含めます。デフォルトは true です。 |

### Example Query

```json
{
  "documentNumber": "8-204-1062",
  "includeFormer": true
}
```

### Sample Responses

#### 200 (PEP Match)

```json
{
  "data": {
    "documentType": "CEDULA",
    "documentNumber": "8-204-1062",
    "fullName": "LAURENTINO CORTIZO COHEN",
    "isPep": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "categories": [
      "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA"
    ],
    "matches": [
      {
        "fullName": "LAURENTINO CORTIZO COHEN",
        "documentNumber": "8-204-1062",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE PANAMÁ",
        "position": "PRESIDENTE DE LA REPÚBLICA",
        "category": "PODER EJECUTIVO - ALTO MANDO / PRESIDENCIA",
        "isActive": true,
        "isFormer": false,
        "source": "Gobierno de Panamá / Presidencia de la República"
      }
    ],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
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
    "documentType": "CEDULA",
    "documentNumber": "8-712-901",
    "fullName": "MARIA DEL CARMEN RIOS",
    "isPep": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "categories": [],
    "matches": [],
    "regulation": {
      "framework": "Ley N° 23 de 2015 / Acuerdo SBP N° 10-2015",
      "lookbackYears": 2,
      "authority": "Superintendencia de Bancos de Panamá (SBP) / Intendencia de Supervisión"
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
  "message": "missing cedula (documentNumber) or fullName."
}
```

マネーロンダリング対策（AML/CFT）のコンプライアンスのため、**Cédula（`documentNumber` または `cedula`）** または**正式な氏名（`fullName`）** で、パナマ国民を重要な公的地位を有する者（PEP）の統合公式登録簿と照合します。根拠となる規定は次のとおりです。

- **Ley N° 23 de 2015** (*Que adopta medidas para prevenir el blanqueo de capitales, el financiamiento del terrorismo y el financiamiento de la proliferación de armas de destrucción masiva*)
- **Acuerdo SBP N° 10-2015** (Superintendencia de Bancos de Panamá - Prevención de Blanqueo de Capitales)
- 必須の**退任後 2 年間の遡及期間**（公職終了後の *período de carencia*）。

---

## API リファレンス

### 注意事項

- パナマの AML 法の規制を受ける金融機関、弁護士、会計士、不動産開発業者、指定非金融業者（*APNFD*）に必須のコンプライアンスツール。
- `includeFormer=true` の場合、過去 2 年以内に退任した人物は `isFormerPep: true` および `isPep: true` として返されます。
- サンドボックスモードのテスト用 cédula には、`8-204-1062`（行政府の高官）、`8-161-172`（国会議員）、`8-712-901`（該当なし／非 PEP）があります。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/pa/politically-exposed-persons
```

- クエリパラメータ: `cedula`、`documentNumber`、`documentType`、`fullName`、`includeFormer`
