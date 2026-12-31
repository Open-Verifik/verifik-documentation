# Le nouveau design de SmartEnroll, écran par écran

> Ce que les personnes voient dans le nouveau design de SmartEnroll, de l'inscription au pass terminé, sur téléphone et sur ordinateur
> Canonical docs: https://docs.verifik.co/verifik-fr/smartenroll/new-screens/

Le nouveau design de SmartEnroll s'appelle **Pass**. Il demande une seule chose à la fois. Au fil des étapes, un pass au nom de la personne se remplit : chaque contrôle terminé ajoute un sceau.

Vous le [choisissez dans la configuration de votre projet](#use-it-in-your-project). Les projets qui utilisent un autre design gardent les écrans du [guide de l'utilisateur final](/verifik-fr/smartenroll/smartenroll-kyc-flow).

  ![SmartEnroll sur ordinateur : un panneau bleu avec un pass vide à gauche et le formulaire d](/img/smartenroll/v4/computer-sign-up.jpg)
  Sur ordinateur, le pass reste visible à côté de l'étape en cours. La couleur est celle de la marque de votre projet.

Les images sont en anglais. Les personnes, entreprises et documents qui y figurent sont fictifs.

## Les quatre étapes

| Étape | Ce que fait la personne |
| --- | --- |
| **1. Contact** | Écrit son nom, son e-mail et son téléphone, puis confirme l'e-mail et le téléphone avec un code |
| **2. Consentement** | Voit ce que vous demandez et accepte |
| **3. Pièce d'identité** | Choisit une pièce d'identité, laisse la caméra prendre les photos et vérifie les données |
| **4. Visage** | Regarde la caméra et tourne lentement la tête |

Chaque personne ne voit que les contrôles activés dans votre projet.

## 1. Contact

    ![Formulaire d](/img/smartenroll/v4/phone-sign-up.jpg)
    **Qui êtes-vous ?** Le nom doit correspondre à la pièce d'identité. Le code du téléphone arrive par SMS ou WhatsApp.

    ![Six cases pour le code envoyé par e-mail](/img/smartenroll/v4/phone-email-code.jpg)
    **Code e-mail.** Le code à 6 chiffres confirme l'adresse. *Change* permet de corriger une faute.

    ![Six cases pour le code envoyé au téléphone](/img/smartenroll/v4/phone-phone-code.jpg)
    **Code téléphone.** La même étape pour le numéro de téléphone.

> **TIP**
Si un code n'arrive pas, **Send again** en envoie un nouveau. Pour les e-mails, regardez d'abord dans le dossier spam.

## 2. Consentement

    ![Écran de consentement qui demande une photo de la pièce d](/img/smartenroll/v4/phone-consent.jpg)
    **Montrez maintenant que c'est vous.** La personne voit qui demande, pourquoi et comment les données sont utilisées, avant toute photo.

## 3. Pièce d'identité

Sur ordinateur, SmartEnroll propose de continuer sur le téléphone, qui a en général une meilleure caméra. La personne scanne le QR code, termine sur le téléphone, et l'ordinateur suit.

  ![Un QR code pour continuer sur le téléphone, à côté d](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  Les sceaux e-mail et téléphone sont déjà sur le pass. *Use this device instead* permet de rester sur l'ordinateur.

La personne choisit le pays qui a émis la pièce d'identité et le type de pièce qu'elle a avec elle. Elle ne voit que celles que votre projet accepte.

    ![Choix entre un permis de conduire, une carte d](/img/smartenroll/v4/phone-choose-id.jpg)
    **Choisir la pièce.** Chaque option indique si les deux faces sont nécessaires.

    ![La caméra avec le recto d](/img/smartenroll/v4/phone-id-front.jpg)
    **Recto.** Quand la pièce est dans le cadre, la photo se prend toute seule.

    ![Le verso de la pièce avec le texte Now turn it over](/img/smartenroll/v4/phone-turn-over.jpg)
    **Retournez-la.** Le recto est fait, c'est au tour du verso.

    ![La caméra avec le verso d](/img/smartenroll/v4/phone-id-back.jpg)
    **Verso.** Les barres en bas montrent la face qu'il reste à prendre.

Si la caméra ne peut pas prendre la photo seule, le bouton rond la prend, et **Upload a photo instead** accepte une photo existante, si votre projet autorise les importations.

    ![La pièce d](/img/smartenroll/v4/phone-reading-id.jpg)
    **Lecture.** Cela prend quelques secondes.

    ![Les données lues sur la pièce, avec des boutons pour confirmer, corriger ou reprendre la photo](/img/smartenroll/v4/phone-confirm-details.jpg)
    **Est-ce exact ?** La personne confirme ce que dit la pièce, corrige une donnée ou reprend la photo.

### S'il s'agit d'une autre pièce

La photo doit montrer la pièce choisie par la personne. Si la page lit autre chose, comme un permis de conduire au lieu d'une carte d'identité, un permis d'un autre État ou une pièce d'un autre pays, elle affiche **Document mismatch** et nomme la pièce trouvée. La personne peut reprendre la photo ou changer de type de pièce.

## 4. Visage

    ![Un visage dans un anneau qui se remplit quand la tête tourne](/img/smartenroll/v4/phone-face-intro.jpg)
    **Maintenant votre visage.** Une rotation lente de la tête montre qu'une vraie personne est devant la caméra.

    ![Le pass terminé avec quatre sceaux verts](/img/smartenroll/v4/phone-done.jpg)
    **C'est fini.** Le pass a tous ses sceaux, et le bouton ramène la personne chez vous.

  ![Le pass terminé à côté d](/img/smartenroll/v4/computer-done.jpg)
  La même fin sur ordinateur, avec le résultat de chaque contrôle.

## L'utiliser dans votre projet {#use-it-in-your-project}

1. Dans [Smart-Agent](https://ai.verifik.co/smart-enroll/projects), ouvrez votre projet SmartEnroll et allez dans sa configuration.
2. À l'étape **User interface**, sous **Verification look**, choisissez **Pass**.
3. Vérifiez les couleurs et le logo dans l'aperçu, sur téléphone et sur ordinateur. La couleur du bouton remplit aussi le panneau derrière le pass.
4. Si votre logo est blanc ou très clair, ajoutez-en un plus foncé sous **Logo for white backgrounds**. C'est facultatif.
5. Terminez la configuration et partagez le lien. Les liens déjà partagés ouvrent aussi le nouveau design.

Pass est destiné aux projets qui vérifient des personnes. Les projets qui vérifient des entreprises ne l'affichent pas.

## Ce qui ne change pas

- **Vos réglages.** Les champs, les pièces acceptées, les pays et les contrôles viennent du même [projet SmartEnroll](/verifik-fr/smartenroll).
- **Votre intégration.** Les webhooks et les résultats ne changent pas. Consultez le [guide API](/verifik-fr/smartenroll/smartenroll-api-companion).
- **Revenir plus tard.** Une personne partie en cours de route peut [reprendre son inscription](/verifik-fr/smartenroll/resume).
