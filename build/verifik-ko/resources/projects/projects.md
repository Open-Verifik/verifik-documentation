# 프로젝트

> 프로젝트는 Verifik 시스템의 기반이며, 회사에 대한 모든 필수 정보를 담고 있습니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/projects/
### 개요

프로젝트는 Verifik 시스템의 기반이며, 모든 검증 서비스에서 사용될 회사 또는 조직의 필수 정보를 모두 담고 있습니다. Verifik 서비스를 이용할 때 브랜드가 정확하고 적법하게 표시되도록 보장하는 회사 프로필이라고 생각하면 됩니다.

### 프로젝트 작동 방식

모든 프로젝트는 회사의 정체성, 브랜딩, 법적 정보를 담는 컨테이너 역할을 합니다. 사용자가 검증 절차를 진행할 때 Verifik은 프로젝트 설정을 사용하여 브랜드를 표시하고, 안내를 발송하고, 법적 요건을 준수하도록 합니다.

### 프로젝트에 저장되는 항목

프로젝트는 사용자에게 브랜드가 표시되는 방식의 모든 측면을 정의하는 종합 회사 프로필입니다:

#### 회사 정보
* 회사 이름 및 연락처 정보
* 법적 주소 및 사업자 정보
* 지원 및 안내용 연락처 이메일
* 개인정보 처리방침 및 서비스 약관 링크

#### 브랜딩 및 디자인
* 회사 로고 및 시각적 아이덴티티
* 버튼, 텍스트, 배경의 색상 구성
* 맞춤 이미지 및 배치
* 검증 인터페이스의 전반적인 디자인과 느낌

#### 법률 및 규정 준수
* 개인정보 처리방침 요구 사항
* 이용 약관 링크
* 개인정보 보호 책임자 정보
* 규정 준수 설정

### API 엔드포인트

#### 프로젝트 생성
```
POST https://api.verifik.co/v2/projects
```

#### 모든 프로젝트 목록 조회
```
GET https://api.verifik.co/v2/projects
```

#### 프로젝트 조회
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### 프로젝트 업데이트
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### 프로젝트 객체 구조

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 사용 사례

- **브랜드 일관성**: 모든 검증 플로우에서 브랜드가 올바르게 표시되도록 합니다
- **법규 준수**: 데이터 보호에 대한 규제 요건을 충족합니다
- **사용자 경험**: 브랜드가 적용된 매끄러운 경험을 사용자에게 제공합니다
- **멀티 테넌트 지원**: 여러 사업부의 다양한 프로젝트를 관리합니다
