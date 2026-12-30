---
id: intro
title: "Accueil | Verifik - Solutions de vérification d'identité et KYC"
description: "Verifik propose la vérification d'identité sans code : KYC/KYB, authentification biométrique, reconnaissance faciale et consultation de bases de données. Une inscription rapide et sécurisée, par API ou avec une interface prête à l'emploi."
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

# Bienvenue chez Verifik

Verifik est une plateforme unique pour vérifier les identités, les entreprises et les véhicules, avec biométrie, antécédents, authentification et rapports. Commencez sans code dans le portail Smart-Agent, intégrez un parcours de vérification hébergé, appelez directement les API REST ou connectez Verifik à votre agent de code avec MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Vous créez une intégration ?</strong>
    <span>Commencez par le catalogue d'API et réalisez votre première requête via REST ou MCP.</span>
  </div>
  <a href="/verifik-fr/ai/mcp">Commencer avec l'IA / MCP <span aria-hidden="true">→</span></a>
</div>

## Choisissez ce dont vous avez besoin

Utilisez les produits guidés pour une expérience déjà configurée. Utilisez l'API et MCP pour intégrer Verifik à votre propre produit.

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Découvrir"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="Parcourez le catalogue Verifik : identité, KYB, véhicules, professionnels et antécédents. Lancez une source à la fois, examinez le résultat et testez les paramètres de l'API."
      link="/verifik-fr/smartcheck"
      cta="Explorer SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Inscrire"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="Créez une inscription KYC à vos couleurs : capture de documents, OCR, vivacité documentaire, biométrie faciale, validation en base de données, antécédents et parcours de révision."
      link="/verifik-fr/smartenroll"
      cta="Explorer SmartEnroll"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Authentifier"
      icon={<KeyRound />}
      title="SmartAccess"
      description="Créez une connexion sans mot de passe avec OTP par e-mail et téléphone, passkeys, liens magiques, MFA TOTP, authentification faciale, OIDC, sessions et webhooks signés."
      link="/verifik-fr/smartaccess"
      cta="Explorer SmartAccess"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Extraire"
      icon={<ScanLine />}
      title="SmartScan"
      description="Capturez et extrayez les données des documents avec l'OCR, la numérisation par prompt, les parcours avec agents, les codes-barres et des champs structurés prêts à vérifier."
      link="/verifik-fr/smart-scan"
      cta="Explorer SmartScan"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Automatiser"
      icon={<Layers3 />}
      title="SmartBatch"
      description="Lancez de nombreuses consultations du catalogue depuis un fichier ou l'API, enchaînez les étapes dépendantes, traitez en asynchrone et suivez l'avancement et le coût par ligne."
      link="/verifik-fr/smart-batch"
      cta="Explorer SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Décider"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="Transformez les vérifications multi-sources en dossiers HTML/PDF notés, avec modèles réutilisables, scores de vérification, webhooks, envoi par e-mail et API sans interface."
      link="/verifik-fr/smart-reports"
      cta="Explorer SmartReports"
    />
  </div>
</div>

## API antifraude et biométriques

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Vérifier l'authenticité"
      icon={<FileCheck2 />}
      title="Vivacité documentaire"
      description="Détectez les photos d'écran, les copies imprimées, les substitutions de portrait et les retouches numériques en un seul appel d'API, avec des seuils configurables et des rapports d'expertise en option."
      link="/verifik-fr/resources/document-liveness"
      cta="Explorer la vivacité documentaire"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Vérifier la présence"
      icon={<ScanFace />}
      title="Biométrie et vivacité faciale"
      description="Utilisez la vivacité faciale passive iBeta niveau 2, la comparaison faciale 1:1, la recherche faciale 1:N et les preuves HumanAuthn à divulgation nulle de connaissance."
      link="/verifik-fr/biometrics"
      cta="Explorer les API biométriques"
    />
  </div>
</div>

## Outils pour développeurs

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Créer votre propre parcours"
      icon={<Braces />}
      title="Référence de l'API REST"
      description="Explorez les parcours hébergés, plus de 240 endpoints par pays documentés, l'orchestration SmartBatch et SmartReports, les API de gestion et un prompt d'intégration prêt pour l'IA."
      link="/verifik-fr/api-reference/overview"
      cta="Explorer la référence de l'API"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Créer avec un agent"
      icon={<Bot />}
      title="MCP et agents IA"
      description="Donnez à Claude, Cursor, VS Code et aux autres clients MCP un catalogue en direct, limité à votre compte, pour découvrir les schémas en toute sécurité avant tout appel qui consomme des crédits."
      link="/verifik-fr/ai/mcp"
      cta="Connecter Verifik MCP"
    />
  </div>
</div>

## Comment les produits s'articulent

1. **Découvrez et testez** une source d'identité, d'entreprise, de véhicule ou d'antécédents dans [SmartCheck Playground](https://ai.verifik.co/postman) (ou gérez vos clés dans [API Keys](https://ai.verifik.co/settings/api-key)).
2. **Capturez le parcours de l'utilisateur** avec [SmartEnroll](https://ai.verifik.co/smart-enroll/projects), [SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) ou [SmartAccess](https://ai.verifik.co/smart-access/projects).
3. **Automatisez les vérifications répétées** avec [SmartBatch](https://ai.verifik.co/smart-reports/batch).
4. **Transformez les résultats en décision** avec [SmartReports Builder](https://ai.verifik.co/smart-reports/builder), les scores de vérification et les [webhooks SmartMonitor](https://ai.verifik.co/smart-monitor/webhooks).
5. **Intégrez le tout** via REST, les parcours hébergés, les SDK ou MCP.

:::tip Choisissez un point de départ
Pour inscrire une personne ou une entreprise, commencez par [SmartEnroll](/verifik-fr/smartenroll). Pour connecter des utilisateurs, commencez par [SmartAccess](/verifik-fr/smartaccess). Pour intégrer par le code, commencez par la [référence de l'API](/verifik-fr/api-reference/overview) ou [SmartCheck](/verifik-fr/smartcheck).
:::