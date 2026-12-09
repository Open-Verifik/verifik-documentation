# Interactive Demos & Simulators

> Experiment with Verifik Document Liveness calibration thresholds, explore SmartCheck country coverage, and preview hosted SmartEnroll, SmartAccess, and SmartReports workflows.
> Canonical docs: https://docs.verifik.co/demos/

Test Verifik's verification logic, calibration thresholds, and certified JSON payloads right in the browser before writing a single line of integration code.

## Document Liveness Calibration Lab

Toggle individual anti-spoofing pipelines, test how `SOFT` (`0.35`), `REGULAR` (`0.50`), and `HARD` (`0.70`) thresholds respond to screen replays, photocopies, and swapped portraits, and inspect the `$0.00` AI forensic analysis payload.

> **TIP: Try switching scenarios & thresholds**
Select **Printed Photocopy** (`0.421`) or **Swapped Portrait** (`0.612`) above and switch its calibration between `SOFT`, `REGULAR`, and `HARD` to see how Verifik's decision engine flips `isLive` and updates `forensicAnalysis.recommendation` in real time.

---

## Product Walkthroughs

Explore end-to-end architecture blueprints and hosted product flows across onboarding, authentication, and automated compliance reporting.

    }
      title="SmartEnroll"
      description="Combine email/phone OTP, ID OCR, Document Liveness, iBeta Level 2 Face PAD, and official registry checks in a branded hosted flow with signed webhooks."
      link="/smartenroll/"
      cta="Explore SmartEnroll"
    />

    }
      title="SmartAccess"
      description="Drop in FIDO2/WebAuthn Passkeys, OAuth 2.0 / OIDC with ES256 JWKS, TOTP MFA, biometric step-up, and zero-knowledge HumanID login."
      link="/smartaccess/"
      cta="Explore SmartAccess"
    />

    }
      title="SmartReports"
      description="Execute multi-step verification presets, compute risk scores, render Puppeteer PDF dossiers, and email recipients in a single POST /v2/smart-reports/run call."
      link="/smart-reports/run-a-smart-report/"
      cta="Inspect SmartReports API"
    />

### Live Testing in Smart-Agent & MCP

Want to run live requests against official government registries or let your AI coding agent inspect real schemas?

    }
      title="Smart-Agent Portal"
      description="Sign in to ai.verifik.co to test individual SmartCheck endpoints, inspect billing credits, configure SmartEnroll flows, and mint scoped JWT tokens."
      link="https://ai.verifik.co"
      cta="Open Smart-Agent"
    />

    }
      title="Verifik MCP Server"
      description="Connect Cursor, Claude Code, or VS Code to https://mcp.verifik.co/mcp and inspect live endpoint schemas and credit costs with zero spend."
      link="/ai/mcp/"
      cta="Connect Verifik MCP"
    />

---

## SmartCheck Live Coverage Launchpad

Filter every documented country, regional scope, and verification capability below—or copy a country-scoped MCP prompt straight into your AI coding agent.
