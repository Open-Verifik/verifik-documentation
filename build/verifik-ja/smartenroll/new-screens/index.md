# SmartEnroll の新デザイン、画面ごとの紹介

> 新しい SmartEnroll のデザインで、登録から完成したパスまでに表示される画面 (スマートフォンとパソコン)
> Canonical docs: https://docs.verifik.co/verifik-ja/smartenroll/new-screens/

新しい SmartEnroll のデザインの名前は **Pass** です。一度にひとつのことだけをお願いします。手続きを進めると名前入りのパスが埋まっていき、確認がひとつ終わるたびに印が増えます。

[プロジェクトの設定で選択](#use-it-in-your-project)できます。別のデザインのプロジェクトでは、[エンドユーザー向けガイド](/verifik-ja/smartenroll/smartenroll-kyc-flow)の画面がそのまま使われます。

  ![パソコンの SmartEnroll: 左に空のパスがある青いパネル、右に登録フォーム](/img/smartenroll/v4/computer-sign-up.jpg)
  パソコンでは、現在のステップの横にパスが常に表示されます。色はプロジェクトのブランドカラーです。

画像は英語の画面です。画像に登場する人物、会社、書類は架空のものです。

## 4 つのステップ

| ステップ | 本人が行うこと |
| --- | --- |
| **1. 連絡先** | 氏名、メールアドレス、電話番号を入力し、コードでメールと電話を確認します |
| **2. 同意** | 求められる内容を確認し、同意します |
| **3. 本人確認書類** | 書類を選び、カメラで写真を撮り、内容を確認します |
| **4. 顔** | カメラを見て、ゆっくり頭を動かします |

表示されるのは、プロジェクトで有効にした確認だけです。

## 1. 連絡先

    ![氏名、メールアドレス、電話番号の登録フォーム](/img/smartenroll/v4/phone-sign-up.jpg)
    **お名前の入力。** 氏名は書類と一致している必要があります。電話のコードは SMS または WhatsApp で届きます。

    ![メールで届いたコードを入力する 6 つの枠](/img/smartenroll/v4/phone-email-code.jpg)
    **メールのコード。** 6 桁のコードでアドレスを確認します。*Change* で入力ミスを直せます。

    ![電話に届いたコードを入力する 6 つの枠](/img/smartenroll/v4/phone-phone-code.jpg)
    **電話のコード。** 電話番号も同じ手順です。

> **TIP**
コードが届かない場合は **Send again** で新しいコードを送れます。メールの場合は、まず迷惑メールフォルダをご確認ください。

## 2. 同意

    ![書類の写真とその場での顔の確認を示す同意画面](/img/smartenroll/v4/phone-consent.jpg)
    **ご本人であることの確認。** 写真を撮る前に、誰が、何のために求めているか、データがどう使われるかを確認できます。

## 3. 本人確認書類

パソコンでは、通常カメラの性能がよいスマートフォンで続ける方法を案内します。QR コードを読み取ってスマートフォンで済ませると、パソコンの画面も一緒に進みます。

  ![スマートフォンで続けるための QR コードと、メールと電話の印が付いたパス](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  メールと電話の印はすでにパスに付いています。*Use this device instead* を選ぶとパソコンで続けられます。

書類を発行した国と、手元にある書類の種類を選びます。表示されるのは、プロジェクトで受け付けているものだけです。

    ![運転免許証、国民 ID、パスポートの選択](/img/smartenroll/v4/phone-choose-id.jpg)
    **書類を選ぶ。** 両面が必要かどうかが各項目に表示されます。

    ![黄色い枠の中に書類の表面が写ったカメラ画面](/img/smartenroll/v4/phone-id-front.jpg)
    **表面。** 書類が枠に入ると、自動で撮影されます。

    ![Now turn it over という文字と書類の裏面](/img/smartenroll/v4/phone-turn-over.jpg)
    **裏返す。** 表面が終わり、次は裏面です。

    ![黄色い枠の中に書類の裏面が写ったカメラ画面](/img/smartenroll/v4/phone-id-back.jpg)
    **裏面。** 下のバーで、残りの面がわかります。

カメラが自動で撮影できない場合は、丸いボタンで撮影できます。プロジェクトでアップロードを許可していれば、**Upload a photo instead** で手元の写真を使えます。

    ![Reading your ID という文字と書類](/img/smartenroll/v4/phone-reading-id.jpg)
    **読み取り。** 数秒かかります。

    ![書類から読み取った内容と、確認・修正・撮り直しのボタン](/img/smartenroll/v4/phone-confirm-details.jpg)
    **内容の確認。** 書類の内容を確認するか、項目を直すか、写真を撮り直します。

### 別の書類だった場合

写真には、選んだ書類が写っている必要があります。国民 ID の代わりに運転免許証、別の州の免許証、別の国の書類など、違うものが読み取られると、**Document mismatch** と表示され、検出された書類の名前が示されます。写真を撮り直すか、書類の種類を変更できます。

## 4. 顔

    ![頭を動かすと埋まっていく輪の中の顔](/img/smartenroll/v4/phone-face-intro.jpg)
    **次は顔です。** ゆっくり頭を動かすことで、実在の人物がカメラの前にいることを示します。

    ![緑の印が 4 つ付いた完成したパス](/img/smartenroll/v4/phone-done.jpg)
    **完了。** パスにすべての印がそろい、ボタンを押すと御社のサイトに戻ります。

  ![完成したパスと、確認済みの 4 項目の一覧](/img/smartenroll/v4/computer-done.jpg)
  パソコンでも同じ完了画面に、各確認の結果が表示されます。

## プロジェクトで使う {#use-it-in-your-project}

1. [Smart-Agent](https://ai.verifik.co/smart-enroll/projects) で SmartEnroll プロジェクトを開き、設定に進みます。
2. **User interface** のステップで、**Verification look** の **Pass** を選びます。
3. プレビューで、スマートフォンとパソコンの色とロゴを確認します。ボタンの色は、パスの背景のパネルにも使われます。
4. ロゴが白またはとても明るい場合は、**Logo for white backgrounds** に濃い色のロゴを追加してください。任意です。
5. 設定を完了し、公開リンクを共有します。以前に共有したリンクでも新しいデザインが開きます。

Pass は個人を確認するプロジェクト向けです。企業を確認するプロジェクトでは表示されません。

## 変わらないこと

- **設定。** 項目、受け付ける書類、国、確認の内容は、同じ [SmartEnroll プロジェクト](/verifik-ja/smartenroll)の設定が使われます。
- **連携。** Webhook と結果は変わりません。[API ガイド](/verifik-ja/smartenroll/smartenroll-api-companion)をご覧ください。
- **あとで再開。** 途中で離れた人は、[登録を再開](/verifik-ja/smartenroll/resume)できます。
