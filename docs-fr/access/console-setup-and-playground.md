---
id: console-setup-and-playground
title: Assistant de configuration Console et Playground
description: Lancez un projet SmartAccess en moins de 30 secondes avec champs DPO optionnels, option unifiée HumanID, callback de test en un clic, Step-Up Playground interactif et inspecteur détaillé des journaux de connexion
slug: /access/console-setup-and-playground
---

# Assistant de configuration Console et Playground

La [Console Verifik SmartAccess](https://ai.verifik.co/smart-access/projects) simplifie la configuration initiale, les tests interactifs Step-Up et l'inspection d'audit d'authentification afin de passer de zéro aux premiers tests en ligne en moins de 30 secondes.

---

## 1. Assistant de configuration en 30 secondes

### Étape 0 — Configuration de base rapide (DPO optionnel)

La création d'un nouveau projet SmartAccess ne requiert que le **Nom du projet** et les pays autorisés :

- **Section repliable Conformité / DPO (Optionnel) :** Les champs du Délégué à la protection des données (`dataProtection.name`, `email`, `address`) sont regroupés dans un bloc `<details>` repliable (**Compliance / DPO (Optional)**) sans blocage `required` à l'étape 0.
- **Préservation brouillon et édition :** La section reste repliée par défaut pour les nouveaux projets et s'ouvre automatiquement lors de la modification d'un projet existant disposant déjà d'informations DPO enregistrées.

### Étape 1 — Grille unifiée des méthodes de connexion

Activez n'importe quelle combinaison de méthodes de connexion dans une grille unique à l'étape 1 avant de définir les politiques MFA :

- **OTP Téléphone** (`SMS` / `WhatsApp`)
- **OTP E-mail**
- **Liens magiques**
- **Clés d'accès (FIDO2 / WebAuthn)**
- **Connexion avec HumanID** (`loginSettings.humanId`) : l'option visage et détection du vivant. Elle nécessite un projet qui émet les HumanID. Consultez [d'où viennent les HumanID](#human-id-source).

### Connexion avec HumanID : choisir d'où viennent les HumanID {#human-id-source}

La connexion avec HumanID est l'option visage et détection du vivant de SmartAccess. Les personnes reçoivent leur HumanID lors de leur inscription : votre projet SmartAccess doit donc savoir quel projet les inscrit.

1. Dans les méthodes de connexion, activez **Connexion avec HumanID**.
2. Sous **D'où viennent les HumanID**, choisissez le projet SmartEnroll qui inscrit vos utilisateurs. Seuls les HumanID de ce projet peuvent se connecter.
3. Si vous n'avez pas encore de projet SmartEnroll, sélectionnez **Créer un projet SmartEnroll**. Il s'ouvre dans un nouvel onglet. Revenez ensuite et sélectionnez **Actualiser la liste**.

Le projet SmartEnroll doit être destiné aux personnes, pas aux entreprises, et il doit :

- Être publié.
- Avoir HumanID activé.
- Demander un e-mail ou un téléphone à l'inscription et y envoyer un code par e-mail, SMS ou WhatsApp. Sans code, personne ne prouve que ce contact lui appartient : il ne peut donc pas servir à décider qui se connecte.
- Ne pas être en mode démo. Le mode démo accepte un code de test fixe : il ne peut donc pas servir à décider qui se connecte.

La configuration ne continue pas tant que le projet choisi ne remplit pas toutes ces conditions.

:::caution
Une fois un projet SmartEnroll lié, ses nouveaux HumanID ne peuvent être ouverts que via la connexion Verifik. Si vous ouvrez vous-même les HumanID de ce projet via l'API, ne le liez pas ici.
:::

#### Le configurer par l'API

Enregistrez l'option et la liaison dans le flux du projet SmartAccess :

```json
{
  "loginSettings": {
    "humanId": true,
    "humanIdBilling": "active_user"
  },
  "security": {
    "linkedProjects": [
      { "project": "YOUR_SMARTENROLL_PROJECT_ID", "flowType": "onboarding", "target": "personal" }
    ]
  }
}
```

| `loginSettings.humanId` | Signification |
| --- | --- |
| `true` | La connexion avec HumanID est activée. Le flux ne peut pas être actif sans source utilisable. |
| `false` | La connexion avec HumanID est désactivée, même si une source est liée. |
| Non défini | Un projet SmartEnroll lié ne compte pas comme source. La connexion avec HumanID ne fonctionne qu'avec un projet HumanAuthn lié. |

- Un projet **HumanAuthn** peut aussi être la source (`flowType: "humanAuthn"`). Il doit être actif, appartenir au même compte, avoir une clé de vérificateur et ne pas être en mode démo.
- Un projet SmartEnroll reçoit automatiquement sa clé de vérificateur lorsque vous le liez avec la connexion HumanID activée. La clé n'est jamais affichée.
- Un enregistrement sans `security.linkedProjects` conserve les liaisons déjà stockées.
- `loginSettings.allowDirectHumanIdInput` est un réglage distinct. Il détermine si les personnes peuvent présenter leur HumanID sous forme d'image QR ou de texte au lieu de donner un e-mail ou un téléphone.

L'enregistrement du flux peut répondre :

- **HTTP `400` (`human_id_source_required`)**: Le flux est actif avec la connexion HumanID activée, et aucune source utilisable n'est liée.
- **HTTP `400` (`human_id_source_contact_not_verified`)**: Le projet SmartEnroll lié n'envoie pas de code à un e-mail ou à un téléphone lors de l'inscription.
- **HTTP `400` (`human_id_source_demo_mode`)**: Le projet lié est en mode démo. Désactivez le mode démo dans ce projet.

---

## 2. Callback de test Verifik en un clic

À côté des champs **Redirect URL** (`integrations.redirectUrl`) et **OAuth Redirect URIs** (`projectFlow.oauth.redirectUris`), dans l'assistant de configuration (étape 2) comme dans **Project Detail → Integrations / OIDC**, cliquez sur **Use Verifik Test Callback** :

- Préremplit `${origin}/smart-access-callback` (par exemple `https://verifik.app/smart-access-callback`) comme URL de redirection après connexion et l'ajoute à `oauth.redirectUris` si elle n'y figure pas déjà, avec un retour visuel immédiat.
- L'ouverture de la route callback hébergée inspecte le `code`/`state` OIDC ou les jetons de connexion renvoyés et affiche une carte dédiée **Step-Up Proof Received** dotée d'un bouton de copie en un clic et des revendications JWT décodées lors d'un retour avec `?step_up_proof=...&challenge_id=...`.

---

## 3. Step-Up Playground interactif

Dans **Project Detail → Security**, testez de bout en bout l'[Authentification Step-Up](/verifik-fr/access/step-up-authentication) sans écrire de code backend :

1. **Sélectionner le sujet et l'action :** Choisissez un `AuthUser` existant (ou saisissez `email` / `authUserId`), sélectionnez un `actionType` prédéfini (`wire_transfer`, `change_email`, `delete_account`, `export_keys` ou personnalisé) et modifiez le JSON `actionMetadata`.
2. **Choisir les méthodes autorisées :** Activez n'importe quelle combinaison des 5 facteurs pris en charge (`totp`, `passkey`, `face_liveness`, `human_id`, `kyc`).
3. **Autoriser le callback de test et lancer :** Appelle `POST /v3/auth/step-up`, affiche `challengeId`, `actionHash` et l'expiration, et fournit un lien à lancer ou copier vers `https://access.verifik.co/step-up/:challengeId?returnUrl=...`.
4. **Vérifier le jeton de preuve :** Collez le `verifik.step_up+jwt` renvoyé depuis `/smart-access-callback` dans le panneau **Verify Proof Token** pour exécuter `POST /v3/auth/step-up/verify` et inspecter le statut de vérification, `verifiedMethod`, `amr`, la correspondance `actionHash` et les revendications décodées.

---

## 4. Inspecteur enrichi des journaux de connexion

Dans **Project Detail → Records**, chaque événement `AppLogin` s'affiche dans un tableau sémantique adaptatif (qui se replie proprement en cartes empilées sur petit écran) avec un inspecteur détaillé `<dialog>` natif présentant :

- **Adresse IP et géolocalisation**
- **Résumé de l'appareil, User-Agent et empreinte (Fingerprint Hash)**
- **Badge Bot et score de risque** (incluant les politiques de risque déclenchées et l'état du Mode Attaque depuis `accessControlLog`)
- **Méthode d'authentification, `AMR` et niveau `ACR`** (`aal1` / `aal2`)
- **Motif d'échec** pour les tentatives de connexion bloquées ou rejetées

---

## Guides connexes

- [Présentation d'Access API](/verifik-fr/access)
- [SDKs SmartAccess (`@verifik/access*`)](/verifik-fr/access/sdks)
- [API d'authentification Step-Up GA](/verifik-fr/access/step-up-authentication)
- [Portail de sécurité hébergé](/verifik-fr/access/security-portal)
