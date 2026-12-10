# 生体認証・HumanID・書類真贋判定・OCR

> ゼロ知識 HumanID、iBeta Level 2 顔生体認証、書類真贋判定（PAD）、SmartScan OCR と完全な CRUD API を統合した不正対策スタック。

> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const pal = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

- Base URL: https://api.verifik.co | Header: Authorization: Bearer  (server-side only)
- Layer 1 (HumanID & Face): POST /v2/face-recognition/liveness, /compare-with-liveness, /search, /v2/human-id/encrypt|decrypt, Persons/Collections/Biometric Validations CRUD
- Layer 2 (Document Liveness): POST /v2/document-liveness (SOFT 0.35 / REGULAR 0.50 / HARD 0.70, includeForensicReport with no separate charge, credits returned if the source can't be reached (4xx/503/timeout)) + GET/DELETE
- Layer 3 (OCR): POST /v3/ocr/scan-studio, POST /v2/ocr/scan-agent, POST /v2/ocr/scan-prompt (+ template CRUD) + Document Validations CRUD
- Inspect schemas & credit costs free via Verifik MCP (verifik_list_catalog -> verifik_get_feature at https://mcp.verifik.co/mcp) before live calls.`;

# 生体認証・HumanID・書類真贋判定・OCR

ゼロ知識 **HumanID と iBeta Level 2 顔生体認証**、**4 パイプライン書類真贋判定（Document Liveness）**、**SmartScan OCR**、および完全な CRUD ライフサイクル API を 1 つのスタックに統合し、なりすまし・ディープフェイク・画面再撮影・顔写真差し替え・合成 ID を阻止します。

    - [HumanID & 顔生体認証](/verifik-ja/biometrics/humanauthn/): テンプレート非保存のゼロ知識 HumanAuthn 証明、iBeta Level 2 パッシブ顔ライブネス、1:1 照合、1:N 重複検索、Persons / Collections / Biometric Validations CRUD。

    - [書類真贋判定 (Document Liveness)](/verifik-ja/resources/document-liveness/): SOFT / REGULAR / HARD 閾値、オプションの AI フォレンジックレポート（追加料金なし）、ソースに接続できない場合のクレジット返却で画面再撮影・コピー・顔写真差し替え・改ざんを検出します。

    - [書類スキャン & OCR (SmartScan)](/verifik-ja/ocr-engines/scan-studio/): Scan Studio v3、Scan Agent、Scan Prompt で正規化済み本人確認フィールド、MRZ、コロンビア PDF417 バーコードを抽出し Document Validations CRUD で管理します。

---

## 3 つのレイヤーを組み合わせる理由

不正グループは単一の攻撃手法に留まりません。OCR・書類真贋判定・顔生体認証を連携させることで、撮影から継続認証までのあらゆる隙間を塞ぎます。

| 防御レイヤー | 阻止する攻撃ベクトル | 主な保証 |
| :--- | :--- | :--- |
| **1. HumanID & 顔生体認証** | セルフィーなりすまし、印刷マスク、動画リプレイ、複数アカウント不正作成、生体 DB 漏洩 | **iBeta Level 2** 単一フレーム パッシブ PAD (`ISO 30107 L1/L2`)、1:1・1:N 照合、中央テンプレート非保存の **ゼロ知識 HumanID** |
| **2. 書類真贋判定 (Document Liveness)** | スマホ・モニター画面の撮影、カラーコピー、顔写真の貼り替え・合成、テキスト改ざん | 独立した `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) 閾値、**AI フォレンジック**（追加料金なし）、ソースに接続できない場合（`4xx`/`503`/タイムアウト）は **クレジット返却** |
| **3. 書類スキャン & OCR** | 手入力ミス、表面テキストと裏面バーコードの不一致、日付・書類種別の表記ゆれ | 高精度 **Scan Studio v3**、PDF417 照合付き **Scan Agent**、柔軟な **Scan Prompt** テンプレートと完全な `DocumentValidation` CRUD |

### エンドツーエンド不正対策パイプライン

```mermaid
flowchart LR
  A["1. 撮影: 書類 表/裏 + リアルタイムセルフィー"] --> B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"]
  B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"] --> C["3. 書類真贋判定: 4 PAD パイプライン + AI フォレンジック"]
  C["3. 書類真贋判定: 4 PAD パイプライン + AI フォレンジック"] --> D["4. 顔生体認証: iBeta L2 PAD + 1:1 / 1:N 照合"]
  D["4. 顔生体認証: iBeta L2 PAD + 1:1 / 1:N 照合"] --> E["5. HumanID / 検証済み本人確認"]
```

---

## レイヤー 1 — HumanID & 顔生体認証

### HumanID / HumanAuthn（ゼロ知識顔証明）

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | HumanAuthn Overview | [HumanAuthn Overview](/verifik-ja/biometrics/humanauthn/) |
|  | HumanAuthn vs UR Codes | [HumanAuthn vs UR Codes](/verifik-ja/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encrypt HumanID](/verifik-ja/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Encrypt HumanID QR Code](/verifik-ja/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Decrypt HumanID](/verifik-ja/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Preview HumanID](/verifik-ja/biometrics/humanID-preview/) |

### 顔ライブネス・1:1 照合・1:N 検索

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Capture Rules | [Face Image Requirements](/verifik-ja/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Face Liveness Detection](/verifik-ja/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Face Liveness Score](/verifik-ja/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Compare Faces (1:1)](/verifik-ja/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Compare Live Face](/verifik-ja/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Compare with Liveness](/verifik-ja/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Search Faces (1:N)](/verifik-ja/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Search Live Face](/verifik-ja/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Search Active User](/verifik-ja/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Search Face Crops](/verifik-ja/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/verify` | [Verify Face](/verifik-ja/biometrics/verify-face/) |
|  | `POST /v2/face-recognition/face-validation` | [Face Validation](/verifik-ja/biometrics/face-validation/) |

### Persons CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Persons](/verifik-ja/resources/persons/) |
|  | Schema | [The Person Object](/verifik-ja/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Create a Person](/verifik-ja/resources/create-a-person/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [Create a Person with Liveness](/verifik-ja/resources/create-a-person-with-liveness/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Retrieve a Person](/verifik-ja/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [List All Persons](/verifik-ja/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Lookup a Person](/verifik-ja/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [Update a Person](/verifik-ja/resources/persons/update-a-person/) |
|  | `DELETE /v2/face-recognition/persons/{id}` | [Delete a Person](/verifik-ja/resources/persons/delete-a-person/) |

### Collections CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Schema | [The Collection Object](/verifik-ja/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Create a Collection](/verifik-ja/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Retrieve a Collection](/verifik-ja/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [List All Collections](/verifik-ja/resources/list-all-collections/) |
|  | `PUT /v2/face-recognition/collections/{id}` | [Update a Collection](/verifik-ja/resources/update-a-collection/) |
|  | `DELETE /v2/face-recognition/collections/{id}` | [Delete a Collection](/verifik-ja/resources/delete-a-collection/) |

### Biometric Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Biometric Validations](/verifik-ja/resources/biometric-validations/) |
|  | Schema | [The Biometric Validation Object](/verifik-ja/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Create a Biometric Validation](/verifik-ja/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Retrieve a Biometric Validation](/verifik-ja/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [List All Biometric Validations](/verifik-ja/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [生体検証を更新](/verifik-ja/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [生体検証を削除](/verifik-ja/resources/delete-a-biometric-validation/) |

---

## レイヤー 2 — 書類真贋判定 (Document Liveness CRUD)

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Liveness](/verifik-ja/resources/document-liveness/) |
|  | Scoring & Forensics | [Scoring & Forensics](/verifik-ja/resources/document-liveness/scoring-and-forensics/) |
|  | Pricing & Reliability | [Capture, Pricing & Reliability](/verifik-ja/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Schema | [The Document Liveness Object](/verifik-ja/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Create a Document Liveness Validation](/verifik-ja/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Retrieve a Document Liveness Validation](/verifik-ja/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [List All Document Liveness Validations](/verifik-ja/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Delete a Document Liveness Validation](/verifik-ja/resources/delete-a-document-liveness/) |

---

## レイヤー 3 — 書類スキャン & OCR (SmartScan)

### OCR エンジン & Scan Prompt テンプレート CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-ja/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-ja/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-ja/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Scan Prompt テンプレートを作成](/verifik-ja/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |
|  | `GET /v2/ocr/scan-prompt/templates` | [List Scan Prompt Templates](/verifik-ja/ocr-engines/scan-prompt/list-of-scan-prompt-templates/) |
|  | `PUT /v2/ocr/scan-prompt/template/{id}` | [Update a Scan Prompt Template](/verifik-ja/ocr-engines/scan-prompt/update-a-scan-prompt-template/) |
|  | `DELETE /v2/ocr/scan-prompt/template/{id}` | [Delete a Scan Prompt Template](/verifik-ja/ocr-engines/scan-prompt/delete-a-scan-prompt-template/) |

### Document Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Validations](/verifik-ja/resources/document-validations/) |
|  | Schema | [The Document Validation Object](/verifik-ja/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [書類検証を作成](/verifik-ja/resources/create-a-document-validation/) |
|  | `POST /v2/document-validations/app-registration` | [Create an App Registration Document Validation](/verifik-ja/resources/app-registrations/create-an-app-registration-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Retrieve a Document Validation](/verifik-ja/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [List All Document Validations](/verifik-ja/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Update a Document Validation](/verifik-ja/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Create a Name Validation](/verifik-ja/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Delete a Document Validation](/verifik-ja/resources/delete-a-document-validation/) |

---

## AI エージェント クイックスタート & インタラクティブラボ

以下のプロンプトを **Cursor**、**Claude Code**、**VS Code Copilot**、または **Codex** に貼り付けて、3 層生体認証 + 書類真贋判定 + OCR パイプラインを正確に実装できます。

    - [書類真贋判定キャリブレーションラボ](/verifik-ja/demos/): 4 つのなりすまし防止パイプラインと SOFT/REGULAR/HARD 閾値を切り替え、AI フォレンジック JSON レスポンスをブラウザで確認できます。

    - [生体認証 & HumanID ライブデモ](https://ai.verifik.co/smart-enroll/demos): Smart-Agent でパッシブ iBeta Level 2 顔ライブネス、1:1 照合、1:N 検索、ゼロ知識 HumanID をライブテストできます。

    - [IDE に Verifik MCP を接続](/verifik-ja/ai/mcp/): クレジットを消費する前に Cursor や Claude Code から生体認証・真贋判定・OCR のスキーマと料金を無料で確認できます。
