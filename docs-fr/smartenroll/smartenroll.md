---
id: smartenroll
title: "SmartEnroll"
description: "Une solution sans code pour une inscription des utilisateurs sûre et fluide"
slug: /smartenroll
---

import { Mail, Phone, ScanFace, FileText, Database, Palette } from 'lucide-react';

# SmartEnroll

**SmartEnroll** est une solution sans code pour une inscription des utilisateurs sûre et fluide. Les entreprises réunissent dans un parcours à leur marque la vérification de l'e-mail, du téléphone et de la biométrie, la validation de documents, le filtrage LCB-FT (AML), la détection de falsification et plus encore, sans développement d'interface complexe.

:::tip Hébergé ou auto-hébergé
Ce guide explique comment configurer un **flux SmartEnroll hébergé** dans [Smart-Agent](https://ai.verifik.co/smart-enroll/projects). Besoin d'un contrôle complet du backend ou de votre propre interface ? Voir le [compagnon de l'API SmartEnroll](/verifik-fr/smartenroll/smartenroll-api-companion) et [SmartEnroll auto-hébergé](/verifik-fr/smart-enroll-self-hosted).
:::

## Présentation

SmartEnroll est une solution KYC (Know Your Customer) complète qui simplifie l'inscription tout en respectant les normes de sécurité les plus strictes. Elle offre une suite complète d'outils, dont la **vivacité des documents** à l'étape 2 et les identifiants biométriques à divulgation nulle **HumanID (HumanAuthn)**, personnalisables via le tableau de bord, l'API REST ou [Verifik MCP](/verifik-fr/ai/mcp).

:::info HumanID (HumanAuthn) est désormais intégré à SmartEnroll
**HumanAuthn** est désormais intégré aux ProjectFlows de SmartEnroll (`projectFlow.humanAuthn`, `projectFlow.liveness.kycType` et `projectFlow.storage.provider: "ipfs" | "cloud" | "none"`). Lorsqu'il est activé, terminer un flux SmartEnroll crée automatiquement un identifiant **HumanID** respectueux de la vie privée (associé à `AppRegistration.zelfKey` et émis dans `onboarding_app_registration_completed`), sans parcours produit distinct.
:::

:::tip Étape 2 : vivacité automatique des documents
Activez `projectFlow.documents.documentLiveness` pour lancer automatiquement, pendant la capture, la détection d'attaques par présentation en 4 analyses (écran, copie imprimée, remplacement du portrait, manipulation numérique). Un échec émet `onboarding_document_liveness_failed` avant de renvoyer HTTP `409 document_liveness_failed` ; une réussite ajoute le résumé `documentLiveness` à l'enregistrement `DocumentValidation`.
:::

## Fonctionnalités principales

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Mail size={20} style={{display: 'inline', marginRight: '8px'}} />Email Verification</h3>
      </div>
      <div className="card__body">
        <p>Validate email addresses with OTP verification to ensure authentic user registration.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Phone size={20} style={{display: 'inline', marginRight: '8px'}} />Phone Verification</h3>
      </div>
      <div className="card__body">
        <p>Verify phone numbers via SMS and WhatsApp for secure user authentication.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><ScanFace size={20} style={{display: 'inline', marginRight: '8px'}} />Biometric Verification</h3>
      </div>
      <div className="card__body">
        <p>Advanced facial recognition and liveness detection for secure identity verification.</p>
      </div>
    </div>
  </div>
</div>

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Scanning &amp; Liveness</h3>
      </div>
      <div className="card__body">
        <p>Scan government-issued documents and detect screen replays, printed copies, portrait swaps, and digital edits with <a href="/verifik-fr/resources/document-liveness">Document Liveness</a>.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Database size={20} style={{display: 'inline', marginRight: '8px'}} />Database Screening</h3>
      </div>
      <div className="card__body">
        <p>Comprehensive background checks against government databases and blacklists.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Palette size={20} style={{display: 'inline', marginRight: '8px'}} />Custom Branding</h3>
      </div>
      <div className="card__body">
        <p>Fully customizable interface to match your brand identity and requirements.</p>
      </div>
    </div>
  </div>
</div>

---

## Guide de configuration

Suivez ces 7 étapes pour configurer votre projet SmartEnroll :

### 1. Configuration de base

<img src="/img/smartenroll/smart-enroll-basic-setup.png" alt="Configuration de base" />

#### Informations du projet

Cette section contient les paramètres principaux du projet. Chaque champ a un rôle précis :

-   **Nom du projet** : champ requis. Ce nom sera utilisé pour toutes les références au projet dans l'écosystème Verifik.
-   **Pays autorisés** : pays auxquels s'applique le processus KYC. Choisissez des pays précis ou **All** (monde entier) pour tous les autoriser. Cette liste est distincte de l'acceptation des documents (étape Documents).
-   **E-mail** : adresse associée au projet, pour toute correspondance à son sujet.
-   **Politique de confidentialité (URL)** : champ obligatoire contenant le lien vers votre politique de confidentialité, afin de respecter les lois locales et internationales sur la protection des données.
-   **Conditions générales (URL)** : lien vers vos conditions générales, présentées à l'utilisateur final pendant le KYC.

#### Coordonnées du délégué à la protection des données (DPO) :

-   **Nom du responsable** : représentant légal du projet ou délégué à la protection des données désigné.
-   **E-mail** : adresse de la personne chargée de la protection des données et de la conformité.
-   **Adresse** : adresse principale (facultatif).
-   **Pays, ville, code postal** : localisation du délégué à la protection des données, parfois exigée par la réglementation.

:::tip Remarque importante
Cette phase garantit que les aspects juridiques et les réglages de base sont prêts avant l'étape suivante.
:::

---

### 2. Formulaire d'inscription

<img src="/img/smartenroll/smart-enroll-signup.png" alt="Configuration du formulaire d'inscription" />

À cette étape, configurez les champs à recueillir auprès de l'utilisateur final lors de l'inscription.

-   **Nom complet** : la saisie du nom est flexible. Vous pouvez choisir entre :
    -   Prénom et nom ensemble (un seul champ).
    -   Prénom et nom séparés (deux champs distincts).
-   **E-mail** : activez ou non la validation de l'adresse avec « Validate » ou « Don't validate ».
-   **Téléphone** : choisissez le mode de vérification :
    -   WhatsApp
    -   SMS
    -   Les deux (WhatsApp et SMS)
    -   Ne pas valider (ignorer la vérification du téléphone).
-   **Afficher les conditions générales** : affiche ou non ce texte lors de l'inscription.
-   **Afficher la politique de confidentialité** : de la même façon, affiche ce texte lors de l'inscription.
-   **Rôle et entreprise** : champs facultatifs, activés ou désactivés selon vos besoins.

:::tip Remarque importante
Cette étape offre de la souplesse dans la collecte tout en présentant les accords nécessaires (conditions et politique de confidentialité) à l'utilisateur.
:::

---

### 3. Numérisation des documents

<img src="/img/smartenroll/smart-enroll-documents.png" alt="Configuration de la numérisation" />

À cette étape, configurez la vérification des documents d'identité.

-   **Documents valides** : la plateforme numérise et vérifie différents documents officiels. Choisissez ceux acceptés pour votre KYC. Options courantes :
    -   Pièce d'identité officielle
    -   Passeport
    -   Permis de conduire
-   **Limite de tentatives** : nombre d'échecs de numérisation autorisés avant blocage, de 3 à 10. Ce réglage est essentiel pour limiter la fraude et bien utiliser les ressources.

<img src="/img/smartenroll/smart-enroll-documents-verification-methods.png" alt="Méthodes de vérification des documents" />

-   **Méthodes de vérification d'identité** :
    -   **Option 1** : envoyer une copie numérique de la pièce d'identité.
    -   **Option 2** : numériser la pièce physique avec la caméra pour une vérification en temps réel.
-   **Filtrage de bases de données** : des contrôles supplémentaires peuvent être effectués dans les bases de données publiques. Vous pouvez ajouter :
    -   **Vérification auprès des sources officielles** : compare les informations extraites aux registres officiels pour vérifier l'authenticité du document.
    -   **Vérification du casier judiciaire** : interroge des bases de données pour savoir si la personne a un casier.

:::tip Remarque importante
Cette étape définit les méthodes d'authentification des documents, avec une sécurité renforcée par des contrôles externes.
:::

:::info Pays autorisés et pays des documents
Les **pays autorisés** (Basic setup) déterminent qui peut s'inscrire. Les **pays des documents** (cette étape) déterminent les pays et catégories de documents acceptés. Aucune option ne crée les configurations pour tous les pays : ajoutez-les un par un et n'activez que les catégories ayant des modèles au catalogue.
:::

:::warning Le catalogue vide concerne une catégorie
“« No documents found for this country in the catalog » concerne une **catégorie précise** (Government ID, License ou Passport), pas forcément tout le pays. Par exemple, les **États-Unis** peuvent n'avoir aucun modèle Government ID alors que de nombreux **permis de conduire d'État** existent sous **License**. Laissez les catégories vides inactives et activez License (ou Passport) lorsque des modèles apparaissent. Si une ligne est incomplète ou le pays non sélectionné, l'enregistrement est bloqué jusqu'à ce que vous choisissiez un pays et gardiez au moins une catégorie active valide.
:::

---

### 4. Enregistrement biométrique

<img src="/img/smartenroll/smart-enroll-liveness.png" alt="Configuration de l'enregistrement biométrique" />

**Enregistrement biométrique :** partie biométrique du parcours, où le visage de l'utilisateur est contrôlé pour confirmer sa présence.

-   **Limite de tentatives** : nombre d'échecs de vivacité autorisés avant blocage, de 3 à 10.
-   **Score de vivacité :** seuil de détection de vivacité. Il détermine la rigueur avec laquelle le système vérifie qu'il s'agit d'une personne réelle, et non d'une image ou d'une vidéo. La valeur recommandée par défaut est 50 %, adaptée à la plupart des appareils.
-   **Score de comparaison :** précision de la comparaison (1:1) entre le visage et le document. Plus il est élevé, plus la correspondance exigée est stricte. La valeur hébergée par défaut et recommandée est **85 % (`0.85`)**. SmartEnroll hébergé accepte **`0.65`–`0.95`** ; l'API directe de reconnaissance faciale accepte **`0.67`–`0.95`**. Les portraits imprimés sont souvent délavés, rayés ou de faible résolution : certaines cédulas colombiennes sont particulièrement abîmées, et le même problème existe dans d'autres pays. Un selfie comparé à une photo imprimée obtient un score plus bas que deux images en direct. Descendre vers **65 % (`0.65`)** réduit les rejets injustifiés, mais augmente le risque de fausse acceptation. Gardez `0.85`, sauf si de vrais utilisateurs échouent.

:::warning Avis de sécurité
Des scores élevés renforcent la sécurité mais peuvent augmenter les faux rejets. Testez avec vos utilisateurs pour trouver le bon équilibre. `cropFace` côté serveur n'est pas pris en charge par les API de comparaison faciale : envoyez des images centrées sur le visage ou recadrez côté client.
:::

Pour lire les scores par programmation après l'inscription (populates, webhooks, seuils), voir le [compagnon de l'API SmartEnroll](/verifik-fr/smartenroll/smartenroll-api-companion).

---

### 5. Connecter une base de données

Cette étape relie votre KYC à des bases externes ou à des listes CSV, comme les listes noires. Elle s'adapte à la taille, au type et à la fréquence de mise à jour de vos données.

#### Gestion de la liste noire : importer un CSV ou se connecter par API

##### 1. Importer une liste noire (CSV)

<img src="/img/smartenroll/csv-blacklist.png" alt="Import d'une liste noire CSV" />

-   **Quand utiliser un CSV** :

    -   **Listes stables ou petites** : idéal pour une liste réduite qui change rarement, par exemple quelques centaines de fraudeurs connus ou d'entités bloquées.
    -   **Pas de base de données ou système simple** : si vous n'avez pas de base dynamique ou souhaitez éviter l'intégration, un CSV est une solution simple, utile aux petites entreprises ou aux ressources techniques limitées.
    -   **Gestion hors ligne** : si l'accès à internet est limité ou si vous tenez vos listes à la main (Excel, par exemple), l'import d'un CSV permet des mises à jour périodiques sans connexion permanente.

-   **Fonctionnement** :

    -   Vous pouvez importer un fichier CSV contenant jusqu'à **500 entrées par chargement**. Elles représentent les personnes ou entités à bloquer.
    -   Une fois la liste importée, la plateforme **restreint l'accès** de toute personne y figurant, qui ne pourra pas terminer le KYC.

-   **Principaux avantages** :
    -   **Simplicité** : ni API à configurer, ni base à tenir à jour. Importez vos CSV selon vos besoins.
    -   **Peu d'entretien** : adapté si vos listes changent rarement.
    -   **Économique** : aucune infrastructure ni aucun service supplémentaire pour gérer des bases dynamiques.

##### 2. Connexion par API : gestion dynamique de la liste noire

<img src="/img/smartenroll/api-blacklist.png" alt="Connexion d'une liste noire par API" />

-   **Quand utiliser une API** :

    -   **Listes dynamiques et souvent mises à jour** : idéal pour de grandes listes qui changent sans cesse, avec un gros volume de clients ou une synchronisation automatique avec des systèmes tiers.
    -   **Base centralisée** : si vous disposez déjà d'une base centralisée, l'API applique ses données en temps réel pendant le KYC.
    -   **Sources multiples** : si la liste provient de plusieurs sources, une API permet de toutes les intégrer.

-   **Fonctionnement** :

    -   Vous fournissez un **endpoint d'API** que le système interroge pour obtenir la liste noire.
    -   À chaque tentative d'inscription ou de KYC, le système interroge l'API pour savoir si la personne figure sur la liste.
    -   Tout ajout ou retrait est immédiatement pris en compte dans le KYC, sans intervention manuelle.

-   **Principaux avantages** :
    -   **Mises à jour en temps réel** : votre liste reste toujours à jour, chaque changement étant pris en compte aussitôt.
    -   **Efficacité** : pour les listes volumineuses ou changeantes, l'API réduit le travail manuel et les erreurs.
    -   **Évolutivité** : l'API accompagne votre croissance, accepte de plus grands volumes et s'intègre à d'autres systèmes.

#### Intégrations

<img src="/img/smartenroll/smart-enroll-integrations.png" alt="Configuration des connexions du projet" />

**Intégration webhook :**

-   Vous pouvez aussi configurer un **webhook** pour être averti à chaque nouvel ajout ou lorsqu'une personne de la liste tente d'accéder au système, ce qui renforce la surveillance en temps réel.

**URL de redirection :**

-   Après le KYC, l'utilisateur est redirigé vers l'URL que vous configurez selon votre parcours (tableau de bord, autre action ou simple page de remerciement).

---

### 6. Personnaliser le style

<img src="/img/smartenroll/smart-enroll-user-interface.png" alt="Personnalisation du style" />

Cette section permet de personnaliser entièrement l'aspect visuel du parcours KYC :

-   **Logo** : importez le logo de votre entreprise, affiché tout au long du KYC.
-   **Image** : ajoutez des images pour une expérience plus personnalisée.
-   **Couleurs** : choisissez une palette conforme à votre marque. Options :
    -   Couleur du titre
    -   Couleur du texte
    -   Couleur des boutons
    -   Couleur d'arrière-plan
    -   Couleur de fond droite (pour certains composants).
-   **Apparence de la vérification** : choisissez le design des pages. Le plus récent est **Pass**, qui déduit les autres couleurs de celle de vos boutons. Voir [ses écrans](/verifik-fr/smartenroll/new-screens).

:::tip Remarque importante
La personnalisation aligne l'application client Verifik sur la charte de votre marque.
:::

---

### 7. Inviter votre équipe

<img src="/img/smartenroll/smart-enroll-invite-members.png" alt="Invitation du personnel" />

-   **Membres du projet** : invitez des membres de l'équipe à collaborer. Chacun reçoit un rôle, comme "editor", qui définit ses droits dans le projet.
-   **Inviter des membres** : recherchez et invitez des membres de votre espace de travail.

:::tip Remarque importante
Cette fonction facilite la collaboration et la gestion des rôles.
:::

---

## Langue et e-mails

### Langue de l'interface du participant

Dans **Basic setup**, définissez **Default language** pour le projet (par exemple l'espagnol). Les nouveaux inscrits qui n'ont pas encore choisi de langue ouvrent SmartEnroll / SmartAccess dans celle-ci. Ils peuvent en changer à tout moment avec le **sélecteur de langue** ; le choix est enregistré dans le navigateur.

Priority: saved browser preference → project default language → browser locale → English.

### Langue des OTP / e-mails Verifik

Choisir **Español** (ou une autre langue) dans l'éditeur de modèles d'e-mail permet de **personnaliser les textes de cette langue**. Cela n'impose **pas** l'envoi de tous les e-mails en espagnol.

En production, les e-mails d'OTP utilisent :

1. La valeur `language` de la session ou de la requête API (le SDK envoie la langue active de l'interface), ou
2. La **Default language** du projet lorsque `language` est omis, ou
3. `en` en dernier recours.

Des textes espagnols par défaut existent lorsque la langue retenue est `es` ; la personnalisation sous l'onglet Español est facultative. Utilisez **Send Test** dans cet onglet pour un aperçu : cela ne change pas à lui seul la langue d'envoi en production.

:::note Langue du compte client
Changer la langue du compte client dans l'administration Verifik ne modifie **pas** la langue des e-mails OTP de SmartEnroll.
:::

---

## Reprendre une inscription incomplète

Si un utilisateur quitte SmartEnroll hébergé avant la fin, conservez le `_id` de l'App Registration, puis appelez `POST /v2/app-registrations/{id}/resend-link`. Redirigez-le vers `data.link`. Ne réutilisez pas un jeton de création expiré et ne renvoyez pas le formulaire avec le même e-mail : cela affiche **already registered**.

Guide complet : [Reprendre une inscription incomplète](/verifik-fr/smartenroll/resume). API : [Renvoyer un lien d'App Registration](/verifik-fr/resources/app-registrations/resend-an-app-registration-link).

---

## Bonnes pratiques

### Recommandations de sécurité

1. **Fixer des limites adaptées** : réglez le nombre d'essais selon vos besoins de sécurité et d'expérience utilisateur.
2. **Utiliser les scores recommandés** : commencez par ces valeurs, puis ajustez selon vos tests.
3. **Mettre à jour les listes noires** : tenez-les à jour pour garder leur efficacité.
4. **Surveiller les webhooks** : mettez en place un suivi des notifications pour réagir vite aux événements de sécurité.

### Conseils pour l'expérience utilisateur

1. **Donner des consignes claires** : indiquez aux utilisateurs les documents acceptés.
2. **Optimiser pour mobile** : vérifiez le parcours sur mobile, car beaucoup d'utilisateurs s'inscrivent depuis leur téléphone.
3. **Garder une marque cohérente** : utilisez la personnalisation tout au long du parcours.
4. **Tester à fond** : essayez le parcours complet avec différents scénarios avant la mise en ligne.

### Points de conformité à prendre en compte

1. **Protéger les données** : votre politique de confidentialité et vos conditions doivent être complètes et conformes à la réglementation locale.
2. **Documenter** : conservez la trace de la configuration KYC pour les audits.
3. **Réviser régulièrement** : revoyez et mettez à jour votre KYC pour rester conforme.

---

## Assistance

Pour une assistance technique ou une aide à la mise en œuvre, contactez notre support ou consultez notre portail développeur.

:::tip Astuce
Commencez par la configuration de base, puis ajoutez des étapes de vérification au fil de votre prise en main.
:::

:::warning Important
Testez toujours votre parcours KYC dans un environnement sandbox avant la mise en production.
:::
