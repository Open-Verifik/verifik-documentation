# 생체인식, HumanID, 문서 진위 검증 및 OCR

> 영지식 HumanID, iBeta Level 2 얼굴 생체인식, 문서 진위 검증(PAD), SmartScan OCR과 전체 CRUD API를 하나로 통합한 신원 위변조 방지 스택입니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/biometrics/
const palettes = {
    GET: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    POST: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    PUT: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    DELETE: { accent: "#ef4444", bg: "rgba(239, 68, 68, 0.14)", border: "rgba(239, 68, 68, 0.34)" },
    GUIDE: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.14)", border: "rgba(139, 92, 246, 0.34)" },
    OBJECT: { accent: "#64748b", bg: "rgba(100, 116, 139, 0.14)", border: "rgba(100, 116, 139, 0.32)" },
  };
  const pal = palettes[kind] || palettes.GET;
  return (

      {kind}

  );
};

- Base URL: https://api.verifik.co | Header: Authorization: Bearer  (server-side only)
- Layer 1 (HumanID & Face): POST /v2/face-recognition/liveness, /compare-with-liveness, /search, /v2/human-id/encrypt|decrypt, Persons/Collections/Biometric Validations CRUD
- Layer 2 (Document Liveness): POST /v2/document-liveness (SOFT 0.35 / REGULAR 0.50 / HARD 0.70, includeForensicReport with no separate charge, credits returned if the source can't be reached (4xx/503/timeout)) + GET/DELETE
- Layer 3 (OCR): POST /v3/ocr/scan-studio, POST /v2/ocr/scan-agent, POST /v2/ocr/scan-prompt (+ template CRUD) + Document Validations CRUD
- Inspect schemas & credit costs free via Verifik MCP (verifik_list_catalog -> verifik_get_feature at https://mcp.verifik.co/mcp) before live calls.`;

# 생체인식, HumanID, 문서 진위 검증 및 OCR

영지식 **HumanID 및 iBeta Level 2 얼굴 생체인식**, **4개 파이프라인 문서 진위 검증(Document Liveness)**, **SmartScan OCR**과 완전한 CRUD 라이프사이클 API를 하나의 통합 검증 스택으로 결합해 위변조 공격, 딥페이크, 화면 재촬영, 사진 교체 및 합성 신분증을 차단하세요.

    - [HumanID 및 얼굴 생체인식](/verifik-ko/biometrics/humanauthn/): 영지식 HumanAuthn 얼굴 증명(생체 템플릿 미저장), iBeta Level 2 패시브 얼굴 라이브니스, 1:1 비교, 1:N 중복 탐지 및 Persons, Collections, Biometric Validations CRUD.

    - [문서 진위 검증 (Document Liveness)](/verifik-ko/resources/document-liveness/): SOFT/REGULAR/HARD 임계값, 선택형 AI 포렌식 리포트(추가 요금 없음), 소스에 연결할 수 없을 때의 크레딧 반환으로 화면 재촬영, 출력 복사본, 얼굴 교체, 디지털 조작을 탐지합니다.

    - [문서 스캔 및 OCR (SmartScan)](/verifik-ko/ocr-engines/scan-studio/): Scan Studio v3, Scan Agent, Scan Prompt를 통해 신분증 필드, MRZ, 콜롬비아 PDF417 바코드를 추출하고 Document Validations CRUD로 관리합니다.

---

## 왜 3개 레이어를 함께 결합할까요?

사기 조직은 단일 벡터만 사용하지 않습니다. OCR, 문서 진위 검증, 얼굴 생체인식을 함께 실행하면 촬영부터 지속 인증까지 모든 허점을 차단할 수 있습니다.

| 방어 레이어 | 차단하는 공격 벡터 | 핵심 보장 사항 |
| :--- | :--- | :--- |
| **1. HumanID 및 얼굴 생체인식** | 셀카 스푸핑, 출력 마스크, 동영상 재재생, 사칭자, 다중 계정 어뷰징 및 생체 DB 유출 | **iBeta Level 2** 단일 프레임 패시브 PAD (`ISO 30107 L1/L2`), 1:1·1:N 매칭 및 중앙 템플릿 저장 없는 **영지식 HumanID** |
| **2. 문서 진위 검증 (Document Liveness)** | 스마트폰·모니터 화면 재촬영, 컬러 복사본, 얼굴 오려 붙이기/합성, 텍스트 디지털 변조 | 독립형 `SOFT` (`0.35`) / `REGULAR` (`0.50`) / `HARD` (`0.70`) 임계값, **AI 포렌식 리포트**(추가 요금 없음), 소스에 연결할 수 없을 때(`4xx`/`503`/타임아웃) **크레딧 반환** |
| **3. 문서 스캔 및 OCR** | 수동 입력 오류, 앞면 텍스트와 뒷면 바코드 불일치, 비정규화 날짜 및 문서 유형 | 사전 학습 **Scan Studio v3**, PDF417 바코드 교차 검증 **Scan Agent**, 유연한 **Scan Prompt** 템플릿 및 전체 `DocumentValidation` CRUD |

### 엔드투엔드 위변조 방지 파이프라인

```mermaid
flowchart LR
  A["1. 촬영: 신분증 앞/뒷면 + 실시간 셀카"] --> B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"]
  B["2. SmartScan OCR: Scan Studio v3 / Scan Agent"] --> C["3. 문서 진위 검증: 4개 PAD 파이프라인 + AI 포렌식"]
  C["3. 문서 진위 검증: 4개 PAD 파이프라인 + AI 포렌식"] --> D["4. 얼굴 생체인식: iBeta L2 PAD + 1:1 / 1:N 매칭"]
  D["4. 얼굴 생체인식: iBeta L2 PAD + 1:1 / 1:N 매칭"] --> E["5. HumanID / 검증된 신원"]
```

---

## 레이어 1 — HumanID 및 얼굴 생체인식

### HumanID / HumanAuthn (영지식 얼굴 증명)

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | HumanAuthn Overview | [HumanAuthn Overview](/verifik-ko/biometrics/humanauthn/) |
|  | HumanAuthn vs UR Codes | [HumanAuthn vs UR Codes](/verifik-ko/biometrics/humanauthn-vs-ur-codes/) |
|  | `POST /v2/human-id/encrypt` | [Encrypt HumanID](/verifik-ko/biometrics/humanID-encrypt/) |
|  | `POST /v2/human-id/encrypt-qr-code` | [Encrypt HumanID QR Code](/verifik-ko/biometrics/humanID-encrypt-qr-code/) |
|  | `POST /v2/human-id/decrypt` | [Decrypt HumanID](/verifik-ko/biometrics/humanID-decrypt/) |
|  | `POST /v2/human-id/preview` | [Preview HumanID](/verifik-ko/biometrics/humanID-preview/) |

### 얼굴 라이브니스, 1:1 비교 및 1:N 검색

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Capture Rules | [Face Image Requirements](/verifik-ko/biometrics/face-image-requirements/) |
|  | `POST /v2/face-recognition/liveness` | [Face Liveness Detection](/verifik-ko/biometrics/liveness/) |
|  | `POST /v2/face-recognition/liveness-score` | [Face Liveness Score](/verifik-ko/biometrics/liveness-score/) |
|  | `POST /v2/face-recognition/compare` | [Compare Faces (1:1)](/verifik-ko/biometrics/compare/) |
|  | `POST /v2/face-recognition/compare-live` | [Compare Live Face](/verifik-ko/biometrics/compare-live/) |
|  | `POST /v2/face-recognition/compare-with-liveness` | [Compare with Liveness](/verifik-ko/biometrics/compare-with-liveness/) |
|  | `POST /v2/face-recognition/search` | [Search Faces (1:N)](/verifik-ko/biometrics/search/) |
|  | `POST /v2/face-recognition/search-live-face` | [Search Live Face](/verifik-ko/biometrics/search-live-face/) |
|  | `POST /v2/face-recognition/search-active-user` | [Search Active User](/verifik-ko/biometrics/search-active-user/) |
|  | `POST /v2/face-recognition/search/crops` | [Search Face Crops](/verifik-ko/biometrics/search-crops/) |
|  | `POST /v2/face-recognition/verify` | [Verify Face](/verifik-ko/biometrics/verify-face/) |
|  | `POST /v2/face-recognition/face-validation` | [Face Validation](/verifik-ko/biometrics/face-validation/) |

### Persons CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Persons](/verifik-ko/resources/persons/) |
|  | Schema | [The Person Object](/verifik-ko/resources/the-person-object/) |
|  | `POST /v2/face-recognition/persons` | [Create a Person](/verifik-ko/resources/create-a-person/) |
|  | `POST /v2/face-recognition/persons/search-live-face` | [Create a Person with Liveness](/verifik-ko/resources/create-a-person-with-liveness/) |
|  | `GET /v2/face-recognition/persons/{id}` | [Retrieve a Person](/verifik-ko/resources/retrieve-a-person/) |
|  | `GET /v2/face-recognition/persons` | [List All Persons](/verifik-ko/resources/list-all-persons/) |
|  | `GET /v2/face-recognition/persons/lookup` | [Lookup a Person](/verifik-ko/resources/lookup-a-person/) |
|  | `PUT /v2/face-recognition/persons/{id}` | [Update a Person](/verifik-ko/resources/persons/update-a-person/) |
|  | `DELETE /v2/face-recognition/persons/{id}` | [Delete a Person](/verifik-ko/resources/persons/delete-a-person/) |

### Collections CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Schema | [The Collection Object](/verifik-ko/resources/the-collection-object/) |
|  | `POST /v2/face-recognition/collections` | [Create a Collection](/verifik-ko/resources/create-a-collection/) |
|  | `GET /v2/face-recognition/collections/{id}` | [Retrieve a Collection](/verifik-ko/resources/retrieve-a-collection/) |
|  | `GET /v2/face-recognition/collections` | [List All Collections](/verifik-ko/resources/list-all-collections/) |
|  | `PUT /v2/face-recognition/collections/{id}` | [Update a Collection](/verifik-ko/resources/update-a-collection/) |
|  | `DELETE /v2/face-recognition/collections/{id}` | [Delete a Collection](/verifik-ko/resources/delete-a-collection/) |

### Biometric Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Biometric Validations](/verifik-ko/resources/biometric-validations/) |
|  | Schema | [The Biometric Validation Object](/verifik-ko/resources/the-biometric-validation-object/) |
|  | `POST /v2/biometric-validations` | [Create a Biometric Validation](/verifik-ko/resources/create-a-biometric-validation/) |
|  | `GET /v2/biometric-validations/{id}` | [Retrieve a Biometric Validation](/verifik-ko/resources/retrieve-a-biometric-validation/) |
|  | `GET /v2/biometric-validations` | [List All Biometric Validations](/verifik-ko/resources/list-all-biometric-validations/) |
|  | `PUT /v2/biometric-validations/{id}` | [생체 검증 업데이트](/verifik-ko/resources/update-a-biometric-validation/) |
|  | `DELETE /v2/biometric-validations/{id}` | [생체 검증 삭제](/verifik-ko/resources/delete-a-biometric-validation/) |

---

## 레이어 2 — 문서 진위 검증 (Document Liveness CRUD)

| Method | Endpoint / Guide | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Liveness](/verifik-ko/resources/document-liveness/) |
|  | Scoring & Forensics | [Scoring & Forensics](/verifik-ko/resources/document-liveness/scoring-and-forensics/) |
|  | Pricing & Reliability | [Capture, Pricing & Reliability](/verifik-ko/resources/document-liveness/capture-pricing-and-reliability/) |
|  | Schema | [The Document Liveness Object](/verifik-ko/resources/the-document-liveness-object/) |
|  | `POST /v2/document-liveness` | [Create a Document Liveness Validation](/verifik-ko/resources/create-a-document-liveness/) |
|  | `GET /v2/document-liveness/{id}` | [Retrieve a Document Liveness Validation](/verifik-ko/resources/retrieve-a-document-liveness/) |
|  | `GET /v2/document-liveness` | [List All Document Liveness Validations](/verifik-ko/resources/list-all-document-liveness/) |
|  | `DELETE /v2/document-liveness/{id}` | [Delete a Document Liveness Validation](/verifik-ko/resources/delete-a-document-liveness/) |

---

## 레이어 3 — 문서 스캔 및 OCR (SmartScan)

### OCR 엔진 및 Scan Prompt 템플릿 CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | `POST /v3/ocr/scan-studio` | [Scan Studio (OCR v3)](/verifik-ko/ocr-engines/scan-studio/) |
|  | `POST /v2/ocr/scan-agent` | [Scan Agent](/verifik-ko/ocr-engines/scan-agent/) |
|  | `POST /v2/ocr/scan-prompt` | [Scan Prompt](/verifik-ko/ocr-engines/scan-prompt/) |
|  | `POST /v2/ocr/scan-prompt/template` | [Scan Prompt 템플릿 생성](/verifik-ko/ocr-engines/scan-prompt/create-a-scan-prompt-template/) |
|  | `GET /v2/ocr/scan-prompt/templates` | [List Scan Prompt Templates](/verifik-ko/ocr-engines/scan-prompt/list-of-scan-prompt-templates/) |
|  | `PUT /v2/ocr/scan-prompt/template/{id}` | [Update a Scan Prompt Template](/verifik-ko/ocr-engines/scan-prompt/update-a-scan-prompt-template/) |
|  | `DELETE /v2/ocr/scan-prompt/template/{id}` | [Delete a Scan Prompt Template](/verifik-ko/ocr-engines/scan-prompt/delete-a-scan-prompt-template/) |

### Document Validations CRUD

| Method | Endpoint | Resource |
| :--- | :--- | :--- |
|  | Overview | [Document Validations](/verifik-ko/resources/document-validations/) |
|  | Schema | [The Document Validation Object](/verifik-ko/resources/the-document-validation-object/) |
|  | `POST /v2/document-validations` | [문서 검증 생성](/verifik-ko/resources/create-a-document-validation/) |
|  | `POST /v2/document-validations/app-registration` | [Create an App Registration Document Validation](/verifik-ko/resources/app-registrations/create-an-app-registration-document-validation/) |
|  | `GET /v2/document-validations/{id}` | [Retrieve a Document Validation](/verifik-ko/resources/retrieve-a-document-validation/) |
|  | `GET /v2/document-validations` | [List All Document Validations](/verifik-ko/resources/list-all-document-validations/) |
|  | `PUT /v2/document-validations/{id}` | [Update a Document Validation](/verifik-ko/resources/update-a-document-validation/) |
|  | `PUT /v2/document-validations/{id}/validate` | [Create a Name Validation](/verifik-ko/resources/create-a-name-validation/) |
|  | `DELETE /v2/document-validations/{id}` | [Delete a Document Validation](/verifik-ko/resources/delete-a-document-validation/) |

---

## AI 에이전트 퀵스타트 및 인터랙티브 랩

아래 프롬프트를 **Cursor**, **Claude Code**, **VS Code Copilot**, **Codex**에 붙여 넣어 3단계 생체인식 + 문서 진위 검증 + OCR 파이프라인을 정확하게 스캐폴딩하세요.

    - [문서 진위 검증 캘리브레이션 랩](/verifik-ko/demos/): 4개 위변조 방지 파이프라인과 SOFT/REGULAR/HARD 임계값을 전환하며 AI 포렌식 JSON 응답을 미리 확인하세요.

    - [실시간 생체인식 및 HumanID 데모](https://ai.verifik.co/smart-enroll/demos): Smart-Agent에서 패시브 iBeta Level 2 얼굴 라이브니스, 1:1 비교, 1:N 검색 및 영지식 HumanID를 직접 테스트하세요.

    - [IDE에 Verifik MCP 연결](/verifik-ko/ai/mcp/): 크레딧을 소비하기 전에 Cursor나 Claude Code에서 생체인식, 라이브니스, OCR 스키마와 비용을 무료로 탐색하세요.
