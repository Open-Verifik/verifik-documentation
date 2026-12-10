# インタラクティブデモ & シミュレーター

> ブラウザから実際の Verifik API を実行し、書類真贋判定の閾値テスト、SmartCheck の国別カバレッジ検索、SmartEnroll・SmartAccess・SmartReports フローを体験できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/demos/

実装コードを書く前に、ブラウザから **実際の Verifik API リクエスト** を実行できます。`ai.verifik.co` セッションを一度接続するか、トークン不要のコロンビア ID 無料マスクプレビューを今すぐ試し、書類真贋判定のシミュレーターと実リクエストを比較できます。

---

## 書類真贋判定キャリブレーションラボ（シミュレーター & ライブ）

**シミュレーター (0 クレジット)** で `SOFT`（`0.35`）・`REGULAR`（`0.50`）・`HARD`（`0.70`）の挙動を確認するか、**ライブ API (実リクエスト)** に切り替えて身分証画像をアップロードし、`POST /v2/document-liveness` を直接実行できます。

---

## プロダクト ウォークスルー

    - [SmartEnroll](/verifik-ja/smartenroll/): メール/SMS OTP、身分証 OCR、書類真贋判定、iBeta Level 2 顔ライブネス、公的データベース照会を 1 つのホスト型フローに統合します。

    - [SmartAccess](/verifik-ja/smartaccess/): FIDO2/WebAuthn パスキー、ES256 JWKS 対応 OAuth 2.0/OIDC、TOTP MFA、生体ステップアップ認証、HumanID ログインを提供します。

    - [SmartReports](/verifik-ja/smart-reports/run-a-smart-report/): POST /v2/smart-reports/run の 1 リクエストで複数検証、リスクスコアリング、HTML/PDF レポート生成、メール配信を完了します。

### Smart-Agent & MCP ライブテスト

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Smart-Agent 上で個別の SmartCheck エンドポイントを試し、実際の公的レスポンスを確認できます。

    - [生体認証 & HumanID ライブデモ](https://ai.verifik.co/smart-enroll/demos): Smart-Agent でパッシブ iBeta Level 2 顔ライブネス、1:1 照合、1:N 検索、ゼロ知識 HumanID をライブテストできます。

    - [Verifik MCP](/verifik-ja/ai/mcp/): Cursor・Claude Code・VS Code を https://mcp.verifik.co/mcp に接続し、無料のスキーマ探索を行えます。

---

## SmartCheck リアルタイム国別カバレッジ
