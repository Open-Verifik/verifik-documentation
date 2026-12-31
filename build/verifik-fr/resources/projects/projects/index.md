# Projets

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/projects/projects/
### Présentation

Les projets sont la base de votre système Verifik : ils contiennent toutes les informations essentielles sur votre entreprise ou organisation, utilisées dans l'ensemble de vos services de vérification. Voyez-les comme le profil de votre entreprise, qui garantit que votre marque est représentée correctement et légalement lorsque vous utilisez les services de Verifik.

### Fonctionnement des projets

Chaque projet regroupe l'identité, l'image de marque et les informations juridiques de votre entreprise. Lorsque les utilisateurs suivent un processus de vérification, Verifik s'appuie sur les paramètres de votre projet pour afficher votre marque, envoyer des communications et assurer le respect des exigences légales.

### Ce que stockent les projets

Les projets sont des profils d'entreprise complets qui définissent tous les aspects de la présentation de votre marque aux utilisateurs :

#### Identité de l'entreprise
* Nom et coordonnées de votre entreprise
* Adresses légales et informations sur l'entreprise
* E-mail de contact pour l'assistance et les communications
* Liens vers la politique de confidentialité et les conditions d'utilisation

#### Marque et design
* Logo et identité visuelle de l'entreprise
* Palettes de couleurs des boutons, du texte et des arrière-plans
* Images personnalisées et leur positionnement
* Apparence générale de votre interface de vérification

#### Mentions légales et conformité
* Exigences relatives à la politique de confidentialité
* Liens vers les conditions générales
* Informations sur le délégué à la protection des données
* Paramètres de conformité réglementaire

### Endpoints de l'API

#### Créer un projet
```
POST https://api.verifik.co/v2/projects
```

#### Lister tous les projets
```
GET https://api.verifik.co/v2/projects
```

#### Récupérer un projet
```
GET https://api.verifik.co/v2/projects/{projectId}
```

#### Mettre à jour un projet
```
PUT https://api.verifik.co/v2/projects/{projectId}
```

### Structure de l'objet projet

```json
{
  "id": "proj_123456789",
  "name": "My Company",
  "description": "Company verification project",
  "logo": "https://example.com/logo.png",
  "primaryColor": "#0066CC",
  "secondaryColor": "#FFFFFF",
  "contactEmail": "support@mycompany.com",
  "privacyPolicyUrl": "https://mycompany.com/privacy",
  "termsOfServiceUrl": "https://mycompany.com/terms",
  "dataProtectionOfficer": {
    "name": "John Doe",
    "email": "dpo@mycompany.com",
    "address": "123 Main St, City, State"
  },
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Cas d'usage

- **Cohérence de la marque** : assurez-vous que votre marque s'affiche correctement dans tous les flux de vérification
- **Conformité juridique** : respectez les exigences réglementaires en matière de protection des données
- **Expérience utilisateur** : offrez à vos utilisateurs une expérience fluide aux couleurs de votre marque
- **Gestion multi-entités** : gérez plusieurs projets pour différentes unités commerciales
