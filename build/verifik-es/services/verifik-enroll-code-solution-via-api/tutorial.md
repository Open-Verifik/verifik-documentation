# Tutorial - Verifik Enroll Code Solution

> Guía completa para implementar incorporación de usuarios usando la API de Verifik. Incluye ejemplos de código para verificación de correo, teléfono, biométrica y documentos.
> Canonical docs: https://docs.verifik.co/verifik-es/services/verifik-enroll-code-solution-via-api/tutorial/

**SmartEnroll** es una solución sin código diseñada para proporcionar incorporaciones seguras y fluidas para los usuarios. Esta plataforma permite a las empresas ofrecer diversas verificaciones de incorporación, incluyendo verificación de correo electrónico, teléfono y biométrica, validaciones de documentos, verificaciones AML, verificaciones de manipulación y más.

## Resumen

SmartEnroll proporciona una solución KYC (Know Your Customer) integral que agiliza el proceso de incorporación de usuarios mientras mantiene los más altos estándares de seguridad. La plataforma ofrece un conjunto completo de herramientas de verificación que pueden personalizarse para satisfacer tus requisitos comerciales específicos.

## Características Clave

- **Verificación de Correo Electrónico**: Valida direcciones de correo electrónico con verificación OTP
- **Verificación de Teléfono**: Verifica números de teléfono vía SMS y WhatsApp
- **Verificación Biométrica**: Reconocimiento facial avanzado y detección de vivacidad
- **Validación de Documentos**: Verificación de documentos de identidad
- **Verificaciones AML**: Verificación de antecedentes y listas de sanciones
- **Personalización**: Interfaz personalizable para tu marca

## Configuración

Si no has creado un proyecto y un projectFlow con la propiedad type = **enroll**, entonces aquí están los enlaces para eso:

- [Crear un Proyecto](/verifik-es/resources/proyectos/crear-un-proyecto)
- [Crear un Flujo de Proyecto](/verifik-es/resources/flujos-de-proyecto/create-a-project-flow-crear-un-flujo-de-proyecto)

## Flujo de Incorporación

El proceso de incorporación típico incluye:

1. **Recopilación de Información Básica**: Nombre, correo electrónico, teléfono
2. **Verificación de Correo**: Validación de correo electrónico con OTP
3. **Verificación de Teléfono**: Validación de número de teléfono con OTP
4. **Validación de Documento**: Verificación de documento de identidad
5. **Verificación Biométrica**: Reconocimiento facial y detección de vida
6. **Verificación de Antecedentes**: Verificación AML y listas de sanciones

## Endpoints de API

- [Crear un Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion)
- [Crear una Validación de Correo](/verifik-es/resources/validaciones-de-correo-electronico/validar-la-validacion-de-correo-electronico)
- [Crear una Validación de Teléfono](/verifik-es/recursos/validaciones-de-telefono/crear-validacion-de-telefono)
- [Crear una Validación Biométrica](/verifik-es/resources/crear-una-validacion-biometrica)
- [Crear una Validación de Documento](/verifik-es/resources/crear-una-validacion-nombre)

## Recursos Adicionales

Para más información sobre SmartEnroll, visita:
- [SmartEnroll Overview](/smartenroll)
- [SmartEnroll KYC Flow](/verifik-es/smartenroll/smartenroll-flujo-kyc)
- [SmartEnroll Admin Review](/verifik-es/smartenroll/smartenroll-admin-revision-kyc)
