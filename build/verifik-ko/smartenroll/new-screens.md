# SmartEnroll의 새 디자인, 화면별 안내

> 가입부터 완성된 패스까지, 새 SmartEnroll 디자인에서 사용자가 휴대폰과 컴퓨터에서 보는 화면
> Canonical docs: https://docs.verifik.co/verifik-ko/smartenroll/new-screens/

새 SmartEnroll 디자인의 이름은 **Pass**입니다. 한 번에 한 가지만 요청합니다. 단계를 진행하는 동안 이름이 적힌 패스가 채워지며, 확인을 하나 마칠 때마다 인장이 추가됩니다.

[프로젝트 설정에서 선택](#use-it-in-your-project)할 수 있습니다. 다른 디자인을 쓰는 프로젝트는 [최종 사용자 안내](/verifik-ko/smartenroll/smartenroll-kyc-flow)의 화면을 그대로 사용합니다.

  ![컴퓨터의 SmartEnroll: 왼쪽에는 빈 패스가 있는 파란색 패널, 오른쪽에는 가입 양식](/img/smartenroll/v4/computer-sign-up.jpg)
  컴퓨터에서는 패스가 현재 단계 옆에 계속 보입니다. 색상은 프로젝트의 브랜드 색상입니다.

이미지는 영어 화면입니다. 이미지 속 사람, 회사, 문서는 가상입니다.

## 네 단계

| 단계 | 사용자가 하는 일 |
| --- | --- |
| **1. 연락처** | 이름, 이메일, 전화번호를 입력하고 코드로 이메일과 전화번호를 확인합니다 |
| **2. 동의** | 요청 내용을 확인하고 동의합니다 |
| **3. 신분증** | 신분증을 선택하고, 카메라로 사진을 찍고, 정보를 확인합니다 |
| **4. 얼굴** | 카메라를 보며 고개를 천천히 돌립니다 |

사용자에게는 프로젝트에서 켜 둔 확인 항목만 표시됩니다.

## 1. 연락처

    ![이름, 이메일, 전화번호를 입력하는 가입 양식](/img/smartenroll/v4/phone-sign-up.jpg)
    **본인 정보.** 이름은 신분증과 같아야 합니다. 전화 코드는 SMS나 WhatsApp으로 전송됩니다.

    ![이메일로 받은 코드를 입력하는 여섯 칸](/img/smartenroll/v4/phone-email-code.jpg)
    **이메일 코드.** 6자리 코드로 주소를 확인합니다. *Change*로 오타를 고칠 수 있습니다.

    ![전화로 받은 코드를 입력하는 여섯 칸](/img/smartenroll/v4/phone-phone-code.jpg)
    **전화 코드.** 전화번호도 같은 방식으로 확인합니다.

> **TIP**
코드가 오지 않으면 **Send again**으로 새 코드를 받을 수 있습니다. 이메일은 먼저 스팸함을 확인해 보세요.

## 2. 동의

    ![신분증 사진과 실시간 얼굴 확인을 안내하는 동의 화면](/img/smartenroll/v4/phone-consent.jpg)
    **본인임을 보여 주세요.** 사진을 찍기 전에 누가, 왜 요청하는지, 데이터가 어떻게 쓰이는지 확인할 수 있습니다.

## 3. 신분증

컴퓨터에서는 보통 카메라가 더 좋은 휴대폰으로 이어서 진행하도록 안내합니다. QR 코드를 스캔해 휴대폰에서 마치면 컴퓨터 화면도 함께 진행됩니다.

  ![휴대폰에서 계속하기 위한 QR 코드와 이메일·전화 인장이 찍힌 패스](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  이메일과 전화 인장이 이미 패스에 있습니다. *Use this device instead*를 누르면 컴퓨터에서 계속합니다.

신분증을 발급한 국가와 지금 가지고 있는 신분증 종류를 선택합니다. 프로젝트에서 허용한 것만 표시됩니다.

    ![운전면허증, 국가 신분증, 여권 중 선택](/img/smartenroll/v4/phone-choose-id.jpg)
    **신분증 선택.** 각 항목에 양면이 필요한지 표시됩니다.

    ![노란색 테두리 안에 신분증 앞면이 보이는 카메라 화면](/img/smartenroll/v4/phone-id-front.jpg)
    **앞면.** 신분증이 테두리 안에 들어오면 사진이 자동으로 찍힙니다.

    ![Now turn it over라는 문구와 신분증 뒷면](/img/smartenroll/v4/phone-turn-over.jpg)
    **뒤집기.** 앞면이 끝났고 다음은 뒷면입니다.

    ![노란색 테두리 안에 신분증 뒷면이 보이는 카메라 화면](/img/smartenroll/v4/phone-id-back.jpg)
    **뒷면.** 아래쪽 막대가 남은 면을 보여 줍니다.

카메라가 자동으로 찍지 못하면 둥근 버튼으로 찍을 수 있고, 프로젝트에서 업로드를 허용하면 **Upload a photo instead**로 이미 있는 사진을 올릴 수 있습니다.

    ![Reading your ID라는 문구와 신분증](/img/smartenroll/v4/phone-reading-id.jpg)
    **판독.** 몇 초 걸립니다.

    ![신분증에서 읽은 정보와 확인, 수정, 재촬영 버튼](/img/smartenroll/v4/phone-confirm-details.jpg)
    **정보가 맞나요?** 신분증 내용을 확인하거나, 정보를 고치거나, 사진을 다시 찍습니다.

### 다른 신분증인 경우

사진에는 사용자가 선택한 신분증이 보여야 합니다. 국가 신분증 대신 운전면허증, 다른 주의 면허증, 다른 나라의 신분증처럼 다른 것이 읽히면 **Document mismatch**가 표시되고 인식된 신분증을 알려 줍니다. 사진을 다시 찍거나 신분증 종류를 바꿀 수 있습니다.

## 4. 얼굴

    ![고개를 돌리면 채워지는 고리 안의 얼굴](/img/smartenroll/v4/phone-face-intro.jpg)
    **이제 얼굴입니다.** 고개를 천천히 돌리면 카메라 앞에 실제 사람이 있음을 확인할 수 있습니다.

    ![초록색 인장 네 개가 찍힌 완성된 패스](/img/smartenroll/v4/phone-done.jpg)
    **완료.** 패스에 모든 인장이 찍히고, 버튼을 누르면 귀사의 서비스로 돌아갑니다.

  ![완성된 패스와 통과한 확인 네 개의 목록](/img/smartenroll/v4/computer-done.jpg)
  컴퓨터에서도 같은 마무리 화면에 각 확인 결과가 함께 표시됩니다.

## 프로젝트에서 사용하기 {#use-it-in-your-project}

1. [Smart-Agent](https://ai.verifik.co/smart-enroll/projects)에서 SmartEnroll 프로젝트를 열고 설정으로 이동합니다.
2. **User interface** 단계의 **Verification look**에서 **Pass**를 선택합니다.
3. 미리보기에서 휴대폰과 컴퓨터의 색상과 로고를 확인합니다. 버튼 색상은 패스 뒤의 패널에도 적용됩니다.
4. 로고가 흰색이거나 아주 밝으면 **Logo for white backgrounds**에 더 어두운 로고를 추가하세요. 선택 사항입니다.
5. 설정을 마치고 링크를 공유합니다. 이전에 공유한 링크도 새 디자인으로 열립니다.

Pass는 개인을 확인하는 프로젝트용입니다. 기업을 확인하는 프로젝트에는 표시되지 않습니다.

## 그대로 유지되는 것

- **설정.** 필드, 허용 신분증, 국가, 확인 항목은 같은 [SmartEnroll 프로젝트](/verifik-ko/smartenroll)에서 가져옵니다.
- **연동.** 웹훅과 결과는 바뀌지 않습니다. [API 안내](/verifik-ko/smartenroll/smartenroll-api-companion)를 참고하세요.
- **나중에 이어 하기.** 중간에 나간 사용자는 [등록을 다시 이어서](/verifik-ko/smartenroll/resume) 진행할 수 있습니다.
