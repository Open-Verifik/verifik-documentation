# アプリログインの作成

> アプリログインは検証方法を通じて自動的に作成されます

> Canonical docs: https://docs.verifik.co/verifik-ja/resources/create-an-app-login/
### 概要

`AppLogin` のインスタンスを直接作成することはできません。ユーザーが **Project > ProjectFlow** で定義された検証方法を実行すると、AppLogin が自動的に生成されます。AppLogin は、ログイン時に使用された検証方法に紐づきます。

### 検証方法

AppLogin は、次の検証方法を通じて自動的に作成されます。

#### メール検証

AppLogin には、メール認証の詳細を記録する `emailValidation` フィールドが含まれます。

**手順:**

1. ユーザーがメールで OTP（ワンタイムパスワード）を受け取ります
2. ユーザーがログインページで OTP を入力するか、[メール検証の確認](/verifik-ja/resources/validate-an-email-validation) API で検証します
3. 確認が完了すると、`type: email` の AppLogin オブジェクトが作成されます

See: [Email Access Example](/verifik-ja/resources/email-access-example)

#### 電話番号検証

AppLogin には、電話認証を記録する `phoneValidation` フィールドが含まれます。

**手順:**

1. ユーザーが SMS で OTP を受け取ります
2. ユーザーが OTP を入力してログインするか、[電話検証の確認](/verifik-ja/resources/validate-a-phone-validation) API で検証します
3. OTP が検証されると、`type: phone` の AppLogin オブジェクトが作成されます

#### 生体認証

AppLogin には、生体認証イベントを記録する `biometricValidation` フィールドが含まれます。

**手順:**

1. ユーザーが生体データを提供（例: 顔認識、指紋）
2. 生体データは、ウェブアプリのライブネス検知、または[アプリログインの生体認証を確認](/verifik-ja/resources/validate-an-app-login-biometric-validation)する API で検証されます
3. 検証に成功すると、`type: faceLiveness` の AppLogin オブジェクトが生成されます

### 注意事項

AppLogin は **ProjectFlow** のログイン方法（メール、電話、生体認証）とのやり取りの中で自動的に作成されるため、手動で作成する必要はありません。代わりに、ログインフローに適切な検証方法が実装されていることを確認してください。
