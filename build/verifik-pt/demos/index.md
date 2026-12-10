# Demos interativas e simuladores

> Experimente os limiares de calibração do Verifik Document Liveness, explore a cobertura por país do SmartCheck e conheça os fluxos hospedados SmartEnroll, SmartAccess e SmartReports.
> Canonical docs: https://docs.verifik.co/verifik-pt/demos/

Execute **chamadas reais à API da Verifik** diretamente no navegador: conecte sua sessão `ai.verifik.co` uma vez (ou teste gratuitamente a prévia mascarada de ID Colômbia sem token), calibre Document Liveness em modo simulado ou ao vivo e inspecione respostas JSON certificadas.

---

## Laboratório de calibração Document Liveness (Simulado e Ao Vivo)

Alterne entre **Lab Simulado (0 créditos)** para explorar os limiares `SOFT` (`0.35`), `REGULAR` (`0.50`) e `HARD` (`0.70`) ou **API ao Vivo (Teste Real)** para enviar a foto de um documento e rodar `POST /v2/document-liveness` com análise forense por IA.

> **TIP: Experimente alternar cenários e limiares**
Selecione **Printed Photocopy** (`0.421`) ou **Swapped Portrait** (`0.612`) acima e alterne sua calibração entre `SOFT`, `REGULAR` e `HARD` para observar como o motor de decisão da Verifik muda `isLive` e atualiza `forensicAnalysis.recommendation` em tempo real.

---

## Fluxos de produto

Explore arquiteturas completas e fluxos hospedados para onboarding KYC, autenticação sem senha e relatórios automatizados de compliance.

    - [SmartEnroll](/verifik-pt/smartenroll/): Combine OTP por e-mail/SMS, OCR de documento, Document Liveness, PAD facial iBeta Nível 2 e consultas oficiais em um fluxo hospedado com webhooks assinados.

    - [SmartAccess](/verifik-pt/smartaccess/): Integre Passkeys FIDO2/WebAuthn, OAuth 2.0 / OIDC com JWKS ES256, MFA TOTP, step-up biométrico e login HumanID de conhecimento zero.

    - [SmartReports](/verifik-pt/smart-reports/run-a-smart-report/): Execute presets em múltiplas etapas, calcule pontuações de risco, gere dossiês PDF via Puppeteer e envie por e-mail em uma única chamada POST /v2/smart-reports/run.

### Testes ao vivo no Smart-Agent e MCP

Deseja executar consultas reais em fontes governamentais ou permitir que seu agente de IA inspecione esquemas ao vivo?

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Teste endpoints SmartCheck ao vivo, inspecione respostas reais de registros oficiais e gere tokens JWT com escopo no Smart-Agent.

    - [Demos de Biometria e HumanID](https://ai.verifik.co/smart-enroll/demos): Execute testes com câmera ao vivo para prova de vida iBeta Nível 2, comparação 1:1, busca 1:N e provas HumanID de conhecimento zero.

    - [Servidor Verifik MCP](/verifik-pt/ai/mcp/): Conecte Cursor, Claude Code ou VS Code a https://mcp.verifik.co/mcp para consultar esquemas e custos em créditos sem gastar nada.

---

## Catálogo interativo SmartCheck

Filtre cada país documentado, escopo regional e capacidade de verificação abaixo — ou copie um prompt MCP focado por país direto para o seu agente de IA.
