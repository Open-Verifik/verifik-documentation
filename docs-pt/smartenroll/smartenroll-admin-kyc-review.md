---
id: smartenroll-admin-kyc-review
title: "Administração do SmartEnroll - Revisão e gestão de KYC"
sidebar_label: "SmartEnroll Admin - Revisão e gestão de KYC"
description: "Guia completo para revisar e gerenciar verificações de KYC de usuários registrados em projetos SmartEnroll"
slug: /smartenroll/smartenroll-admin-kyc-review
---

import { Users, FileText, CheckCircle, XCircle, AlertCircle, Search, Filter, Eye, Send } from 'lucide-react';

# Administração do SmartEnroll - Revisão e gestão de KYC

A interface de **revisão de KYC do administrador do SmartEnroll** oferece ferramentas completas para revisar, gerenciar e decidir sobre verificações de KYC. Nesse painel você acompanha todo o processo de cadastro, revisa resultados e toma as ações adequadas conforme as exigências de conformidade.

## Visão geral

A interface de revisão de KYC dá aos administradores visibilidade e controle completos sobre a verificação do SmartEnroll. Da lista de usuários aos resultados detalhados, ela ajuda a tomar decisões bem fundamentadas mantendo os padrões de conformidade e segurança.

## Principais recursos

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Users size={20} style={{display: 'inline', marginRight: '8px'}} />User Management</h3>
      </div>
      <div className="card__body">
        <p>View and manage all registered users in your SmartEnroll projects with comprehensive filtering and search capabilities.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Review</h3>
      </div>
      <div className="card__body">
        <p>Review uploaded documents, OCR extraction results, and document validation status for each user.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><CheckCircle size={20} style={{display: 'inline', marginRight: '8px'}} />Verification Decisions</h3>
      </div>
      <div className="card__body">
        <p>Make informed decisions on user verifications with detailed scoring, comparison results, and background check information.</p>
      </div>
    </div>
  </div>
</div>

---

## Visão geral da lista de usuários

<img src="/img/smartEnroll-admin-kyc-review/0-list-of-users-for-smart-enroll.png" alt="Lista de usuários do Smart Enroll" />

O painel principal mostra a lista completa de usuários que se registraram ou tentaram se registrar no seu projeto SmartEnroll.

### Recursos da lista

A lista de usuários oferece as seguintes informações e funções:

- **Informações do usuário**:
  - Nome e identificação do usuário
  - Data e hora do registro
  - Status atual da verificação
  - Indicador de progresso do cadastro

- **Indicadores de status**:
  - **Pendente**: o usuário começou, mas não concluiu o cadastro
  - **Em andamento**: o usuário está passando pelas etapas de verificação
  - **Aprovado**: o usuário cumpriu todos os requisitos de verificação
  - **Rejeitado**: o usuário foi rejeitado com base nos resultados da verificação
  - **Em revisão**: revisão manual necessária ou em andamento

- **Busca e filtros**:
  - Busca por nome, e-mail ou número do documento
  - Filtro por status da verificação
  - Filtro por período de registro
  - Filtro por projeto ou tipo de cadastro

- **Ações rápidas**:
  - Ver perfil detalhado do usuário
  - Acesso aos resultados da verificação
  - Reenviar link de cadastro
  - Exportar dados do usuário

:::tip Dica
Use a busca e os filtros para achar usuários rapidamente ou revisar por status. Isso ajuda muito ao lidar com grande volume de cadastros.
:::

---

## Detalhes do registro do usuário

### Informações do formulário de cadastro

<img src="/img/smartEnroll-admin-kyc-review/1.-sign-up-form.png" alt="Detalhes do formulário de cadastro" />

Ao abrir o perfil de um usuário, você vê todas as informações fornecidas no registro inicial.

#### Dados de registro disponíveis

- **Informações pessoais**:
  - Nome e sobrenome
  - Nome completo como digitado
  - Data de nascimento (se coletada)

- **Informações de contato**:
  - Endereço de e-mail
  - Telefone com código do país
  - Status de verificação do e-mail e do telefone

- **Informações adicionais** (se configuradas):
  - Nome da empresa
  - Função ou cargo
  - Campos personalizados configurados no projeto

- **Metadados do registro**:
  - Data e hora do registro
  - Endereço IP (se registrado)
  - Informações do dispositivo
  - Origem da indicação (se houver)

#### Indicadores de status da verificação

Cada informação mostra seu status de verificação:

- ✓ **Verificado**: verificado com sucesso (OTP por e-mail, OTP por telefone etc.)
- ⏳ ⏳ **Pendente**: verificação em andamento ou ainda não concluída
- ✗ ✗ **Falhou**: verificação reprovada ou expirada
- ⚠️ ⚠️ **Aviso**: verificação concluída, mas com problemas

:::important Importante
As informações do registro aparecem exatamente como o usuário digitou. Compare-as com as do documento para achar divergências que mereçam atenção.
:::

---

## Reenviar link de cadastro {#resend-enrollment-link}

<img src="/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png" alt="Reenviar link de cadastro" />

Administradores podem reenviar o link de cadastro a usuários que não concluíram o processo ou precisam reiniciar a verificação.

### Quando reenviar o link de cadastro

Situações comuns para reenviar o link:

- **Cadastro incompleto**: o usuário começou, mas não terminou
- **Link expirado**: o link de cadastro original expirou
- **Pedido do usuário**: o usuário pediu um novo link ao suporte
- **Problemas técnicos**: o usuário teve problemas técnicos durante o cadastro
- **Novo cadastro**: o usuário precisa refazer o processo após uma rejeição

### Processo de reenvio

1. **Selecione o usuário**: abra o perfil a partir da lista
2. **Abra a opção de reenvio**: clique em "Resend Enrollment Link" ou botão semelhante
3. **Confirme a ação**: confirme que deseja enviar um novo link de cadastro
4. **Link enviado**: o sistema envia um novo link ao e-mail registrado do usuário

### Configuração do link

- **Expiração**: novos links normalmente seguem a expiração configurada no projeto
- **Uso único**: os links normalmente servem uma única vez, por segurança
- **Notificação**: o usuário recebe um e-mail com o novo link

:::warning Observação de segurança
Só reenvie links quando necessário e confirme a identidade do usuário antes. Reenvios não autorizados podem gerar riscos de segurança.
:::

---

## Revisão da leitura de documentos

<img src="/img/smartEnroll-admin-kyc-review/3-document-scanning.png" alt="Revisão da leitura de documentos" />

A seção de leitura de documentos mostra em detalhe todos os documentos enviados pelo usuário durante o KYC.

### Informações disponíveis do documento

- **Tipo de documento**: 
  - Documento de identidade oficial
  - Passaporte
  - Carteira de motorista
  - Outros tipos de documento aceitos

- **Imagens do documento**:
  - Frente do documento (alta resolução)
  - Verso do documento (se exigido)
  - Indicadores de qualidade e status da validação

- **Metadados do envio**:
  - Data e hora do envio
  - Método de captura (câmera ou envio de arquivo)
  - Pontuação de qualidade da imagem
  - Tamanho e formato do arquivo

### Status da validação do documento

Cada documento mostra seu status de validação:

- **✓ Válido**: o documento passou em todas as verificações
- **⚠️ Aviso**: problemas menores, mas o documento ainda pode ser aceito
- **✗ Inválido**: o documento foi reprovado (vencido, adulterado etc.)
- **⏳ Processando**: o documento ainda está sendo processado

### Indicadores de qualidade do documento

- **Nitidez**: quão claro e legível está o documento
- **Completude**: se todas as partes exigidas estão visíveis
- **Autenticidade**: resultados da detecção de adulteração
- **Validade**: se o documento está dentro da validade

:::tip Dica de revisão
Sempre revise frente e verso, quando disponíveis. Itens de segurança ou informações importantes podem estar no verso.
:::

---

## Resultados da extração de OCR

<img src="/img/smartEnroll-admin-kyc-review/4-ocr-extraction.png" alt="Resultados da extração de OCR" />

A seção de extração por OCR (reconhecimento óptico de caracteres) mostra todos os dados extraídos automaticamente do documento de identidade.

### Informações extraídas

O sistema extrai e exibe as seguintes informações dos documentos:

- **Informações pessoais**:
  - Nome completo (como consta no documento)
  - Data de nascimento
  - Local de nascimento
  - Nacionalidade
  - Gênero

- **Dados do documento**:
  - Número do documento
  - Tipo de documento
  - Data de emissão
  - Data de validade
  - Autoridade emissora
  - Local de emissão

- **Informações adicionais** (conforme o documento):
  - Endereço
  - Tipo sanguíneo
  - Altura
  - Outros campos específicos do documento

### Indicadores de qualidade do OCR

- **Pontuação de confiança**: quanta certeza o sistema tem dos dados extraídos (porcentagem)
- **Confiança por campo**: pontuação individual de cada campo extraído
- **Status da extração**: se a extração funcionou em todos os campos obrigatórios

### Comparação de dados

A interface destaca:

- **Correspondências**: campos iguais no registro e no documento
- **Divergências**: campos que não coincidem (podem exigir atenção)
- **Dados ausentes**: campos obrigatórios que não puderam ser extraídos

:::important Importante
Revise com atenção os resultados do OCR. O sistema é muito preciso, mas campos críticos podem exigir conferência manual, sobretudo quando a confiança é menor.
:::

---

## Pontuações e comparações do cadastro

<img src="/img/smartEnroll-admin-kyc-review/5-enrollment-scores-comparisons.png" alt="Pontuações e comparações do cadastro" />

Esta seção apresenta todas as pontuações e comparações da verificação biométrica.

### Pontuações biométricas

- **Pontuação de prova de vida**: 
  - Indica quanta certeza o sistema tem de que o usuário é uma pessoa real
  - Normalmente exibida em porcentagem (ex.: 85%)
  - Pontuações mais altas indicam uma prova de vida mais robusta

- **Pontuação de comparação facial**:
  - Pontuação de similaridade entre a selfie e a foto do documento
  - Normalmente exibida em porcentagem (ex.: 92%)
  - Indica o quanto os rostos correspondem
  - Os limites são configuráveis por projeto

### Detalhamento das pontuações

A interface pode mostrar:

- **Pontuação geral**: pontuação combinada ou ponderada de todas as etapas
- **Pontuações por etapa**: pontuação individual de cada componente
- **Comparação com limiares**: se as pontuações atingem os limiares configurados
- **Nível de risco**: avaliação geral baseada nas pontuações

### Resultados da comparação

- **Correspondência do nome**: 
  - Comparação entre o nome do registro e o do documento
  - Destaca correspondências exatas e variações
  - Pode considerar variações comuns de nomes

- **Correspondência facial**:
  - Indicadores de comparação visual
  - Foto do documento e selfie lado a lado
  - Porcentagem de confiança da correspondência

- **Consistência dos dados**:
  - Resultados da validação entre campos
  - Verificações de consistência em todas as informações fornecidas

### Interpretação das pontuações

- **Pontuações altas (85% ou mais)**: forte correspondência em relação ao limite padrão da versão hospedada (`0.85`), normalmente aprovadas automaticamente
- **Pontuações médias (70-84%)**: podem exigir revisão manual; comuns entre rosto impresso e selfie ao vivo, mesmo sendo a mesma pessoa
- **Perto do mínimo da API (~67%)**: permitido nas APIs diretas de reconhecimento facial (`0.67`–`0.95`); só é adequado se o limite do projeto foi reduzido após testar o risco de falsa aceitação
- **Pontuações baixas (bem abaixo do limite do projeto)**: provável rejeição ou necessidade de investigação

:::warning Diretrizes de revisão
Pontuações abaixo do limite configurado devem ser revisadas com cuidado. Considere o contexto, a qualidade do documento e outros fatores antes da decisão final. O histórico de FaceVerification fica disponível pelo populate do registro (`compareFaceVerification`), e não por um GET público por ID de verificação; os registros expiram após cerca de 90 dias em produção. Para a receita completa de integração, veja o [guia complementar da API do SmartEnroll](/verifik-pt/smartenroll/smartenroll-api-companion).
:::

---

## Verificações de antecedentes criminais

<img src="/img/smartEnroll-admin-kyc-review/6-criminal-record-checks.png" alt="Verificações de antecedentes criminais" />

Se o seu projeto SmartEnroll tiver triagem em bancos de dados, esta seção mostra os resultados das consultas de antecedentes criminais e de histórico.

### Resultados da verificação de antecedentes

- **Status dos antecedentes criminais**:
  - Indicador de registro limpo
  - Indicador de registro encontrado
  - Status da consulta (pendente, concluída, com falha)

- **Resultados da triagem em bases de dados**:
  - Consultas a bases de dados governamentais
  - Verificação em listas de bloqueio
  - Triagem em listas de observação
  - Consulta a listas de sanções

### Detalhes da consulta

Para cada consulta de antecedentes realizada:

- **Tipo de consulta**: antecedentes criminais, sanções etc.
- **Base de dados de origem**: qual base de dados foi consultada
- **Resultado**: aprovado, reprovado ou nenhuma correspondência
- **Data de execução**: quando a consulta foi feita
- **Detalhes**: informações adicionais se houver registros

### Indicadores de risco

- **✓ Sem registros**: nada encontrado nos bancos consultados
- **⚠️ Aviso**: problemas menores ou registros que podem exigir revisão
- **✗ Alerta**: registros relevantes que podem exigir rejeição

### Informações de conformidade

- **Conformidade regulatória**: se as verificações atendem aos requisitos regulatórios
- **Cobertura**: quais bancos de dados foram consultados
- **Frequência de atualização**: quão recentes são os dados

:::important Observação de conformidade
Consultas de antecedentes criminais e de histórico devem seguir as leis locais. Confirme que a configuração do projeto atende a todas as exigências legais da sua jurisdição.
:::

---

## Veredito e ações

<img src="/img/smartEnroll-admin-kyc-review/7-result-veredict-and-action-to-change-it.png" alt="Resultado e ações" />

A última seção permite revisar o resultado geral da verificação e tomar as ações adequadas.

### Status da verificação

O sistema mostra o status atual da verificação:

- **✓ Aprovado**: o usuário cumpriu todos os requisitos
- **✗ Rejeitado**: o usuário foi rejeitado com base nos resultados
- **⏳ Pendente**: a verificação ainda está em andamento
- **⚠️ Em revisão**: é necessária revisão manual

### Decisão automatizada

Se a decisão automática estiver ativada:

- **Aprovado automaticamente**: o sistema aprovou com base em pontuações e verificações
- **Rejeitado automaticamente**: o sistema rejeitou por critérios não atendidos
- **Sinalizado para revisão**: o sistema pediu revisão manual por pontuações no limite ou problemas

### Substituição manual

Administradores podem alterar manualmente o resultado da verificação:

#### Aprovar usuário

- **Quando usar**: 
  - Pontuações no limite, mas aceitáveis
  - Problemas de qualidade que não afetam a validade do documento
  - Falsos positivos nas consultas de antecedentes
  - Outras circunstâncias atenuantes

- **Processo**:
  1. Revise todos os dados da verificação
  2. Clique em "Approve" ou "Override to Approve"
  3. Adicione notas opcionais explicando a decisão
  4. Confirme a ação

#### Rejeitar usuário

- **Quando usar**:
  - Requisitos de verificação não cumpridos
  - Dúvidas sobre a autenticidade do documento
  - Problemas na verificação de antecedentes
  - Violações de políticas

- **Processo**:
  1. Revise todos os dados da verificação
  2. Clique em "Reject" ou "Override to Reject"
  3. Selecione o motivo da rejeição na lista
  4. Adicione notas detalhadas explicando a rejeição
  5. Confirme a ação

#### Solicitar informações adicionais

- **Quando usar**:
  - Informações ausentes ou pouco claras
  - Necessidade de documentos adicionais
  - Esclarecimento necessário

- **Processo**:
  1. Clique em "Request Information"
  2. Especifique quais informações são necessárias
  3. Envie a notificação ao usuário
  4. O usuário pode complementar as informações e reenviar

### Histórico de decisões

A interface mantém uma trilha de auditoria completa:

- **Todas as mudanças de status**: histórico completo
- **Responsáveis pela decisão**: quem tomou cada decisão
- **Data e hora**: quando cada decisão foi tomada
- **Notas**: comentários adicionados a cada decisão
- **Códigos de motivo**: motivos categorizados de rejeição ou aprovação

### Configurações de notificação

- **Notificações ao usuário**: se o usuário é avisado das mudanças de status
- **Modelos de e-mail**: modelos personalizáveis para aprovações e rejeições
- **Integração por webhook**: notificações automáticas aos seus sistemas

:::warning Importante
Alterações manuais devem ser usadas com critério e bem documentadas. Toda decisão deve se basear em políticas claras e exigências de conformidade.
:::

---

## Boas práticas para a revisão do administrador

### Fluxo de revisão

1. **Comece pela visão geral**: revise a lista e identifique usuários que exigem atenção
2. **Confira o registro**: verifique as informações dadas no cadastro
3. **Revise os documentos**: examine a qualidade e a autenticidade das imagens
4. **Verifique o OCR**: confirme que os dados extraídos estão corretos e completos
5. **Analise as pontuações**: revise as pontuações biométricas e as comparações
6. **Verificar antecedentes**: revise os resultados da verificação de antecedentes
7. **Decida**: com base em todas as informações, tome uma decisão fundamentada
8. **Documente as ações**: adicione notas explicando decisões manuais

### Sinais de alerta

- **Problemas no documento**:
  - Documentos vencidos
  - Baixa qualidade de imagem
  - Sinais de adulteração
  - Informações divergentes

- **Problemas biométricos**:
  - Pontuações baixas de prova de vida
  - Correspondência facial insuficiente
  - Várias tentativas malsucedidas

- **Inconsistências de dados**:
  - Nomes divergentes
  - Datas divergentes
  - Inconsistências de endereço

- **Alertas da verificação de antecedentes**:
  - Registros criminais
  - Correspondências em listas de sanções
  - Correspondências em listas de bloqueio

### Considerações de conformidade

- **Privacidade de dados**: garanta que o tratamento de dados siga as leis de privacidade
- **Trilhas de auditoria**: mantenha registros completos de todas as decisões
- **Consistência**: aplique as políticas de forma uniforme em todas as revisões
- **Documentação**: registre todas as alterações manuais e exceções

---

## Recursos de busca e filtro

### Opções de busca

- **Por nome**: busca por nome, sobrenome ou nome completo
- **Por e-mail**: busca por endereço de e-mail
- **Por número do documento**: busca pelo número de identificação
- **Por telefone**: busca por número de telefone

### Opções de filtro

- **Status**: filtro por status da verificação (pendente, aprovado, rejeitado etc.)
- **Período**: filtro por data de registro ou de verificação
- **Faixa de pontuação**: filtro por pontuações biométricas
- **Tipo de documento**: filtro por tipo de documento enviado
- **País**: filtro por país do usuário
- **Projeto**: filtro por projeto SmartEnroll

### Recursos de exportação

- **Exportação CSV**: exporta listas com os campos selecionados
- **Relatórios em PDF**: gera relatórios detalhados por usuário
- **Ações em massa**: aplica ações a vários usuários de uma vez

---

## Segurança e controle de acesso

### Acesso baseado em função

- **Administrador**: acesso total a todas as funções de revisão e alterações manuais
- **Revisor**: pode revisar e recomendar, mas pode ter permissões de alteração limitadas
- **Leitor**: acesso somente leitura às informações de revisão

### Registro de auditoria

Todas as ações são registradas:

- **Acesso a usuários**: quem acessou as informações de qual usuário
- **Mudanças de decisão**: todas as mudanças de status e seus autores
- **Exportações de dados**: quando e por quem os dados foram exportados
- **Reenvios de link**: quando os links de cadastro foram reenviados

### Proteção de dados

- **Criptografia**: todos os dados são criptografados em trânsito e em repouso
- **Controles de acesso**: o acesso por função garante que só pessoas autorizadas vejam informações sensíveis
- **Políticas de retenção**: a retenção segue as políticas configuradas e as exigências legais

---

## Suporte e solução de problemas

### Problemas comuns

**Problema**: o usuário não aparece na lista
- **Solução**: verifique os filtros, confirme se o usuário concluiu o registro e verifique a atribuição ao projeto

**Problema**: os documentos não são exibidos
- **Solução**: verifique o formato da imagem, se o envio foi bem-sucedido e a compatibilidade do navegador

**Problema**: as pontuações não são atualizadas
- **Solução**: aguarde o fim do processamento, atualize a página e confira o status do sistema

### Como obter ajuda

- **Documentação**: consulte este guia e os demais documentos do SmartEnroll
- **Equipe de suporte**: fale com o suporte da Verifik para assistência técnica
- **Treinamento**: solicite sessões de treinamento para administradores da sua equipe

---

## Perguntas frequentes

### Quanto tempo leva para os resultados aparecerem?

Os resultados normalmente aparecem minutos após a conclusão pelo usuário, mas consultas de antecedentes complexas podem demorar mais.

### Posso aprovar ou rejeitar usuários em massa?

Sim, há ações em massa para usuários que atendem a critérios específicos. Use os filtros para selecionar grupos.

### O que acontece quando altero uma decisão automática?

A alteração fica registrada na trilha de auditoria e o status do usuário é atualizado na hora. As notificações são enviadas conforme sua configuração.

### Como exporto dados de usuários para relatórios de conformidade?

Use a exportação para gerar relatórios em CSV ou PDF com os campos selecionados.

### Posso personalizar a interface de revisão?

Há algumas opções de personalização. Fale com o suporte para necessidades avançadas.

---

:::tip Dica
Defina horários regulares de revisão para processar as verificações pendentes a tempo. Isso melhora a experiência do usuário e mantém a conformidade.
:::

:::warning Importante
Sempre revise todas as informações antes de decidir manualmente. Revisões incompletas podem causar problemas de conformidade ou riscos de segurança.
:::
