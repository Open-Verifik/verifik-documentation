# Person 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-person-object/
### 개요

Person 객체는 얼굴 인식 시스템의 개인을 나타냅니다. Verifik 프로젝트에서 인물을 관리하고 추적하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `name`

**유형:** String
**필수:** 필수

데이터베이스에 추가할 인물의 이름입니다.

#### `gender`

**유형:** String
**필수:** 필수

데이터베이스에 추가할 인물의 성별입니다. 옵션: `M`(남성) 또는 `F`(여성).

#### `date_of_birth`

**유형:** Object
**필수:** 필수

데이터베이스에 추가할 인물의 생년월일입니다.

#### `nationality`

**유형:** String
**필수:** 필수

데이터베이스에 추가할 인물의 국적입니다.

#### `images`

**유형:** String 배열
**필수:** 필수

얼굴 인식용 Base64 인코딩 이미지입니다. 여러 이미지를 제공하면 인식 정확도를 높일 수 있습니다.

#### `collections`

**유형:** string 배열(참조 ID)
**필수:** 선택 사항

이 인물과 관련된 컬렉션 ID 배열입니다. 컬렉션은 인물을 그룹으로 정리하는 데 도움이 됩니다.

#### `notes`

**유형:** String
**필수:** 선택 사항

인물에 대한 추가 메모입니다.

#### `client`

**유형:** string (참조 ID)
**필수:** 필수

이 인물 레코드를 소유한 클라이언트에 대한 참조입니다.

#### `status`

**유형:** String
**필수:** 선택 사항

인물 레코드의 상태입니다. 가능한 값:

* `active` - 인물이 시스템에서 활성 상태임
* `inactive` - 인물이 비활성 상태임
* `pending` - 인물 레코드가 승인 대기 중임

#### `faceEncodings`

**유형:** Array
**필수:** 선택 사항

얼굴 인식을 위해 계산된 얼굴 인코딩입니다(자동 생성됨).

#### `createdAt`

**유형:** Date
**필수:** 필수

인물 레코드가 생성된 시각입니다.

#### `updatedAt`

**유형:** Date
**필수:** 필수

인물 레코드가 마지막으로 업데이트된 시각입니다.

### 객체 예시

```json
{
  "_id": "person_123456789",
  "name": "John Doe",
  "gender": "M",
  "date_of_birth": {
    "year": 1990,
    "month": 1,
    "day": 15
  },
  "nationality": "US",
  "images": [
    "base64_encoded_image_1",
    "base64_encoded_image_2"
  ],
  "collections": ["collection_123456789"],
  "notes": "VIP customer",
  "client": "client_123456789",
  "status": "active",
  "faceEncodings": [
    "face_encoding_1",
    "face_encoding_2"
  ],
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### 관련 엔드포인트

- [인물 생성](/verifik-ko/resources/create-a-person)
- [라이브니스로 인물 생성](/verifik-ko/resources/create-a-person-with-liveness)
- [모든 인물 목록 조회](/verifik-ko/resources/list-all-persons)
- [인물 조회](/verifik-ko/resources/retrieve-a-person)
- [인물 업데이트](/verifik-ko/resources/persons/update-a-person)
- [인물 삭제](/verifik-ko/resources/persons/delete-a-person)
