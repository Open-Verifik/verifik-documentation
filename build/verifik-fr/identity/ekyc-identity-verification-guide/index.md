# Guide de l'API de vérification d'identité

> Découvrez comment vérifier des identités avec l'API de vérification d'identité de Verifik. Validez les pièces d'identité officielles, les informations personnelles et les données d'identité grâce à une seule intégration pensée pour les développeurs.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/ekyc-identity-verification-guide/

**Vérification rapide, sûre et automatisée**

Bien vérifier les documents officiels est essentiel pour respecter les réglementations KYC (Know your customer) / AML (lutte contre le blanchiment d'argent), prévenir la fraude et instaurer la confiance dans les transactions numériques.

Avec Verifik, vous validez des documents officiels en quelques secondes en recoupant les informations capturées sur le document avec des sources gouvernementales locales et internationales.

À l'ère numérique, ces données sont essentielles pour :

- Authentification des utilisateurs.
- Inscription numérique.
- Prévention de la fraude.
- Conformité réglementaire.
- Signatures électroniques et contrats.
- Accès aux services financiers, à l'assurance, à l'éducation, aux télécommunications, etc.

## Types de documents officiels

Chaque pays dispose d'un ensemble de documents officiels. Parmi les plus courants :

- **Pièce d'identité (carte nationale d'identité) :** principal moyen d'identification dans la plupart des pays d'Amérique latine et d'Europe, mais moins répandue dans les pays de common law. Elle comporte une photo, une signature, un numéro unique, des données personnelles et parfois des empreintes digitales.
- **Passeport :** document de voyage international délivré par l'autorité compétente du pays.
- **Cartes d'identité pour mineurs :** identification officielle des personnes n'ayant pas atteint la majorité.
- **Permis de conduire :** dans certains pays, notamment aux États-Unis et au Canada, il est largement utilisé comme principale pièce d'identité.

## Qu'est-ce qu'une pièce d'identité ?

Une pièce d'identité est un document officiel délivré par une autorité gouvernementale (latino-américaine ou européenne) qui identifie de manière unique une personne ou un citoyen de ce pays. Dans la plupart des pays ibéro-américains et européens, la carte nationale d'identité est obligatoire et constitue le principal moyen de valider l'identité ou de confirmer la citoyenneté, tandis que dans les juridictions de tradition juridique anglo-américaine, son rôle au quotidien est généralement plus limité.

Le document comporte généralement des informations telles que le nom, la date de naissance, le numéro d'identification, la photographie et la signature. Chaque pays utilise sa propre terminologie ; le guide suivant résume les identifiants habituels.

## Guide des pièces d'identité

Chaque pays utilise son propre système d'identification des citoyens et ses propres termes. Verifik les réunit sous un seul paramètre de recherche.

**Identifiants par pays :**

- [**CI** (Cédula de Identidad) ou carte d'identité :](https://verifik.co/en/identity-verification-latam/) Bolivie, Brésil, Chili, Costa Rica, Équateur, Nicaragua, Uruguay, Venezuela.
- [**DNI** (Documento Nacional de Identidad) ou document national d'identité :](https://verifik.co/en/dni-verification-latin-america/) Argentine, Espagne, Honduras, Pérou.
- [**CC** (Cédula de Ciudadanía) ou carte de citoyenneté :](https://verifik.co/en/identity-verification-colombia/) Colombie.
- [**CURP** (Clave Única de Registro de Población) ou code unique du registre de la population :](https://verifik.co/en/identity-verification-curp-mexico/) Mexique.
- [**DPI** (Documento Personal de Identificación) ou document personnel d'identification :](https://verifik.co/en/identity-verification-dpi-guatemala/) Guatemala.
- [**DUI** (Documento Único de Identidad) ou document unique d'identité :](https://verifik.co/en/identity-verification-dui-el-salvador/) Salvador.
- [**CIE** (Cédula de Identidad y Electoral) ou carte d'identité et électorale :](https://verifik.co/en/identity-verification-cie-dominican-republic/) République dominicaine.
- [**CIC** (Cédula de Identidad Civil) ou carte d'identité civile :](https://verifik.co/en/identity-verification-cic-paraguay/) Paraguay.
- [**CID** (Cédula de Identidad Personal) ou carte d'identité personnelle :](https://verifik.co/en/identity-verification-cip-panama/) Panama.
- **Carné de Identidad ou carte d'identité :** Cuba.

![Guide régional des identifiants de pièces d](/img/regional-identity-document-guide.png)

## Quelles pièces d'identité peuvent être validées avec Verifik ?

Verifik prend en charge la vérification des pièces d'identité officielles de **20 pays**, dont l'Argentine, la Bolivie, le Brésil, le Canada, le Chili, la Colombie, le Costa Rica, la République dominicaine, l'Équateur, le Salvador, le Guatemala, le Honduras, le Mexique, le Panama, le Paraguay, le Pérou, l'Espagne, les États-Unis, l'Uruguay et le Venezuela.

## Comment nous procédons

    How Verifik validates information

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="8" width="24" height="30" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="16" y1="16" x2="28" y2="16" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="20" x2="28" y2="20" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="16" y1="24" x2="24" y2="24" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="32" cy="32" r="6" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="36" y1="36" x2="42" y2="42" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Document reading</h3>
        Optical character recognition (OCR) enables automatic reading of the document.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="24" cy="12" rx="13" ry="4" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 12 L11 24 Q11 28 24 28 Q37 28 37 24 L37 12" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M11 24 L11 36 Q11 40 24 40 Q37 40 37 36 L37 24" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Cross-checks with official sources</h3>
        Queries against national registries depending on country availability.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 6 L36 12 L36 24 Q36 36 24 42 Q12 36 12 24 L12 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <path d="M19 24 L23 28 L31 18" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Digital forensic checks</h3>
        We detect edits, alterations, and forged documents.

## Secteurs que nous servons

    Strategic Use Cases

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Financial Services</h3>
        Streamline onboarding, KYC compliance, and risk assessment for new customers.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 8 L32 12 L32 20 L24 24 L16 20 L16 12 Z" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="12" y="20" width="24" height="20" rx="2" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="22" y1="28" x2="26" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
            <line x1="26" y1="28" x2="22" y2="32" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Insurance & Insurtech</h3>
        Verify policyholder identity and ensure accurate underwriting with instant validation.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>E-Commerce & Marketplaces</h3>
        Build trust in online transactions and prevent account fraud with instant identity checks.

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

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Fintech & Payments</h3>
        Accelerate user onboarding and maintain regulatory compliance across markets.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="12" y="10" width="24" height="28" rx="1.5" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="14" y="26" width="20" height="10" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <rect x="16" y="28" width="4" height="6" rx="0.5" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="32" r="1.5" fill="#1976d2"/>
            <circle cx="20" cy="32" r="1.5" fill="#1976d2"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Healthcare & Telemedicine</h3>
        Verify patient identity and ensure HIPAA compliance in remote healthcare services.

          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="12" width="20" height="24" rx="1" stroke="#1976d2" strokeWidth="2.5" fill="none"/>
            <line x1="18" y1="18" x2="30" y2="18" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <line x1="18" y1="22" x2="30" y2="22" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/>
            <rect x="20" y="26" width="8" height="8" rx="1" stroke="#1976d2" strokeWidth="2" fill="none"/>
            <circle cx="24" cy="30" r="1.5" fill="#1976d2"/>
            <path d="M16 10 L18 12 L18 10 L20 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 10 L30 12 L30 10 L32 12" stroke="#1976d2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>

        <h3 style={{fontWeight: 'bold', marginBottom: '12px', textAlign: 'center', fontSize: '16px', color: '#000000'}}>Government & Compliance</h3>
        Support regulatory oversight and ensure citizens meet legal requirements for services.

## Avantages pour votre entreprise

Une bonne validation des documents permet à nos clients de :

- Réduire la fraude à l'inscription
- Répondre aux exigences réglementaires KYC et AML
- Automatiser les processus et réduire les coûts d'exploitation
- Accélérer l'inscription des utilisateurs
- Intégration API simple et sécurisée
- Vérification en quelques secondes

## Prêt à valider des pièces d'identité en toute sécurité ?

👉 [**Demandez une démo personnalisée**](https://verifik.co/agendar-sesion/)
