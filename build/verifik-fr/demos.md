# Démos interactives et simulateurs

> Testez les seuils de calibration Verifik Document Liveness, explorez la couverture pays SmartCheck et découvrez les parcours hébergés SmartEnroll, SmartAccess et SmartReports.
> Canonical docs: https://docs.verifik.co/verifik-fr/demos/

Expérimentez la logique de vérification Verifik, les seuils de calibration et les payloads JSON certifiés directement dans le navigateur avant d'écrire une seule ligne de code.

## Laboratoire de calibration Document Liveness

Activez individuellement les 4 pipelines anti-usurpation, observez comment les seuils `SOFT` (`0.35`), `REGULAR` (`0.50`) et `HARD` (`0.70`) réagissent aux relectures d'écran, photocopies et substitutions de portrait, et inspectez le rapport forensique IA à `0,00 $`.

> **TIP: Essayez de changer de scénario et de seuil**
Sélectionnez **Printed Photocopy** (`0.421`) ou **Swapped Portrait** (`0.612`) ci-dessus, puis basculez sa calibration entre `SOFT`, `REGULAR` et `HARD` pour voir le moteur de décision Verifik basculer `isLive` et actualiser `forensicAnalysis.recommendation` en temps réel.

---

## Parcours produits guidés

Découvrez les architectures complètes et les flux hébergés pour l'onboarding KYC, l'authentification sans mot de passe et le reporting de conformité automatisé.

    - [SmartEnroll](/verifik-fr/smartenroll/): Combinez OTP e-mail/SMS, OCR de pièce d'identité, Document Liveness, PAD facial iBeta Niveau 2 et registres officiels dans un parcours hébergé avec webhooks signés.

    - [SmartAccess](/verifik-fr/smartaccess/): Intégrez Passkeys FIDO2/WebAuthn, OAuth 2.0 / OIDC avec JWKS ES256, MFA TOTP, authentification biométrique renforcée et connexion HumanID zéro-connaissance.

    - [SmartReports](/verifik-fr/smart-reports/run-a-smart-report/): Exécutez des préréglages multi-étapes, calculez des scores de risque, générez des dossiers PDF Puppeteer et envoyez-les par e-mail via un seul appel POST /v2/smart-reports/run.

### Tests en direct dans Smart-Agent et MCP

Vous souhaitez lancer de vraies requêtes contre des registres gouvernementaux ou laisser votre agent IA inspecter les schémas en direct ?

    - [Playground API SmartCheck](https://ai.verifik.co/postman): Testez chaque endpoint SmartCheck en direct, inspectez de véritables réponses officielles et générez des jetons JWT scopés dans Smart-Agent.

    - [Démos Biométrie et HumanID](https://ai.verifik.co/smart-enroll/demos): Exécutez des tests caméra en direct dans le navigateur pour la vivacité iBeta Niveau 2, la comparaison 1:1, la recherche 1:N et les preuves HumanID.

    - [Serveur Verifik MCP](/verifik-fr/ai/mcp/): Connectez Cursor, Claude Code ou VS Code à https://mcp.verifik.co/mcp pour inspecter les schémas et coûts en crédits sans aucune dépense.

---

## Catalogue interactif SmartCheck

Filtrez chaque pays documenté, portée régionale et capacité de vérification ci-dessous — ou copiez un prompt MCP ciblé par pays directement dans votre agent IA.
