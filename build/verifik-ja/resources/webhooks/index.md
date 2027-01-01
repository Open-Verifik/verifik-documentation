# Webhook 概要

> Verifik の 3 つの Webhook パイプライン、リアルタイムイベントペイロード、HMAC-SHA256 署名検証、無停止シークレットローテーション、リトライおよび冪等性の総合ガイド。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/webhooks/

> **INFO: リアルタイムイベントコールバック**
Webhook により、非同期ワークフローの状態が変化した瞬間に Verifik からバックエンドへリアルタイムの HTTP `POST` コールバックが送信されます。**SmartEnroll (KYC & HumanID)**、**Document Liveness**、**SmartScan**、**SmartFleet**、**SmartBatch / SmartReports**、**SmartAccess Auth**、**Reports B2C** のすべてでポーリング処理が不要になります。

---

## 3 パイプライン Webhook アーキテクチャ

Verifik は製品サーフェスごとに最適化された 3 つの Webhook パイプラインを運用しています。連携対象の製品に合わせてパイプラインを選択してください:

| パイプライン | 管理 API | 対象製品 | ペイロードエンベロープ | 署名ヘッダー | リトライポリシー |
| --- | --- | --- | --- | --- | --- |
| **1. コアプラットフォーム Webhook** | `/v2/webhooks` & `/v2/webhook-events` | **SmartEnroll**、**SmartScan**、**Document Liveness**、**SmartFleet**、**SmartBatch / SmartReports**、**SmartSign** | `{ "type": "<event>", "object": { ... } }` | `X-Verifik-Signature: t=<unix>,v1=<hex>`（ローテーション時は 24 時間デュアル `v1` 送信、旧 Webhook はローテーションまで未署名） | **最大 6 回リトライ**: `1m`、`5m`、`15m`、`1h`、`4h`、`12h`（±10% ジッター、`410 Gone` で即時停止） |
| **2. SmartAccess 認証 Webhook** | `/v3/auth/webhooks` | **SmartAccess** ID・セッションライフサイクル（13 種の `auth.*` イベント） | `{ "id", "type", "created", "data" }` | `X-Verifik-Signature: t=<unix>,v1=<hex>` | デッドレター確認付きマネージド非同期配信（[SmartAccess Webhook](/verifik-ja/access/users-sessions-webhooks)） |
| **3. Reports B2C Webhook** | `/v3/reports-b2c/webhooks` | **Reports B2C** 注文、プリペイドパック購入、PDF エクスポート、共有リンク | `{ "webhook_type", "status", "order_id" / "pack_order_id", "data" }` | `X-Signature-V2`（正規化 JSON の HMAC-SHA256）+ `X-Signature-V2-Previous`（24 時間猶予） | **合計 3 回試行**: 初回 + `15s`、`60s`（[Reports B2C Webhook](/verifik-ja/resources/reports-b2c-webhooks)） |

---

## コアプラットフォーム Webhook (`/v2/webhooks`)

### ペイロードエンベロープ

コアプラットフォームのすべての Webhook は `Content-Type: application/json` の HTTP `POST` として、フラットな 2 フィールドの JSON エンベロープで配信されます:

```json
{
  "type": "onboarding_app_registration_completed",
  "object": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "status": "COMPLETED",
    "project": "66df24f4c80823e06a348010",
    "projectFlow": "66df24f4c80823e06a348019",
    "email": "user@example.com",
    "phone": "+573001234567",
    "zelfKey": {
      "enabled": true,
      "mode": "human_id",
      "outputFormat": "qr_code"
    },
    "createdAt": "2026-10-30T22:24:10.000Z",
    "updatedAt": "2026-10-30T22:25:00.000Z"
  }
}
```

- **`type`** — 完全なイベント名。ProjectFlow スコープのイベント（SmartEnroll / SmartAccess ログイン）では `${projectFlow.type}_` が接頭辞として付きます（例: `onboarding_app_registration_completed`、`onboarding_document_liveness_failed`）。製品単位イベントは製品固有の接頭辞を使用します（例: `document_liveness_completed`、`fleet_alert_soat_expiring`、`smart_batch_batch_completed`）。
- **`object`** — 主要エンティティのスナップショット（`appRegistration`、`documentValidation`、`documentLiveness`、`emailValidation`、`phoneValidation`、`biometricValidation`、`fleetAlert`、`batch` など）。機密の OTP コードは送信前に削除されます。

全イベントカタログは [対応イベント一覧](/verifik-ja/resources/supported-events) を参照してください。

### 標準配信ヘッダー

コアプラットフォームのすべての配信には以下の HTTP ヘッダーが含まれます:

| ヘッダー | 説明 |
| --- | --- |
| `User-Agent` | `Verifik-Webhooks/2.0` |
| `X-Verifik-Event` | イベントの正確な `type` 文字列（`payload.type` と同一） |
| `X-Verifik-Event-Id` | すべてのリトライ試行で共通の一意なイベント ID — **冪等性キー**として使用します |
| `X-Verifik-Timestamp` | Verifik が署名・送信した Unix タイムスタンプ（秒） |
| `X-Verifik-Attempt` | 1 始まりの試行回数（初回配信は `1`、リトライは `2`–`7`） |
| `X-Verifik-Signature` | `t=<unix>,v1=<hex>` 形式の HMAC-SHA256 署名（24 時間シークレットローテーション中は新旧 2 つの `v1` を送信） |

> **TIP: 既存 Webhook の後方互換性**
`POST /v2/webhooks` で新規作成した Webhook は自動的に `whsec_...` 署名シークレットを生成し（作成レスポンスで **1 回のみ** 返却）、すべての送信リクエストに `X-Verifik-Signature` を付与します。署名機能導入前に作成されたレガシー Webhook は、[`POST /v2/webhooks/:id/rotate-secret`](/verifik-ja/resources/rotate-webhook-secret) を呼び出して無停止で HMAC 署名を有効化するまで、標準の `X-Verifik-*` ヘッダー付き（未署名）で継続配信されます。

### イベントサブスクリプションフィルター (`events`)

デフォルト（`events: []`）では、紐づく ProjectFlow または製品スコープのすべてのイベントを受信します。Webhook 作成・更新時に `events` 配列を指定することで受信対象を絞り込めます:

- **完全一致**: `["onboarding_app_registration_completed", "onboarding_document_liveness_failed", "document_liveness_failed"]`
- **前方一致ワイルドカード**: `["onboarding_*", "document_liveness_*", "fleet_*", "smart_batch_*"]`
- **全イベント**: `[]` または `["*"]`

> **NOTE: 単体 Document Liveness イベント**
単体 `POST /v2/document-liveness` または SmartScan 再実行から発行される製品イベント（`document_liveness_completed` および `document_liveness_failed`）は、`document_liveness_*`、`document_liveness_completed`、または `document_liveness_failed` を明示的に購読している有効なクライアント Webhook に配信されます。SmartEnroll ステップ 2 の失敗イベント（`onboarding_document_liveness_failed`）は常に ProjectFlow に紐づく Webhook へ配信されます。

---

## 署名検証と冪等性

Verifik はタイムスタンプを前置した生の UTF-8 リクエストボディに対して **HMAC-SHA256** で `X-Verifik-Signature` を計算します:

```text
signed_payload = "<timestamp>.<raw_request_body>"
expected_hex   = HMAC-SHA256(signing_secret, signed_payload)
```

受信したコアプラットフォーム Webhook を安全に検証する手順:

1. JSON パーサーが空白やキー順を変更する前に、**正確な生リクエストボディ（raw body）のバイト列**を取得します。
2. `X-Verifik-Signature` から `t=<timestamp>` と **すべての** `v1=<hex>` 署名を解析します（24 時間ローテーション中は 2 つの `v1` が含まれる場合があります）。
3. リプレイ攻撃を防ぐため、`t` が現在の Unix 時刻と **300 秒**（5 分）以上乖離しているリクエストを拒否します。
4. `HMAC-SHA256(secret, "<timestamp>.<rawBody>")` を計算し、**定数時間比較（constant-time comparison）**で各 `v1` と照合します。
5. リトライによる重複処理を防ぐため、DB またはキャッシュで `X-Verifik-Event-Id` を重複排除します。

#### Node.js (Express)

```javascript
const express = require('express');
const crypto = require('crypto');

const app = express();
const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET; // whsec_...
const processedEventIds = new Set();

function verifyVerifikSignature(rawBody, signatureHeader, secret, toleranceSec = 300) {
  if (!signatureHeader || !secret) return false;

  let timestamp = null;
  const signatures = [];
  for (const part of signatureHeader.split(',')) {
    const [key, value] = part.trim().split('=');
    if (key === 't') timestamp = Number(value);
    if (key === 'v1' && value) signatures.push(value);
  }

  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > toleranceSec) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, 'utf8');
    return sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf);
  });
}

app.post(
  '/webhooks/verifik',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const rawBody = req.body.toString('utf8');
    const sigHeader = req.headers['x-verifik-signature'];
    const eventId = req.headers['x-verifik-event-id'];

    if (!verifyVerifikSignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    if (eventId && processedEventIds.has(eventId)) {
      return res.status(200).json({ received: true, duplicate: true });
    }
    if (eventId) processedEventIds.add(eventId);

    const { type, object } = JSON.parse(rawBody);
    res.status(200).json({ received: true });

    console.log('Verified Verifik event:', { eventId, type, id: object?._id });
  }
);

app.listen(3000, () => console.log('Webhook listener running on port 3000'));
```

#### Next.js (App Router)

```typescript
import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

const WEBHOOK_SECRET = process.env.VERIFIK_WEBHOOK_SECRET ?? '';

function verifySignature(rawBody: string, header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  let timestamp = NaN;
  const v1List: string[] = [];

  for (const segment of header.split(',')) {
    const [k, v] = segment.trim().split('=');
    if (k === 't') timestamp = Number(v);
    if (k === 'v1' && v) v1List.push(v);
  }

  if (!Number.isFinite(timestamp) || v1List.length === 0) return false;
  if (Math.abs(Math.floor(Date.now() / 1000) - timestamp) > 300) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  return v1List.some((candidate) => {
    const buf = Buffer.from(candidate, 'utf8');
    return buf.length === expectedBuf.length && crypto.timingSafeEqual(buf, expectedBuf);
  });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const sigHeader = req.headers.get('x-verifik-signature');
  const eventId = req.headers.get('x-verifik-event-id');

  if (!verifySignature(rawBody, sigHeader, WEBHOOK_SECRET)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const { type, object } = JSON.parse(rawBody);
  console.log('Verifik webhook:', { eventId, type, entityId: object?._id });

  return NextResponse.json({ received: true });
}
```

#### Python (FastAPI)

```python
import hashlib
import hmac
import json
import os
import time
from fastapi import FastAPI, HTTPException, Request, status

app = FastAPI()
WEBHOOK_SECRET = os.environ.get("VERIFIK_WEBHOOK_SECRET", "")
PROCESSED_EVENTS: set[str] = set()

def verify_verifik_signature(raw_body: bytes, header: str | None, secret: str, tolerance_sec: int = 300) -> bool:
    if not header or not secret:
        return False

    timestamp = None
    signatures: list[str] = []
    for part in header.split(","):
        if "=" not in part:
            continue
        key, val = part.strip().split("=", 1)
        if key == "t" and val.isdigit():
            timestamp = int(val)
        elif key == "v1" and val:
            signatures.append(val)

    if timestamp is None or not signatures:
        return False
    if abs(int(time.time()) - timestamp) > tolerance_sec:
        return False

    signed_payload = f"{timestamp}.".encode("utf-8") + raw_body
    expected = hmac.new(secret.encode("utf-8"), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, sig) for sig in signatures)

@app.post("/webhooks/verifik")
async def handle_verifik_webhook(request: Request):
    raw_body = await request.body()
    sig_header = request.headers.get("x-verifik-signature")
    event_id = request.headers.get("x-verifik-event-id")

    if not verify_verifik_signature(raw_body, sig_header, WEBHOOK_SECRET):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid signature")

    if event_id and event_id in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}
    if event_id:
        PROCESSED_EVENTS.add(event_id)

    payload = json.loads(raw_body.decode("utf-8"))
    event_type = payload.get("type")
    entity = payload.get("object", {})
    print(f"Verified event {event_id}: {event_type} ({entity.get('_id')})")

    return {"received": True}
```

#### Go (net/http)

```go
package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"io"
	"log"
	"math"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"
)

var (
	webhookSecret = os.Getenv("VERIFIK_WEBHOOK_SECRET")
	seenEvents    sync.Map
)

func verifySignature(rawBody []byte, header, secret string) bool {
	if header == "" || secret == "" {
		return false
	}
	var ts int64
	var sigs []string
	for _, part := range strings.Split(header, ",") {
		kv := strings.SplitN(strings.TrimSpace(part), "=", 2)
		if len(kv) != 2 {
			continue
		}
		if kv[0] == "t" {
			ts, _ = strconv.ParseInt(kv[1], 10, 64)
		} else if kv[0] == "v1" && kv[1] != "" {
			sigs = append(sigs, kv[1])
		}
	}
	if ts == 0 || len(sigs) == 0 {
		return false
	}
	if math.Abs(float64(time.Now().Unix()-ts)) > 300 {
		return false
	}

	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(strconv.FormatInt(ts, 10) + "."))
	mac.Write(rawBody)
	expected := hex.EncodeToString(mac.Sum(nil))

	for _, sig := range sigs {
		if hmac.Equal([]byte(expected), []byte(sig)) {
			return true
		}
	}
	return false
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	rawBody, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "failed to read body", http.StatusBadRequest)
		return
	}

	if !verifySignature(rawBody, r.Header.Get("X-Verifik-Signature"), webhookSecret) {
		http.Error(w, "invalid signature", http.StatusUnauthorized)
		return
	}

	eventID := r.Header.Get("X-Verifik-Event-Id")
	if eventID != "" {
		if _, loaded := seenEvents.LoadOrStore(eventID, true); loaded {
			w.WriteHeader(http.StatusOK)
			_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
			return
		}
	}

	var envelope struct {
		Type   string         `json:"type"`
		Object map[string]any `json:"object"`
	}
	if err := json.Unmarshal(rawBody, &envelope); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}

	log.Printf("Verified Verifik event %s: %s", eventID, envelope.Type)
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))
}

func main() {
	http.HandleFunc("/webhooks/verifik", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

## 配信保証・リトライ・セキュリティ

### ノンブロッキング配信とタイムアウト
コアプラットフォームの Webhook 配信は非同期で実行されるため、受信側エンドポイントが遅延または停止していてもエンドユーザーの SmartEnroll や検証 API にレイテンシは加算されません。各 Webhook の `timeoutMs` は設定可能です（デフォルト **`10000` ms**、許容範囲 `2000`–`15000` ms）。HTTP `2xx` 応答は成功として記録されます。

### 指数バックオフ リトライスケジュール
サーバーが非 `2xx` を返した場合、タイムアウト、またはネットワークエラーが発生した場合、Verifik は ±10% のジッター付きで最大 **6 回の自動リトライ** をスケジュールします:

| リトライ回数 | 前回失敗からの待機時間 |
| --- | --- |
| リトライ 1 (`X-Verifik-Attempt: 2`) | **1 分** |
| リトライ 2 (`X-Verifik-Attempt: 3`) | **5 分** |
| リトライ 3 (`X-Verifik-Attempt: 4`) | **15 分** |
| リトライ 4 (`X-Verifik-Attempt: 5`) | **1 時間** |
| リトライ 5 (`X-Verifik-Attempt: 6`) | **4 時間** |
| リトライ 6 (`X-Verifik-Attempt: 7`) | **12 時間** |

- **`410 Gone` または SSRF ブロック時はリトライ停止**: HTTP `410 Gone` を返すと、その配信のリトライは恒久的に停止します。
- **`Retry-After` 対応**: HTTP `429` または `503` 応答では、数値の `Retry-After` ヘッダー（`60`〜`3600` 秒にクランプ）を尊重します。
- **手動再送**: [`PUT /v2/webhook-events/:id/resend`](/verifik-ja/resources/webhook-events) からいつでも過去のイベントを確認・再送できます。

### SSRF 保護と HTTPS 強制
- 本番 Webhook URL は有効な TLS 証明書を持つ **`https://`** である必要があります。
- プライベート IP 範囲、ループバックホスト（`localhost`、`127.0.0.1`、`::1`）、クラウドメタデータ IP（`169.254.169.254`）、内部ホスト名は外向き接続の前に Verifik の SSRF バリデーターによってブロックされます。

### 一時データ保持と終端イベント
SmartEnroll プロジェクトで **データ保持（`ephemeral` モード）** を有効にしている場合、Verifik は保持期間に従って PII や生体データをパージする**前に**終端 Webhook イベント（`onboarding_app_registration_completed`、`onboarding_app_registration_failed`、または `onboarding_app_registration_completed_without_kyc`）を配信します。終端イベントを受信したら必要な項目を直ちに永続化してください。詳細は [データ保持](/verifik-ja/smartenroll/data-retention) をご覧ください。

---

## 関連リソース

- [Webhook 連携ガイド](/verifik-ja/resources/webhook-integration) — Express `express.raw()` HMAC 検証と `POST /v2/webhooks/test` によるローカル構築
- [対応イベント一覧](/verifik-ja/resources/supported-events) — コアプラットフォームのイベントサフィックスと完全 `type` カタログ
- [Smart Enroll (KYC) Webhook](/verifik-ja/resources/smart-enroll-kyc-webhooks) — オンボーディングタイムライン、ステップ 2 書類ライブネス、HumanID (`zelfKey`)、手動確認
- [SmartFleet Webhook](/verifik-ja/resources/smart-fleet-webhooks) — 車両監視 `fleet_alert_*` イベント
- [SmartReports Webhook](/verifik-ja/resources/smart-reports-webhooks) — `smart_batch_*` レポート・バッチライフサイクルイベント
- [Reports B2C Webhook](/verifik-ja/resources/reports-b2c-webhooks) — `/v3/reports-b2c/webhooks` 正規化 JSON 署名と注文イベント
- [SmartAccess 認証 Webhook](/verifik-ja/access/users-sessions-webhooks) — `/v3/auth/webhooks`（`auth.*` イベント）
- [Webhook オブジェクト](/verifik-ja/resources/the-webhook-object) · [Webhook 作成](/verifik-ja/resources/create-a-webhook) · [Webhook テスト](/verifik-ja/resources/test-a-webhook) · [Webhook シークレットローテーション](/verifik-ja/resources/rotate-webhook-secret) · [Webhook イベントと再送](/verifik-ja/resources/webhook-events)
