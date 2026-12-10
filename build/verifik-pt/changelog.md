# Changelog da API e MCP

> Linha do tempo de lançamentos das APIs Verifik, Document Liveness, Biometria, SmartReports, SmartAccess OIDC/Passkeys, Verifik MCP e cobertura global por país.

> Canonical docs: https://docs.verifik.co/verifik-pt/changelog/
const palettes = {
    api: { accent: "#3b82f6", bg: "rgba(59, 130, 246, 0.14)", border: "rgba(59, 130, 246, 0.34)" },
    biometrics: { accent: "#10b981", bg: "rgba(16, 185, 129, 0.14)", border: "rgba(16, 185, 129, 0.34)" },
    liveness: { accent: "#8b5cf6", bg: "rgba(139, 92, 246, 0.15)", border: "rgba(139, 92, 246, 0.36)" },
    mcp: { accent: "#f59e0b", bg: "rgba(245, 158, 11, 0.14)", border: "rgba(245, 158, 11, 0.36)" },
    coverage: { accent: "#0ea5e9", bg: "rgba(14, 165, 233, 0.14)", border: "rgba(14, 165, 233, 0.34)" },
  };
  const p = palettes[kind] || palettes.api;
  return (

      {children}

  );
};

# Changelog da API e MCP

Acompanhe novos endpoints de verificação, evoluções em antifraude biométrico, orquestração SmartReports e ferramentas para agentes de IA lançadas na plataforma Verifik.

As datas correspondem à primeira publicação de cada página nesta documentação.

---

## Dezembro 2026 — Docs nativos para agentes, Skills e laboratório interativo

MCP
Document Liveness
API

- **Infraestrutura de documentação nativa para IA**: Publicação de [`skill.md`](/skill.md), [`llms.txt`](/llms.txt), [`openapi.json`](/openapi.json) e [Agent Skills](/verifik-pt/ai/skills/) modulares para agentes consumirem espelhos Markdown limpos e esquemas exatos sem ruído HTML.
- **Simulador interativo de Document Liveness**: Adicionamos o [Laboratório de calibração Document Liveness](/verifik-pt/demos/) no navegador para testar limiares `SOFT` / `REGULAR` / `HARD` e laudos forenses IA antes de chamadas em produção.
- **Prompts MCP por país**: Botões de cópia rápida de prompts MCP por país em 51 países e 2 escopos regionais/globais no [SmartCheck](/verifik-pt/smartcheck/).

---

## Dezembro 2026 — Document Liveness v2 e laudo forense por IA

Document Liveness
Biometria
API

- **Quatro pipelines antifraude independentes**: `POST /v2/document-liveness` (documentado desde novembro de 2025) cobre **foto de tela**, **cópia impressa**, **substituição de retrato** e **manipulação digital** em uma única requisição ([Criar validação Document Liveness](/verifik-pt/resources/create-a-document-liveness/)).
- **Calibração por pipeline (`SOFT` / `REGULAR` / `HARD`)**: Configure limiares independentes (`0.35` / `0.50` / `0.70`) por checagem e controles de aviso de recorte e escala de cinza (`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`).
- **`includeForensicReport` opcional**: Ative o objeto estruturado `forensicAnalysis` (`summary`, `suspiciousRegions`, `visualIndicators`, `recommendation`) sem cobrança adicional; você paga os pipelines que ativa.
- **Créditos devolvidos se a fonte não responde**: se a Verifik não consegue consultar a fonte principal (erros de validação, `503`, timeouts), os créditos são devolvidos e a chamada custa `$0`. Depois que a verificação é solicitada à fonte, os créditos são cobrados.

---

## Dezembro 2026 — Servidor MCP público (`mcp.verifik.co`) e `@verifik/mcp`

MCP
API

- **MCP Streamable HTTP hospedado**: Lançamento de `https://mcp.verifik.co/mcp` com isolamento de token Bearer por requisição para Claude Code, Cursor, VS Code e clientes MCP customizados ([Guia IA e MCP](/verifik-pt/ai/mcp/)).
- **Pacote stdio local (`@verifik/mcp`)**: Execute `npx -y @verifik/mcp` localmente com descoberta automática de catálogo na inicialização.
- **Ferramentas gratuitas de descoberta**: Introdução de `verifik_list_catalog` e `verifik_get_feature` para que agentes inspecionem parâmetros, tipos de documento e custos em créditos antes de solicitar aprovação humana.

---

## Dezembro 2026 — Expansão para 51 países

Cobertura por país

- **Marco de cobertura global e LATAM**: Expansão da documentação para **51 países e territórios** mais **2 escopos regionais/globais (LATAM e Global)** com **240+ páginas de verificação** em Identidade, Empresas (KYB), Veículos, Condutores, Antecedentes, Saúde, Jurídico e Eleitoral ([Catálogo SmartCheck](/verifik-pt/smartcheck/)).

---

## Novembro 2026 — Provedor OIDC SmartAccess, Passkeys FIDO2 e MFA TOTP

API
Biometria

- **OAuth 2.0 / OIDC padrão**: Adição de `/.well-known/openid-configuration`, JWKS ES256 rotativo (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) e rotação de refresh tokens ([OIDC e JWKS](/verifik-pt/access/oidc-and-jwks/)).
- **Passkeys FIDO2 / WebAuthn e TOTP RFC 6238**: Passkeys em hardware Face ID / Touch ID / Windows Hello (`acr: "aal2"`), Magic Links de uso único e MFA em app autenticador com 10 códigos de recuperação ([Passkeys, Magic Links e MFA TOTP](/verifik-pt/access/passkeys-magic-links-mfa/)).
- **Diretório unificado e webhooks assinados**: APIs de ciclo de vida de usuário por projeto, exclusão LGPD/GDPR, políticas de sessão e webhooks `auth.*` assinados com HMAC-SHA256 ([Usuários, sessões e webhooks](/verifik-pt/access/users-sessions-webhooks/)).

---

## Novembro 2026 — API SmartReports Headless e motor PDF Puppeteer

API
Cobertura por país

- **Execução completa em uma chamada (`POST /v2/smart-reports/run`)**: Execute presets de verificação em múltiplas etapas (`systemKey` ou `batchConfigurationId`), calcule `verificationScore`, gere dossiês HTML/PDF via Puppeteer ou PDFKit, envie e-mails e dispare webhooks em um único pedido ([Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report/)).
- **Fallback automático síncrono para assíncrono**: Lotes pequenos (`≤ 5` linhas) retornam de forma síncrona em até 90s (`200 OK`), enquanto lotes maiores migram para `202 Accepted` com polling e webhooks.
- **Expansão de registros profissionais na Colômbia**: Documentação dedicada para CPAE, SST, engenharia química, licenças elétricas/mecânicas e vigência da cédula (Registraduría).

---

## Agosto 2026 — Guia de requisitos de imagem facial

Biometria

- **Guia de requisitos de PAD facial iBeta Nível 2**: Regras detalhadas de qualidade de captura (`224×224` px, distância interpupilar `≥ 80px`, tolerância de pose `±30°`) e códigos de rejeição ([Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements/)).
