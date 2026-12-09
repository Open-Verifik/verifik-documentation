# Guía de Verificación de Identidad con API

> Aprenda a integrar la API de Verifik para verificar identidades. Consulte información de personas, valide documentos y automatice procesos de verificación de identidad.
> Canonical docs: https://docs.verifik.co/verifik-es/identidad/guia-verificacion-identidad-ekyc/

**Verificación rápida, segura y automatizada**

La verificación correcta de documentos oficiales es clave para cumplir con normativas KYC (Know your customer) y AML (anti-money laundering), prevenir fraudes y generar confianza en las transacciones digitales.

Con Verifik, puedes validar documentos oficiales en segundos contrastando la información capturada del documento con fuentes gubernamentales locales e internacionales.

En la era digital, estos datos son esenciales para:

- Autenticación de usuarios.
- Onboarding digital.
- Prevención de fraude.
- Cumplimiento regulatorio.
- Firmas electrónicas y contratos.
- Acceso a servicios financieros, seguros, educación, telecomunicaciones y más.

## Tipos de Documentos Oficiales

Cada país tiene una serie de documentos oficiales. Entre los más reconocidos están:

- **Documento de Identidad (DI):** Identificación principal en la mayoría de países de Latinoamérica y Europa, pero raro en los países que poseen un sistema jurídico basado en el derecho anglosajón. Incluye foto, firma, número único, datos personales y en ocasiones huellas digitales.
- **Pasaporte:** Documento de viaje internacional emitido por la autoridad competente del país.
- **Tarjetas de identidad para menores:** Identificación oficial para menores de edad.
- **Licencia de conducción:** En algunos países, especialmente en EEUU y Canadá, se considera documento de identidad primario.

## ¿Qué es un Documento de Identidad?

Un Documento de Identidad es un registro oficial emitido por una autoridad gubernamental (Latinoamericana o Europea) que permite identificar de manera única a una persona o ciudadano de esa nación. En la mayoría de los países iberoamericanos y europeos, la cédula o documento nacional de identidad es obligatoria y funciona como el principal mecanismo de validación ciudadana o de acreditar quién es un ciudadano, mientras que en países con sistemas jurídicos basados en el derecho anglosajón su uso suele ser menos común.

Generalmente el documento incluye datos como nombre, fecha de nacimiento, número de identificación, fotografía y firma. Cada país de la región ha asignado un nombre diferente a este documento, el cual se puede observar en la siguiente tabla.

## Guía de Documentos de Identidad

Diferentes países utilizan diferentes identificaciones de ciudadano con sus respectivos términos. Verifik unifica estos bajo un solo parámetro de búsqueda.

**Identificadores por país:**

- [**CI** (Cédula de Identidad):](https://verifik.co/verificacion-cedula-identidad-ci/) Bolivia, Brasil, Chile, Costa Rica, Ecuador, Nicaragua, Uruguay, Venezuela.
- [**DNI** (Documento Nacional de Identidad):](https://verifik.co/verificacion-dni/) Argentina, España, Honduras, Perú.
- [**CC** (Cédula de Ciudadanía):](https://verifik.co/verificacion-cedula-colombia/) Colombia.
- [**CURP** (Clave Única de Registro de Población):](https://verifik.co/verificacion-curp-mexico/) México.
- [**DPI** (Documento Personal de Identificación):](https://verifik.co/verificacion-dpi-guatemala/) Guatemala.
- [**DUI** (Documento Único de Identidad):](https://verifik.co/verificacion-dui-el-salvador/) El Salvador.
- [**CIE** (Cédula de Identidad y Electoral):](https://verifik.co/verificacion-cedula-republica-dominicana/) República Dominicana.
- [**CIC** (Cédula de Identidad Civil):](https://verifik.co/verificacion-cedula-paraguay/) Paraguay.
- [**CID** (Cédula de Identidad Personal):](https://verifik.co/verificacion-cedula-panama/) Panamá.
- **Carné de identidad:** Cuba.

![Guía de documentos de identidad por región](/img/regional-identity-document-guide.png)

## ¿Qué Documentos de Identidad se pueden validar con Verifik?

Verifik facilita la verificación de documentos de Identidad oficiales de **20 países**, incluyendo Argentina, Bolivia, Brasil, Canadá, Chile, Colombia, Costa Rica, República Dominicana, Ecuador, El Salvador, Guatemala, Honduras, México, Panamá, Paraguay, Perú, España, Estados Unidos, Uruguay y Venezuela.

## Cómo lo hacemos

    Cómo Verifik valida la información

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="30" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="32" cy="32" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="42" y2="42" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Lectura de documentos</h3>
        El reconocimiento óptico de caracteres (OCR) permite la lectura automática del documento.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="24" cy="12" rx="13" ry="4" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 12 L11 24 Q11 28 24 28 Q37 28 37 24 L37 12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 24 L11 36 Q11 40 24 40 Q37 40 37 36 L37 24" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Cruces con fuentes oficiales</h3>
        Consulta en los registros nacionales según la disponibilidad del país.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Pruebas forenses digitales</h3>
        Detectamos ediciones, alteraciones y documentos falsificados.

## Industrias

    Casos de Uso Estratégicos

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Servicios Financieros</h3>
        Optimiza la incorporación, cumplimiento KYC y evaluación de riesgos para nuevos clientes.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Seguros e Insurtech</h3>
        Verifica la identidad del asegurado y asegura una suscripción precisa con validación instantánea.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="8" y="20" width="32" height="16" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="24" y="24" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="28" cy="28" r="1.5" fill="#1976d2"/>
            <circle cx="32" cy="28" r="1.5" fill="#1976d2"/>
            <rect x="14" y="14" width="20" height="8" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>E-Commerce y Marketplaces</h3>
        Genera confianza en transacciones en línea y previene fraudes de cuentas con verificaciones de identidad instantáneas.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="20" width="28" height="16" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="14" y="24" width="6" height="8" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="14" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="18" cy="32" r="1.5" fill="#1976d2"/>
            <rect x="22" y="24" width="14" height="6" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <rect x="24" y="12" width="10" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="26" y1="16" x2="32" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="26" y1="18" x2="32" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech y Pagos</h3>
        Acelera la incorporación de usuarios y mantén el cumplimiento regulatorio en múltiples mercados.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Salud y Telemedicina</h3>
        Verifica la identidad del paciente y asegura el cumplimiento HIPAA en servicios de salud remotos.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="12" width="20" height="24" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="20" y="26" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="24" cy="30" r="1.5" fill="#1976d2"/>
            <path d="M16 10 L18 12 L18 10 L20 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 10 L30 12 L30 10 L32 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Gobierno y Cumplimiento</h3>
        Respaldar la supervisión regulatoria y asegurar que los ciudadanos cumplan con los requisitos legales para servicios.

## Beneficios para tu empresa

La validación correcta de documentos permite a nuestros clientes:

- Reducir el fraude en onboarding
- Cumplir normativas KYC/AML
- Automatizar y reducir costos operativos
- Mejorar el tiempo de registro de usuarios
- Integración API simple y segura
- Verificación en segundos

## ¿Listo para validar documentos de identidad de forma segura?

👉 [**Solicitar una demo personalizada**](https://verifik.co/agendar-sesion/)
