# SmartEnroll's New Look, Screen by Screen

> What people see in the new SmartEnroll design, from sign-up to the finished pass, on a phone and on a computer
> Canonical docs: https://docs.verifik.co/smartenroll/new-screens/

The new SmartEnroll design is called **Pass**. It asks for one thing at a time. While people move through it, a pass with their name fills in: every check they complete adds a seal.

You [choose it in your project's setup](#use-it-in-your-project). Projects with another design keep the screens in the [end user guide](/smartenroll/smartenroll-kyc-flow).

  ![SmartEnroll on a computer: a blue panel with an empty pass on the left and the sign-up form on the right](/img/smartenroll/v4/computer-sign-up.jpg)
  On a computer, the pass stays in view next to the current step. The color is your project's brand color.

The people, companies and documents in these pictures are made up.

## The four steps

| Step | What the person does |
| --- | --- |
| **1. Contact** | Writes their name, email and phone number, and confirms the email and the phone with a code |
| **2. Consent** | Sees what you ask for and agrees |
| **3. ID** | Picks an ID, lets the camera take the photos and checks the details |
| **4. Face** | Looks at the camera and turns their head slowly |

People only see the checks that are turned on in your project.

## 1. Contact

    ![Sign-up form with name, email and phone number](/img/smartenroll/v4/phone-sign-up.jpg)
    **Who are you?** The name should match the ID. Codes for the phone go by SMS or WhatsApp.

    ![Six boxes for the code sent by email](/img/smartenroll/v4/phone-email-code.jpg)
    **Email code.** The 6-digit code confirms the address. *Change* fixes a typo.

    ![Six boxes for the code sent to the phone](/img/smartenroll/v4/phone-phone-code.jpg)
    **Phone code.** The same step for the phone number.

> **TIP**
If a code doesn't arrive, **Send again** sends a new one. For emails, the spam folder is worth a look first.

## 2. Consent

    ![Consent screen that lists a photo of the ID and a live face check](/img/smartenroll/v4/phone-consent.jpg)
    **Now show it's you.** The person sees who is asking, what for, and how the data is used, before any photo is taken.

## 3. ID

On a computer, SmartEnroll offers to go on with the phone, which usually has the better camera. The person scans the QR code, finishes on the phone, and the computer follows along.

  ![A QR code to continue on the phone, next to a pass with the email and phone seals in place](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  The email and phone seals are already on the pass. *Use this device instead* stays on the computer.

The person picks the country that issued the ID and the kind of ID they have with them. They see only the ones your project accepts.

    ![Choice between a driver](/img/smartenroll/v4/phone-choose-id.jpg)
    **Pick the ID.** Each option says if both sides are needed.

    ![The camera with the front of an ID inside a yellow frame](/img/smartenroll/v4/phone-id-front.jpg)
    **Front.** When the ID is in the frame, the photo takes itself.

    ![The back of the ID with the text Now turn it over](/img/smartenroll/v4/phone-turn-over.jpg)
    **Turn it over.** The front is done, and the back is next.

    ![The camera with the back of an ID inside a yellow frame](/img/smartenroll/v4/phone-id-back.jpg)
    **Back.** The bars at the bottom show which side is left.

If the camera can't take the photo by itself, the round button takes it, and **Upload a photo instead** accepts a photo they already have, when your project allows uploads.

    ![The ID with the text Reading your ID](/img/smartenroll/v4/phone-reading-id.jpg)
    **Reading.** It takes a few seconds.

    ![The details read from the ID, with buttons to confirm, fix or retake](/img/smartenroll/v4/phone-confirm-details.jpg)
    **Is this right?** The person confirms what the ID says, fixes a detail or takes the photo again.

### If it's another ID

The photo has to show the ID the person picked. If the page reads something else, such as a driver's license instead of a national ID, a license from another state or an ID from another country, the page says **Document mismatch** and names the ID it found. The person can take the photo again or change the type of ID.

## 4. Face

    ![A face inside a ring that fills as the head turns](/img/smartenroll/v4/phone-face-intro.jpg)
    **Now your face.** A slow turn of the head shows that a real person is in front of the camera.

    ![The finished pass with four green seals](/img/smartenroll/v4/phone-done.jpg)
    **All done.** The pass has every seal, and the button takes the person back to you.

  ![The finished pass next to a list of four verified checks](/img/smartenroll/v4/computer-done.jpg)
  The same ending on a computer, with the result of each check.

## Use it in your project

1. In [Smart-Agent](https://ai.verifik.co/smart-enroll/projects), open your SmartEnroll project and go to its setup.
2. In the **User interface** step, under **Verification look**, choose **Pass**.
3. Check the colors and the logo in the preview, on a phone and on a computer. The button color also fills the panel behind the pass.
4. If your logo is white or very light, add a darker one under **Logo for white backgrounds**. It's optional.
5. Finish the setup and share the live link. Links you shared before open the new design too.

Pass is for projects that verify people. Projects that verify companies don't show it.

## What stays the same

- **Your settings.** Fields, accepted IDs, countries and checks come from the same [SmartEnroll project](/smartenroll).
- **Your integration.** Webhooks and results don't change. See the [API companion](/smartenroll/api-companion).
- **Coming back later.** Someone who left halfway can [resume the enrollment](/smartenroll/resume).
