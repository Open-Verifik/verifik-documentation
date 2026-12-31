# 신원 확인 API 가이드

> Verifik 신원 확인 API로 신원을 확인하는 방법을 알아보세요. 개발자 친화적인 단일 연동으로 정부 발급 신분증, 개인 정보, 신원 데이터를 검증할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/ekyc-identity-verification-guide/

**빠르고 안전한 자동 확인**

공식 문서를 제대로 확인하는 것은 KYC(Know your customer) / AML(자금세탁 방지) 규정을 준수하고, 사기를 예방하며, 디지털 거래의 신뢰를 구축하는 핵심입니다.

Verifik을 사용하면 문서에서 캡처한 정보를 국내외 정부 출처와 교차 확인하여 몇 초 만에 공식 문서를 검증할 수 있습니다.

디지털 시대에 이 데이터는 다음에 필수적입니다:

- 사용자 인증.
- 디지털 온보딩.
- 사기 방지.
- 규정 준수.
- 전자 서명 및 계약.
- 금융 서비스, 보험, 교육, 통신 등의 이용.

## 공식 문서 유형

국가마다 공식 문서가 있습니다. 가장 흔한 문서는 다음과 같습니다:

- **신분증(국가 신분증):** 대부분의 라틴아메리카 및 유럽 국가에서 주된 신분 증명 수단이지만, 영미법 체계를 따르는 곳에서는 덜 일반적입니다. 사진, 서명, 고유 번호, 개인 정보가 포함되며 지문이 포함되기도 합니다.
- **여권:** 해당 국가의 관할 당국이 발급하는 국제 여행 문서입니다.
- **미성년자 신분증:** 법정 성년에 이르지 않은 사람을 위한 공식 신분증입니다.
- **운전면허증:** 일부 국가, 특히 미국과 캐나다에서는 주된 신분증으로 널리 사용됩니다.

## 신분증이란 무엇인가요?

신분증은 (라틴아메리카 또는 유럽의) 정부 기관이 발급하는 공식 기록으로, 해당 국가의 개인 또는 국민을 고유하게 식별합니다. 대부분의 이베로아메리카 및 유럽 국가에서는 국가 신분증이 의무이며 신원 검증이나 시민권 확인의 주된 수단입니다. 반면 영미법 전통을 따르는 관할 지역에서는 일상에서의 역할이 상대적으로 작은 편입니다.

문서에는 일반적으로 이름, 생년월일, 식별 번호, 사진, 서명 등의 정보가 포함됩니다. 국가마다 고유한 용어를 사용하며, 다음 가이드에서 일반적인 식별자를 요약합니다.

## 신분증 가이드

국가마다 서로 다른 국민 식별 체계와 용어를 사용합니다. Verifik은 이를 하나의 검색 매개변수로 통합합니다.

**국가별 식별자:**

- [**CI** (Cédula de Identidad) 또는 신분증:](https://verifik.co/en/identity-verification-latam/) 볼리비아, 브라질, 칠레, 코스타리카, 에콰도르, 니카라과, 우루과이, 베네수엘라.
- [**DNI** (Documento Nacional de Identidad) 또는 국가 신분증:](https://verifik.co/en/dni-verification-latin-america/) 아르헨티나, 스페인, 온두라스, 페루.
- [**CC** (Cédula de Ciudadanía) 또는 시민권 카드:](https://verifik.co/en/identity-verification-colombia/) 콜롬비아.
- [**CURP** (Clave Única de Registro de Población) 또는 고유 인구 등록 코드:](https://verifik.co/en/identity-verification-curp-mexico/) 멕시코.
- [**DPI** (Documento Personal de Identificación) 또는 개인 식별 문서:](https://verifik.co/en/identity-verification-dpi-guatemala/) 과테말라.
- [**DUI** (Documento Único de Identidad) 또는 고유 신분증:](https://verifik.co/en/identity-verification-dui-el-salvador/) 엘살바도르.
- [**CIE** (Cédula de Identidad y Electoral) 또는 신분 및 선거인 카드:](https://verifik.co/en/identity-verification-cie-dominican-republic/) 도미니카 공화국.
- [**CIC** (Cédula de Identidad Civil) 또는 시민 신분증:](https://verifik.co/en/identity-verification-cic-paraguay/) 파라과이.
- [**CID** (Cédula de Identidad Personal) 또는 개인 신분증:](https://verifik.co/en/identity-verification-cip-panama/) 파나마.
- **Carné de Identidad 또는 신분증:** 쿠바.

![지역별 신분증 식별자 가이드](/img/regional-identity-document-guide.png)

## Verifik으로 어떤 신분증을 검증할 수 있나요?

Verifik은 아르헨티나, 볼리비아, 브라질, 캐나다, 칠레, 콜롬비아, 코스타리카, 도미니카 공화국, 에콰도르, 엘살바도르, 과테말라, 온두라스, 멕시코, 파나마, 파라과이, 페루, 스페인, 미국, 우루과이, 베네수엘라를 포함한 **20개국**의 공식 신분증 확인을 지원합니다.

## 처리 방식

    How Verifik validates information

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="30" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="32" cy="32" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="42" y2="42" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Document reading</h3>
        Optical character recognition (OCR) enables automatic reading of the document.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="24" cy="12" rx="13" ry="4" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 12 L11 24 Q11 28 24 28 Q37 28 37 24 L37 12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 24 L11 36 Q11 40 24 40 Q37 40 37 36 L37 24" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Cross-checks with official sources</h3>
        Queries against national registries depending on country availability.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Digital forensic checks</h3>
        We detect edits, alterations, and forged documents.

## 지원 산업

    Strategic Use Cases

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Financial Services</h3>
        Streamline onboarding, KYC compliance, and risk assessment for new customers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance & Insurtech</h3>
        Verify policyholder identity and ensure accurate underwriting with instant validation.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="20" width="32" height="16" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="24" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="28" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="32" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="14" y="14" width="20" height="8" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>E-Commerce & Marketplaces</h3>
        Build trust in online transactions and prevent account fraud with instant identity checks.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="28" height="16" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="14" y="24" width="6" height="8" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="14" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="18" cy="32" r="1.5" fill="#1976d2"/>
            <rect x="22" y="24" width="14" height="6" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <rect x="24" y="12" width="10" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="26" y1="16" x2="32" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="26" y1="18" x2="32" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech & Payments</h3>
        Accelerate user onboarding and maintain regulatory compliance across markets.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Healthcare & Telemedicine</h3>
        Verify patient identity and ensure HIPAA compliance in remote healthcare services.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="12" width="20" height="24" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="20" y="26" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="24" cy="30" r="1.5" fill="#1976d2"/>
            <path d="M16 10 L18 12 L18 10 L20 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 10 L30 12 L30 10 L32 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Government & Compliance</h3>
        Support regulatory oversight and ensure citizens meet legal requirements for services.

## 기업을 위한 이점

문서를 제대로 검증하면 다음과 같은 이점이 있습니다:

- 온보딩 사기 감소
- KYC 및 AML 규제 요건 충족
- 프로세스 자동화 및 운영 비용 절감
- 사용자 등록 시간 단축
- 간편하고 안전한 API 연동
- 몇 초 만에 확인

## 신분증을 안전하게 검증할 준비가 되셨나요?

👉 [**맞춤 데모 신청하기**](https://verifik.co/agendar-sesion/)
