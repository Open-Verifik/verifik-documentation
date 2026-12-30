# Crédits

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/credits/
### Présentation

Les crédits sont la monnaie universelle pour accéder à nos services et les consommer : SmartCheck, SmartAccess, SmartEnroll et d'autres. Ils simplifient la facturation et le suivi de l'utilisation en regroupant toutes les interactions, via l'API ou les solutions no-code, dans un seul compte facile à gérer. Ce système est conçu pour offrir souplesse et évolutivité aux clients, afin que leur personnel comme leurs systèmes intégrés puissent utiliser les services de Verifik sans difficulté.

### Pourquoi nous utilisons des crédits

Les crédits sont au cœur du modèle de consommation des services Verifik. Voici pourquoi :

* **Accès unifié :** les crédits donnent accès à tous les services Verifik, comme SmartCheck (vérification), SmartAccess (accès sécurisé) et SmartEnroll (automatisation de l'enrôlement), depuis un seul compte. Plus besoin de facturation ni de suivi distincts pour chaque service.
* **Travail en équipe :** les clients peuvent ajouter du personnel à leur compte, et tous les membres de l'équipe peuvent utiliser les crédits pour leurs tâches, via des appels d'API ou des solutions no-code prêtes à l'emploi.
* **Souplesse grâce à l'API :** la plupart des interactions avec Verifik passent par nos API, et les crédits sont débités selon l'utilisation (par ex. les requêtes d'API). Ce modèle de paiement à l'usage évolue ainsi avec vos besoins.
* **Simplicité du no-code :** pour les clients qui préfèrent des solutions prêtes à l'emploi, nos outils no-code s'appuient sur le même système de crédits, ce qui permet aux utilisateurs non techniques de profiter des fonctionnalités de Verifik sans développement sur mesure.
* **Transparence et contrôle :** les crédits offrent un moyen clair de surveiller l'utilisation, de gérer les budgets et de suivre la consommation des services dans le temps.

### Endpoints de l'API

#### Lister tous les enregistrements de crédits
```http
GET https://api.verifik.co/v2/credits
```

#### Récupérer un enregistrement de crédits
```http
GET https://api.verifik.co/v2/credits/{creditId}
```

### Structure de l'objet crédit

```json
{
  "id": "credit_123456789",
  "amount": 1000,
  "used": 250,
  "remaining": 750,
  "expiresAt": "2024-12-31T23:59:59Z",
  "service": "smartcheck",
  "description": "SmartCheck verification credits",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Types de crédits

- **Crédits SmartCheck** : pour la vérification d'identité et de documents
- **Crédits SmartAccess** : pour l'accès sécurisé et l'authentification
- **Crédits SmartEnroll** : pour l'enrôlement et l'onboarding des utilisateurs
- **Crédits API** : pour l'utilisation directe de l'API
- **Crédits biométriques** : pour les services de vérification biométrique

### Gestion des crédits

#### Achat de crédits
Les crédits peuvent être achetés depuis le tableau de bord Verifik ou via une intégration API avec votre système de facturation.

#### Suivi de la consommation
Toute utilisation de crédits est suivie en temps réel et peut être consultée via :
- Analyses du tableau de bord
- Endpoints de l'API
- Notifications webhook

#### Expiration
Les crédits ont une date d'expiration afin d'encourager une utilisation active et d'éviter l'accumulation de crédits inutilisés.

### Cas d'usage

- **Paiement à l'usage** : adaptez votre utilisation à vos besoins réels
- **Gestion d'équipe** : partagez les crédits entre les membres de l'équipe
- **Maîtrise du budget** : fixez des limites et surveillez les dépenses
- **Intégration des services** : utilisez les crédits dans tous les services Verifik
- **Transparence** : visibilité claire sur la consommation des services
