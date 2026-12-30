# 미완료 등록 재개

> 검증을 시작했다가 끝내기 전에 떠난 사람을 SmartEnroll로 다시 안내합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smartenroll/resume/

누군가 **SmartEnroll**을 시작해 일부만 진행하고(이메일 완료, 신분증 미완료) 떠났습니다. 다시 돌아올 때 같은 이메일로 처음부터 시작하면 **안 됩니다**. 두 번째 등록을 만들려고 시도하여 **already registered** 오류로 실패합니다.

이미 시작한 등록에 대한 **새 링크**를 보내세요. 마지막으로 완료한 단계부터 이어서 진행합니다.

![SmartEnroll 재개 플로우: 검증 시작, 중간에 이탈, 나중에 복귀, 새 링크 전송, 마지막 단계부터 계속](/img/smartenroll/resume-enrollment-flow.png)

새 링크는 두 가지 방법으로 보낼 수 있습니다: **Verifik에서 Resend link** 또는 **앱에서 Verifik에 새 링크 요청**.

## 새 링크를 보내는 두 가지 방법

        <h3>In Verifik</h3>

        Open the enrollment, choose **Resend link**, then copy it or email it. Done.

        <h3>In your application</h3>

        When they click Continue Verification, ask Verifik for a new link and send them there.

---

## Verifik에서

Verifik에서 등록을 열고 **Resend link**를 사용하세요. URL을 복사하거나 이메일로 보낼 수 있으며, [관리자 KYC 검토](/verifik-ko/smartenroll/smartenroll-admin-kyc-review#resend-enrollment-link) 화면과 같은 작업입니다.

![Verifik에서 등록 링크 재전송](/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png)

사용자는 이 새 링크를 열어야 합니다. 만료된 기존 초대 링크는 보내지 마세요.

> **TIP**
첫 번째 링크가 아직 작동하면 계속 사용할 수 있습니다. 약 두 시간 후 만료되므로, 가입 양식을 다시 제출하게 하지 말고 새 링크를 보내세요.

---

## 애플리케이션에서

1. 사용자가 검증을 **시작**할 때 Verifik이 반환하는 등록 ID를 저장하세요.
2. 사용자가 **Continue Verification**을 클릭하면 같은 ID에 대한 **새** 링크를 Verifik에 요청하세요.
3. 사용자를 새 URL로 보내세요. 새로 등록하지 않고 마지막 단계부터 이어집니다.

요청 본문과 응답이 필요하면 [App Registration 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link)을 참조하세요.

:::important
같은 이메일이나 전화번호로 두 번째 등록을 만들지 마세요. 저장한 ID로 새 링크를 요청하세요.

---

## “이미 등록됨”이 표시되는 이유

    <h3>The first link expired</h3>

    The first SmartEnroll link lasts about **two hours**. After that, opening it again shows the sign-up form. Submitting the same email (or phone) fails because that enrollment already exists. A new link skips the form and continues the original enrollment.

---

## 새 링크를 보낼 수 있는 대상

아직 진행 중인 등록(시작했지만 끝나지 않음)은 재개할 수 있습니다. 등록이 **완료**되었거나 **실패**한 후에는 링크를 다시 보낼 수 없습니다.

### 사용하지 말아야 할 것

| 피해야 할 사항 | 이유 |
| --- | --- |
| 같은 이메일이나 전화번호로 새 등록 시작 | 재개가 아니라 두 번째 등록입니다 |
| 등록 조회 또는 상태 동기화 | 새 호스팅 링크를 제공하지 않습니다 |
| 기록에 있는 `smartLink` | 호스팅 SmartEnroll이 아닌 다른 제품(`link.verifik.co`)입니다 |

---

## 관련 항목

- [App Registration 링크 재전송](/verifik-ko/resources/app-registrations/resend-an-app-registration-link): API 요청과 응답
- [App Registration 생성](/verifik-ko/resources/app-registrations/create-an-app-registration): 첫 세션
- [SmartEnroll KYC 플로우](/verifik-ko/smartenroll/smartenroll-kyc-flow): 사용자가 거치는 단계
- [SmartEnroll API 컴패니언](/verifik-ko/smartenroll/smartenroll-api-companion): KYC 이후의 점수와 웹훅
