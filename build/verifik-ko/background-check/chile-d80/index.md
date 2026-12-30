# 칠레 - 운송 등록부의 차량(D80)

> 교통부(MTT) 등록부에서 번호판으로 칠레 택시 또는 D80 차량을 확인합니다. 운송 차량 엔드포인트에서 serviceType, vehicleStatus, 서비스 만료일을 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/chile-d80/

칠레의 차량 호출 플랫폼은 운전기사에게 자가용, 택시, **D80** 차량 중 무엇을 사용하는지 묻습니다. 택시와 D80 차량은 교통통신부(MTT)에 등록되어 있어야 합니다.

Verifik은 [칠레 운송 차량](/verifik-ko/vehicle-validation/chile/transport-vehicle) 엔드포인트로 번호판을 사용해 해당 등록을 확인합니다. 별도의 제품은 필요하지 않습니다.

## 요청

```bash
curl -G "https://api.verifik.co/v2/cl/transport-vehicle" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "plate=BBCC12"
```

번호판은 공백, 점, 하이픈 없이 보내세요.

## 응답에서 확인할 사항

| 필드               | 용도                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------ |
| `serviceType`       | `TRANSPORTE URBANO DE PASAJEROS`처럼 차량이 등록된 범주를 확인합니다. 프로그램에서 허용하는 범주와 비교하세요. |
| `vehicleStatus`     | 상태가 `VIGENTE`인 차량만 허용합니다.                                            |
| `serviceExpiryDate` | 다음 검토 전에 만료되는 등록을 거부하거나 표시합니다.                          |
| `serviceResponsibleName` | 등록된 운전기사 또는 차량단 소유주와 비교합니다.                                   |
| `brand`, `model`, `plate` | 운전기사가 신고한 차량과 일치하는지 대조합니다.                                               |

MTT 등록부에 없는 번호판은 `404`를 반환합니다. 이는 차량이 여객 운송용으로 등록되어 있지 않다는 뜻이며, 자가용이라면 예상되는 결과입니다.

모든 필드와 오류는 [전체 참조 문서](/verifik-ko/vehicle-validation/chile/transport-vehicle)를 확인하세요.

## 관련 항목

- [칠레 - Certificado de Antecedentes](/verifik-ko/background-check/chile-antecedentes)
- 국가별 확인 실행 횟수를 보고하는 [사용량 API](/verifik-ko/resources/usage)
