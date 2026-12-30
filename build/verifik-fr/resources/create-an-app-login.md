# Créer une connexion à l'application

> Les App Logins sont créés automatiquement par les méthodes de validation

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-an-app-login/
### Présentation

Vous ne pouvez pas créer directement une instance d'`AppLogin`. Les AppLogins sont générés automatiquement lorsque l'utilisateur effectue les méthodes de validation définies dans **Project > ProjectFlow**. L'AppLogin est lié à la méthode de validation utilisée lors de la connexion.

### Méthodes de validation

Les AppLogins sont créés automatiquement par les méthodes de validation suivantes :

#### Validation par e-mail

L'AppLogin contiendra un champ `emailValidation` qui consigne les informations d'authentification par e-mail.

**Étapes :**

1. L'utilisateur reçoit un OTP (mot de passe à usage unique) par e-mail
2. L'utilisateur saisit l'OTP sur la page de connexion ou le valide via l'API [Valider une validation d'e-mail](/verifik-fr/resources/validate-an-email-validation)
3. Une fois la vérification effectuée, un objet AppLogin est créé avec `type: email`

See: [Email Access Example](/verifik-fr/resources/email-access-example)

#### Validation par téléphone

L'AppLogin contiendra un champ `phoneValidation` qui consigne l'authentification par téléphone.

**Étapes :**

1. L'utilisateur reçoit un OTP par SMS
2. L'utilisateur saisit l'OTP pour se connecter ou le valide via l'API [Valider une validation de téléphone](/verifik-fr/resources/validate-a-phone-validation)
3. Une fois l'OTP validé, un objet AppLogin est créé avec `type: phone`

#### Validation biométrique

L'AppLogin inclura un champ `biometricValidation` qui consigne l'événement d'authentification biométrique.

**Étapes :**

1. L'utilisateur fournit des données biométriques (par exemple, reconnaissance faciale, empreinte digitale)
2. Les données biométriques sont validées par détection de vivacité dans l'application web ou via l'API [Valider une validation biométrique de connexion](/verifik-fr/resources/validate-an-app-login-biometric-validation)
3. Une fois la validation réussie, un objet AppLogin est généré avec `type: faceLiveness`

### Remarques

Les AppLogins étant créés automatiquement lors de l'interaction avec les méthodes de connexion du **ProjectFlow** (e-mail, téléphone ou biométrie), vous n'avez pas à les créer manuellement. Veillez plutôt à ce que les bonnes méthodes de validation soient mises en place dans le flux de connexion.
