---
id: humanauthn-vs-ur-codes
title: "HumanAuthn 与 UR Codes 对比"
sidebar_label: "HumanAuthn 与 UR Codes 对比"
description: "HumanAuthn 与 UR Codes 对比 - 新一代隐私保护身份"
slug: /biometrics/humanauthn-vs-ur-codes
---

# HumanAuthn 与 UR Codes 对比

## 新一代隐私保护身份

过去二十年来，生物识别身份系统不断演进。首个大规模应用是**生物识别电子护照（2005 年）**，它将人脸数据存储在由签发机构签名的 NFC 芯片中。这类系统虽然安全，但成本高昂、依赖硬件，难以广泛部署。

为解决这些局限，**UR Codes** 引入了经数字签名的二维码身份容器，将人脸数据和身份属性存储在便携的条码中，从而降低了硬件要求，并实现了离线核验。

**HumanAuthn 代表着下一步演进。** HumanAuthn 完全不存储生物识别数据，而是使用以生物特征为条件的密码学实时重新生成密钥，无需存储生物特征、模板或私钥即可完成身份核验。

---

## 什么是 HumanAuthn？

HumanAuthn 是一种以生物特征为条件的密码学原语，可在不存储生物识别数据的情况下生成**基于 HumanData 的身份容器**。

HumanAuthn 不存储人脸模板，而是：

- 生成高熵随机数
- 使用实时生物特征输入
- 重建临时密钥
- 解密加密的元数据
- 通过成功解密完成认证

身份认证变为：

```
human presence → key regeneration → decryption → identity proof
```

不存储任何生物识别数据。没有模板，也没有持久密钥。

这就是**以人为锚点的密码学身份**。

---

## 身份证明有何不同

| | **UR Codes** | **HumanAuthn** |
|---|---|---|
| **模型** | 人脸匹配 | 密钥再生 |
| **生物特征存储** | 存储在二维码中 | 从不存储 |
| **信任锚** | 签发方 | 真人在场 |
| **身份认证** | 比对人脸 | 使用重新生成的密钥解密 |
| **密钥** | 签发方签名 | 临时 |
| **匹配数据库** | 不需要 | 不需要 |
| **身份证明** | 签名 + 匹配 | 解密成功 |

---

## 隐私保护架构

UR Codes 将身份核验转移到离线环境，改进了传统 KYC，但仍然**在二维码容器内存储生物识别数据**。

HumanAuthn 完全消除了生物特征存储。

### UR Codes
- 存储人脸数据
- 存储身份属性
- 签发方签名
- 可重复使用的身份凭据

### HumanAuthn
- 无生物特征存储
- 无需身份属性
- 不依赖签发方
- 不可比对的身份凭据

HumanAuthn 最大限减少数据暴露，并降低身份泄露风险。

---

## 安全架构对比

| **特性** | **UR Codes** | **HumanAuthn** |
|---|---|---|
| 生物特征存储 | 是 | No |
| 存储私钥 | 签发方 | No |
| 临时密钥 | No | 是 |
| 离线核验 | 是 | 是 |
| 设备独立性 | 是 | 是 |
| 凭证关联性 | 可能 | 无 |
| 中央机构 | 必填 | 可选 |
| 加密元数据 | 可选 | 原生支持 |
| 零知识特性 | No | 系统级 |
| 信任锚 | 签发方 | 真人 |
| 密码学 | 签名验证 | ECDSA secp256k1 + 熵 |
| 重放风险 | 可能 | 无 |
| 是否需要匹配 | 是 | No |

---

## HumanAuthn 相对 UR Codes 的优势

### 无生物特征存储

UR Codes 会存储生物特征数据，HumanAuthn 则完全不存储。

这样可以消除：
- 生物特征数据库风险
- 模板泄露
- 身份克隆

---

### 不依赖签发方

UR Codes 依赖身份签发方，而 HumanAuthn 无需签发方即可运作。

这样可以实现：
- 自主权身份
- 去中心化认证
- 无需许可的身份创建

---

### 临时密钥安全

**UR Codes：**
- 静态身份容器
- 可重复使用的凭据

**HumanAuthn：**
- 每次会话重新生成密钥
- 无静态存储的密钥
- 无持久化机密

---

### 不可关联的身份

**UR Codes：**
- 重复使用同一身份

**HumanAuthn：**
- 全新的加密身份
- 不可关联的凭证

---

### 加密认证与匹配对比

UR Codes 依赖**生物特征比对**，HumanAuthn 则使用**密钥重建**。

这样可以去除：
- 匹配阈值
- 误报
- 模板相似性攻击

---

## 生物识别身份的演进

```
2005 — Biometric e-Passports
Stored biometric templates in NFC chips
↓
UR Codes
Stored biometric templates in signed QR codes
↓
HumanAuthn
No biometric storage.
Identity derived from human presence.
```

---

## 从存储式身份转向以人为条件的密码学

UR Codes 提升了身份的可移植性，HumanAuthn 则完全去除了存储的身份。

- UR Codes **存储**身份。
- HumanAuthn **重建**身份。
- UR Codes 验证**您是谁**。
- HumanAuthn 证明**只有您才能解密**。

---

## 总结

UR Codes 将生物识别身份从 NFC 芯片转移到二维码容器，实现了现代化。HumanAuthn 更进一步，彻底取消生物特征存储，并以密钥重新生成取代匹配。

HumanAuthn 引入了：
- 以人为根基的信任
- 无生物特征存储
- 临时密钥
- 离线核验
- 不可关联的身份
- ECDSA secp256k1 密码学
- 基于 HumanID / HumanData 的加密身份容器

这代表着生物识别身份的下一步演进：从存储模板转向**以人为条件的密码学身份验证**。
