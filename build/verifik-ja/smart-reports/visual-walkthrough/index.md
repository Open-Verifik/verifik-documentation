# SmartReports 画面で見る手順ガイド

> SmartBatch ワークスペース、シンプルモードのパック、Verifik Default Studio、Custom PDF Builder、クレジット不要のプレビューを画像付きで順に説明します。
> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/visual-walkthrough/

**Smart-Agent ポータル**で SmartReport を作成、デザイン、プレビュー、配信するまでの流れを説明します。検証項目の選択から、印刷できる PDF の書き出しまでを扱います。画像は英語の画面です。

> **TIP: サンドボックスで安全に試せます**
テンプレートのデザインやプレビューの間は、上部バーの切り替えを **Sandbox** にしてください。サンドボックスのプレビューとサンプル PDF は模擬データを使い、費用は **`$0.00`** です。本番のクレジットは消費されず、実際の個人情報も照会されません。

```mermaid
flowchart LR
    A["1. SmartBatch ワークスペース\n(カード / 表)"] --> B["2. 検証項目を選ぶ\n(シンプルモード)"]
    B --> C{"3. デザインモードを選ぶ"}
    C -->|"オプション A (既定)"| D["4. Verifik Default Studio\n(固定の A4 レポート)"]
    C -->|"オプション B (上級)"| E["5. Custom PDF Builder\n(自由なキャンバス)"]
    D --> F["6. プレビュー ($0.00)\nと配信"]
    E --> F
```

---

## 1. SmartBatch ワークスペースでフローを管理・絞り込む

**SmartReports → SmartBatch** (`/smart-batch/workspace`) を開くと、保存した設定とレポートテンプレートを 1 か所で確認できます。

- **更新が新しい順:** 自分の設定は、設定と紐づくレポートテンプレートの最終更新順に並び、複製していないシステムプリセットより前に表示されます。
- **すばやい絞り込み:** 名前、ID、国、エンドポイントで検索し、レポートのデザインモード (**All** / **Verifik Default** / **PDF Builder**)、国、チームで絞り込めます。
- **Cards 表示と Table 表示:** エンドポイントとレポートのサムネイルが見えるカードと、コンパクトな運用向けの表を切り替えられます。

![検索、モードの絞り込み、先頭に並ぶ自分の設定、すぐに使えるテンプレートが見える SmartBatch ワークスペースの Cards 表示](/img/smartreports/01-workspace-cards.png)

### Table 表示とすぐに使えるテンプレート

ツールバーの **Table** をクリックすると、ステータス、デザインモード、エンドポイント数、チーム、最終更新日、クイック操作をまとめた一覧が表示されます。複製していない **Ready-to-use templates** は下の専用セクションに表示されるため、使用中のフローが見やすく保たれます。

![すぐに使えるテンプレートが下のセクションに分かれた SmartBatch ワークスペースの Table 表示](/img/smartreports/02-workspace-table.png)

---

## 2. シンプルモードで検証項目をすばやく選ぶ

**+ Create Configuration** をクリックするか `/smart-reports/builder` を開くと、数秒で検証フローを組み立てられます。

- 用途別のプリセットから始めます (**HR / Employees**、**Landlords / Tenants**、**Compliance / AML**、**Quick ID Check** など)。
- 任意のコンプライアンス、PEP、国際監視リストのブロックを、個々のソース単位でオン・オフできます。
- 連携した照会は、最初の本人確認で検証された本人情報を自動的に引き継ぐため、エンドユーザーが入力するのは書類の種類と番号だけです。

![用途別のプリセットと任意のコンプライアンスブロックが見える SmartReports Builder のシンプルモード](/img/smartreports/03-simple-mode-packs.png)

---

## 3. デザインモードを選ぶ

レポートのレイアウトは、完全に独立した 2 つのデザインモードから選べます。

| オプション | `renderMode` | おすすめの用途 |
| --- | --- | --- |
| **オプション A: Verifik Default** *(新しいレポートの既定)* | `"system_dossier"` | レイアウトと改ページが崩れない、統一された印刷向けの A4 レポート。 |
| **オプション B: Custom PDF Builder** | `"builder"` | ドラッグ＆ドロップのセクション、グラフ、透かし、署名を使った、独自の複数ページデザイン。 |

![オプション A Verifik Default とオプション B Custom PDF Builder の選択カード](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Verifik Default Studio でブランドと言語を設定する

**Verifik Default** モードでは、どの PDF もきれいに印刷できるように A4 レポートの構成が固定されています。左のパネルで次の項目を設定します。

- **レポートの言語 (`ES | EN`):** レポート内の見出し、セクションのタイトル、項目名、ステータスバッジを翻訳します。
- **ブランド:** ロゴをアップロードし、会社名、アクセントカラー (`#RRGGBB`)、連絡先メール、WhatsApp または電話番号を設定します。
- **Trust Score の要約:** Trust Score のヘッダーブロックの表示・非表示を切り替えます。
- **ホワイトラベルの課金状況:** Verifik ロゴの削除がプランに含まれるか (`$0.00 / report`)、Starter/PAYG の追加機能を使うか (`+$1.00 USD / report`。本番の生成・ダウンロード・送信・署名付きリンクで 1 回だけ課金され、プレビューとサンドボックスでは常に `$0.00`) を表示します。

![固定の A4 レポートのプレビュー、言語の切り替え、ホワイトラベルの設定が見える Verifik Default Studio](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Custom PDF Builder で自由にレイアウトを編集する

見た目を細かく調整したい場合は、**Your lookups** の上にあるモードの切り替えで **PDF Builder** に変更します。ブロックの移動、サイズ変更、装飾、テキスト・図形・グラフの追加、透かしや電子署名の設定ができ、いつでも **Verifik Default** に戻せます。

![Your lookups の上にモードの切り替えがある Custom PDF Builder のドラッグ＆ドロップのキャンバス](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. プレビュー、実行、配信

**Continue →** (または設定・テンプレートのカードの **Preview**) をクリックすると、**`$0.00`** で A4 レポートを確認できます。ヘッダーバーで `ES | EN` を切り替え、**3 Deliver** に進んで、PDF の生成・ダウンロード、短期間有効な署名付きリンクの作成、メールでの送信を行います。

![全幅の Verifik Default レポートと ES/EN の切り替えが見える SmartReport のステップ 2 Preview](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Report Templates のデザインを再利用する

**Report Templates** タブで、再利用するデザインを管理します。

- **My Templates** には自分のテンプレートが更新の新しい順に先に表示され、`⋮` メニューから ID のコピー、編集、チームの割り当て、JSON の書き出し、削除ができます。
- **System Presets** では、Verifik が用意したテンプレートをワンクリックでプレビューまたは複製できます。

![My Templates と System Presets がプレビューのサムネイル付きで見える Report Templates タブ](/img/smartreports/08-templates-tab.png)

---

## 次のステップ

- [SmartReports の概要](/verifik-ja/smart-reports): 構成、料金表、ホワイトラベルの課金ルール、スコアプロファイル。
- [ブランディング権限の取得](/verifik-ja/smart-reports/get-branding-entitlement): ホワイトラベルを利用できるかをプログラムで確認します (`GET /v2/smart-report-templates/branding-entitlement`)。
- [ヘッドレス API ガイド](/verifik-ja/smart-reports/headless-api-guide): UI なしで、バックエンドからレポートとバッチを実行します。
