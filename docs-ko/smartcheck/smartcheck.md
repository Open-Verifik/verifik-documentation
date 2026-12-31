---
id: smartcheck
title: "SmartCheck"
description: "신원, 기업, 차량, 운전자, 신원 조회, 법률, 보건, 투표를 포함한 Verifik의 최신 검증 카탈로그를 국가별로 검색하고 테스트하세요."
slug: /smartcheck
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**SmartCheck는 Verifik의 검증 카탈로그입니다.** 공식 데이터 소스를 검색하고, 필수 입력값을 확인하고, Smart-Agent에서 엔드포인트를 테스트한 뒤 REST, SmartBatch, SmartReports, MCP에서 같은 서비스를 사용하세요.

<div className="docs-intro-highlight">
  <div>
    <strong>카탈로그 체험하기</strong>
    <span>SmartCheck API Playground를 열고 엔드포인트를 선택해 계정 자격 증명으로 테스트하세요.</span>
  </div>
  <a href="https://ai.verifik.co/postman" target="_blank" rel="noreferrer">SmartCheck 열기 <span aria-hidden="true">→</span></a>
</div>

## 하나의 카탈로그, 네 가지 사용 방법

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="탐색"
      title="SmartCheck"
      description="SmartCheck API Playground에서 개별 검증 API를 검색, 필터링, 테스트하고 살펴보세요."
      link="https://ai.verifik.co/postman"
      cta="SmartCheck 열기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="자동화"
      title="REST API"
      description="호스팅 흐름, 문서화된 240개 이상의 국가별 엔드포인트, SmartBatch, 관리 API를 살펴보세요."
      link="/verifik-ko/api-reference/overview"
      cta="API 레퍼런스 보기"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="확장"
      title="SmartBatch"
      description="파일이나 API로 반복 검증을 실행하고, 이어지는 조회를 연결하고, 비동기로 처리하세요."
      link="/verifik-ko/smart-batch"
      cta="SmartBatch 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="에이전트 연결"
      title="Verifik MCP"
      description="Claude, Cursor, VS Code 및 기타 MCP 클라이언트가 계정 범위의 엔드포인트를 안전하게 찾을 수 있습니다."
      link="/verifik-ko/ai/mcp"
      cta="MCP 연결"
    />
  </div>
</div>

<SmartCheckCatalog />

## SmartCheck 지원 범위

- **신원:** 국가 신분증, 외국인 거주 문서, 납세자 번호, 전문 자격, 보건 종사자 등록.
- **기업:** 기업 등록, 납세자 번호, 파산, 제재, 실소유자 관련 조회.
- **차량:** 등록, 번호판, VIN, 보험, 기술 검사, 도난 차량, 운송 기록.
- **신원 조회:** 범죄 기록, PEP 심사, 제재, 감시 목록, 경찰, 법원, 규정 준수 소스.
- **전문 기록:** 법률, 투표, 보건, 금융, 운전자, 인증서, 통신 확인.

## 카탈로그 엔드포인트 사용 방법

1. 국가와 검증 유형을 선택합니다.
2. 엔드포인트 안내를 열어 필요한 문서 유형과 입력 필드를 확인합니다.
3. [Smart-Agent의 Settings → API Keys](https://ai.verifik.co/settings/api-key)에서 토큰을 만들거나 기존 토큰을 사용합니다.
4. [SmartCheck API Playground](https://ai.verifik.co/postman)나 [SmartCheck AI Chat](https://ai.verifik.co/chat)에서 직접 검증을 실행합니다.
5. 백엔드에서 문서화된 REST 경로를 사용하거나, MCP를 연결해 에이전트의 도움으로 탐색합니다.
6. 운영 환경에 적용하기 전에 응답 구조, 오류, 가격 정보, 소스별 제한 사항을 확인합니다.

:::tip 항상 최신 카탈로그
지원 범위 표는 문서를 빌드할 때 기본 메뉴에서 생성됩니다. 새로 문서화된 국가별 엔드포인트가 자동으로 표시됩니다.
:::
