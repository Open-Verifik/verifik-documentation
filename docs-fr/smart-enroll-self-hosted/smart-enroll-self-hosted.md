---
id: smart-enroll-self-hosted
title: "SmartEnroll: Self Hosted"
sidebar_label: "SmartEnroll : auto-hébergé"
description: "Accès programmatique à SmartEnroll pour des parcours KYC et d'inscription sur mesure"
slug: /smart-enroll-self-hosted
---

import { ClipboardList, Workflow, Palette, Link as LinkIcon, BarChart3, Shield } from 'lucide-react';
import CodeExamples from '@site/src/components/CodeExamples';
import ThemeToggle from '@site/src/components/ThemeToggle';

# SmartEnroll: Self-Hosted

L'**API SmartEnroll** donne un accès programmatique à toutes les fonctions de SmartEnroll et vous permet de créer des parcours KYC et d'inscription sur mesure, intégrés à vos systèmes existants. Elle convient aux entreprises qui veulent mieux maîtriser l'expérience utilisateur ou intégrer l'inscription à leurs applications.

## Présentation

L'API SmartEnroll permet de créer et gérer des projets KYC (Know Your Customer) par programmation, avec les mêmes capacités de vérification que l'interface SmartEnroll et un contrôle complet par API. La version 3 introduit une configuration simplifiée, étape par étape, qui facilite la création de parcours sur mesure tout en conservant souplesse et contrôle.

Que vous inscriviez des particuliers (KYC) ou des entreprises (KYB), l'API SmartEnroll offre une approche structurée pour recueillir les informations, vérifier les documents, effectuer les contrôles biométriques et s'intégrer à vos systèmes.

## Fonctionnalités principales

<div className="features-grid">
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><ClipboardList size={20} style={{display: 'inline', marginRight: '8px'}} />Project Management</h3>
      </div>
      <div className="card__body">
        <p>Create and manage KYC projects with full control over configuration, branding, and verification steps.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Workflow size={20} style={{display: 'inline', marginRight: '8px'}} />Project Flows</h3>
      </div>
      <div className="card__body">
        <p>Configure verification flows with document scanning, biometric verification, and background checks.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable project branding to match your brand identity and user experience requirements.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><LinkIcon size={20} style={{display: 'inline', marginRight: '8px'}} />API Integration</h3>
      </div>
      <div className="card__body">
        <p>Seamless integration with your existing systems through RESTful APIs and webhook notifications.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><BarChart3 size={20} style={{display: 'inline', marginRight: '8px'}} />Real-time Updates</h3>
      </div>
      <div className="card__body">
        <p>Step-by-step project configuration with real-time updates and validation feedback.</p>
      </div>
    </div>
  </div>
  <div className="feature-card">
    <div className="card">
      <div className="card__header">
        <h3><Shield size={20} style={{display: 'inline', marginRight: '8px'}} />Security First</h3>
      </div>
      <div className="card__body">
        <p>Enterprise-grade security with JWT authentication and comprehensive data protection compliance.</p>
      </div>
    </div>
  </div>
</div>

---

## Premiers pas

### Authentification

Toutes les requêtes API exigent un jeton JWT valide. Ajoutez-le dans l'en-tête Authorization :

```http
Authorization: Bearer <your_jwt_token>
```

### URL de base

-   **Production et mode sandbox** : `https://api.verifik.co`

:::tip Mode sandbox
Il n'existe pas d'hôte distinct de staging ou de sandbox. Tous les appels à l'API SmartEnroll visent `https://api.verifik.co` : activez le **mode Sandbox** de votre compte dans Smart-Agent pour tester sans dépenser de crédits. Voir [Mesure des MAU et mode sandbox](/verifik-fr/access/usage-mau-and-sandbox).
:::

### Exemple de démarrage rapide

Voici un exemple simple pour lister tous les projets via l'API :

<CodeExamples
url="/v3/projects"
method="GET"
query={{
  page: 1,
  limit: 10
}}
/>

### Ressources de l'API

L'API SmartEnroll propose deux ressources principales :

#### Projets

Gérez vos projets KYC en contrôlant entièrement la configuration, la marque et les paramètres de vérification.

-   **[Lister les projets](/verifik-fr/resources/projects/list-all-projects)** - Récupérer tous les projets
-   **[Récupérer un projet](/verifik-fr/resources/projects/retrieve-a-project)** - Obtenir les détails d'un projet
-   **[Créer un projet](/verifik-fr/resources/projects/projects-create)** - Créez de nouveaux projets
-   **[Mettre à jour un projet](/verifik-fr/resources/projects/update-a-project)** - Modifier la configuration du projet
-   **[Supprimer un projet](/verifik-fr/resources/projects/projects-delete)** - Supprimez des projets

#### Flux de projet

Configurez les flux de vérification et gérez les paramètres propres au projet.

-   **[Mettre à jour le flux de projet](../resources/project-flows/project-flows-update)** - Modifier les paramètres du flux de vérification
-   **[Supprimer un flux de projet](../resources/project-flows/project-flows-delete)** - Supprimez des flux de projet

---

## Format de réponse

Toutes les réponses de l'API suivent le même format :

### Réponse de succès

```json
{
    "data": {
        // Response data
    },
    "total": 0,
    "limit": 0,
    "page": 0,
    "pages": 0
}
```

### Réponse d'erreur

```json
{
    "message": "Error description",
    "code": "ERROR_CODE"
}
```

---

## Limites de débit

-   **Opérations sur les projets** : 100 requêtes par minute et par utilisateur
-   **Opérations sur les flux de projet** : 50 requêtes par minute et par utilisateur
-   **Vérification de documents** : 20 requêtes par minute et par utilisateur
-   **Vérification biométrique** : 10 requêtes par minute et par utilisateur
-   **Vérifications d'antécédents** : 5 requêtes par minute et par utilisateur

---

## Créer un projet KYC

SmartEnroll version 3 propose un processus structuré en 6 étapes pour créer des projets KYC (Know Your Customer) pour particuliers. Chaque étape s'appuie sur la précédente, ce qui permet de configurer votre parcours progressivement.

### Comprendre les publics cibles des projets

Avant de commencer, il est important de comprendre les deux types de projets :

-   **Particulier (KYC)** - Pour inscrire des personnes
-   **Entreprise (KYB)** - Pour inscrire des sociétés et leurs représentants légaux _(traité dans une documentation distincte)_

Ce guide porte sur les **projets KYC pour particuliers**.

---

## Étape 1 : configuration de base

La première étape pose les bases de votre projet KYC : informations générales, conformité et paramètres de protection des données exigés par la réglementation.

### Ce que vous allez configurer

-   **Nom du projet** - Un nom descriptif pour votre projet KYC
-   **Pays autorisés** - Pays où les utilisateurs peuvent s'inscrire. Utilisez des noms de pays précis ou `"All"` pour tous les autoriser. Cette liste est distincte de l'acceptation des documents (étape 3).
-   **E-mail de contact** - Adresse pour les communications liées au projet
-   **URL de confidentialité et de conditions** - Liens vers votre politique de confidentialité et vos conditions d'utilisation
-   **Informations de protection des données** - Coordonnées de votre délégué à la protection des données (exigées par le RGPD)

### Example: Create a Basic Project

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["All"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    target: "personal"
  }}
/>

:::tip Informations de protection des données
Le champ `dataProtection` est requis pour respecter les réglementations sur la vie privée comme le RGPD. Fournissez des informations exactes sur votre délégué à la protection des données ou votre contact confidentialité.
:::

---

## Étape 2 : formulaire d'inscription

Configurez les informations à recueillir au début de l'inscription. Cette étape définit la collecte initiale, avant la vérification des documents.

### Ce que vous allez configurer

-   **Nom complet** - Recueillir ou non le nom complet (requis)
-   **Format du nom** - Un seul champ, ou prénom et nom séparés
-   **E-mail** - Recueillir et vérifier ou non les adresses e-mail
-   **Passerelle e-mail** - Mode d'envoi des e-mails de vérification (Mailgun ou aucun)
-   **Téléphone** - Recueillir et vérifier ou non les numéros de téléphone
-   **Passerelle téléphonique** - Mode d'envoi des codes (SMS, WhatsApp, les deux ou aucun)
-   **Champs supplémentaires** - Champs personnalisés selon vos besoins
-   **Affichage confidentialité et conditions** - Afficher ou non les cases de consentement

### Example: Configure Sign-Up Form

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Options de format du nom

-   **together** - Un seul champ pour le nom complet (p. ex. « John Doe »)
-   **separate** - Champs distincts pour le prénom et le nom

Choisissez selon vos exigences régionales et l'expérience utilisateur souhaitée.
:::

---

## Étape 3 : vérification des documents

Configurez la vérification des pièces d'identité. Cette étape est essentielle pour la conformité KYC et la vérification d'identité.

### Ce que vous allez configurer

-   **Exigence de l'étape Documents** - Vérification obligatoire, facultative ou ignorée
-   **Limite de tentatives** - Nombre maximal d'envois (1 à 5)
-   **Types de documents** - Documents acceptés par pays (pièce d'identité, passeport, permis de conduire)
-   **Méthodes de vérification** - Mode de validation des documents (numérisation, envoi ou les deux)
-   **Vérification avancée** - Contrôles supplémentaires : vérification des informations, filtrage ou antécédents judiciaires

### Catégories de documents

Pour le KYC des particuliers, vous pouvez configurer ces types de documents :

-   **government_id** - Cartes d'identité officielles
-   **passport** - Passeports internationaux
-   **license** - Permis de conduire

### Example: Configure Document Verification

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        document: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              },
              {
                active: true,
                documentCategory: "license",
                documentTemplates: []
              }
            ]
          },
          {
            country: "Canada",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::warning Types de documents par pays
Chaque pays doit avoir au moins une configuration de document active lorsque l'étape n'est pas ignorée. Configurez les types selon les usages de chaque pays. `"All"` dans `allowedCountries` ne crée **pas** automatiquement de lignes `documentTypes` : ajoutez les pays un par un.
:::

:::info Catalogue vide ou configuration incomplète
Un message de catalogue vide signifie qu'il n'existe aucun modèle de prompt approuvé pour ce **pays + catégorie** (y compris les modèles globaux `World`). Par exemple, les **États-Unis** n'ont souvent pas de modèle `government_id`, mais de nombreux permis de conduire d'État sous `license`. Les erreurs de configuration incomplète signifient qu'une ligne a une valeur `country` vide ou une catégorie active sans modèle valide : choisissez un pays sur chaque ligne et laissez inactives les catégories vides.
:::

:::tip Langues et e-mails OTP
Définissez `defaultLanguage` sur le projet (par exemple `"es"`) pour que les nouveaux inscrits et les e-mails OTP utilisent cette langue lorsque `language` est omis. Lors de la création d'une inscription d'application ou d'une validation d'e-mail via l'API, vous pouvez toujours transmettre `language: "es"`. Le SDK SmartEnroll hébergé utilise la langue par défaut du projet, puis envoie la langue active de l'interface dans les requêtes OTP. Personnaliser les textes espagnols dans l'éditeur de modèles d'e-mail n'enregistre que des remplacements.
:::

### Exigences des étapes

-   **mandatory** - Les utilisateurs doivent terminer la vérification des documents pour continuer
-   **optional** - Les utilisateurs peuvent ignorer la vérification des documents
-   **skip** - La vérification des documents n'est pas incluse dans le parcours

---

## Étape 4 : détection de vivacité

Configurez la vérification biométrique pour garantir la présence physique de l'utilisateur pendant l'inscription. Cette étape utilise la reconnaissance faciale et la détection de vivacité pour prévenir la fraude.

### Ce que vous allez configurer

-   **Exigence de l'étape Vivacité** - Vérification biométrique obligatoire, facultative ou ignorée
-   **Limite de tentatives** - Nombre maximal de tentatives de vérification de vivacité (1 à 5)
-   **Score de vivacité** - Score minimal pour confirmer que l'utilisateur est réel (0.52 - 0.90)
-   **Score de comparaison** - Score minimal pour associer le visage à la photo du document (`0.65`–`0.95` ; `0.85` par défaut). Les portraits imprimés (cédulas colombiennes usées et documents similaires d'autres pays) obtiennent souvent un score plus bas face à un selfie en direct ; `0.65` est le minimum de la version hébergée, si vous acceptez un risque plus élevé de fausse acceptation.
-   **Mode de recherche** - Compromis entre vitesse et précision (FAST ou ACCURATE)

### Example: Configure Liveness Detection

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      steps: {
        liveness: "mandatory"
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::tip Scores de vivacité

-   **minScore (0.65 recommandé)** - Un score plus bas convient aux caméras de faible qualité, mais peut augmenter les faux positifs
-   **searchMinScore (0.80 recommandé)** - Un score plus élevé améliore la correspondance visage-document, mais exige une meilleure qualité d'image

Commencez par les valeurs recommandées, puis ajustez selon vos exigences de sécurité et les retours des utilisateurs.
:::

### Modes de recherche

-   **FAST** - Optimisé pour la vitesse, adapté à la plupart des cas
-   **ACCURATE** - Plus lent mais plus précis, recommandé pour les applications à haute sécurité

---

## Étape 5 : intégrations

Connectez votre projet KYC à des systèmes externes, configurez des webhooks pour des notifications en temps réel et définissez les redirections après l'inscription.

### Ce que vous allez configurer

-   **URL de redirection** - Où envoyer les utilisateurs après l'inscription (requis)
-   **Webhook** - Endpoint qui reçoit les événements d'inscription en temps réel
-   **Intégration de liste noire** - Se connecter à des bases externes pour empêcher l'inscription
-   **Intégration API** - Relier votre base clients pour valider les données

### Example: Configure Integrations

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    projectFlow: {
      target: "personal",
      type: "onboarding",
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: "64b2c3d4e5f678901234567",
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

:::info Intégration des listes noires
La liste noire permet de connecter une base de données externe. Les utilisateurs trouvés dans cette base ne pourront pas terminer l'inscription. Définissez `source` sur "API" ou "CSV" et configurez la connexion correspondante.
:::

### Sources d'intégration

-   **NONE** - Aucune intégration externe
-   **API** - Se connecter à un endpoint d'API RESTful
-   **CSV** - Importer un fichier CSV (bientôt disponible)

### Stratégies d'intégration

-   **none** - Autoriser tous les utilisateurs à s'inscrire
-   **blacklist** - Empêcher l'inscription des utilisateurs trouvés dans la base externe

---

## Étape 6 : personnalisation de l'interface utilisateur

Personnalisez l'apparence de votre parcours d'inscription selon votre identité de marque. Cette étape est facultative mais recommandée pour une expérience fluide.

### Ce que vous allez configurer

-   **Logo** - Logo de votre entreprise (affiché en haut)
-   **Couleur d'arrière-plan** - Couleur principale de l'arrière-plan
-   **Couleur des boutons** - Couleur du bouton principal
-   **Couleur du texte des boutons** - Couleur du texte affiché sur les boutons
-   **Couleur des titres** - Couleur des titres et intertitres
-   **Couleur du texte** - Couleur du corps de texte
-   **Image** - Image de fond ou décorative
-   **Couleur de fond de l'image** - Couleur de fond de la zone d'image

### Example: Configure Branding

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: "https://example.com/background.jpg"
    }
  }}
/>

:::tip Recommandations sur les couleurs

-   Utilisez un contraste élevé entre le texte et le fond pour l'accessibilité
-   Testez vos couleurs sur ordinateur et sur mobile
-   Veillez à ce que les boutons ressortent sur le fond
-   Tenez compte de votre charte graphique dans le choix des couleurs
    :::

---

## Exemple de projet complet

Voici un exemple complet de création d'un projet KYC entièrement configuré en une seule requête :

<CodeExamples
url="/projects"
method="POST"
body={{
    name: "Customer Onboarding - North America",
    allowedCountries: ["United States", "Canada"],
    contactEmail: "compliance@example.com",
    privacyUrl: "https://example.com/privacy",
    termsAndConditionsUrl: "https://example.com/terms",
    target: "personal",
    dataProtection: {
      name: "Jane Smith",
      email: "dpo@example.com",
      address: "123 Business Plaza",
      city: "New York",
      country: "United States",
      postalCode: "10001"
    },
    branding: {
      backgroundColor: "#ffffff",
      buttonColor: "#2563eb",
      buttonTextColor: "#ffffff",
      titleColor: "#1e293b",
      textColor: "#475569",
      imageBackgroundColor: "#f1f5f9",
      logo: "https://example.com/logo.png",
      image: ""
    },
    projectFlow: {
      target: "personal",
      type: "onboarding",
      status: "draft",
      version: 3,
      signUpForm: {
        fullName: true,
        fullNameStyle: "together",
        email: true,
        emailGateway: "mailgun",
        phone: true,
        phoneGateway: "sms",
        allowAdditionalFields: false,
        additionalFields: [],
        showPrivacyNotice: true,
        showTermsAndConditions: true
      },
      steps: {
        document: "mandatory",
        liveness: "mandatory"
      },
      documents: {
        attemptLimit: 3,
        verificationMethods: ["scan", "upload"],
        documentTypes: [
          {
            country: "United States",
            configurations: [
              {
                active: true,
                documentCategory: "government_id",
                documentTemplates: []
              }
            ]
          }
        ],
        screening: false,
        informationVerification: false,
        criminalHistoryVerification: false
      },
      liveness: {
        attemptLimit: 3,
        minScore: 0.65,
        searchMinScore: 0.80,
        searchMode: "FAST"
      },
      integrations: {
        redirectUrl: "https://example.com/onboarding-complete",
        webhook: null,
        source: "NONE",
        strategy: "none",
        apiUrl: "",
        apiTestType: "email",
        apiTestValue: ""
      }
    },
    projectFlowType: "onboarding"
  }}
/>

---

## Gestion du cycle de vie des projets

### Activer votre projet

Une fois toutes les étapes configurées, changez le statut du projet pour le mettre en ligne :

<CodeExamples
url="/projects/{id}"
method="PUT"
params={{ id: "64a1b2c3d4e5f6789012345" }}
body={{
    status: "active",
    projectFlow: {
      status: "active"
    }
  }}
/>

### Valeurs du statut du projet

-   **draft** - Projet en cours de configuration, inaccessible aux utilisateurs finaux
-   **active** - Projet en ligne, inscriptions acceptées
-   **paused** - Projet temporairement désactivé, aucune nouvelle inscription acceptée

:::warning Avant l'activation
Vérifiez que toutes les étapes requises sont configurées et testées avant de passer le statut à "active". Les utilisateurs ne pourront pas terminer l'inscription si des étapes requises manquent ou sont mal configurées.
:::

---

## Modèles d'intégration

### Configuration progressive

Créez votre projet étape par étape, comme dans l'interface SmartEnroll :

1. **Créer** le projet avec les informations de base
2. **Configurez** les champs du formulaire d'inscription
3. **Configurer** la vérification des documents
4. **Activez** la détection de vivacité
5. **Connecter** les intégrations et les webhooks
6. **Personnaliser** la marque et l'apparence
7. **Activer** le projet

Cette approche facilite la gestion des erreurs et la validation à chaque étape.

### Configuration en une seule requête

Créez un projet complet en un seul appel si toute la configuration est prête. Idéal pour :

-   Création automatisée de projets
-   Déploiements à partir de modèles
-   La migration depuis d'autres systèmes

:::tip Bonne pratique
Utilisez l'approche progressive pour créer des projets manuellement ou via une interface. Utilisez la requête unique pour l'automatisation et les modèles.
:::

---

## Assistance

Pour obtenir une assistance technique et de l'aide sur la documentation de l'API :

-   **Documentation** : consultez notre [portail développeurs](https://docs.verifik.co)
-   **Assistance** : contactez notre équipe d'assistance
-   **Statut** : consultez notre [page d'état de l'API](https://ai.verifik.co/smart-monitor/status-check)

:::tip Obtenir de l'aide
Lorsque vous contactez le support, indiquez l'identifiant du projet, l'endpoint et les détails de la requête et de la réponse pour une aide plus rapide.
:::

:::warning Important
Testez toujours soigneusement votre intégration dans l'environnement de développement avant de la déployer en production.
:::
