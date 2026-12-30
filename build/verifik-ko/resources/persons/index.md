# 인물

> 검증 시스템에서 인물 레코드와 생체 데이터를 관리합니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/persons/
### 개요

**얼굴 인식** Persons API를 사용하면 등록, 검색, 검증에 쓰이는 인물 레코드를 생성, 나열, 조회, 업데이트, 삭제할 수 있습니다. 각 레코드에는 일반적으로 **name**, **images**(base64), 선택적 인구통계 정보, **collections**, 그리고 **`faceEncodings`** 같은 서버 측 필드가 포함됩니다.

전체 필드 참조는 [Person 객체](/verifik-ko/resources/the-person-object)를 참조하세요.

### API 엔드포인트

기본 경로: `https://api.verifik.co/v2/face-recognition/persons`

| 작업 | 메서드 및 경로 | 문서 |
| --- | --- | --- |
| 생성 | `POST /v2/face-recognition/persons` | [인물 생성](/verifik-ko/resources/create-a-person) |
| 라이브니스로 생성 | `POST /v2/face-recognition/persons/search-live-face` | [라이브니스로 인물 생성](/verifik-ko/resources/create-a-person-with-liveness) |
| 이름으로 조회 | `GET /v2/face-recognition/persons/lookup` | [이름으로 개인 조회](/verifik-ko/resources/lookup-a-person) |
| 목록 조회 | `GET /v2/face-recognition/persons` | [모든 인물 목록 조회](/verifik-ko/resources/list-all-persons) |
| 조회 | `GET /v2/face-recognition/persons/{id}` | [인물 조회](/verifik-ko/resources/retrieve-a-person) |
| 업데이트 | `PUT /v2/face-recognition/persons/{id}` | [인물 업데이트](/verifik-ko/resources/persons/update-a-person) |
| 삭제 | `DELETE /v2/face-recognition/persons/{id}` | [인물 삭제](/verifik-ko/resources/persons/delete-a-person) |

### 인물 상태(`status` 필드)

목록/필터에서 흔히 쓰는 값:

- **`active`** — 등록되어 매칭 플로우에 사용할 수 있음
- **`inactive`** — 새 작업에 사용되지 않음
- **`pending`** — 레코드가 완전히 처리되거나 승인되지 않음

### 사용 사례

- **온보딩** — 신분증 촬영 또는 실시간 촬영 플로우에서 사용자를 등록합니다
- **중복 제거** — 중복 생성을 막기 위한 라이브니스 + 검색 플로우
- **접근 및 사기 방지** — 컬렉션 또는 프로젝트별로 갤러리를 유지합니다
