# Data Retention Policy 객체

> Data Retention Policy 객체는 미디어 유형별 저장 기간, 모드, 삭제 동작을 정의합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/the-data-retention-policy-object/
### 개요

Data Retention Policy 객체는 계정, 프로젝트 또는 개별 프로젝트 플로우에 적용되는 저장 규칙을 나타냅니다. KYC 이미지와 개인 데이터를 무기한 보관할지, 특정 기간 동안 저장할지, 검증 직후 삭제할지를 결정합니다.

### 속성

#### `mode`
**유형:** String
**값:** `"store"` | `"ephemeral"` | `"none"`
**기본값:** `"store"`

엔터티의 기본 저장 모드입니다. 최상위 수준에서 지정하면 모든 하위 유형의 기본 모드로 작동합니다.

#### `types`
**유형:** Object
**필수:** 예

미디어별 세부 보관 규칙입니다. 다음 하위 객체를 포함합니다:

- **`types.documentImages`**: 문서의 앞면과 뒷면 사진.
- **`types.faceImages`**: 생체 인증 검증 중에 촬영된 얼굴 사진과 셀피.
- **`types.ocrExtraction`**: 문서에서 추출한 텍스트 데이터.
- **`types.documentLiveness`**: 문서 기울임 및 라이브니스 검사 사진.

각 하위 객체는 다음을 포함합니다:
* `mode` (String): `"store"` | `"ephemeral"` | `"none"`
* `retentionHours`(Number 또는 null): 저장된 미디어를 보관할 시간입니다. `null`이거나 생략하면 수동으로 삭제할 때까지 무기한 보관합니다.

#### `webhookHoldHours`
**유형:** Number
**기본값:** `24`
**최솟값:** `24`
**최댓값:** `72`

`ephemeral` 또는 `none` 모드의 데이터가 삭제되기 전에 웹훅 알림과 재시도가 성공하도록 데이터를 보관하는 안전 시간(시간 단위)입니다.

#### `allowManualDelete`
**유형:** Boolean
**기본값:** `true`

관리자와 인가된 API 클라이언트가 개별 레코드에 대해 수동 삭제 엔드포인트를 호출할 수 있는지 여부입니다.

---

### 정책 객체 예시

```json
{
  "mode": "store",
  "types": {
    "documentImages": {
      "mode": "store",
      "retentionHours": 720
    },
    "faceImages": {
      "mode": "ephemeral",
      "retentionHours": null
    },
    "ocrExtraction": {
      "mode": "store",
      "retentionHours": null
    },
    "documentLiveness": {
      "mode": "none",
      "retentionHours": null
    }
  },
  "webhookHoldHours": 24,
  "allowManualDelete": true
}
```
