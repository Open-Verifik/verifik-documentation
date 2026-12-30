---
id: smartenroll-admin-kyc-review
title: "Administration SmartEnroll - Examen et gestion KYC"
sidebar_label: "SmartEnroll Admin - Revue et gestion KYC"
description: "Guide complet pour examiner et gérer les vérifications KYC des utilisateurs inscrits dans les projets SmartEnroll"
slug: /smartenroll/smartenroll-admin-kyc-review
---

import { Users, FileText, CheckCircle, XCircle, AlertCircle, Search, Filter, Eye, Send } from 'lucide-react';

# Administration SmartEnroll - Examen et gestion KYC

L'interface **Examen KYC de l'administrateur SmartEnroll** offre des outils complets pour examiner les vérifications KYC, les gérer et prendre des décisions. Ce tableau de bord permet de suivre tout le processus d'inscription, d'examiner les résultats et d'agir selon les exigences de conformité.

## Présentation

L'interface d'examen KYC donne aux administrateurs une visibilité et un contrôle complets sur la vérification SmartEnroll. De la liste des inscrits aux résultats détaillés, elle vous aide à prendre des décisions éclairées tout en respectant les normes de conformité et de sécurité.

## Fonctionnalités principales

<div className="row">
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><Users size={20} style={{display: 'inline', marginRight: '8px'}} />User Management</h3>
      </div>
      <div className="card__body">
        <p>View and manage all registered users in your SmartEnroll projects with comprehensive filtering and search capabilities.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><FileText size={20} style={{display: 'inline', marginRight: '8px'}} />Document Review</h3>
      </div>
      <div className="card__body">
        <p>Review uploaded documents, OCR extraction results, and document validation status for each user.</p>
      </div>
    </div>
  </div>
  <div className="col col--4">
    <div className="card">
      <div className="card__header">
        <h3><CheckCircle size={20} style={{display: 'inline', marginRight: '8px'}} />Verification Decisions</h3>
      </div>
      <div className="card__body">
        <p>Make informed decisions on user verifications with detailed scoring, comparison results, and background check information.</p>
      </div>
    </div>
  </div>
</div>

---

## Présentation de la liste des utilisateurs

<img src="/img/smartEnroll-admin-kyc-review/0-list-of-users-for-smart-enroll.png" alt="Liste des utilisateurs de Smart Enroll" />

Le tableau de bord principal affiche la liste complète des utilisateurs qui se sont inscrits ou ont tenté de s'inscrire à votre projet SmartEnroll.

### Fonctions de la liste

La liste des utilisateurs fournit les informations et fonctions suivantes :

- **Informations sur l'utilisateur** :
  - Nom et identification de l'utilisateur
  - Date et heure d'inscription
  - Statut de vérification actuel
  - Indicateur de progression de l'inscription

- **Indicateurs de statut** :
  - **En attente** : l'utilisateur a commencé l'inscription sans la terminer
  - **En cours** : l'utilisateur suit actuellement les étapes de vérification
  - **Approuvé** : l'utilisateur a satisfait à toutes les exigences de vérification
  - **Rejeté** : l'utilisateur a été rejeté au vu des résultats de vérification
  - **En cours d'examen** : un examen manuel est requis ou en cours

- **Recherche et filtres** :
  - Recherche par nom, e-mail ou numéro de document
  - Filtre par statut de vérification
  - Filtre par période d'inscription
  - Filtre par projet ou type d'inscription

- **Actions rapides** :
  - Voir le profil détaillé de l'utilisateur
  - Accès aux résultats de vérification
  - Renvoyer le lien d'inscription
  - Exporter les données de l'utilisateur

:::tip Astuce
Utilisez la recherche et les filtres pour trouver rapidement un utilisateur ou examiner les dossiers par statut. C'est particulièrement utile pour gérer un grand nombre d'inscriptions.
:::

---

## Détails de l'inscription de l'utilisateur

### Informations du formulaire d'inscription

<img src="/img/smartEnroll-admin-kyc-review/1.-sign-up-form.png" alt="Détails du formulaire d'inscription" />

Le profil d'un utilisateur affiche toutes les informations fournies lors de l'inscription initiale.

#### Données d'inscription disponibles

- **Informations personnelles** :
  - Prénom et nom
  - Nom complet tel que saisi
  - Date de naissance (si recueillie)

- **Coordonnées** :
  - Adresse e-mail
  - Numéro de téléphone avec indicatif de pays
  - Statut de vérification de l'e-mail et du téléphone

- **Informations complémentaires** (si configurées) :
  - Nom de l'entreprise
  - Rôle ou poste
  - Champs personnalisés configurés pour votre projet

- **Métadonnées d'inscription** :
  - Horodatage de l'inscription
  - Adresse IP (si enregistrée)
  - Informations sur l'appareil
  - Source de recommandation (le cas échéant)

#### Indicateurs du statut de vérification

Chaque information affiche son statut de vérification :

- ✓ **Vérifié** : vérification réussie (OTP par e-mail, OTP par téléphone, etc.)
- ⏳ ⏳ **En attente** : vérification en cours ou non terminée
- ✗ ✗ **Échec** : vérification échouée ou expirée
- ⚠️ ⚠️ **Avertissement** : vérification terminée, mais avec des anomalies

:::important Important
Les informations d'inscription sont affichées exactement telles que l'utilisateur les a saisies. Comparez-les à celles du document pour repérer les écarts qui méritent attention.
:::

---

## Renvoyer le lien d'inscription {#resend-enrollment-link}

<img src="/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png" alt="Renvoyer le lien d'inscription" />

Les administrateurs peuvent renvoyer le lien d'inscription aux utilisateurs qui n'ont pas terminé ou qui doivent recommencer leur vérification.

### Quand renvoyer un lien d'inscription

Situations courantes justifiant un renvoi :

- **Inscription incomplète** : l'utilisateur a commencé sans terminer
- **Lien expiré** : le lien d'inscription initial a expiré
- **Demande de l'utilisateur** : l'utilisateur a demandé un nouveau lien au support
- **Problèmes techniques** : l'utilisateur a rencontré des problèmes techniques pendant l'inscription
- **Réinscription** : l'utilisateur doit recommencer après un rejet

### Processus de renvoi

1. **Sélectionner l'utilisateur** : ouvrez son profil depuis la liste
2. **Accéder au renvoi** : cliquez sur « Resend Enrollment Link » ou un bouton similaire
3. **Confirmer** : confirmez l'envoi d'un nouveau lien d'inscription
4. **Lien envoyé** : le système envoie un nouveau lien à l'adresse e-mail enregistrée de l'utilisateur

### Configuration du lien

- **Expiration** : les nouveaux liens suivent généralement les paramètres d'expiration de votre projet
- **Usage unique** : les liens ne servent généralement qu'une fois, par sécurité
- **Notification** : l'utilisateur reçoit le nouveau lien par e-mail

:::warning Note de sécurité
Ne renvoyez un lien qu'en cas de besoin et vérifiez l'identité de l'utilisateur au préalable. Un renvoi non autorisé peut créer des risques de sécurité.
:::

---

## Examen des documents numérisés

<img src="/img/smartEnroll-admin-kyc-review/3-document-scanning.png" alt="Examen des documents numérisés" />

La section des documents numérisés présente en détail tous les documents envoyés par l'utilisateur pendant le processus KYC.

### Informations disponibles sur le document

- **Type de document** : 
  - Pièce d'identité officielle
  - Passeport
  - Permis de conduire
  - Autres types de documents acceptés

- **Images du document** :
  - Recto du document (vue haute résolution)
  - Verso du document (si requis)
  - Indicateurs de qualité et statut de validation

- **Métadonnées du téléversement** :
  - Horodatage du téléversement
  - Méthode de capture (caméra ou envoi de fichier)
  - Score de qualité de l'image
  - Taille et format du fichier

### Statut de validation du document

Chaque document affiche son statut de validation :

- **✓ Valide** : le document a passé tous les contrôles
- **⚠️ Avertissement** : anomalies mineures, le document peut rester acceptable
- **✗ Non valide** : le document a échoué (expiré, falsifié, etc.)
- **⏳ En traitement** : le document est encore en cours de traitement

### Indicateurs de qualité du document

- **Score de clarté** : netteté et lisibilité du document
- **Intégralité** : toutes les parties requises sont visibles ou non
- **Authenticité** : résultats de la détection de falsification
- **Expiration** : le document est actuellement valide ou non

:::tip Conseil d'examen
Examinez toujours le recto et le verso lorsqu'ils sont disponibles. Des éléments de sécurité ou des informations importantes peuvent figurer au verso.
:::

---

## Résultats de l'extraction OCR

<img src="/img/smartEnroll-admin-kyc-review/4-ocr-extraction.png" alt="Résultats de l'extraction OCR" />

La section d'extraction OCR (reconnaissance optique de caractères) affiche toutes les données extraites automatiquement de la pièce d'identité.

### Informations extraites

Le système extrait et affiche les informations suivantes :

- **Informations personnelles** :
  - Nom complet (tel qu'il figure sur le document)
  - Date de naissance
  - Lieu de naissance
  - Nationalité
  - Sexe

- **Détails du document** :
  - Numéro du document
  - Type de document
  - Date de délivrance
  - Date d'expiration
  - Autorité de délivrance
  - Lieu de délivrance

- **Informations complémentaires** (selon le document) :
  - Adresse
  - Groupe sanguin
  - Taille
  - Autres champs propres au document

### Indicateurs de qualité de l'OCR

- **Score de confiance** : degré de certitude du système sur les données extraites (en pourcentage)
- **Confiance par champ** : score individuel de chaque champ extrait
- **Statut d'extraction** : réussite ou non pour tous les champs requis

### Comparaison des données

L'interface met en évidence :

- **Correspondances** : champs identiques entre l'inscription et le document
- **Divergences** : champs qui ne correspondent pas (peuvent nécessiter une attention)
- **Données manquantes** : champs requis qui n'ont pas pu être extraits

:::important Important
Examinez attentivement les résultats de l'OCR. Le système est très précis, mais une vérification manuelle peut être nécessaire pour les champs critiques, surtout si le score de confiance est faible.
:::

---

## Scores et comparaisons de l'inscription

<img src="/img/smartEnroll-admin-kyc-review/5-enrollment-scores-comparisons.png" alt="Scores et comparaisons de l'inscription" />

Cette section présente l'ensemble des scores et comparaisons issus de la vérification biométrique.

### Scores biométriques

- **Score de vivacité** : 
  - Indique le degré de certitude du système que l'utilisateur est une personne réelle
  - Affiché généralement en pourcentage (p. ex. 85 %)
  - Plus le score est élevé, plus la détection de vivacité est solide

- **Score de comparaison faciale** :
  - Score de similarité entre le selfie et la photo du document
  - Affiché généralement en pourcentage (p. ex. 92 %)
  - Indique à quel point les visages correspondent
  - Les seuils sont configurables par projet

### Détail des scores

L'interface peut afficher :

- **Score global** : score combiné ou pondéré de toutes les étapes
- **Scores par étape** : score individuel de chaque élément de vérification
- **Comparaison aux seuils** : indique si les scores atteignent les seuils configurés
- **Niveau de risque** : évaluation globale fondée sur les scores

### Résultats de la comparaison

- **Correspondance du nom** : 
  - Comparaison entre le nom d'inscription et celui du document
  - Met en évidence les correspondances exactes et les variantes
  - Peut tenir compte des variantes courantes de noms

- **Correspondance faciale** :
  - Indicateurs de comparaison visuelle
  - Affichage côte à côte de la photo du document et du selfie
  - Pourcentage de confiance de la correspondance

- **Cohérence des données** :
  - Résultats de la validation entre champs
  - Contrôles de cohérence sur toutes les informations fournies

### Interprétation des scores

- **Scores élevés (85 % et plus)** : forte correspondance par rapport au seuil hébergé par défaut (`0.85`), généralement approuvée automatiquement
- **Scores moyens (70 à 84 %)** : un examen manuel peut être nécessaire ; fréquents entre un visage imprimé et un selfie en direct, même s'il s'agit de la même personne
- **Proche du minimum de l'API (~67 %)** : autorisé sur les API directes de reconnaissance faciale (`0.67`–`0.95`) ; à n'utiliser que si le seuil du projet a été abaissé après évaluation du risque de fausse acceptation
- **Scores faibles (nettement sous le seuil du projet)** : rejet probable ou vérification nécessaire

:::warning Consignes d'examen
Les scores inférieurs au seuil configuré doivent être examinés avec soin. Tenez compte du contexte, de la qualité du document et d'autres facteurs avant de décider. L'historique FaceVerification est disponible via le populate de l'inscription (`compareFaceVerification`), et non via un GET public par identifiant de vérification ; les enregistrements expirent après environ 90 jours en production. Pour la procédure d'intégration complète, voir le [compagnon de l'API SmartEnroll](/verifik-fr/smartenroll/smartenroll-api-companion).
:::

---

## Vérifications du casier judiciaire

<img src="/img/smartEnroll-admin-kyc-review/6-criminal-record-checks.png" alt="Vérifications du casier judiciaire" />

Si votre projet SmartEnroll est configuré avec le filtrage de bases de données, cette section affiche les résultats des vérifications de casier judiciaire et d'antécédents.

### Résultats de la vérification d'antécédents

- **Statut du casier judiciaire** :
  - Indicateur de dossier sans signalement
  - Indicateur d'enregistrement trouvé
  - Statut du contrôle (en attente, terminé, échoué)

- **Résultats du filtrage de bases de données** :
  - Consultation des bases de données publiques
  - Vérification sur liste noire
  - Filtrage des listes de surveillance
  - Contrôle des listes de sanctions

### Détails du contrôle

Pour chaque vérification d'antécédents effectuée :

- **Type de contrôle** : casier judiciaire, sanctions, etc.
- **Base de données source** : base de données interrogée
- **Résultat** : réussite, échec ou aucune correspondance
- **Date d'exécution** : moment où le contrôle a été effectué
- **Détails** : informations complémentaires si des enregistrements ont été trouvés

### Indicateurs de risque

- **✓ Aucun résultat** : aucun enregistrement trouvé dans les bases consultées
- **⚠️ Avertissement** : anomalies mineures ou enregistrements à examiner
- **✗ Alerte** : enregistrements importants pouvant justifier un rejet

### Informations de conformité

- **Conformité réglementaire** : indique si les vérifications respectent les exigences réglementaires
- **Couverture** : bases de données incluses dans le filtrage
- **Fréquence de mise à jour** : actualité des données consultées

:::important Note de conformité
Les vérifications de casier judiciaire et d'antécédents doivent respecter la réglementation locale. Assurez-vous que la configuration du projet répond aux exigences légales applicables dans votre juridiction.
:::

---

## Verdict et actions

<img src="/img/smartEnroll-admin-kyc-review/7-result-veredict-and-action-to-change-it.png" alt="Verdict et actions" />

La dernière section permet d'examiner le résultat global de la vérification et d'agir en conséquence.

### Statut de la vérification

Le système affiche le statut actuel de la vérification :

- **✓ Approuvé** : l'utilisateur a satisfait à toutes les exigences
- **✗ Rejeté** : l'utilisateur a été rejeté au vu des résultats
- **⏳ En attente** : la vérification est encore en cours
- **⚠️ En cours d'examen** : un examen manuel est requis

### Décision automatisée

Si la décision automatique est activée :

- **Approuvé automatiquement** : approbation par le système selon les scores et contrôles
- **Rejeté automatiquement** : rejet par le système faute de remplir les critères
- **Signalé pour examen** : examen manuel demandé en raison de scores limites ou d'anomalies

### Dérogation manuelle

Les administrateurs peuvent modifier manuellement le résultat :

#### Approuver l'utilisateur

- **Quand l'utiliser** : 
  - Les scores sont limites mais acceptables
  - La qualité du document laisse à désirer sans affecter sa validité
  - Faux positifs dans les vérifications d'antécédents
  - Autres circonstances atténuantes

- **Processus** :
  1. Examinez toutes les données de vérification
  2. Cliquez sur « Approve » ou « Override to Approve »
  3. Ajoutez des notes facultatives expliquant la décision
  4. Confirmez l'action

#### Rejeter l'utilisateur

- **Quand l'utiliser** :
  - Exigences de vérification non satisfaites
  - Doutes sur l'authenticité du document
  - Problèmes lors de la vérification d'antécédents
  - Violations des règles

- **Processus** :
  1. Examinez toutes les données de vérification
  2. Cliquez sur « Reject » ou « Override to Reject »
  3. Sélectionnez le motif de rejet dans la liste
  4. Ajoutez des notes détaillées expliquant le rejet
  5. Confirmez l'action

#### Demander des informations complémentaires

- **Quand l'utiliser** :
  - Informations manquantes ou peu claires
  - Documents supplémentaires nécessaires
  - Précisions nécessaires

- **Processus** :
  1. Cliquez sur « Request Information »
  2. Précisez les informations nécessaires
  3. Envoyez la notification à l'utilisateur
  4. L'utilisateur peut compléter ses informations et renvoyer sa demande

### Historique des décisions

L'interface conserve une piste d'audit complète :

- **Tous les changements de statut** : historique complet
- **Décideurs** : auteur de chaque décision
- **Horodatages** : moment de chaque décision
- **Notes** : commentaires ajoutés à chaque décision
- **Codes de motif** : motifs classés de rejet ou d'approbation

### Paramètres de notification

- **Notifications aux utilisateurs** : les utilisateurs sont informés ou non des changements
- **Modèles d'e-mail** : modèles personnalisables d'approbation et de rejet
- **Intégration webhook** : notifications automatiques vers vos systèmes

:::warning Important
Les modifications manuelles doivent rester mesurées et être bien documentées. Toute décision doit reposer sur des politiques claires et des exigences de conformité.
:::

---

## Bonnes pratiques pour l'examen administrateur

### Processus d'examen

1. **Commencer par la vue d'ensemble** : parcourez la liste et repérez les utilisateurs à traiter
2. **Vérifier l'inscription** : contrôlez les informations fournies à l'inscription
3. **Examiner les documents** : contrôlez la qualité et l'authenticité des images
4. **Vérifier l'OCR** : assurez-vous que les données extraites sont exactes et complètes
5. **Analyser les scores** : examinez les scores biométriques et les comparaisons
6. **Contrôler les antécédents** : examinez les résultats de la vérification d'antécédents
7. **Décider** : prenez une décision éclairée à partir de toutes les informations
8. **Documenter** : ajoutez des notes expliquant toute décision manuelle

### Signaux d'alerte à surveiller

- **Problèmes de document** :
  - Documents expirés
  - Mauvaise qualité d'image
  - Signes de falsification
  - Informations non concordantes

- **Alertes biométriques** :
  - Scores de vivacité faibles
  - Correspondance faciale insuffisante
  - Plusieurs tentatives échouées

- **Incohérences des données** :
  - Noms non concordants
  - Dates incohérentes
  - Incohérences d'adresse

- **Alertes de vérification d'antécédents** :
  - Casiers judiciaires
  - Correspondances avec les listes de sanctions
  - Correspondances avec une liste noire

### Points de conformité à prendre en compte

- **Confidentialité des données** : assurez-vous que le traitement respecte la réglementation
- **Pistes d'audit** : conservez l'historique complet des décisions
- **Cohérence** : appliquez les règles de façon homogène à tous les examens
- **Documentation** : documentez toute modification manuelle et toute exception

---

## Fonctions de recherche et de filtre

### Options de recherche

- **Par nom** : recherche par prénom, nom ou nom complet
- **Par e-mail** : recherche par adresse e-mail
- **Par numéro de document** : recherche par numéro d'identification
- **Par téléphone** : recherche par numéro de téléphone

### Options de filtrage

- **Statut** : filtre par statut de vérification (en attente, approuvé, rejeté, etc.)
- **Période** : filtre par date d'inscription ou de vérification
- **Plage de scores** : filtre par scores biométriques
- **Type de document** : filtre par type de document envoyé
- **Pays** : filtre par pays de l'utilisateur
- **Projet** : filtre par projet SmartEnroll

### Fonctions d'export

- **Export CSV** : exporte les listes avec les champs choisis
- **Rapports PDF** : génère des rapports détaillés par utilisateur
- **Actions groupées** : agit sur plusieurs utilisateurs à la fois

---

## Sécurité et contrôle d'accès

### Accès par rôle

- **Administrateur** : accès complet à toutes les fonctions d'examen et aux modifications manuelles
- **Réviseur** : peut examiner et recommander, avec des droits de modification éventuellement limités
- **Lecteur** : accès en lecture seule

### Journalisation d'audit

Toutes les actions sont journalisées :

- **Accès aux données** : qui a consulté les informations de quel utilisateur
- **Changements de décision** : tous les changements de statut et leurs auteurs
- **Exports de données** : date et auteur de chaque export
- **Renvois de liens** : date de renvoi des liens d'inscription

### Protection des données

- **Chiffrement** : toutes les données sont chiffrées en transit et au repos
- **Contrôles d'accès** : l'accès par rôle réserve les informations sensibles au personnel autorisé
- **Politiques de conservation** : la conservation suit les politiques configurées et la réglementation

---

## Support et dépannage

### Problèmes courants

**Problème** : l'utilisateur n'apparaît pas dans la liste
- **Solution** : vérifiez les filtres, assurez-vous que l'utilisateur a terminé son inscription et contrôlez l'affectation au projet

**Problème** : les documents ne s'affichent pas
- **Solution** : vérifiez le format de l'image, la réussite du téléversement et la compatibilité du navigateur

**Problème** : les scores ne se mettent pas à jour
- **Solution** : attendez la fin du traitement, actualisez la page, vérifiez l'état du système

### Obtenir de l'aide

- **Documentation** : consultez ce guide et le reste de la documentation SmartEnroll
- **Équipe de support** : contactez le support Verifik pour une assistance technique
- **Formation** : demandez des sessions de formation pour vos administrateurs

---

## Foire aux questions

### Combien de temps faut-il pour obtenir les résultats de vérification ?

Les résultats apparaissent généralement quelques minutes après la fin du parcours, mais les vérifications d'antécédents complexes peuvent prendre plus de temps.

### Puis-je approuver ou rejeter des utilisateurs en masse ?

Oui, des actions groupées existent pour les utilisateurs répondant à des critères précis. Utilisez les filtres pour sélectionner des groupes.

### Que se passe-t-il lorsque je modifie une décision automatique ?

La modification est inscrite dans la piste d'audit et le statut de l'utilisateur est mis à jour immédiatement. Les notifications sont envoyées selon votre configuration.

### Comment exporter les données pour les rapports de conformité ?

Utilisez l'export pour générer des rapports CSV ou PDF avec les champs choisis.

### Puis-je personnaliser l'interface d'examen ?

Certaines options sont disponibles. Contactez le support pour des besoins avancés.

---

:::tip Astuce
Planifiez des examens réguliers pour traiter rapidement les vérifications en attente. Cela améliore l'expérience utilisateur et maintient la conformité.
:::

:::warning Important
Examinez toujours l'ensemble des informations avant une décision manuelle. Un examen incomplet peut entraîner des problèmes de conformité ou de sécurité.
:::
