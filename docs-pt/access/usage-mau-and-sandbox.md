---
id: usage-mau-and-sandbox
title: Medição de MAU e modo Sandbox
description: Acompanhe Usuários Ativos Mensais (MAU) deduplicados, consumo de adicionais biométricos/step-up e como funciona o modo sandbox em api.verifik.co
slug: /access/usage-mau-and-sandbox
---

# Medição de MAU e modo Sandbox

O SmartAccess contabiliza o uso por meio de um motor escalável e deduplicado de **Usuários Ativos Mensais (MAU)** indexado por `AuthUser._id` em cada mês UTC (`YYYY-MM`). A Seção 2 explica o que o modo sandbox faz — e o que não faz — em `https://api.verifik.co`.

---

## 1. Medição deduplicada de MAU

- **Zero contagem duplicada:** Quer o usuário final entre por OTP de e-mail, OTP de telefone, Magic Link, Passkey FIDO2, OIDC, Prova de Vida Facial ou HumanID Zero-Knowledge no mesmo mês de faturamento, ele é contabilizado como **1 único MAU** (`AuthActiveUserPeriod`).
- **Rastreamento de MAU recorrente:** O SmartAccess monitora separadamente o **MAU recorrente** (`Returning MAU` — usuários que retornam em um dia de calendário UTC posterior ao da criação da conta) junto do total de MAUs únicos.
- **Contadores adicionais de biometria e Step-Up:** Autenticações por Prova de Vida Facial / HumanID e provas de Step-Up GA são medidas com transparência em `live.biometricAddOnUses` e `live.stepUpCompleted`.

### Consultar resumo de uso

```http
GET https://api.verifik.co/v3/auth/usage?project=YOUR_PROJECT_ID&period=2026-11
Authorization: Bearer <OPERATOR_JWT>
```

**Resposta:**

```json
{
  "data": {
    "period": "2026-11",
    "projectId": "YOUR_PROJECT_ID",
    "sandboxMode": false,
    "plan": {
      "name": "SmartAccess Free Tier (50k MAU)",
      "code": "smart_access_mau_free",
      "billingModel": "mau",
      "mauIncluded": 50000,
      "mauOveragePrice": 0.015,
      "biometricStepUpPrice": 0.07
    },
    "live": {
      "totalLogins": 42,
      "uniqueMau": 18,
      "returningMau": 11,
      "stepUpCompleted": 5,
      "biometricAddOnUses": 2,
      "overageMau": 0,
      "mauUtilizationPct": 0.04,
      "estimatedOverageUsd": 0.14
    },
    "humanId": {
      "activeUsers": 3,
      "checks": 0,
      "amount": 0.6
    },
    "sandbox": {
      "totalLogins": 14,
      "stepUpCompleted": 3,
      "biometricAddOnUses": 0
    }
  }
}
```

`humanId` informa o HumanID cobrado pelos logins do SmartAccess no período: `activeUsers` cobrados por usuário ativo, `checks` cobrados um a um e `amount` em créditos. Os três são `0` quando nada foi cobrado.

---

## 2. Modo Sandbox

### Logins do SmartAccess e Projetos Demo (`project.demoMode`)

Em `https://api.verifik.co`, logins do SmartAccess e provas Step-Up sempre entregam códigos e links reais e contam como MAU em produção. A alternância de modo sandbox do SmartAccess (`POST /v3/auth/usage/sandbox-mode`) não está disponível na API pública: ela retorna `403 sandbox_mode_not_available_in_production`. Espere que os contadores `sandbox.*` na resposta de uso acima permaneçam em `0`.

> **Projetos Demo e Provas Step-Up `sandbox: true`:** Projetos configurados com `project.demoMode: true` em produção emitem **`sandbox: true`** em desafios Step-Up, JWTs de prova, respostas `verify` e payloads de webhook `auth.step_up_completed`, e **ignoram a correspondência facial ao vivo e a validade de KYC**. Backends em produção devem exigir **`sandbox !== true`** (usando o padrão fail-closed `allowSandbox: false` em `@verifik/access` e `@verifik/access-nextjs`) para que provas de demo/sandbox nunca sejam aceitas em ações reais de produção.

### APIs de verificação

Para testar APIs de verificação sem consumir créditos, ative o **modo sandbox** da sua conta em `https://api.verifik.co`. Não existe um host separado.

- O modo sandbox corresponde à flag `sandboxMode` nas configurações da sua conta (`/v2/client-settings`). Apenas o titular da conta ou um membro da equipe autorizado a gerenciar chaves de API pode alterá-la. Seu token atual passa a respeitar a flag já na requisição seguinte.
- Enquanto estiver ativo, endpoints com suporte a sandbox retornam dados sintéticos em vez de consultar a fonte oficial, e **nenhum crédito é descontado**. OCR Scan Studio, Scan Pro e Scan Agent são a exceção e continuam sendo cobrados normalmente.
- Números de documento de teste: `10000001` a `10000010` retornam pessoas sintéticas fixas (por exemplo, `10000001` retorna MARIA ELENA LOPEZ GARCIA no endpoint de cédula da Colômbia). `90040401` retorna `404 Record not found.` e `90050001` retorna `500 Server error.`. Alguns endpoints listam seus próprios valores de teste na respectiva página.
- Desative o modo sandbox antes de ir para produção. Requisições em produção consultam as fontes oficiais e são faturadas.
