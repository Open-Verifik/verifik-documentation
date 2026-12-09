---
id: intro
title: Home | Verifik - Identity Verification & KYC Solutions
description: Verifik offers no-code identity verification solutions with KYC/KYB, biometric authentication, facial recognition, and database screening. Fast, secure user onboarding with API and UI options.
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

# Welcome to Verifik

Verifik is one verification platform for identity, businesses, vehicles, biometrics, background checks, authentication, and reporting. Start in the no-code Smart-Agent portal, embed a hosted verification flow, call the REST APIs directly, or connect Verifik to your coding agent through MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Building an integration?</strong>
    <span>Start with the API catalog and complete the first request through REST or MCP.</span>
  </div>
  <a href="/ai/mcp">Start with AI / MCP <span aria-hidden="true">→</span></a>
</div>

## Choose what you need

Use the guided product route when you want a configured experience. Use API and MCP routes when you need to compose Verifik into your own product.

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Discover"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="Search Verifik's identity, KYB, vehicle, professional, and background-check catalog. Run one source at a time, inspect the result, and test API inputs."
      link="/smartcheck"
      cta="Explore SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Onboard"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="Build branded KYC onboarding with document capture, OCR, document liveness, face biometrics, database validation, background checks, and reviewer workflows."
      link="/smartenroll"
      cta="Explore SmartEnroll"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Authenticate"
      icon={<KeyRound />}
      title="SmartAccess"
      description="Create passwordless login with email and phone OTP, passkeys, magic links, TOTP MFA, face authentication, OIDC, sessions, and signed webhooks."
      link="/smartaccess"
      cta="Explore SmartAccess"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Extract"
      icon={<ScanLine />}
      title="SmartScan"
      description="Capture and extract document data with OCR, prompt-based scanning, agent workflows, barcode support, and structured fields ready for verification."
      link="/smart-scan"
      cta="Explore SmartScan"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Automate"
      icon={<Layers3 />}
      title="SmartBatch"
      description="Run many catalog lookups from a file or API, chain dependent verification steps, process asynchronously, and monitor progress and cost per row."
      link="/smart-batch"
      cta="Explore SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Decide"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="Turn multi-source checks into scored HTML/PDF dossiers with reusable templates, verification scores, webhooks, email delivery, and headless APIs."
      link="/smart-reports"
      cta="Explore SmartReports"
    />
  </div>
</div>

## Anti-fraud & biometric APIs

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Verify authenticity"
      icon={<FileCheck2 />}
      title="Document Liveness"
      description="Detect screen replays, printed copies, portrait substitutions, and digital edits in one API call, with configurable thresholds and optional forensic reports."
      link="/resources/document-liveness"
      cta="Explore Document Liveness"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Verify presence"
      icon={<ScanFace />}
      title="Biometrics & Face Liveness"
      description="Run iBeta Level 2 passive face liveness, 1:1 face comparison, 1:N face search, and zero-knowledge HumanAuthn proofs."
      link="/biometrics/liveness"
      cta="Explore Biometrics APIs"
    />
  </div>
</div>

## Developer surfaces

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Build your own flow"
      icon={<Braces />}
      title="REST APIs and SDKs"
      description="Use direct endpoints for identity, business, vehicles, biometrics, OCR, authentication, validation sessions, webhooks, and bulk operations."
      link="/services/verifik-enroll-code-solution-via-api/full-api-tutorial"
      cta="Explore integration guides"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Build with an agent"
      icon={<Bot />}
      title="MCP and AI agents"
      description="Give Claude, Cursor, VS Code, and other MCP clients a live, account-scoped catalog with safe schema discovery before any credit-consuming call."
      link="/ai/mcp"
      cta="Connect Verifik MCP"
    />
  </div>
</div>

## How the products fit together

1. **Discover and test** an identity, company, vehicle, or background source in SmartCheck.
2. **Capture the user journey** with SmartEnroll, SmartScan, or SmartAccess.
3. **Automate repeated checks** with SmartBatch.
4. **Turn results into a decision** with SmartReports, verification scores, and webhooks.
5. **Integrate everything** through REST, hosted flows, SDKs, or MCP.

:::tip Choose a starting point
If you are onboarding a person or business, begin with [SmartEnroll](/smartenroll). If you are signing users in, begin with [SmartAccess](/smartaccess). If you already have the data and only need verification, begin with [SmartCheck](/smartcheck) or [the API tutorial](/services/verifik-enroll-code-solution-via-api/full-api-tutorial).
:::