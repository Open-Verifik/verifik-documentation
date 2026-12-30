---
id: smartenroll-kyc-flow
title: "SmartEnroll KYC 플로우 - 최종 사용자 가이드"
sidebar_label: "SmartEnroll KYC 플로우 - 최종 사용자 가이드"
description: "Complete step-by-step guide to the SmartEnroll KYC verification process from the end-user perspective"
slug: /smartenroll/smartenroll-kyc-flow
---

import { User, Mail, Phone, FileText, ScanFace, CheckCircle, AlertCircle } from 'lucide-react';

# SmartEnroll KYC 플로우 - 최종 사용자 가이드

The **SmartEnroll KYC Flow** is a comprehensive identity verification process that guides end-users through a secure onboarding experience. This flow combines multiple verification methods including email validation, phone verification, document scanning, and biometric authentication to ensure the highest level of security and compliance.

:::tip Projects with the Pass design
The screens look different there. See [SmartEnroll's new look](/verifik-ko/smartenroll/new-screens), with pictures of every step.
:::

## 개요

The SmartEnroll KYC Flow is designed to be intuitive and user-friendly while maintaining strict security standards. The process typically takes a few minutes to complete and guides users through each verification step with clear instructions and visual feedback.

## 플로우 개요

The complete KYC verification process consists of the following steps:

1. **Account Registration** - Create an account with personal information
2. **Email Verification** - Verify email address with OTP code
3. **Phone Verification** - Verify phone number via SMS or WhatsApp
4. **KYC Instructions** - Review instructions for document and biometric verification
5. **Document Selection** - Choose the type of identity document to verify
6. **Document Upload** - Capture and upload front and back of identity document
7. **Document Processing** - OCR extraction and validation of document data
8. **Biometric Verification** - Complete liveness detection and facial recognition
9. **Completion** - Successful KYC verification confirmation

---

## Step-by-Step Guide

### 1단계: 계정 등록

<img src="/img/smartEnroll-end-user/1-sign-up-form.png" alt="가입 양식" />

The onboarding process begins with creating an account. Users are required to provide essential information:

#### Required Information

- **Name Fields**:
  - **First Name**: User's first name (e.g., "Sofia")
  - **Last Name**: User's last name (e.g., "Davis")
  - :::important Important
    Users must enter their name exactly as it appears on their ID card to ensure successful verification.
    :::

- **Contact Information**:
  - **Email Address**: A valid email address that will be used for verification (e.g., "sofia_554@verifik.co")
  - **Phone Number**: Phone number with country code selection (e.g., +1 for United States)
  - The phone number will be verified in a subsequent step

- **Optional Fields** (if enabled by the organization):
  - **Company**: User's company name
  - **Role**: User's job role or position (selected from dropdown)

#### 법적 동의

Before proceeding, users must:

- **Accept Terms and Conditions**: Checkbox to accept the Terms and Conditions
- **Accept Privacy Policy**: Checkbox to accept the Privacy Policy

Both agreements are accessible via clickable links, allowing users to review the full legal documents before accepting.

:::tip 사용자 팁
Make sure all information is accurate and matches your official documents. Any discrepancies may cause delays in the verification process.
:::

Once all required fields are completed and agreements are accepted, users can click the **Continue** button to proceed to email verification.

---

### Step 2: Email Verification

<img src="/img/smartEnroll-end-user/2-verify-email.png" alt="Email Verification" />

After account registration, users must verify their email address to ensure it's valid and accessible.

#### Email Verification Process

1. **Verification Code Sent**: A one-time password (OTP) code is automatically sent to the email address provided during registration.

2. **Enter Verification Code**: Users are prompted to enter the 6-digit verification code received in their email inbox.

3. **코드 검증**: 
   - The code is typically valid for a limited time (usually 5-10 minutes)
   - Users can request a new code if the current one expires
   - Multiple attempts may be allowed, but excessive failed attempts may temporarily lock the account

4. **Resend Code**: If the code hasn't arrived or has expired, users can click "Resend Code" to receive a new verification code.

:::warning 중요
Check your spam or junk folder if you don't receive the verification email within a few minutes.
:::

Once the email is verified, users proceed to phone verification.

---

### Step 3: Phone Verification

<img src="/img/smartEnroll-end-user/3-verify-phone.png" alt="Phone Verification" />

Phone verification ensures that the user has access to the phone number they provided and adds an additional layer of security.

#### Phone Verification Methods

The verification method depends on the organization's configuration:

- **SMS Verification**: A verification code is sent via SMS to the provided phone number
- **WhatsApp Verification**: A verification code is sent via WhatsApp (if enabled)
- **Both Methods**: Users may have the option to choose between SMS or WhatsApp

#### Phone Verification Process

1. **Select Verification Method**: If multiple methods are available, users select their preferred option (SMS or WhatsApp).

2. **Code Sent**: A verification code is sent to the selected phone number.

3. **Enter Verification Code**: Users enter the code received on their phone.

4. **Resend Code**: Similar to email verification, users can request a new code if needed.

:::tip 사용자 팁
Ensure your phone has good network connectivity and can receive SMS or WhatsApp messages before starting this step.
:::

After successful phone verification, users proceed to the KYC instructions screen.

---

### 4단계: KYC 안내

<img src="/img/smartEnroll-end-user/4-instructions-kyc.png" alt="KYC 안내" />

Before beginning the document and biometric verification process, users are presented with clear instructions on what to expect and how to prepare.

#### What Users Need to Know

The instructions screen typically includes:

- **Required Documents**: Information about which identity documents are acceptable (e.g., Government ID, Passport, Driving License)
- **Document Requirements**: 
  - Documents must be valid and not expired
  - Documents must be clear and legible
  - Both front and back sides may be required
- **생체 인증 요구 사항**:
  - Users will need to take a selfie for facial recognition
  - Good lighting is recommended
  - Face must be clearly visible
- **Process Duration**: Estimated time to complete the verification
- **Privacy Assurance**: Information about how their data is protected

#### Optional: Skip Instructions

<img src="/img/smartEnroll-end-user/4.2-skip-kyc-instructions.png" alt="KYC 안내 건너뛰기" />

Some implementations may allow users to skip the instructions if they're already familiar with the process. However, it's recommended to review the instructions for first-time users.

:::tip 사용자 팁
Take a moment to read the instructions carefully. Being prepared will help you complete the verification faster and avoid common mistakes.
:::

Once users are ready, they proceed to document selection.

---

### Step 5: Document Selection

<img src="/img/smartEnroll-end-user/5-documents-initial-selection.png" alt="Document Selection" />

Users must select the type of identity document they will use for verification. The available options depend on the organization's configuration and the user's country.

#### Available Document Types

Common document types include:

- **Government Identity Document**: National ID card, citizenship card, or similar government-issued identification
- **Passport**: Valid passport from the user's country
- **운전면허증**: 유효한 운전면허증

#### Document Selection Process

1. **View Options**: Users see a list or grid of available document types with icons or images representing each option.

2. **Select Document Type**: Users tap or click on their preferred document type.

3. **Confirmation**: After selection, the system confirms the chosen document type and provides specific instructions for that document.

<img src="/img/smartEnroll-end-user/6-document-type-option-selected.png" alt="Document Type Selected" />

:::important 중요
Only select a document type that you have available and that matches the documents accepted by the organization. Using an unsupported document type will result in verification failure.
:::

After selecting the document type, users proceed to document capture.

---

### Step 6: Document Upload - Front Side

<img src="/img/smartEnroll-end-user/7-upload-scanned-document-photo.png" alt="Document Upload Options" />

Users have two options for capturing their identity document:

#### 업로드 방법

1. **Camera Capture**: Use the device's camera to take a photo of the physical document in real-time
   - Provides better quality and real-time validation
   - Recommended for most users
   - May include guidance overlays to help position the document correctly

2. **File Upload**: Upload a digital copy of the document from the device's storage
   - Useful if the document is already digitized
   - Must meet quality requirements (clear, readable, not edited)

#### Document Capture Guidelines

When using the camera:

- **Lighting**: Ensure good lighting without glare or shadows
- **Position**: Place the document on a flat, contrasting surface
- **Focus**: Make sure the document is in focus and all text is readable
- **Edges**: Capture the entire document within the frame
- **No Obstructions**: Ensure nothing is covering any part of the document

<img src="/img/smartEnroll-end-user/8-uploading-frontside-document.png" alt="앞면 업로드" />

The system provides real-time feedback during capture:

- **Positioning Guides**: Visual guides help users align the document correctly
- **Quality Check**: Automatic quality validation ensures the image meets requirements
- **Retry Option**: Users can retake the photo if quality is insufficient

<img src="/img/smartEnroll-end-user/9-document-front-uploaded-preview.png" alt="Document Front Preview" />

After capturing the front side, users see a preview and can:
- **Confirm**: Proceed if the image is clear and correct
- **Retake**: Capture a new image if the current one is unsatisfactory

---

### Step 7: Document Upload - Back Side

<img src="/img/smartEnroll-end-user/10-document-back-added-preview.png" alt="Document Back Preview" />

Many identity documents require both front and back sides to be verified. After successfully capturing the front side, users proceed to capture the back side.

#### 뒷면 촬영 절차

The process is similar to front side capture:

1. **Follow Same Guidelines**: Use the same lighting, positioning, and quality requirements
2. **Capture Back Side**: Take a photo or upload the back side of the document
3. **Preview**: Review the captured image
4. **Confirm or Retake**: Proceed if satisfied, or retake if needed

:::important 중요
Some documents may have important information on the back side (such as additional security features or expiration dates). Make sure both sides are clearly visible and readable.
:::

After both sides are captured, the system processes the documents.

---

### Step 8: Document Processing - OCR Extraction

<img src="/img/smartEnroll-end-user/11-ocr-extraction-for-document.png" alt="OCR 추출" />

Once both sides of the document are uploaded, the system automatically processes the images using Optical Character Recognition (OCR) technology.

#### OCR 처리

The system extracts key information from the document:

- **Personal Information**:
  - 전체 이름
  - Date of birth
  - 문서 번호
  - 국적
- **Document Details**:
  - Document type
  - Issue date
  - Expiration date
  - 발급 기관
- **보안 요소**:
  - Verification of security elements
  - 변조 탐지
  - 진위 확인

#### 처리 상태 표시

처리 중에 사용자에게는 일반적으로 다음이 표시됩니다:

- **Loading Indicator**: Progress animation showing the system is working
- **Status Messages**: Updates on what the system is checking
- **예상 시간**: 처리에 걸릴 수 있는 시간

:::tip 사용자 팁
Processing usually takes 10-30 seconds. Please be patient and don't close the browser or app during this time.
:::

After OCR extraction, the system validates the extracted data.

---

### Step 9: Document Validation

<img src="/img/smartEnroll-end-user/12-validations-for-document.png" alt="Document Validation" />

The system performs comprehensive validation checks on the document and extracted data.

#### 검증 확인

The system verifies:

1. **Document Authenticity**:
   - Security features verification
   - 변조 탐지
   - 형식 검증
   - Expiration status

2. **데이터 일관성**:
   - Comparison with registration information (name matching)
   - 필드 간 교차 검증
   - 형식 검증(날짜, 숫자 등)

3. **Database Screening** (if enabled):
   - Government database verification
   - 블랙리스트 확인
   - Criminal record checks (if configured)

4. **품질 확인**:
   - 이미지 선명도
   - Readability of extracted text
   - Completeness of information

#### 검증 결과

- **Success**: If all validations pass, users proceed to biometric verification
- **Issues Found**: If problems are detected, users may see:
  - Specific error messages
  - Guidance on how to fix issues
  - Option to retry document capture

:::warning 중요
If validation fails, carefully review the error message. Common issues include:
- Document expired or not yet valid
- Name mismatch with registration information
- 낮은 이미지 품질
- Document not fully visible in the photo
:::

After successful document validation, users proceed to biometric verification.

---

### 10단계: 생체 인증 안내

<img src="/img/smartEnroll-end-user/13-biometric-instructions-for-liveness-biometric-validation.png" alt="생체 인증 안내" />

Before beginning biometric verification, users receive instructions on how to complete the facial recognition process successfully.

#### 준비 가이드라인

The instructions typically include:

- **환경 요구 사항**:
  - 충분한 조명(자연광 권장)
  - 단색 배경
  - No face coverings (unless required for medical/religious reasons)
  - Remove glasses if possible (or ensure no glare)

- **위치**:
  - Face the camera directly
  - Keep face centered in the frame
  - Maintain appropriate distance (not too close or far)
  - Keep head straight, not tilted

- **라이브니스 감지**:
  - Users may need to perform specific actions:
    - 눈 깜빡이기
    - 고개를 좌우로 돌리기
    - 미소 짓기
    - Follow on-screen prompts
  - These actions prove the user is a live person, not a photo or video

- **What to Expect**:
  - Duration of the process
  - Number of attempts allowed
  - What happens if verification fails

:::tip 사용자 팁
Find a quiet, well-lit space before starting biometric verification. Follow the on-screen instructions carefully for the best results.
:::

After reviewing the instructions, users proceed to the actual biometric capture.

---

### Step 11: Biometric Verification

<img src="/img/smartEnroll-end-user/14-biometric-validation-selfie-registration.png" alt="생체 인증" />

This is the final verification step where users complete facial recognition and liveness detection.

#### Biometric Verification Process

1. **Camera Access**: The system requests permission to access the device's camera (if not already granted).

2. **얼굴 감지**: 
   - The system detects the user's face in real-time
   - Visual guides help position the face correctly
   - Users see feedback on positioning and lighting

3. **라이브니스 감지**:
   - 사용자는 안내에 따라 특정 동작을 수행합니다:
     - Blink eyes when instructed
     - Turn head in specified directions
     - Smile or make facial expressions
   - These actions prove the user is physically present

4. **얼굴 매칭**:
   - The system compares the captured selfie with:
     - The photo from the identity document
     - The registration information
   - A similarity score is calculated (must meet the configured threshold)

5. **실시간 피드백**:
   - Users see immediate feedback on:
     - 얼굴 위치
     - 조명 품질
     - 동작 완료 여부
     - 전체 진행률

#### 시도 횟수 제한

Users typically have 3-10 attempts (depending on configuration) to complete biometric verification successfully. If all attempts fail, users may need to:
- 지원팀에 문의
- Retry the entire process
- Use alternative verification methods (if available)

:::warning 중요
- Ensure good lighting and a clear view of your face
- Follow all on-screen instructions carefully
- Don't use photos, videos, or masks
- Keep your face still during capture unless instructed to move
:::

After successful biometric verification, users see the completion screen.

---

### 12단계: KYC 성공적으로 완료

<img src="/img/smartEnroll-end-user/15-successful-kyc-completion.png" alt="KYC 완료" />

Congratulations! Upon successful completion of all verification steps, users see a confirmation screen.

#### Completion Screen Information

The completion screen typically displays:

- **Success Message**: Confirmation that KYC verification is complete
- **Verification Status**: Summary of completed steps:
  - ✓ 이메일 확인됨
  - ✓ 전화번호 확인됨
  - ✓ Document verified
  - ✓ 생체 인증 확인됨
- **Next Steps**: Information about what happens next:
  - 계정 활성화
  - Access to services
  - Redirection to dashboard or application
- **Reference Number**: A unique verification reference (if provided)
- **Support Information**: Contact details for support if needed

#### 다음 진행 사항

완료 후:

1. **Account Activation**: The user's account is typically activated immediately or within a short processing time
2. **Redirection**: Users are automatically redirected to:
   - The organization's application
   - A welcome dashboard
   - A custom URL configured by the organization
3. **Notification**: Users may receive confirmation via email or SMS
4. **Access**: Users can now access the services they signed up for

:::tip 성공
You've successfully completed the KYC verification process! Your account should now be fully activated and ready to use.
:::

---

## Common Issues and Solutions

### Email Verification Issues

**Problem**: Not receiving verification code
- **Solution**: Check spam/junk folder, wait a few minutes, or request a new code

**문제**: 코드 만료
- **Solution**: Click "Resend Code" to receive a new verification code

### Phone Verification Issues

**Problem**: Not receiving SMS code
- **Solution**: Check network connectivity, ensure correct phone number, try WhatsApp option if available

**Problem**: Code not working
- **Solution**: Ensure you're entering the code correctly, request a new code if needed

### Document Upload Issues

**Problem**: Document not recognized
- **Solution**: Ensure document is valid, not expired, and clearly visible in the photo

**문제**: 낮은 이미지 품질
- **Solution**: Improve lighting, ensure document is flat and in focus, retake the photo

**Problem**: Name mismatch
- **Solution**: Ensure the name on the document exactly matches the name entered during registration

### Biometric Verification Issues

**Problem**: Face not detected
- **Solution**: Improve lighting, remove obstructions, ensure face is centered and clearly visible

**문제**: 라이브니스 감지 실패
- **해결 방법**: 안내를 주의 깊게 따르고, 요청된 동작을 수행하며, 충분한 조명을 확보하세요

**문제**: 얼굴 매칭 실패
- **Solution**: Ensure you're using the same person's document and selfie, check lighting and positioning

---

## Best Practices for Users

### 시작하기 전에

1. **Prepare Documents**: Have your valid identity document ready
2. **Check Environment**: Ensure good lighting and a quiet space
3. **Stable Connection**: Use a stable internet connection
4. **Time**: Set aside 10-15 minutes to complete the process

### During Verification

1. **Follow Instructions**: Read and follow all on-screen instructions carefully
2. **Take Your Time**: Don't rush through steps
3. **Quality Matters**: Ensure photos are clear and documents are fully visible
4. **Be Patient**: Processing may take a few moments

### If You Encounter Issues

1. **Read Error Messages**: Error messages provide specific guidance
2. **Retry**: Many issues can be resolved by retrying the step
3. **Contact Support**: If problems persist, contact the organization's support team
4. **Check Requirements**: Ensure you meet all requirements (valid documents, correct information)

---

## Privacy and Security

### 데이터 보호

- All personal information is encrypted and securely stored
- Documents are processed securely and not shared with unauthorized parties
- Biometric data is processed according to strict security standards
- Your data is protected in compliance with privacy regulations

### What Information is Collected

- Registration information (name, email, phone)
- Identity document images and extracted data
- 생체 데이터(얼굴 인식)
- Verification status and results

### How Information is Used

- Identity verification and KYC compliance
- Account security and fraud prevention
- Service access and account management
- Compliance with legal and regulatory requirements

---

## 지원

If you need assistance during the KYC verification process:

1. **Check This Guide**: Review the relevant section for your issue
2. **Contact Support**: Reach out to the organization's support team
3. **기술 문제**: 기술 문제는 즉시 신고하세요

:::tip 도움이 필요하신가요?
Don't hesitate to contact support if you encounter any issues. The support team is there to help you complete the verification process successfully.
:::

---

## 자주 묻는 질문

### How long does the KYC process take?

The complete process typically takes 10-15 minutes, depending on how quickly you can complete each step and the processing time for document and biometric verification.

### What if my document is expired?

Expired documents are generally not accepted. You'll need to use a valid, non-expired identity document.

### Can I use a passport instead of a national ID?

Yes, if passports are enabled as an acceptable document type by the organization. Check the document selection screen for available options.

### What happens if I fail biometric verification?

You typically have multiple attempts (3-10 depending on configuration). If all attempts fail, contact support for assistance.

### Is my data secure?

Yes, all data is encrypted and processed according to strict security and privacy standards. Your information is protected and only used for verification purposes.

### Can I complete the process on mobile?

Yes, the SmartEnroll KYC Flow is designed to work on both desktop and mobile devices. Mobile devices with good cameras are actually preferred for document and biometric capture.

---

:::tip 진행 중에 나가셨나요?
Partners should not send the user back through the sign-up form. Store the App Registration id and mint a continuation URL with [Resend an App Registration Link](/verifik-ko/resources/app-registrations/resend-an-app-registration-link). See [Resume an Incomplete Enrollment](/verifik-ko/smartenroll/resume).
:::

:::tip 유용한 팁
Complete the process in one session to avoid having to restart. Make sure you have all required documents and a good internet connection before beginning.
:::

:::warning 중요
Never share your verification codes or allow others to complete the verification process on your behalf. This is a security risk and may result in account suspension.
:::
