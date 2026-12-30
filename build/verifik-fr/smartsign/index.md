# SmartSign

> Envoyez des documents à signer et assurez-vous que la bonne personne les signe, avec photos de la pièce d'identité, contrôle du visage en direct et codes à usage unique
> Canonical docs: https://docs.verifik.co/verifik-fr/smartsign/

**SmartSign** est le produit de signature électronique de Verifik. Vous l'utilisez sur [sign.humanauthn.com](https://sign.humanauthn.com), sous le nom **HumanAuthn Sign**. Vous envoyez un document et, avant qu'il ne s'ouvre, vous pouvez demander au signataire de prouver son identité.

  ![Un signataire dont la pièce d](/img/smartsign/computer-verified.jpg)
  Le document s'ouvre lorsque le signataire a réussi les contrôles que vous avez demandés.

Les images sont en anglais. Les personnes, entreprises et documents qui y figurent sont fictifs.

## Comment ça marche

1. **Vous préparez le document.** Importez-le, ajoutez les signataires et placez les champs.
2. **Vous choisissez les contrôles.** Chaque signataire peut avoir les siens, ou aucun.
3. **Le signataire reçoit un e-mail.** Il n'a pas besoin de compte.
4. **Le signataire passe les contrôles, lit et signe.** Consultez le [guide pour les signataires](/verifik-fr/smartsign/signer-guide) pour voir chaque écran.
5. **Tout le monde reçoit le résultat.** Le document signé est accompagné d'un certificat d'achèvement qui consigne les contrôles.

## Contrôles que vous pouvez demander

| Contrôle | Ce que fait le signataire |
| --- | --- |
| **Code d'accès** | Saisit un code que vous lui avez donné vous-même |
| **Code e-mail** | Saisit un code envoyé à son adresse e-mail |
| **Code téléphone** | Saisit un code envoyé par SMS ou WhatsApp |
| **Photo de la pièce d'identité** | Prend en photo un permis de conduire, une carte d'identité nationale ou un passeport |
| **Registre officiel** | Voit son numéro d'identité comparé à la source officielle, lorsqu'elle est disponible |
| **Visage en direct** | Regarde la caméra et tourne lentement la tête |

Pour la photo de la pièce d'identité, vous pouvez accepter n'importe quelle pièce ou choisir celles que vous acceptez pour chaque pays.

## Les e-mails

Chaque e-mail montre qui a envoyé le document et propose une seule action claire.

    ![E-mail d](/img/smartsign/email-invitation.jpg)
    **Invitation.** Elle indique ce qu'il faut avoir sous la main et la date limite de signature.

    ![E-mail de rappel avec une page de calendrier qui montre la date limite](/img/smartsign/email-reminder.jpg)
    **Rappel.** Il indique le temps restant.

    ![E-mail avec un code à 6 chiffres](/img/smartsign/email-code.jpg)
    **Code à usage unique.** Seulement si vous demandez un code par e-mail.

    ![E-mail indiquant que tout le monde a signé, avec la liste des signataires](/img/smartsign/email-completed.jpg)
    **Pour vous, l'expéditeur.** Qui a signé et quels contrôles ont été réussis.

    ![E-mail avec des boutons pour télécharger le PDF signé et le certificat d](/img/smartsign/email-signed-copy.jpg)
    **Pour chaque signataire.** Le PDF signé et son certificat.

## Votre marque

Le bleu de ces images est la couleur de votre marque : les pages du signataire et les e-mails utilisent celle que vous définissez. Le vert signifie toujours signé.

## Suite

- [Guide pour les signataires](/verifik-fr/smartsign/signer-guide) : chaque écran, sur téléphone et sur ordinateur.
- [Webhooks](/verifik-fr/resources/webhooks) : recevez les événements SmartSign dans votre propre système.
