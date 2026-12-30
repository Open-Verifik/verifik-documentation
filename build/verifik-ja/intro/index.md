# Verifik へようこそ

> Verifik は、KYC/KYB、生体認証、顔認識、データベース照会を備えたノーコードの本人確認を提供します。API または用意された画面で、すばやく安全にユーザーを登録できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/intro/

Verifik は、本人、企業、車両、生体認証、身元調査、認証、レポートをひとつにまとめた検証プラットフォームです。ノーコードの Smart-Agent ポータルから始めることも、ホスト型の検証フローを組み込むことも、REST API を直接呼び出すことも、MCP で Verifik をコーディングエージェントに接続することもできます。

    **連携を開発していますか?**
    API カタログから始めて、REST または MCP で最初のリクエストを完了しましょう。

  [AI / MCP で始める →](/verifik-ja/ai/mcp)

## 必要なものを選ぶ

設定済みの環境がほしい場合はガイド付きの製品を、自社製品に Verifik を組み込む場合は API と MCP をお使いください。

    - [SmartCheck](/verifik-ja/smartcheck): 本人確認、KYB、車両、専門資格、身元調査を含む Verifik のカタログを検索できます。ソースをひとつずつ実行し、結果を確認し、API の入力を試せます。

    - [SmartEnroll](/verifik-ja/smartenroll): 書類の撮影、OCR、書類ライブネス、顔の生体認証、データベース検証、身元調査、審査フローを備えた、自社ブランドの KYC 登録を作成できます。

    - [SmartAccess](/verifik-ja/smartaccess): メールと電話の OTP、パスキー、マジックリンク、TOTP MFA、顔認証、OIDC、セッション、署名付き Webhook で、パスワードなしのログインを作成できます。

    - [SmartScan](/verifik-ja/smart-scan): OCR、プロンプトによるスキャン、エージェントワークフロー、バーコード対応、検証にすぐ使える構造化フィールドで、書類のデータを取得・抽出できます。

    - [SmartBatch](/verifik-ja/smart-batch): ファイルまたは API から多数のカタログ照会を実行し、依存する検証ステップをつなぎ、非同期で処理し、行ごとの進捗と費用を確認できます。

    - [SmartReports](/verifik-ja/smart-reports): 複数ソースの検証結果を、再利用できるテンプレート、検証スコア、Webhook、メール送信、ヘッドレス API を備えたスコア付きの HTML/PDF レポートにまとめます。

## 不正対策と生体認証の API

    - [書類ライブネス](/verifik-ja/resources/document-liveness): 画面の再撮影、印刷コピー、顔写真の差し替え、デジタル加工を 1 回の API 呼び出しで検出します。しきい値を設定でき、フォレンジックレポートも選べます。

    - [生体認証と顔ライブネス](/verifik-ja/biometrics): iBeta レベル 2 のパッシブ顔ライブネス、1:1 の顔比較、1:N の顔検索、ゼロ知識の HumanAuthn 証明を利用できます。

## 開発者向けツール

    - [REST API リファレンス](/verifik-ja/api-reference/overview): ホスト型フロー、文書化された 240 以上の国別エンドポイント、SmartBatch と SmartReports のオーケストレーション、管理 API、AI 向けの連携プロンプトをご覧ください。

    - [MCP と AI エージェント](/verifik-ja/ai/mcp): Claude、Cursor、VS Code などの MCP クライアントに、アカウント単位のライブカタログを提供します。クレジットを使う呼び出しの前に、スキーマを安全に確認できます。

## 製品の組み合わせ方

1. [SmartCheck Playground](https://ai.verifik.co/postman) で本人、企業、車両、身元調査のソースを**見つけて試します** (キーの管理は [API Keys](https://ai.verifik.co/settings/api-key))。
2. [SmartEnroll](https://ai.verifik.co/smart-enroll/projects)、[SmartScan](https://ai.verifik.co/smart-enroll/smart-scan)、[SmartAccess](https://ai.verifik.co/smart-access/projects) で**ユーザーの手続きを受け付けます**。
3. [SmartBatch](https://ai.verifik.co/smart-reports/batch) で**繰り返しの検証を自動化します**。
4. [SmartReports Builder](https://ai.verifik.co/smart-reports/builder)、検証スコア、[SmartMonitor の Webhook](https://ai.verifik.co/smart-monitor/webhooks) で**結果を判断につなげます**。
5. REST、ホスト型フロー、SDK、MCP で**すべてを連携します**。

> **TIP: 始め方を選ぶ**
個人や企業を登録する場合は [SmartEnroll](/verifik-ja/smartenroll) から、ユーザーのログインには [SmartAccess](/verifik-ja/smartaccess) から始めてください。プログラムで連携する場合は、[API リファレンスの概要](/verifik-ja/api-reference/overview)または [SmartCheck](/verifik-ja/smartcheck) から始めてください。
