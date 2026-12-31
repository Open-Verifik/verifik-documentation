# 칠레 - Certificado de Antecedentes

> folio와 확인 코드를 사용하여 칠레 운전기사 또는 지원자의 Certificado de Antecedentes를 Registro Civil에서 확인합니다. Registro Civil 증명서 엔드포인트를 사용합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/chile-antecedentes/

**Certificado de Antecedentes**는 칠레 Registro Civil(SRCEI)이 발급하는 범죄경력증명서입니다. 차량 호출 및 배달 플랫폼은 보통 온보딩 과정에서 운전기사에게 이 증명서를 업로드하도록 요청합니다.

Verifik은 [Registro Civil 증명서 확인](/verifik-ko/background-check/chile-certificate-verify) 엔드포인트로 이를 확인합니다. 별도의 제품은 필요하지 않습니다.

## 신청자에게 필요한 정보

| 필드              | 증명서에 표시되는 위치 | 예시        |
| ------------------ | ----------------------------------- | -------------- |
| `folio`            | folio 번호, 10~15자   | `50070080804`  |
| `verificationCode` | Código Verificador                  | `2aacbb9a636a` |

## 요청

```bash
curl -G "https://api.verifik.co/v2/cl/registro-civil/certificado" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "folio=50070080804" \
  --data-urlencode "verificationCode=2aacbb9a636a"
```

응답은 Registro Civil이 해당 증명서를 발급했음을 확인해 줍니다. 소지자의 `name`, `run`, `dateOfBirth`와 각 유죄 판결 등록부 및 그 `fines` 항목(예: `No registra anotaciones`), 그리고 `urlPDF`와 `pdfBase64`로 공식 PDF를 반환합니다. 모든 필드와 오류는 [전체 참조 문서](/verifik-ko/background-check/chile-certificate-verify)를 확인하세요.

## 온보딩 확인

- **소지자를 대조하세요.** `details.run`을 신청자의 신분증과 비교하세요. RUN은 [칠레 시민](/verifik-ko/identity/chile)으로 확인할 수 있습니다.
- **발급일을 확인하세요.** 많은 프로그램이 최근 60일 이내에 발급된 증명서만 인정합니다. 발급일은 반환된 PDF에 인쇄되어 있습니다.
- **등록부를 검토하세요.** `details.registers`의 각 항목은 등록부 이름과 기록 내용을 나타냅니다. 정책에 따라 어떤 항목이 온보딩을 차단할지 결정하세요.

RUN만으로 범죄 경력을 조회하려면 신청자의 ClaveÚnica가 필요하므로, Verifik에서는 증명서 folio로 확인합니다.

## 관련 항목

- [칠레 - 운송 등록부의 차량(D80)](/verifik-ko/background-check/chile-d80)
- 국가별 확인 실행 횟수를 보고하는 [사용량 API](/verifik-ko/resources/usage)
