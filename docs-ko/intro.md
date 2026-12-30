---
id: intro
title: "홈 | Verifik - 신원 확인 및 KYC 솔루션"
description: "Verifik은 KYC/KYB, 생체 인증, 얼굴 인식, 데이터베이스 조회를 포함한 노코드 신원 확인을 제공합니다. API 또는 준비된 화면으로 빠르고 안전하게 사용자를 등록하세요."
keywords:
  - identity verification
  - KYC
  - KYB
  - biometric authentication
  - facial recognition
  - database screening
  - user onboarding
  - no-code verification
  - AML compliance
  - identity validation API
slug: /intro
---

import { Card } from '@site/src/components/Card';
import {
  ScanSearch,
  ShieldCheck,
  KeyRound,
  ScanLine,
  Layers3,
  FileChartColumn,
  Braces,
  Bot,
  FileCheck2,
  ScanFace,
} from 'lucide-react';

# Verifik에 오신 것을 환영합니다

Verifik은 신원, 기업, 차량, 생체인식, 신원 조회, 인증, 보고서를 하나로 제공하는 검증 플랫폼입니다. 노코드 Smart-Agent 포털에서 시작하거나, 호스팅된 검증 흐름을 삽입하거나, REST API를 직접 호출하거나, MCP로 Verifik을 코딩 에이전트에 연결하세요.

<div className="docs-intro-highlight">
  <div>
    <strong>연동을 개발하고 계신가요?</strong>
    <span>API 카탈로그에서 시작해 REST 또는 MCP로 첫 요청을 완료하세요.</span>
  </div>
  <a href="/verifik-ko/ai/mcp">AI / MCP로 시작하기 <span aria-hidden="true">→</span></a>
</div>

## 필요한 것을 선택하세요

이미 구성된 환경이 필요하면 안내형 제품을 사용하세요. 자체 제품에 Verifik을 넣어야 하면 API와 MCP를 사용하세요.

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="탐색"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="신원, KYB, 차량, 전문 자격, 신원 조회를 포함한 Verifik 카탈로그를 검색하세요. 소스를 하나씩 실행하고, 결과를 확인하고, API 입력값을 테스트할 수 있습니다."
      link="/verifik-ko/smartcheck"
      cta="SmartCheck 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="등록"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="문서 촬영, OCR, 문서 라이브니스, 얼굴 생체인식, 데이터베이스 검증, 신원 조회, 검토 절차를 갖춘 자체 브랜드 KYC 등록을 만드세요."
      link="/verifik-ko/smartenroll"
      cta="SmartEnroll 살펴보기"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="인증"
      icon={<KeyRound />}
      title="SmartAccess"
      description="이메일 및 전화 OTP, 패스키, 매직 링크, TOTP MFA, 얼굴 인증, OIDC, 세션, 서명된 웹훅으로 비밀번호 없는 로그인을 만드세요."
      link="/verifik-ko/smartaccess"
      cta="SmartAccess 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="추출"
      icon={<ScanLine />}
      title="SmartScan"
      description="OCR, 프롬프트 기반 스캔, 에이전트 워크플로, 바코드, 검증에 바로 쓸 수 있는 구조화된 필드로 문서 데이터를 촬영하고 추출하세요."
      link="/verifik-ko/smart-scan"
      cta="SmartScan 살펴보기"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="자동화"
      icon={<Layers3 />}
      title="SmartBatch"
      description="파일이나 API로 여러 카탈로그 조회를 실행하고, 이어지는 검증 단계를 연결하고, 비동기로 처리하며, 행별 진행 상황과 비용을 확인하세요."
      link="/verifik-ko/smart-batch"
      cta="SmartBatch 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="결정"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="여러 소스의 검증 결과를 재사용 가능한 템플릿, 검증 점수, 웹훅, 이메일 전송, 헤드리스 API를 갖춘 점수형 HTML/PDF 보고서로 만드세요."
      link="/verifik-ko/smart-reports"
      cta="SmartReports 살펴보기"
    />
  </div>
</div>

## 사기 방지 및 생체인식 API

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="진위 확인"
      icon={<FileCheck2 />}
      title="문서 라이브니스"
      description="화면 재촬영, 인쇄본, 사진 교체, 디지털 편집을 API 호출 한 번으로 감지하세요. 임계값을 설정할 수 있고 포렌식 보고서도 선택할 수 있습니다."
      link="/verifik-ko/resources/document-liveness"
      cta="문서 라이브니스 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="실재 확인"
      icon={<ScanFace />}
      title="생체인식 및 얼굴 라이브니스"
      description="iBeta 레벨 2 수동형 얼굴 라이브니스, 1:1 얼굴 비교, 1:N 얼굴 검색, 영지식 HumanAuthn 증명을 사용하세요."
      link="/verifik-ko/biometrics"
      cta="생체인식 API 살펴보기"
    />
  </div>
</div>

## 개발자 도구

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="나만의 흐름 만들기"
      icon={<Braces />}
      title="REST API 레퍼런스"
      description="호스팅 흐름, 문서화된 240개 이상의 국가별 엔드포인트, SmartBatch 및 SmartReports 오케스트레이션, 관리 API, AI용 연동 프롬프트를 살펴보세요."
      link="/verifik-ko/api-reference/overview"
      cta="API 레퍼런스 살펴보기"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="에이전트로 만들기"
      icon={<Bot />}
      title="MCP 및 AI 에이전트"
      description="Claude, Cursor, VS Code 및 기타 MCP 클라이언트에 계정 범위의 실시간 카탈로그를 제공해, 크레딧을 쓰는 호출 전에 스키마를 안전하게 확인할 수 있습니다."
      link="/verifik-ko/ai/mcp"
      cta="Verifik MCP 연결"
    />
  </div>
</div>

## 제품이 함께 작동하는 방식

1. [SmartCheck Playground](https://ai.verifik.co/postman)에서 신원, 기업, 차량, 신원 조회 소스를 **찾아보고 테스트**하세요(키 관리는 [API Keys](https://ai.verifik.co/settings/api-key)).
2. [SmartEnroll](https://ai.verifik.co/smart-enroll/projects), [SmartScan](https://ai.verifik.co/smart-enroll/smart-scan), [SmartAccess](https://ai.verifik.co/smart-access/projects)로 **사용자 여정을 수집**하세요.
3. [SmartBatch](https://ai.verifik.co/smart-reports/batch)로 **반복되는 검증을 자동화**하세요.
4. [SmartReports Builder](https://ai.verifik.co/smart-reports/builder), 검증 점수, [SmartMonitor 웹훅](https://ai.verifik.co/smart-monitor/webhooks)으로 **결과를 결정으로 바꾸세요**.
5. REST, 호스팅 흐름, SDK, MCP로 **모든 것을 연동**하세요.

:::tip 시작점 선택
개인이나 기업을 등록한다면 [SmartEnroll](/verifik-ko/smartenroll)부터 시작하세요. 사용자 로그인이 필요하다면 [SmartAccess](/verifik-ko/smartaccess)부터 시작하세요. 코드로 연동한다면 [API 레퍼런스 개요](/verifik-ko/api-reference/overview)나 [SmartCheck](/verifik-ko/smartcheck)에서 시작하세요.
:::