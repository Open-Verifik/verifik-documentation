---
id: data-retention-overview
title: "APIs de retenção de dados e privacidade"
sidebar_label: "APIs de retenção de dados e privacidade"
description: "Endpoints de API para gerenciar políticas de retenção de dados, direito ao apagamento e fluxos automatizados de eliminação"
slug: /resources/data-retention/data-retention-overview
---

### Visão geral

As APIs de retenção de dados permitem gerenciar políticas de armazenamento, configurar ciclos de vida em conformidade com o GDPR e o Habeas Data e executar solicitações manuais de apagamento em registros individuais ou projetos inteiros.

### Endpoints disponíveis

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| `GET` | [`/v2/data-retention/policy`](/verifik-pt/resources/data-retention/retrieve-data-retention-policy) | Obtenha a política de retenção de dados resolvida de uma conta ou projeto |
| `PUT` | [`/v2/client-settings/data`](/verifik-pt/resources/data-retention/update-client-retention-policy) | Atualizar as configurações de retenção de dados de toda a conta |
| `PUT` | [`/v2/projects/:id/data-retention`](/verifik-pt/resources/data-retention/update-project-retention-policy) | Configurar exceções de retenção por projeto |
| `DELETE` | [`/v2/document-validations/:id/files`](/verifik-pt/resources/data-retention/delete-document-validation-files) | Apague as imagens de documentos armazenadas, preservando os resultados da verificação |
| `DELETE` | [`/v2/app-registrations/:id/data`](/verifik-pt/resources/data-retention/delete-app-registration-data) | Direito ao apagamento: exclua permanentemente todas as imagens e dados pessoais de uma pessoa cadastrada |
| `POST` | [`/v2/data-retention/erase`](/verifik-pt/resources/data-retention/erase-data-bulk) | Acionar a exclusão em massa assíncrona entre projetos |

Para uma explicação detalhada dos modos de retenção, tipos de mídia e funcionamento da eliminação automática em segundo plano, consulte o [guia de retenção de dados e privacidade do SmartEnroll](/verifik-pt/smartenroll/data-retention).
