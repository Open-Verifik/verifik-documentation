# 브랜딩 권한 조회

> 인증된 계정에 SmartReport 화이트라벨 브랜딩이 포함되는지, 아니면 보고서당 추가 요금이 발생하는지 확인합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

Verifik Default(system_dossier) 보고서에서 Verifik 브랜딩을 숨기는 기능이 요금제에 포함되는지, 실제 보고서당 청구되는지 알려 주는 무료 읽기 전용 조회입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## 응답 필드

| 필드 | 유형 | 설명 |
| --- | --- | --- |
| `data.included` | `boolean` | 활성 요금제에 화이트라벨 브랜딩이 포함되면 `true`(`$0.00 / report`). |
| `data.addonUsd` | `number` | `systemBranding.hideVerifikBranding`이 `true`일 때 실제 보고서당 적용되는 추가 요금(USD). 포함되어 있거나 샌드박스이면 `0`. |
| `data.baseAddonUsd` | `number` | PAYG / Starter 화이트라벨 추가 기능의 기본 가격(보고서당 `1.00` USD). |
| `data.isSandbox` | `boolean` | 샌드박스 모드에서 호출하면 `true`(화이트라벨 미리보기와 샘플 PDF는 항상 `$0.00`). |

## 청구 규칙

- **무료 및 읽기 전용:** 이 엔드포인트 호출은 크레딧을 차감하지 않습니다.
- **포함된 요금제:** 활성 `whiteLabel` 추가 기능이 있는 계정(`smartBasic`, `smartPlus`, `smartBusiness`, `smartEnterprise` 및 연간 요금제)은 **`$0.00 / report`**로 `hideVerifikBranding: true`를 설정할 수 있습니다.
- **Starter / PAYG 계정:** Verifik 브랜딩을 유지하면 무료입니다(`$0.00`). `systemBranding.hideVerifikBranding: true`를 활성화하면 첫 실제 PDF 생성, 다운로드, 이메일 전송 또는 서명된 링크에서 **`+$1.00 USD / report`가 한 번만** 청구됩니다(`whiteLabelChargedAt`). 같은 보고서를 이후 다운로드하거나 전송해도 다시 청구되지 않습니다.
- **미리보기 및 샌드박스:** `hideVerifikBranding: true`여도 항상 **`$0.00`**입니다.
