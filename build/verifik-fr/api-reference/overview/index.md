# Vue d'ensemble de la référence API

> Vue d'ensemble complète de l'API REST Verifik — flux hébergés SmartEnroll et SmartAccess, plus de 240 API autonomes, SmartBatch, SmartReports et API de gestion.
> Canonical docs: https://docs.verifik.co/verifik-fr/api-reference/overview/

> **INFO: Découverte IA et indexation**
Consultez l'index complet de la documentation sur [`/llms.txt`](https://docs.verifik.co/llms.txt) ou connectez un agent directement via [Verifik MCP](/verifik-fr/ai/mcp) (`https://mcp.verifik.co/mcp`) pour inspecter les schémas et coûts en crédits avant tout appel payant.

L'API REST Verifik s'intègre selon **quatre modes** : **Flux hébergés** pour les parcours KYC et d'authentification utilisateur, **API autonomes** pour vérifier un document, un visage, une personne, une entreprise, un véhicule ou une liste en un appel serveur à serveur, **SmartBatch et SmartReports** pour chaîner plusieurs contrôles en file asynchrone ou générer des dossiers PDF scorés, et **API de gestion** pour piloter projets, webhooks, centres de coûts, crédits et effacement RGPD.

Tous utilisent un jeton client unique (`Authorization: Bearer

    }
      title="API autonomes"
      description="Appelez plus de 240 sources officielles par pays ainsi que Document Liveness, la biométrie iBeta Niveau 2 et SmartScan OCR."
      link="#api-autonomes"
      cta="Explorer les API autonomes"
    />

    }
      title="SmartBatch et SmartReports"
      description="Chaînez les étapes du catalogue, utilisez async.verifik.co et générez des dossiers HTML/PDF scorés."
      link="#orchestration-et-dossiers"
      cta="Explorer lots et rapports"
    />

    }
      title="Gestion, Facturation et Confidentialité"
      description="Administrez Projets, Flux, Webhooks, Centres de coûts, Usage/Crédits et effacement RGPD / Loi 1581."
      link="#gestion-facturation-et-confidentialite"
      cta="Explorer les API de gestion"
    />

---

## URLs de base, Authentification et Enveloppe

| Surface | URL de base | En-tête Auth | Rôle |
| :--- | :--- | :--- | :--- |
| **API REST Principale** | `https://api.verifik.co` | `Authorization: Bearer ` | Flux hébergés, recherches par pays, biométrie, OCR, gestion, crédits et usage |
| **Passerelle File Asynchrone** | `https://async.verifik.co` | `Authorization: Bearer ` | Ajoutez `type=queue` sur une route du catalogue pour recevoir HTTP `202` |
| **Proxy Smart-Agent et Rapports** | `https://ai.verifik.co` | `Authorization: Bearer ` | Mêmes routes `/v2/smart-reports/*` et `/v2/smart-batches/*` via JWT client |
| **Serveur MCP du Catalogue** | `https://mcp.verifik.co/mcp` | `Authorization: Bearer ` | Découverte de schémas par compte (`verifik_list_catalog`, `verifik_get_feature`) |

En-tête optionnel d'imputation : ajoutez `x-cost-center: ` pour ventiler l'usage par équipe ou pays ([Centres de coûts](/verifik-fr/resources/cost-centers)).

```json
{
  "id": "REQ_ID",
  "data": { "...": "..." },
  "signature": {
    "dateTime": "December 9, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

| Statut | Signification | Cause typique |
| :--- | :--- | :--- |
| `200` | Succès | Contrôle synchrone terminé ou ressource renvoyée |
| `202` | Accepté | Requête mise en file (`type=queue`) ou traitement SmartBatch/SmartReport démarré |
| `401` | Non autorisé | Jeton Bearer absent, expiré ou invalide |
| `403` | Interdit | Permission manquante, restriction de politique ou OTP invalide |
| `404` | Introuvable | Aucun enregistrement trouvé dans la source ou identifiant inexistant |
| `409` | Conflit | Paramètre manquant, e-mail/téléphone déjà inscrit ou limite synchrone dépassée |
| `429` | Trop de requêtes | Limite de débit ou délai de renvoi OTP atteint (`Retry-After`) |
| `504` | Délai dépassé | La source gouvernementale externe n'a pas répondu à temps |

---

## Flux hébergés (SmartEnroll et SmartAccess) {#flux-heberges}

Les flux hébergés constituent la **voie la plus rapide pour l'onboarding et la connexion utilisateur**. Verifik gère la capture caméra, la vivacité, l'OCR, les codes OTP/passkeys et les langues.

1. **Créer la session** — Appelez `POST /v2/app-registrations` avec `project`, `projectFlow` et le contact (`email` ou `phone` + `countryCode`).
2. **Présenter l'interface** — Redirigez l'utilisateur vers `data.link` (validité 120 min) ou utilisez [SmartEnroll Self-Hosted](/verifik-fr/smart-enroll-self-hosted).
3. **Reprendre sans doublon** — En cas d'abandon, appelez `POST /v2/app-registrations/{id}/resend-link` (nouveau lien de 30 min) plutôt que de recréer un enregistrement (`409`).
4. **Lire les résultats** — Recevez vos [Webhooks](/verifik-fr/resources/webhooks) ou appelez `GET /v2/app-registrations/{id}?populates[]=compareFaceVerification,documentValidation`.

| Endpoint | Méthode | Rôle |
| :--- | :--- | :--- |
| [`/v2/app-registrations`](/verifik-fr/resources/app-registrations/create-an-app-registration) | `POST` | Créer un App Registration et obtenir le lien hébergé |
| [`/v2/app-registrations/{id}`](/verifik-fr/resources/app-registrations/retrieve-an-app-registration) | `GET` | Lire l'état et les scores (`compareFaceVerification`, `documentValidation`) |
| [`/v2/app-registrations`](/verifik-fr/resources/app-registrations/list-all-app-registrations) | `GET` | Lister les inscriptions par projet ou statut |
| [`/v2/app-registrations/{id}/resend-link`](/verifik-fr/resources/app-registrations/resend-an-app-registration-link) | `POST` | Générer un nouveau lien de reprise (30 min) |
| [`/v2/app-registrations/{id}/sync`](/verifik-fr/resources/app-registrations/sync-app-registration-status) | `PUT` | Synchroniser le statut d'inscription |
| [`/v3/auth/step-up`](/verifik-fr/access/step-up-authentication) | `POST` | Déclencher un défi AAL2 (Passkey/TOTP) avec jeton ES256 JWKS |

---

## API autonomes (Serveur à serveur) {#api-autonomes}

| Domaine | Endpoints principaux | Fonction |
| :--- | :--- | :--- |
| **Vivacité documentaire** | [`POST /v2/document-liveness`](/verifik-fr/resources/create-a-document-liveness) | Détection d'écran, impression, substitution de portrait et retouche numérique avec rapport forensique |
| **Biométrie et Visage** | [`POST /v2/face-recognition/liveness`](/verifik-fr/biometrics/liveness) [`POST /v2/face-recognition/compare`](/verifik-fr/biometrics/compare) [`POST /v2/face-recognition/compare-with-liveness`](/verifik-fr/biometrics/compare-with-liveness) [`POST /v2/face-recognition/search`](/verifik-fr/biometrics/search) | Vivacité iBeta Niveau 2, comparaison 1:1, recherche 1:N et preuves ZK [HumanAuthn](/verifik-fr/biometrics/humanauthn) |
| **SmartScan OCR** | [`POST /v3/ocr/scan-studio`](/verifik-fr/ocr-engines/scan-studio) [`POST /v2/ocr/scan-gpt`](/verifik-fr/ocr-engines/scan-gpt) [`POST /v2/ocr/scan-prompt`](/verifik-fr/ocr-engines/scan-prompt) | Extraction structurée de pièces d'identité, lecture recto/verso et extraction par prompt |
| **Communication OTP** | [`POST /v2/communication/email`](/verifik-fr/communication/email-otp) [`POST /v2/communication/sms`](/verifik-fr/communication/sms) [`POST /v2/communication/whatsapp`](/verifik-fr/communication/whatsapp) | Envoi de codes OTP par e-mail, SMS et WhatsApp |

### Catalogue par pays (240+ sources officielles)

| Produit | Couverture | Explorer |
| :--- | :--- | :--- |
| **Identité** | Pièces nationales, résidents (CE/PPT/PEP), identifiants fiscaux, licences et enrichissement IP/téléphone | [Guide eKYC](/verifik-fr/identity/ekyc-identity-verification-guide) · [Colombie ID](/verifik-fr/identity/colombia) |
| **Entreprises (KYB)** | Registres des sociétés, DIAN, RUES, TVA VIES, SIRENE, Companies House et GLEIF LEI | [Guide KYB](/verifik-fr/business-validation/kyb-business-verification-guide) · [RUES v3](/verifik-fr/business-validation/rues-complete-v3) |
| **Véhicules** | Immatriculation, plaque, VIN, SOAT, contrôle technique (CITV/RTO/RTM), amendes et rappels | [Guide Véhicules](/verifik-fr/vehicle-validation/vehicle-data-verification-guide) |
| **Permis de conduire** | RUNT Colombie (Premium/Basique), Chili, Pérou, Ontario, Floride et Kansas | [Permis de conduire](/verifik-fr/driver-validation) |
| **Antécédents et Sanctions** | Casier judiciaire, police, PEP par pays, OFAC, ONU, Interpol, Europol et 100+ listes | [Antécédents](/verifik-fr/background-check) |
| **Santé** | SISA (AR), CRM (BR), RNPI (CL), RETHUS/ADRES/RUAF (CO), Mexique, MINSA (PA) et HHS OIG | [Santé](/verifik-fr/health) |
| **Registres électoraux** | Bureaux de vote Colombie et EPIC Inde | [Registres électoraux](/verifik-fr/voting-records) · [Catalogue SmartCheck](/verifik-fr/smartcheck) |

---

## Orchestration et Dossiers (SmartBatch et SmartReports) {#orchestration-et-dossiers}

| Capacité | Endpoints principaux | Cas d'usage |
| :--- | :--- | :--- |
| **Rapport Headless tout-en-un** | [`POST /v2/smart-reports/run`](/verifik-fr/smart-reports/run-a-smart-report) | Exécute un preset (`systemKey`), calcule le `verificationScore`, génère HTML/PDF et envoie webhooks (`sync <= 5` lignes, `async > 5`) |
| **Presets et Recettes** | `GET /v2/smart-batch-presets` · `POST /v2/batch-configurations` | Inspectez schémas requis et `estimatedCreditsPerRow` sans dépense ([SmartReports](/verifik-fr/smart-reports)) |
| **File asynchrone** | `https://async.verifik.co/v2/...?type=queue` | Mettez en file une requête catalogue (`202`) et recevez le résultat par webhook ([File Async](/verifik-fr/smart-batch/async-queue)) |
| **Lots massifs** | `POST /v2/smart-batches` · `POST /v2/smart-batches/from-file` | Jusqu'à 20 000 lignes chaînées (`{{results.N.*}}`) ([SmartBatch](/verifik-fr/smart-batch)) |

---

## Gestion, Facturation et Confidentialité {#gestion-facturation-et-confidentialite}

| Ressource | Endpoints principaux | Guide |
| :--- | :--- | :--- |
| **Projets et Flux** | `GET/POST /v3/projects` · `PUT /v3/project-flows/{id}` | [Créer un Projet](/verifik-fr/resources/projects/projects-create) · [Mettre à jour un Flux](/verifik-fr/resources/project-flows/project-flows-update) |
| **Webhooks** | `POST /v2/webhooks` | [Webhooks](/verifik-fr/resources/webhooks) · [Créer un Webhook](/verifik-fr/resources/create-a-webhook) |
| **Crédits et Compte** | `GET /v2/clients/me` · `GET /v2/credits` | [Informations du compte](/verifik-fr/clients/account-information) · [Crédits](/verifik-fr/resources/list-all-credit-records) |
| **Usage et Centres de coûts** | `GET /v2/usage` (gratuit, 60 req/min) · `POST /v2/cost-centers` | [API d'usage](/verifik-fr/resources/usage) · [Centres de coûts](/verifik-fr/resources/cost-centers) |
| **Équipes et Accès** | Sous-équipes, isolation par pays et permissions | [Équipes et Accès](/verifik-fr/team-and-access/overview-and-roles) |
| **Rétention et Effacement** | `GET /v2/data-retention/policy` · `PUT /v2/client-settings/data` · `DELETE /v2/app-registrations/{id}/data` | [Rétention et Effacement](/verifik-fr/resources/data-retention/data-retention-overview) |

---

## Comparatif et Architecture Hybride

| | Flux hébergés (`SmartEnroll` / `SmartAccess`) | API autonomes | `SmartBatch` et `SmartReports` |
| :--- | :--- | :--- | :--- |
| **Effort d'intégration** | Faible — lien + webhook | Faible–Moyen — appel HTTP direct | Faible–Moyen — preset ou configuration |
| **Interface utilisateur** | Oui — interface hébergée ou API self-hosted | Non — serveur à serveur | Non — backend / portail |
| **Contrôles chaînés** | Oui — configurés dans Project Flow | Une source par requête | Oui — chaînage (`{{results.N.*}}`) + score + PDF |
| **Exécution** | Asynchrone (rythme utilisateur + webhook) | Synchrone (ou `202` via `async.verifik.co`) | Synchrone (`<= 5` lignes) ou Asynchrone (`> 5`) |

**Peut-on combiner ces approches ?** Oui : utilisez **SmartEnroll** pour l'inscription utilisateur, **Document Liveness** et **Face Search** contre la fraude et les doublons, **SmartReports** pour les dossiers PDF conformité et l'**API Usage / Rétention** pour le suivi budgétaire et le RGPD.

> **NOTE: Authentification dédiée**
La documentation complète d'authentification sans mot de passe, OIDC/JWKS, Passkeys et Step-Up est regroupée dans [Access API](/verifik-fr/access).

---

## Premiers pas

    }
      title="Authentification et Jetons"
      description="Obtenez votre JWT Bearer par e-mail/téléphone ou créez une clé API dans Smart-Agent."
      link="/verifik-fr/authentication/api-key-access-via-email"
      cta="Obtenir un jeton"
    />

    }
      title="Catalogue SmartCheck"
      description="Filtrez 51 pays et plus de 240 endpoints d'identité, KYB, véhicules et sanctions."
      link="/verifik-fr/smartcheck"
      cta="Explorer SmartCheck"
    />

    }
      title="Configurer les Webhooks"
      description="Recevez des événements signés HMAC pour SmartEnroll, SmartBatch et SmartAccess."
      link="/verifik-fr/resources/webhooks"
      cta="Configurer les webhooks"
    />

    }
      title="Connecter IA et MCP"
      description="Laissez Cursor, Claude ou VS Code inspecter les schémas et crédits via MCP."
      link="/verifik-fr/ai/mcp"
      cta="Connecter MCP"
    />
