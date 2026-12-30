---
id: smartenroll-admin-kyc-review
title: "SmartEnroll 管理 - KYC 审核与管理"
sidebar_label: "SmartEnroll 管理后台 - KYC 审核与管理"
description: "Complete guide to reviewing and managing KYC verifications for registered users in SmartEnroll projects"
slug: /smartenroll/smartenroll-admin-kyc-review
---

import { Users, FileText, CheckCircle, XCircle, AlertCircle, Search, Filter, Eye, Send } from 'lucide-react';

# SmartEnroll 管理 - KYC 审核与管理

The **SmartEnroll Admin KYC Review** interface provides administrators with comprehensive tools to review, manage, and make decisions on user KYC verifications. This powerful dashboard allows you to monitor the entire enrollment process, review verification results, and take appropriate actions based on compliance requirements.

## 概述

The Admin KYC Review interface is designed to give administrators complete visibility and control over the SmartEnroll verification process. From viewing registered users to reviewing detailed verification results, this interface ensures that you can make informed decisions about user onboarding while maintaining compliance and security standards.

## 主要功能

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Users size={20} style={{display: 'inline', marginRight: '8px'}} />User Management</h3>
      </div>
      <div className="card__body">
        <p>View and manage all registered users in your SmartEnroll projects with comprehensive filtering and search capabilities.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Review</h3>
      </div>
      <div className="card__body">
        <p>Review uploaded documents, OCR extraction results, and document validation status for each user.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><CheckCircle size={20} style={{display: 'inline', marginRight: '8px'}} />Verification Decisions</h3>
      </div>
      <div className="card__body">
        <p>Make informed decisions on user verifications with detailed scoring, comparison results, and background check information.</p>
      </div>
    </div>
  </div>
</div>

---

## User List Overview

<img src="/img/smartEnroll-admin-kyc-review/0-list-of-users-for-smart-enroll.png" alt="List of Users for Smart Enroll" />

The main dashboard displays a comprehensive list of all users who have registered or attempted to register in your SmartEnroll project.

### List Features

The user list provides the following information and capabilities:

- **User Information**:
  - User name and identification
  - Registration date and time
  - Current verification status
  - 注册进度指示

- **Status Indicators**:
  - **Pending**: User has started but not completed the enrollment process
  - **In Progress**: User is currently going through verification steps
  - **Approved**: User has successfully completed all verification requirements
  - **Rejected**: User has been rejected based on verification results
  - **Under Review**: Manual review is required or in progress

- **Search and Filter**:
  - Search by user name, email, or document number
  - Filter by verification status
  - Filter by registration date range
  - Filter by project or enrollment type

- **快捷操作**：
  - 查看用户详细资料
  - Access verification results
  - 重新发送注册链接
  - 导出用户数据

:::tip 实用提示
Use the search and filter features to quickly find specific users or review users by status. This is especially useful when managing large numbers of enrollments.
:::

---

## User Registration Details

### Sign-Up Form Information

<img src="/img/smartEnroll-admin-kyc-review/1.-sign-up-form.png" alt="Sign-Up Form Details" />

When viewing a user's profile, you can see all the information they provided during the initial registration process.

#### 可用的注册数据

- **Personal Information**:
  - First name and last name
  - Full name as entered
  - Date of birth (if collected)

- **Contact Information**:
  - 邮箱地址
  - Phone number with country code
  - Verification status for email and phone

- **Additional Information** (if configured):
  - 公司名称
  - Role or position
  - Any custom fields configured for your project

- **注册元数据**：
  - 注册时间戳
  - IP address (if logged)
  - Device information
  - Referral source (if applicable)

#### Verification Status Indicators

Each piece of information shows its verification status:

- ✓ **已验证**：验证成功（邮箱 OTP、手机 OTP 等）
- ⏳ **Pending**: Verification in progress or not yet completed
- ✗ **Failed**: Verification failed or expired
- ⚠️ **Warning**: Verification completed but with issues

:::important 重要
All registration information is displayed exactly as the user entered it. Compare this with the document information to identify any discrepancies that may require attention.
:::

---

## 重新发送注册链接

<img src="/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png" alt="重新发送注册链接" />

Administrators can resend enrollment links to users who may not have completed the process or need to restart their verification.

### When to Resend Enrollment Links

Common scenarios for resending enrollment links:

- **Incomplete Enrollment**: User started but didn't finish the process
- **Expired Link**: The original enrollment link has expired
- **User Request**: User contacted support requesting a new link
- **技术问题**：用户在注册过程中遇到技术问题
- **Re-enrollment**: User needs to complete the process again after rejection

### 重新发送流程

1. **Select User**: Navigate to the user's profile from the user list
2. **Access Resend Option**: Click on "Resend Enrollment Link" or similar action button
3. **Confirm Action**: Confirm that you want to send a new enrollment link
4. **Link Sent**: The system sends a new enrollment link to the user's registered email address

### 链接配置

- **Expiration**: New links typically have the same expiration settings as configured for your project
- **One-Time Use**: Links are typically single-use to maintain security
- **Notification**: Users receive an email notification with the new link

:::warning 安全提示
Only resend enrollment links when necessary and verify the user's identity before sending. Unauthorized link resends could pose security risks.
:::

---

## Document Scanning Review

<img src="/img/smartEnroll-admin-kyc-review/3-document-scanning.png" alt="Document Scanning Review" />

The document scanning section provides administrators with a detailed view of all documents uploaded by the user during the KYC process.

### Document Information Available

- **Document Type**: 
  - 政府签发身份证件
  - 护照
  - 驾驶证
  - Other accepted document types

- **Document Images**:
  - Front side of the document (high-resolution view)
  - Back side of the document (if required)
  - Quality indicators and validation status

- **上传元数据**：
  - 上传时间戳
  - Capture method (camera or file upload)
  - 图像质量分数
  - File size and format

### Document Validation Status

Each document shows its validation status:

- **✓ Valid**: Document passed all validation checks
- **⚠️ Warning**: Document has minor issues but may still be acceptable
- **✗ Invalid**: Document failed validation (expired, tampered, etc.)
- **⏳ Processing**: Document is still being processed

### Document Quality Indicators

- **Clarity Score**: How clear and readable the document is
- **Completeness**: Whether all required parts are visible
- **Authenticity**: Results of tampering detection
- **Expiration Status**: Whether the document is currently valid

:::tip 审核提示
Always review both front and back sides of documents when available. Some security features or important information may be on the back.
:::

---

## OCR 提取结果

<img src="/img/smartEnroll-admin-kyc-review/4-ocr-extraction.png" alt="OCR 提取结果" />

The OCR (Optical Character Recognition) extraction section displays all data automatically extracted from the user's identity document.

### Extracted Information

The system extracts and displays the following information from documents:

- **Personal Information**:
  - Full name (as it appears on the document)
  - Date of birth
  - Place of birth
  - 国籍
  - 性别

- **Document Details**:
  - 证件号码
  - Document type
  - Issue date
  - Expiration date
  - 签发机关
  - 签发地点

- **Additional Information** (document-dependent):
  - 地址
  - Blood type
  - 身高
  - Other document-specific fields

### OCR 质量指标

- **Confidence Score**: How confident the system is in the extracted data (percentage)
- **Field-Level Confidence**: Individual confidence scores for each extracted field
- **Extraction Status**: Whether extraction was successful for all required fields

### 数据比对

The interface highlights:

- **Matches**: Fields that match between registration data and document data
- **不匹配**：不一致的字段（可能需要关注）
- **Missing Data**: Required fields that couldn't be extracted

:::important 重要
Review OCR extraction results carefully. While the system is highly accurate, manual verification may be needed for critical fields, especially when confidence scores are lower.
:::

---

## 注册分数与比对

<img src="/img/smartEnroll-admin-kyc-review/5-enrollment-scores-comparisons.png" alt="Enrollment Scores and Comparisons" />

This section provides comprehensive scoring and comparison results from the biometric verification process.

### 生物识别分数

- **活体检测分数**： 
  - Indicates how confident the system is that the user is a live person
  - Typically displayed as a percentage (e.g., 85%)
  - 分数越高，表示活体检测结果越可靠

- **人脸比对分数**：
  - Similarity score between the selfie and the document photo
  - Typically displayed as a percentage (e.g., 92%)
  - Indicates how well the faces match
  - Thresholds are configurable per project

### 分数明细

The interface may show:

- **Overall Score**: Combined or weighted score from all verification steps
- **Step-by-Step Scores**: Individual scores for each verification component
- **阈值比较**：分数是否达到配置的阈值
- **Risk Level**: Overall risk assessment based on scores

### 比对结果

- **Name Matching**: 
  - Comparison between registration name and document name
  - Highlights exact matches and variations
  - May account for common name variations

- **人脸匹配**：
  - 可视化比对指标
  - Side-by-side view of document photo and selfie
  - 匹配置信度百分比

- **数据一致性**：
  - 跨字段验证结果
  - Consistency checks across all provided information

### 分数解读

- **High Scores (85%+)**: Strong match against the hosted default threshold (`0.85`), typically auto-approved
- **Medium Scores (70-84%)**: May require manual review; common for printed-document faces vs live selfies even when the person is the same
- **Near API minimum (~67%)**: Allowed on direct face-recognition APIs (`0.67`–`0.95`); only appropriate if the project threshold was lowered after testing false-accept risk
- **Low Scores (well below your project threshold)**: Likely rejection or requires investigation

:::warning 审核指南
Scores below the configured threshold should be carefully reviewed. Consider the context, document quality, and other factors before making a final decision. FaceVerification history is available via app-registration populate (`compareFaceVerification`), not a public GET-by-verification-id; records expire after about 90 days in production. For the full integrator recipe, see the [SmartEnroll API Companion](/smartenroll/api-companion).
:::

---

## 犯罪记录查询

<img src="/img/smartEnroll-admin-kyc-review/6-criminal-record-checks.png" alt="犯罪记录查询" />

If your SmartEnroll project is configured with database screening, this section displays the results of criminal record and background checks.

### 背景调查结果

- **Criminal Record Status**:
  - 无不良记录标识
  - Record found indicator
  - Check status (pending, completed, failed)

- **数据库筛查结果**：
  - 政府数据库查询
  - Blacklist verification
  - 监控名单筛查
  - Sanctions list checks

### Check Details

For each background check performed:

- **Check Type**: Type of background check (criminal records, sanctions, etc.)
- **数据库来源**：查询了哪个数据库
- **Result**: Pass, Fail, or No Match Found
- **Date Performed**: When the check was executed
- **Details**: Additional information if records were found

### 风险指标

- **✓ Clean**: No records found in any checked database
- **⚠️ Warning**: Minor issues or records found that may require review
- **✗ Alert**: Significant records found that may require rejection

### Compliance Information

- **法规合规**：核查是否符合监管要求
- **Check Coverage**: Which databases were included in the screening
- **Update Frequency**: How current the database information is

:::important 合规提示
Criminal record checks and background checks must comply with local regulations. Ensure your project configuration meets all applicable legal requirements for your jurisdiction.
:::

---

## 判定结果与操作

<img src="/img/smartEnroll-admin-kyc-review/7-result-veredict-and-action-to-change-it.png" alt="Result Verdict and Actions" />

The final section allows administrators to review the overall verification result and take appropriate actions.

### Verification Status

The system displays the current verification status:

- **✓ Approved**: User has passed all verification requirements
- **✗ Rejected**: User has been rejected based on verification results
- **⏳ Pending**: Verification is still in progress
- **⚠️ Under Review**: Manual review is required

### 自动决策

If automated decision-making is enabled:

- **Auto-Approved**: System automatically approved based on scores and checks
- **Auto-Rejected**: System automatically rejected based on failed criteria
- **Flagged for Review**: System flagged for manual review due to borderline scores or issues

### 人工覆盖

Administrators can manually change the verification result:

#### 批准用户

- **When to Use**: 
  - Scores are borderline but acceptable
  - Document quality issues that don't affect validity
  - False positives in background checks
  - 其他可酌情考虑的情况

- **流程**：
  1. Review all verification data
  2. Click "Approve" or "Override to Approve"
  3. Add optional notes explaining the decision
  4. Confirm the action

#### 拒绝用户

- **When to Use**:
  - Failed verification requirements
  - Document authenticity concerns
  - 背景调查问题
  - 违反政策

- **流程**：
  1. Review all verification data
  2. Click "Reject" or "Override to Reject"
  3. Select rejection reason from predefined list
  4. Add detailed notes explaining the rejection
  5. Confirm the action

#### Request Additional Information

- **When to Use**:
  - Missing or unclear information
  - Need for additional documentation
  - Clarification required

- **流程**：
  1. Click "Request Information"
  2. Specify what information is needed
  3. Send notification to user
  4. User can provide additional information and resubmit

### 决策历史

The interface maintains a complete audit trail:

- **All Status Changes**: History of all status changes
- **决策人**：每项决策由谁作出
- **Timestamps**: When each decision was made
- **Notes**: Comments and notes added with each decision
- **Reason Codes**: Categorized reasons for rejections or approvals

### 通知设置

- **User Notifications**: Whether users are notified of status changes
- **Email Templates**: Customizable email templates for approvals/rejections
- **Webhook Integration**: Automatic notifications to your systems

:::warning 重要
Manual overrides should be used judiciously and documented thoroughly. All decisions should be based on clear policies and compliance requirements.
:::

---

## Best Practices for Admin Review

### 审核流程

1. **Start with Overview**: Review the user list and identify users requiring attention
2. **Check Registration Data**: Verify all information provided during sign-up
3. **Review Documents**: Examine document images for quality and authenticity
4. **Verify OCR Extraction**: Ensure extracted data is accurate and complete
5. **Analyze Scores**: Review biometric scores and comparison results
6. **查看背景**：审核背景调查结果
7. **Make Decision**: Based on all information, make an informed decision
8. **Document Actions**: Add notes explaining any manual decisions

### Red Flags to Watch For

- **Document Issues**:
  - 证件过期
  - 图像质量差
  - Signs of tampering
  - Mismatched information

- **生物识别疑点**：
  - 活体检测分数低
  - 人脸匹配度低
  - 多次尝试失败

- **数据不一致**：
  - Name mismatches
  - Date discrepancies
  - 地址不一致

- **背景调查警报**：
  - 犯罪记录
  - Sanctions list matches
  - 黑名单命中

### 合规注意事项

- **Data Privacy**: Ensure all data handling complies with privacy regulations
- **Audit Trails**: Maintain complete records of all decisions
- **一致性**：在所有审核中一致地执行政策
- **Documentation**: Document all manual overrides and exceptions

---

## Search and Filter Capabilities

### 搜索选项

- **By Name**: Search for users by first name, last name, or full name
- **By Email**: Find users by email address
- **By Document Number**: Search using document identification numbers
- **By Phone**: Find users by phone number

### 筛选选项

- **Status Filter**: Filter by verification status (Pending, Approved, Rejected, etc.)
- **Date Range**: Filter by registration date or verification date
- **Score Range**: Filter users by biometric scores
- **Document Type**: Filter by type of document submitted
- **Country**: Filter by user's country
- **Project**: Filter by specific SmartEnroll project

### 导出功能

- **CSV Export**: Export user lists with selected data fields
- **PDF Reports**: Generate detailed reports for specific users
- **Bulk Actions**: Perform actions on multiple users at once

---

## Security and Access Control

### 基于角色的访问

- **Admin**: Full access to all review features and manual overrides
- **Reviewer**: Can review and make recommendations but may have limited override capabilities
- **Viewer**: Read-only access to review information

### 审计日志记录

All actions are logged:

- **User Access**: Who accessed which user's information
- **Decision Changes**: All status changes and who made them
- **Data Exports**: When and by whom data was exported
- **Link Resends**: When enrollment links were resent

### 数据保护

- **Encryption**: All data is encrypted in transit and at rest
- **Access Controls**: Role-based access ensures only authorized personnel can view sensitive information
- **Retention Policies**: Data retention follows configured policies and regulatory requirements

---

## Support and Troubleshooting

### 常见问题

**Issue**: Cannot see user in the list
- **解决方法**：检查筛选条件，确保用户已完成注册，并核实项目分配

**Issue**: Documents not displaying
- **解决方法**：检查图像格式，确认上传成功，并检查浏览器兼容性

**Issue**: Scores not updating
- **Solution**: Wait for processing to complete, refresh the page, check system status

### 获取帮助

- **Documentation**: Refer to this guide and other SmartEnroll documentation
- **Support Team**: Contact Verifik support for technical assistance
- **Training**: Request admin training sessions for your team

---

## 常见问题解答

### How long does it take for verification results to appear?

Results typically appear within minutes of user completion, though complex background checks may take longer.

### Can I bulk approve or reject users?

Yes, bulk actions are available for users meeting specific criteria. Use filters to select groups of users.

### What happens when I override an automated decision?

The override is logged in the audit trail, and the user's status is updated immediately. Notifications are sent based on your configuration.

### How do I export user data for compliance reporting?

Use the export feature to generate CSV or PDF reports with selected data fields.

### Can I customize the review interface?

Some customization options are available. Contact support for advanced customization needs.

---

:::tip 实用提示
Set up regular review schedules to ensure timely processing of pending verifications. This improves user experience and maintains compliance.
:::

:::warning 重要
Always review all available information before making manual decisions. Incomplete reviews can lead to compliance issues or security risks.
:::
