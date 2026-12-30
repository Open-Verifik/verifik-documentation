---
id: react
title: "SDK React (@verifik/access-react)"
sidebar_label: "SDK React (@verifik/access-react)"
description: Fournisseur React Context, hooks (useVerifikAuth, useStepUp, usePasskeys, useSessions), composants SignInButton et StepUpGuard pour SmartAccess
slug: /access/sdks/react
---

# SDK React (`@verifik/access-react`)

`@verifik/access-react` fournit le Context React, les hooks et les composants d'interface propulsés par [`@verifik/access`](/verifik-fr/access/sdks/core). Requiert `react >= 18.0.0` (compatible React 18 et 19).

```bash
npm install @verifik/access @verifik/access-react
```

---

## API exportée

| Export | Type | Description |
| --- | --- | --- |
| `VerifikAccessProvider` | Composant | Initialise `VerifikAccessClient`, hydrate la session au montage et expose les états auth, Step-Up, Passkeys et Sessions |
| `useVerifikAuth()` | Hook | État de session, `login` OIDC PKCE, `handleCallback`, `logout`, `refreshSession`, `getAccessToken` |
| `useStepUp()` | Hook | Cycle de vie des défis Step-Up, `createSelfChallenge`, `startSelfStepUp`, `launchStepUp`, mise en cache des autorisations (`hasVerifiedAction`, `clearStepUp`), état `sandbox` |
| `usePasskeys()` | Hook | État Passkeys (`passkeys`, `rpId`) + `listPasskeys`, `registerPasskey`, `authenticateWithPasskey`, `renamePasskey`, `deletePasskey` |
| `useSessions()` | Hook | État des sessions actives + `listSessions`, `revokeSession`, `revokeAllSessions` |
| `SignInButton` | Composant | Bouton accessible `<button type="button">` déclenchant `login(authorizeOptions)` avec propriétés de chargement et callback |
| `StepUpGuard` | Composant | Protège l'interface enfant derrière une `action` Step-Up vérifiée, affichant un contenu de repli ou un bouton de vérification par défaut |

---

## 1. Configuration du fournisseur (`VerifikAccessProvider`)

Enveloppez la racine de votre application avec `VerifikAccessProvider` :

```tsx
import { VerifikAccessProvider } from "@verifik/access-react";

export function App({ children }: { children: React.ReactNode }) {
  return (
    <VerifikAccessProvider
      config={{
        baseUrl: "https://api.verifik.co",
        accessAppUrl: "https://access.verifik.co",
        clientId: "sa_client_YOUR_CLIENT_ID",
        redirectUri: "https://your-app.example.com/callback",
      }}
      onAuthStateChange={({ isAuthenticated, user }) => {
        console.debug("État auth :", isAuthenticated, user?.sub);
      }}
    >
      {children}
    </VerifikAccessProvider>
  );
}
```

### `VerifikAccessProviderProps`

- `config?: VerifikAccessClientConfig` — Configuration transmise à `VerifikAccessClient`.
- `client?: VerifikAccessClient` — Instance client pré-construite optionnelle.
- `initialUser?: VerifikUser | null` — Utilisateur initial optionnel pour l'hydratation SSR ou les tests.
- `autoLoadSession?: boolean` — Définissez `false` pour désactiver l'hydratation automatique de session au montage (`true` par défaut).
- `onAuthStateChange?: ({ isAuthenticated, user }) => void` — Callback invoqué lorsque `user` change.

---

## 2. Référence des hooks

### `useVerifikAuth()`

Renvoie :

```ts
{
  client,          // VerifikAccessClient
  user,            // VerifikUser | null
  isAuthenticated, // boolean
  isLoading,       // boolean
  error,           // Error | null
  login,           // (options?: AuthorizeUrlOptions) => Promise<AuthorizeUrlResult>
  handleCallback,  // (callbackUrlOrParams?, options?) => Promise<CallbackResult>
  logout,          // (options?: LogoutUrlOptions & { redirect?: boolean }) => Promise<void>
  refreshSession,  // () => Promise<void>
  getAccessToken,  // () => Promise<string | null>
}
```

Gérez la redirection OIDC sur votre route `/callback` :

```tsx
import { useEffect } from "react";
import { useVerifikAuth } from "@verifik/access-react";

export function AuthCallbackPage() {
  const { handleCallback, error } = useVerifikAuth();

  useEffect(() => {
    void handleCallback();
  }, [handleCallback]);

  if (error) return <p role="alert">{error.message}</p>;
  return <p>Finalisation de la connexion...</p>;
}
```

### `useStepUp()`

Renvoie :

```ts
{
  isVerifying,       // boolean
  lastProof,         // StepUpProofGrant | null
  grants,            // Record<string, StepUpProofGrant>
  error,             // Error | null
  createChallenge,     // (params, operatorToken?) => Promise<StepUpChallengeSummary>
  createSelfChallenge, // (actionType, options?, accessToken?) => Promise<StepUpChallengeSummary>
  startSelfStepUp,     // (actionType, options?) => Promise<LaunchStepUpResult>
  inspectChallenge,    // (challengeId, accessToken?) => Promise<StepUpInspectResponse>
  getPasskeyOptions,   // (challengeId, accessToken?) => Promise<{ challengeId, options }>
  completeChallenge,   // (challengeId, payload, accessToken?) => Promise<StepUpCompleteResponse>
  launchStepUp,        // (options: LaunchStepUpOptions & { action?: string }) => Promise<LaunchStepUpResult>
  hasVerifiedAction,   // (action: string, maxAgeSeconds?: number) => boolean
  clearStepUp,         // (action?: string) => void
}
```

### `usePasskeys()`

Renvoie :

```ts
{
  passkeys,                // PasskeyCredentialRecord[]
  rpId,                    // string | null
  isLoading,               // boolean
  error,                   // Error | null
  listPasskeys,            // (query?, accessToken?) => Promise<PasskeyListResponse>
  registerPasskey,         // (options?: RegisterPasskeyOptions & { stepUpProof? }) => Promise<RegisterPasskeyResult>
  authenticateWithPasskey, // (options?) => Promise<AuthenticatePasskeyResult>
  renamePasskey,           // (id, deviceName, accessToken?) => Promise<PasskeyCredentialRecord>
  deletePasskey,           // (id, optionsOrAccessToken?, accessToken?) => Promise<PasskeyCredentialRecord>
}
```

Lorsque `deletePasskey` réussit et que `rpId` + `userId` sont connus, `usePasskeys()` synchronise automatiquement le gestionnaire de mots de passe du navigateur via `safeSignalAllAcceptedCredentials`. Si `registerPasskey` ou `deletePasskey` renvoie `VerifikAccessError` avec `code === "step_up_required"`, lisez `error.actionType` (`"account.passkey.register"` / `"account.passkey.delete"`), appelez `startSelfStepUp(error.actionType)` (ou `createSelfChallenge` + `launchStepUp`), puis réessayez avec `stepUpProof`.

### `useSessions()`

Renvoie :

```ts
{
  sessions,          // AuthSessionRecord[]
  isLoading,         // boolean
  error,             // Error | null
  listSessions,      // (query?, accessToken?) => Promise<AuthSessionListResponse>
  revokeSession,     // (sessionId, reason?, accessToken?) => Promise<AuthSessionRecord>
  revokeAllSessions, // (options?: RevokeAllSessionsOptions & { stepUpProof? }, accessToken?) => Promise<{ revokedCount: number }>
}
```

---

## 3. Composants (`SignInButton` et `StepUpGuard`)

```tsx
import {
  useVerifikAuth,
  usePasskeys,
  useSessions,
  SignInButton,
  StepUpGuard,
} from "@verifik/access-react";

export function AccountDashboard() {
  const { user, isAuthenticated, logout } = useVerifikAuth();
  const { passkeys, listPasskeys, registerPasskey } = usePasskeys();
  const { sessions, listSessions, revokeAllSessions } = useSessions();

  if (!isAuthenticated) {
    return (
      <SignInButton
        label="Se connecter avec Verifik"
        loadingLabel="Redirection..."
        authorizeOptions={{ scope: "openid profile email offline_access" }}
      />
    );
  }

  return (
    <section>
      <p>Connecté en tant que {user?.email}</p>

      <StepUpGuard
        action="wire_transfer"
        maxAgeSeconds={300}
        onRequestChallenge={async () => {
          const res = await fetch("/api/step-up/wire-transfer", { method: "POST" });
          const data = await res.json();
          return data.challengeId;
        }}
        verifyLabel="Vérifier pour approuver le virement"
        onVerified={(grant) => console.debug("Step-Up vérifié :", grant.proofToken)}
      >
        <button type="button">Exécuter le virement</button>
      </StepUpGuard>

      <button type="button" onClick={() => void listPasskeys()}>
        Actualiser les Passkeys ({passkeys.length})
      </button>
      <button type="button" onClick={() => void registerPasskey({ deviceName: "Mon ordinateur" })}>
        Ajouter un Passkey
      </button>
      <button type="button" onClick={() => void listSessions()}>
        Sessions actives ({sessions.length})
      </button>
      <button type="button" onClick={() => void revokeAllSessions({ excludeCurrent: true })}>
        Déconnecter les autres appareils
      </button>
      <button type="button" onClick={() => void logout({ redirect: true })}>
        Se déconnecter
      </button>
    </section>
  );
}
```

### `StepUpGuardProps`

- `action: string` — Nom de l'action requise pour déverrouiller `children`.
- `maxAgeSeconds?: number` — Durée de fraîcheur maximale optionnelle des autorisations en cache.
- `challengeId?: string` — ID de défi statique, ou fournissez `onRequestChallenge?: () => Promise<string>` (ou `selfService?: boolean` pour les défis libre-service).
- `onVerified?: (grant: StepUpProofGrant) => void` (avec `grant.sandbox?: boolean`) et `onError?: (error: Error) => void`.
- `fallback?: ReactNode | ((ctx: { action, isVerifying, error, verify }) => ReactNode)` — Interface personnalisée lorsque l'accès est verrouillé.
