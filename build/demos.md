# Interactive Demos & Simulators

> Experiment with Verifik Document Liveness calibration thresholds, explore SmartCheck country coverage, and preview hosted SmartEnroll, SmartAccess, and SmartReports workflows.
> Canonical docs: https://docs.verifik.co/demos/

Run **real API requests** against Verifik right from your browser—connect your `ai.verifik.co` session once (or try the free no-token Colombia ID preview), test Document Liveness thresholds in simulated or live mode, and inspect certified JSON responses before writing integration code.

---

## Document Liveness Calibration Lab (Simulated & Live)

Switch between **Simulated Lab (0 credits)** to explore `SOFT` (`0.35`), `REGULAR` (`0.50`), and `HARD` (`0.70`) thresholds against common attacks, or **Live API (Real Check)** to upload an ID card photo and run a real `POST /v2/document-liveness` check with AI forensic analysis.

> **TIP: Try switching scenarios & thresholds**
Select **Printed Photocopy** (`0.421`) or **Swapped Portrait** (`0.612`) above and switch its calibration between `SOFT`, `REGULAR`, and `HARD` to see how Verifik's decision engine flips `isLive` and updates `forensicAnalysis.recommendation` in real time.

---

## Product Walkthroughs

Explore end-to-end architecture blueprints and hosted product flows across onboarding, authentication, and automated compliance reporting.

    - [SmartEnroll](/smartenroll/): Combine email/phone OTP, ID OCR, Document Liveness, iBeta Level 2 Face PAD, and official registry checks in a branded hosted flow with signed webhooks.

    - [SmartAccess](/smartaccess/): Drop in FIDO2/WebAuthn Passkeys, OAuth 2.0 / OIDC with ES256 JWKS, TOTP MFA, biometric step-up, and zero-knowledge HumanID login.

    - [SmartReports](/smart-reports/run-a-smart-report/): Execute multi-step verification presets, compute risk scores, render Puppeteer PDF dossiers, and email recipients in a single POST /v2/smart-reports/run call.

### Live Testing in Smart-Agent & MCP

Want to run live requests against official government registries or let your AI coding agent inspect real schemas?

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Test individual SmartCheck endpoints live, inspect real registry payloads, and mint scoped JWT tokens in Smart-Agent.

    - [Biometrics & HumanID Demos](https://ai.verifik.co/smart-enroll/demos): Run live browser camera tests for iBeta Level 2 face liveness, 1:1 face comparison, 1:N search, and zero-knowledge HumanID proofs.

    - [Verifik MCP Server](/ai/mcp/): Connect Cursor, Claude Code, or VS Code to https://mcp.verifik.co/mcp and inspect live endpoint schemas and credit costs with zero spend.

---

## SmartCheck Live Coverage Launchpad

Filter every documented country, regional scope, and verification capability below—or copy a country-scoped MCP prompt straight into your AI coding agent.
