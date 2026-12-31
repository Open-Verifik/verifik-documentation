# Présentation de HumanAuthn

> Présentation de HumanAuthn : une primitive d'authentification révolutionnaire associant biométrie + cryptographie + aléatoire
> Canonical docs: https://docs.verifik.co/verifik-fr/biometrics/humanauthn/

HumanAuthn marque une avancée par rapport aux standards d'authentification comme WebAuthn, créé par la FIDO Alliance.

Comme son nom l'indique, HumanAuthn repose sur la présence humaine. C'est une approche révolutionnaire par rapport à l'ancien modèle de racine de confiance matérielle, qui authentifie les utilisateurs en vérifiant l'appareil qu'ils ont préalablement enregistré.

HumanAuthn est à la fois une primitive d'authentification et une primitive cryptographique qui associe biométrie + cryptographie + aléatoire (entropie stockée). Elle permet de créer des identités et des structures de données respectueuses de la vie privée, qui fonctionnent comme des justificatifs vérifiables. Au lieu de stocker des modèles biométriques, des vecteurs de caractéristiques ou des clés, HumanAuthn s'appuie sur une entropie aléatoire stockée et des opérations cryptographiques conditionnées par le visage pour effectuer l'authentification.

Une propriété essentielle de HumanAuthn est la **divulgation nulle de connaissance au niveau du système** : le système ne révèle aucune information biométrique au-delà d'un résultat d'authentification binaire. Il s'agit d'une propriété du système, et non d'une primitive cryptographique de preuve à divulgation nulle de connaissance. Les utilisateurs peuvent ainsi être authentifiés par reconnaissance faciale sans que leurs données biométriques soient jamais stockées, reconstituées ou exposées aux vérificateurs.

---

| Couche | FIDO Alliance | Verifik |
| --- | --- | --- |
| Framework | Framework FIDO | Framework propriétaire |
| Primitive | WebAuthn | HumanAuthn |
| Type de primitive | Authentification | Authentification + chiffrement |
| Implémentations | PassKeys | smartENROLL smartACCESS Access Control |
| Produit grand public | Produits fondés sur les Passkeys (intégrations Apple, Google, Microsoft) | Produits fondés sur les implémentations de Verifik |

---

## Différences entre WebAuthn et HumanAuthn

### WebAuthn

-   L'utilisateur prouve qu'il possède un **appareil, où réside la clé privée**
-   La biométrie ou le code PIN déverrouille l'authentificateur de l'appareil
-   La signature prouve l'authenticité
-   Confiance centrée sur l'appareil, ou racine de confiance matérielle

### HumanAuthn

-   L'utilisateur prouve que **sa présence biométrique en direct = la reconstruction de la clé**
-   La biométrie + l'aléatoire stocké reconstituent une **clé éphémère**
-   La réussite du déchiffrement prouve l'authenticité
-   Confiance centrée sur l'humain, ou racine de confiance biométrique

---

## Comparaison de l'architecture des contrats

      WebAuthn contract
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Private Encryption</h3>
    We use elliptic curve cryptography to encrypt metadata without storing facial biometric features.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Facial authentication</h3>
    HumanAuthn authenticates the user without storing biometric data.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Offline/Online Functionality</h3>
    HumanAuthn works with or without internet connection, providing flexibility and security.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Decentralized</h3>
    HumanAuthn works P2P, allowing distributed verification without relying on central servers.

---

## Propriétés

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

Contrairement aux clés privées statiques, HumanAuthn génère des clés éphémères

---

## Fonctionnement

### Phase de chiffrement

Lors du chiffrement, aussi appelé phase d'enregistrement, HumanAuthn reçoit un échantillon biométrique en direct de l'utilisateur et génère indépendamment un matériel aléatoire à haute entropie, qui ne contient ni caractéristiques biométriques, ni clés, ni vecteurs de caractéristiques. Cette entropie aléatoire est stockée. À partir de l'échantillon biométrique et de l'entropie stockée, HumanAuthn dérive un matériel de clé cryptographique éphémère pour chiffrer les métadonnées d'identité et générer un justificatif vérifiable (VC) appelé HumanID, souvent encodé sous forme de code QR. Toutes les clés éphémères sont supprimées immédiatement après la création du HumanID.

**Résumé :**

-   Capture d'un échantillon biométrique (image du visage) avec détection de vivacité facultative
-   Génération de la clé éphémère
-   Génération du HumanID (justificatif vérifiable)
-   Stockage du HumanID dans le cloud/IPFS
-   Renvoi du jeton HumanID pour une vérification ultérieure

### Déchiffrement

Lors du déchiffrement, aussi appelé phase d'authentification, HumanAuthn reçoit un échantillon biométrique en direct de la personne qui demande l'accès. Le système combine cette donnée biométrique avec l'entropie aléatoire stockée pour reconstituer le matériel de clé cryptographique éphémère. Si l'échantillon correspond à la personne enregistrée, la bonne clé est reconstituée et le HumanID est déchiffré, ce qui révèle les métadonnées autorisées. La réussite du déchiffrement constitue en elle-même l'authentification. Si l'échantillon ne correspond pas, la reconstitution de la clé échoue et le déchiffrement est impossible.

**Résumé :**

-   Présentation du jeton HumanID avec une donnée biométrique (image du visage)
-   HumanAuthn reconstruit la clé éphémère
-   Renvoie le résultat de la vérification avec des métadonnées facultatives

### Aperçu

Lors de la phase d'aperçu, toute personne, utilisateur ou développeur, peut consulter les informations publiques du HumanID (justificatif vérifiable), c'est-à-dire toute information non sensible rendue publique et configurée par le développeur.

**Résumé :**

-   Examen du contenu du HumanID sans vérification complète
-   Consultation des données publiques et des paramètres de configuration
-   Aucune vérification biométrique requise

---

## HumanID

Fonctionnalité d'identité fondamentale de HumanAuthn.

Dans cette section, nous détaillons les principaux composants et caractéristiques de la création et de la vérification d'un HumanID :

-   **HumanAuthn** - primitive d'authentification et de chiffrement avec présence biométrique en direct.
-   **HumanData** - octets bruts générés et chiffrés par HumanAuthn, qui peuvent être stockés dans une base de données, une carte NFC ou un code HumanID-QR. Lors du déchiffrement, le visage du propriétaire du HumanID sert à déverrouiller les métadonnées privées contenues dans HumanData.
-   **HumanID-QR** - portabilité d'un HumanID sous forme de code QR contenant HumanData ainsi que les métadonnées publiques et privées.
-   **Chiffrement et déchiffrement**. HumanAuthn est le seul logiciel capable de chiffrer des octets bruts (métadonnées privées) en HumanData et de les déchiffrer pour en révéler le contenu, grâce à la présence biométrique en direct du propriétaire du HumanID.

---

## Cas d'usage

### **Identité numérique**

-   Systèmes de connexion sécurisés
-   Vérification d'identité pour les services
-   Conformité KYC (Know Your Customer)

### **Contrôle d'accès**

-   Gestion des accès physiques et numériques
-   Vérification de la présence aux événements
-   Accès sécurisé aux documents

### **Services financiers**

-   Authentification bancaire
-   Vérification des paiements
-   Prévention de la fraude

### **Santé**

-   Vérification de l'identité des patients
-   Accès aux dossiers médicaux
-   Vérification des ordonnances

---

## Premiers pas

Pour commencer à utiliser HumanAuthn :

1. **Créer un HumanID** : utilisez l'endpoint `/encrypt` pour générer votre premier HumanID
2. **Vérifier l'identité** : utilisez l'endpoint `/decrypt` pour effectuer la vérification avec les HumanID stockés
3. **Prévisualiser le contenu** : utilisez l'endpoint `/preview` pour examiner les métadonnées du HumanID
4. **Intégration du code QR** : utilisez `/encrypt-qr-code` pour générer un QR HumanID

---

## Exigences techniques

-   **Authentification** : jeton API valide requis
-   **Format d'image** : images encodées en base64
-   **Plateformes prises en charge** : ordinateur, iOS, Android
-   **Détection de vivacité** : facultative, mais recommandée pour la sécurité
-   **Protection par mot de passe** : couche de sécurité supplémentaire facultative

## Étapes suivantes

Découvrez chaque endpoint pour comprendre comment intégrer HumanAuthn dans votre application :

-   [Chiffrer un HumanID](/verifik-fr/biometrics/humanID-encrypt)
-   [Chiffrer un code QR HumanID](/verifik-fr/biometrics/humanID-encrypt-qr-code)
-   [Déchiffrer un HumanID](/verifik-fr/biometrics/humanID-decrypt)
-   [Aperçu d'un HumanID](/verifik-fr/biometrics/humanID-preview)
