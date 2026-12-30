# 恢复未完成的注册

> 让已开始核验但未完成就离开的用户回到 SmartEnroll
> Canonical docs: https://docs.verifik.co/verifik-zh/smartenroll/resume/

有人开始了 **SmartEnroll**，进行到一半（邮箱已完成，证件未完成）便离开。返回时**不能**使用同一邮箱重新开始，否则会尝试创建第二个注册，并以 **already registered** 失败。

请为其已开始的注册发送**新链接**。用户将从上次完成的步骤继续。

![SmartEnroll 恢复流程：开始核验、中途离开、稍后返回、您发送新链接、从最后一步继续](/img/smartenroll/resume-enrollment-flow.png)

发送新链接有两种方式：**在 Verifik 中使用 Resend link**，或**由您的应用向 Verifik 请求新链接**。

## 发送新链接的两种方式

        <h3>In Verifik</h3>

        Open the enrollment, choose **Resend link**, then copy it or email it. Done.

        <h3>In your application</h3>

        When they click Continue Verification, ask Verifik for a new link and send them there.

---

## 在 Verifik 中

在 Verifik 中打开注册并使用 **Resend link**。您可以复制 URL 或通过邮件发送，与[管理员 KYC 审核](/verifik-zh/smartenroll/smartenroll-admin-kyc-review#resend-enrollment-link)界面的操作相同。

![在 Verifik 中重新发送注册链接](/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png)

用户应打开这个新链接。原邀请过期后请勿再次发送。

> **TIP**
如果第一个链接仍有效，用户可继续使用。约两小时后过期，届时请发送新链接，而不是要求重新提交注册表单。

---

## 在您的应用中

1. 用户**开始**核验时，保存 Verifik 返回的注册 ID。
2. 当用户点击 **Continue Verification** 时，向 Verifik 为同一 ID 请求**新**链接。
3. 将用户引导至该新 URL。用户将从最后一步继续，而非重新注册。

需要请求体和响应？请参阅[重新发送 App Registration 链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)。

:::important
请勿使用同一邮箱或电话创建第二个注册。请使用保存的 ID 请求新链接。

---

## 为何显示“已注册”

    <h3>The first link expired</h3>

    The first SmartEnroll link lasts about **two hours**. After that, opening it again shows the sign-up form. Submitting the same email (or phone) fails because that enrollment already exists. A new link skips the form and continues the original enrollment.

---

## 可以向谁发送新链接

您可以恢复仍在进行中（已开始但未完成）的注册。注册**完成**或**失败**后，无法重新发送链接。

### 不应使用的方式

| 应避免 | 原因 |
| --- | --- |
| 使用同一邮箱或电话开始新注册 | 这是第二次注册，不是恢复 |
| 查询注册或同步其状态 | 这些操作不会提供新的托管链接 |
| 记录中的 `smartLink` | 属于其他产品（`link.verifik.co`），并非托管版 SmartEnroll |

---

## 相关内容

- [重新发送 App Registration 链接](/verifik-zh/resources/app-registrations/resend-an-app-registration-link)：API 请求与响应
- [创建 App Registration](/verifik-zh/resources/app-registrations/create-an-app-registration)：首次会话
- [SmartEnroll KYC 流程](/verifik-zh/smartenroll/smartenroll-kyc-flow)：用户经历的步骤
- [SmartEnroll API 指南](/verifik-zh/smartenroll/smartenroll-api-companion)：KYC 后的分数和 Webhook
