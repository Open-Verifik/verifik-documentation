# コロンビア — Juzgados de Ejecución de Penas y Medidas de Seguridad（JEPMS）

> コロンビアの 25 の JEPMS 司法管区における刑の執行記録、刑の履行状況、収監状況（PPL）、仮釈放命令を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-rama-jepms/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/jepms`

*エイリアスルート:* GET https://api.verifik.co/v2/co/rama/juzgado/expedientes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | コロンビアの国民身分証または外国人身分証の番号。lastName を指定しない場合は必須です。 Example: `75086330`. |
| `documentType` | `string` | No | — | 書類の種類: CC（デフォルト）、CE、PAS、TI。 |
| `lastName` | `string` | Conditional | — | 被告人の姓。documentNumber を指定しない場合は必須です。 |
| `city` | `string` | No | `s` | 司法管区の都市スラッグ（例: bogota、medellin、cali）。デフォルトは bogota です。all を指定すると、主要な司法管区をすべて同時に検索します。 |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "75086330",
  "city": "bogota"
}
```

### Sample Responses

#### 200 (Sentence Docket Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "city": "BOGOTA",
    "hasRecords": true,
    "totalRecords": 1,
    "records": [
      {
        "radicado": "11001600000020180123400",
        "juzgado": "JUZGADO 15 DE EJECUCION DE PENAS Y MEDIDAS DE SEGURIDAD DE BOGOTA",
        "delito": "HOMICIDIO CULPOSO / HURTO CALIFICADO",
        "condena": "48 MESES",
        "estado": "ACTIVO",
        "pplStatus": "EN_LIBERTAD_CONDICIONAL",
        "fechaReparto": "2018-05-14",
        "ultimaActuacion": "AUTO - LIQUIDACION DEFINITIVA DE PENA",
        "fechaActuacion": "2024-02-10"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Dockets)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "city": "BOGOTA",
    "hasRecords": false,
    "totalRecords": 0,
    "records": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or lastName must be provided"
}
```

**Juzgados de Ejecución de Penas y Medidas de Seguridad（JEPMS）** は、コロンビア司法府（**Rama Judicial**）の専門裁判所で、コロンビア刑法（*Ley 599 de 2000*）と刑事訴訟法（*Ley 906 de 2004*）に基づく刑事判決と保安処分の執行、実施、遵守を監督します。

一般の裁判所の事件記録とは異なり、JEPMS の記録は、正式に刑事上の有罪判決を受けた個人を対象としています。収監の執行状況（*PPL - Persona Privada de la Libertad*）、自宅拘禁（*prisión domiciliaria*）、仮釈放（*libertad condicional*）、外部通勤の許可、刑の終了命令をリアルタイムで確認できます。

---

## 対応している司法管轄区

API は、**25 の司法管区**にわたる公式の司法情報システムに直接接続します。

| 地域 | 対応している都市スラッグ |
| :--- | :--- |
| **首都・中部** | `bogota`, `tunja`, `ibague`, `neiva`, `villavicencio`, `acacias` |
| **アンティオキア・コーヒー地帯** | `medellin`, `pereira`, `manizales`, `armenia` |
| **南西部** | `cali`, `palmira`, `buga`, `popayan`, `pasto`, `florencia` |
| **カリブ・北部** | `barranquilla`, `cartagena`, `santamarta`, `valledupar`, `monteria`, `bucaramanga` |
| **国境・アマゾン** | `arauca`, `quibdo`, `leticia` |

---

## API リファレンス

### ユースケース

- **強化された犯罪歴の確認:** 進行中の刑の執行手続き、保護観察の条件、未執行の逮捕状を特定し、警察の証明書だけではわからない情報まで確認します。
- **高い信頼性が求められる採用とセキュリティクリアランス:** 警備員、貴重品輸送、装甲輸送、教育関係者、経営幹部の採用に不可欠です。
- **法令遵守:** 執行中の刑により、公民権の制限（*inhabilidad para el ejercicio de funciones públicas*）を受けているかどうかを確認します。

---

## サンドボックスでのテスト

サンドボックス環境で、結果が固定された刑の執行シナリオをテストできます。

| 識別子 | 型 | 都市 | 期待される動作 |
| :--- | :--- | :--- | :--- |
| `75086330` | `CC` | `bogota` | 進行中の刑執行記録（`hasRecords: true`、`pplStatus: "EN_LIBERTAD_CONDICIONAL"`）。 |
| `10254228` | `CC` | `medellin` | 刑が終了／消滅した過去の事件記録（`pplStatus: "EXTINGUIDA"`）。 |
| `12345678` | `CC` | `bogota` | 該当記録なし（`hasRecords: false`、`totalRecords: 0`）。 |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/rama/jepms
```

- クエリパラメータ: `documentNumber`、`documentType`、`lastName`、`city`
