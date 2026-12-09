# HumanAuthn Resumen

> Introducción a HumanAuthn - una primitiva de autenticación revolucionaria que combina Biometría + Criptografía + Aleatoriedad
> Canonical docs: https://docs.verifik.co/verifik-es/biometrics/humanauthn/

HumanAuthn representa un avance respecto a los estándares de autenticación como WebAuthn, creado por la FIDO Alliance.

Como su nombre lo indica, HumanAuthn depende de la presencia humana, un enfoque revolucionario al viejo estándar de raíz de confianza basada en hardware, que se basa en autenticar usuarios verificando el dispositivo que previamente registraron.

HumanAuthn es tanto una primitiva de autenticación como criptográfica que combina Biometría + Criptografía + Aleatoriedad (entropía almacenada), que permite la creación de IDs y estructuras de datos que preservan la privacidad, que funcionan como credenciales verificables. En lugar de almacenar plantillas biométricas, vectores de características o claves, HumanAuthn se basa en entropía aleatoria almacenada y operaciones criptográficas condicionadas por el rostro para realizar la autenticación.

Una propiedad central de HumanAuthn es la **divulgación de conocimiento cero a nivel de sistema**: el sistema no revela información biométrica más allá de un resultado binario de autenticación. Esta es una propiedad del sistema, no una primitiva criptográfica de prueba de conocimiento cero. Como resultado, los usuarios pueden ser autenticados usando reconocimiento facial sin que sus datos biométricos sean almacenados, reconstruidos o expuestos a los verificadores.

---

| Layer | FIDO Alliance | Verifik |
| --- | --- | --- |
| Framework | Framework FIDO | Framework privado |
| Primitiva | WebAuthn | HumanAuthn |
| Tipo de primitiva | Autenticación | Autenticación + Encriptación |
| Implementaciones | PassKeys | smartENROLL smartACCESS Control de Acceso |
| Producto de consumo | Productos construidos sobre Passkeys (integraciones con Apple, Google y Microsoft) | Productos construidos sobre las implementaciones de Verifik |

---

## Diferencias entre WebAuthn y HumanAuthn

### WebAuthn

-   El usuario demuestra posesión de un **dispositivo, donde reside la clave privada**
-   El biométrico / PIN desbloquea el autenticador del dispositivo
-   La firma demuestra autenticidad
-   Confianza centrada en el dispositivo o RoT de Hardware

### HumanAuthn

-   El usuario demuestra **presencia biométrica en vivo = reconstrucción de clave**
-   El biométrico + aleatoriedad almacenada reconstruye una **clave efímera**
-   La desencriptación exitosa demuestra autenticidad
-   Confianza centrada en el humano o RoT Biométrica

---

## Comparación de Arquitectura de Contrato

      Contrato WebAuthn
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Cifrado Robusto</h3>
    Utilizamos criptografía de curva elíptica para cifrar metadatos sin almacenar rasgos biométricos faciales.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Autenticación facial</h3>
    HumanAuthn autentican al usuario sin almacenar datos biométricos.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Funcionalidad offline/online</h3>
    HumanAuthn funcionan con o sin conexión a internet, brindando flexibilidad y seguridad.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Descentralización</h3>
    HumanAuthn funciona P2P, permitiendo verificaciones de forma distribuida, sin depender de servidores centrales.

---

## Propiedades

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibilidad</h3>
    Los datos biométricos no se pueden reconstruir a partir de la información almacenada. Sin plantilla, no hay riesgo para la base de datos biométrica.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Desvinculabilidad</h3>
    Los eventos de autenticación no pueden correlacionarse entre servicios. Cada interacción genera nuevo material criptográfico.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renovabilidad (Revocabilidad)</h3>
    ¿Aleatoriedad comprometida? Genera nueva aleatoriedad. Tu identidad biométrica permanece intacta.

A diferencia de las claves privadas estáticas, HumanAuthn genera claves efímeras

---

## Cómo Funciona

### Fase de Cifrado

Durante el cifrado, también conocido como la fase de registro, HumanAuthn recibe una muestra biométrica en vivo del usuario y genera de forma independiente material aleatorio de alta entropía que no contiene características biométricas, claves ni vectores de características. Esta entropía aleatoria se almacena. Usando la muestra biométrica y la entropía almacenada, HumanAuthn deriva material de clave criptográfica efímera para cifrar metadatos de identidad y generar una credencial verificable (VC) que llamamos HumanID, frecuentemente codificada como código QR. Todas las claves efímeras se descartan inmediatamente después de la creación del HumanID.

**Resumen:**

-   Capturar muestra biométrica (imagen facial) con detección de vitalidad opcional
-   Generación de clave efímera
-   Generación de HumanID (credencial verificable)
-   Almacenamiento de HumanID en la nube/IPFS
-   Retorno del token HumanID para verificación futura

### Descifrado

Durante el descifrado, también conocido como la fase de autenticación, HumanAuthn recibe una muestra biométrica en vivo del individuo que busca acceso. El sistema combina la entrada biométrica con la entropía aleatoria almacenada para reconstruir material de clave criptográfica efímera. Si la muestra biométrica corresponde al individuo registrado, la clave correcta se reconstruye y el HumanID se descifra exitosamente, revelando los metadatos autorizados. El acto de descifrado exitoso en sí mismo constituye la autenticación. Si la muestra biométrica no coincide, la reconstrucción de la clave falla y el descifrado es imposible.

**Resumen:**

-   Presentar token HumanID con entrada biométrica (imagen facial)
-   HumanAuthn reconstruye la clave efímera
-   Retorna resultado de verificación con metadatos opcionales

### Vista Previa

En la fase de vista previa, cualquier persona, incluyendo usuario o desarrollador, puede visualizar la información pública del HumanID (credencial verificable), es decir, cualquier información puesta a disposición del público que no sea sensible y que fue configurada por el desarrollador.

**Resumen:**

-   Examinar contenido del HumanID sin verificación completa
-   Ver datos públicos y configuraciones
-   No se requiere verificación biométrica

---

## HumanID

Funcionalidad básica de identificación en HumanAuthn.

En esta sección, detallamos los principales componentes y características para crear y verificar un HumanID:

-   **HumanAuthn**: sistema de autenticación y cifrado con reconocimiento biométrico en tiempo real.
-   **HumanData**: bytes sin procesar generados y cifrados mediante HumanAuthn, que pueden almacenarse en una base de datos, tarjeta NFC o código QR de HumanID. Durante el descifrado, se utiliza el rostro del titular de HumanID para desbloquear los metadatos privados contenidos en HumanData.
-   **HumanID-QR**: Portabilidad de HumanID en formato de código QR que contiene HumanData, metadatos públicos y privados.
-   **Cifrado y descifrado**. HumanAuthn es el único software capaz de cifrar bytes sin procesar (metadatos privados) en HumanData y descifrarlos, revelando su contenido con el reconocimiento biométrico en tiempo real del titular de HumanID.

---

## Casos de Uso

### **Identidad Digital**

-   Sistemas de inicio de sesión seguros
-   Verificación de identidad para servicios
-   Cumplimiento KYC (Conoce a Tu Cliente)

### **Control de Acceso**

-   Gestión de acceso físico y digital
-   Verificación de asistencia a eventos
-   Acceso seguro a documentos

### **Servicios Financieros**

-   Autenticación bancaria
-   Verificación de pagos
-   Prevención de fraude

### **Salud**

-   Verificación de identidad del paciente
-   Acceso a registros médicos
-   Verificación de recetas

---

## Comenzar

Para comenzar a usar HumanAuthn:

1. **Crear un HumanID**: Usa el endpoint `/encrypt` para generar tu primer HumanID
2. **Verificar Identidad**: Usa el endpoint `/decrypt` para verificar contra HumanIDs almacenados
3. **Vista Previa de Contenidos**: Usa el endpoint `/preview` para examinar metadatos del HumanID
4. **Integración de Código QR**: Usa `/encrypt-qr-code` para generación de HumanID QR

---

## Requisitos Técnicos

-   **Autenticación**: Token de API válido requerido
-   **Formato de Imagen**: Imágenes codificadas en Base64
-   **Soporte de Plataforma**: Escritorio, iOS, Android
-   **Detección de Vitalidad**: Opcional pero recomendada para seguridad
-   **Protección con Contraseña**: Capa adicional de seguridad opcional

## Próximos Pasos

Explora los endpoints individuales para entender cómo implementar HumanAuthn en tu aplicación:

-   [Encriptar HumanID](/verifik-es/biometrics/humanID-encriptar)
-   [Encriptar HumanID Código QR](/verifik-es/biometrics/humanID-encriptar-codigo-qr)
-   [Desencriptar HumanID](/verifik-es/biometrics/humanID-desencriptar)
-   [Vista Previa HumanID](/verifik-es/biometrics/humanID-vista-previa)
