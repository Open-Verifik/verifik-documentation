# SmartSign

> Envía documentos para firmar y asegúrate de que los firme la persona correcta, con foto del documento, rostro en vivo y códigos de un solo uso
> Canonical docs: https://docs.verifik.co/verifik-es/smartsign/

**SmartSign** es el producto de firma electrónica de Verifik. Se usa en [sign.humanauthn.com](https://sign.humanauthn.com), con el nombre **HumanAuthn Sign**. Envías un documento y, antes de que se abra, puedes pedirle a quien firma que muestre quién es.

  ![Una persona con el documento de identidad y el rostro verificados, junto al documento abierto con una etiqueta amarilla para firmar](/img/smartsign/computer-verified.jpg)
  El documento se abre cuando la persona pasó las verificaciones que pediste.

Las imágenes están en inglés, pero quien firma puede ver las pantallas en español. Las personas, empresas y documentos que aparecen son inventados.

## Cómo funciona

1. **Preparas el documento.** Lo subes, agregas a quienes firman y ubicas los campos.
2. **Eliges las verificaciones.** Cada persona puede tener las suyas, o ninguna.
3. **La persona recibe un correo.** No necesita una cuenta.
4. **Pasa las verificaciones, lee y firma.** En la [guía para firmantes](/verifik-es/smartsign/guia-para-firmantes) está cada pantalla.
5. **Todos reciben el resultado.** El documento firmado viene con un Certificado de Finalización que registra las verificaciones.

## Verificaciones que puedes pedir

| Verificación | Lo que hace quien firma |
| --- | --- |
| **Código de acceso** | Escribe un código que tú le diste |
| **Código por correo** | Escribe un código enviado a su correo |
| **Código por teléfono** | Escribe un código enviado por SMS o WhatsApp |
| **Foto del documento** | Toma una foto de su licencia de conducir, documento nacional o pasaporte |
| **Registro oficial** | Su número de documento se compara con la fuente oficial, donde está disponible |
| **Rostro en vivo** | Mira a la cámara y gira la cabeza despacio |

Para la foto del documento, puedes aceptar cualquiera o elegir cuáles aceptas en cada país.

## Los correos

Cada correo muestra quién envió el documento y tiene una sola acción clara.

    ![Correo de invitación con un botón amarillo para revisar y firmar](/img/smartsign/email-invitation.jpg)
    **Invitación.** Dice qué tener a la mano y cuál es el último día para firmar.

    ![Correo de recordatorio con una hoja de calendario que muestra el último día](/img/smartsign/email-reminder.jpg)
    **Recordatorio.** Muestra cuánto tiempo queda.

    ![Correo con un código de 6 dígitos](/img/smartsign/email-code.jpg)
    **Código de un solo uso.** Solo si pides un código por correo.

    ![Correo que avisa que todos firmaron, con la lista de firmantes](/img/smartsign/email-completed.jpg)
    **Para ti, que lo enviaste.** Quién firmó y qué verificaciones pasó.

    ![Correo con botones para descargar el PDF firmado y el certificado](/img/smartsign/email-signed-copy.jpg)
    **Para cada firmante.** El PDF firmado y su certificado.

## Tu marca

El azul de estas imágenes es el color de tu marca: las páginas de quien firma y los correos usan el que tú configuras. El verde siempre significa firmado.

## Qué sigue

- [Guía para firmantes](/verifik-es/smartsign/guia-para-firmantes): cada pantalla, en el teléfono y en la computadora.
- [Webhooks](/verifik-es/resources/webhooks): recibe los eventos de SmartSign en tu sistema.
