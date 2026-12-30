---
id: smartenroll-kyc-flow
title: "Parcours KYC SmartEnroll - Guide de l'utilisateur final"
sidebar_label: "Parcours KYC SmartEnroll - Guide de l'utilisateur final"
description: "Guide complet, étape par étape, de la vérification KYC SmartEnroll du point de vue de l'utilisateur final"
slug: /smartenroll/smartenroll-kyc-flow
---

import { User, Mail, Phone, FileText, ScanFace, CheckCircle, AlertCircle } from 'lucide-react';

# Parcours KYC SmartEnroll - Guide de l'utilisateur final

Le **flux KYC SmartEnroll** est un processus complet de vérification d'identité qui guide l'utilisateur dans une inscription sécurisée. Il combine la validation de l'e-mail, la vérification du téléphone, la numérisation de documents et l'authentification biométrique pour un haut niveau de sécurité et de conformité.

:::tip Projets avec le design Pass
Les écrans y sont différents. Consultez la [nouvelle apparence de SmartEnroll](/verifik-fr/smartenroll/new-screens), avec des images de chaque étape.
:::

## Présentation

Le flux KYC SmartEnroll est conçu pour être intuitif tout en respectant des normes de sécurité strictes. Il prend généralement quelques minutes et guide l'utilisateur à chaque étape avec des instructions claires et un retour visuel.

## Vue d'ensemble du parcours

La vérification KYC complète comprend les étapes suivantes :

1. **Création du compte** - Créer un compte avec ses informations personnelles
2. **Vérification de l'e-mail** - Confirmer l'adresse avec un code OTP
3. **Vérification du téléphone** - Confirmer le numéro par SMS ou WhatsApp
4. **Instructions KYC** - Lire les consignes de vérification des documents et de biométrie
5. **Choix du document** - Choisir le type de pièce d'identité à vérifier
6. **Envoi du document** - Photographier et envoyer le recto et le verso
7. **Traitement du document** - Extraction OCR et validation des données
8. **Vérification biométrique** - Effectuer la détection de vivacité et la reconnaissance faciale
9. **Fin** - Confirmation de la réussite de la vérification KYC

---

## Guide étape par étape

### Étape 1 : inscription du compte

<img src="/img/smartEnroll-end-user/1-sign-up-form.png" alt="Formulaire d'inscription" />

L'inscription commence par la création d'un compte. L'utilisateur doit fournir les informations essentielles :

#### Informations requises

- **Champs de nom** :
  - **Prénom** : prénom de l'utilisateur (p. ex. « Sofia »)
  - **Nom** : nom de famille de l'utilisateur (p. ex. « Davis »)
  - :::important Important
    Le nom doit être saisi exactement tel qu'il figure sur la pièce d'identité pour que la vérification réussisse.
    :::

- **Coordonnées** :
  - **Adresse e-mail** : adresse valide qui servira à la vérification (p. ex. « sofia_554@verifik.co »)
  - **Numéro de téléphone** : numéro avec choix de l'indicatif de pays (p. ex. +1 pour les États-Unis)
  - Le numéro de téléphone sera vérifié à une étape ultérieure

- **Champs facultatifs** (si l'organisation les active) :
  - **Entreprise** : nom de l'entreprise de l'utilisateur
  - **Rôle** : fonction ou poste de l'utilisateur (choisi dans une liste)

#### Accords juridiques

Avant de continuer, l'utilisateur doit :

- **Accepter les conditions générales** : cocher la case correspondante
- **Accepter la politique de confidentialité** : cocher la case correspondante

Les deux textes sont accessibles par des liens, ce qui permet de les lire en entier avant de les accepter.

:::tip Conseil à l'utilisateur
Vérifiez que toutes les informations sont exactes et conformes à vos documents officiels. Tout écart peut retarder la vérification.
:::

Une fois les champs requis remplis et les conditions acceptées, l'utilisateur clique sur **Continue** pour passer à la vérification de l'e-mail.

---

### Étape 2 : vérification de l'e-mail

<img src="/img/smartEnroll-end-user/2-verify-email.png" alt="Vérification de l'e-mail" />

Après la création du compte, l'utilisateur doit vérifier que son adresse e-mail est valide et accessible.

#### Processus de vérification de l'e-mail

1. **Code envoyé** : un code à usage unique (OTP) est envoyé automatiquement à l'adresse fournie lors de l'inscription.

2. **Saisir le code** : l'utilisateur saisit le code à 6 chiffres reçu par e-mail.

3. **Validation du code** : 
   - Le code est valable pour une durée limitée (généralement 5 à 10 minutes)
   - Il est possible de demander un nouveau code si le précédent a expiré
   - Plusieurs essais sont possibles, mais trop d'échecs peuvent bloquer temporairement le compte

4. **Renvoyer le code** : si le code n'est pas arrivé ou a expiré, cliquez sur « Resend Code » pour en recevoir un nouveau.

:::warning Important
Consultez vos courriers indésirables si l'e-mail n'arrive pas dans les minutes qui suivent.
:::

Une fois l'e-mail vérifié, l'utilisateur passe à la vérification du téléphone.

---

### Étape 3 : vérification du téléphone

<img src="/img/smartEnroll-end-user/3-verify-phone.png" alt="Vérification du téléphone" />

Cette étape confirme que l'utilisateur a accès au numéro fourni et ajoute un niveau de sécurité.

#### Méthodes de vérification du téléphone

La méthode dépend de la configuration de l'organisation :

- **Vérification par SMS** : un code est envoyé par SMS au numéro fourni
- **Vérification par WhatsApp** : un code est envoyé par WhatsApp (si activé)
- **Les deux méthodes** : l'utilisateur peut choisir entre SMS et WhatsApp

#### Processus de vérification du téléphone

1. **Choisir la méthode** : si plusieurs méthodes sont disponibles, l'utilisateur choisit celle qu'il préfère (SMS ou WhatsApp).

2. **Code envoyé** : un code de vérification est envoyé au numéro choisi.

3. **Saisir le code** : l'utilisateur saisit le code reçu sur son téléphone.

4. **Renvoyer le code** : comme pour l'e-mail, un nouveau code peut être demandé si besoin.

:::tip Conseil à l'utilisateur
Vérifiez que votre téléphone a une bonne connexion et peut recevoir des SMS ou des messages WhatsApp avant de commencer.
:::

Une fois le téléphone vérifié, l'utilisateur accède aux instructions KYC.

---

### Étape 4 : instructions KYC

<img src="/img/smartEnroll-end-user/4-instructions-kyc.png" alt="Instructions KYC" />

Avant la vérification des documents et la biométrie, l'utilisateur voit des instructions claires sur le déroulement et la préparation.

#### Ce que l'utilisateur doit savoir

L'écran d'instructions comprend généralement :

- **Documents requis** : pièces d'identité acceptées (p. ex. pièce d'identité officielle, passeport, permis de conduire)
- **Exigences relatives au document** : 
  - Le document doit être valide et non expiré
  - Le document doit être net et lisible
  - Le recto et le verso peuvent être demandés
- **Exigences biométriques** :
  - L'utilisateur devra prendre un selfie pour la reconnaissance faciale
  - Un bon éclairage est recommandé
  - Le visage doit être bien visible
- **Durée** : temps estimé pour terminer la vérification
- **Confidentialité** : informations sur la protection des données

#### Optional: Skip Instructions

<img src="/img/smartEnroll-end-user/4.2-skip-kyc-instructions.png" alt="Ignorer les instructions KYC" />

Certaines implémentations permettent de passer les instructions si l'utilisateur connaît déjà le processus. Leur lecture est toutefois recommandée la première fois.

:::tip Conseil à l'utilisateur
Prenez le temps de lire les instructions. Une bonne préparation permet d'aller plus vite et d'éviter les erreurs courantes.
:::

Une fois prêt, l'utilisateur passe au choix du document.

---

### Étape 5 : choix du document

<img src="/img/smartEnroll-end-user/5-documents-initial-selection.png" alt="Choix du document" />

L'utilisateur choisit le type de pièce d'identité à utiliser. Les options dépendent de la configuration de l'organisation et du pays de l'utilisateur.

#### Types de documents disponibles

Les types courants sont :

- **Pièce d'identité officielle** : carte nationale d'identité, carte de citoyenneté ou équivalent délivré par l'État
- **Passeport** : passeport valide du pays de l'utilisateur
- **Permis de conduire** : permis de conduire valide

#### Processus de choix du document

1. **Voir les options** : les types disponibles s'affichent en liste ou en grille, avec une icône ou une image.

2. **Choisir le type** : l'utilisateur touche ou clique sur le type souhaité.

3. **Confirmation** : le système confirme le type choisi et donne des instructions propres à ce document.

<img src="/img/smartEnroll-end-user/6-document-type-option-selected.png" alt="Type de document choisi" />

:::important Important
Choisissez uniquement un document que vous avez en main et que l'organisation accepte. Un type non pris en charge fera échouer la vérification.
:::

Après ce choix, l'utilisateur passe à la capture du document.

---

### Étape 6 : envoi du document, recto

<img src="/img/smartEnroll-end-user/7-upload-scanned-document-photo.png" alt="Options d'envoi du document" />

Deux options permettent de fournir la pièce d'identité :

#### Méthodes de téléversement

1. **Photo avec la caméra** : photographier le document physique en temps réel
   - Meilleure qualité et validation en temps réel
   - Recommandé pour la plupart des utilisateurs
   - Peut afficher des repères pour bien placer le document

2. **Envoi de fichier** : envoyer une copie numérique enregistrée sur l'appareil
   - Utile si le document est déjà numérisé
   - Doit respecter les exigences de qualité (net, lisible, non retouché)

#### Conseils de capture du document

Avec la caméra :

- **Éclairage** : bonne lumière, sans reflet ni ombre
- **Position** : posez le document sur une surface plane et contrastée
- **Mise au point** : vérifiez que l'image est nette et le texte lisible
- **Bords** : cadrez le document en entier
- **Aucun obstacle** : rien ne doit masquer le document

<img src="/img/smartEnroll-end-user/8-uploading-frontside-document.png" alt="Téléversement du recto" />

Le système donne des indications en temps réel :

- **Repères de position** : des guides visuels aident à aligner le document
- **Contrôle qualité** : une validation automatique vérifie que l'image convient
- **Nouvel essai** : la photo peut être reprise si la qualité est insuffisante

<img src="/img/smartEnroll-end-user/9-document-front-uploaded-preview.png" alt="Aperçu du recto" />

Après la capture du recto, l'utilisateur voit un aperçu et peut :
- **Confirmer** : continuer si l'image est nette et correcte
- **Reprendre** : refaire la photo si elle ne convient pas

---

### Étape 7 : envoi du document, verso

<img src="/img/smartEnroll-end-user/10-document-back-added-preview.png" alt="Aperçu du verso" />

De nombreuses pièces d'identité exigent la vérification du recto et du verso. Une fois le recto capturé, l'utilisateur passe au verso.

#### Capture du verso

Le processus est semblable à celui du recto :

1. **Suivre les mêmes conseils** : même éclairage, même position et même qualité
2. **Capturer le verso** : photographiez ou envoyez le verso du document
3. **Aperçu** : vérifiez l'image capturée
4. **Confirmer ou reprendre** : continuez si l'image convient, sinon refaites-la

:::important Important
Certains documents comportent des informations importantes au verso (éléments de sécurité ou dates d'expiration, par exemple). Vérifiez que les deux faces sont visibles et lisibles.
:::

Une fois les deux faces capturées, le système traite les documents.

---

### Étape 8 : traitement du document, extraction OCR

<img src="/img/smartEnroll-end-user/11-ocr-extraction-for-document.png" alt="Extraction OCR" />

Une fois les deux faces envoyées, le système traite automatiquement les images par reconnaissance optique de caractères (OCR).

#### Traitement OCR

Le système extrait les informations clés du document :

- **Informations personnelles** :
  - Nom complet
  - Date de naissance
  - Numéro du document
  - Nationalité
- **Détails du document** :
  - Type de document
  - Date de délivrance
  - Date d'expiration
  - Autorité de délivrance
- **Éléments de sécurité** :
  - Vérification des éléments de sécurité
  - Détection des falsifications
  - Contrôles d'authenticité

#### Indicateurs de traitement

Pendant le traitement, les utilisateurs voient généralement :

- **Indicateur de chargement** : animation indiquant que le système travaille
- **Messages d'état** : informations sur les contrôles en cours
- **Durée estimée** : temps que peut prendre le traitement

:::tip Conseil à l'utilisateur
Le traitement prend généralement 10 à 30 secondes. Patientez et ne fermez ni le navigateur ni l'application.
:::

Après l'extraction OCR, le système valide les données extraites.

---

### Étape 9 : validation du document

<img src="/img/smartEnroll-end-user/12-validations-for-document.png" alt="Validation du document" />

Le système effectue des contrôles complets sur le document et les données extraites.

#### Contrôles de validation

Le système vérifie :

1. **Authenticité du document** :
   - Contrôle des éléments de sécurité
   - Détection des falsifications
   - Validation du format
   - Statut d'expiration

2. **Cohérence des données** :
   - Comparaison avec les informations d'inscription (correspondance du nom)
   - Validation entre champs
   - Validation du format (dates, chiffres, etc.)

3. **Filtrage de bases de données** (si activé) :
   - Vérification dans les bases gouvernementales
   - Contrôles de liste noire
   - Vérification du casier judiciaire (si configurée)

4. **Contrôles de qualité** :
   - Netteté de l'image
   - Lisibilité du texte extrait
   - Intégralité des informations

#### Résultats de validation

- **Réussite** : si tout est valide, l'utilisateur passe à la vérification biométrique
- **Problèmes détectés** : l'utilisateur peut voir :
  - Des messages d'erreur précis
  - Des conseils pour corriger les problèmes
  - La possibilité de recommencer la capture

:::warning Important
En cas d'échec, lisez attentivement le message d'erreur. Problèmes courants :
- Document expiré ou pas encore valide
- Nom différent de celui de l'inscription
- Mauvaise qualité d'image
- Document incomplet sur la photo
:::

Une fois le document validé, l'utilisateur passe à la vérification biométrique.

---

### Étape 10 : instructions biométriques

<img src="/img/smartEnroll-end-user/13-biometric-instructions-for-liveness-biometric-validation.png" alt="Instructions biométriques" />

Avant la vérification biométrique, l'utilisateur reçoit des consignes pour réussir la reconnaissance faciale.

#### Consignes de préparation

Les instructions comprennent généralement :

- **Exigences relatives à l'environnement** :
  - Bon éclairage (lumière naturelle de préférence)
  - Arrière-plan uni
  - Aucun accessoire couvrant le visage (sauf raison médicale ou religieuse)
  - Retirez vos lunettes si possible (ou évitez les reflets)

- **Positionnement** :
  - Regardez directement la caméra
  - Gardez le visage centré dans le cadre
  - Gardez une bonne distance (ni trop près, ni trop loin)
  - Gardez la tête droite, sans l'incliner

- **Détection de vivacité** :
  - L'utilisateur peut devoir effectuer certaines actions :
    - Cligner des yeux
    - Tourner la tête à gauche/à droite
    - Sourire
    - Suivre les consignes à l'écran
  - Ces actions prouvent qu'il s'agit d'une personne réelle, et non d'une photo ou d'une vidéo

- **À quoi s'attendre** :
  - Durée du processus
  - Nombre d'essais autorisés
  - Conséquences en cas d'échec

:::tip Conseil à l'utilisateur
Installez-vous dans un endroit calme et bien éclairé avant de commencer. Suivez attentivement les consignes à l'écran pour un meilleur résultat.
:::

Après avoir lu les consignes, l'utilisateur passe à la capture biométrique.

---

### Étape 11 : vérification biométrique

<img src="/img/smartEnroll-end-user/14-biometric-validation-selfie-registration.png" alt="Vérification biométrique" />

C'est la dernière étape : reconnaissance faciale et détection de vivacité.

#### Processus de vérification biométrique

1. **Accès à la caméra** : le système demande l'autorisation d'utiliser la caméra (si elle n'est pas déjà accordée).

2. **Détection du visage** : 
   - Le système détecte le visage de l'utilisateur en temps réel
   - Des repères visuels aident à placer le visage
   - L'utilisateur voit des indications sur la position et l'éclairage

3. **Détection de vivacité** :
   - Les utilisateurs effectuent les actions demandées :
     - Cligner des yeux lorsque c'est demandé
     - Tourner la tête dans les directions indiquées
     - Sourire ou faire des expressions du visage
   - Ces actions prouvent la présence physique de l'utilisateur

4. **Correspondance faciale** :
   - Le système compare le selfie avec :
     - La photo de la pièce d'identité
     - Les informations d'inscription
   - Un score de similarité est calculé (il doit atteindre le seuil configuré)

5. **Retour en temps réel** :
   - L'utilisateur voit immédiatement :
     - Position du visage
     - Qualité de l'éclairage
     - Réalisation des actions
     - Progression globale

#### Nombre de tentatives

L'utilisateur dispose généralement de 3 à 10 essais (selon la configuration). Si tous échouent, il peut devoir :
- Contacter l'assistance
- Recommencer tout le processus
- Utiliser une autre méthode de vérification (si disponible)

:::warning Important
- Veillez à un bon éclairage et à un visage bien visible
- Suivez attentivement les consignes à l'écran
- N'utilisez ni photo, ni vidéo, ni masque
- Ne bougez pas pendant la capture, sauf consigne contraire
:::

Une fois la biométrie réussie, l'écran de fin s'affiche.

---

### Étape 12 : KYC terminé avec succès

<img src="/img/smartEnroll-end-user/15-successful-kyc-completion.png" alt="Fin du KYC" />

Félicitations ! Une fois toutes les étapes réussies, un écran de confirmation s'affiche.

#### Informations de l'écran de fin

L'écran de fin affiche généralement :

- **Message de réussite** : confirmation que la vérification KYC est terminée
- **Statut de la vérification** : récapitulatif des étapes terminées :
  - ✓ E-mail vérifié
  - ✓ Téléphone vérifié
  - ✓ ✓ Document vérifié
  - ✓ Biométrie vérifiée
- **Étapes suivantes** : ce qui se passe ensuite :
  - Activation du compte
  - Accès aux services
  - Redirection vers le tableau de bord ou l'application
- **Numéro de référence** : référence unique de la vérification (si fournie)
- **Informations de support** : coordonnées en cas de besoin

#### Et ensuite ?

Une fois le parcours terminé :

1. **Activation du compte** : le compte est généralement activé immédiatement ou après un court délai
2. **Redirection** : l'utilisateur est redirigé automatiquement vers :
   - L'application de l'organisation
   - Un tableau de bord d'accueil
   - Une URL personnalisée configurée par l'organisation
3. **Notification** : une confirmation peut être envoyée par e-mail ou SMS
4. **Accès** : l'utilisateur peut désormais accéder aux services auxquels il s'est inscrit

:::tip Succès
Vous avez terminé la vérification KYC ! Votre compte devrait maintenant être activé et prêt à l'emploi.
:::

---

## Problèmes courants et solutions

### Problèmes de vérification de l'e-mail

**Problème** : le code n'arrive pas
- **Solution** : consultez les courriers indésirables, patientez quelques minutes ou demandez un nouveau code

**Problème** : code expiré
- **Solution** : cliquez sur « Resend Code » pour recevoir un nouveau code

### Problèmes de vérification du téléphone

**Problème** : le SMS n'arrive pas
- **Solution** : vérifiez la connexion et le numéro, ou essayez WhatsApp si disponible

**Problème** : le code ne fonctionne pas
- **Solution** : vérifiez la saisie du code et demandez-en un nouveau si besoin

### Problèmes d'envoi du document

**Problème** : document non reconnu
- **Solution** : vérifiez que le document est valide, non expiré et bien visible sur la photo

**Problème** : mauvaise qualité d'image
- **Solution** : améliorez l'éclairage, posez le document à plat, faites la mise au point et reprenez la photo

**Problème** : nom non concordant
- **Solution** : le nom du document doit être identique à celui saisi à l'inscription

### Problèmes de vérification biométrique

**Problème** : visage non détecté
- **Solution** : améliorez l'éclairage, retirez ce qui gêne et centrez bien le visage

**Problème** : échec de la détection de vivacité
- **Solution** : suivez attentivement les instructions, effectuez les actions demandées et veillez à un bon éclairage

**Problème** : échec de la correspondance faciale
- **Solution** : le document et le selfie doivent être ceux de la même personne ; vérifiez l'éclairage et la position

---

## Bonnes pratiques pour les utilisateurs

### Avant de commencer

1. **Préparer les documents** : ayez votre pièce d'identité valide à portée de main
2. **Vérifier l'environnement** : bon éclairage et endroit calme
3. **Connexion stable** : utilisez une connexion internet stable
4. **Temps** : prévoyez 10 à 15 minutes

### Pendant la vérification

1. **Suivre les consignes** : lisez et suivez attentivement les instructions à l'écran
2. **Prendre son temps** : ne précipitez pas les étapes
3. **Soigner la qualité** : photos nettes et documents entièrement visibles
4. **Patienter** : le traitement peut prendre quelques instants

### En cas de problème

1. **Lire les messages d'erreur** : ils donnent des indications précises
2. **Réessayer** : recommencer l'étape résout souvent le problème
3. **Contacter le support** : si le problème persiste, contactez le support de l'organisation
4. **Vérifier les exigences** : documents valides, informations exactes

---

## Confidentialité et sécurité

### Protection des données

- Toutes les informations personnelles sont chiffrées et stockées de façon sécurisée
- Les documents sont traités de façon sécurisée et ne sont pas partagés avec des tiers non autorisés
- Les données biométriques sont traitées selon des normes de sécurité strictes
- Vos données sont protégées conformément à la réglementation

### Informations recueillies

- Informations d'inscription (nom, e-mail, téléphone)
- Images de la pièce d'identité et données extraites
- Données biométriques (reconnaissance faciale)
- Statut et résultats de la vérification

### Utilisation des informations

- Vérification d'identité et conformité KYC
- Sécurité du compte et prévention de la fraude
- Accès aux services et gestion du compte
- Respect des obligations légales et réglementaires

---

## Assistance

Si vous avez besoin d'aide pendant la vérification KYC :

1. **Consulter ce guide** : lisez la section correspondant à votre problème
2. **Contacter le support** : adressez-vous à l'équipe de support de l'organisation
3. **Problèmes techniques** : signalez immédiatement les problèmes techniques

:::tip Besoin d'aide ?
N'hésitez pas à contacter le support en cas de problème. L'équipe est là pour vous aider à terminer la vérification.
:::

---

## Foire aux questions

### Combien de temps dure le processus KYC ?

Le processus complet prend généralement 10 à 15 minutes, selon votre rythme et le temps de traitement du document et de la biométrie.

### Que faire si mon document est expiré ?

Les documents expirés sont généralement refusés. Vous devrez utiliser une pièce d'identité en cours de validité.

### Puis-je utiliser un passeport au lieu d'une carte d'identité ?

Oui, si l'organisation accepte les passeports. Consultez les options à l'écran de choix du document.

### Que se passe-t-il si la vérification biométrique échoue ?

Vous disposez généralement de plusieurs essais (3 à 10 selon la configuration). Si tous échouent, contactez le support.

### Mes données sont-elles en sécurité ?

Oui, toutes les données sont chiffrées et traitées selon des normes strictes de sécurité et de confidentialité. Elles ne servent qu'à la vérification.

### Puis-je faire la vérification sur mobile ?

Oui, le flux KYC SmartEnroll fonctionne sur ordinateur et sur mobile. Un mobile avec une bonne caméra est même préférable pour capturer le document et le visage.

---

:::tip Vous avez quitté en cours de route ?
Les partenaires ne doivent pas renvoyer l'utilisateur vers le formulaire d'inscription. Conservez l'identifiant de l'App Registration et générez une URL de reprise avec [Renvoyer un lien d'App Registration](/verifik-fr/resources/app-registrations/resend-an-app-registration-link). Voir [Reprendre une inscription incomplète](/verifik-fr/smartenroll/resume).
:::

:::tip Astuce
Terminez le processus en une seule session pour éviter de recommencer. Réunissez vos documents et vérifiez votre connexion avant de commencer.
:::

:::warning Important
Ne communiquez jamais vos codes et ne laissez personne effectuer la vérification à votre place. C'est un risque de sécurité pouvant entraîner la suspension du compte.
:::
