# SmartSign

> 发送待签文件，并通过证件照片、实时人脸检查和一次性验证码确保由正确的人签署
> Canonical docs: https://docs.verifik.co/verifik-zh/smartsign/

**SmartSign** 是 Verifik 的电子签名产品。您可以在 [sign.humanauthn.com](https://sign.humanauthn.com) 使用，名称为 **HumanAuthn Sign**。您发送文件后，可以要求签署人在文件打开之前证明自己的身份。

  ![已完成证件和人脸检查的签署人，旁边是带有黄色 Sign here 标签的已打开文件](/img/smartsign/computer-verified.jpg)
  签署人通过您要求的检查后，文件即会打开。

图片为英文界面，其中的人物、公司和证件均为虚构。

## 使用方法

1. **您准备文件。** 上传文件，添加签署人并放置字段。
2. **您选择检查项目。** 每位签署人可以有各自的检查，也可以没有。
3. **签署人收到邮件。** 无需账户。
4. **签署人通过检查、阅读并签署。** 所有界面请参阅[签署人指南](/verifik-zh/smartsign/signer-guide)。
5. **所有人都会收到结果。** 已签署的文件附有记录检查情况的完成证书。

## 您可以要求的检查

| 检查 | 签署人需要做什么 |
| --- | --- |
| **访问码** | 输入您亲自提供的代码 |
| **邮箱验证码** | 输入发送到其邮箱的验证码 |
| **手机验证码** | 输入通过短信或 WhatsApp 发送的验证码 |
| **证件照片** | 拍摄驾驶证、国民身份证或护照的照片 |
| **官方登记** | 在可用的情况下，将证件号码与官方来源进行比对 |
| **实时人脸** | 看向摄像头并缓慢转动头部 |

对于证件照片，您可以接受任何证件，也可以为每个国家选择接受的证件。

## 邮件

每封邮件都会显示文件的发送人，并且只有一个明确的操作。

    ![带有黄色 Review and sign 按钮的邀请邮件](/img/smartsign/email-invitation.jpg)
    **邀请。** 说明需要准备什么以及签署截止日期。

    ![带有显示截止日期的日历页的提醒邮件](/img/smartsign/email-reminder.jpg)
    **提醒。** 显示剩余时间。

    ![包含 6 位验证码的邮件](/img/smartsign/email-code.jpg)
    **一次性验证码。** 仅在您要求邮箱验证码时发送。

    ![通知所有人已签署的邮件，附签署人列表](/img/smartsign/email-completed.jpg)
    **发送给您（发件人）。** 谁已签署，以及通过了哪些检查。

    ![带有下载已签署 PDF 和审计证书按钮的邮件](/img/smartsign/email-signed-copy.jpg)
    **发送给每位签署人。** 已签署的 PDF 及其证书。

## 您的品牌

图片中的蓝色是您的品牌色：签署人页面和邮件都会使用您设置的颜色。绿色始终表示已签署。

## 后续内容

- [签署人指南](/verifik-zh/smartsign/signer-guide)：手机和电脑上的所有界面。
- [Webhook](/verifik-zh/resources/webhooks)：在您自己的系统中接收 SmartSign 事件。
