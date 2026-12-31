# 경찰 RNMC 프리미엄

> CC 전용 Policía RNMC 조회입니다. 문서 번호를 보내면 Verifik이 발급일을 확인합니다. 비용은 1.20 크레딧입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

CC 전용 Policía RNMC 조회입니다. 문서 번호를 보내면 Verifik이 발급일을 확인합니다. 비용은 1.20 크레딧입니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC여야 합니다. |
| `documentNumber` | `string` | Yes | — | 시민증 번호(공백이나 점 제외). Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

[경찰 RNMC](/verifik-ko/background-check/colombia-police-compliance-corrective-measures)와 동일한 시정 조치 결과를 제공합니다. 콜롬비아 시민증 번호를 보내면 Verifik이 발급일을 확인합니다. `date`는 보내지 않습니다.

## 어떤 조회를 사용할지

| | RNMC 표준 | RNMC 프리미엄 |
| --- | --- | --- |
| 엔드포인트 | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| 크레딧 | **0.30** | **1.20** |
| 문서 유형 | `CC`, `CE`, `PPT`, `PA` | `CC`만 지원 |
| 발급일 | `date`(`DD/MM/YYYY`) 전송 | 입력 항목이 아닙니다. Verifik이 확인합니다 |
| 결과 | 미이행 시정 조치 | 동일한 필드 |

이미 발급일을 알고 있거나 문서가 `CE`, `PPT` 또는 `PA`인 경우 표준 조회를 사용하세요. `CC` 번호만 있고 Verifik이 발급일을 확인하기를 원하면 프리미엄을 사용하세요. 프리미엄은 이 추가 확인이 포함되어 비용이 더 높습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- 쿼리 매개변수: `documentType`, `documentNumber`
