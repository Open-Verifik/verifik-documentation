---
id: humanauthn-vs-ur-codes
title: "HumanAuthn et UR Codes : comparaison"
sidebar_label: "HumanAuthn et UR Codes"
description: "Comparaison entre HumanAuthn et les UR Codes : une nouvelle génération d'identité respectueuse de la vie privée"
slug: /biometrics/humanauthn-vs-ur-codes
---

# HumanAuthn et UR Codes : comparaison

## Une nouvelle génération d'identité respectueuse de la vie privée

Les systèmes d'identité biométrique ont évolué au cours des deux dernières décennies. La première mise en œuvre à grande échelle est apparue avec les **passeports électroniques biométriques (2005)**, qui stockaient les données du visage dans des puces NFC signées par les autorités émettrices. Bien que sûrs, ces systèmes étaient coûteux, dépendants du matériel et difficiles à déployer à grande échelle.

Pour surmonter ces limites, les **UR Codes** ont introduit des conteneurs d'identité signés numériquement, basés sur des codes QR, qui stockent les données du visage et les attributs d'identité dans un code-barres portable. Les besoins matériels ont ainsi été réduits et la vérification hors ligne est devenue possible.

**HumanAuthn représente l'étape suivante.** Au lieu de stocker des données biométriques, HumanAuthn utilise une cryptographie conditionnée par la biométrie pour régénérer les clés en temps réel, ce qui permet de vérifier l'identité sans stocker de données biométriques, de modèles ni de clés privées.

---

## Qu'est-ce que HumanAuthn ?

HumanAuthn est une primitive cryptographique conditionnée par la biométrie qui génère des **conteneurs d'identité basés sur HumanData** sans stocker de données biométriques.

Au lieu de stocker des modèles de visage, HumanAuthn :

- Génère un aléa à haute entropie
- Utilise une donnée biométrique captée en direct
- Reconstruit des clés éphémères
- Déchiffre les métadonnées chiffrées
- Authentifie par la réussite du déchiffrement

L'authentification devient :

```
human presence → key regeneration → decryption → identity proof
```

Aucune donnée biométrique n'est stockée. Aucun modèle. Aucune clé persistante.

C'est une **identité cryptographique ancrée dans l'humain**.

---

## En quoi la preuve d'identité diffère

| | **UR Codes** | **HumanAuthn** |
|---|---|---|
| **Modèle** | Correspondance faciale | Régénération de clés |
| **Stockage biométrique** | Stocké dans le QR | Jamais stockées |
| **Ancre de confiance** | Émetteur | Présence humaine |
| **Authentification** | Comparaison du visage | Déchiffrement avec la clé régénérée |
| **Clés** | Signées par l'émetteur | Éphémères |
| **Base de données de correspondance** | Non requis | Non requis |
| **Preuve d'identité** | Signature + correspondance | Déchiffrement réussi |

---

## Architecture respectueuse de la vie privée

Les UR Codes améliorent le KYC traditionnel en rendant la vérification d'identité possible hors ligne, mais ils **stockent toujours des données biométriques dans le conteneur QR**.

HumanAuthn supprime entièrement le stockage de données biométriques.

### UR Codes
- Stockent les données du visage
- Stockent des attributs d'identité
- Signées par l'émetteur
- Artefact d'identité réutilisable

### HumanAuthn
- Aucun stockage biométrique
- Aucun attribut d'identité requis
- Aucune dépendance envers un émetteur
- Artefacts d'identité non comparables

HumanAuthn réduit au minimum l'exposition des données et les risques de fuite d'identité.

---

## Comparaison des architectures de sécurité

| **Fonctionnalité** | **UR Codes** | **HumanAuthn** |
|---|---|---|
| Stockage biométrique | Oui | No |
| Clés privées stockées | Émetteur | No |
| Clés éphémères | No | Oui |
| Vérification hors ligne | Oui | Oui |
| Indépendance vis-à-vis de l'appareil | Oui | Oui |
| Corrélation des identifiants | Possible | Aucun |
| Autorité centrale | Requis | Facultatif |
| Métadonnées chiffrées | Facultatif | Natif |
| Propriété Zero Knowledge | No | Au niveau du système |
| Ancre de confiance | Émetteur | Humain |
| Cryptographie | Vérification de la signature | ECDSA secp256k1 + entropie |
| Risque de rejeu | Possible | Aucun |
| Comparaison requise | Oui | No |

---

## Avantages de HumanAuthn par rapport aux UR Codes

### Aucun stockage biométrique

Les UR Codes stockent des données biométriques. HumanAuthn n'en stocke aucune.

Cela élimine :
- Risques liés aux bases de données biométriques
- Fuite de gabarits
- Clonage d'identité

---

### Aucune dépendance envers un émetteur

Les UR Codes dépendent d'émetteurs d'identité. HumanAuthn fonctionne sans eux.

Cela permet :
- Identité auto-souveraine
- Authentification décentralisée
- Création d'identité sans autorisation préalable

---

### Sécurité des clés éphémères

**UR Codes :**
- Conteneur d'identité statique
- Artefact réutilisable

**HumanAuthn :**
- Régénère les clés à chaque session
- Aucune clé au repos
- Aucun secret persistant

---

### Identités non corrélables

**UR Codes :**
- Même identité réutilisée

**HumanAuthn :**
- Nouvelle identité cryptographique
- Identifiants non corrélables

---

### Authentification cryptographique et correspondance

Les UR Codes reposent sur la **comparaison biométrique**. HumanAuthn utilise la **reconstruction de clés cryptographiques**.

Cela supprime :
- Seuils de correspondance
- Faux positifs
- Attaques par similarité de gabarits

---

## L'évolution de l'identité biométrique

```
2005 — Biometric e-Passports
Stored biometric templates in NFC chips
↓
UR Codes
Stored biometric templates in signed QR codes
↓
HumanAuthn
No biometric storage.
Identity derived from human presence.
```

---

## De l'identité stockée à la cryptographie conditionnée par l'humain

Les UR Codes ont amélioré la portabilité de l'identité. HumanAuthn supprime entièrement l'identité stockée.

- Les UR Codes **stockent** l'identité.
- HumanAuthn **reconstruit** l'identité.
- Les UR Codes vérifient **qui vous êtes**.
- HumanAuthn prouve que **vous seul pouvez déchiffrer**.

---

## Résumé

Les UR Codes ont modernisé l'identité biométrique en la faisant passer des puces NFC aux conteneurs QR. HumanAuthn va plus loin en supprimant entièrement le stockage biométrique et en remplaçant la comparaison par la régénération de clés cryptographiques.

HumanAuthn apporte :
- Confiance ancrée dans l'humain
- Aucun stockage biométrique
- Clés éphémères
- Vérification hors ligne
- Identités non corrélables
- Cryptographie ECDSA secp256k1
- Conteneurs d'identité cryptographique basés sur HumanID / HumanData

C'est la prochaine évolution de l'identité biométrique : des modèles stockés à l'**authentification cryptographique conditionnée par l'humain**.
