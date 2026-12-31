---
id: intro
title: "Início | Verifik - Soluções de verificação de identidade e KYC"
description: "A Verifik oferece verificação de identidade sem código: KYC/KYB, autenticação biométrica, reconhecimento facial e consulta a bases de dados. Cadastro de usuários rápido e seguro, por API ou com interface pronta."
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

# Bem-vindo à Verifik

A Verifik é uma única plataforma para verificar identidades, empresas e veículos, com biometria, antecedentes, autenticação e relatórios. Comece sem código no portal Smart-Agent, incorpore um fluxo de verificação hospedado, chame as APIs REST diretamente ou conecte a Verifik ao seu agente de código com MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Está criando uma integração?</strong>
    <span>Comece pelo catálogo de APIs e faça a primeira requisição por REST ou MCP.</span>
  </div>
  <a href="/verifik-pt/ai/mcp">Começar com IA / MCP <span aria-hidden="true">→</span></a>
</div>

## Escolha o que você precisa

Use os produtos guiados quando quiser uma experiência já configurada. Use a API e o MCP quando precisar integrar a Verifik ao seu próprio produto.

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Descubra"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="Pesquise no catálogo da Verifik de identidade, KYB, veículos, profissionais e antecedentes. Execute uma fonte por vez, veja o resultado e teste os parâmetros da API."
      link="/verifik-pt/smartcheck"
      cta="Explorar SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Cadastre"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="Crie um cadastro KYC com a sua marca: captura de documentos, OCR, vivacidade de documento, biometria facial, validação em bases de dados, antecedentes e fluxos de revisão."
      link="/verifik-pt/smartenroll"
      cta="Explorar SmartEnroll"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Autentique"
      icon={<KeyRound />}
      title="SmartAccess"
      description="Crie um login sem senha com OTP por e-mail e telefone, passkeys, links mágicos, MFA com TOTP, autenticação facial, OIDC, sessões e webhooks assinados."
      link="/verifik-pt/smartaccess"
      cta="Explorar SmartAccess"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Extraia"
      icon={<ScanLine />}
      title="SmartScan"
      description="Capture e extraia dados de documentos com OCR, leitura por prompt, fluxos com agentes, códigos de barras e campos estruturados prontos para verificar."
      link="/verifik-pt/smart-scan"
      cta="Explorar SmartScan"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Automatize"
      icon={<Layers3 />}
      title="SmartBatch"
      description="Execute muitas consultas do catálogo a partir de um arquivo ou da API, encadeie etapas dependentes, processe de forma assíncrona e acompanhe o progresso e o custo por linha."
      link="/verifik-pt/smart-batch"
      cta="Explorar SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Decida"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="Transforme verificações de várias fontes em dossiês HTML/PDF com pontuação, modelos reutilizáveis, pontuações de verificação, webhooks, envio por e-mail e APIs sem interface."
      link="/verifik-pt/smart-reports"
      cta="Explorar SmartReports"
    />
  </div>
</div>

## APIs antifraude e biométricas

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Verifique a autenticidade"
      icon={<FileCheck2 />}
      title="Vivacidade de documento"
      description="Detecte fotos de tela, cópias impressas, trocas de retrato e edições digitais em uma única chamada de API, com limites configuráveis e relatórios forenses opcionais."
      link="/verifik-pt/resources/document-liveness"
      cta="Explorar vivacidade de documento"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Verifique a presença"
      icon={<ScanFace />}
      title="Biometria e prova de vida facial"
      description="Use prova de vida facial passiva iBeta Nível 2, comparação facial 1:1, busca facial 1:N e provas HumanAuthn de conhecimento zero."
      link="/verifik-pt/biometrics"
      cta="Explorar as APIs biométricas"
    />
  </div>
</div>

## Ferramentas para desenvolvedores

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Crie seu próprio fluxo"
      icon={<Braces />}
      title="Referência da API REST"
      description="Explore os fluxos hospedados, mais de 240 endpoints por país documentados, a orquestração com SmartBatch e SmartReports, as APIs de gestão e um prompt de integração pronto para IA."
      link="/verifik-pt/api-reference/overview"
      cta="Explorar a referência da API"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Crie com um agente"
      icon={<Bot />}
      title="MCP e agentes de IA"
      description="Dê ao Claude, Cursor, VS Code e outros clientes MCP um catálogo ao vivo, limitado à sua conta, para consultar os esquemas com segurança antes de qualquer chamada que consuma créditos."
      link="/verifik-pt/ai/mcp"
      cta="Conectar o Verifik MCP"
    />
  </div>
</div>

## Como os produtos se encaixam

1. **Descubra e teste** uma fonte de identidade, empresa, veículo ou antecedentes no [SmartCheck Playground](https://ai.verifik.co/postman) (ou gerencie suas chaves em [API Keys](https://ai.verifik.co/settings/api-key)).
2. **Capture a jornada do usuário** com [SmartEnroll](https://ai.verifik.co/smart-enroll/projects), [SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) ou [SmartAccess](https://ai.verifik.co/smart-access/projects).
3. **Automatize as verificações repetidas** com [SmartBatch](https://ai.verifik.co/smart-reports/batch).
4. **Transforme os resultados em uma decisão** com [SmartReports Builder](https://ai.verifik.co/smart-reports/builder), pontuações de verificação e [webhooks do SmartMonitor](https://ai.verifik.co/smart-monitor/webhooks).
5. **Integre tudo** por REST, fluxos hospedados, SDKs ou MCP.

:::tip Escolha por onde começar
Se você vai cadastrar uma pessoa ou empresa, comece pelo [SmartEnroll](/verifik-pt/smartenroll). Se seus usuários vão fazer login, comece pelo [SmartAccess](/verifik-pt/smartaccess). Se vai integrar por código, comece pela [referência da API](/verifik-pt/api-reference/overview) ou pelo [SmartCheck](/verifik-pt/smartcheck).
:::