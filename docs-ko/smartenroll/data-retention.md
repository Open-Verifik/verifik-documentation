---
id: data-retention
title: "데이터 보관 및 개인정보 보호"
sidebar_label: "데이터 보존 및 개인정보 보호"
description: "Verifik에서 자동 저장 수명 주기, PII 가림, 암호화, GDPR/Habeas Data 준수를 설정하세요."
slug: /smartenroll/data-retention
---

import { Shield, Clock, Lock, Trash2, Key, Database, RefreshCw, AlertTriangle } from 'lucide-react';

# 데이터 보관 및 개인정보 보호

Verifik은 **GDPR(일반 개인정보 보호법)**, **콜롬비아 Ley 1581(Habeas Data)**, **ISO 27001** 데이터 최소화 표준 등 전 세계 개인정보 보호 규정을 준수하도록 설정 가능한 데이터 보존 정책과 자동 삭제 기능을 제공합니다.

미디어별 세밀한 보존 제어로 조직은 이미지를 필요한 최소 기간만 저장하고, 개인 식별 정보(PII)를 가리고, 추출된 민감 데이터를 암호화하고, API나 자동 백그라운드 작업으로 영구 삭제할 수 있습니다.

---

## 주요 기능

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

## 보관 모드

Verifik은 계정, 프로젝트 또는 프로젝트 플로우 수준에서 설정하는 세 가지 저장 모드를 지원합니다:

| 모드 | 동작 | 권장 용도 |
| :--- | :--- | :--- |
| **`store`** | 지정된 기간(`retentionHours`) 동안 DigitalOcean Spaces에 파일을 보관합니다. `retentionHours`를 설정하지 않으면 정책 변경이나 수동 삭제 전까지 무기한 보관됩니다. | 장기 감사, KYC 재검증, 규제 대상 은행 컴플라이언스. |
| **`ephemeral`** | 활성 세션 동안 이미지를 임시 보관합니다. 웹훅이 전달되거나 세션이 종료 상태(웹훅 보류 기간 포함)에 도달하면 객체가 삭제됩니다. | 다운스트림 시스템이 자료를 보관하는 단기 검증. |
| **`none`** | **무저장 모드**. 문서 스캔은 메모리에서 처리됩니다. 이미지 파일은 DigitalOcean Spaces에 영구 저장되지 않으며 결과는 호출자에게 동기식으로 반환됩니다. | 높은 보안, 엄격한 GDPR 준수, 데이터 비저장 요구 사항. |

---

## 세분화된 미디어 유형

보존 설정은 미디어 유형별로 사용자 지정할 수 있습니다:

1. **`documentImages`**: 스캔 중 촬영한 문서 앞면과 뒷면 사진.
2. **`faceImages`**: 생체 등록과 라이브니스 확인 중 촬영한 얼굴 사진과 셀피. (참고: 진행 중인 등록 세션에서는 비교가 끝날 때까지 임시 얼굴 이미지가 보관됩니다.)
3. **`ocrExtraction`**: 문서에서 추출한 텍스트 데이터.
4. **`documentLiveness`**: 실물 문서 존재 확인 사진과 기울기 분석 프레임.

---

## OCR 마스킹 및 AES-256-GCM 암호화

컴플라이언스와 운영 검토의 균형을 위해 Verifik은 2단계 OCR 보안 모델을 사용합니다:

1. **마스킹되지 않은 루트 `documentNumber`**: 최상위 문서 번호는 데이터베이스 인덱싱, 정확한 사용자 조회, 감사 대조를 위해 평문으로 저장됩니다.
2. **마스킹된 표시(`OCRExtraction`)**: 추출 결과의 PII 필드(문서 번호, 이름, 주소 등)는 신용카드 방식으로 마스킹됩니다(예: `10****2104|RS**DLXD` 또는 `JU*N MI***L`). Smart-Agent의 검토자는 전체 개인정보를 보지 않고 문서를 식별할 수 있습니다.
3. **AES-256-GCM 암호화(`encryptedOcr`)**: 전체 원시 OCR 페이로드는 클라이언트/시스템 `RETENTION_PRIVATE_KEY`와 무작위 12바이트 초기화 벡터(IV), 인증 태그로 암호화됩니다.
4. **온디맨드 복호화**: `nameValidation` 같은 검증 단계와 정부 조회(`colombia_api_identity_lookup`, `getCitizenByCountry`)는 이름 일치 확인을 위해 필요할 때 메모리에서 페이로드를 복호화합니다.
5. **30일 삭제**: 암호화된 원시 OCR은 30일 후 자동 삭제되어(`retention.encryptedOcrPurgeAfter`) 원시 PII는 영구 파기되고 마스킹된 기록은 감사 이력으로 보존됩니다.

---

## 웹훅 보류 최소 안전 시간

기록이 `ephemeral` 또는 `none` 모드로 설정된 경우 Verifik은 최소 **24시간의 웹훅 보류 기간**을 적용합니다(최대 72시간까지 설정 가능). 

이를 통해 다음이 보장됩니다:
- 클라이언트의 웹훅 엔드포인트에 일시적으로 연결할 수 없어도 재시도(최대 약 23시간)가 전달에 성공할 때까지 데이터에 접근할 수 있습니다.
- 최종 웹훅이 확인되면 삭제 카운트다운이 시작됩니다.

---

## 정책 상속 계층

정책은 엄격한 안전 제한과 함께 계층적으로 적용됩니다:

```
System Defaults ➔ Client Account ➔ Project Override ➔ Project Flow Override
```

> [!IMPORTANT]
> > **컴플라이언스 하한:** 덜 엄격한 정책은 더 엄격한 상위 정책을 재정의할 수 없습니다. 예를 들어 계정이 `none` 모드를 적용하면 하위 프로젝트 플로우는 모드를 `store`로 완화할 수 없습니다.

---

## 삭제권 및 수동 삭제

조직은 API로 즉시 삭제를 실행할 수 있습니다:

- **이미지만 삭제**: `DELETE /v2/document-validations/:id/files`는 청구를 위해 검증 점수와 상태는 유지하면서 Spaces 객체를 제거합니다.
- **등록자 데이터 삭제(GDPR)**: `DELETE /v2/app-registrations/:id/data`는 등록자의 모든 이미지, 셀피, PII 필드를 영구 삭제합니다.
- **일괄 삭제**: `POST /v2/data-retention/erase`는 지정한 날짜 이전의 데이터를 프로젝트 전체에서 비동기로 삭제합니다.
