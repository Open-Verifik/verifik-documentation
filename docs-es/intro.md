---
id: intro
title: "Inicio | Verifik - Soluciones de verificación de identidad y KYC"
description: "Verifik ofrece verificación de identidad sin código: KYC/KYB, autenticación biométrica, reconocimiento facial y consulta de bases de datos. Registro de usuarios rápido y seguro por API o con interfaz lista."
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

# Bienvenido a Verifik

Verifik es una sola plataforma para verificar identidades, empresas y vehículos, con biometría, antecedentes, autenticación y reportes. Empieza sin código en el portal Smart-Agent, integra un flujo de verificación alojado, llama a las API REST directamente o conecta Verifik a tu agente de código con MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>¿Estás creando una integración?</strong>
    <span>Empieza por el catálogo de API y completa la primera solicitud por REST o MCP.</span>
  </div>
  <a href="/verifik-es/ai/mcp">Empezar con IA / MCP <span aria-hidden="true">→</span></a>
</div>

## Elige lo que necesitas

Usa los productos guiados cuando quieras una experiencia ya configurada. Usa la API y MCP cuando necesites integrar Verifik en tu propio producto.

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Descubre"
      icon={<ScanSearch />}
      title="SmartCheck"
      description="Busca en el catálogo de identidad, KYB, vehículos, profesionales y antecedentes de Verifik. Ejecuta una fuente a la vez, revisa el resultado y prueba los parámetros de la API."
      link="/verifik-es/verificacion-inteligente"
      cta="Explorar SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Registra"
      icon={<ShieldCheck />}
      title="SmartEnroll"
      description="Crea un registro KYC con tu marca: captura de documentos, OCR, prueba de vida de documentos, biometría facial, validación en bases de datos, antecedentes y flujos de revisión."
      link="/verifik-es/smartenroll"
      cta="Explorar SmartEnroll"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Autentica"
      icon={<KeyRound />}
      title="SmartAccess"
      description="Crea un inicio de sesión sin contraseña con OTP por correo y teléfono, passkeys, enlaces mágicos, MFA con TOTP, autenticación facial, OIDC, sesiones y webhooks firmados."
      link="/verifik-es/acceso-inteligente"
      cta="Explorar SmartAccess"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Extrae"
      icon={<ScanLine />}
      title="SmartScan"
      description="Captura y extrae datos de documentos con OCR, escaneo con prompts, flujos con agentes, códigos de barras y campos estructurados listos para verificar."
      link="/verifik-es/escaneo-inteligente"
      cta="Explorar SmartScan"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Automatiza"
      icon={<Layers3 />}
      title="SmartBatch"
      description="Ejecuta muchas consultas del catálogo desde un archivo o la API, encadena pasos de verificación dependientes, procesa de forma asíncrona y controla el avance y el costo por fila."
      link="/verifik-es/smart-batch"
      cta="Explorar SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Decide"
      icon={<FileChartColumn />}
      title="SmartReports"
      description="Convierte verificaciones de varias fuentes en expedientes HTML/PDF con puntaje, plantillas reutilizables, puntajes de verificación, webhooks, envío por correo y API sin interfaz."
      link="/verifik-es/smart-reports"
      cta="Explorar SmartReports"
    />
  </div>
</div>

## API antifraude y biométricas

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Verifica la autenticidad"
      icon={<FileCheck2 />}
      title="Prueba de vida de documentos"
      description="Detecta fotos de pantallas, copias impresas, cambios de retrato y ediciones digitales en una sola llamada a la API, con umbrales configurables y reportes forenses opcionales."
      link="/verifik-es/resources/vivacidad-documentos"
      cta="Explorar prueba de vida de documentos"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Verifica la presencia"
      icon={<ScanFace />}
      title="Biometría y prueba de vida facial"
      description="Usa prueba de vida facial pasiva iBeta Nivel 2, comparación facial 1:1, búsqueda facial 1:N y pruebas HumanAuthn de conocimiento cero."
      link="/verifik-es/biometrics"
      cta="Explorar las API biométricas"
    />
  </div>
</div>

## Herramientas para desarrolladores

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Crea tu propio flujo"
      icon={<Braces />}
      title="Referencia de la API REST"
      description="Explora los flujos alojados, más de 240 endpoints por país documentados, la orquestación con SmartBatch y SmartReports, las API de administración y un prompt de integración listo para IA."
      link="/verifik-es/api-reference/overview"
      cta="Explorar la referencia de la API"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Crea con un agente"
      icon={<Bot />}
      title="MCP y agentes de IA"
      description="Dale a Claude, Cursor, VS Code y otros clientes MCP un catálogo en vivo, limitado a tu cuenta, para consultar los esquemas de forma segura antes de cualquier llamada que consuma créditos."
      link="/verifik-es/ai/mcp"
      cta="Conectar Verifik MCP"
    />
  </div>
</div>

## Cómo encajan los productos

1. **Descubre y prueba** una fuente de identidad, empresa, vehículo o antecedentes en [SmartCheck Playground](https://ai.verifik.co/postman) (o administra tus claves en [API Keys](https://ai.verifik.co/settings/api-key)).
2. **Captura el recorrido del usuario** con [SmartEnroll](https://ai.verifik.co/smart-enroll/projects), [SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) o [SmartAccess](https://ai.verifik.co/smart-access/projects).
3. **Automatiza las verificaciones repetidas** con [SmartBatch](https://ai.verifik.co/smart-reports/batch).
4. **Convierte los resultados en una decisión** con [SmartReports Builder](https://ai.verifik.co/smart-reports/builder), puntajes de verificación y [webhooks de SmartMonitor](https://ai.verifik.co/smart-monitor/webhooks).
5. **Integra todo** por REST, flujos alojados, SDK o MCP.

:::tip Elige por dónde empezar
Si vas a registrar a una persona o empresa, empieza con [SmartEnroll](/verifik-es/smartenroll). Si tus usuarios van a iniciar sesión, empieza con [SmartAccess](/verifik-es/acceso-inteligente). Si vas a integrar por código, empieza en la [referencia de la API](/verifik-es/api-reference/overview) o en [SmartCheck](/verifik-es/verificacion-inteligente).
:::