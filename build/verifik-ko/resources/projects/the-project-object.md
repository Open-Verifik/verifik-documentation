# Project 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/the-project-object/
### 개요

Project 객체는 Verifik 계정 내 프로젝트를 나타냅니다. 프로젝트에는 Verifik의 인증 및 검증 서비스를 이용할 회사 또는 단체와 관련된 모든 정보가 저장됩니다. 이는 Verifik 서비스를 이용할 때 브랜드가 올바르게 표시되도록 하기 위한 것입니다.

### 속성

#### `name`
**유형:** String
**필수:** 예

프로젝트 이름.

#### `allowedCountries`
**유형:** String 배열
**필수:** 예

등록이 허용되는 국가(지역 허용 목록)입니다. 특정 국가 이름(예: `"Colombia"`, `"United States"`)을 사용하거나 모든 국가를 허용하려면 `"All"`을 사용하세요. 허용되는 문서 유형이 자동으로 설정되지는 **않으며**, 프로젝트 플로우의 문서 단계에서 국가별로 설정합니다.

#### `contactEmail`
**유형:** String
**필수:** 예

프로젝트 소유자의 기본 이메일 주소.

#### `privacyUrl`
**유형:** String
**필수:** 예

개인정보 처리방침 링크.

#### `termsAndConditionsUrl`
**유형:** String
**필수:** 예

이용약관 링크.

#### `client`
**유형:** string (참조 ID)
**필수:** 예

이 프로젝트를 소유한 클라이언트에 대한 참조.

#### `status`
**유형:** String
**필수:** 아니요

프로젝트 상태. 가능한 값:
* `active` - 프로젝트가 활성 상태
* `inactive` - 프로젝트가 비활성 상태
* `pending` - 프로젝트가 승인 대기 중

#### `branding`
**유형:** Object
**필수:** 아니요

프로젝트의 브랜딩 정보:
* `logo` - 프로젝트 로고 URL
* `primaryColor` - 기본 브랜드 색상
* `secondaryColor` - 보조 브랜드 색상
* `customDomain` - 프로젝트의 사용자 지정 도메인

#### `settings`
**유형:** Object
**필수:** 아니요

프로젝트별 설정(일부 문서 예시에 있는 이전 방식의 중첩 객체):
* `timezone` - 프로젝트 시간대
* `webhookUrl` - 알림용 기본 웹훅 URL

#### `defaultLanguage`
**유형:** String
**필수:** 아니요

요청에 `language`가 없고 사용자가 브라우저에 다른 설정을 저장하지 않은 경우 SmartEnroll / SmartAccess에서 사용할 기본 등록자 UI 및 OTP 이메일 언어입니다. 일반적인 값: `en`, `es`, `br`, `fr`, `ja`, `kr`, `cn`. 기본값: `"en"`. 등록자는 플로우 내 언어 선택기로 변경할 수 있으며, 이 경우 SDK가 OTP 요청에 해당 `language`를 보냅니다.

#### `createdAt`
**유형:** Date
**필수:** 예

프로젝트가 생성된 시각.

#### `updatedAt`
**유형:** Date
**필수:** 예

프로젝트가 마지막으로 업데이트된 시각.

### 허용 국가

모든 국가에서 등록을 허용하려면 `"All"`을 사용하세요. 자주 사용하는 국가는 다음과 같습니다:

| 국가 | 국가 | 국가 |
|---------|---------|---------|
| "Argentina" | "Germany" | "Portugal" |
| "Australia" | "Guatemala" | "Puerto Rico" |
| "Austria" | "Honduras" | "Russia" |
| "Belgium" | "Ireland" | "Spain" |
| "Brazil" | "Italy" | "Sweden" |
| "Canada" | "Mexico" | "Switzerland" |
| "Chile" | "Netherlands" | "Trinidad and Tobago" |
| "Colombia" | "Nicaragua" | "United Kingdom" |
| "Costa Rica" | "Norway" | "United States" |
| "Ecuador" | "Panama" | "Uruguay" |
| "El Salvador" | "Paraguay" | "Venezuela" |
| "France" | "Peru" | "Vietnam" |
| "Yemen" | "Uzbekistan" | |

### 객체 예시

```json
{
  "_id": "project_123456789",
  "name": "Example Project",
  "allowedCountries": ["Colombia", "United States"],
  "defaultLanguage": "en",
  "contactEmail": "test@verifik.co",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "client": "client_123456789",
  "status": "active",
  "branding": {
    "logo": "https://example.com/logo.png",
    "primaryColor": "#007bff",
    "secondaryColor": "#6c757d",
    "customDomain": "auth.example.com"
  },
  "settings": {
    "timezone": "UTC",
    "webhookUrl": "https://example.com/webhook"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```
