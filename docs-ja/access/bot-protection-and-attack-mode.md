---
id: bot-protection-and-attack-mode
title: ボット・不正対策 & アタックモード
description: SmartAccess の 6 ポリシーによるボット/不正対策シールド、永続デバイスブロックリスト、ワンクリックアタックモードを設定します
slug: /access/bot-protection-and-attack-mode
---

# ボット・不正対策 & アタックモード

SmartAccess Phase 2 には、ログイン・OTP・マジックリンクの各エンドポイントを自動化された不正利用やアカウント乗っ取りから保護するため、設定可能な **6 ポリシー認証リスクシールド**、永続的な **デバイスフィンガープリント & ブロックリスト**、および **ワンクリックアタックモード（One-Click Attack Mode）** が含まれています。

---

## 1. 6 つのセキュリティポリシー

各ポリシーは個別に `"off"`、`"log"`、`"challenge"`、`"verify"`（Step-Up）、または `"block"` に設定できます。

| ポリシー | キー | デフォルトトリガー |
| --- | --- | --- |
| **ボット検知 (Bot Detection)** | `policies.botDetection` | 正規化自動化スコア `>= 0.8`（ヘッドレス / WebDriver / ソフトウェアラスタライザー / UA / テレメトリ信号） |
| **クレデンシャルスタッフィング (Credential Stuffing)** | `policies.credentialStuffing` | `15` 分以内に同一 IP またはデバイスから `>= 10` 個の異なるアカウントへの試行 |
| **ブルートフォースロックアウト (Brute Force Lockout)** | `policies.bruteForce` | `>= 5` 回連続失敗 → 段階的ロックアウト（`15m → 1h → 24h`）+ `auth.account_locked` 署名付き Webhook |
| **使い捨てメールブロック (Disposable Email Blocking)** | `policies.disposableEmail` | 一時メール・捨てアドドメインをブロック（例: `mailinator.com`、`yopmail.com`、`10minutemail.com`） |
| **危険ネットワーク検知 (Risky Network Detection)** | `policies.riskyNetwork` | Tor 出口ノード、VPN、プロキシ、クラウドデータセンター ASN を検知 |
| **不可能な移動 (Impossible Travel)** | `policies.impossibleTravel` | ユーザーの既知の最終デバイス位置から `> 500 km` 離れた場所へ `> 1,000 km/h` の速度でのログインをフラグ検知 |

---

## 2. ワンクリックアタックモード（One-Click Attack Mode）

クレデンシャルスタッフィングや OTP 乱用（OTP-pumping）攻撃の発生時に、**`1h`**、**`6h`**、または **`24h`** の間アタックモードを有効化できます（期間経過後に自動解除）。

- **パスキー / 生体認証 / HumanID** の使用を必須化します（OTP およびマジックリンクのリクエストは `403:attack_mode_active` で拒否）。
- 新規サインアップを一時停止します（`pauseNewSignups: true`）。
- 危険なネットワークをブロックします（`blockRiskyNetworks: true`）。

```http
POST https://api.verifik.co/v3/auth/protection/:projectFlowId/attack-mode
Authorization: Bearer <OPERATOR_JWT>
Content-Type: application/json
```

```json
{
  "enabled": true,
  "durationHours": 6
}
```

---

## 3. オペレーター保護ポリシー & デバイスブロックリスト API

| エンドポイント | メソッド | 説明 |
| --- | --- | --- |
| `/v3/auth/protection/:projectFlowId` | `GET` | 現在の 6 ポリシー構成、アタックモード状態、24 時間統計を取得 |
| `/v3/auth/protection/:projectFlowId` | `PUT` | 6 ポリシーや各しきい値の任意の組み合わせを更新 |
| `/v3/auth/protection/:projectFlowId/attack-mode` | `POST` | アタックモードを有効化（`durationHours: 1 \| 6 \| 24`）または無効化 |
| `/v3/auth/protection/:projectFlowId/devices` | `GET` | 追跡対象の `AuthDevice` フィンガープリント一覧を取得（`?status=blocked`、`?duplicatedOnly=true`） |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/block` | `POST` | デバイスフィンガープリントをブロック（以降の試行では `403:device_blocked` を返却） |
| `/v3/auth/protection/:projectFlowId/devices/:deviceId/unblock` | `POST` | ブロック済みデバイスを `trusted` に復元 |
| `/v3/auth/protection/:projectFlowId/events` | `GET` | ページネーション対応の `AuthRiskEvent` 監査ログ（`?decision=block\|challenge\|verify\|log`） |

新しく観測されたすべてのユーザーデバイスは署名付き **`auth.new_device`** Webhook を発火し、複数アカウントで同一のデバイスフィンガープリントが共有された場合は自動的に `duplicatedDevice: true` フラグが付与されます。
