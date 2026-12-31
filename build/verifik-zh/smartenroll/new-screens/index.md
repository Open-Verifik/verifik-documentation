# SmartEnroll 新界面逐屏介绍

> 从注册到完成通行证，用户在手机和电脑上看到的 SmartEnroll 新界面
> Canonical docs: https://docs.verifik.co/verifik-zh/smartenroll/new-screens/

SmartEnroll 的新设计名为 **Pass**。它一次只要求做一件事。用户逐步操作时，一张带有其姓名的通行证会逐渐填满：每完成一项检查，就会增加一枚印章。

您可以[在项目设置中选择它](#use-it-in-your-project)。使用其他设计的项目仍保留[最终用户指南](/verifik-zh/smartenroll/smartenroll-kyc-flow)中的界面。

  ![电脑上的 SmartEnroll：左侧蓝色面板中有一张空白通行证，右侧为注册表单](/img/smartenroll/v4/computer-sign-up.jpg)
  在电脑上，通行证始终显示在当前步骤旁边。颜色为您项目的品牌色。

图片为英文界面，其中的人物、公司和证件均为虚构。

## 四个步骤

| 步骤 | 用户需要做什么 |
| --- | --- |
| **1. 联系方式** | 填写姓名、邮箱和电话号码，并通过验证码确认邮箱和电话 |
| **2. 同意** | 查看您请求的内容并同意 |
| **3. 证件** | 选择证件，让摄像头拍照，并核对信息 |
| **4. 人脸** | 看向摄像头并缓慢转动头部 |

用户只会看到您的项目中已开启的检查。

## 1. 联系方式

    ![包含姓名、邮箱和电话号码的注册表单](/img/smartenroll/v4/phone-sign-up.jpg)
    **您是谁？** 姓名应与证件一致。电话验证码通过短信或 WhatsApp 发送。

    ![用于输入邮箱验证码的六个方框](/img/smartenroll/v4/phone-email-code.jpg)
    **邮箱验证码。** 6 位验证码用于确认邮箱地址。点击 *Change* 可更正错误。

    ![用于输入手机验证码的六个方框](/img/smartenroll/v4/phone-phone-code.jpg)
    **手机验证码。** 电话号码的确认步骤相同。

> **TIP**
如果没有收到验证码，点击 **Send again** 可重新发送。对于邮件，建议先查看垃圾邮件文件夹。

## 2. 同意

    ![列出证件照片和实时人脸检查的同意界面](/img/smartenroll/v4/phone-consent.jpg)
    **现在证明是您本人。** 在拍照之前，用户可以看到是谁在请求、用途是什么以及数据如何使用。

## 3. 证件

在电脑上，SmartEnroll 会建议改用手机继续，因为手机的摄像头通常更好。用户扫描二维码，在手机上完成操作，电脑页面会同步推进。

  ![用于在手机上继续的二维码，旁边的通行证上已有邮箱和电话印章](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  通行证上已有邮箱和电话印章。选择 *Use this device instead* 可继续使用电脑。

用户选择签发证件的国家和手边的证件类型。只会显示您的项目接受的证件。

    ![在驾驶证、国民身份证和护照之间选择](/img/smartenroll/v4/phone-choose-id.jpg)
    **选择证件。** 每个选项都会说明是否需要正反两面。

    ![摄像头画面，证件正面位于黄色边框内](/img/smartenroll/v4/phone-id-front.jpg)
    **正面。** 证件进入边框后会自动拍照。

    ![显示 Now turn it over 文字的证件背面](/img/smartenroll/v4/phone-turn-over.jpg)
    **翻面。** 正面已完成，接下来是背面。

    ![摄像头画面，证件背面位于黄色边框内](/img/smartenroll/v4/phone-id-back.jpg)
    **背面。** 底部的进度条显示还剩哪一面。

如果摄像头无法自动拍照，可以按圆形按钮拍摄；当您的项目允许上传时，**Upload a photo instead** 可使用已有的照片。

    ![显示 Reading your ID 文字的证件](/img/smartenroll/v4/phone-reading-id.jpg)
    **读取中。** 需要几秒钟。

    ![从证件读取的信息，以及确认、修改或重拍按钮](/img/smartenroll/v4/phone-confirm-details.jpg)
    **信息正确吗？** 用户确认证件内容、修改某项信息或重新拍照。

### 如果是其他证件

照片必须显示用户所选的证件。如果页面读取到其他内容，例如用驾驶证代替国民身份证、其他州的驾驶证或其他国家的证件，页面会显示 **Document mismatch** 并说明识别到的证件。用户可以重新拍照或更改证件类型。

## 4. 人脸

    ![圆环中的人脸，圆环随头部转动逐渐填满](/img/smartenroll/v4/phone-face-intro.jpg)
    **现在是您的面部。** 缓慢转动头部可证明摄像头前是真人。

    ![带有四枚绿色印章的完成通行证](/img/smartenroll/v4/phone-done.jpg)
    **全部完成。** 通行证集齐所有印章，点击按钮即可返回您的网站。

  ![完成的通行证，旁边是四项已通过检查的列表](/img/smartenroll/v4/computer-done.jpg)
  电脑上的完成页面相同，并显示每项检查的结果。

## 在您的项目中使用 {#use-it-in-your-project}

1. 在 [Smart-Agent](https://ai.verifik.co/smart-enroll/projects) 中打开您的 SmartEnroll 项目并进入设置。
2. 在 **User interface** 步骤的 **Verification look** 下，选择 **Pass**。
3. 在预览中检查手机和电脑上的颜色和徽标。按钮颜色也会用于通行证后面的面板。
4. 如果您的徽标是白色或颜色很浅，请在 **Logo for white backgrounds** 下添加一个较深的徽标。此项可选。
5. 完成设置并分享正式链接。之前分享的链接也会打开新设计。

Pass 适用于验证个人的项目。验证企业的项目不会显示它。

## 保持不变的内容

- **您的设置。** 字段、接受的证件、国家和检查项目均来自同一个 [SmartEnroll 项目](/verifik-zh/smartenroll)。
- **您的集成。** Webhook 和结果不变。请参阅 [API 指南](/verifik-zh/smartenroll/smartenroll-api-companion)。
- **稍后继续。** 中途离开的用户可以[继续注册](/verifik-zh/smartenroll/resume)。
