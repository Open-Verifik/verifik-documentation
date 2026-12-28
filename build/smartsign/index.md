# SmartSign

> Send documents to sign and make sure the right person signs them, with ID photos, a live face check and one-time codes
> Canonical docs: https://docs.verifik.co/smartsign/

**SmartSign** is Verifik's electronic signature product. You use it at [sign.humanauthn.com](https://sign.humanauthn.com), under the name **HumanAuthn Sign**. You send a document, and before it opens you can ask the signer to show who they are.

  ![A signer whose ID and face were checked, next to the open document with a yellow Sign here tag](/img/smartsign/computer-verified.jpg)
  The document opens when the signer has passed the checks you asked for.

The people, companies and documents in these pictures are made up.

## How it works

1. **You prepare the document.** Upload it, add the signers and place the fields.
2. **You choose the checks.** Each signer can have their own, or none.
3. **The signer gets an email.** They don't need an account.
4. **The signer passes the checks, reads and signs.** See the [signer's guide](/smartsign/signer-guide) for every screen.
5. **Everyone gets the result.** The signed document comes with a Certificate of Completion that records the checks.

## Checks you can ask for

| Check | What the signer does |
| --- | --- |
| **Access code** | Types a code that you gave them yourself |
| **Email code** | Types a code sent to their email address |
| **Phone code** | Types a code sent by SMS or WhatsApp |
| **ID photo** | Takes a photo of a driver's license, a national ID or a passport |
| **Official registry** | Has the ID number compared with the official source, where it's available |
| **Live face** | Looks at the camera and turns their head slowly |

For the ID photo, you can accept any ID or choose which ones to accept for each country.

## The emails

Every email shows who sent the document and has one clear thing to do.

    ![Invitation email with a yellow Review and sign button](/img/smartsign/email-invitation.jpg)
    **Invitation.** It says what to have at hand and the last day to sign.

    ![Reminder email with a calendar page that shows the last day](/img/smartsign/email-reminder.jpg)
    **Reminder.** It shows how much time is left.

    ![Email with a 6-digit code](/img/smartsign/email-code.jpg)
    **One-time code.** Only when you ask for an email code.

    ![Email that says everyone signed, with a list of signers](/img/smartsign/email-completed.jpg)
    **For you, the sender.** Who signed, and which checks they passed.

    ![Email with buttons to download the signed PDF and the audit certificate](/img/smartsign/email-signed-copy.jpg)
    **For each signer.** The signed PDF and its certificate.

## Your brand

The blue in these pictures is your brand color: the signer's pages and the emails use the one you set. Green always means signed.

## Next

- [Signer's guide](/smartsign/signer-guide): every screen, on a phone and on a computer.
- [Webhooks](/resources/webhooks): get SmartSign events in your own system.
