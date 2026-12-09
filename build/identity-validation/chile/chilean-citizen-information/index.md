# Identity Verification in Chile

> Verify Chilean national ID (RUN/RUT): confirm name and identity fields against official civil-registry sources for KYC, onboarding, and fraud prevention.
> Canonical docs: https://docs.verifik.co/identity-validation/chile/chilean-citizen-information/

Verifik's Identity Verification API helps you authenticate Chilean citizens using the Unique National Role (RUN). It's designed to streamline your KYC (Know Your Customer) processes, prevent fraud, and ensure you meet all regulatory requirements effortlessly.

We built this integration for businesses that need a fast, secure, and automated way to confirm the true identity of users, employees, or customers.

## What does this API validate?

Our API connects directly with official records to validate:

-   **Full Name & RUN/RUT**: Supports *Rol Único Nacional* (RUN) or *Rol Único Tributario* (RUT). These are two terms for the same identification number used in Chile.
-   **Identity Match**: Confirms that the name provided matches the RUN/RUT number.

By verifying these details, you can be confident that the person you're dealing with is real and holds a valid document, significantly lowering the risk of impersonation and fraud.

## API reference

The HTTP reference for Chile identity verification lives in **[Identity Verification in Chile](/identity/chile)**. This page defers to that guide so `AppFeature.docs` ingests a single canonical definition per locale.

### Notes on RUN vs RUT

-   Provide RUN/RUT without spaces or separators.
-   **RUN vs RUT**: In Chile, RUN (Rol Único Nacional) and RUT (Rol Único Tributario) are two terms that refer to the same identification number. The Chilean government uses both terms interchangeably:
  - **RUN** is the term used by the Civil Registry (Registro Civil) for personal identification
  - **RUT** is the term used by the Internal Revenue Service (Servicio de Impuestos Internos) for tax purposes
  - Both terms identify the same unique number assigned to Chilean citizens and residents. You can use either `RUN` or `RUT` as the `documentType` parameter - both will work identically.

---

## Common Use Cases

-   **Fintech & Banking**: Verify identities instantly during account opening or loan applications.
-   **E-commerce & Delivery**: Authenticate users and couriers before they become active on your platform.
-   **HR & Recruitment**: Validate candidate documents as part of your hiring workflow.
-   **Insurance & Healthcare**: Confirm identities before issuing policies or providing medical benefits.

## Official Sources & Reliability

We connect directly with official Chilean government sources (Registro Civil) to ensure you receive verified, up-to-the-minute information.
Every query is handled with strict adherence to security and regulatory standards.

## Key Benefits

-   **Automated Compliance**: Streamline your KYC checks to prevent fraud without adding friction for your users.
-   **Instant Results**: Process verifications in seconds, perfect for real-time digital onboarding.
-   **Trusted Data**: Rely on data sourced directly from official records.
-   **Easy Integration**: Connect easily via our REST API or use our compatible SDKs.

## Compliance & Security

We prioritize the safety of your data. Verifik uses advanced encryption (HTTPS/TLS 1.3) and strict privacy management standards to ensure confidentiality.
Our service is monitored 24/7 for availability and offers role-based access controls to keep your team's access secure.

## About Verifik

Verifik is a leading platform for identity verification, compliance, and fraud prevention across Latin America.
Our APIs automate KYC, KYB, AML, and biometric validation processes, connecting businesses with official data sources in Colombia, Mexico, Peru, Chile, Uruguay, Argentina, and beyond.
