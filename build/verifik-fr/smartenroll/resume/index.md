# Reprendre une inscription incomplète

> Ramener dans SmartEnroll une personne qui a commencé la vérification et l'a quittée avant la fin
> Canonical docs: https://docs.verifik.co/verifik-fr/smartenroll/resume/

Une personne a commencé **SmartEnroll**, avancé en partie (e-mail fait, pièce d'identité non), puis est partie. À son retour, elle ne doit **pas** recommencer avec le même e-mail : cela tente de créer une seconde inscription et échoue avec **already registered**.

Envoyez-lui un **nouveau lien** pour l'inscription déjà commencée. Elle reprend à la dernière étape terminée.

![Reprise dans SmartEnroll : la personne commence, quitte en cours de route, revient plus tard, vous envoyez un nouveau lien et elle reprend à la dernière étape](/img/smartenroll/resume-enrollment-flow.png)

Vous pouvez envoyer ce nouveau lien de deux façons : **Resend link dans Verifik**, ou **votre application demande un nouveau lien à Verifik**.

## Deux façons d'envoyer le nouveau lien

        <h3>In Verifik</h3>

        Open the enrollment, choose **Resend link**, then copy it or email it. Done.

        <h3>In your application</h3>

        When they click Continue Verification, ask Verifik for a new link and send them there.

---

## Dans Verifik

Ouvrez l'inscription dans Verifik et utilisez **Resend link**. Vous pouvez copier l'URL ou l'envoyer par e-mail : c'est la même action que dans l'[examen KYC administrateur](/verifik-fr/smartenroll/smartenroll-admin-kyc-review#resend-enrollment-link).

![Renvoyer le lien d](/img/smartEnroll-admin-kyc-review/2-resend-enrollment-link.png)

C'est ce nouveau lien qu'il faut ouvrir. N'envoyez pas l'invitation d'origine une fois expirée.

> **TIP**
Si le premier lien fonctionne encore, il reste utilisable. Il expire après environ deux heures : envoyez-en alors un nouveau au lieu de faire remplir à nouveau le formulaire.

---

## Dans votre application

1. Au **début** de la vérification, conservez l'identifiant d'inscription renvoyé par Verifik.
2. Au clic sur **Continue Verification**, demandez à Verifik un **nouveau** lien pour ce même identifiant.
3. Redirigez la personne vers cette nouvelle URL. Elle reprend à la dernière étape, sans nouvelle inscription.

Besoin du corps de la requête et de la réponse ? Voir [Renvoyer un lien d'App Registration](/verifik-fr/resources/app-registrations/resend-an-app-registration-link).

:::important
Ne créez pas une seconde inscription avec le même e-mail ou téléphone. Utilisez l'identifiant conservé et demandez un nouveau lien.

---

## Pourquoi le message « déjà inscrit » s'affiche

    <h3>The first link expired</h3>

    The first SmartEnroll link lasts about **two hours**. After that, opening it again shows the sign-up form. Submitting the same email (or phone) fails because that enrollment already exists. A new link skips the form and continues the original enrollment.

---

## À qui envoyer un nouveau lien

Vous pouvez reprendre les inscriptions encore en cours (commencées, non terminées). Aucun lien ne peut être renvoyé une fois l'inscription **terminée** ou **échouée**.

### Ce qu'il ne faut pas utiliser

| À éviter | Pourquoi |
| --- | --- |
| Commencer une nouvelle inscription avec le même e-mail ou téléphone | C'est une seconde inscription, pas une reprise |
| Consulter l'inscription ou synchroniser son statut | Cela ne fournit pas de nouveau lien hébergé |
| Un `smartLink` présent sur l'enregistrement | C'est un autre produit (`link.verifik.co`), pas SmartEnroll hébergé |

---

## Voir aussi

- [Renvoyer un lien d'App Registration](/verifik-fr/resources/app-registrations/resend-an-app-registration-link) : requête et réponse de l'API
- [Créer une App Registration](/verifik-fr/resources/app-registrations/create-an-app-registration) : première session
- [Flux KYC SmartEnroll](/verifik-fr/smartenroll/smartenroll-kyc-flow) : les étapes suivies par l'utilisateur
- [Compagnon de l'API SmartEnroll](/verifik-fr/smartenroll/smartenroll-api-companion) : scores et webhooks après le KYC
