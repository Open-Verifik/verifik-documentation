---
id: smartenroll-admin-kyc-review
title: "Administração do SmartEnroll - Revisão e gestão de KYC"
sidebar_label: "SmartEnroll Admin - Revisão e gestão de KYC"
description: "Complete guide to reviewing and managing KYC verifications for registered users in SmartEnroll projects"
slug: /smartenroll/smartenroll-admin-kyc-review
---

import { Users, FileText, CheckCircle, XCircle, AlertCircle, Search, Filter, Eye, Send } from 'lucide-react';

# Administração do SmartEnroll - Revisão e gestão de KYC

The **SmartEnroll Admin KYC Review** interface provides administrators with comprehensive tools to review, manage, and make decisions on user KYC verifications. This powerful dashboard allows you to monitor the entire enrollment process, review verification results, and take appropriate actions based on compliance requirements.

## Visão geral

The Admin KYC Review interface is designed to give administrators complete visibility and control over the SmartEnroll verification process. From viewing registered users to reviewing detailed verification results, this interface ensures that you can make informed decisions about user onboarding while maintaining compliance and security standards.

## Principais recursos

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
  - Indicador de progresso do cadastro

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

- **Ações rápidas**:
  - Ver perfil detalhado do usuário
  - Access verification results
  - Reenviar link de cadastro
  - Exportar dados do usuário

:::tip Dica
Use the search and filter features to quickly find specific users or review users by status. This is especially useful when managing large numbers of enrollments.
:::

---

## User Registration Details

### Sign-Up Form Information

<img src="/img/smartEnroll-admin-kyc-review/1.-sign-up-form.png" alt="Sign-Up Form Details" />

When viewing a user's profile, you can see all the information they provided during the initial registration process.

#### Dados de registro disponíveis

- **Personal Information**:
  - First name and last name
  - Full name as entered
  - Date of birth (if collected)

- **Contact Information**:
  - Endereço de e-mail
  - Phone number with country code
  - Verification status for email and phone

- **Additional Information** (if configured):
  - Nome da empresa
  - Role or position
  - Any custom fields configured for your project

- **Metadados do registro**:
  - Data e hora do registro
  - IP address (if logged)
  - Device information
  - Referral source (if applicable)

#### Verification Status Indicators

Each piece of information shows its verification status:

- ✓ **Verificado**: verificado com sucesso (OTP por e-mail, OTP por telefone etc.)
- ⏳ **Pending**: Verification in progress or not yet completed
- ✗ **Failed**: Verification failed or expired
- ⚠️ **Warning**: Verification completed but with issues

:::important Importante
All registration information is displayed exactly as the user entered it. Compare this with the document information to identify any discrepancies that may require attention.
:::

---

## Reenviar link de cadastro

<img src="/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png" alt="Reenviar link de cadastro" />

Administrators can resend enrollment links to users who may not have completed the process or need to restart their verification.

### When to Resend Enrollment Links

Common scenarios for resending enrollment links:

- **Incomplete Enrollment**: User started but didn't finish the process
- **Expired Link**: The original enrollment link has expired
- **User Request**: User contacted support requesting a new link
- **Problemas técnicos**: o usuário teve problemas técnicos durante o cadastro
- **Re-enrollment**: User needs to complete the process again after rejection

### Processo de reenvio

1. **Select User**: Navigate to the user's profile from the user list
2. **Access Resend Option**: Click on "Resend Enrollment Link" or similar action button
3. **Confirm Action**: Confirm that you want to send a new enrollment link
4. **Link Sent**: The system sends a new enrollment link to the user's registered email address

### Configuração do link

- **Expiration**: New links typically have the same expiration settings as configured for your project
- **One-Time Use**: Links are typically single-use to maintain security
- **Notification**: Users receive an email notification with the new link

:::warning Observação de segurança
Only resend enrollment links when necessary and verify the user's identity before sending. Unauthorized link resends could pose security risks.
:::

---

## Document Scanning Review

<img src="/img/smartEnroll-admin-kyc-review/3-document-scanning.png" alt="Document Scanning Review" />

The document scanning section provides administrators with a detailed view of all documents uploaded by the user during the KYC process.

### Document Information Available

- **Document Type**: 
  - Documento de identidade oficial
  - Passaporte
  - Carteira de motorista
  - Other accepted document types

- **Document Images**:
  - Front side of the document (high-resolution view)
  - Back side of the document (if required)
  - Quality indicators and validation status

- **Metadados do envio**:
  - Data e hora do envio
  - Capture method (camera or file upload)
  - Pontuação de qualidade da imagem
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

:::tip Dica de revisão
Always review both front and back sides of documents when available. Some security features or important information may be on the back.
:::

---

## Resultados da extração de OCR

<img src="/img/smartEnroll-admin-kyc-review/4-ocr-extraction.png" alt="Resultados da extração de OCR" />

The OCR (Optical Character Recognition) extraction section displays all data automatically extracted from the user's identity document.

### Extracted Information

The system extracts and displays the following information from documents:

- **Personal Information**:
  - Full name (as it appears on the document)
  - Date of birth
  - Place of birth
  - Nacionalidade
  - Gênero

- **Document Details**:
  - Número do documento
  - Document type
  - Issue date
  - Expiration date
  - Autoridade emissora
  - Local de emissão

- **Additional Information** (document-dependent):
  - Endereço
  - Blood type
  - Altura
  - Other document-specific fields

### Indicadores de qualidade do OCR

- **Confidence Score**: How confident the system is in the extracted data (percentage)
- **Field-Level Confidence**: Individual confidence scores for each extracted field
- **Extraction Status**: Whether extraction was successful for all required fields

### Comparação de dados

The interface highlights:

- **Matches**: Fields that match between registration data and document data
- **Divergências**: campos que não coincidem (podem exigir atenção)
- **Missing Data**: Required fields that couldn't be extracted

:::important Importante
Review OCR extraction results carefully. While the system is highly accurate, manual verification may be needed for critical fields, especially when confidence scores are lower.
:::

---

## Pontuações e comparações do cadastro

<img src="/img/smartEnroll-admin-kyc-review/5-enrollment-scores-comparisons.png" alt="Enrollment Scores and Comparisons" />

This section provides comprehensive scoring and comparison results from the biometric verification process.

### Pontuações biométricas

- **Pontuação de prova de vida**: 
  - Indicates how confident the system is that the user is a live person
  - Typically displayed as a percentage (e.g., 85%)
  - Pontuações mais altas indicam uma prova de vida mais robusta

- **Pontuação de comparação facial**:
  - Similarity score between the selfie and the document photo
  - Typically displayed as a percentage (e.g., 92%)
  - Indicates how well the faces match
  - Thresholds are configurable per project

### Detalhamento das pontuações

The interface may show:

- **Overall Score**: Combined or weighted score from all verification steps
- **Step-by-Step Scores**: Individual scores for each verification component
- **Comparação com limiares**: se as pontuações atingem os limiares configurados
- **Risk Level**: Overall risk assessment based on scores

### Resultados da comparação

- **Name Matching**: 
  - Comparison between registration name and document name
  - Highlights exact matches and variations
  - May account for common name variations

- **Correspondência facial**:
  - Indicadores de comparação visual
  - Side-by-side view of document photo and selfie
  - Porcentagem de confiança da correspondência

- **Consistência dos dados**:
  - Resultados da validação entre campos
  - Consistency checks across all provided information

### Interpretação das pontuações

- **High Scores (85%+)**: Strong match against the hosted default threshold (`0.85`), typically auto-approved
- **Medium Scores (70-84%)**: May require manual review; common for printed-document faces vs live selfies even when the person is the same
- **Near API minimum (~67%)**: Allowed on direct face-recognition APIs (`0.67`–`0.95`); only appropriate if the project threshold was lowered after testing false-accept risk
- **Low Scores (well below your project threshold)**: Likely rejection or requires investigation

:::warning Diretrizes de revisão
Scores below the configured threshold should be carefully reviewed. Consider the context, document quality, and other factors before making a final decision. FaceVerification history is available via app-registration populate (`compareFaceVerification`), not a public GET-by-verification-id; records expire after about 90 days in production. For the full integrator recipe, see the [SmartEnroll API Companion](/smartenroll/api-companion).
:::

---

## Verificações de antecedentes criminais

<img src="/img/smartEnroll-admin-kyc-review/6-criminal-record-checks.png" alt="Verificações de antecedentes criminais" />

If your SmartEnroll project is configured with database screening, this section displays the results of criminal record and background checks.

### Resultados da verificação de antecedentes

- **Criminal Record Status**:
  - Indicador de registro limpo
  - Record found indicator
  - Check status (pending, completed, failed)

- **Resultados da triagem em bases de dados**:
  - Consultas a bases de dados governamentais
  - Blacklist verification
  - Triagem em listas de observação
  - Sanctions list checks

### Check Details

For each background check performed:

- **Check Type**: Type of background check (criminal records, sanctions, etc.)
- **Base de dados de origem**: qual base de dados foi consultada
- **Result**: Pass, Fail, or No Match Found
- **Date Performed**: When the check was executed
- **Details**: Additional information if records were found

### Indicadores de risco

- **✓ Clean**: No records found in any checked database
- **⚠️ Warning**: Minor issues or records found that may require review
- **✗ Alert**: Significant records found that may require rejection

### Compliance Information

- **Conformidade regulatória**: se as verificações atendem aos requisitos regulatórios
- **Check Coverage**: Which databases were included in the screening
- **Update Frequency**: How current the database information is

:::important Observação de conformidade
Criminal record checks and background checks must comply with local regulations. Ensure your project configuration meets all applicable legal requirements for your jurisdiction.
:::

---

## Veredito e ações

<img src="/img/smartEnroll-admin-kyc-review/7-result-veredict-and-action-to-change-it.png" alt="Result Verdict and Actions" />

The final section allows administrators to review the overall verification result and take appropriate actions.

### Verification Status

The system displays the current verification status:

- **✓ Approved**: User has passed all verification requirements
- **✗ Rejected**: User has been rejected based on verification results
- **⏳ Pending**: Verification is still in progress
- **⚠️ Under Review**: Manual review is required

### Decisão automatizada

If automated decision-making is enabled:

- **Auto-Approved**: System automatically approved based on scores and checks
- **Auto-Rejected**: System automatically rejected based on failed criteria
- **Flagged for Review**: System flagged for manual review due to borderline scores or issues

### Substituição manual

Administrators can manually change the verification result:

#### Aprovar usuário

- **When to Use**: 
  - Scores are borderline but acceptable
  - Document quality issues that don't affect validity
  - False positives in background checks
  - Outras circunstâncias atenuantes

- **Processo**:
  1. Review all verification data
  2. Click "Approve" or "Override to Approve"
  3. Add optional notes explaining the decision
  4. Confirm the action

#### Rejeitar usuário

- **When to Use**:
  - Failed verification requirements
  - Document authenticity concerns
  - Problemas na verificação de antecedentes
  - Violações de políticas

- **Processo**:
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

- **Processo**:
  1. Click "Request Information"
  2. Specify what information is needed
  3. Send notification to user
  4. User can provide additional information and resubmit

### Histórico de decisões

The interface maintains a complete audit trail:

- **All Status Changes**: History of all status changes
- **Responsáveis pela decisão**: quem tomou cada decisão
- **Timestamps**: When each decision was made
- **Notes**: Comments and notes added with each decision
- **Reason Codes**: Categorized reasons for rejections or approvals

### Configurações de notificação

- **User Notifications**: Whether users are notified of status changes
- **Email Templates**: Customizable email templates for approvals/rejections
- **Webhook Integration**: Automatic notifications to your systems

:::warning Importante
Manual overrides should be used judiciously and documented thoroughly. All decisions should be based on clear policies and compliance requirements.
:::

---

## Best Practices for Admin Review

### Fluxo de revisão

1. **Start with Overview**: Review the user list and identify users requiring attention
2. **Check Registration Data**: Verify all information provided during sign-up
3. **Review Documents**: Examine document images for quality and authenticity
4. **Verify OCR Extraction**: Ensure extracted data is accurate and complete
5. **Analyze Scores**: Review biometric scores and comparison results
6. **Verificar antecedentes**: revise os resultados da verificação de antecedentes
7. **Make Decision**: Based on all information, make an informed decision
8. **Document Actions**: Add notes explaining any manual decisions

### Red Flags to Watch For

- **Document Issues**:
  - Documentos vencidos
  - Baixa qualidade de imagem
  - Signs of tampering
  - Mismatched information

- **Problemas biométricos**:
  - Pontuações baixas de prova de vida
  - Correspondência facial insuficiente
  - Várias tentativas malsucedidas

- **Inconsistências de dados**:
  - Name mismatches
  - Date discrepancies
  - Inconsistências de endereço

- **Alertas da verificação de antecedentes**:
  - Registros criminais
  - Sanctions list matches
  - Correspondências em listas de bloqueio

### Considerações de conformidade

- **Data Privacy**: Ensure all data handling complies with privacy regulations
- **Audit Trails**: Maintain complete records of all decisions
- **Consistência**: aplique as políticas de forma uniforme em todas as revisões
- **Documentation**: Document all manual overrides and exceptions

---

## Search and Filter Capabilities

### Opções de busca

- **By Name**: Search for users by first name, last name, or full name
- **By Email**: Find users by email address
- **By Document Number**: Search using document identification numbers
- **By Phone**: Find users by phone number

### Opções de filtro

- **Status Filter**: Filter by verification status (Pending, Approved, Rejected, etc.)
- **Date Range**: Filter by registration date or verification date
- **Score Range**: Filter users by biometric scores
- **Document Type**: Filter by type of document submitted
- **Country**: Filter by user's country
- **Project**: Filter by specific SmartEnroll project

### Recursos de exportação

- **CSV Export**: Export user lists with selected data fields
- **PDF Reports**: Generate detailed reports for specific users
- **Bulk Actions**: Perform actions on multiple users at once

---

## Security and Access Control

### Acesso baseado em função

- **Admin**: Full access to all review features and manual overrides
- **Reviewer**: Can review and make recommendations but may have limited override capabilities
- **Viewer**: Read-only access to review information

### Registro de auditoria

All actions are logged:

- **User Access**: Who accessed which user's information
- **Decision Changes**: All status changes and who made them
- **Data Exports**: When and by whom data was exported
- **Link Resends**: When enrollment links were resent

### Proteção de dados

- **Encryption**: All data is encrypted in transit and at rest
- **Access Controls**: Role-based access ensures only authorized personnel can view sensitive information
- **Retention Policies**: Data retention follows configured policies and regulatory requirements

---

## Support and Troubleshooting

### Problemas comuns

**Issue**: Cannot see user in the list
- **Solução**: verifique os filtros, confirme se o usuário concluiu o registro e verifique a atribuição ao projeto

**Issue**: Documents not displaying
- **Solução**: verifique o formato da imagem, se o envio foi bem-sucedido e a compatibilidade do navegador

**Issue**: Scores not updating
- **Solution**: Wait for processing to complete, refresh the page, check system status

### Como obter ajuda

- **Documentation**: Refer to this guide and other SmartEnroll documentation
- **Support Team**: Contact Verifik support for technical assistance
- **Training**: Request admin training sessions for your team

---

## Perguntas frequentes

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

:::tip Dica
Set up regular review schedules to ensure timely processing of pending verifications. This improves user experience and maintains compliance.
:::

:::warning Importante
Always review all available information before making manual decisions. Incomplete reviews can lead to compliance issues or security risks.
:::
