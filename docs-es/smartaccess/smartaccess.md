---
id: acceso-inteligente
title: SmartAccess
description: Una solución sin código para gestionar el acceso a tu plataforma de forma segura y eficiente
slug: /acceso-inteligente
---

# SmartAccess

**Acceso Inteligente** es una solución sin código diseñada para proporcionar inicios de sesión seguros y sin contraseñas para los usuarios. Esta plataforma permite a las empresas ofrecer varios métodos de autenticación, incluyendo verificación por correo electrónico, teléfono y biométrica, asegurando una experiencia amigable y segura para el usuario. Con Acceso Inteligente, las empresas pueden integrar fácilmente estos métodos de autenticación sin la necesidad de codificación compleja o desarrollo de infraestructura.

<img src="/img/smartaccess/smartaccess-overview.png" alt="Acceso Inteligente Overview" />

## Características Principales

### 1. Autenticación Sin Contraseña

Acceso Inteligente soporta múltiples métodos de autenticación sin contraseña para mejorar la seguridad y experiencia del usuario:

* **Verificación por Correo Electrónico:** Una vez que se proporciona una dirección de correo electrónico, se envía una contraseña de un solo uso (OTP) al proveedor de correo para autenticar al usuario final.
* **Verificación por Teléfono:** Una vez que se proporciona un número de teléfono, se envía una contraseña de un solo uso (OTP) vía SMS o WhatsApp para autenticar al usuario final.
* **Passkeys FIDO2 / WebAuthn:** Autenticación respaldada por hardware con Face ID, Touch ID, Windows Hello y llaves de seguridad (`acr: "aal2"`).
* **Magic Links Reales:** Enlaces criptográficos de un solo uso enviados por correo con vinculación opcional al mismo navegador y TTL configurable.
* **MFA con Autenticador TOTP RFC 6238:** Segundo factor opcional u obligatorio con app autenticadora (Google Authenticator, 1Password, Authy), 10 códigos de recuperación de un solo uso y restablecimiento MFA por operador.
* **Autenticación Biométrica:** Combinando reconocimiento facial (RF) y detección de vida (DV), los usuarios pueden verificar de forma segura su identidad y dar prueba de humanidad.

### Motor de Autenticación Basado en Estándares y Guías para Desarrolladores

SmartAccess incluye una capa de identidad completa basada en estándares y SDKs modulares listos para usar:

* **[SDKs de SmartAccess (`@verifik/access*`)](/verifik-es/acceso/sdks):** Paquetes oficiales para [Core JS/TS (`/acceso/sdks/core`)](/verifik-es/acceso/sdks/core), [React (`/acceso/sdks/react`)](/verifik-es/acceso/sdks/react), [Next.js (`/acceso/sdks/nextjs`)](/verifik-es/acceso/sdks/nextjs) y [Angular (`/acceso/sdks/angular`)](/verifik-es/acceso/sdks/angular).
* **[Asistente de Configuración en Consola y Playground](/verifik-es/acceso/consola-configuracion-y-playground):** Lanza en menos de 30 segundos con DPO opcional, pruebas en un clic con `/smart-access-callback`, Playground Step-Up e Inspector ampliado de Registros de Login.
* **[Proveedor OAuth 2.0 / OIDC y JWKS ES256](/verifik-es/acceso/oidc-y-jwks):** Descubrimiento estándar (`/.well-known/openid-configuration`), claves ES256 rotativas (`/.well-known/jwks.json`), Authorization Code + PKCE (`S256`) y rotación de refresh tokens con detección automática de reutilización.
* **[Passkeys, Magic Links y MFA TOTP](/verifik-es/acceso/passkeys-magic-links-mfa):** APIs de extremo a extremo para passkeys WebAuthn, magic links y exigencia MFA TOTP AAL2.
* **[Portal de Seguridad Alojado y APIs de Autoservicio](/verifik-es/acceso/portal-de-seguridad):** Portal `/account/security` para usuario final con gestión de sesiones, passkeys y MFA TOTP.
* **[API GA de Autenticación Step-Up](/verifik-es/acceso/autenticacion-step-up)** y **[Métodos de Verificación Step-Up](/verifik-es/acceso/metodos-step-up):** Desafíos AAL2 vinculados a la acción en 5 factores (`passkey`, `totp`, `face_liveness`, `human_id`, `kyc`).
* **[Usuarios Auth, Sesiones y Webhooks Firmados](/verifik-es/acceso/usuarios-sesiones-webhooks):** Directorio de usuarios por proyecto con bloqueo/desbloqueo y borrado GDPR, políticas de sesión configurables y webhooks `auth.*` firmados con HMAC-SHA256.

### 2. Configuración Flexible

Acceso Inteligente permite a las empresas configurar el proceso de autenticación según sus necesidades específicas. Configura las puntuaciones mínimas de vida y búsqueda para verificación biométrica, elige entre opciones de búsqueda rápida o precisa, y también puede sugerir a los usuarios finales hacer **Autenticación Biométrica** para una experiencia más fluida.

### 3. Integración de Base de Datos

Integrar tu base de datos de clientes existente con Acceso Inteligente es sencillo. Las empresas pueden conectar sus bases de datos a través de APIs o cargar datos de clientes usando archivos CSV. La plataforma también proporciona una característica de prueba para asegurar que la conexión API esté configurada correctamente.

### 4. Opciones de Personalización

Acceso Inteligente ofrece opciones de personalización extensas para coincidir con los requisitos de tu marca:

* **Carga de Logo e Imágenes:** Personaliza el proyecto cargando el logo de tu empresa e imágenes relevantes.
* **Personalización de Colores:** Ajusta el esquema de colores de la interfaz de autenticación para alinearse con la identidad de tu marca.

### 5. Gestión de Equipo

Acceso Inteligente incluye un sistema de gestión de equipo simple pero efectivo, permitiendo a los propietarios del proyecto invitar y asignar roles a miembros del equipo dentro de la plataforma. Esto asegura que las personas correctas tengan los niveles de acceso correctos para gestionar y monitorear el proceso de autenticación.

### 6. Vista Previa en Tiempo Real

Las empresas pueden previsualizar cómo se verá su proceso de autenticación para los usuarios finales antes de finalizar la configuración, asegurando que todas las configuraciones y personalizaciones cumplan con sus expectativas.

## Precios {#pricing}

**Las primeras 50,000 personas que inician sesión cada mes son gratis, en todos los planes y en Pago por uso.** Los inicios de sesión con passkey y con enlace mágico no tienen costo por inicio de sesión. Los códigos por correo, SMS y WhatsApp se pagan con tus créditos. Agrega **HumanID** cuando necesites probar que quien inicia sesión es una persona real y verificada, y elige cómo pagarlo: por usuario activo o por verificación.

| Plan | Personas gratis / mes | Cada persona por encima de 50,000 | HumanID por usuario activo / mes | HumanID por verificación | Descuento en HumanID |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pago por uso** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% menos) | `$0.19` | `$0.095` | 5% menos |
| **SmartPlus** | 50,000 | `$0.012` (40% menos) | `$0.17` | `$0.085` | 15% menos |
| **SmartBusiness** | 50,000 | `$0.009` (55% menos) | `$0.15` | `$0.075` | 25% menos |
| **SmartEnterprise** | 50,000 | `$0.005` (75% menos) | `$0.14` | `$0.07` | 30% menos |

Además, la cuota mensual de cada plan de pago regresa como créditos que puedes usar en cualquier producto de Verifik. Consulta [Planes y Precios](/verifik-es/planes-y-precios#smartaccess-pricing) para ver las cuotas de cada plan.

### Qué cuenta como una persona

* Una persona se cuenta **una vez por proyecto por mes calendario (UTC)**, sin importar cuántas veces inicie sesión ni con qué método (correo, teléfono, enlace mágico o passkey).
* Las 50,000 personas gratis aplican a toda tu cuenta cada mes. Por encima de esa cantidad, la tarifa por cada persona adicional es la de tu plan, y la página de uso muestra el monto estimado.
* Las personas que inician sesión con HumanID no cuentan dentro de las 50,000. Se cobran únicamente a través de HumanID.
* Los inicios de sesión en sandbox nunca se cuentan.

### HumanID: por usuario activo o por verificación

| Modo de cobro | Qué pagas | Conviene cuando |
| --- | --- | --- |
| **Por usuario activo** (recomendado, por defecto) | Un cobro por persona por mes calendario, con inicios de sesión con HumanID ilimitados ese mes. `$0.20` en Pago por uso, hasta `$0.14` en SmartEnterprise. | Las personas inician sesión con HumanID tres o más veces al mes |
| **Por verificación** | Un cobro por cada inicio de sesión con HumanID exitoso. `$0.10` en Pago por uso, hasta `$0.07` en SmartEnterprise. | Las personas inician sesión con HumanID una vez al mes o menos |

Un usuario activo siempre cuesta exactamente lo mismo que dos verificaciones. Dos inicios de sesión en un mes cuestan lo mismo en ambos modos, y **a partir del tercer inicio de sesión, el cobro por usuario activo es más barato en todos los planes**.

| Inicios de sesión con HumanID por persona en un mes | Por usuario activo | Por verificación |
| ---: | ---: | ---: |
| 1 | `$0.20` | `$0.10` |
| 2 | `$0.20` | `$0.20` |
| 3 | `$0.20` | `$0.30` |
| 8 | `$0.20` | `$0.80` |

*Precios de Pago por uso. La misma proporción se mantiene en todos los planes.*

:::tip Ejemplo
1,000 personas que inician sesión con HumanID 8 veces al mes cuestan **$200** por usuario activo o **$800** por verificación en Pago por uso. En SmartBusiness el mismo mes cuesta **$150** por usuario activo.
:::

### Elegir el modo de cobro (`humanIdBilling`)

Cada proyecto guarda su elección en `loginSettings.humanIdBilling`. Configúralo en el paso **Métodos de Inicio de Sesión** de la configuración del proyecto, junto al método HumanID.

| Valor | Significado |
| --- | --- |
| `"active_user"` | Valor por defecto. Un cobro por persona por mes calendario. |
| `"per_check"` | Un cobro por cada inicio de sesión con HumanID exitoso. |

```json
{
  "loginSettings": {
    "allowDirectHumanIdInput": true,
    "humanIdBilling": "active_user"
  }
}
```

### Reglas de cobro

* Un usuario activo es un HumanID. Una persona con dos HumanID cuenta como dos usuarios activos.
* Los inicios de sesión con HumanID se pagan con los créditos de la cuenta dueña del proyecto.
* Los meses siguen el calendario UTC. Un usuario activo se cobra en su primer inicio de sesión con HumanID del mes y de nuevo solo en su primer inicio de sesión con HumanID de un mes posterior.
* Una persona que ya fue cobrada como usuario activo de HumanID a través de la API de HumanID en el mismo mes no se cobra por segunda vez.
* Los inicios de sesión en sandbox y en demos nunca se cobran.
* Solo se cobra un inicio de sesión con HumanID exitoso. Una verificación fallida, incluido un rostro que no coincide, nunca se cobra.
* Si los créditos de la cuenta no alcanzan para un inicio de sesión con HumanID, la solicitud devuelve `402 insufficient_credits`. En el modo por usuario activo, una persona ya pagada ese mes puede seguir iniciando sesión. Los planes de pago pueden llegar hasta `$2` por debajo de cero; Pago por uso no. Los inicios de sesión con passkey y con enlace mágico no se cobran y siguen funcionando. Los códigos por correo, SMS y WhatsApp también necesitan créditos.

## Comenzando

### 1. Configuración Básica

<img src="/img/smartaccess/basic-configuration.png" alt="Configuración Básica" />

En el paso de **Configuración Básica**, establecerás la base para tu proyecto de Acceso Inteligente. Este paso involucra ingresar información crucial del proyecto que dictará cómo se gestionan tus procesos de autenticación y qué pueden esperar los usuarios. Aquí está lo que puedes personalizar:

* **Nombre del Proyecto:** Comienza dando a tu proyecto un nombre único y descriptivo. Esto te ayudará a identificar y gestionar tus proyectos fácilmente, especialmente si planeas ejecutar múltiples proyectos a través de Acceso Inteligente.
* **Países Permitidos:** Acceso Inteligente te permite especificar qué países soportará tu proyecto. Puedes elegir de una amplia gama de países, asegurando que tus servicios de autenticación estén adaptados a las regiones geográficas donde se ubican tus usuarios. Esta característica es particularmente útil para empresas con presencia internacional, ya que te permite cumplir con regulaciones y estándares locales.
* **Información de Contacto (Opcional):** Despliega la sección **Compliance / DPO (Optional)** si deseas ingresar el nombre, correo y dirección de tu Oficial de Protección de Datos (OPD). Estos campos son opcionales al crear un proyecto nuevo para completar el Paso 0 en menos de 30 segundos y añadir los datos de cumplimiento después.
* **URLs de Política de Privacidad y Términos y Condiciones:** Acceso Inteligente te da la flexibilidad de vincular a tu Política de Privacidad y Términos y Condiciones existentes. Este paso asegura que los usuarios estén completamente informados sobre cómo se usarán sus datos y los términos bajo los cuales pueden usar tus servicios. Puedes actualizar estos enlaces en cualquier momento, proporcionando agilidad para adaptarse a requisitos legales evolutivos o políticas de empresa.

Esta configuración inicial proporciona una base sólida, asegurando que todos los pasos subsecuentes se alineen con las necesidades específicas de tu proyecto y obligaciones regulatorias.

### 2. Configurar Métodos de Inicio de Sesión

<img src="/img/smartaccess/login-methods.png" alt="Configurar Métodos de Inicio de Sesión" />

El paso de **Métodos de Inicio de Sesión** es donde defines cómo tus usuarios se autenticarán. Acceso Inteligente ofrece una gama robusta de opciones que puedes personalizar extensamente para cumplir con los requisitos de tu empresa:

* **Verificación por Correo Electrónico:** Habilita o deshabilita la autenticación basada en correo electrónico. Si está habilitada, puedes personalizar cómo se generan y envían los OTPs (Contraseñas de Un Solo Uso) por correo electrónico. Esto incluye establecer el tiempo de expiración para OTPs, personalizar las plantillas de correo electrónico para reflejar tu marca, y decidir si requerir pasos de verificación adicionales, como autenticación de dos factores (2FA).
* **Verificación por Teléfono:** Acceso Inteligente soporta verificación basada en teléfono vía SMS y WhatsApp. Puedes elegir habilitar una o ambas opciones dependiendo de las preferencias de tu base de usuarios. Personaliza el formato de mensaje, idioma y tiempo de entrega para asegurar una experiencia fluida. Además, puedes configurar opciones de respaldo en caso de que el método primario falle, como enviar un segundo OTP a través de un canal diferente.
* **Zero-Knowledge HumanID / HumanAuthn:** Activa **HumanAuthn (Zero-Knowledge HumanID)** directamente desde la cuadrícula unificada de métodos de inicio de sesión (`loginSettings.allowDirectHumanIdInput`) o vincula un proyecto HumanAuthn para autenticar usuarios mediante verificación facial criptográfica 1:1 sin almacenamiento centralizado de plantillas biométricas. El inicio de sesión con HumanID requiere una fuente de HumanID vinculada y activa en el proyecto.
* **Cobro de HumanID:** Cuando HumanID está activo, elige **Por usuario activo** (recomendado y preseleccionado) o **Por verificación**. La elección se guarda en `loginSettings.humanIdBilling`. Consulta [Precios](#pricing) para comparar ambos modos.

#### Autenticación Biométrica

<img src="/img/smartaccess/biometric-authentication.png" alt="Autenticación Biométrica" />

* **Autenticación Biométrica:** Las capacidades biométricas de la plataforma permiten a los usuarios iniciar sesión usando reconocimiento facial. Tienes control significativo sobre cómo funciona este proceso:
  * **Puntuación de Vida:** Personaliza el umbral para detección de vida. Esta puntuación determina qué tan estricto es el sistema en verificar que la entrada biométrica es de una persona viva, no de una imagen estática o video.
  * **Puntuación de Búsqueda:** Esta puntuación establece la precisión en criterios de búsqueda (1:N) de reconocimiento facial. Una puntuación más alta significa más seguridad, criterios de coincidencia más estrictos, y demanda una mayor semejanza al usuario para obtener acceso. La puntuación recomendada para rendimiento óptimo es 85%.

<img src="/img/smartaccess/biometric-scores.png" alt="Configuración de Puntuaciones Biométricas" />

Acceso Inteligente también incluye una opción para **Recomendar Registro Facial** cada vez que un usuario accede al proyecto sin registro biométrico previo. Esto asegura que los usuarios sean consistentemente alentados a inscribirse en el método de autenticación más seguro disponible.

### 3. Conectar a Tu Base de Datos

<img src="/img/smartaccess/connect-database.png" alt="Conectar a Tu Base de Datos" />

El paso de **Conectar Base de Datos** es crucial para integrar Acceso Inteligente con tus datos de usuario existentes. Este paso ofrece flexibilidad considerable, permitiéndote conectar tu proyecto a diferentes fuentes de datos y asegurar operación fluida:

* **Integración API:** Vincula tu base de datos de clientes con Acceso Inteligente vía una API. Necesitarás proporcionar la URL de la API y especificar el tipo de datos que deseas consultar (ej. correo electrónico, número de teléfono). Acceso Inteligente ofrece una característica de prueba integrada que te permite verificar si la API está correctamente vinculada. Esta función de prueba es altamente personalizable—puedes simular diferentes consultas de datos para asegurar que tu sistema esté preparado para uso del mundo real.
* **Carga CSV:** Para aquellos que lo prefieren o lo requieren, Acceso Inteligente también soporta la carga masiva de datos de clientes a través de archivos CSV. Este método es ideal para empresas que transicionan de sistemas más antiguos o aquellas sin una API fácilmente disponible. Una vez cargado, el sistema procesa los datos CSV, haciéndolos instantáneamente accesibles para propósitos de autenticación.

<img src="/img/smartaccess/csv-template.png" alt="Descarga de Plantilla CSV" />

**Descargar/Cargar Plantilla.** Después de descargar la plantilla, completa el archivo CSV con los criterios correctos y luego carga y haz ediciones finales.

<img src="/img/smartaccess/csv-upload.png" alt="Proceso de Carga CSV" />

<img src="/img/smartaccess/csv-data.png" alt="Procesamiento de Datos CSV" />

* **Configuración de Webhook:** Establece un webhook que manejará comunicación en tiempo real entre Acceso Inteligente y tu backend. Este paso es personalizable basado en los eventos específicos que deseas monitorear (ej. inicios de sesión exitosos, intentos fallidos, etc.). Puedes vincular el webhook a tu sistema de alertas, habilitando respuestas inmediatas a eventos críticos de seguridad.

<img src="/img/smartaccess/webhook-configuration.png" alt="Configuración de Webhook" />

* **URL de Redirección y Callback de Prueba en Un Clic:** Establece la URL de redirección (y las OAuth Redirect URIs) de tu proyecto para llevar al usuario de vuelta a tu aplicación tras autenticarse. Para probar al instante, haz clic en **Use Verifik Test Callback** para rellenar `${origin}/smart-access-callback` (por ejemplo `https://verifik.app/smart-access-callback`) en un clic.

<img src="/img/smartaccess/redirect-url.png" alt="Configuración de URL de Redirección" />

### 4. Personalizar la Interfaz

En el paso de **Personalizar**, puedes ajustar finamente la apariencia de tu proyecto de Acceso Inteligente para asegurar que se alinee perfectamente con la identidad de tu marca. Este paso ofrece una amplia gama de opciones de personalización:

* **Carga de Logo:** Carga el logo de tu empresa para personalizar la interfaz del proyecto. Este logo será mostrado prominentemente a través de todas las páginas orientadas al usuario, reforzando el reconocimiento de marca. Acceso Inteligente acepta varios formatos de imagen, asegurando compatibilidad con tus activos de marca.

<img src="/img/smartaccess/logo-upload.png" alt="Carga de Logo" />

* **Personalización de Imágenes:** Además del logo, puedes cargar imágenes adicionales para mejorar aún más el atractivo visual de tus páginas de autenticación. Estas imágenes pueden usarse para proporcionar información contextual, mostrar tus productos, o crear una experiencia de usuario más atractiva.

<img src="/img/smartaccess/image-customization.png" alt="Personalización de Imágenes" />

* **Esquema de Colores:** Adapta el esquema de colores de tu proyecto para reflejar la identidad de tu marca. Puedes personalizar los colores para varios elementos, incluyendo títulos, texto, botones y fondos. Acceso Inteligente proporciona una paleta de colores predefinidos así como la opción de ingresar códigos HEX personalizados para coincidencia precisa de colores.

<img src="/img/smartaccess/color-scheme.png" alt="Personalización de Esquema de Colores" />

Este paso asegura que tu proceso de autenticación no solo sea seguro y eficiente, sino también visualmente atractivo y consistente con tu presentación general de marca.

### 5. Gestión de Equipo

En el paso de **Gestión de Equipo**, Acceso Inteligente proporciona una interfaz amigable para gestionar quién puede acceder y controlar varios aspectos de tu proyecto. Este paso es particularmente importante para asegurar que tu equipo esté alineado con sus roles y responsabilidades:

* **Invitar Miembros del Equipo:** Puedes fácilmente invitar miembros del equipo a unirse al proyecto. Acceso Inteligente te permite asignar roles específicos a cada miembro del equipo, como Administrador, Visualizador, o Editor. Cada rol viene con su propio conjunto de permisos, asegurando que los usuarios solo tengan acceso a las funcionalidades que necesitan.
* **Gestionar Roles:** Acceso Inteligente proporciona control granular sobre asignaciones de roles. Por ejemplo, puedes otorgar derechos de visualización a ciertos usuarios que solo necesitan monitorear el rendimiento del proyecto, mientras das derechos administrativos completos a aquellos que gestionarán configuraciones e integraciones.
* **Propiedad del Proyecto:** Define el propietario del proyecto, quien tendrá el nivel más alto de control sobre el proyecto. Esta persona puede tomar decisiones críticas, incluyendo agregar o remover miembros del equipo y cambiar configuraciones fundamentales del proyecto.

<img src="/img/smartaccess/team-management.png" alt="Gestión de Equipo" />

Este paso asegura que tu equipo esté empoderado para gestionar el proceso de autenticación efectivamente, mientras también mantiene control estricto sobre quién tiene acceso a configuraciones sensibles del proyecto.

### 6. Finalizar y Publicar

El paso de **Finalizar y Publicar** es donde todas tus configuraciones y personalizaciones se unen. Acceso Inteligente proporciona una característica de vista previa final, permitiéndote ver exactamente cómo se verá y funcionará el proyecto desde la perspectiva del usuario:

* **Vista Previa del Proyecto:** Antes de publicar, puedes recorrer todo el proceso de autenticación como lo experimentaría un usuario final. Esto ayuda a identificar cualquier cambio o ajuste de último minuto necesario para optimizar la experiencia del usuario.
* **Publicación:** Una vez satisfecho con la configuración, simplemente haz clic en el botón "Publicar" para hacer el proyecto en vivo. Acceso Inteligente despliega inmediatamente tus configuraciones, haciendo los servicios de autenticación disponibles para tus usuarios. Si es necesario, puedes despublicar el proyecto más tarde para ajustes adicionales.

Este paso final enfatiza la facilidad de uso y flexibilidad que Acceso Inteligente ofrece, permitiéndote lanzar una solución de autenticación completamente personalizada, segura y consistente con la marca con confianza.
