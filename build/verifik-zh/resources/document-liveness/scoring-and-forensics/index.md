# 评分、校准与取证分析

> 深入了解证件活体检测的概率、SOFT/REGULAR/HARD 阈值、aggregatedScore、decisionConfidence 以及可选的 AI forensicAnalysis 报告。
> Canonical docs: https://docs.verifik.co/verifik-zh/resources/document-liveness/scoring-and-forensics/

证件活体检测将**经校准的真实性概率**与**判定阈值**和**定性取证说明**分开，让您的风控团队能够完全掌控用户阻力与防欺诈之间的平衡。

---

## 1. 概率与分数含义

每条已启用的流水线都会产生一个介于 `0.0000` 和 `1.0000` 之间的**活体概率**：

- **`1.0000`** → 就该项检查而言，有强有力的证据表明是真实、未经篡改的实体证件。
- **`0.0000`** → 就该项检查而言，有强有力的证据表明存在呈现攻击或篡改。
- 在 `rawResponse.pipeline_results[]` 中，每条流水线还会报告 `fraud_probability`，即其精确补数（`1 - liveness_probability`）。

### 每条流水线如何判定通过或失败

对于每条已启用的流水线 `p`：

```text
pipeline_is_live(p) = (liveness_probability(p) >= threshold(calibration(p)))
```

### 总体 `isLive` 和 `aggregatedScore` 的计算方式

证件活体检测对所有已启用的流水线采用**最弱环节聚合**：

1. **`aggregatedScore`** 是所有已启用流水线中 `liveness_probability` 的**最小值**（`Math.min(...)`），四舍五入到小数点后 4 位。
2. **`isLive`** 为 `true` **当且仅当每条已启用的流水线都通过其自身的校准阈值**。

> **INFO: 为何采用最弱环节聚合？**
一份证件即使明显不是打印件（`0.97`）且没有数字文本编辑（`0.95`），但若是翻拍自 iPhone 屏幕（`0.14`），仍属欺诈。取最小值可确保任何一项未通过的攻击检查都不会被通过的检查平均掉。

---

## 2. 校准级别（`SOFT`、`REGULAR`、`HARD`）

四条流水线各自接受独立的校准参数（`screenReplayCalibration`、`printedCopyCalibration`、`portraitSubstitutionCalibration`、`digitalManipulationCalibration`）：

| 校准 | 最低活体检测分数（`isLive = true`） | 欺诈容忍度 | 推荐使用场景 |
| :--- | :--- | :--- | :--- |
| **`SOFT`** | `>= 0.35` | 更便捷，误拒率最低 | 高转化率的消费者 onboarding、低光照下噪点较多的手机相机，或对临界分数进行人工审核的流程 |
| **`REGULAR`** *（默认）* | `>= 0.50` | 兼顾转化率与欺诈识别率 | 一般 KYC、交易平台、零工经济及标准受监管 onboarding |
| **`HARD`** | `>= 0.70` | 最严格的反欺诈标准 | 银行、加密货币/金融科技付款、高额贷款及严格的合规项目 |

### 按检测流程混合使用校准

您无需对每种攻击方式应用相同的阈值。生产环境中的常见做法是收紧数字/肖像篡改检查，同时让受拍摄条件影响较大的检查保持均衡：

```json
{
  "image": "<base64-or-allowlisted-url>",
  "validateScreenReplay": true,
  "validatePrintedCopy": true,
  "validatePortraitSubstitution": true,
  "validateDigitalManipulation": true,
  "screenReplayCalibration": "REGULAR",
  "printedCopyCalibration": "SOFT",
  "portraitSubstitutionCalibration": "HARD",
  "digitalManipulationCalibration": "HARD"
}
```

> **NOTE: 向后兼容的别名**
`screenReplayCalibration`（规范写法）和旧拼写 `sreenReplayCalibration` 均可接受。如果同时发送两者，则以 `screenReplayCalibration` 为准。

---

## 3. 校准后的置信度（`decisionConfidence`）

除真实性概率外，响应还包含 `decisionConfidence`：

```json
"decisionConfidence": {
  "screenReplay": 0.9412,
  "printedCopy": 0.8841,
  "portraitSubstitution": 0.9688,
  "digitalManipulation": 0.9521,
  "overall": 0.8841
}
```

- 每条流水线的置信度（`0–1`）反映该项检查中视觉证据的明确程度（特征清晰、无歧义时较高；严重运动模糊、极强反光或极小的低分辨率裁切时较低）。
- `decisionConfidence.overall` 是所有已启用流水线中的最低置信度。

### 利用置信度消除盲区

对于高风险流程，请勿仅依赖布尔值 `isLive`。请将 `isLive`、`aggregatedScore` 和 `decisionConfidence.overall` 结合为三向分流策略：

| 条件 | 建议操作 |
| :--- | :--- |
| `isLive === true` **且** `decisionConfidence.overall >= 0.75` **且**无严重警告 | **自动批准** — 继续进行 OCR / 人脸匹配 / 登记机构查询 |
| `isLive === true` **且**（`decisionConfidence.overall < 0.75` **或** `aggregatedScore` 高出阈值不超过 `+0.10`） | **人工审核或提示重新拍摄** — 请用户提供更清晰的照片，或转入审核队列 |
| `isLive === false` **且** `aggregatedScore < 0.30` | **自动拒绝** — 明显的呈现攻击或伪造 |
| `isLive === false` **且** `aggregatedScore >= 0.30` | **重新拍摄或审核** — 临界拒绝；请查看 `forensicAnalysis` 或允许 1 次重新拍摄 |

---

## 4. 可选的 AI 取证分析（`includeForensicReport: true`）

设置 `"includeForensicReport": true` 可附加一个结构化、可直接供审核人员使用的 **`forensicAnalysis`** 对象，说明证件*为何*通过或未通过：

```json
"forensicAnalysis": {
  "summary": "The submitted image displays a horizontal moire interference grid and specular bezel reflection along the upper edge consistent with photographing a backlit LCD display.",
  "suspiciousRegions": [
    {
      "region": "Upper-right border and display frame",
      "finding": "Visible dark monitor bezel and backlit edge bloom",
      "severity": "HIGH"
    },
    {
      "region": "Central background field",
      "finding": "Repeating diagonal RGB moire grid across light card surfaces",
      "severity": "HIGH"
    }
  ],
  "visualIndicators": [
    "LCD subpixel moire grid",
    "Screen bezel visible along upper edge",
    "Uniform planar backlight glare"
  ],
  "recommendation": "REJECT"
}
```

### 取证报告字段

| 字段 | 类型 | 说明 |
| :--- | :--- | :--- |
| `summary` | `string` | 概述视觉证据的简明取证说明（绝不重复卡片上的敏感个人身份信息） |
| `suspiciousRegions` | `Array<{ region, finding, severity }>` | 证件上存在异常的具体区域，各标记为 `LOW`、`MEDIUM` 或 `HIGH` |
| `visualIndicators` | `string[]` | 图像中观察到的取证线索的简短要点列表 |
| `recommendation` | `"APPROVE" \| "REVIEW" \| "REJECT"` | 面向审核人员的处置建议，与流水线判定结果一致 |

### 费用、隐私、延迟与软失败行为

- **费用**：不单独收费；您只需为启用的流水线付费。
- **隐私**：处理过程中，服务器端不会保留您的证件图像或取证提示词。
- **延迟**：标准检查在**约 0.5–1.5 秒**内完成；添加 `includeForensicReport: true` 会依次运行第二个检查步骤，使总延迟达到**约 5–6.5 秒**。
  - 如果您的移动端体验强制要求 `< 3s` 的拍摄超时，请在拍摄过程中使用 `includeForensicReport: false`，或在请求取证报告时将客户端超时设为 `>= 15s`。
- **平稳的软失败**：如果活体检测判定成功，但可选的取证步骤遇到暂时性错误（且未超出 25 秒总时限），API **仍会返回 `200 OK`**，所有流水线分数保持完整，同时设置 `forensicAnalysis: null`，并在 `aggregateWarnings` 中追加 `"FORENSIC_REPORT_UNAVAILABLE"`。

---

## 后续步骤

- 上线前请查阅[拍摄指南、定价、沙盒与可靠性](/verifik-zh/resources/document-liveness/capture-pricing-and-reliability)。
- 请在 [Document Liveness 对象](/verifik-zh/resources/the-document-liveness-object)中查看完整的字段参考。
- 通过[创建证件活体检测验证](/verifik-zh/resources/create-a-document-liveness)发送测试请求。
