---
id: smart-scan
title: "Smart Scan"
description: "Scan Agent(POST /v2/ocr/scan-agent), Scan Prompt, 문서 라이브니스 연동, SmartScan 검증 기록(/v2/document-validations)을 갖춘 AI 문서 추출."
slug: /smart-scan
---

# Smart Scan

**Smart Scan**은 Verifik의 문서 추출, 진위 확인, 감사 제품군입니다. 전 세계 신분증과 비즈니스 문서를 위한 지능형 OCR **Scan Agent**(`POST /v2/ocr/scan-agent`), 사용자 지정 템플릿 기반 추출 **Scan Prompt**(`POST /v2/ocr/scan-prompt`), 위조 방지용 **문서 라이브니스**(`POST /v2/document-liveness`), 추출 기록을 검색·감사·수동 검토하는 **SmartScan 문서 검증 기록 API**(`/v2/document-validations`)를 결합합니다.

:::tip OCR과 문서 라이브니스 함께 사용
필드를 추출하거나 공식 등록 기관을 조회하기 전에 [문서 라이브니스](/verifik-ko/resources/document-liveness)로 제출된 신분증 사진이 화면 재촬영, 복사본, 사진 교체본, 디지털 편집 이미지가 아닌 실제 실물 문서인지 확인하세요. `documentValidationId`를 전달하면 저장된 SmartScan 기록에도 문서 라이브니스를 다시 실행할 수 있습니다.
:::

---

## OCR 엔진

| 엔진 | 엔드포인트 | 추천 대상 | 상태 |
| --- | --- | --- | --- |
| **[Scan Agent](/verifik-ko/ocr-engines/scan-agent)** *(권장)* | `POST /v2/ocr/scan-agent` | 전 세계 신분증, 여권, 운전면허증, MRZ, 콜롬비아 PDF417 바코드(`colombianBarcodeValidation`), 구조화된 JSON 추출을 위한 기본 엔진 | **기본(권장)** |
| **[Scan Prompt](/verifik-ko/ocr-engines/scan-prompt)** | `POST /v2/ocr/scan-prompt` | 송장, 증명서, 계약서 등 임의 문서를 위한 사용자 지정 프롬프트/템플릿 기반 추출 | **활성** |
| **[Scan Studio](/verifik-ko/ocr-engines/scan-studio)** | `POST /v3/ocr/scan-studio` | 레거시 OCR 엔드포인트 | **지원 중단 예정: Scan Agent로 이전하세요** |

### 빠른 시작: Scan Agent(`POST /v2/ocr/scan-agent`)

```bash
curl -X POST https://api.verifik.co/v2/ocr/scan-agent \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<base64_front_image>",
    "backImage": "<base64_back_image>",
    "documentType": "CC",
    "country": "CO"
  }'
```

지원 문서 유형, 응답 스키마, 콜롬비아 PDF417 바코드 교차 확인은 전체 [Scan Agent API 레퍼런스](/verifik-ko/ocr-engines/scan-agent)를 참조하세요.

---

## SmartScan 문서 검증 기록 (`/v2/document-validations`)

SmartScan 또는 SmartEnroll로 처리된 모든 문서는 추출된 OCR 필드, 사전 서명된 이미지 URL, 공식 출처 검증 결과, 연결된 `documentLiveness` 분석을 담은 영구 `DocumentValidation` 기록을 생성합니다.

### 주요 엔드포인트

| 메서드 | 엔드포인트 | 용도 |
| --- | --- | --- |
| `GET` | `/v2/document-validations` | 페이지 나누기와 라이브니스 필터로 문서 스캔을 나열하고 검색 |
| `GET` | `/v2/document-validations/summary` | KPI 요약 수치와 문서 라이브니스 통과/위조 내역 조회 |
| `GET` | `/v2/document-validations/:id` | OCR 필드, 사전 서명된 이미지 URL, 등록 정보 일치 여부, `documentLiveness`가 채워진 단일 스캔 조회 |
| `PUT` | `/v2/document-validations/:id/manual-verification` | 문서 검증을 수동으로 승인 또는 거부 |
| `PUT` | `/v2/document-validations/:id/manual-name-review` | 이름 일치에 대한 수동 결정(`namesMatch`, `note`)을 기록하고 `document_validation_manual_name_reviewed` 웹훅을 전송 |

### `GET /v2/document-validations`의 쿼리 필터

| 쿼리 매개변수 | 유형 | 설명 |
| --- | --- | --- |
| `search` | `string` | 추출된 전체 이름, 문서 번호 또는 기록 ID로 검색 |
| `status` | `string` | 검증 상태로 필터링 (예: `VALIDATED`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, `ASSESSING`) |
| `documentType` | `string` | 문서 유형으로 필터링 (`CC`, `CE`, `PA`, `DNI`, `INE`, `RG` 등) |
| `hasDocumentLiveness` | `boolean` | 연결된 `DocumentLiveness` 확인이 있는(`true`) 또는 없는(`false`) 기록으로 필터링 |
| `livenessStatus` | `string` | 문서 라이브니스 판정으로 필터링: `live`, `spoof` 또는 `none` |
| `page` / `perPage` | `number` | 페이지 매김 제어 |

```bash
# List SmartScan records where Document Liveness flagged a spoof
curl -X GET "https://api.verifik.co/v2/document-validations?hasDocumentLiveness=true&livenessStatus=spoof&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"

# Fetch KPI summary counts across your workspace
curl -X GET "https://api.verifik.co/v2/document-validations/summary" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 기존 스캔에 문서 라이브니스 다시 실행

이전에 캡처된 SmartScan 기록에 문서 라이브니스를 실행하거나 다시 실행하려면 `documentValidationId`와 함께 `POST /v2/document-liveness`를 호출하세요:

```bash
curl -X POST https://api.verifik.co/v2/document-liveness \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "image": "<presigned_verifik_url_or_base64>",
    "documentValidationId": "674f9e2b1d8c3a001f4b9012",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "includeForensicReport": true
  }'
```

새 `DocumentLiveness` 기록은 `DocumentValidation.documentLiveness`에 자동으로 연결되고, SmartScan 필터(`hasDocumentLiveness`, `livenessStatus`)를 업데이트하며, 구독된 웹훅에 `document_liveness_completed` 또는 `document_liveness_failed`를 전송합니다.

---

## Verifik MCP를 통한 SmartScan

`https://mcp.verifik.co/mcp`에 연결된 AI 에이전트는 전용 도구로 SmartScan 기록을 직접 관리할 수 있습니다:
- `verifik_list_document_scans` · `verifik_document_scans_summary` · `verifik_get_document_scan`
- `verifik_manual_verify_scan` · `verifik_manual_name_review`
- `verifik_document_liveness` (`documentValidationId`로 재실행 지원)

설정 방법은 [AI 및 MCP 가이드](/verifik-ko/ai/mcp)를 참조하세요.

---

## 관련 문서

- [Scan Agent API 참조](/verifik-ko/ocr-engines/scan-agent) — 기본 OCR 엔진(`POST /v2/ocr/scan-agent`)
- [Scan Prompt API 참조](/verifik-ko/ocr-engines/scan-prompt) — 사용자 지정 프롬프트 기반 추출(`POST /v2/ocr/scan-prompt`)
- [문서 라이브니스 개요](/verifik-ko/resources/document-liveness): 4개 파이프라인의 문서 위조 방지
- [문서 검증 객체](/verifik-ko/resources/the-document-validation-object): `documentLiveness`와 `manualReviewLog`를 포함한 전체 스키마
- [요금제 및 가격](/verifik-ko/plans-and-pricing): SmartScan과 문서 라이브니스 전반의 통합 글로벌 구독 할인
