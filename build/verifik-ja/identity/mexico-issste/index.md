# メキシコ — ISSSTE 社会保障の加入状況

> CURP により、メキシコの公的部門の社会保障（ISSSTE）への加入状況と公式の非加入証明書を確認します。就労状況、公式の folio、証明書 UUID、デジタル印章が含まれます。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/mexico-issste/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/issste/affiliation`

CURP により、メキシコの公的部門の社会保障（ISSSTE）への加入状況と公式の非加入証明書を確認します。就労状況、公式の folio、証明書 UUID、デジタル印章が含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | メキシコの CURP（18 文字）。大文字と小文字は区別されません。 Example: `LOPE900501HDFGRN01`. |
| `documentType` | `string` | No | `CURP` | 書類の種類。指定できる値: CURP。 Values: `CURP`. |
| `includePdf` | `boolean` | No | `false` | デジタル署名済みの公式 PDF 証明書を Base64 エンコードして certificate.pdfBase64 に返すかどうか。 Example: `true`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP",
  "includePdf": true
}
```

### Sample Responses

#### 200 (Inactive / Non-affiliated)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "GARCIA",
    "dateOfBirth": "1990-05-01",
    "sex": "M",
    "gender": "MUJER",
    "affiliationStatus": "INACTIVO",
    "affiliationStatusDescription": "El ciudadano cuenta con registro previo en el ISSSTE pero se encuentra actualmente inactivo (sin relación laboral vigente en el sector público federal).",
    "certificate": {
      "institution": "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
      "certificateType": "Constancia de acreditación de no afiliación",
      "folio": "082603377",
      "uuid": "1E031D08-A497-4A4B-B273-C8157CC8100C",
      "issuedAt": "29/10/2026 11:38:02 p. m.",
      "digitalSeal": "RCTlkw4xRsjDNzt0AO+/XXv6rWi2sAuzvNpALi7RCcIZ9qJOPOJRcAORXY/2VNtNcxYiE9IfL8KFHiKTYRQmqfQexN2hmQfUSaZVstY7W/2assOHy5L8DA1sK73Qd+ax51CZMbBnoxd8UGWe0r53koHTS2g0jkzf7yE+BQN58qg="
    }
  },
  "signature": {
    "dateTime": "October 30, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing / Invalid Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik の**メキシコ ISSSTE 加入確認 API** を使うと、組織、雇用主、コンプライアンス担当チームは、18 文字の **CURP**（*Clave Única de Registro de Población*）から直接、国民の公的部門社会保障への加入状況を確認し、公式の非加入証明書を取得できます。

- **就労状況の確認**: 連邦の公的部門社会保障登録簿で、対象者が現在有効（*ACTIVO*）、過去の記録があり無効（*INACTIVO*）、該当なし（*NO LOCALIZADO*）のいずれであるかを判定します。
- **認証済みのデジタル情報**: バーコードの folio 番号、一意の識別子（UUID）、発行日時、暗号化デジタル印章など、公式証明書のメタデータを抽出します。
- **署名済みの公式 PDF 文書**: リクエストに応じて（`includePdf=true`）、デジタル署名済みの公式 PDF 証明書（*Constancia de Acreditación de No Afiliación*）を生成し、Base64 エンコードで取得します。
- **連邦の属性情報の検証**: 国民の公式な法的氏名を検証し、`firstName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`、`sex`、`gender` に分けて返します。

---

## この API は何を検証しますか？

- **加入ステータス（`affiliationStatus`）**: メキシコ政府との公的部門の雇用関係が有効（`ACTIVO`）、以前は連邦の公的部門に勤務していたが現在は無効（`INACTIVO`）、拠出の登録が一度もない（`NO LOCALIZADO`）のいずれかを示します。
- **属性情報の確認**: 国民の本人確認を行い、正規化された属性 `firstName`、`lastName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`（`YYYY-MM-DD`）、`sex`、`gender` を返します。
- **デジタル証明書の確認（`certificate`）**: 公式証明書の詳細を返します。
  - `folio`: バーコードの横に印字された一意の登録 folio（例: `082611565`）。
  - `uuid`: 証明記録を追跡する公式の暗号化 UUID。
  - `issuedAt`: 証明書が生成された正確な日時。
  - `digitalSeal`: 改ざん不可能な法的有効性を保証する、base64 エンコードされた公式の暗号化ハッシュ。
  - `pdfBase64`:（任意）デジタル署名済みの公式 PDF 証明書の全体。
- **Verifik の暗号署名**: すべてのレスポンスに Verifik が署名し、発行元とタイムスタンプの完全性を証明します。

---

## API リファレンス

### 注意事項

- このエンドポイントの開始価格は **`0.50` クレジット**です。
- 404（記録が見つからない）または 409（検証エラー）を返す照会では、クレジットは差し引かれません。
- デジタル署名済みの PDF ファイル全体を取得するには、クエリパラメータ `includePdf=true` を指定します。

---

## サンドボックスとテスト

**サンドボックス環境**（`mode: sandbox`）でのテスト時は、クレジットは差し引かれず、決まったモックデータが返されます。

| テストプロファイル / ケース | 書類番号 | 期待される結果 | 説明 |
| --- | --- | --- | --- |
| **標準の非アクティブプロファイル** | `LOPE900501HDFGRN01` | `200 OK` | 有効なテスト用人物 `MARIA ELENA LOPEZ GARCIA`、ステータス `INACTIVO`、認証済み folio `082603377`。 |
| **Base64 の PDF 証明書付き** | `LOPE900501HDFGRN01` (`includePdf=true`) | `200 OK` | 署名済みの公式証明書 PDF が `certificate.pdfBase64` に含まれます。 |
| **テストプロファイル 2** | `PERJ900502HDFRRD02` | `200 OK` | 有効なテスト用人物 `JOSE ANTONIO PEREZ RODRIGUEZ`。 |
| **テストプロファイル 3** | `MARF900503HDFRNF03` | `200 OK` | 有効なテスト用人物 `CARLA ISABEL MARTINEZ FERNANDEZ`。 |
| **記録が見つからない（404）** | `LOPE900404HDFNTF01` | `404 Not Found` | 該当しない、または存在しない CURP を再現します。 |
| **無効な CURP 形式（409）** | `INVALID123` | `409 Conflict` | `MissingParameter` または `InvalidDocumentFormat` を返します。 |

---

## 一般的なユースケース

- **入社手続きと採用前コンプライアンス**: 民間企業に入社する候補者に、現職の公的部門の役職や利益相反がないことを確認します。
- **学校・大学への入学手続き**: 医療補助や奨学金に必要な公式の非加入証明を自動取得し、学生や教職員の登録を効率化します。
- **法務・社会保障の監査**: 就労歴の身元調査のために、デジタル印章とバーコードの folio 番号を備えた検証可能な監査証跡を提供します。

---

## 関連エンドポイント

- [🇲🇽 メキシコ — CURP](/verifik-ja/identity/mexico): CURP による包括的な個人情報の検証。
- [🇲🇽 メキシコ — RFC と税務コンプライアンス](/verifik-ja/identity/mexico-rfc): RFC の双方向検証と、SAT 第 69 条 / 第 69-B 条のコンプライアンス検証。
- [🇲🇽 メキシコ — 専門職免許](/verifik-ja/identity/mexico-cedula-profesional): 公式の大学学位と専門職免許を照会します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/mx/issste/affiliation
```

- クエリパラメータ: `documentNumber`、`documentType`、`includePdf`
