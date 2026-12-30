# 기업 확인 API 가이드

> Verifik의 기업 확인 API로 회사를 확인하는 방법을 알아보세요. 한 번의 연동으로 사업자 등록, 세무 정보, 법적 상태, KYB 데이터를 검증할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/kyb-business-verification-guide/

**즉각적이고 신뢰할 수 있는 기업 정보로 KYB 절차를 간소화하세요.**

납세자 등록, 납세자 식별 번호 등으로도 불리는 사업자 등록은 라틴아메리카와 유럽 기업의 주요 법적 식별자입니다. 이러한 기록은 회사명, 주소, 법인 유형, 등록일 및 기타 관련 세부 정보를 제공합니다.

Verifik을 사용하면 자동 분석, 공식 출처 접근(국가에 따라 다름), KYB 절차용으로 설계된 사기 방지 기술을 통해 몇 초 만에 기업 기록을 확인하고 검증할 수 있습니다.

디지털 시대에 이 데이터는 다음에 필수적입니다:

- 기업 확인
- 디지털 등록
- 사기 방지
- 규정 준수
- 전자 서명 및 계약
- 금융 서비스, 보험, 교육, 통신 등의 이용

## 종합 기업 정보

사업자 등록 번호는 단순한 식별자가 아니라 회사의 전체 법적 프로필을 여는 열쇠입니다. 기업 식별자를 조회하면 Verifik은 다음과 같은 핵심 데이터를 제공합니다:

- **법인 확인:** 회사명, 등록일, 법적 상태, 법인 유형을 확인하세요.
- **세무 및 규정 준수 상태:** 납세자 식별 번호, 유효한 등록, 규제상 지위를 검증하세요.
- **기업 구조:** 사업 유형, 자본 구조, 허가된 활동에 대한 정보를 확인하세요.
- **행정 데이터:** 등록 주소, 연락처, 행정 상태를 확인하세요.

*참고: 데이터 제공 여부는 국가와 각 등록부의 규정에 따라 다릅니다.*

## 글로벌 지원 범위 및 지역별 용어

사업자 등록은 정부 기관이 법인과 일부 국가의 경우 개인 납세자를 확인하기 위해 발급하는 공식 식별자입니다. 라틴아메리카와 유럽에서 이러한 등록은 기업을 공식적으로 식별, 조회, 확인하는 주요 수단입니다.

국가마다 RUC, NIT, CUIT, CNPJ, CIF, EIN처럼 이름과 형식은 다르지만, 공공 및 민간 기관에 법인의 법적·세무상 존재를 증명한다는 기능은 모두 같습니다.

Verifik은 현지 형식, 과거의 변형, 관할권별 구조를 처리하여 이러한 지역별 차이를 표준화하고, KYB 절차, 규정 준수, 국제 기업 검증을 수월하게 합니다.

## 지역별 기업 식별자 가이드

기업 식별에 사용하는 용어와 형식은 국가마다 다릅니다. Verifik은 이를 하나의 검색 매개변수로 통합합니다:

**국가별 식별자:**
- **RUC**(Registro Único de Contribuyente): 파나마, 파라과이, 페루
- **CUIT**(Clave Única de Identificación Tributaria): 아르헨티나
- **NIT**(Número de Identificación Tributaria): 볼리비아, 콜롬비아
- **CNPJ**(Cadastro Nacional de Pessoas Jurídicas): 브라질
- **RUT**(Rol Único Tributario): 칠레
- **NITE**(Número de Identificación Tributaria Especial): 코스타리카
- **FME**(Folio Mercantil Electrónico): 멕시코
- **NIF**(Número de Identificación Fiscal): 스페인

![지역별 기업 식별자 종합 가이드: RUC(파나마, 파라과이, 페루), CUIT(아르헨티나), NIT(볼리비아, 콜롬비아), CNPJ(브라질), RUT(칠레), NITE(코스타리카), FME(멕시코), NIF(스페인)](/img/regional-business-identifier-guide.png)

## Verifik으로 어떤 기업 기록을 검증할 수 있나요?

Verifik은 아르헨티나, 볼리비아, 브라질, 캐나다, 칠레, 콜롬비아, 코스타리카, 멕시코, 파나마, 파라과이, 페루, 스페인, 미국 등 13개국의 공식 신원 문서 확인을 지원합니다.

## 처리 방식

    How does Verifik validate business records?

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="22" r="12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="31" y1="31" x2="40" y2="40" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Consult with official sources</h3>
        According to the country, access authorized business registries to determine legal status and history.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="14" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M12 38 Q12 28 24 28 Q36 28 36 38" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            <line x1="40" y1="10" x2="40" y2="20" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="35" y1="15" x2="45" y2="15" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real-time data</h3>
        Get information in seconds to make immediate decisions.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="20" y1="22" x2="28" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="28" y1="22" x2="20" y2="30" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fraud detection</h3>
        Identify shell companies, duplicate records, or registries with inconsistencies.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="18,16 10,24 18,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="30,16 38,24 30,32" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="26" y1="12" x2="22" y2="36" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Query via API or Web app</h3>
        Integrate Verifik into your platform's workflow in just a few hours.

## 장점

    Core Capabilities

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="28" r="14" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="46" y2="46" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <circle cx="48" cy="16" r="5" fill="#1976d2"/>
            <polygon points="50,14.5 51.5,16 50,17.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Official Source Integration</h3>
        We connect directly with government business registries to ensure you receive the most authoritative legal and administrative data available.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="20" r="10" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="40" cy="20" r="10" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M14 38 Q32 34 50 38" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M14 46 Q32 42 50 46" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="44" cy="18" r="5" fill="#1976d2"/>
            <polygon points="45.5,16.5 47,18 45.5,19.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Real-Time Intelligence</h3>
        Access up-to-the-second data to support immediate decision-making in high-volume B2B environments.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 24 Q32 18 40 24 Q40 28 32 32 Q24 28 24 24 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="20" y="32" width="24" height="10" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="26" cy="42" r="2.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="38" cy="42" r="2.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="48" cy="26" r="5" fill="#1976d2"/>
            <polygon points="49.5,24.5 51,26 49.5,27.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Advanced Fraud Prevention</h3>
        Automatically detect shell companies, inactive entities, and inconsistencies in registration data to minimize risk.

          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 20 L22 20 L22 26 L28 26 L28 20 L34 20 L34 26" stroke="#1976d2" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 32 Q24 30 28 32 Q28 36 24 38 Q20 36 20 32" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M32 16 Q36 14 40 16 Q40 20 36 22 Q32 20 32 16" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <circle cx="48" cy="20" r="5" fill="#1976d2"/>
            <polygon points="49.5,18.5 51,20 49.5,21.5" fill="#ffffff"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Flexible Integration</h3>
        Seamlessly integrate via our robust API for automated workflows or use our intuitive Web Dashboard for manual queries.

## 사용 사례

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
        Streamline onboarding, KYC/KYB compliance, and risk assessment for corporate clients.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance & Insurtech</h3>
        Verify corporate entities before underwriting policies and processing claims.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>B2B Marketplaces</h3>
        Build trust in vendor onboarding and ensure all partners meet legal requirements.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Supply Chain & Procurement</h3>
        Validate supplier credentials and ensure compliance before entering contracts.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech & Payments</h3>
        Accelerate merchant onboarding and maintain regulatory compliance across markets.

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
        Support regulatory oversight and ensure entities meet legal requirements for operations.

## 기업을 위한 이점

- 기업 사기 감소
- 검증되고 신뢰할 수 있는 조회
- 규정 준수
- 자동 검증
- 더 빠른 처리
- 운영 및 법적 안전성
- 내부 시스템 연동
- 대량 조회에 적합

## Verifik으로 사업자 등록을 확인하고 검증하세요

신뢰할 수 있는 데이터로 업무를 가속화하고, 위험을 줄이고, 더 안전한 결정을 내리세요.

👉 [**데모 예약하기**](https://verifik.co/agendar-sesion/)
