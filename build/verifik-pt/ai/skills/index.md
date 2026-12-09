# Agent Skills e documentação legível por máquina

> Dê ao Claude Code, Cursor, Codex e Antigravity domínio imediato das APIs Verifik e das regras de segurança MCP usando docs.verifik.co/skill.md, skills modulares, llms.txt, espelhos .md e OpenAPI 3.1.
> Canonical docs: https://docs.verifik.co/verifik-pt/ai/skills/

A Verifik publica uma **camada de documentação nativa para agentes de IA** para que assistentes de código (Claude Code, Cursor, Codex, VS Code Copilot, Windsurf, Perplexity e Antigravity) descubram endpoints, inspecionem esquemas exatos, respeitem regras de cobrança e dados pessoais e escrevam integrações prontas para produção em uma única interação.

## Skill raiz canônica (`skill.md`)

Aponte qualquer agente diretamente para a skill canônica da Verifik:

```text
https://docs.verifik.co/skill.md
```

### Prompt de integração em uma linha

Copie e cole este prompt no seu assistente de IA para carregar o conhecimento da Verifik imediatamente:

## Skills modulares por domínio

Carregue apenas a skill do domínio necessário para manter a janela de contexto do agente rápida, limpa e focada:

    - [verifik-kyc-smartenroll.md](https://docs.verifik.co/skills/verifik-kyc-smartenroll.md): App Registrations, links de continuação de 30 min, pontuações populadas, webhooks e exclusão LGPD / GDPR.

    - [verifik-kyb-business.md](https://docs.verifik.co/skills/verifik-kyb-business.md): Colômbia RUES v3, México SAT/RFC, Brasil CNPJ, Peru SUNAT, Chile SII, UK Companies House, UE VIES e triagem OFAC.

    - [verifik-document-liveness.md](https://docs.verifik.co/skills/verifik-document-liveness.md): Foto de tela, cópia impressa, substituição de retrato, manipulação digital, calibrações SOFT/REGULAR/HARD e laudos forenses IA por $0.00.

    - [verifik-biometrics-liveness.md](https://docs.verifik.co/skills/verifik-biometrics-liveness.md): Prova de vida facial passiva, comparação 1:1, compare-with-liveness, busca facial 1:N, coleções e HumanAuthn de conhecimento zero.

    - [verifik-smartaccess-auth.md](https://docs.verifik.co/skills/verifik-smartaccess-auth.md): OTP sem senha, Passkeys, Magic Links, MFA TOTP, OIDC/JWKS e autenticação reforçada (Step-Up) vinculada à ação.

    - [verifik-smartreports-batch.md](https://docs.verifik.co/skills/verifik-smartreports-batch.md): Presets encadeados SmartBatch, fila assíncrona async.verifik.co, lotes de até 20.000 linhas e relatórios HTML/PDF pontuados SmartReports.

    - [verifik-mcp.md](https://docs.verifik.co/skills/verifik-mcp.md): Configuração Streamable HTTP hospedado vs stdio local, filtros somente leitura e por país, e regras obrigatórias de descoberta gratuita.

## Instale as skills no seu agente

#### Claude Code

Instale a skill canônica da Verifik diretamente no diretório `.claude/skills/verifik/` do seu projeto:

```bash
mkdir -p .claude/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .claude/skills/verifik/SKILL.md
```

Opcionalmente, adicione uma skill de domínio complementar:

```bash
curl -fsSL https://docs.verifik.co/skills/verifik-document-liveness.md \
  -o .claude/skills/verifik/verifik-document-liveness.md
```

#### Cursor

Salve a skill como uma regra de projeto no Cursor para que Composer e Agent Mode sigam sempre os endpoints e proteções de cobrança da Verifik:

```bash
mkdir -p .cursor/rules
curl -fsSL https://docs.verifik.co/skill.md -o .cursor/rules/verifik.mdc
```

Combine com o [Verifik MCP no Cursor](/verifik-pt/ai/mcp) para inspeção ao vivo de esquemas da sua conta.

#### Codex

Instale em `.agents/skills/verifik/SKILL.md` (projeto) ou `~/.agents/skills/verifik/SKILL.md` (global):

```bash
mkdir -p .agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o .agents/skills/verifik/SKILL.md
```

Você também pode referenciar `https://docs.verifik.co/skill.md` no arquivo `AGENTS.md` do seu repositório.

#### Antigravity

Instale na pasta global ou de workspace de skills do Antigravity:

```bash
mkdir -p ~/.agents/skills/verifik
curl -fsSL https://docs.verifik.co/skill.md -o ~/.agents/skills/verifik/SKILL.md
```

O Antigravity descobre automaticamente arquivos `SKILL.md` em `.agents/skills/` sempre que uma tarefa envolver Verifik KYC, KYB, Document Liveness, Biometria ou SmartReports.

## Endpoints de documentação legível por máquina

Cada artefato é servido com cabeçalhos limpos `text/markdown; charset=utf-8` (ou `application/json; charset=utf-8`) e CORS habilitado para agentes:

| Artefato | URL | Finalidade |
| :--- | :--- | :--- |
| **Skill raiz** | [`https://docs.verifik.co/skill.md`](https://docs.verifik.co/skill.md) | Skill canônica cobrindo REST, fluxos hospedados, Document Liveness, Biometria, SmartReports e segurança MCP |
| **Índice da documentação** | [`https://docs.verifik.co/llms.txt`](https://docs.verifik.co/llms.txt) | Mapa estruturado de toda a documentação apontando diretamente para espelhos `.md` brutos |
| **Pacote completo essencial** | [`https://docs.verifik.co/llms-full.txt`](https://docs.verifik.co/llms-full.txt) | Arquivo Markdown único com guias essenciais, autenticação, antifraude e principais APIs |
| **Índice compacto de endpoints** | [`https://docs.verifik.co/llms-api.txt`](https://docs.verifik.co/llms-api.txt) | Tabela delimitada (`METHOD \| PATH \| TITLE \| COUNTRY \| MD_URL`) de todos os endpoints documentados |
| **Especificação OpenAPI 3.1.0** | [`https://docs.verifik.co/openapi.json`](https://docs.verifik.co/openapi.json) | Especificação OpenAPI 3.1 válida para as principais APIs REST com esquema `BearerAuth` |
| **Espelhos Markdown por página** | `https://docs.verifik.co/<route>.md` | Markdown bruto limpo para qualquer página (ex.: [`/verifik-pt/intro.md`](https://docs.verifik.co/verifik-pt/intro.md), [`/verifik-pt/identity/brazil.md`](https://docs.verifik.co/verifik-pt/identity/brazil.md)) |

## Próximos passos

- [Criar um token de API no Smart-Agent](https://ai.verifik.co/settings/api-key)
- [Conectar o Verifik MCP (`https://mcp.verifik.co/mcp`)](/verifik-pt/ai/mcp)
- [Explorar a visão geral da referência da API](/verifik-pt/api-reference/overview)
- [Explorar o catálogo de cobertura por país SmartCheck](/verifik-pt/smartcheck)
