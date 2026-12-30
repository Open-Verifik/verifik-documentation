# HumanAuthn 개요

> HumanAuthn 소개 - 생체 인식 + 암호 기술 + 무작위성을 결합한 혁신적인 인증 프리미티브
> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/humanauthn/

HumanAuthn은 FIDO Alliance가 만든 WebAuthn 같은 인증 표준에서 한 걸음 더 나아간 기술입니다.

이름에서 알 수 있듯이 HumanAuthn은 사람의 실제 존재에 기반합니다. 이는 사용자가 이전에 등록한 기기를 확인하여 인증하는 기존의 하드웨어 신뢰 루트 방식에 대한 혁신적인 접근입니다.

HumanAuthn은 생체 인식 + 암호 기술 + 무작위성(저장된 엔트로피)을 결합한 인증 프리미티브이자 암호 프리미티브로, 검증 가능 자격증명으로 작동하는 ID와 개인정보 보호형 데이터 구조를 만들 수 있게 합니다. HumanAuthn은 생체 템플릿, 특징 벡터, 키를 저장하는 대신, 저장된 무작위 엔트로피와 얼굴 조건부 암호 연산으로 인증을 수행합니다.

HumanAuthn의 핵심 속성은 **시스템 수준의 영지식 공개**입니다. 시스템은 이분법적인 인증 결과 외에는 어떤 생체 정보도 드러내지 않습니다. 이는 시스템의 속성이며, 암호학적 영지식 증명 프리미티브는 아닙니다. 따라서 생체 데이터를 저장하거나 재구성하거나 검증자에게 노출하지 않고도 얼굴 인식으로 사용자를 인증할 수 있습니다.

---

| 계층 | FIDO Alliance | Verifik |
| --- | --- | --- |
| 프레임워크 | FIDO 프레임워크 | 독자 프레임워크 |
| 기본 요소 | WebAuthn | HumanAuthn |
| 프리미티브 유형 | 인증 | 인증 + 암호화 |
| 구현 | PassKeys | smartENROLL smartACCESS Access Control |
| 소비자 제품 | Passkeys 기반 제품(Apple, Google, Microsoft 연동) | Verifik 구현 기반 제품 |

---

## WebAuthn과 HumanAuthn의 차이점

### WebAuthn

-   사용자는 **개인 키가 보관된 기기**의 소유를 증명합니다
-   생체 인식 / PIN으로 기기 인증기 잠금 해제
-   서명으로 진위를 증명
-   기기 중심 신뢰 또는 하드웨어 신뢰 루트(RoT)

### HumanAuthn

-   사용자가 **실시간 생체 존재 = 키 재구성**을 증명
-   생체 정보 + 저장된 무작위 값으로 **임시 키**를 재구성
-   복호화 성공으로 진위를 증명
-   사람 중심 신뢰 또는 생체 신뢰 루트(RoT)

---

## 컨트랙트 아키텍처 비교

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

## 속성

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

정적 개인 키와 달리 HumanAuthn은 임시 키를 생성합니다

---

## 작동 방식

### 암호화 단계

등록 단계라고도 하는 암호화 과정에서 HumanAuthn은 사용자의 실시간 생체 샘플을 받고, 생체 특징, 키, 특징 벡터를 포함하지 않는 고엔트로피 무작위 자료를 독립적으로 생성합니다. 이 무작위 엔트로피는 저장됩니다. HumanAuthn은 생체 샘플과 저장된 엔트로피를 사용해 임시 암호 키 자료를 도출하여 신원 메타데이터를 암호화하고, HumanID라고 부르는 검증 가능 자격증명(VC)을 생성합니다. HumanID는 주로 QR 코드로 인코딩됩니다. 모든 임시 키는 HumanID 생성 직후 폐기됩니다.

**요약:**

-   생체 샘플(얼굴 이미지) 캡처, 선택적 라이브니스 감지 포함
-   임시 키 생성
-   HumanID(검증 가능 자격증명) 생성
-   클라우드/IPFS에 HumanID 저장
-   향후 확인을 위한 HumanID 토큰 반환

### 복호화

인증 단계라고도 하는 복호화 과정에서 HumanAuthn은 접근하려는 개인의 실시간 생체 샘플을 받습니다. 시스템은 생체 입력을 저장된 무작위 엔트로피와 결합하여 임시 암호 키 자료를 재구성합니다. 생체 샘플이 등록된 개인의 것과 일치하면 올바른 키가 재구성되어 HumanID가 복호화되고 승인된 메타데이터가 공개됩니다. 성공적인 복호화 자체가 곧 인증입니다. 생체 샘플이 일치하지 않으면 키 재구성에 실패하여 복호화할 수 없습니다.

**요약:**

-   생체 입력(얼굴 이미지)과 함께 HumanID 토큰 제시
-   HumanAuthn이 임시 키를 재구성
-   확인 결과와 선택적 메타데이터 반환

### 미리 보기

미리보기 단계에서는 사용자나 개발자를 포함한 누구나 HumanID(검증 가능 자격증명)의 공개 정보, 즉 개발자가 구성하여 대중에게 공개한 민감하지 않은 정보를 볼 수 있습니다.

**요약:**

-   전체 확인 없이 HumanID 내용 살펴보기
-   공개 데이터 및 구성 설정 보기
-   생체 확인 불필요

---

## HumanID

HumanAuthn의 기본 ID 기능.

이 섹션에서는 HumanID 생성/확인의 주요 구성 요소와 특징을 자세히 설명합니다:

-   **HumanAuthn** - 실시간 생체 존재를 사용하는 인증 및 암호화 프리미티브.
-   **HumanData** - HumanAuthn을 통해 생성되고 암호화된 원시 바이트로, 데이터베이스, NFC 카드 또는 HumanID-QR 코드에 저장할 수 있습니다. 복호화할 때 HumanID 소유자의 얼굴을 사용하여 HumanData에 담긴 비공개 메타데이터의 잠금을 해제합니다.
-   **HumanID-QR** - HumanData와 공개 및 비공개 메타데이터를 담은 QR 코드 형식으로 HumanID를 휴대할 수 있게 합니다.
-   **암호화 및 복호화**. HumanAuthn은 원시 바이트(비공개 메타데이터)를 HumanData로 암호화하고, HumanID 소유자의 실시간 생체 존재를 통해 이를 복호화하여 내용을 공개할 수 있는 유일한 소프트웨어입니다.

---

## 사용 사례

### **디지털 신원**

-   안전한 로그인 시스템
-   서비스 이용을 위한 신원 확인
-   KYC(Know Your Customer) 규정 준수

### **접근 제어**

-   물리적 및 디지털 접근 관리
-   행사 참석 확인
-   안전한 문서 접근

### **금융 서비스**

-   은행 인증
-   결제 확인
-   사기 방지

### **의료**

-   환자 신원 확인
-   의료 기록 접근
-   처방전 확인

---

## 시작하기

HumanAuthn 사용을 시작하려면:

1. **HumanID 생성**: `/encrypt` 엔드포인트를 사용하여 첫 HumanID를 생성하세요
2. **신원 확인**: `/decrypt` 엔드포인트를 사용하여 저장된 HumanID와 대조하세요
3. **내용 미리보기**: `/preview` 엔드포인트를 사용하여 HumanID 메타데이터를 살펴보세요
4. **QR 코드 연동**: `/encrypt-qr-code`를 사용하여 HumanID QR을 생성하세요

---

## 기술 요구 사항

-   **인증**: 유효한 API 토큰 필요
-   **이미지 형식**: Base64로 인코딩된 이미지
-   **지원 플랫폼**: 데스크톱, iOS, Android
-   **라이브니스 감지**: 선택 사항이지만 보안을 위해 권장
-   **비밀번호 보호**: 선택 가능한 추가 보안 계층

## 다음 단계

개별 엔드포인트를 살펴보고 애플리케이션에 HumanAuthn을 구현하는 방법을 알아보세요:

-   [HumanID 암호화](/verifik-ko/biometrics/humanID-encrypt)
-   [HumanID QR 코드 암호화](/verifik-ko/biometrics/humanID-encrypt-qr-code)
-   [HumanID 복호화](/verifik-ko/biometrics/humanID-decrypt)
-   [HumanID 미리 보기](/verifik-ko/biometrics/humanID-preview)
