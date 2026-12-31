# 앱 로그인 생성

> 앱 로그인은 검증 방법을 통해 자동으로 생성됩니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/create-an-app-login/
### 개요

`AppLogin` 인스턴스는 직접 생성할 수 없습니다. 사용자가 **Project > ProjectFlow**에 정의된 검증 방법을 수행하면 AppLogin이 자동으로 생성됩니다. AppLogin은 로그인 과정에서 사용한 검증 방법에 연결됩니다.

### 검증 방법

AppLogin은 다음 검증 방법을 통해 자동으로 생성됩니다:

#### 이메일 검증

AppLogin에는 이메일 인증 세부 정보를 기록하는 `emailValidation` 필드가 포함됩니다.

**단계:**

1. 사용자가 이메일로 OTP(일회용 비밀번호)를 받습니다
2. 사용자가 로그인 페이지에 OTP를 입력하거나 [이메일 검증 확인](/verifik-ko/resources/validate-an-email-validation) API로 검증합니다
3. 확인되면 `type: email`인 AppLogin 객체가 생성됩니다

See: [Email Access Example](/verifik-ko/resources/email-access-example)

#### 전화번호 검증

AppLogin에는 전화 인증을 기록하는 `phoneValidation` 필드가 포함됩니다.

**단계:**

1. 사용자가 SMS로 OTP를 받습니다
2. 사용자가 로그인하기 위해 OTP를 입력하거나 [전화 검증 확인](/verifik-ko/resources/validate-a-phone-validation) API로 검증합니다
3. OTP가 검증되면 `type: phone`인 AppLogin 객체가 생성됩니다

#### 생체 인증

AppLogin에는 생체 인증 이벤트를 기록하는 `biometricValidation` 필드가 포함됩니다.

**단계:**

1. 사용자가 생체 데이터를 제공(예: 얼굴 인식, 지문)
2. 생체 데이터는 웹 앱의 라이브니스 감지 또는 [앱 로그인 생체 인증 확인](/verifik-ko/resources/validate-an-app-login-biometric-validation) API로 검증됩니다
3. 검증에 성공하면 `type: faceLiveness`인 AppLogin 객체가 생성됩니다

### 참고

AppLogin은 **ProjectFlow**의 로그인 방법(이메일, 전화, 생체 인식)과 상호 작용하는 과정에서 자동으로 생성되므로 수동으로 생성할 필요가 없습니다. 대신 로그인 플로우에 올바른 검증 방법이 구현되어 있는지 확인하는 데 집중하세요.
