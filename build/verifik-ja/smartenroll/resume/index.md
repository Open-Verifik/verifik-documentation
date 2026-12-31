# 未完了の登録を再開する

> 検証を始めて途中で離れた人を SmartEnroll に戻します
> Canonical docs: https://docs.verifik.co/verifik-ja/smartenroll/resume/

**SmartEnroll** を始めた人が、途中（メールは完了、本人確認書類は未完了）で離れました。戻ってきたときに、同じメールで最初からやり直しては**いけません**。2 つ目の登録を作成しようとして **already registered** で失敗します。

すでに始めた登録の**新しいリンク**を送ってください。最後に完了したステップから続けられます。

![SmartEnroll の再開フロー: 検証を開始、途中で離脱、後で戻る、新しいリンクを送信、最後のステップから継続](/img/smartenroll/resume-enrollment-flow.png)

新しいリンクの送り方は 2 つあります。**Verifik の Resend link** を使う方法と、**アプリから Verifik に新しいリンクを要求する**方法です。

## 新しいリンクを送る 2 つの方法

        <h3>In Verifik</h3>

        Open the enrollment, choose **Resend link**, then copy it or email it. Done.

        <h3>In your application</h3>

        When they click Continue Verification, ask Verifik for a new link and send them there.

---

## Verifik で

Verifik で登録を開き、**Resend link** を使います。URL をコピーするか、メールで送信できます。[管理者 KYC 審査](/verifik-ja/smartenroll/smartenroll-admin-kyc-review#resend-enrollment-link)画面と同じ操作です。

![Verifik で登録リンクを再送する](/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png)

ユーザーにはこの新しいリンクを開いてもらいます。期限が切れた元の招待は送らないでください。

> **TIP**
最初のリンクがまだ有効なら、そのまま使えます。約 2 時間で期限が切れるため、フォームの再入力を求めるのではなく、新しいリンクを送ってください。

---

## アプリケーションで

1. 検証の**開始**時に、Verifik が返す登録 ID を保存します。
2. **Continue Verification** がクリックされたら、同じ ID の**新しい**リンクを Verifik に要求します。
3. その新しい URL に遷移させます。新規登録ではなく、最後のステップから再開します。

リクエスト本文とレスポンスについては、[App Registration リンクの再送](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)をご覧ください。

:::important
同じメールや電話番号で 2 つ目の登録を作成しないでください。保存した ID で新しいリンクを要求します。

---

## 「登録済み」と表示される理由

    <h3>The first link expired</h3>

    The first SmartEnroll link lasts about **two hours**. After that, opening it again shows the sign-up form. Submitting the same email (or phone) fails because that enrollment already exists. A new link skips the form and continues the original enrollment.

---

## 新しいリンクを送れる対象

進行中（開始済みで未完了）の登録は再開できます。登録が**完了**または**失敗**した後は、リンクを再送できません。

### 使ってはいけない方法

| 避けること | 理由 |
| --- | --- |
| 同じメールや電話番号で新しい登録を始める | 再開ではなく 2 つ目の登録になります |
| 登録の照会やステータスの同期 | 新しいホスト型リンクは発行されません |
| 記録にある `smartLink` | ホスト型 SmartEnroll ではなく別の製品（`link.verifik.co`）です |

---

## 関連項目

- [App Registration リンクの再送](/verifik-ja/resources/app-registrations/resend-an-app-registration-link): API のリクエストとレスポンス
- [App Registration の作成](/verifik-ja/resources/app-registrations/create-an-app-registration): 最初のセッション
- [SmartEnroll KYC フロー](/verifik-ja/smartenroll/smartenroll-kyc-flow): ユーザーが進むステップ
- [SmartEnroll API コンパニオン](/verifik-ja/smartenroll/smartenroll-api-companion): KYC 後のスコアと Webhook
