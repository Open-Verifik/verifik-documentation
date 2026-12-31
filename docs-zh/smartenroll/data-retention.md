---
id: data-retention
title: "数据保留与隐私"
sidebar_label: "数据保留与隐私"
description: "在 Verifik 中配置自动存储生命周期、PII 脱敏、加密以及 GDPR/Habeas Data 合规。"
slug: /smartenroll/data-retention
---

import { Shield, Clock, Lock, Trash2, Key, Database, RefreshCw, AlertTriangle } from 'lucide-react';

# 数据保留与隐私

Verifik 提供可配置的数据保留策略和自动清除机制，帮助组织遵守全球隐私法规，包括 **GDPR（通用数据保护条例）**、**哥伦比亚 Ley 1581（Habeas Data）** 以及 **ISO 27001** 数据最小化标准。

通过按媒体类型的精细保留控制，组织可以仅在必要的最短时间内存储图像、对个人身份信息（PII）脱敏、加密提取的敏感数据，并通过 API 或自动后台任务执行永久删除。

---

## 主要功能

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px', color: '#3b82f6'}} />Granular Retention Modes</h3>
      </div>
      <div className="card__body">
        <p>Choose between <code>store</code>, <code>ephemeral</code>, and <code>none</code> per document type and media category.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Lock size={20} style={{display: 'inline', marginRight: '8px', color: '#10b981'}} />Encrypted OCR & PII Masking</h3>
      </div>
      <div className="card__body">
        <p>Credit-card style masking for dashboard reviews, with AES-256-GCM encryption for automated government matching.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Clock size={20} style={{display: 'inline', marginRight: '8px', color: '#f59e0b'}} />Automated Purge & Redaction</h3>
      </div>
      <div className="card__body">
        <p>Scheduled background workers delete DigitalOcean Spaces objects, unset PII, and record tamper-evident audit logs.</p>
      </div>
    </div>
  </div>
</div>

<div className="row" style={{marginTop: '1.5rem'}}>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Trash2 size={20} style={{display: 'inline', marginRight: '8px', color: '#ef4444'}} />Right to Erasure (GDPR)</h3>
      </div>
      <div className="card__body">
        <p>Dedicated single-record and bulk erasure endpoints permanently delete images and identity fields upon request.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><RefreshCw size={20} style={{display: 'inline', marginRight: '8px', color: '#8b5cf6'}} />Webhook Hold Windows</h3>
      </div>
      <div className="card__body">
        <p>Guaranteed 24h to 72h safety floor to ensure webhook deliveries and retries complete before purging data.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px', color: '#06b6d4'}} />Isolated Spaces Storage</h3>
      </div>
      <div className="card__body">
        <p>All KYC uploads are isolated by client and project IDs under strictly scoped hierarchical keys.</p>
      </div>
    </div>
  </div>
</div>

---

## 保留模式

Verifik 支持三种存储模式，可在账户、项目或项目流程级别配置：

| 模式 | 行为 | 最适用于 |
| :--- | :--- | :--- |
| **`store`** | 在 DigitalOcean Spaces 中将文件保存指定时长（`retentionHours`）。如未设置 `retentionHours`，文件将无限期保留，直至策略变更或手动删除。 | 长期审计、KYC 重新核验、受监管的银行合规。 |
| **`ephemeral`** | 在活动会话期间临时保留图像。Webhook 送达或会话进入终止状态（加上 Webhook 保留窗口）后，对象将被清除。 | 由下游系统归档资料的短期核验。 |
| **`none`** | **零存储模式**。证件扫描在内存中处理。图像文件不会永久存储在 DigitalOcean Spaces 中，结果同步返回给调用方。 | 高安全性、严格遵守 GDPR、零持久化要求。 |

---

## 细分的媒体类型

可按媒体类型自定义保留设置：

1. **`documentImages`**：扫描时拍摄的证件正反面照片。
2. **`faceImages`**：生物识别注册和活体检测时拍摄的面部照片和自拍。（注意：在进行中的注册会话期间，临时面部图像会保留至比对完成。）
3. **`ocrExtraction`**：从证件中提取的文本数据。
4. **`documentLiveness`**：证件实物在场照片和倾斜分析帧。

---

## OCR 脱敏与 AES-256-GCM 加密

为兼顾合规与运营审核，Verifik 采用两级 OCR 安全模型：

1. **未脱敏的根级 `documentNumber`**：顶层证件号码以明文存储，用于数据库索引、精确用户查询和审计核对。
2. **脱敏展示（`OCRExtraction`）**：提取结果中的 PII 字段（如证件号码、姓名、地址）按信用卡方式脱敏（如 `10****2104|RS**DLXD` 或 `JU*N MI***L`）。Smart-Agent 中的审核人员无需看到完整个人数据即可识别证件。
3. **AES-256-GCM 加密（`encryptedOcr`）**：完整的原始 OCR 载荷使用客户端/系统 `RETENTION_PRIVATE_KEY`、随机 12 字节初始化向量（IV）和认证标签加密。
4. **按需解密**：`nameValidation` 等核验步骤和政府查询（`colombia_api_identity_lookup`、`getCitizenByCountry`）会按需在内存中解密载荷以执行姓名匹配。
5. **30 天清除**：加密的原始 OCR 在 30 天后自动清除（`retention.encryptedOcrPurgeAfter`），永久销毁原始 PII，同时保留脱敏记录用于审计历史。

---

## Webhook 暂存的安全下限

当记录配置为 `ephemeral` 或 `none` 模式时，Verifik 强制执行至少 **24 小时的 Webhook 保留窗口**（最长可配置为 72 小时）。 

这可确保：
- 如果客户的 Webhook 端点暂时无法访问，重试链（最长约 23 小时）在成功送达前仍可访问数据。
- 最终 Webhook 确认后，清除倒计时开始。

---

## 策略继承层级

策略按层级解析，并有严格的安全限制：

```
System Defaults ➔ Client Account ➔ Project Override ➔ Project Flow Override
```

> [!IMPORTANT]
> > **合规底线：** 限制较宽松的策略不能覆盖限制更严格的上级策略。例如，如果账户强制使用 `none` 模式，下级项目流程不能将其放宽为 `store`。

---

## 删除权与手动删除

组织可通过 API 触发立即清除：

- **仅删除图像**：`DELETE /v2/document-validations/:id/files` 会移除 Spaces 对象，同时保留核验分数和状态用于计费。
- **删除注册者数据（GDPR）**：`DELETE /v2/app-registrations/:id/data` 会永久清除注册者的所有图像、自拍和 PII 字段。
- **批量删除**：`POST /v2/data-retention/erase` 触发项目范围的异步清除，清除指定日期之前的数据。
