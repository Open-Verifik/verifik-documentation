# HumanAuthn 概述

> HumanAuthn 简介 - 融合生物识别 + 密码学 + 随机性的革命性身份验证原语
> Canonical docs: https://docs.verifik.co/verifik-zh/biometrics/humanauthn/

HumanAuthn 是在 FIDO Alliance 创建的 WebAuthn 等身份验证标准基础上的又一次进步。

顾名思义，HumanAuthn 依赖真人在场。传统的硬件信任根标准通过验证用户先前注册的设备来进行身份验证，而 HumanAuthn 则是一种革命性的方法。

HumanAuthn 既是身份验证原语，也是密码学原语，融合了生物识别 + 密码学 + 随机性（存储的熵），可用于创建身份标识以及保护隐私的数据结构，并作为可验证凭证使用。HumanAuthn 不存储生物特征模板、特征向量或密钥，而是依靠存储的随机熵和以人脸为条件的密码学运算来执行身份验证。

HumanAuthn 的一项核心特性是**系统层面的零知识披露**：除二元身份验证结果外，系统不会透露任何生物识别信息。这是一种系统特性，而非密码学零知识证明原语。因此，可以使用人脸识别对用户进行身份验证，而其生物识别数据绝不会被存储、重建或暴露给验证方。

---

| 层级 | FIDO Alliance | Verifik |
| --- | --- | --- |
| 框架 | FIDO 框架 | 专有框架 |
| 原语 | WebAuthn | HumanAuthn |
| 原语类型 | 身份认证 | 身份认证 + 加密 |
| 实现 | PassKeys | smartENROLL smartACCESS Access Control |
| 消费级产品 | 基于 Passkeys 构建的产品（Apple、Google、Microsoft 集成） | 基于 Verifik 实现构建的产品 |

---

## WebAuthn 与 HumanAuthn 的区别

### WebAuthn

-   用户证明持有**存放私钥的设备**
-   生物识别 / PIN 解锁设备认证器
-   签名证明真实性
-   以设备为中心的信任，即硬件信任根（RoT）

### HumanAuthn

-   用户证明**实时生物特征在场 = 密钥重建**
-   生物特征 + 存储的随机数重建**临时密钥**
-   成功解密证明真实性
-   以人为中心的信任，即生物识别信任根（RoT）

---

## 合约架构对比

      WebAuthn contract
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Private Encryption</h3>
    We use elliptic curve cryptography to encrypt metadata without storing facial biometric features.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Facial authentication</h3>
    HumanAuthn authenticates the user without storing biometric data.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Offline/Online Functionality</h3>
    HumanAuthn works with or without internet connection, providing flexibility and security.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Decentralized</h3>
    HumanAuthn works P2P, allowing distributed verification without relying on central servers.

---

## 特性

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

与静态私钥不同，HumanAuthn 生成临时密钥

---

## 工作原理

### 加密阶段

在加密过程（也称注册阶段）中，HumanAuthn 接收用户的实时生物特征样本，并独立生成高熵随机材料，其中不包含任何生物特征、密钥或特征向量。该随机熵会被存储。HumanAuthn 使用生物特征样本和存储的熵派生临时密钥材料，用于加密身份元数据并生成名为 HumanID 的可验证凭证（VC），通常编码为二维码。HumanID 创建后，所有临时密钥会立即销毁。

**摘要：**

-   采集生物特征样本（人脸图像），可选活体检测
-   临时密钥生成
-   生成 HumanID（可验证凭证）
-   将 HumanID 存储到云端/IPFS
-   返回 HumanID 令牌，供日后验证

### 解密

在解密过程（也称身份验证阶段）中，HumanAuthn 接收请求访问者的实时生物特征样本。系统将该生物特征输入与存储的随机熵相结合，重建临时密钥材料。如果生物特征样本与已注册的个人相符，则可重建正确的密钥并成功解密 HumanID，显示已授权的元数据。解密成功本身即构成身份验证。如果生物特征样本不匹配，密钥重建就会失败，无法解密。

**摘要：**

-   提交 HumanID 令牌和生物特征输入（人脸图像）
-   HumanAuthn 重建临时密钥
-   返回验证结果及可选元数据

### 预览

在预览阶段，包括用户和开发者在内的任何人都可以查看 HumanID（可验证凭证）的公开信息，即由开发者配置并向公众开放的非敏感信息。

**摘要：**

-   无需完整验证即可查看 HumanID 内容
-   查看公开数据和配置设置
-   无需生物识别验证

---

## HumanID

HumanAuthn 的基础身份功能。

本节详细介绍创建/验证 HumanID 的主要组成部分和特性：

-   **HumanAuthn** - 基于真人实时生物特征在场的身份验证和加密原语。
-   **HumanData** - 通过 HumanAuthn 生成并加密的原始字节，可存储在数据库、NFC 卡或 HumanID-QR 码中。解密时，使用 HumanID 所有者的人脸解锁 HumanData 中包含的私有元数据。
-   **HumanID-QR** - 以二维码形式携带 HumanID，其中包含 HumanData、公开元数据和私有元数据。
-   **加密与解密**。HumanAuthn 是唯一能够将原始字节（私有元数据）加密为 HumanData，并在 HumanID 所有者真人实时在场时将其解密、显示内容的软件。

---

## 使用场景

### **数字身份**

-   安全登录系统
-   服务身份核验
-   KYC（Know Your Customer）合规

### **访问控制**

-   物理与数字访问管理
-   活动出席核验
-   安全访问文档

### **金融服务**

-   银行身份认证
-   支付验证
-   欺诈防范

### **医疗健康**

-   患者身份核验
-   病历访问
-   处方核验

---

## 快速入门

开始使用 HumanAuthn：

1. **创建 HumanID**：使用 `/encrypt` 接口生成您的第一个 HumanID
2. **验证身份**：使用 `/decrypt` 接口对照已存储的 HumanID 进行验证
3. **预览内容**：使用 `/preview` 接口查看 HumanID 元数据
4. **二维码集成**：使用 `/encrypt-qr-code` 生成 HumanID 二维码

---

## 技术要求

-   **身份验证**：需要有效的 API 令牌
-   **图像格式**：Base64 编码的图像
-   **平台支持**：桌面端、iOS、Android
-   **活体检测**：可选，但为安全起见建议启用
-   **密码保护**：可选的额外安全层

## 后续步骤

浏览各个接口，了解如何在您的应用中实现 HumanAuthn：

-   [加密 HumanID](/verifik-zh/biometrics/humanID-encrypt)
-   [加密 HumanID 二维码](/verifik-zh/biometrics/humanID-encrypt-qr-code)
-   [解密 HumanID](/verifik-zh/biometrics/humanID-decrypt)
-   [预览 HumanID](/verifik-zh/biometrics/humanID-preview)
