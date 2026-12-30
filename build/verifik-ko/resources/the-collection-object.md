# Collection 객체

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-collection-object/
### 개요

컬렉션은 Verifik의 라이브니스 감지 서비스로 생성된 모든 얼굴이 저장되는 곳입니다. 대부분의 서비스는 작동하려면 컬렉션이 필요하므로, API 수준에서 컬렉션을 생성하고 다루는 방법을 이해하는 것이 중요합니다.

### 속성

#### `name`
**유형:** String
**필수:** 예

컬렉션에 지정할 이름입니다.

#### `description`
**유형:** String
**필수:** 아니요

컬렉션의 용도에 대한 간단한 설명이나 저장하려는 메모입니다.

#### `_id`
**유형:** string (리소스 ID)
**필수:** 예

컬렉션의 고유 식별자입니다.

#### `deleted`
**유형:** Boolean
**필수:** 예

컬렉션이 삭제된 것으로 표시되었는지 여부입니다(해당하는 경우 소프트 삭제 플래그).

#### `project`
**유형:** string (참조 ID)
**필수:** 아니요

컬렉션이 특정 프로젝트와 연결된 경우 Project 모델에 대한 참조입니다.

#### `client`
**유형:** string (참조 ID)
**필수:** 예

컬렉션을 특정 클라이언트 계정과 연결하는 Client 모델에 대한 참조입니다.

#### `code`
**유형:** String
**필수:** 예

얼굴 엔진을 사용하는 API 작업에 쓰이는 컬렉션의 고유 코드(UUID)입니다(다른 서비스에서는 컬렉션 ID라고 부르기도 함).

#### `createdAt`
**유형:** Date
**필수:** 예

컬렉션이 생성된 시각입니다.

#### `updatedAt`
**유형:** Date
**필수:** 예

컬렉션이 마지막으로 업데이트된 시각입니다.

#### `__v`
**유형:** Number
**필수:** 예

컬렉션 문서의 버전 키입니다.

### 객체 예시

```json
{
  "_id": "65b9592267cc4f096dbe743d",
  "deleted": false,
  "name": "Ejemplo Ene 30",
  "project": "65b955fe0577440932c77481",
  "description": "default collection for project 65b955fe0577440932c77481",
  "client": "6158e492dd0767a2b8b3f829",
  "code": "d96db430-27d2-4f43-bcff-c4b239ac6d2e",
  "updatedAt": "2024-01-30T20:16:34.841Z",
  "createdAt": "2024-01-30T20:16:34.841Z",
  "__v": 0
}
```
