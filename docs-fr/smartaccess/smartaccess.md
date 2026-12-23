---
id: smartaccess
title: SmartAccess
description: Une solution sans code pour gérer les accès à votre plateforme de manière sécurisée et efficace
slug: /smartaccess
---

# SmartAccess

**SmartAccess** est une solution sans code conçue pour offrir des connexions sans mot de passe sécurisées et fluides à vos utilisateurs. Cette plateforme permet aux entreprises de proposer plusieurs méthodes d'authentification, notamment la vérification par e-mail, téléphone et biométrie, tout en garantissant une expérience simple et fiable. Avec SmartAccess, les équipes intègrent facilement ces parcours sans développer d'infrastructure complexe.

<img src="/img/smartaccess/smartaccess-overview.png" alt="Aperçu de SmartAccess" />

## Fonctionnalités clés

### 1. Authentification sans mot de passe

SmartAccess prend en charge plusieurs méthodes d'authentification sans mot de passe pour renforcer la sécurité et l'expérience utilisateur :

* **Vérification par e-mail :** Dès qu'une adresse e-mail est saisie, un mot de passe à usage unique (OTP) est envoyé pour authentifier l'utilisateur final.
* **Vérification par téléphone :** Dès qu'un numéro de téléphone est saisi, un code OTP est envoyé par SMS ou WhatsApp pour authentifier l'utilisateur final.
* **Passkeys FIDO2 / WebAuthn :** Authentification matérielle via Face ID, Touch ID, Windows Hello et clés de sécurité (`acr: "aal2"`).
* **Liens magiques authentiques (Magic Links) :** Liens de connexion cryptographiques à usage unique par e-mail, avec liaison optionnelle au même navigateur par cookie et durée de vie (TTL) configurable.
* **MFA par application TOTP RFC 6238 :** Second facteur optionnel ou obligatoire via application d'authentification (Google Authenticator, 1Password, Authy) avec 10 codes de récupération à usage unique et réinitialisation MFA opérateur.
* **Authentification biométrique :** En combinant reconnaissance faciale (FR) et détection de vivacité (LD), les utilisateurs prouvent leur identité et leur présence réelle en toute sécurité.

### Moteur d'authentification basé sur les standards et guides développeurs

SmartAccess inclut nativement une couche d'identité complète basée sur les standards et des SDK modulaires :

* **[SDKs SmartAccess (`@verifik/access*`)](/verifik-fr/access/sdks) :** Packages officiels pour [Core JS/TS (`/access/sdks/core`)](/verifik-fr/access/sdks/core), [React (`/access/sdks/react`)](/verifik-fr/access/sdks/react), [Next.js (`/access/sdks/nextjs`)](/verifik-fr/access/sdks/nextjs) et [Angular (`/access/sdks/angular`)](/verifik-fr/access/sdks/angular).
* **[Assistant de configuration Console et Playground](/verifik-fr/access/console-setup-and-playground) :** Démarrez en moins de 30 secondes avec DPO optionnel, test en un clic `/smart-access-callback`, Step-Up Playground interactif et inspecteur détaillé des journaux de connexion.
* **[Fournisseur OAuth 2.0 / OIDC et JWKS ES256](/verifik-fr/access/oidc-and-jwks) :** Découverte standard (`/.well-known/openid-configuration`), clés ES256 tournantes (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) et rotation des jetons de rafraîchissement avec détection automatique de réutilisation.
* **[Passkeys, liens magiques et MFA TOTP](/verifik-fr/access/passkeys-magic-links-mfa) :** API complètes pour Passkeys WebAuthn, liens magiques et application de la MFA TOTP AAL2.
* **[Portail de sécurité hébergé et API libre-service](/verifik-fr/access/security-portal) :** Portail utilisateur final `/account/security` pour gérer les sessions, Passkeys et MFA TOTP en autonomie.
* **[API d'authentification Step-Up GA](/verifik-fr/access/step-up-authentication)** et **[Méthodes de vérification Step-Up](/verifik-fr/access/step-up-methods) :** Défis AAL2 liés à l'action sur 5 facteurs (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`).
* **[Utilisateurs Auth, sessions et webhooks signés](/verifik-fr/access/users-sessions-webhooks) :** Annuaire utilisateurs par projet avec blocage/déblocage et effacement RGPD, politiques de session configurables et webhooks `auth.*` signés HMAC-SHA256.

### 2. Configuration flexible

SmartAccess permet aux entreprises d'adapter le processus d'authentification à leurs besoins exacts. Définissez les seuils minimaux de vivacité et de recherche pour la vérification biométrique, choisissez entre recherche rapide ou haute précision, et invitez les utilisateurs finaux à s'inscrire à l'**Authentification biométrique** pour une expérience plus fluide.

### 3. Intégration de base de données

Connecter votre base clients existante à SmartAccess est simple. Les entreprises peuvent relier leurs bases via API ou importer des données clients par fichiers CSV. La plateforme intègre également une fonction de test pour vérifier la bonne configuration de la connexion API.

### 4. Options de personnalisation

SmartAccess offre de nombreuses options de personnalisation pour refléter votre image de marque :

* **Importation de logo et d'images :** Personnalisez le projet avec le logo et les visuels de votre entreprise.
* **Personnalisation des couleurs :** Adaptez la palette de l'interface d'authentification à l'identité visuelle de votre marque.

### 5. Gestion d'équipe

SmartAccess intègre un système de gestion d'équipe simple et efficace permettant aux propriétaires de projet d'inviter des collaborateurs et de leur attribuer des rôles précis pour administrer et superviser le processus d'authentification.

### 6. Aperçu en temps réel

Les équipes peuvent prévisualiser le rendu exact du parcours d'authentification pour les utilisateurs finaux avant de finaliser la configuration, afin de valider chaque réglage et personnalisation.

## Tarifs {#pricing}

**Les 50 000 premières personnes qui se connectent chaque mois sont gratuites, sur tous les forfaits et en paiement à l'usage (Pay-as-you-go).** Les connexions par passkey et par lien magique n'ont aucun frais par connexion. Les codes envoyés par e-mail, SMS et WhatsApp sont payés avec vos crédits. Ajoutez **HumanID** lorsque vous devez prouver qu'une personne réelle et vérifiée se connecte, et choisissez votre mode de facturation : par utilisateur actif ou par vérification.

| Forfait | Personnes gratuites / mois | Chaque personne au-delà de 50 000 | HumanID par utilisateur actif / mois | HumanID par vérification | Remise HumanID |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pay-as-you-go** | 50 000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50 000 | `$0.015` (-25 %) | `$0.19` | `$0.095` | -5 % |
| **SmartPlus** | 50 000 | `$0.012` (-40 %) | `$0.17` | `$0.085` | -15 % |
| **SmartBusiness** | 50 000 | `$0.009` (-55 %) | `$0.15` | `$0.075` | -25 % |
| **SmartEnterprise** | 50 000 | `$0.005` (-75 %) | `$0.14` | `$0.07` | -30 % |

De plus, l'abonnement mensuel de chaque forfait payant vous est restitué sous forme de crédits utilisables sur tous les produits Verifik. Consultez [Plans & Pricing](/plans-and-pricing#smartaccess-pricing) (en anglais) pour le prix des forfaits.

### Ce qui compte comme une personne

* Une personne est comptée **une fois par projet et par mois civil (UTC)**, quel que soit le nombre de connexions et la méthode utilisée (e-mail, téléphone, lien magique ou passkey).
* Les 50 000 personnes gratuites s'appliquent à l'ensemble de votre compte chaque mois. Au-delà, le tarif de chaque personne supplémentaire est celui de votre forfait, et la page d'utilisation affiche le montant estimé.
* Les personnes qui se connectent avec HumanID ne sont pas comptées dans les 50 000. Elles sont facturées uniquement via HumanID.
* Les connexions en sandbox ne sont jamais comptées.

### HumanID : par utilisateur actif ou par vérification

| Mode de facturation | Ce que vous payez | Idéal lorsque |
| --- | --- | --- |
| **Par utilisateur actif** (recommandé, par défaut) | Un seul débit par personne et par mois civil, avec des connexions HumanID illimitées ce mois-là. `$0.20` en Pay-as-you-go, jusqu'à `$0.14` avec SmartEnterprise. | Les personnes se connectent avec HumanID trois fois par mois ou plus |
| **Par vérification** | Un débit pour chaque connexion HumanID réussie. `$0.10` en Pay-as-you-go, jusqu'à `$0.07` avec SmartEnterprise. | Les personnes se connectent avec HumanID une fois par mois ou moins |

Un utilisateur actif coûte toujours exactement le prix de deux vérifications. Deux connexions dans le mois coûtent le même prix dans les deux modes, et **dès la troisième connexion, la facturation par utilisateur actif est moins chère sur tous les forfaits**.

| Connexions HumanID par personne dans le mois | Par utilisateur actif | Par vérification |
| ---: | ---: | ---: |
| 1 | `$0.20` | `$0.10` |
| 2 | `$0.20` | `$0.20` |
| 3 | `$0.20` | `$0.30` |
| 8 | `$0.20` | `$0.80` |

*Tarifs Pay-as-you-go. Le même rapport s'applique à tous les forfaits.*

:::tip Exemple
1 000 personnes qui se connectent chacune 8 fois par mois avec HumanID coûtent **$200** par utilisateur actif ou **$800** par vérification en Pay-as-you-go. Avec SmartBusiness, le même mois coûte **$150** par utilisateur actif.
:::

### Choisir le mode de facturation (`humanIdBilling`)

Chaque projet enregistre son choix dans `loginSettings.humanIdBilling`. Définissez-le à l'étape **Méthodes de connexion** de la configuration du projet, à côté de la méthode HumanID.

| Valeur | Signification |
| --- | --- |
| `"active_user"` | Valeur par défaut. Un seul débit par personne et par mois civil. |
| `"per_check"` | Un débit pour chaque connexion HumanID réussie. |

```json
{
  "loginSettings": {
    "allowDirectHumanIdInput": true,
    "humanIdBilling": "active_user"
  }
}
```

### Règles de facturation

* Un utilisateur actif correspond à un HumanID. Une personne qui possède deux HumanID compte pour deux utilisateurs actifs.
* Les connexions HumanID sont payées avec les crédits du compte propriétaire du projet.
* Les mois suivent le calendrier UTC. Un utilisateur actif est facturé lors de sa première connexion HumanID du mois, puis à nouveau uniquement lors de sa première connexion HumanID d'un mois ultérieur.
* Une personne déjà facturée comme utilisateur actif HumanID via l'API HumanID au cours du même mois n'est pas facturée une seconde fois.
* Les connexions en sandbox et en démo ne sont jamais facturées.
* Seule une connexion HumanID réussie est facturée. Une vérification échouée, y compris un visage qui ne correspond pas, n'est jamais facturée.
* Si les crédits du compte ne couvrent pas une connexion HumanID, la requête renvoie `402 insufficient_credits`. En mode par utilisateur actif, une personne déjà payée pour le mois peut toujours se connecter. Les forfaits payants peuvent descendre jusqu'à `$2` sous zéro, ce qui n'est pas possible en Pay-as-you-go. Les connexions par passkey et par lien magique ne sont pas facturées et continuent de fonctionner. Les codes envoyés par e-mail, SMS et WhatsApp nécessitent eux aussi des crédits.

## Bien démarrer

### 1. Configuration de base

<img src="/img/smartaccess/basic-configuration.png" alt="Configuration de base" />

À l'étape **Configuration de base**, vous posez les fondations de votre projet SmartAccess. Vous renseignez les informations essentielles qui régissent vos parcours d'authentification :

* **Nom du projet :** Donnez à votre projet un nom unique et descriptif pour l'identifier et le gérer facilement, notamment si vous exploitez plusieurs projets SmartAccess.
* **Pays autorisés :** Indiquez les pays pris en charge par votre projet afin d'adapter l'authentification aux zones géographiques de vos utilisateurs et aux exigences réglementaires locales.
* **Coordonnées (Optionnel) :** Ouvrez la section repliable **Conformité / DPO (Optionnel)** si vous souhaitez saisir le nom, l'e-mail et l'adresse de votre Délégué à la protection des données (DPO). Les champs DPO sont optionnels sur les nouveaux projets afin de terminer l'étape 0 en moins de 30 secondes et de les compléter plus tard.
* **URL de Politique de confidentialité et Conditions générales :** Associez vos pages légales afin que les utilisateurs soient pleinement informés du traitement de leurs données et des conditions d'utilisation. Ces liens sont modifiables à tout moment.

Cette configuration initiale fournit une base solide et conforme pour les étapes suivantes.

### 2. Configurer les méthodes de connexion

<img src="/img/smartaccess/login-methods.png" alt="Configurer les méthodes de connexion" />

L'étape **Méthodes de connexion** définit comment vos utilisateurs s'authentifient. SmartAccess propose un éventail complet d'options personnalisables :

* **Vérification par e-mail :** Activez ou désactivez l'OTP par e-mail et personnalisez les modèles d'e-mail par langue (textes, couleurs ou HTML personnalisé) aux couleurs de votre marque.
* **Vérification par téléphone :** Prend en charge la vérification par SMS et WhatsApp. Choisissez SMS, WhatsApp ou les deux, avec bascule automatique de WhatsApp vers SMS lorsqu'elle est activée sur le projet.
* **HumanID / HumanAuthn à divulgation nulle (Zero-Knowledge) :** Activez **HumanAuthn (Zero-Knowledge HumanID)** directement depuis la grille unifiée des méthodes de connexion (`loginSettings.allowDirectHumanIdInput`) ou liez un projet HumanAuthn pour authentifier les utilisateurs via un déchiffrement biométrique 1:1 sans stocker de modèles biométriques centraux (modes `cloud`, `ipfs` ou `none` sans stockage via QR/preuve). La connexion HumanID nécessite une source HumanID liée et active sur le projet.
* **Facturation HumanID :** Lorsque HumanID est activé, choisissez **Par utilisateur actif** (recommandé et présélectionné) ou **Par vérification**. Le choix est enregistré dans `loginSettings.humanIdBilling`. Consultez [Tarifs](#pricing) pour comparer les deux modes.
* **Step-Up biométrique :** Activez `requireBiometricStepUp` pour exiger une vérification de vivacité faciale après un OTP e-mail ou téléphone avant d'ouvrir une session complète.
* **Projets SmartEnroll KYC/KYB liés :** Vérifiez directement l'identité par rapport aux dossiers SmartEnroll (particuliers ou entreprises) finalisés sur des projets liés.

#### Authentification biométrique

<img src="/img/smartaccess/biometric-authentication.png" alt="Authentification biométrique" />

* **Authentification biométrique :** Permet aux utilisateurs de se connecter par reconnaissance faciale tout en gardant le contrôle sur les seuils :
  * **Score de vivacité (Liveness Score) :** Définit l'exigence de contrôle pour vérifier que la capture provient d'une personne réelle et non d'une image ou vidéo statique.
  * **Score de recherche (Search Score) :** Définit la précision d'appariement 1:N en reconnaissance faciale. Un seuil plus élevé renforce la sécurité en exigeant une correspondance plus stricte. La valeur recommandée est de 85 %.

<img src="/img/smartaccess/biometric-scores.png" alt="Configuration des scores biométriques" />

SmartAccess permet également d'activer **Recommander l'enregistrement facial** chaque fois qu'un utilisateur accède au projet sans inscription biométrique préalable, afin d'encourager l'adoption de la méthode la plus sûre.

### 3. Connecter votre base de données

<img src="/img/smartaccess/connect-database.png" alt="Connecter votre base de données" />

L'étape **Connecter la base de données** relie SmartAccess à vos données utilisateurs existantes avec plusieurs options souples :

* **Intégration API :** Reliez votre base clients via une API en fournissant l'URL et le type de donnée interrogée (par ex. e-mail ou téléphone). SmartAccess inclut un outil de test intégré pour simuler des requêtes et valider l'intégration.
* **Import CSV :** Importez vos données clients en masse via fichier CSV — idéal lors d'une migration ou en l'absence d'API disponible. Une fois importées, les données sont immédiatement exploitables pour l'authentification.

<img src="/img/smartaccess/csv-template.png" alt="Téléchargement du modèle CSV" />

**Télécharger / importer le modèle.** Téléchargez le modèle CSV, renseignez les colonnes requises, puis importez-le et effectuez les derniers ajustements.

<img src="/img/smartaccess/csv-upload.png" alt="Processus d'import CSV" />

<img src="/img/smartaccess/csv-data.png" alt="Traitement des données CSV" />

* **Configuration des webhooks :** Paramétrez un webhook pour les échanges temps réel entre SmartAccess et votre backend selon les événements choisis (connexions réussies, tentatives échouées, etc.) afin de déclencher des alertes immédiates.

<img src="/img/smartaccess/webhook-configuration.png" alt="Configuration du webhook" />

* **URL de redirection et test de callback en un clic :** Définissez une URL de redirection (et vos URI de redirection OAuth) pour ramener l'utilisateur vers votre application après connexion. Pour tester immédiatement, cliquez sur **Use Verifik Test Callback** afin de préremplir `${origin}/smart-access-callback` (par exemple `https://verifik.app/smart-access-callback`) en un clic.

<img src="/img/smartaccess/redirect-url.png" alt="Configuration de l'URL de redirection" />

### 4. Personnaliser l'interface

À l'étape **Personnaliser**, ajustez l'apparence de votre projet SmartAccess pour qu'il reflète fidèlement votre marque :

* **Importation du logo :** Importez le logo de votre entreprise afin qu'il apparaisse sur toutes les pages destinées aux utilisateurs finaux.

<img src="/img/smartaccess/logo-upload.png" alt="Importation du logo" />

* **Personnalisation des images :** Ajoutez des visuels complémentaires pour contextualiser le parcours et enrichir l'expérience utilisateur.

<img src="/img/smartaccess/image-customization.png" alt="Personnalisation des images" />

* **Palette de couleurs et préréglages visuels :** Ajustez les couleurs du projet (logo, image de couverture, arrière-plan, boutons, titres et corps de texte avec codes HEX) et choisissez parmi 6 mises en page hébergées (`a`–`f`).

<img src="/img/smartaccess/color-scheme.png" alt="Personnalisation de la palette de couleurs" />

Votre parcours d'authentification reste ainsi à la fois sécurisé, efficace et parfaitement aligné avec votre charte graphique.

### 5. Gestion d'équipe

À l'étape **Gestion d'équipe**, gérez facilement les personnes autorisées à configurer et consulter votre projet :

* **Inviter des membres :** Invitez vos collaborateurs et attribuez-leur des rôles adaptés (Admin, Lecteur ou Éditeur) avec des permissions précises.
* **Gérer les rôles :** Accordez un accès en lecture seule pour le suivi ou des droits complets d'administration pour gérer les configurations et intégrations.
* **Propriété du projet :** Désignez le propriétaire du projet disposant du niveau de contrôle le plus élevé (gestion des membres et paramètres critiques).

<img src="/img/smartaccess/team-management.png" alt="Gestion d'équipe" />

### 6. Finaliser et publier

L'étape **Finaliser et publier** rassemble toutes vos configurations avant mise en ligne :

* **Aperçu du projet :** Parcourez l'ensemble du flux d'authentification exactement tel que le verra l'utilisateur final afin de procéder aux derniers ajustements.
* **Publication :** Cliquez sur « Publish » pour activer immédiatement le projet et le rendre disponible à vos utilisateurs. Vous pouvez le dépublier à tout moment pour modifier la configuration.

Cette dernière étape vous permet de lancer en toute confiance une solution d'authentification sur mesure, sécurisée et fidèle à votre marque.
