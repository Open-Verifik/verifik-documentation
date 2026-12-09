# HumanAuthn Overview

> Introduction to HumanAuthn - a revolutionary authentication primitive combining Biometrics + Cryptography + Randomness
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanauthn/

HumanAuthn represents a step forward from authentication standards like WebAuthn, created by the FIDO Alliance.

As its name implies, HumanAuthn is dependent on human presence, a revolutionary approach to the old standard of hardware-root-of trust, based on authenticating users by verifying the device they previously enrolled.

HumanAuthn is both an authentication and cryptographic primitive that combines Biometrics + Cryptography + Randomness (stored entropy), that enables the creation of IDs, and privacy-preserving data structures, that works as verifiable credentials. Rather than storing biometric templates, feature vectors, or keys, HumanAuthn relies on stored random entropy and face-conditioned cryptographic operations to perform authentication.

A core property of HumanAuthn is **zero-knowledge disclosure at the system level**: the system reveals no biometric information beyond a binary authentication outcome. This is a system property, not a cryptographic zero-knowledge proof primitive. As a result, users can be authenticated using face recognition without their biometric data ever being stored, reconstructed, or exposed to verifiers.

---

| Layer | FIDO Alliance | Verifik |
| --- | --- | --- |
| Framework | FIDO Framework | Proprietary Framework |
| Primitive | WebAuthn | HumanAuthn |
| Type of Primitive | Authentication | Authentication + Encryption |
| Implementations | PassKeys | smartENROLL smartACCESS Access Control |
| Consumer Product | Products built on Passkeys (Apple, Google, Microsoft integrations) | Products built on Verifik's implementations |

---

## Differences between WebAuthn and HumanAuthn

### WebAuthn

-   User proves possession of a **device, where private key resides**
-   Biometric / PIN unlocks the device authenticator
-   Signature proves authenticity
-   Device-centric trust or Hardware RoT

### HumanAuthn

-   User proves **live biometric presence = key reconstruction**
-   Biometric + stored randomness reconstructs an **ephemeral key**
-   Successful decryption proves authenticity
-   Human-centric trust or Biometric RoT

---

## Contract Architecture Comparison

      WebAuthn contract
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>

    <h3 className="feature-item__title">Private Encryption</h3>
    We use elliptic curve cryptography to encrypt metadata without storing facial biometric features.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8 14s-4 2-4 6h16c0-4-4-6-4-6"/><circle cx="10" cy="7.5" r="0.5" fill="#4338f5"/><circle cx="14" cy="7.5" r="0.5" fill="#4338f5"/><path d="M10 10.5c.5.5 1.5 1 2 1s1.5-.5 2-1"/></svg>

    <h3 className="feature-item__title">Facial authentication</h3>
    HumanAuthn authenticates the user without storing biometric data.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="7" width="22" height="10" rx="5"/><circle cx="16" cy="12" r="3" fill="#4338f5"/></svg>

    <h3 className="feature-item__title">Offline/Online Functionality</h3>
    HumanAuthn works with or without internet connection, providing flexibility and security.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><circle cx="12" cy="13" r="2"/><path d="M12 11v-1"/><path d="M12 17v-2"/></svg>

    <h3 className="feature-item__title">Decentralized</h3>
    HumanAuthn works P2P, allowing distributed verification without relying on central servers.

---

## Properties

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>

    <h3 className="feature-item__title">Irreversibility</h3>
    Biometric data cannot be reconstructed from stored information. No template, no biometric database risk.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 7h3a5 5 0 0 1 0 10h-3"/><path d="M9 17H6a5 5 0 0 1 0-10h3"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="10" x2="14" y2="14" stroke="#4338f5" strokeWidth="2"/></svg>

    <h3 className="feature-item__title">Unlinkability</h3>
    Authentication events cannot be correlated across services. Each interaction generates fresh cryptographic material.

      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4338f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10"/><path d="M20.49 15a9 9 0 0 1-14.85 3.36L1 14"/></svg>

    <h3 className="feature-item__title">Renewability (Revocability)</h3>
    Compromised randomness? Generate new randomness. Your biometric identity remains intact.

Unlike static private keys, HumanAuthn generates ephemeral keys

---

## How It Works

### Encryption Phase

During encryption, also known as the enrollment phase, HumanAuthn receives a live biometric sample from the user and independently generates high-entropy random material that contains no biometric features, keys, or feature vectors. This random entropy is stored. Using the biometric sample and the stored entropy, HumanAuthn derives ephemeral cryptographic key material to encrypt identity metadata and generate a verifiable credential (VC) we named HumanID, often encoded as a QR code. All ephemeral keys are immediately discarded after HumanID creation.

**Summary:**

-   Capture biometric sample (face image) with optional liveness detection
-   Ephemeral key generation
-   Generation of HumanID (verifiable credential)
-   Storage of HumanID on cloud/IPFS
-   Return of HumanID token for future verification

### Decryption

During decryption, also known as authentication phase, HumanAuthn receives a live biometric sample from the individual seeking access. The system combines the biometric input with the stored random entropy to reconstruct ephemeral cryptographic key material. If the biometric sample corresponds to the enrolled individual, the correct key is reconstructed and the HumanID is successfully decrypted, revealing authorized metadata. The act of successful decryption itself constitutes authentication. If the biometric sample does not match, key reconstruction fails and decryption is impossible.

**Summary:**

-   Present HumanID token with biometric input (facial image)
-   HumanAuthn reconstructs ephemeral key
-   Returns verification result with optional metadata

### Preview

At the preview phase, anyone, including user or developer, can visualize the public information of the HumanID (verifiable credential), that is any information made available to the public which is not sensitive and was configured by the developer.

**Summary:**

-   Examine HumanID contents without full verification
-   View public data and configuration settings
-   No biometric verification required

---

## HumanID

Foundational ID functionality in HumanAuthn.

In this section, we detail the main the components and characteristics of creating/verifying a HumanID:

-   **HumanAuthn** - authentication and encryption primitive with live biometric presence.
-   **HumanData** - raw bytes generated and encrypted through HumanAuthn which can be stored in a database, NFC card or HumanID-QR code. During decryption, the HumanID owner's face is used to unlock the private metadata contained in the HumanData.
-   **HumanID-QR** - Portability of a HumanID in the QR code format containing HumanData, public and private metadata.
-   **Encryption and Decryption**. HumanAuthn is the only software capable of encrypting raw bytes (private metadata) into HumanData and decrypting it revealing the contents with the live biometric presence of the HumanID owner.

---

## Use Cases

### **Digital Identity**

-   Secure login systems
-   Identity verification for services
-   KYC (Know Your Customer) compliance

### **Access Control**

-   Physical and digital access management
-   Event attendance verification
-   Secure document access

### **Financial Services**

-   Banking authentication
-   Payment verification
-   Fraud prevention

### **Healthcare**

-   Patient identity verification
-   Medical record access
-   Prescription verification

---

## Getting Started

To begin using HumanAuthn:

1. **Create a HumanID**: Use the `/encrypt` endpoint to generate your first HumanID
2. **Verify Identity**: Use the `/decrypt` endpoint to verify against stored HumanIDs
3. **Preview Contents**: Use the `/preview` endpoint to examine HumanID metadata
4. **QR Code Integration**: Use `/encrypt-qr-code` for HumanID QR generation

---

## Technical Requirements

-   **Authentication**: Valid API token required
-   **Image Format**: Base64 encoded images
-   **Platform Support**: Desktop, iOS, Android
-   **Liveness Detection**: Optional but recommended for security
-   **Password Protection**: Optional additional security layer

## Next Steps

Explore the individual endpoints to understand how to implement HumanAuthn in your application:

-   [Encrypt HumanID](/biometrics/humanID-encrypt)
-   [Encrypt HumanID QR Code](/biometrics/humanID-encrypt-qr-code)
-   [Decrypt HumanID](/biometrics/humanID-decrypt)
-   [Preview HumanID](/biometrics/humanID-preview)
