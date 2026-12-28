# El nuevo diseño de SmartEnroll, pantalla por pantalla

> Lo que ven las personas en el nuevo diseño de SmartEnroll, desde el registro hasta el pase completo, en el teléfono y en la computadora
> Canonical docs: https://docs.verifik.co/verifik-es/smartenroll/pantallas-nuevas/

El nuevo diseño de SmartEnroll se llama **Pase**. Pide una sola cosa a la vez. Mientras la persona avanza, un pase con su nombre se va completando: cada verificación agrega un sello.

Lo [eliges en la configuración de tu proyecto](#úsalo-en-tu-proyecto). Los proyectos con otro diseño siguen con las pantallas de la [guía para usuarios finales](/verifik-es/smartenroll/smartenroll-flujo-kyc).

  ![SmartEnroll en una computadora: un panel azul con un pase vacío a la izquierda y el formulario de registro a la derecha](/img/smartenroll/v4/computer-sign-up.jpg)
  En una computadora, el pase queda a la vista junto al paso actual. El color es el de la marca de tu proyecto.

Las imágenes están en inglés, pero cada persona ve las pantallas en su idioma. Las personas, empresas y documentos que aparecen son inventados.

## Los cuatro pasos

| Paso | Lo que hace la persona |
| --- | --- |
| **1. Contacto** | Escribe su nombre, correo y teléfono, y confirma el correo y el teléfono con un código |
| **2. Consentimiento** | Ve lo que le pides y acepta |
| **3. Documento** | Elige un documento, deja que la cámara tome las fotos y revisa los datos |
| **4. Rostro** | Mira a la cámara y gira la cabeza despacio |

Cada persona ve solo las verificaciones activas en tu proyecto.

## 1. Contacto

    ![Formulario de registro con nombre, correo y teléfono](/img/smartenroll/v4/phone-sign-up.jpg)
    **¿Quién eres?** El nombre debe coincidir con el documento. El código del teléfono llega por SMS o WhatsApp.

    ![Seis casillas para el código enviado por correo](/img/smartenroll/v4/phone-email-code.jpg)
    **Código del correo.** El código de 6 dígitos confirma la dirección. *Change* permite corregirla.

    ![Seis casillas para el código enviado al teléfono](/img/smartenroll/v4/phone-phone-code.jpg)
    **Código del teléfono.** El mismo paso para el número de teléfono.

> **TIP**
Si un código no llega, se puede pedir otro en la misma pantalla. Si es el del correo, conviene mirar antes la carpeta de spam.

## 2. Consentimiento

    ![Pantalla de consentimiento que pide una foto del documento y el rostro en vivo](/img/smartenroll/v4/phone-consent.jpg)
    **Ahora muestra que eres tú.** La persona ve quién pide los datos, cuáles son y cómo se usan, antes de tomar cualquier foto.

## 3. Documento

En una computadora, SmartEnroll ofrece seguir en el teléfono, que suele tener mejor cámara. La persona escanea el código QR, termina en el teléfono y la computadora avanza sola.

  ![Un código QR para seguir en el teléfono, junto a un pase con los sellos de correo y teléfono](/img/smartenroll/v4/computer-continue-on-phone.jpg)
  Los sellos de correo y teléfono ya están en el pase. También se puede seguir en la computadora.

La persona elige el país que emitió el documento y el tipo de documento que tiene a la mano. Solo aparecen los que acepta tu proyecto.

    ![Opciones: licencia de conducir, documento nacional y pasaporte](/img/smartenroll/v4/phone-choose-id.jpg)
    **Elegir el documento.** Cada opción dice si hacen falta los dos lados.

    ![La cámara con el frente de un documento dentro de un marco amarillo](/img/smartenroll/v4/phone-id-front.jpg)
    **Frente.** Cuando el documento está dentro del marco, la foto se toma sola.

    ![El reverso del documento con el aviso de darle la vuelta](/img/smartenroll/v4/phone-turn-over.jpg)
    **Darle la vuelta.** El frente está listo y sigue el reverso.

    ![La cámara con el reverso de un documento dentro de un marco amarillo](/img/smartenroll/v4/phone-id-back.jpg)
    **Reverso.** Las barras de abajo muestran qué lado falta.

Si la cámara no logra tomar la foto sola, el botón redondo la toma. También se puede subir una foto que ya exista, si tu proyecto lo permite.

    ![El documento mientras se lee](/img/smartenroll/v4/phone-reading-id.jpg)
    **Lectura.** Toma unos segundos.

    ![Los datos leídos del documento, con opciones para confirmar, corregir o repetir](/img/smartenroll/v4/phone-confirm-details.jpg)
    **¿Está bien?** La persona confirma lo que dice su documento, corrige un dato o repite la foto.

### Si es otro documento

La foto tiene que mostrar el documento que la persona eligió. Si muestra otra cosa, como una licencia de conducir en lugar del documento nacional, una licencia de otro estado o un documento de otro país, la página dice **Documento no coincide** y nombra el que encontró. La persona puede repetir la foto o cambiar el tipo de documento.

## 4. Rostro

    ![Un rostro dentro de un anillo que se llena al girar la cabeza](/img/smartenroll/v4/phone-face-intro.jpg)
    **Ahora tu rostro.** Un giro lento de cabeza muestra que hay una persona real frente a la cámara.

    ![El pase completo con cuatro sellos verdes](/img/smartenroll/v4/phone-done.jpg)
    **Todo listo.** El pase tiene todos los sellos y el botón lleva a la persona de vuelta contigo.

  ![El pase completo junto a la lista de cuatro verificaciones](/img/smartenroll/v4/computer-done.jpg)
  El mismo final en una computadora, con el resultado de cada verificación.

## Úsalo en tu proyecto

1. En [Smart-Agent](https://ai.verifik.co/smart-enroll/projects), abre tu proyecto de SmartEnroll y entra a su configuración.
2. En el paso **Interfaz**, en **Apariencia de la verificación**, elige **Pase**.
3. Revisa los colores y el logo en la vista previa, en el teléfono y en la computadora. El color del botón también llena el panel detrás del pase.
4. Si tu logo es blanco o muy claro, agrega uno más oscuro en **Logo para fondo blanco**. Es opcional.
5. Termina la configuración y comparte el enlace en vivo. Los enlaces que ya compartiste también abren el nuevo diseño.

Pase es para proyectos que verifican personas. No aparece en los proyectos que verifican empresas.

## Lo que no cambia

- **Tu configuración.** Los campos, documentos aceptados, países y verificaciones salen del mismo [proyecto de SmartEnroll](/verifik-es/smartenroll).
- **Tu integración.** Los webhooks y los resultados son los mismos. Consulta la [guía de API](/verifik-es/smartenroll/guia-api).
- **Volver más tarde.** Quien se fue a mitad de camino puede [reanudar el enrollment](/verifik-es/smartenroll/reanudar).
