# 🇨🇴 コロンビア — 訴訟手続きの詳細

> idProceso または radicado で Rama Judicial の事件詳細、当事者、すべての actuaciones を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso/{processNumber}`

パスの末尾に 7〜10 桁の idProceso、または 20〜25 桁の radicado を付けます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | 7〜10 桁の idProceso、または 20〜25 桁の radicado。数字のみ。 Example: `90010001`. |

### Example Path Parameters

```json
{
  "processNumber": "90010001"
}
```

### Sample Responses

#### 200 idProceso

7〜10 桁の idProceso の詳細。

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

radicado は複数の裁判所に一致することがあります。残りは otherInstances に入ります。

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

記録が見つかりません。

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 パラメータ

パラメータの欠落または不正。

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 ソース

ソースを利用できません。

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

このエンドポイントは 1 件の裁判手続きについて、裁判所情報、当事者、actuaciones の全一覧を返します。`processNumber` は[司法手続き](/verifik-ja/legal/colombian-legal-processes)または[radicado 照会](/verifik-ja/legal/colombia-judicial-radicado)の `idProceso`、あるいは radicado 自体です。radicado が複数の裁判所に一致する場合、主たる事件は `details`、`subjects`、`actions` に残り、他の裁判所は `otherInstances` に入ります。非公開事件は `esPrivado: true` で返されます。

本番照会が成功すると **$0.30** が課金されます。失敗または該当なしの照会は課金されません。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/rama/proceso/{processNumber}
```

応答には収集したすべての actuaciones ページと、`totalActions`、`lastActionDate`、`lastActionId` が含まれます。以降の呼び出しでは `idProceso` を優先してください。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `processNumber` | string | はい | パス値: 7〜10 桁の idProceso または 20〜25 桁の radicado。 | `90010001` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/proceso/90010001", {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/rama/proceso/90010001"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/proceso/90010001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200 idProceso

```json
{
  "data": {
    "processNumber": "90010001",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 radicado

```json
{
  "data": {
    "processNumber": "11001999900120260012300",
    "idProceso": "90010001",
    "details": {
      "claseProceso": "Ejecutivo",
      "contenidoRadicacion": "DEMANDA",
      "despacho": "JUZGADO 001 CIVIL DEL CIRCUITO DE BOGOTÁ",
      "esPrivado": false,
      "fechaConsulta": "2027-01-02T08:00:00.00",
      "fechaProceso": "2026-01-15T00:00:00",
      "idConexion": "180",
      "idRegProceso": "123456",
      "llaveProceso": "11001999900120260012300",
      "ponente": "JUZGADO CIVIL DEL CIRCUITO",
      "recurso": "Sin Tipo de Recurso",
      "subclaseProceso": "Sin Subclase de Proceso",
      "tipoProceso": "Declarativo",
      "ubicacion": "Despacho",
      "ultimaActualizacion": "2026-11-20T18:27:25.95"
    },
    "subjects": [
      {
        "cant": "1",
        "esEmplazado": false,
        "idRegSujeto": "70010001",
        "identificacion": "11001999900120260012300",
        "nombreRazonSocial": "MATEO VERIFIK",
        "tipoSujeto": "Demandante"
      }
    ],
    "actions": [
      {
        "actuacion": "AUTO ADMITE DEMANDA",
        "anotacion": "DEMO ACTUACION 1",
        "cant": "1",
        "codRegla": "00",
        "consActuacion": "1",
        "conDocumentos": false,
        "fechaActuacion": "2026-02-10T00:00:00",
        "fechaFinal": "",
        "fechaInicial": "",
        "fechaRegistro": "2026-02-10T00:00:00",
        "idRegActuacion": "80010001",
        "llaveProceso": "11001999900120260012300"
      }
    ],
    "totalActions": 1,
    "lastActionDate": "2026-02-10T00:00:00",
    "lastActionId": "80010001",
    "otherInstances": [
      {
        "processNumber": "90010002",
        "idProceso": "90010002",
        "details": {
          "claseProceso": "Ejecutivo",
          "contenidoRadicacion": "DEMANDA",
          "despacho": "TRIBUNAL SUPERIOR DEMO",
          "esPrivado": true,
          "fechaConsulta": "2027-01-02T08:00:00.00",
          "fechaProceso": "2026-01-15T00:00:00",
          "idConexion": "180",
          "idRegProceso": "123456",
          "llaveProceso": "11001999900120260012300",
          "ponente": "JUZGADO CIVIL DEL CIRCUITO",
          "recurso": "Sin Tipo de Recurso",
          "subclaseProceso": "Sin Subclase de Proceso",
          "tipoProceso": "Declarativo",
          "ubicacion": "Despacho",
          "ultimaActualizacion": "2026-11-20T18:27:25.95"
        },
        "subjects": [],
        "actions": [],
        "totalActions": 0,
        "lastActionDate": null,
        "lastActionId": null
      }
    ]
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en Procesos Judiciales."
}
```

#### 409 パラメータ

```json
{
  "code": "MissingParameter",
  "message": "processNumber must be a 7-10 digit idProceso or a 20-25 digit radicado"
}
```

#### 409 ソース

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 409 タイムアウト

```json
{
  "code": "Conflict",
  "message": "timeout_data_source"
}
```

#### 402 クレジット

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## サンドボックス

サンドボックストークンは以下の固定応答を返し、クレジットを差し引きません。リクエスト検証は行われます。

| シナリオ | パス値 | 結果 |
| --- | --- | --- |
| idProceso の例 | `90010001` | 詳細、当事者、actuaciones 付き 200 |
| radicado の例 | `11001999900120260012300` | 200。一部の例は otherInstances を含む |
| 不正な識別子 | `12ab` | 409 `MissingParameter` |

### メモ

- `processNumber` はクエリではなくパスの値です。
- 受け付ける長さは 7〜10 桁、または 20〜25 桁です。
- 不明な識別子は 404 です。
- 価格: 成功した本番照会ごとに $0.30。
- `idProceso` は[司法手続き](/verifik-ja/legal/colombian-legal-processes)または[radicado 照会](/verifik-ja/legal/colombia-judicial-radicado)で取得します。
