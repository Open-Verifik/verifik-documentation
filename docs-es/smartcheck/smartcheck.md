---
id: verificacion-inteligente
title: "SmartCheck"
description: "Busca y prueba la cobertura actual de Verifik para identidad, empresas, vehículos, licencias, antecedentes y registros especializados."
slug: /verificacion-inteligente
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**SmartCheck es el catálogo de verificación de Verifik.** Busca una fuente oficial, consulta los campos requeridos, prueba el endpoint en Smart-Agent y usa el mismo servicio desde REST, SmartBatch, SmartReports o MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Prueba el catálogo</strong>
    <span>Abre el SmartCheck API Playground, selecciona un endpoint y pruébalo con credenciales de tu cuenta.</span>
  </div>
  <a href="https://ai.verifik.co/postman" target="_blank" rel="noreferrer">Abrir SmartCheck <span aria-hidden="true">→</span></a>
</div>

## Un catálogo, cuatro formas de usarlo

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Explora"
      title="SmartCheck"
      description="Busca, filtra, prueba y revisa APIs de verificación individuales en el SmartCheck API Playground."
      link="https://ai.verifik.co/postman"
      cta="Abrir SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Automatiza"
      title="API REST"
      description="Explora los flujos alojados, más de 240 endpoints por país documentados, SmartBatch y las API de administración."
      link="/verifik-es/api-reference/overview"
      cta="Ver la referencia de la API"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Escala"
      title="SmartBatch"
      description="Ejecuta verificaciones repetidas desde un archivo o la API, encadena consultas dependientes y procesa de forma asíncrona."
      link="/verifik-es/smart-batch"
      cta="Explorar SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Conecta un agente"
      title="Verifik MCP"
      description="Permite que Claude, Cursor, VS Code y otros clientes MCP descubran de forma segura los endpoints de tu cuenta."
      link="/verifik-es/ai/mcp"
      cta="Conectar MCP"
    />
  </div>
</div>

<SmartCheckCatalog />

## Qué cubre SmartCheck

- **Identidad:** documentos nacionales, documentos de residentes extranjeros, identificadores tributarios, licencias profesionales y registros de personal de salud.
- **Empresas:** registros mercantiles, identificadores tributarios, insolvencia, sanciones y consultas sobre beneficiarios finales.
- **Vehículos:** matrícula, placa, VIN, seguro, revisión técnica, robo y registros de transporte.
- **Antecedentes:** antecedentes penales, PEP, sanciones, listas de vigilancia, policía, tribunales y fuentes de cumplimiento.
- **Registros especializados:** consultas legales, de votación, salud, finanzas, conductores, certificados y comunicación.

## Cómo usar un endpoint del catálogo

1. Elige un país y un tipo de verificación.
2. Abre la guía del endpoint y revisa el tipo de documento y los campos requeridos.
3. Crea o reutiliza un token en [Smart-Agent, Settings → API Keys](https://ai.verifik.co/settings/api-key).
4. Ejecuta la verificación de forma interactiva en el [SmartCheck API Playground](https://ai.verifik.co/postman) o en [SmartCheck AI Chat](https://ai.verifik.co/chat).
5. Usa la ruta REST documentada desde tu backend o conecta MCP para explorar con ayuda de un agente.
6. Antes de pasar a producción, revisa la estructura de la respuesta, los errores, los datos de precio y los límites de cada fuente.

:::tip Catálogo siempre al día
La tabla de cobertura se genera al compilar la documentación a partir del menú principal. Los nuevos endpoints por país aparecen aquí automáticamente.
:::
