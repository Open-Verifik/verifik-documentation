# 차량 확인 API 가이드

> Verifik의 차량 확인 API로 차량 정보를 확인하는 방법을 알아보세요. 하나의 연동으로 등록 기록, 소유권, 보험, 차량 데이터를 이용할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/vehicle-data-verification-guide/

번호판 또는 파텐테(patente)라고도 하는 차량 등록 문서는 차량을 법적으로 식별하는 주요 수단입니다. 자동차나 오토바이의 소유권, 이력, 기술 사양, 법적 신고 내역, 행정 상태에 대한 정보를 제공합니다.

Verifik을 이용하면 자동 분석, 공식 출처 접근(국가에 따라 다름), KYC 절차·물류·보험·모빌리티를 위해 설계된 사기 방지 기술로 몇 초 만에 차량 등록 문서를 조회하고 검증할 수 있습니다.

## 차량 등록이란 무엇인가요?

차량 등록 번호는 각국의 교통 당국이 부여하는 고유 코드입니다. 그 기능은 i) 차량을 공식적으로 식별하고, ii) 소유자나 법인과 연결하고, iii) 법적·기술적 상태를 기록하고, iv) 행정 및 교통 관리를 용이하게 하는 것입니다.

국가에 따라 등록 번호에는 다음이 포함될 수 있습니다:

- 영숫자 조합
- 지역 코드
- 택시, 대중교통, 외교 차량, 렌터카 등을 위한 특수 형식
- 임시 또는 관용 번호판
- 용도나 범주별로 구분된 색상

## 등록 번호로 어떤 정보를 조회할 수 있나요?

번호판으로 다음과 같은 주요 데이터를 조회할 수 있습니다:

- 현재 소유자 이름
- 이전 소유자
- 제조사, 모델, 색상 및 특징
- 등록 상태
- 의무보험 상태
- 기술 검사 또는 차량 점검
- 도난 신고 또는 회수
- 저당권 또는 제한 사항
- 차량 이력

이 정보는 국가와 공식 제공 여부에 따라 달라질 수 있습니다.

## 국가별 차량 등록 제도

각 국가는 서로 다른 코드, 색상, 구조를 가진 자체 제도를 운영합니다. Verifik은 다음을 해석할 수 있습니다:

- 지역별 형식
- 번호판 변경 이력
- 구형 번호판과 신형 번호판의 차이
- 특수 범주
- 시각적 보안 요소

이를 통해 차량의 등록 국가와 관계없이 정확하게 검증할 수 있습니다.

![차량 용어 가이드](/img/vehicle-terminology-guide.png)

## Verifik으로 어떤 차량 등록을 검증할 수 있나요?

Verifik은 아르헨티나, 볼리비아, 브라질, 칠레, 콜롬비아, 코스타리카, 에콰도르, 멕시코, 파라과이, 페루, 미국 등 11개국의 공식 차량 등록 확인을 지원합니다.

**국가별 번호판:**

- [콜롬비아 번호판 번호](https://verifik.co/en/verify-vehicle-license-plate-colombia/)
- [페루 번호판 번호](https://verifik.co/en/verify-vehicle-license-plate-peru/)
- [멕시코 번호판 번호](https://verifik.co/en/verify-vehicle-license-plate-mexico/)
- [아르헨티나 번호판 번호](https://verifik.co/en/verify-vehicle-license-plate-argentina/)
- [칠레 번호판 번호](https://verifik.co/en/verify-vehicle-license-plate-chile/)
- [미국 번호판 번호](https://verifik.co/consulta-placa-vehicular-eeuu/)
- [브라질 번호판 번호](https://verifik.co/consultar-placa-vehicular-brasil/)

## 처리 방식

    How does Verifik validate vehicle registrations?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="31" y1="31" x2="40" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Consult with official sources</h3>
        According to the country, access authorized vehicle registries to determine legal status and history.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M12 38 Q12 28 24 28 Q36 28 36 38" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="40" y1="10" x2="40" y2="20" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="35" y1="15" x2="45" y2="15" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real time data</h3>
        Get information in seconds to make immediate decisions.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="22" x2="28" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="28" y1="22" x2="20" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fraud detection</h3>
        Identifies reports of theft, duplicates, or license plates with inconsistencies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="18,16 10,24 18,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="30,16 38,24 30,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="26" y1="12" x2="22" y2="36" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Query via API or Web app</h3>
        Integrate Verifik into your platform's workflow in just a few hours.

## 산업

    Who needs to verify license plates?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance companies</h3>
        Check background information before issuing policies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="22" width="22" height="14" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M28 26 L36 26 L42 30 L42 36 L28 36 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="14" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="34" cy="38" r="3.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="10" y1="28" x2="22" y2="28" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fleets and logistics</h3>
        Control the actual registration of your vehicles and drivers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="6" width="20" height="34" rx="3" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="24" cy="36" r="1.5" fill="#1976d2"/>
            <rect x="18" y="14" width="12" height="10" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <line x1="22" y1="22" x2="26" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Mobility applications</h3>
        Verify that the vehicle matches the license plate reported by the driver.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="32" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <path d="M16 32 L20 32 L20 36 L24 36 L24 32 L28 32" stroke="#1976d2" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Renting and leasing</h3>
        Avoid risks in vehicle contracting or delivery.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 20 L24 10 L38 20 L38 38 L10 38 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="18" y="26" width="12" height="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="24" y1="26" x2="24" y2="38" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Buy and Sell / Dealers</h3>
        Check history to prevent fraud and protect the buyer.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="24,6 40,16 40,20 8,20 8,16" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="10" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="22" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="34" y="20" width="4" height="18" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="6" y1="40" x2="42" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Public entities</h3>
        Inspection, surveillance and operational control processes.

## 기업을 위한 이점

- 차량 사기 감소
- 검증되고 신뢰할 수 있는 조회
- 규정 준수
- 수동 검증 감소
- 더 빠른 처리
- 운영 및 법적 안전성
- 내부 시스템 연동
- 대량 조회에 적합

## Verifik으로 차량 등록을 확인하고 검증하세요

신뢰할 수 있는 데이터로 업무를 가속화하고, 위험을 줄이고, 더 안전한 결정을 내리세요.

👉 [**데모 예약**](https://verifik.co/agendar-sesion/)
