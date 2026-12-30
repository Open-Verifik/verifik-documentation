---
id: smartcheck
title: "SmartCheck"
description: "Pesquise e teste o catálogo atual da Verifik por país: identidade, empresas, veículos, motoristas, antecedentes, jurídico, saúde e votação."
slug: /smartcheck
---

import SmartCheckCatalog from '@site/src/components/SmartCheckCatalog';
import { Card } from '@site/src/components/Card';

# SmartCheck

**O SmartCheck é o catálogo de verificação da Verifik.** Pesquise uma fonte oficial, consulte os campos obrigatórios, teste o endpoint no Smart-Agent e use o mesmo serviço por REST, SmartBatch, SmartReports ou MCP.

<div className="docs-intro-highlight">
  <div>
    <strong>Experimente o catálogo</strong>
    <span>Abra o SmartCheck API Playground, escolha um endpoint e teste com as credenciais da sua conta.</span>
  </div>
  <a href="https://ai.verifik.co/postman" target="_blank" rel="noreferrer">Abrir o SmartCheck <span aria-hidden="true">→</span></a>
</div>

## Um catálogo, quatro formas de usar

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Explorar"
      title="SmartCheck"
      description="Pesquise, filtre, teste e examine cada API de verificação no SmartCheck API Playground."
      link="https://ai.verifik.co/postman"
      cta="Abrir o SmartCheck"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Automatize"
      title="API REST"
      description="Explore os fluxos hospedados, mais de 240 endpoints por país documentados, o SmartBatch e as APIs de gestão."
      link="/verifik-pt/api-reference/overview"
      cta="Ver a referência da API"
    />
  </div>
</div>

<div className="row">
  <div className="col col--6">
    <Card
      eyebrow="Ganhe escala"
      title="SmartBatch"
      description="Execute verificações repetidas a partir de um arquivo ou da API, encadeie consultas dependentes e processe de forma assíncrona."
      link="/verifik-pt/smart-batch"
      cta="Explorar SmartBatch"
    />
  </div>
  <div className="col col--6">
    <Card
      eyebrow="Conecte um agente"
      title="MCP da Verifik"
      description="Permita que Claude, Cursor, VS Code e outros clientes MCP descubram com segurança os endpoints da sua conta."
      link="/verifik-pt/ai/mcp"
      cta="Conectar MCP"
    />
  </div>
</div>

<SmartCheckCatalog />

## O que o SmartCheck cobre

- **Identidade:** documentos nacionais, documentos de residentes estrangeiros, identificadores fiscais, licenças profissionais e registros de profissionais de saúde.
- **Empresas:** registros comerciais, identificadores fiscais, insolvência, sanções e consultas sobre beneficiários finais.
- **Veículos:** registro, placa, VIN, seguro, inspeção técnica, veículos roubados e registros de transporte.
- **Antecedentes:** antecedentes criminais, PEP, sanções, listas de observação, polícia, tribunais e fontes de conformidade.
- **Registros especializados:** consultas jurídicas, de votação, saúde, finanças, motoristas, certificados e comunicação.

## Como usar um endpoint do catálogo

1. Escolha um país e um tipo de verificação.
2. Abra o guia do endpoint e confira o tipo de documento e os campos obrigatórios.
3. Crie ou reutilize um token em [Smart-Agent, Settings → API Keys](https://ai.verifik.co/settings/api-key).
4. Execute a verificação de forma interativa no [SmartCheck API Playground](https://ai.verifik.co/postman) ou no [SmartCheck AI Chat](https://ai.verifik.co/chat).
5. Use a rota REST documentada no seu backend ou conecte o MCP para explorar com a ajuda de um agente.
6. Antes de ir para produção, confira a estrutura da resposta, os erros, os dados de preço e os limites de cada fonte.

:::tip Catálogo sempre atualizado
A grade de cobertura é gerada na compilação da documentação a partir do menu principal. Novos endpoints por país aparecem aqui automaticamente.
:::
