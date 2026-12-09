---
id: verificacion-inteligente
title: SmartCheck
description: Busca y prueba la cobertura actual de Verifik para identidad, empresas, vehículos, licencias, antecedentes y registros especializados.
slug: /verificacion-inteligente
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**SmartCheck es el catálogo de verificación de Verifik.** Busca una fuente oficial, consulta los campos requeridos, prueba el endpoint en Smart-Agent y usa el mismo servicio desde REST, SmartBatch, SmartReports o MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Prueba el catálogo</strong>
    <span>Abre Smart-Agent, selecciona un endpoint y pruébalo con credenciales de tu cuenta.</span>
  </div>
  <a href="https://ai.verifik.co/postman">Abrir SmartCheck <span aria-hidden="true">→</span></a>
</div>

## Un catálogo, cuatro formas de integrarlo

<div className="row">
  <div className="col col--6">
    <Card eyebrow="Explora" title="SmartCheck" description="Busca, filtra y prueba APIs de verificación individuales en Smart-Agent." link="https://ai.verifik.co/postman" cta="Abrir SmartCheck" />
  </div>
  <div className="col col--6">
    <Card eyebrow="Integra" title="API REST" description="Explora Flujos Alojados, 240+ endpoints documentados por país, SmartBatch y gestión." link="/verifik-es/api-reference/overview" cta="Ver Referencia API" />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card eyebrow="Escala" title="SmartBatch" description="Ejecuta verificaciones repetidas por archivo o API y procesa lotes de forma asíncrona." link="/verifik-es/smart-batch" cta="Explorar SmartBatch" />
  </div>
  <div className="col col--6">
    <Card eyebrow="Conecta un agente" title="Verifik MCP" description="Permite que Claude, Cursor, VS Code y otros clientes MCP descubran endpoints de forma segura." link="/verifik-es/ai/mcp" cta="Conectar MCP" />
  </div>
</div>

<SmartCheckCatalog />

## Qué cubre SmartCheck

- **Identidad:** documentos nacionales, extranjeros, tributarios, licencias profesionales y registros de salud.
- **Empresas:** registros mercantiles, identificadores tributarios, insolvencia, sanciones y estructuras legales.
- **Vehículos:** matrícula, placa, VIN, seguro, revisión técnica, robo y transporte.
- **Antecedentes:** registros policiales, PEP, sanciones, listas restrictivas y cumplimiento.
- **Registros especializados:** legales, votación, salud, finanzas, licencias y certificados.

:::tip Catálogo sincronizado
La matriz se regenera durante el build desde la navegación canónica. Las nuevas páginas documentadas aparecen automáticamente y no dependen de imágenes o tarjetas manuales.
:::
