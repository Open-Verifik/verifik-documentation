# Visão geral da API da Verifik

> Visão geral completa da API REST da Verifik — fluxos hospedados SmartEnroll e SmartAccess, mais de 240 APIs independentes, SmartBatch, SmartReports e APIs de gestão.
> Canonical docs: https://docs.verifik.co/verifik-pt/api-reference/overview/

> **INFO: Descoberta para IA e agentes**
Acesse o índice completo da documentação em [`/llms.txt`](https://docs.verifik.co/llms.txt) ou conecte um agente via [Verifik MCP](/verifik-pt/ai/mcp) (`https://mcp.verifik.co/mcp`) para consultar esquemas e custos em créditos antes de chamadas pagas.

A API REST da Verifik pode ser integrada de **quatro maneiras**: **Fluxos Hospedados** para onboarding KYC e autenticação com UI pronta, **APIs Independentes** para validar documentos, rostos, pessoas, empresas, veículos ou listas em uma chamada servidor a servidor, **SmartBatch e SmartReports** para encadear consultas e gerar dossiês PDF pontuados, e **APIs de Gestão** para configurar projetos, webhooks, centros de custo, créditos e exclusão LGPD/GDPR.

Todas usam o mesmo token Bearer (`Authorization: Bearer

    }
      title="APIs Independentes"
      description="Acesse mais de 240 fontes oficiais por país, além de Document Liveness, Biometria iBeta Nível 2 e SmartScan OCR."
      link="#apis-independentes"
      cta="Explorar APIs independentes"
    />

    }
      title="SmartBatch e SmartReports"
      description="Encadeie etapas do catálogo, execute filas em async.verifik.co e gere relatórios HTML/PDF."
      link="#orquestracao-e-relatorios"
      cta="Explorar lotes e relatórios"
    />

    }
      title="Gestão, Faturamento e Privacidade"
      description="Gerencie Projetos, Fluxos, Webhooks, Centros de Custo, Uso/Créditos e exclusão LGPD/GDPR."
      link="#gestao-faturamento-e-privacidade"
      cta="Explorar APIs de gestão"
    />

---

## URLs Base, Autenticação e Envelope

| Superfície | URL Base | Cabeçalho Auth | Uso |
| :--- | :--- | :--- | :--- |
| **API REST Principal** | `https://api.verifik.co` | `Authorization: Bearer ` | Fluxos hospedados, consultas por país, biometria, OCR, gestão, créditos e uso |
| **Gateway de Fila Assíncrona** | `https://async.verifik.co` | `Authorization: Bearer ` | Envie `type=queue` em rotas do catálogo para enfileirar e receber HTTP `202` |
| **Proxy Smart-Agent e Relatórios** | `https://ai.verifik.co` | `Authorization: Bearer ` | Mesmas rotas `/v2/smart-reports/*` e `/v2/smart-batches/*` com JWT do cliente |
| **Servidor MCP do Catálogo** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | Descoberta de esquemas por conta (`verifik_list_catalog`, `verifik_get_feature`) |

Cabeçalho opcional de centro de custo: `x-cost-center: ` ([Centros de custo](/verifik-pt/resources/cost-centers)).

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| Status | Significado | Causa comum |
| :--- | :--- | :--- |
| `200` | Sucesso | Verificação síncrona concluída ou recurso retornado |
| `202` | Aceito | Requisição enfileirada (`type=queue`) ou lote/relatório iniciado |
| `401` | Não autorizado | Token Bearer ausente, expirado ou inválido |
| `403` | Proibido | Permissão ausente, restrição de política ou código OTP inválido |
| `404` | Não encontrado | Registro inexistente na fonte oficial ou ID não encontrado |
| `409` | Conflito | Parâmetro obrigatório ausente, registro duplicado ou limite síncrono excedido |
| `429` | Muitas requisições | Limite de taxa ou cooldown de reenvio OTP atingido (`Retry-After`) |
| `504` | Tempo esgotado | A fonte governamental externa demorou para responder |

---

## Fluxos Hospedados (SmartEnroll e SmartAccess) {#fluxos-hospedados}

1. **Criar inscrição** — Chame `POST /v2/app-registrations` com `project`, `projectFlow` e contato (`email` ou `phone` + `countryCode`).
2. **Apresentar UI** — Redirecione para `data.link` (validade 120 min) ou use [SmartEnroll Self-Hosted](/verifik-pt/smart-enroll-self-hosted).
3. **Retomar sem duplicar** — Chame `POST /v2/app-registrations/{id}/resend-link` (novo link de 30 min) em vez de recriar (`409`).
4. **Ler resultados** — Receba [Webhooks](/verifik-pt/resources/webhooks) ou chame `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation`.

| Endpoint | Método | Finalidade |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-pt/resources/app-registrations/create-an-app-registration) | `POST` | Criar um App Registration e gerar link SmartEnroll |
| [`/v2/app-registrations/{id}`](/verifik-pt/resources/app-registrations/retrieve-an-app-registration) | `GET` | Consultar status e pontuações (`compareFaceVerification`, `documentValidation`) |
| [`/v2/app-registrations`](/verifik-pt/resources/app-registrations/list-all-app-registrations) | `GET` | Listar e filtrar inscrições |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-pt/resources/app-registrations/resend-an-app-registration-link) | `POST` | Gerar novo link de continuação de 30 minutos |
| [`/v2/app-registrations/{id}/sync`](/verifik-pt/resources/app-registrations/sync-app-registration-status) | `PUT` | Sincronizar status da inscrição |
| [`/v3/auth/step-up`](/verifik-pt/access/step-up-authentication) | `POST` | Criar desafio AAL2 (Passkey/TOTP) com prova ES256 JWKS |

---

## APIs Independentes (Servidor a Servidor) {#apis-independentes}

| Domínio | Endpoints principais | Função |
| :--- | :--- | :--- |
| **Document Liveness** | [`POST /v2/document-liveness`](/verifik-pt/resources/create-a-document-liveness) | Detecta foto de tela, cópia impressa, troca de retrato e edição digital com relatório forense opcional |
| **Biometria e Rosto** | [`POST /v2/face-recognition/liveness`](/verifik-pt/biometrics/liveness) [`POST /v2/face-recognition/compare`](/verifik-pt/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-pt/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/verifik-pt/biometrics/search) | Prova de vida iBeta Nível 2, comparação 1:1, busca 1:N e provas ZK [HumanAuthn](/verifik-pt/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-pt/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/verifik-pt/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-pt/ocr-engines/scan-prompt) | Extração estruturada de documentos, leitura frente/verso e extração por prompt |
| **Comunicação OTP** | [`POST /v2/communication/email`](/verifik-pt/communication/email-otp) [`POST /v2/communication/sms`](/verifik-pt/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-pt/communication/whatsapp) | Envio de códigos OTP por E-mail, SMS e WhatsApp |

### Catálogo por País (240+ fontes)

| Produto | Cobertura | Explorar |
| :--- | :--- | :--- |
| **Identidade** | Documentos nacionais, CE/PPT/PEP, registro civil, licenças profissionais, IP e telefone | [Guia eKYC](/verifik-pt/identity/ekyc-identity-verification-guide) · [Colômbia ID](/verifik-pt/identity/colombia) |
| **Empresas (KYB)** | Juntas comerciais, DIAN, RUES, VIES UE, SIRENE, Companies House e GLEIF LEI | [Guia KYB](/verifik-pt/business-validation/kyb-business-verification-guide) · [RUES v3](/verifik-pt/business-validation/rues-complete-v3) |
| **Veículos** | Registro, placa, VIN, SOAT, inspeções técnicas, multas e recalls | [Guia de Veículos](/verifik-pt/vehicle-validation/vehicle-data-verification-guide) |
| **Carteira de Motorista** | RUNT Colômbia (Premium/Básica), Chile, Peru, Ontário, Flórida e Kansas | [Carteira de Motorista](/verifik-pt/driver-validation) |
| **Antecedentes e Sanções** | Antecedentes criminais, polícia, PEP por país, OFAC, ONU, Interpol, Europol e 100+ listas | [Antecedentes](/verifik-pt/background-check) |
| **Saúde** | SISA (AR), CRM (BR), RNPI (CL), RETHUS/ADRES/RUAF (CO), México, MINSA (PA) e HHS OIG | [Saúde](/verifik-pt/health) |
| **Registros Eleitorais** | Locais de votação na Colômbia e EPIC na Índia | [Registros Eleitorais](/verifik-pt/voting-records) · [Catálogo SmartCheck](/verifik-pt/smartcheck) |

---

## Orquestração e Relatórios (SmartBatch e SmartReports) {#orquestracao-e-relatorios}

| Recurso | Endpoints principais | Quando usar |
| :--- | :--- | :--- |
| **Relatório Headless completo** | [`POST /v2/smart-reports/run`](/verifik-pt/smart-reports/run-a-smart-report) | Executa preset (`systemKey`), calcula `verificationScore`, gera HTML/PDF e dispara webhooks (`sync <= 5`, `async > 5`) |
| **Presets e Configurações** | `GET /v2/smart-batch-presets` · `POST /v2/batch-configurations` | Inspecione esquemas e `estimatedCreditsPerRow` gratuitamente ([SmartReports](/verifik-pt/smart-reports)) |
| **Fila Assíncrona** | `https://async.verifik.co/v2/...?type=queue` | Enfileire consultas lentas (`202 Accepted`) e receba por webhook ([Fila Async](/verifik-pt/smart-batch/async-queue)) |
| **Lotes em massa** | `POST /v2/smart-batches` · `POST /v2/smart-batches/from-file` | Até 20.000 linhas encadeadas (`{{results.N.*}}`) ([SmartBatch](/verifik-pt/smart-batch)) |

---

## Gestão, Faturamento e Privacidade {#gestao-faturamento-e-privacidade}

| Recurso | Endpoints principais | Guia |
| :--- | :--- | :--- |
| **Projetos e Fluxos** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [Criar Projeto](/verifik-pt/resources/projects/projects-create) · [Atualizar Fluxo](/verifik-pt/resources/project-flows/project-flows-update) |
| **Webhooks** | `POST /v2/webhooks` | [Webhooks](/verifik-pt/resources/webhooks) · [Criar Webhook](/verifik-pt/resources/create-a-webhook) |
| **Créditos e Conta** | `GET /v2/clients/me` · `GET /v2/credits` | [Informações da Conta](/verifik-pt/clients/account-information) · [Créditos](/verifik-pt/resources/list-all-credit-records) |
| **Uso e Centros de Custo** | `GET /v2/usage` (gratuito, 60 req/min) · `POST /v2/cost-centers` | [API de Uso](/verifik-pt/resources/usage) · [Centros de Custo](/verifik-pt/resources/cost-centers) |
| **Equipes e Acesso** | Subequipes, isolamento por país e permissões | [Equipes e Acesso](/verifik-pt/team-and-access/overview-and-roles) |
| **Retenção e Exclusão** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` | [Retenção de Dados](/verifik-pt/resources/data-retention/data-retention-overview) |

---

## Comparação e Arquitetura Híbrida

| | Fluxos Hospedados (`SmartEnroll` / `SmartAccess`) | APIs Independentes | `SmartBatch` e `SmartReports` |
| :--- | :--- | :--- | :--- |
| **Esforço de integração** | Baixo — link + webhook | Baixo–Médio — chamada HTTP direta | Baixo–Médio — preset ou configuração |
| **Interface final** | Sim — UI hospedada ou self-hosted | Não — servidor a servidor | Não — backend / portal |
| **Consultas encadeadas** | Sim — configuradas no Project Flow | Uma fonte por requisição | Sim — cadeia (`{{results.N.*}}`) + score + PDF |
| **Execução** | Assíncrona (fluxo do usuário + webhook) | Síncrona (ou `202` em `async.verifik.co`) | Síncrona (`<= 5` linhas) ou Assíncrona (`> 5`) |

**Posso usar todos juntos?** Sim: use **SmartEnroll** no cadastro do usuário, **Document Liveness** e **Face Search (1:N)** contra fraudes e duplicidades, **SmartReports** para dossiês em PDF e **Data Retention + Usage API** para conformidade e controle financeiro.

> **NOTE: Autenticação dedicada**
Login sem senha, OIDC/JWKS, Passkeys, Magic Links e Step-Up estão documentados em [Access API](/verifik-pt/access).

---

## Primeiros Passos

    }
      title="Autenticação e Tokens"
      description="Obtenha seu JWT Bearer por e-mail/telefone ou gere chaves no Smart-Agent."
      link="/verifik-pt/authentication/api-key-access-via-email"
      cta="Obter token"
    />

    }
      title="Catálogo SmartCheck"
      description="Filtre 51 países e mais de 240 endpoints para identidade, KYB, veículos e sanções."
      link="/verifik-pt/smartcheck"
      cta="Explorar SmartCheck"
    />

    }
      title="Configurar Webhooks"
      description="Receba eventos assinados HMAC em tempo real do SmartEnroll, SmartBatch e SmartAccess."
      link="/verifik-pt/resources/webhooks"
      cta="Configurar webhooks"
    />

    }
      title="Conectar IA e MCP"
      description="Permita que Cursor, Claude ou VS Code inspecionem esquemas e créditos via MCP."
      link="/verifik-pt/ai/mcp"
      cta="Conectar MCP"
    />
