# SmartReports Visual Walkthrough

> Step-by-step illustrated guide to SmartBatch workspace, Simple Mode packs, Verifik Default Studio, Custom PDF Builder, and zero-credit previews.
> Canonical docs: https://docs.verifik.co/smart-reports/visual-walkthrough/

Follow this end-to-end guide to create, design, preview, and deliver a SmartReport in the **Smart-Agent Portal** — from picking your checks to exporting a print-ready PDF.

> **TIP: Safe to explore in Sandbox**
Switch the top bar toggle to **Sandbox** while designing or previewing templates. Sandbox previews and sample PDFs use simulated data and cost **`$0.00`** — no live credits are deducted and no real PII is queried.

```mermaid
flowchart LR
    A["1. SmartBatch Workspace\n(Cards / Table)"] --> B["2. Pick Checks\n(Simple Mode)"]
    B --> C{"3. Choose Design Mode"}
    C -->|"Option A (Default)"| D["4. Verifik Default Studio\n(Locked A4 Dossier)"]
    C -->|"Option B (Advanced)"| E["5. Custom PDF Builder\n(Freeform Canvas)"]
    D --> F["6. Preview ($0.00)\n& Deliver"]
    E --> F
```

---

## 1. Manage & Filter Flows in the SmartBatch Workspace

Open **SmartReports → SmartBatch** (`/smart-batch/workspace`) to see all of your saved configurations and report templates in one place.

- **Most recently updated first:** Your own configurations are ordered by the latest update across the configuration and its linked report template, ahead of uncloned system presets.
- **Fast filtering:** Search by name, ID, country, or endpoint; filter by report design mode (**All** / **Verifik Default** / **PDF Builder**), country, or team.
- **Cards or Table view:** Switch between visual cards (showing endpoint chips and report thumbnails) and a compact operational table.

![SmartBatch Workspace in Cards view showing search, mode filters, owned configuration sorted first, and ready-to-use templates](/img/smartreports/01-workspace-cards.png)

### Table View & Ready-to-Use Templates

Click **Table** in the toolbar for a dense view with status pills, design mode, endpoint count, team, last-updated date, and quick actions. Uncloned **Ready-to-use templates** appear in their own section below so your active flows stay uncluttered.

![SmartBatch Workspace in Table view with separated Ready-to-use templates section below](/img/smartreports/02-workspace-table.png)

---

## 2. Pick Checks Quickly in Simple Mode

Click **+ Create Configuration** (or open `/smart-reports/builder`) to assemble a verification flow in seconds:

- Start from a purpose preset (such as **HR / Employees**, **Landlords / Tenants**, **Compliance / AML**, or **Quick ID Check**).
- Toggle optional compliance, PEP, or international watchlist blocks on or off down to individual sources.
- Chained lookups automatically pull verified identity details from the primary ID check so end users only provide document type and number.

![SmartReports Builder Simple Mode with purpose presets and optional compliance blocks](/img/smartreports/03-simple-mode-packs.png)

---

## 3. Choose a Design Mode

When configuring the report layout, pick between two completely independent design modes:

| Option | `renderMode` | Best For |
| --- | --- | --- |
| **Option A — Verifik Default** *(default for new reports)* | `"system_dossier"` | Consistent, print-ready A4 dossiers where layout and pagination never break. |
| **Option B — Custom PDF Builder** | `"builder"` | Bespoke multi-page designs with drag-and-drop sections, charts, watermarks, and signatures. |

![Option A Verifik Default vs Option B Custom PDF Builder chooser cards](/img/smartreports/04-design-mode-chooser.png)

---

## 4. Customize Branding & Language in Verifik Default Studio

In **Verifik Default** mode, the A4 dossier structure stays locked so every PDF prints cleanly. Use the left panel to customize:

- **Report language (`ES | EN`):** Translates headings, section titles, field labels, and status badges inside the dossier.
- **Branding:** Upload your logo, set your business name, accent color (`#RRGGBB`), contact email, and WhatsApp/phone.
- **Trust Score summary:** Toggle the Trust Score header block on or off.
- **White-label billing status:** Shows whether removing the Verifik logo is included in your plan (`$0.00 / report`) or uses the Starter/PAYG add-on (`+$1.00 USD / report` charged exact-once on live generation/download/send/signed-link; always `$0.00` in Preview and Sandbox).

![Verifik Default Studio showing locked A4 dossier preview, language switch, and white-label branding controls](/img/smartreports/05-verifik-default-studio.png)

---

## 5. Edit Freeform Layouts in Custom PDF Builder

Prefer full visual control? Switch to **PDF Builder** using the mode toggle above **Your lookups**. You can drag, resize, style blocks, add custom text/shapes/charts, and configure watermarks or digital signatures — and switch back to **Verifik Default** anytime.

![Custom PDF Builder drag-and-drop canvas with mode switch pill above Your lookups](/img/smartreports/06-custom-pdf-builder.png)

---

## 6. Preview, Run & Deliver

Click **Continue →** (or **Preview** on any configuration/template card) to inspect the rendered A4 dossier at **`$0.00`**. Toggle `ES | EN` right from the header bar, then continue to **3 Deliver** to generate/download the PDF, create a short-lived signed link, or send the report by email.

![SmartReport step 2 Preview showing full-width Verifik Default dossier and ES/EN toggle](/img/smartreports/07-preview-and-deliver.png)

---

## 7. Reuse Designs from Report Templates

Switch to the **Report Templates** tab to manage your reusable designs:

- **My Templates** lists your custom templates first, sorted by most recently updated, with a `⋮` menu for copying IDs, editing, assigning teams, exporting JSON, or deleting.
- **System Presets** lets you preview or clone Verifik's curated templates in one click.

![Report Templates tab showing My Templates and System Presets with preview thumbnails](/img/smartreports/08-templates-tab.png)

---

## Next Steps

- [SmartReports Overview](/smart-reports) — Architecture, pricing tables, white-label billing rules, and score profiles.
- [Get Branding Entitlement](/smart-reports/get-branding-entitlement) — Check white-label eligibility programmatically (`GET /v2/smart-report-templates/branding-entitlement`).
- [Headless API Guide](/smart-reports/headless-api-guide) — Run reports and batches from your backend with zero UI.
