---
id: humanauthn-vs-ur-codes
title: "HumanAuthn vs. UR Codes"
sidebar_label: "HumanAuthn e UR Codes"
description: "Comparação entre HumanAuthn e UR Codes: uma nova geração de identidade que preserva a privacidade"
slug: /biometrics/humanauthn-vs-ur-codes
---

# HumanAuthn vs. UR Codes

## Uma nova geração de identidade que preserva a privacidade

Os sistemas de identidade biométrica evoluíram nas últimas duas décadas. A primeira implementação em larga escala surgiu nos **passaportes eletrônicos biométricos (2005)**, que armazenavam dados faciais em chips NFC assinados pelas autoridades emissoras. Embora seguros, esses sistemas eram caros, dependentes de hardware e difíceis de implantar amplamente.

Para superar essas limitações, os **UR Codes** introduziram contêineres de identidade baseados em QR e assinados digitalmente, que armazenam dados faciais e atributos de identidade em um código de barras portátil. Isso reduziu os requisitos de hardware e permitiu a verificação offline.

**HumanAuthn representa a próxima evolução.** Em vez de armazenar dados biométricos, HumanAuthn usa criptografia condicionada à biometria para regenerar chaves em tempo real, permitindo verificar a identidade sem armazenar biometria, templates ou chaves privadas.

---

## O que é HumanAuthn?

HumanAuthn é uma primitiva criptográfica condicionada à biometria que gera **contêineres de identidade baseados em HumanData** sem armazenar dados biométricos.

Em vez de armazenar templates faciais, HumanAuthn:

- Gera aleatoriedade de alta entropia
- Usa entrada biométrica ao vivo
- Reconstrói chaves efêmeras
- Descriptografa metadados criptografados
- Autentica pela descriptografia bem-sucedida

A autenticação passa a ser:

```
human presence → key regeneration → decryption → identity proof
```

Nenhum dado biométrico é armazenado. Sem templates. Sem chaves persistentes.

Esta é uma **identidade criptográfica ancorada no ser humano**.

---

## Como a prova de identidade difere

| | **UR Codes** | **HumanAuthn** |
|---|---|---|
| **Modelo** | Correspondência facial | Regeneração de chaves |
| **Armazenamento biométrico** | Armazenado no QR | Nunca armazenada |
| **Âncora de confiança** | Emissor | Presença humana |
| **Autenticação** | Comparar rosto | Descriptografia com a chave regenerada |
| **Chaves** | Assinadas pelo emissor | Efêmeras |
| **Base de dados de correspondência** | Não obrigatório | Não obrigatório |
| **Prova de identidade** | Assinatura + correspondência | Descriptografia bem-sucedida |

---

## Arquitetura que preserva a privacidade

Os UR Codes melhoram o KYC tradicional ao levar a verificação de identidade para o modo offline, mas ainda **armazenam dados biométricos dentro do contêiner QR**.

O HumanAuthn elimina por completo o armazenamento biométrico.

### UR Codes
- Armazenam dados faciais
- Armazenam atributos de identidade
- Assinadas pelo emissor
- Artefato de identidade reutilizável

### HumanAuthn
- Sem armazenamento biométrico
- Nenhum atributo de identidade necessário
- Sem dependência de emissor
- Artefatos de identidade não comparáveis

HumanAuthn minimiza a exposição de dados e reduz os riscos de vazamento de identidade.

---

## Comparação das arquiteturas de segurança

| **Recurso** | **UR Codes** | **HumanAuthn** |
|---|---|---|
| Armazenamento biométrico | Sim | No |
| Chaves privadas armazenadas | Emissor | No |
| Chaves efêmeras | No | Sim |
| Verificação offline | Sim | Sim |
| Independência de dispositivo | Sim | Sim |
| Correlação de credenciais | Possível | Nenhum |
| Autoridade central | Obrigatório | Opcional |
| Metadados criptografados | Opcional | Nativo |
| Propriedade de conhecimento zero | No | Em nível de sistema |
| Âncora de confiança | Emissor | Humano |
| Criptografia | Verificação da assinatura | ECDSA secp256k1 + entropia |
| Risco de replay | Possível | Nenhum |
| Correspondência necessária | Sim | No |

---

## Vantagens do HumanAuthn em relação aos UR Codes

### Sem armazenamento biométrico

Os UR Codes armazenam dados biométricos. O HumanAuthn não armazena nenhum.

Isso elimina:
- Riscos de bases de dados biométricas
- Vazamento de templates
- Clonagem de identidade

---

### Sem dependência de emissor

Os UR Codes dependem de emissores de identidade. HumanAuthn funciona sem eles.

Isso permite:
- Identidade autossoberana
- Autenticação descentralizada
- Criação de identidade sem necessidade de permissão

---

### Segurança de chaves efêmeras

**UR Codes:**
- Contêiner de identidade estático
- Artefato reutilizável

**HumanAuthn:**
- Regenera chaves a cada sessão
- Nenhuma chave em repouso
- Nenhum segredo persistente

---

### Identidades não vinculáveis

**UR Codes:**
- Mesma identidade reutilizada

**HumanAuthn:**
- Nova identidade criptográfica
- Credenciais não vinculáveis

---

### Autenticação criptográfica vs. correspondência

Os UR Codes dependem de **comparação biométrica**. HumanAuthn usa **reconstrução de chaves criptográficas**.

Isso remove:
- Limiares de correspondência
- Falsos positivos
- Ataques por similaridade de templates

---

## Evolução da identidade biométrica

```
2005 — Biometric e-Passports
Stored biometric templates in NFC chips
↓
UR Codes
Stored biometric templates in signed QR codes
↓
HumanAuthn
No biometric storage.
Identity derived from human presence.
```

---

## Da identidade armazenada à criptografia condicionada ao ser humano

Os UR Codes melhoraram a portabilidade da identidade. O HumanAuthn elimina por completo a identidade armazenada.

- Os UR Codes **armazenam** a identidade.
- O HumanAuthn **reconstrói** a identidade.
- Os UR Codes verificam **quem você é**.
- HumanAuthn prova que **só você pode descriptografar**.

---

## Resumo

Os UR Codes modernizaram a identidade biométrica ao levá-la dos chips NFC para contêineres QR. HumanAuthn vai além: elimina por completo o armazenamento biométrico e substitui a correspondência pela regeneração de chaves criptográficas.

O HumanAuthn introduz:
- Confiança baseada no ser humano
- Sem armazenamento biométrico
- Chaves efêmeras
- Verificação offline
- Identidades não vinculáveis
- Criptografia ECDSA secp256k1
- Contêineres de identidade criptográfica baseados em HumanID / HumanData

Esta é a próxima evolução da identidade biométrica: dos templates armazenados à **autenticação criptográfica condicionada ao ser humano**.
