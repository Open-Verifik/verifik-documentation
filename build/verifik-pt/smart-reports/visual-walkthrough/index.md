# Guia visual do SmartReports

> Guia ilustrado passo a passo do workspace SmartBatch, dos pacotes do modo simples, do Verifik Default Studio, do Custom PDF Builder e das prévias sem créditos.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/visual-walkthrough/

Siga este guia completo para criar, desenhar, pré-visualizar e entregar um SmartReport no **portal Smart-Agent**, da escolha das verificações à exportação de um PDF pronto para imprimir. As imagens estão em inglês.

> **TIP: Explore com segurança no Sandbox**
Mude o seletor da barra superior para **Sandbox** enquanto desenha ou pré-visualiza modelos. As prévias e os PDFs de exemplo no Sandbox usam dados simulados e custam **`$0.00`**: nenhum crédito real é descontado e nenhum dado pessoal real é consultado.

```mermaid
flowchart LR
    A["1. Workspace SmartBatch\n(Cartões / Tabela)"] --> B["2. Escolher verificações\n(Modo simples)"]
    B --> C{"3. Escolher o modo de design"}
    C -->|"Opção A (padrão)"| D["4. Verifik Default Studio\n(Dossiê A4 fixo)"]
    C -->|"Opção B (avançada)"| E["5. Custom PDF Builder\n(Tela livre)"]
    D --> F["6. Pré-visualizar ($0.00)\ne entregar"]
    E --> F
```

---

## 1. Gerenciar e filtrar fluxos no workspace SmartBatch

Abra **SmartReports → SmartBatch** (`/smart-batch/workspace`) para ver em um só lugar todas as suas configurações e modelos de relatório salvos.

- **Mais recentes primeiro:** suas configurações são ordenadas pela última atualização da configuração e do modelo de relatório vinculado, antes dos modelos do sistema não clonados.
- **Filtros rápidos:** pesquise por nome, ID, país ou endpoint; filtre por modo de design do relatório (**All** / **Verifik Default** / **PDF Builder**), país ou equipe.
- **Visualização Cards ou Table:** alterne entre cartões visuais (com os endpoints e miniaturas dos relatórios) e uma tabela operacional compacta.

![Workspace SmartBatch na visualização Cards com busca, filtros de modo, configuração própria em primeiro lugar e modelos prontos para usar](/img/smartreports/01-workspace-cards.png)

### Visualização Table e modelos prontos para usar

Clique em **Table** na barra de ferramentas para uma visualização compacta com status, modo de design, número de endpoints, equipe, data da última atualização e ações rápidas. Os modelos **Ready-to-use templates** não clonados ficam em uma seção própria abaixo, para manter seus fluxos ativos organizados.

![Workspace SmartBatch na visualização Table com a seção de modelos prontos para usar separada abaixo](/img/smartreports/02-workspace-table.png)

---

## 2. Escolher verificações rapidamente no modo simples

Clique em **+ Create Configuration** (ou abra `/smart-reports/builder`) para montar um fluxo de verificação em segundos:

- Comece por um modelo por finalidade (como **HR / Employees**, **Landlords / Tenants**, **Compliance / AML** ou **Quick ID Check**).
- Ative ou desative blocos opcionais de conformidade, PEP ou listas de observação internacionais, até o nível de cada fonte.
- As consultas encadeadas usam automaticamente os dados de identidade verificados na consulta principal, e o usuário final só informa o tipo e o número do documento.

![Modo simples do SmartReports Builder com modelos por finalidade e blocos de conformidade opcionais](/img/smartreports/03-simple-mode-packs.png)

---

## 3. Escolher um modo de design

Ao configurar o layout do relatório, escolha entre dois modos de design totalmente independentes:

| Opção | `renderMode` | Ideal para |
| --- | --- | --- |
| **Opção A: Verifik Default** *(padrão para novos relatórios)* | `"system_dossier"` | Dossiês A4 consistentes e prontos para imprimir, em que o layout e a paginação nunca quebram. |
| **Opção B: Custom PDF Builder** | `"builder"` | Designs sob medida de várias páginas, com seções de arrastar e soltar, gráficos, marcas d'água e assinaturas. |

![Cartões de escolha entre a opção A Verifik Default e a opção B Custom PDF Builder](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Personalizar marca e idioma no Verifik Default Studio

No modo **Verifik Default**, a estrutura do dossiê A4 fica fixa para que todo PDF seja impresso corretamente. Use o painel esquerdo para personalizar:

- **Idioma do relatório (`ES | EN`):** traduz cabeçalhos, títulos de seção, rótulos de campos e selos de status do dossiê.
- **Marca:** envie seu logo e defina o nome da empresa, a cor de destaque (`#RRGGBB`), o e-mail de contato e o WhatsApp ou telefone.
- **Resumo do Trust Score:** mostre ou oculte o bloco de cabeçalho Trust Score.
- **Cobrança do white-label:** mostra se remover o logo da Verifik está incluído no seu plano (`$0.00 / report`) ou usa o adicional Starter/PAYG (`+$1.00 USD / report`, cobrado uma única vez na geração, download, envio ou link assinado reais; sempre `$0.00` na prévia e no Sandbox).

![Verifik Default Studio com a prévia do dossiê A4 fixo, o seletor de idioma e os controles de marca white-label](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Editar layouts livres no Custom PDF Builder

Prefere controle visual completo? Mude para o **PDF Builder** com o seletor de modo acima de **Your lookups**. Você pode arrastar, redimensionar e estilizar blocos, adicionar textos, formas e gráficos, configurar marcas d'água ou assinaturas digitais e voltar ao **Verifik Default** quando quiser.

![Tela de arrastar e soltar do Custom PDF Builder com o seletor de modo acima de Your lookups](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. Pré-visualizar, executar e entregar

Clique em **Continue →** (ou em **Preview** em qualquer cartão de configuração ou modelo) para ver o dossiê A4 por **`$0.00`**. Alterne `ES | EN` na barra superior e siga para **3 Deliver** para gerar ou baixar o PDF, criar um link assinado de curta duração ou enviar o relatório por e-mail.

![Etapa 2 Preview do SmartReport com o dossiê Verifik Default em largura total e o seletor ES/EN](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Reutilizar designs em Report Templates

Vá para a aba **Report Templates** para gerenciar seus designs reutilizáveis:

- **My Templates** lista primeiro seus modelos personalizados, ordenados pela atualização mais recente, com um menu `⋮` para copiar IDs, editar, atribuir equipes, exportar JSON ou excluir.
- **System Presets** permite pré-visualizar ou clonar com um clique os modelos preparados pela Verifik.

![Aba Report Templates com My Templates e System Presets e suas miniaturas de prévia](/img/smartreports/08-templates-tab.png)

---

## Próximos passos

- [Visão geral do SmartReports](/verifik-pt/smart-reports): arquitetura, tabelas de preços, regras de cobrança do white-label e perfis de pontuação.
- [Consultar o direito a white-label](/verifik-pt/smart-reports/get-branding-entitlement): verifique por código se o white-label está disponível (`GET /v2/smart-report-templates/branding-entitlement`).
- [Guia da API sem interface](/verifik-pt/smart-reports/headless-api-guide): execute relatórios e lotes a partir do seu backend, sem interface.
