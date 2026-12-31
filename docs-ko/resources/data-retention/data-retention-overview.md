---
id: data-retention-overview
title: "데이터 보관 및 개인정보 보호 API"
sidebar_label: "데이터 보존 및 개인정보 API"
description: "데이터 보관 정책, 삭제권, 자동 삭제 워크플로를 관리하는 API 엔드포인트"
slug: /resources/data-retention/data-retention-overview
---

### 개요

데이터 보관 API를 사용하면 저장 정책을 관리하고, GDPR/Habeas Data 규정 준수 수명 주기를 설정하며, 개별 레코드나 전체 프로젝트에 대한 수동 삭제 요청을 실행할 수 있습니다.

### 사용 가능한 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-ko/resources/data-retention/retrieve-data-retention-policy) | 계정 또는 프로젝트에 최종 적용되는 데이터 보관 정책을 조회합니다 |
| `PUT` | [`/v2/client-settings/data`](/verifik-ko/resources/data-retention/update-client-retention-policy) | 계정 전체 데이터 보관 설정 업데이트 |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-ko/resources/data-retention/update-project-retention-policy) | 프로젝트별 보관 재정의 구성 |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-ko/resources/data-retention/delete-document-validation-files) | 검증 결과는 유지하면서 저장된 문서 이미지를 삭제합니다 |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-ko/resources/data-retention/delete-app-registration-data) | 삭제권: 등록자의 모든 이미지와 개인 식별 정보를 영구 삭제합니다 |
| `POST` | [`/v2/data-retention/erase`](/verifik-ko/resources/data-retention/erase-data-bulk) | 여러 프로젝트에 걸친 비동기 일괄 삭제 실행 |

보관 모드, 미디어 유형, 자동 백그라운드 삭제 방식에 대한 자세한 설명은 [SmartEnroll 데이터 보관 및 개인정보 보호 가이드](/verifik-ko/smartenroll/data-retention)를 참조하세요.
