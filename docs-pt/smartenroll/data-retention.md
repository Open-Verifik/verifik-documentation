---
id: data-retention
title: "Retenção de dados e privacidade"
sidebar_label: "Retenção de dados e privacidade"
description: "Configure na Verifik o ciclo de vida automático do armazenamento, a ocultação de dados pessoais, a criptografia e a conformidade com GDPR/Habeas Data."
slug: /smartenroll/data-retention
---

import { Shield, Clock, Lock, Trash2, Key, Database, RefreshCw, AlertTriangle } from 'lucide-react';

# Retenção de dados e privacidade

A Verifik oferece políticas de retenção configuráveis e exclusão automática para ajudar organizações a cumprir leis de privacidade globais, como o **GDPR (Regulamento Geral sobre a Proteção de Dados)**, a **Ley 1581 da Colômbia (Habeas Data)** e os padrões de minimização de dados da **ISO 27001**.

Com controles de retenção por tipo de mídia, as organizações podem guardar imagens pelo menor tempo necessário, ocultar dados pessoais (PII), criptografar dados sensíveis extraídos e fazer exclusões permanentes pela API ou por tarefas automáticas.

---

## Principais recursos

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px', color: '#3b82f6'}} />Granular Retention Modes</h3>
      </div>
      <div className="card__body">
        <p>Choose between <code>store</code>, <code>ephemeral</code>, and <code>none</code> per document type and media category.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Lock size={20} style={{display: 'inline', marginRight: '8px', color: '#10b981'}} />Encrypted OCR & PII Masking</h3>
      </div>
      <div className="card__body">
        <p>Credit-card style masking for dashboard reviews, with AES-256-GCM encryption for automated government matching.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Clock size={20} style={{display: 'inline', marginRight: '8px', color: '#f59e0b'}} />Automated Purge & Redaction</h3>
      </div>
      <div className="card__body">
        <p>Scheduled background workers delete DigitalOcean Spaces objects, unset PII, and record tamper-evident audit logs.</p>
      </div>
    </div>
  </div>
</div>

<div className="row" style={{marginTop: '1.5rem'}}>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Trash2 size={20} style={{display: 'inline', marginRight: '8px', color: '#ef4444'}} />Right to Erasure (GDPR)</h3>
      </div>
      <div className="card__body">
        <p>Dedicated single-record and bulk erasure endpoints permanently delete images and identity fields upon request.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><RefreshCw size={20} style={{display: 'inline', marginRight: '8px', color: '#8b5cf6'}} />Webhook Hold Windows</h3>
      </div>
      <div className="card__body">
        <p>Guaranteed 24h to 72h safety floor to ensure webhook deliveries and retries complete before purging data.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px', color: '#06b6d4'}} />Isolated Spaces Storage</h3>
      </div>
      <div className="card__body">
        <p>All KYC uploads are isolated by client and project IDs under strictly scoped hierarchical keys.</p>
      </div>
    </div>
  </div>
</div>

---

## Modos de retenção

A Verifik oferece três modos de armazenamento, configuráveis por conta, projeto ou fluxo de projeto:

| Modo | Comportamento | Mais indicado para |
| :--- | :--- | :--- |
| **`store`** | Mantém os arquivos no DigitalOcean Spaces por um período definido (`retentionHours`). Sem `retentionHours`, os arquivos ficam por tempo indeterminado, até a mudança da política ou exclusão manual. | Auditoria de longo prazo, nova verificação de KYC, conformidade bancária regulada. |
| **`ephemeral`** | Mantém as imagens temporariamente durante a sessão ativa. Quando o webhook é entregue ou a sessão chega a um estado final (mais a janela de espera do webhook), os objetos são excluídos. | Verificação de curto prazo, quando outros sistemas arquivam os arquivos. |
| **`none`** | **Modo sem armazenamento**. As leituras são processadas em memória. As imagens não ficam guardadas permanentemente no DigitalOcean Spaces. Os resultados são retornados de forma síncrona. | Alta segurança, conformidade rigorosa com o GDPR, requisitos de persistência zero. |

---

## Tipos de mídia granulares

A retenção pode ser personalizada por tipo de mídia:

1. **`documentImages`**: fotos da frente e do verso do documento capturadas na leitura.
2. **`faceImages`**: fotos do rosto e selfies capturadas no cadastro biométrico e na prova de vida. *(Observação: durante um cadastro ativo, as imagens temporárias do rosto são mantidas até o fim da comparação.)*
3. **`ocrExtraction`**: dados de texto extraídos do documento.
4. **`documentLiveness`**: fotos de presença física do documento e quadros de análise de inclinação.

---

## Mascaramento de OCR e criptografia AES-256-GCM

Para equilibrar conformidade e revisão operacional, a Verifik usa um modelo de segurança de OCR em dois níveis:

1. **`documentNumber` raiz sem máscara**: o número do documento no nível superior é guardado em texto claro para permitir indexação, busca exata de usuários e conciliação de auditoria.
2. **Apresentação mascarada (`OCRExtraction`)**: os dados pessoais da extração (número do documento, nomes, endereço) são mascarados como em cartões de crédito (ex.: `10****2104|RS**DLXD` ou `JU*N MI***L`). Assim, revisores no Smart-Agent identificam o documento sem ver todos os dados pessoais.
3. **Criptografia AES-256-GCM (`encryptedOcr`)**: o OCR bruto completo é criptografado com a `RETENTION_PRIVATE_KEY` do cliente ou do sistema, um vetor de inicialização (IV) aleatório de 12 bytes e uma tag de autenticação.
4. **Descriptografia sob demanda**: etapas como `nameValidation` e consultas oficiais (`colombia_api_identity_lookup`, `getCitizenByCountry`) descriptografam os dados em memória, sob demanda, para comparar nomes.
5. **Exclusão em 30 dias**: o OCR bruto criptografado é excluído automaticamente após 30 dias (`retention.encryptedOcrPurgeAfter`), o que destrói de vez os dados pessoais brutos e preserva o registro mascarado para auditoria.

---

## Piso de segurança da retenção para webhooks

Nos modos `ephemeral` ou `none`, a Verifik aplica uma **janela de espera do webhook de 24 horas** no mínimo (configurável até 72 horas). 

Isso garante que:
- Se o endpoint de webhook do cliente ficar temporariamente indisponível, as novas tentativas (que podem durar cerca de 23 horas) ainda terão acesso aos dados até a entrega.
- Quando o webhook final é confirmado, começa a contagem para a exclusão.

---

## Hierarquia de herança de políticas

As políticas são aplicadas em hierarquia, com limites de segurança rígidos:

```
System Defaults ➔ Client Account ➔ Project Override ➔ Project Flow Override
```

> [!IMPORTANT]
> > **Piso de conformidade:** uma política menos restritiva não pode substituir uma política superior mais restritiva. Por exemplo, se a conta impõe o modo `none`, um fluxo de projeto não pode voltar ao modo `store`.

---

## Direito ao apagamento e exclusão manual

As organizações podem acionar a exclusão imediata via API:

- **Apagar somente imagens**: `DELETE /v2/document-validations/:id/files` remove os objetos do Spaces e mantém a pontuação e o status da verificação para cobrança.
- **Apagar dados do cadastrado (GDPR)**: `DELETE /v2/app-registrations/:id/data` apaga permanentemente todas as imagens, selfies e dados pessoais do cadastrado.
- **Exclusão em massa**: `POST /v2/data-retention/erase` inicia uma exclusão assíncrona em todo o projeto, anterior a uma data informada.
