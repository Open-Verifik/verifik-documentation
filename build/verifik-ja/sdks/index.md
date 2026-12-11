# SDK & 統合方法

> ホステッド Web リダイレクト / Iframe、セルフホスト REST API、生体認証カメラキャプチャ、SmartAccess OIDC / パスキー、Verifik MCP から最適な統合方式を選べます。
> Canonical docs: https://docs.verifik.co/verifik-ja/sdks/

Verifik は肥大化した独自 SDK に縛られない設計です。**ホステッド・ノーコードフロー**、あらゆる言語対応の **標準 REST API**、**標準 OIDC / WebAuthn**、または **`@verifik/mcp` による AI エージェント統合** から選択してください。

## 統合方式の比較

| 統合方式 | 最適な用途 | 工数目安 | フロントエンド要否 | 主なドキュメント |
| :--- | :--- | :--- | :--- | :--- |
| **ホステッド Web リダイレクト / Iframe** | 最短での KYC/KYB オンボーディング（`SmartEnroll`）& パスワードレスログイン（`SmartAccess`） | 数分 | リダイレクトリンクまたは `<iframe>` | [SmartEnroll](/verifik-ja/smartenroll/)、[SmartAccess](/verifik-ja/smartaccess/) |
| **セルフホスト REST API** | 240 以上の国別エンドポイント（本人確認、KYB、車両、経歴照会）とライブネスの完全な UX 制御 | 数時間 | カスタムまたはバックエンドのみ | [API リファレンス](/verifik-ja/api-reference/overview/) |
| **生体認証 Web / モバイルキャプチャ** | 顔 PAD（`iBeta L2`）& 書類真贋判定向けのカスタムカメラキャプチャ | 1〜2 日 | WebRTC / iOS / Android カメラ | [顔画像要件](/verifik-ja/biometrics/face-image-requirements/)、[書類真贋判定](/verifik-ja/resources/document-liveness/) |
| **SmartAccess OIDC & パスキー** | 標準 OAuth 2.0 / OIDC、PKCE（`S256`）、パスキー & TOTP を用いたドロップイン認証 | 数時間 | 任意の OIDC クライアントまたは `@verifik/access*` | [SmartAccess SDK](/verifik-ja/access/sdks/)、[OIDC & JWKS](/verifik-ja/access/oidc-and-jwks/) |
| **Verifik MCP (`@verifik/mcp`)** | Cursor、Claude Code、VS Code、Codex での自律的な探索と統合 | 2 分 | 不要（エージェント主導） | [AI & MCP](/verifik-ja/ai/mcp/)、[エージェントスキル](/verifik-ja/ai/skills/) |

---

## 1. ホステッド Web フロー（リダイレクト & Iframe）

カメラのオーバーレイ、OTP のリトライ制御、書類切り抜き UI を自作することなく、検証や認証の一連のフローをすぐに起動できます。

- **SmartEnroll** は登録フォーム、メール/SMS/WhatsApp OTP、身分証スキャン、書類真贋判定、顔ライブネス、公的レジストリ照会を一貫して処理し、`redirectUrl` へリダイレクトするとともに署名付き Webhook をバックエンドへ送信します。
- **SmartAccess** はパスキー、マジックリンク、TOTP MFA、アクションバインド Step-Up 認証を備えたホステッド型パスワードレス認証を提供します。
- **オープンソースのホステッド Web SDK**: すべてのホステッド `access.verifik.co` フローは [`Open-Verifik/web-sdk`](https://github.com/Open-Verifik/web-sdk)（カメラキャプチャ、WebAuthn、PDF417 バーコードスキャン対応の 10 言語 UI）によって動作します。
- **コンパニオン API** を用いると、サーバー側でセッションを事前作成し検証結果を取得できます。[SmartEnroll API コンパニオン](/verifik-ja/smartenroll/smartenroll-api-companion/) をご覧ください。

| ホステッドフロー (`access.verifik.co`) | URL パターン | 用途 |
| :--- | :--- | :--- |
| **SmartAccess サインイン** | `https://access.verifik.co/sign-in/{projectId}` | パスワードレス OTP、パスキー、マジックリンク、TOTP MFA、OIDC |
| **SmartEnroll (KYC v2)** | `https://access.verifik.co/verify/{projectId}` | エンドユーザー本人確認オンボーディング（フォーム、OCR、書類真贋判定、顔ライブネス） |
| **セッション引き継ぎ / 再開** | `https://access.verifik.co/s/{code}` | 中断した登録を再開するための短縮コードリンク |
| **アクションバインド Step-Up 認証** | `https://access.verifik.co/step-up/{challengeId}` | ES256 JWKS 証明を返すフェイルクローズ AAL2 チャレンジ（パスキー、TOTP、顔ライブネス、HumanID、KYC） |
| **ホステッド セキュリティ ポータル** | `https://access.verifik.co/account/security` | エンドユーザー向けパスキー・アクティブセッション・TOTP MFA のセルフサービス管理 |
| **法人確認（KYB）** | `https://access.verifik.co/verify-business` · `/k/{code}` | 法人資料、書類、および代表者の KYC |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | 共有可能なワンクリック・ホステッド検証リンク |

```html
<!-- カメラとパスキー権限付きでホステッド SmartEnroll v2 (verify) または SmartAccess (sign-in) フローを埋め込む -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik Verification Flow"
></iframe>
```

> **INFO: トークンはサーバー側で保管してください**
ホステッドプロジェクト URL には公開プロジェクト識別子が使われます。`VERIFIK_TOKEN` や `VERIFIK_API_TOKEN` の JWT をブラウザ JavaScript やモバイルアプリのバイナリに絶対に含めないでください。

---

## 2. セルフホスト REST API

すべての Verifik エンドポイントは `https://api.verifik.co`（`/v2/...` および `/v3/...`）配下にあり、標準的な `Authorization: Bearer ` ヘッダーで認証します。肥大化したラッパーライブラリは不要で、各言語の標準 HTTP クライアントでそのまま呼び出せます。

#### Node.js (fetch)

```javascript
export async function verifikGet(path, params = {}) {
  const url = new URL(path, "https://api.verifik.co");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }

  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    signal: AbortSignal.timeout(25_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Verifik ${res.status}: ${err.code || "ERROR"} - ${err.message || res.statusText}`);
  }
  return res.json();
}

// 例: コロンビア Cédula 照会
const person = await verifikGet("/v2/co/cedula", {
  documentType: "CC",
  documentNumber: "123456789",
});
```

#### Python (requests)

```python
import os
import requests

SESSION = requests.Session()
SESSION.headers.update({
    "Accept": "application/json",
    "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
})

def verifik_get(path: str, params: dict) -> dict:
    resp = SESSION.get(f"https://api.verifik.co{path}", params=params, timeout=25)
    resp.raise_for_status()
    return resp.json()

person = verifik_get("/v2/co/cedula", {"documentType": "CC", "documentNumber": "123456789"})
```

#### Go (net/http)

```go
req, err := http.NewRequest("GET", "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", nil)
if err != nil {
	return err
}
req.Header.Set("Accept", "application/json")
req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

client := &http.Client{Timeout: 25 * time.Second}
resp, err := client.Do(req)
```

#### PHP (cURL)

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => [
        "Accept: application/json",
        "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
    ],
]);
$result = json_decode(curl_exec($ch), true);
curl_close($ch);
```

---

## 3. 生体認証 Web & モバイルキャプチャパターン

Web（WebRTC `getUserMedia`）、iOS（`AVFoundation`）、または Android（`CameraX`）でカスタムカメラ UI を構築し、Verifik の生体認証・書類なりすまし対策 API へ画像を送信する際の推奨要件です。

### 顔ライブネス & 顔比較 (`POST /v2/face-recognition/liveness`)
- **シングルフレーム iBeta Level 2 PAD** — 首を振る・まばたきするといった煩雑なチャレンジは不要です。
- 十分な照明の下で正面から撮影し、顔バウンディングボックス **`224×224` px** 以上、外周余白 **`25` px** 以上、瞳孔間距離 **`≥ 80` px**、ピッチ/ヨー角 **`±30°`** 以内を確保してください。
- キャプチャ環境に応じた品質しきい値が適用されるよう、`os: "IOS" | "ANDROID" | "DESKTOP"` を正確に指定してください。
- 拒否理由コードやユーザーへの撮影ガイダンスは [顔画像要件](/verifik-ja/biometrics/face-image-requirements/) をご覧ください。

### 書類真贋判定 (`POST /v2/document-liveness`)
- 強いフラッシュ反射のない、マットで高コントラストな面の上で身分証全体を撮影してください。
- 生の Base64、`data:image/...;base64,...`、または許可された Verifik HTTPS URL（`JPEG`、`PNG`、`WebP`、`HEIC`、最大 **`8 MB`**）を送信してください。
- 判定項目ごとに `SOFT` / `REGULAR` / `HARD` のキャリブレーションを個別に調整できます — [インタラクティブデモ](/verifik-ja/demos/) で試用可能です。

---

## 4. SmartAccess SDK & 標準ベース認証（OIDC & パスキー）

依存関係ゼロの公式 SDK（`@verifik/access`、`@verifik/access-react`、`@verifik/access-nextjs`、`@verifik/access-angular`）または任意の標準 OIDC ライブラリ（`next-auth`、`openid-client`、`passport-openidconnect`、iOS/Android 向け `AppAuth`）を利用できます。

- **公式 npm パッケージ**:
  - [`@verifik/access`](/verifik-ja/access/sdks/core/) — 依存関係ゼロの Core TypeScript SDK（`~9.2 KB` gzipped; ブラウザ、Node.js 18+、Edge 対応）
  - [`@verifik/access-react`](/verifik-ja/access/sdks/react/) — React 18+/19+ Context、Hooks、`SignInButton`、`StepUpGuard`
  - [`@verifik/access-nextjs`](/verifik-ja/access/sdks/nextjs/) — Next.js App Router BFF ルートハンドラー、Edge ミドルウェア、`__Host-` AES-GCM 封印 Cookie
  - [`@verifik/access-angular`](/verifik-ja/access/sdks/angular/) — Angular 17+ スタンドアロンプロバイダー、Signals、関数型ガード、オリジン制限インターセプター
  - **[SmartAccess SDK 概要](/verifik-ja/access/sdks/)** をすべて見る
- **ディスカバリエンドポイント**: `/.well-known/openid-configuration`
- **公開署名鍵**: `/.well-known/jwks.json`
- **セキュリティ**: Authorization Code + PKCE（`S256`）、再利用検知付きリフレッシュトークンローテーション、FIDO2/WebAuthn パスキー（`acr: "aal2"`）、5 要素 Step-Up 認証、[ホステッド `/account/security` ポータル](/verifik-ja/access/security-portal/)、HMAC-SHA256 署名付き `auth.*` Webhook。

    - [OIDC プロバイダー & ES256 JWKS](/verifik-ja/access/oidc-and-jwks/): Authorization Code + PKCE の構成、ローテーション対応 JWKS による ID トークン検証、安全なリフレッシュトークンローテーションを実現します。

    - [パスキー、マジックリンク & TOTP](/verifik-ja/access/passkeys-magic-links-mfa/): ハードウェア支援 WebAuthn パスキー、使い捨てマジックリンク、RFC 6238 認証アプリ MFA を導入します。

---

## 5. AI エージェント & `@verifik/mcp`

公式 MCP サーバーおよび npm パッケージを使って、Cursor、Claude Code、VS Code Copilot、OpenAI Codex に最新スキーマ準拠の Verifik ツールを接続できます。

#### ホステッド MCP (HTTP)

```bash
# Claude Code — Streamable HTTP トランスポート
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### ローカル CLI (@verifik/mcp)

```bash
# npx 経由のローカル stdio トランスポート
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **MCP 完全ガイド**: [AI & MCP セットアップ](/verifik-ja/ai/mcp/)
- **モジュラーエージェントスキル**: [エージェントスキル](/verifik-ja/ai/skills/) · [生 `skill.md` ↗](/skill.md)
- **機械可読ドキュメント**: [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
