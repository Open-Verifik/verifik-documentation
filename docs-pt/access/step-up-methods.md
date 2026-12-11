---
id: step-up-methods
title: Métodos de verificação Step-Up
description: Detalhamento dos 5 fatores de verificação Step-Up do SmartAccess (passkey, totp, face_liveness, human_id, kyc), payloads exatos de conclusão, UX hospedada /step-up/:challengeId e códigos de erro
slug: /access/step-up-methods
---

# Métodos de verificação Step-Up

Cada [desafio Step-Up](/verifik-pt/access/step-up-authentication/) define `allowedMethods` (padrão `["passkey", "totp"]`) dentre **5 fatores de verificação AAL2 suportados**. Todas as chamadas de conclusão apontam para:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/complete
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Limite de taxa: `10` requisições a cada `60` segundos por desafio + IP.

---

## Visão geral dos fatores

| Método | Fator | `amr` resultante | Regras de sujeito e elegibilidade |
| --- | --- | --- | --- |
| `passkey` | Passkey FIDO2 / WebAuthn | `["hwk", "uv"]` | Valida uma `PasskeyCredential` ativa pertencente estritamente ao `AuthUser` autenticado no projeto do desafio |
| `totp` | App autenticador RFC 6238 ou código de recuperação | `["otp"]` ou `["rec"]` | Verifica um código TOTP de 6 dígitos (janela ±30s, antirreplay atômico por passo) ou código de recuperação de uso único de 8 caracteres |
| `face_liveness` | Prova de vida facial passiva + comparação 1:1 | `["bio", "face"]` | Executa prova de vida antifraude ao vivo e comparação 1:1 com a referência facial cadastrada do solicitante (falha em modo fechado se não houver cadastro) |
| `human_id` | Prova Zero-Knowledge HumanAuthn | `["bio", "zkp"]` | Valida uma prova HumanID de conhecimento zero cadastrada + selfie ao vivo, string/QR de prova HumanID + selfie ao vivo ou um `biometricValidationId` recente (`<= 15` min) com checagem de tenant/sujeito e proteção atômica contra replay |
| `kyc` | KYC governamental verificado | `["kyc", "idv"]` | Confirma uma `AppRegistration` de onboarding recente (`<= 15` min) `COMPLETED` com `DocumentValidation` `ACTIVE` não substituída (ou aprovação manual explícita de KYC) no mesmo usuário e projeto, com antirreplay de uso único |

---

## 1. `passkey` (asserção WebAuthn)

Primeiro solicite opções de asserção restritas ao usuário para que `allowCredentials` fique estritamente limitado ao usuário autenticado:

```http
POST https://api.verifik.co/v3/auth/step-up/:challengeId/passkey/options
Authorization: Bearer <END_USER_JWT>
Content-Type: application/json
```

Passe o `data.options` retornado (usando sempre `options.rpId` e `options.allowCredentials` retornados pelo servidor) para `navigator.credentials.get(...)` e envie:

```json
{
  "method": "passkey",
  "passkeyChallengeId": "RETURNED_PASSKEY_CHALLENGE_ID",
  "credential": { "...": "WebAuthn AuthenticationResponseJSON" }
}
```

- Em erros de asserção `404`, a interface hospedada chama `PublicKeyCredential.signalUnknownCredential({ rpId: serverRpId, credentialId })` dentro de um bloco `try/catch` para que navegadores removam credenciais excluídas.

---

## 2. `totp` (TOTP de 6 dígitos ou código de recuperação de 8 caracteres)

```json
{
  "method": "totp",
  "code": "123456"
}
```

- Aceita um código TOTP de 6 dígitos (`amr: ["otp"]`) ou um código de recuperação de uso único de 8 caracteres (`amr: ["rec"]`, por exemplo `ABCD-EFGH`).
- Reutilizar um código TOTP dentro da mesma janela de 30 segundos retorna `403:totp_code_replayed`; 5 falhas consecutivas acionam bloqueio de 5 minutos (`429:mfa_locked_out`).

---

## 3. `face_liveness` (selfie ao vivo + correspondência facial 1:1)

```json
{
  "method": "face_liveness",
  "image": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

*(Também aceita `faceBase64` ou `selfie`.)*

- Executa PAD passivo de prova de vida e comparação facial 1:1 contra a referência facial cadastrada do solicitante (resolvida a partir dos registros `Person`, `AppRegistration` ou `BiometricValidation` do usuário no projeto ou em projetos de onboarding vinculados).
- Falha em modo fechado com `403:face_not_enrolled` se não houver referência cadastrada, `403:liveness_failed` em detecção de ataque de apresentação ou `403:face_mismatch` se a similaridade ficar abaixo do limiar.

---

## 4. `human_id` (HumanAuthn Zero-Knowledge)

Envie qualquer um dos três modos verificados de prova HumanID:

### Modo A: HumanID cadastrado + selfie ao vivo

Usa a prova HumanID criptografada do solicitante já vinculada ao seu `AuthUser` / `AppRegistration`:

```json
{
  "method": "human_id",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

### Modo B: String ou imagem QR de prova HumanID + selfie ao vivo

```json
{
  "method": "human_id",
  "humanIdToken": "<HUMAN_ID_PROOF_STRING>",
  "image": "data:image/jpeg;base64,/9j/4AAQ...",
  "os": "DESKTOP"
}
```

Ou forneça `"qrImageBase64": "data:image/png;base64,..."` para decodificar a imagem QR da prova HumanID no servidor junto com uma selfie ao vivo.

> **Selfie biométrica obrigatória:** Enviar `humanIdToken` sem uma selfie ao vivo (`image`, `faceBase64` ou `selfie`) é rejeitado em modo fechado com **`400` (`humanid_proof_requires_biometric`)**.

### Modo C: ID recente de `BiometricValidation` (`<= 15` minutos)

```json
{
  "method": "human_id",
  "biometricValidationId": "BIOMETRIC_VALIDATION_ID"
}
```

Todos os modos de `human_id` impõem escopo de tenant/projeto, correspondência de sujeito, validade de prova de 15 minutos e prevenção atômica de uso único contra replay (retornando `409:step_up_proof_replayed` em reutilização).

---

## 5. `kyc` (KYC governamental verificado)

```json
{
  "method": "kyc",
  "documentNumber": "10000001",
  "appRegistrationId": "OPTIONAL_APP_REGISTRATION_ID",
  "documentValidationId": "OPTIONAL_DOCUMENT_VALIDATION_ID"
}
```

- Todos os campos além de `"method": "kyc"` são opcionais.
- Quando omitidos, a Verifik localiza a `AppRegistration` `COMPLETED` mais recente do solicitante com uma `DocumentValidation` `ACTIVE` não substituída (ou aprovação manual explícita de conclusão de KYC) no projeto ou em projetos de onboarding vinculados.
- **Janela de validade de 15 minutos e biometrias exclusivas de KYC:** A validação KYC subjacente deve ter sido concluída nos últimos **15 minutos** (registros mais antigos falham com `410:kyc_proof_expired`), e apenas tipos de validação biométrica vinculados ao KYC (`validation`, `onboarding`, `oneTimeLink`) são aceitos — biometrias avulsas de `login` não satisfazem `kyc`.
- **Antirreplay de uso único:** Cada prova KYC pode satisfazer no máximo um desafio Step-Up; reutilizar o mesmo registro KYC retorna `409:step_up_proof_replayed`.
- Informar `documentNumber` impõe correspondência exata sem distinção de maiúsculas/minúsculas com a `DocumentValidation` verificada (`403:kyc_document_mismatch` em caso de divergência).
- **Modo Demo (`project.demoMode`):** Quando `project.demoMode` está ativo em produção, desafios e provas carregam `sandbox: true` e ignoram a correspondência facial ao vivo e a validade de KYC. Backends de produção devem exigir `sandbox !== true`.

---

## Resposta de conclusão (`200 OK`)

```json
{
  "data": {
    "completed": true,
    "challengeId": "stpu_4f9b0c2e8a1d7c6b5e4a3f21",
    "verifiedMethod": "face_liveness",
    "actionType": "wire_transfer",
    "actionHash": "a7c1...",
    "amr": ["bio", "face"],
    "acr": "aal2",
    "sandbox": false,
    "proofToken": "<ES256_PROOF_JWT>",
    "returnUrl": "https://your-app.example.com/smart-access-callback",
    "expiresAt": "2026-12-10T20:06:00.000Z"
  }
}
```

`sandbox: true | false` é retornado em `complete`, `inspect`, `getChallenge` (`GET /v3/auth/step-up/:id`), `verify` e payloads de webhook `auth.step_up_completed` (`sandbox: true` quando `project.demoMode` está ativo).

---

## UX hospedada `/step-up/:challengeId`

Redirecione os usuários diretamente para `challengeUrl`:

```text
https://access.verifik.co/step-up/<CHALLENGE_ID>?token=<END_USER_JWT>
```

- **Higiene de token:** Captura `?token=` no carregamento e o remove imediatamente via `history.replaceState` (ou recorre a `localStorage.getItem("accessToken")`).
- **Seletor acessível de métodos:** Renderiza todos os `allowedMethods` em um `role="tablist"` acessível por teclado com indicadores `border-block-end` não dependentes apenas de cor, contraste WCAG AA claro/escuro e dicas de elegibilidade de `availableForUser`.
- **Câmera na página, WebAuthn e QR:** Captura de câmera WebRTC integrada (`facingMode: "user"`) com guia oval de enquadramento e fallback de upload de arquivo para `face_liveness` / `human_id`, WebAuthn gerenciado por `AbortController` para `passkey` e decodificação de QR no cliente (`zxing-wasm`) para `human_id`.
- **Redirecionamento / `postMessage`:** Quando `returnUrl` está definida, redireciona para `<returnUrl>?step_up_proof=<ES256_PROOF_JWT>&challenge_id=<CHALLENGE_ID>` (ou envia via `postMessage` para a janela abridora ao usar `launchStepUp` de `@verifik/access`).

---

## Referência de códigos de erro

| HTTP | Código | Causa |
| --- | --- | --- |
| `400` | `invalid_return_url` | `returnUrl` não é HTTPS (ou localhost) ou sua origem não está em `redirectUrl` / `oauth.redirectUris` |
| `400` | `missing_face_image` / `invalid_face_image` | Selfie base64 ausente ou malformada para `face_liveness` ou `human_id` |
| `400` | `missing_human_id_proof` | Nenhuma prova HumanID cadastrada, `humanIdToken`, `qrImageBase64` ou `biometricValidationId` fornecido |
| `400` | `humanid_proof_requires_biometric` | `humanIdToken` enviado sem uma selfie ao vivo (`image`, `faceBase64` ou `selfie`) |
| `401` | `end_user_session_required` / `session_invalid` | JWT de `AuthSession` do usuário final ausente, expirado ou revogado |
| `403` | `step_up_subject_mismatch` / `step_up_tenant_mismatch` | Usuário solicitante ou registro de prova pertence a outro `AuthUser`, projeto ou cliente |
| `403` | `step_up_method_not_allowed` | O `method` enviado não faz parte de `allowedMethods` do desafio |
| `403` | `invalid_totp_code` / `totp_code_replayed` / `invalid_recovery_code` | Código TOTP ou de recuperação inválido ou já utilizado |
| `403` | `face_not_enrolled` / `liveness_failed` / `face_mismatch` | Usuário sem referência facial cadastrada, reprovado no PAD de prova de vida ou na comparação facial 1:1 |
| `403` | `human_id_not_verified` / `human_id_not_validated` | Falha na descriptografia da prova HumanID ou `BiometricValidation` vinculada não validada |
| `403` | `kyc_not_completed` / `kyc_not_validated` / `kyc_document_mismatch` | Usuário sem `AppRegistration` `COMPLETED` com `DocumentValidation` `ACTIVE` (ou aprovação manual), ou `documentNumber` divergente |
| `403` | `step_up_action_hash_mismatch` / `step_up_action_mismatch` | Token de prova emitido para outro tipo de ação ou com `actionMetadata` alterado |
| `404` | `step_up_not_found` / `mfa_not_enrolled` / `kyc_record_not_found` | Desafio, fator TOTP ou registro de KYC inexistente |
| `409` | `step_up_already_completed` / `step_up_proof_replayed` | Desafio já concluído ou `biometricValidationId` / prova KYC de uso único reapresentado |
| `410` | `step_up_expired` / `human_id_proof_expired` / `kyc_proof_expired` | TTL do desafio expirado, ou prova HumanID / KYC com mais de 15 minutos |
| `429` | `mfa_locked_out` | 5 tentativas consecutivas inválidas de TOTP acionaram bloqueio de 5 minutos |

---

## Guias relacionados

- [API GA de Autenticação Step-Up](/verifik-pt/access/step-up-authentication/)
- [Assistente de configuração no Console e Playground](/verifik-pt/access/console-setup-and-playground/)
- [SDKs do SmartAccess (`@verifik/access*`)](/verifik-pt/access/sdks/)
