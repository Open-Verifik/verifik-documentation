// @ts-check
/** FR docs; unified with sidebars.js (Biometrics & Liveness CRUD + developer hubs). */
/** @type {import("@docusaurus/plugin-content-docs").SidebarsConfig} */
import fs from "node:fs";

const webhookEventsSidebar = JSON.parse(
	fs.readFileSync(new URL("./src/data/webhook-events-sidebar.generated.json", import.meta.url), "utf8")
);

const sidebars = {
	tutorialSidebar: [
	{
		"type": "doc",
		"id": "intro",
		"label": "Accueil"
	},
	{
		"type": "doc",
		"id": "api-reference/overview",
		"label": "Référence API"
	},
	{
		"type": "doc",
		"id": "ai/mcp",
		"label": "AI & MCP"
	},
	{
		"type": "doc",
		"id": "ai/skills",
		"label": "Agent Skills"
	},
	{
		"type": "doc",
		"id": "demos/index",
		"label": "Démos interactives"
	},
	{
		"type": "doc",
		"id": "sdks/index",
		"label": "SDK & bibliothèques"
	},
	{
		"type": "doc",
		"id": "changelog/index",
		"label": "Changelog"
	},
	{
		"type": "category",
		"label": "Authentification",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "authentication/api-key-access-via-email",
				"label": "API Key Access via Email"
			},
			{
				"type": "doc",
				"id": "authentication/api-key-access-via-phone",
				"label": "API Key Access via Phone"
			},
			{
				"type": "doc",
				"id": "authentication/renew-your-token-jwt",
				"label": "Renew your token (JWT)"
			},
			{
				"type": "doc",
				"id": "authentication/create-new-token-and-revoke-previous-tokens",
				"label": "Create new token & revoke previous tokens"
			}
		]
	},
	{
		"type": "category",
		"label": "Clients",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "clients/account-information",
				"label": "Account Information"
			},
			{
				"type": "doc",
				"id": "getting-started/data-retention",
				"label": "Conservation des données"
			}
		]
	},
	{
		"type": "category",
		"label": "Produits Smart",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "smartcheck/smartcheck",
				"label": "SmartCheck"
			},
			{
				"type": "category",
				"label": "SmartBatch",
				"collapsible": true,
				"collapsed": true,
				"items": [
					{
						"type": "doc",
						"id": "smart-batch/smart-batch",
						"label": "SmartBatch"
					},
					{
						"type": "doc",
						"id": "smart-batch/async-queue",
						"label": "Appeler les endpoints en file (async)"
					}
				]
			},
			{
				"type": "category",
				"label": "SmartReports",
				"collapsible": true,
				"collapsed": true,
				"items": [
					{
						"type": "doc",
						"id": "smart-reports/smart-reports",
						"label": "Présentation générale"
					},
					{
						"type": "doc",
						"id": "smart-reports/headless-api-guide",
						"label": "Guide API Headless"
					},
					{
						"type": "doc",
						"id": "smart-reports/mcp-and-ai-agents",
						"label": "MCP et Agents IA"
					},
					{
						"type": "category",
						"label": "Rapports",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/run-a-smart-report",
								"label": "Exécuter un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-smart-reports",
								"label": "Lister les SmartReports"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-report",
								"label": "Créer un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-report",
								"label": "Consulter un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-report",
								"label": "Mettre à jour un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-report",
								"label": "Supprimer un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-smart-report-pdf",
								"label": "Générer le PDF d'un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-smart-report-pdf",
								"label": "Télécharger le PDF d'un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-smart-report-html",
								"label": "Obtenir le HTML d'un SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-smart-report-email",
								"label": "Envoyer un SmartReport par e-mail"
							}
						]
					},
					{
						"type": "category",
						"label": "Modèles de rapports",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-templates",
								"label": "Lister les modèles de rapports"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-report-template",
								"label": "Créer un modèle de rapport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-report-template",
								"label": "Consulter un modèle de rapport"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-report-template",
								"label": "Mettre à jour un modèle de rapport"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-report-template",
								"label": "Supprimer un modèle de rapport"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-template-layout",
								"label": "Générer la mise en page (IA)"
							},
							{
								"type": "doc",
								"id": "smart-reports/preview-template-html",
								"label": "Prévisualiser le HTML du modèle"
							},
							{
								"type": "doc",
								"id": "smart-reports/introspect-sample-data",
								"label": "Introspecter les données d'exemple"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-theme-starters",
								"label": "Lister les thèmes de départ"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-score-profiles",
								"label": "Lister les profils de score"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-simulated-responses",
								"label": "Lister les réponses simulées"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-simulated-response",
								"label": "Consulter une réponse simulée"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-template-sample",
								"label": "Envoyer un exemple de modèle"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-template-sample",
								"label": "Télécharger un exemple de modèle"
							}
						]
					},
					{
						"type": "category",
						"label": "Préréglages et configurations de lot",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-presets",
								"label": "Lister les préréglages de rapports"
							},
							{
								"type": "doc",
								"id": "smart-reports/clone-a-report-preset",
								"label": "Cloner un préréglage de rapport"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-batch-configurations",
								"label": "Lister les configurations de lot"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-batch-configuration",
								"label": "Créer une configuration de lot"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-batch-configuration",
								"label": "Consulter une configuration de lot"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-configuration-input-schema",
								"label": "Obtenir le schéma d'entrée"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-batch-configuration",
								"label": "Mettre à jour une configuration de lot"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-batch-configuration",
								"label": "Supprimer une configuration de lot"
							}
						]
					},
					{
						"type": "category",
						"label": "Exécution par lots",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-smart-batches",
								"label": "Lister les lots (SmartBatches)"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-batch",
								"label": "Créer un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-smart-batch-from-file",
								"label": "Créer un SmartBatch depuis un fichier"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-batch",
								"label": "Consulter un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-batch",
								"label": "Mettre à jour un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-batch",
								"label": "Supprimer un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/start-a-smart-batch",
								"label": "Démarrer un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/estimate-smart-batch-cost",
								"label": "Estimer le coût d'un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-smart-batch-progress",
								"label": "Consulter la progression"
							},
							{
								"type": "doc",
								"id": "smart-reports/pause-a-smart-batch",
								"label": "Mettre en pause un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/resume-a-smart-batch",
								"label": "Reprendre un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-failed-batch-rows",
								"label": "Relancer les lignes en échec"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-batch-row-steps",
								"label": "Relancer des étapes de ligne"
							},
							{
								"type": "doc",
								"id": "smart-reports/cancel-a-smart-batch",
								"label": "Annuler un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/append-smart-batch-rows",
								"label": "Ajouter des lignes à un SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-batch-row-report",
								"label": "Obtenir le rapport d'une ligne"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-configuration-batch-stats",
								"label": "Statistiques des lots"
							}
						]
					}
				]
			},
			{
				"type": "category",
				"label": "Check List",
				"collapsible": true,
				"collapsed": true,
				"items": [
					{
						"type": "doc",
						"id": "check-list/check-list",
						"label": "Check List"
					},
					{
						"type": "doc",
						"id": "check-list/check-list-api-companion",
						"label": "Check List — Guide API"
					},
					{
						"type": "doc",
						"id": "check-list/list-all-check-lists",
						"label": "Lister les checklists"
					},
					{
						"type": "doc",
						"id": "check-list/create-a-check-list",
						"label": "Créer une checklist"
					},
					{
						"type": "doc",
						"id": "check-list/retrieve-a-check-list",
						"label": "Lire une checklist"
					},
					{
						"type": "doc",
						"id": "check-list/update-a-check-list",
						"label": "Mettre à jour une checklist"
					},
					{
						"type": "doc",
						"id": "check-list/delete-a-check-list",
						"label": "Supprimer une checklist"
					}
				]
			},
			{
				"type": "category",
				"label": "SmartAccess",
				"collapsible": true,
				"collapsed": true,
				"items": [
					{
						"type": "doc",
						"id": "smartaccess/smartaccess",
						"label": "SmartAccess"
					},
					{
						"type": "doc",
						"id": "access/access",
						"label": "Access API"
					},
					{
						"type": "doc",
						"id": "access/console-setup-and-playground",
						"label": "Assistant Console et Playground"
					},
					{
						"type": "category",
						"label": "SDKs",
						"collapsible": true,
						"collapsed": false,
						"link": {
							"type": "doc",
							"id": "access/sdks/index"
						},
						"items": [
							{
								"type": "doc",
								"id": "access/sdks/core",
								"label": "Core SDK (@verifik/access)"
							},
							{
								"type": "doc",
								"id": "access/sdks/react",
								"label": "React SDK (@verifik/access-react)"
							},
							{
								"type": "doc",
								"id": "access/sdks/nextjs",
								"label": "Next.js SDK (@verifik/access-nextjs)"
							},
							{
								"type": "doc",
								"id": "access/sdks/angular",
								"label": "Angular SDK (@verifik/access-angular)"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/oidc-and-jwks",
						"label": "OAuth 2.0 / OIDC et JWKS ES256"
					},
					{
						"type": "doc",
						"id": "access/passkeys-magic-links-mfa",
						"label": "Passkeys, liens magiques et MFA TOTP"
					},
					{
						"type": "doc",
						"id": "access/security-portal",
						"label": "Portail de sécurité hébergé"
					},
					{
						"type": "doc",
						"id": "access/users-sessions-webhooks",
						"label": "Utilisateurs Auth, sessions et webhooks"
					},
					{
						"type": "doc",
						"id": "access/bot-protection-and-attack-mode",
						"label": "Protection anti-bots et Mode Attaque"
					},
					{
						"type": "category",
						"label": "Authentification Step-Up",
						"collapsible": true,
						"collapsed": false,
						"link": {
							"type": "doc",
							"id": "access/step-up-authentication"
						},
						"items": [
							{
								"type": "doc",
								"id": "access/step-up-methods",
								"label": "Méthodes de vérification Step-Up"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/usage-mau-and-sandbox",
						"label": "Comptage MAU et Mode Sandbox"
					}
				]
			},
			{
				"type": "category",
				"label": "Services",
				"collapsible": true,
				"collapsed": true,
				"link": {
					"type": "doc",
					"id": "smartenroll/smartenroll"
				},
				"items": [
					{
						"type": "doc",
						"id": "smartenroll/smartenroll-kyc-flow",
						"label": "SmartEnroll KYC Flow - End User Guide"
					},
					{
						"type": "doc",
						"id": "smartenroll/smartenroll-resume",
						"label": "Resume an Incomplete Enrollment"
					},
					{
						"type": "doc",
						"id": "smartenroll/smartenroll-admin-kyc-review",
						"label": "SmartEnroll Admin - KYC Review & Management"
					},
					{
						"type": "doc",
						"id": "smartenroll/smartenroll-api-companion",
						"label": "SmartEnroll — Guide API"
					},
					{
						"type": "doc",
						"id": "smartenroll/data-retention",
						"label": "Data Retention & Privacy"
					},
					{
						"type": "doc",
						"id": "smart-enroll-self-hosted/smart-enroll-self-hosted",
						"label": "SmartEnroll: Self Hosted"
					}
				]
			},
			{
				"type": "doc",
				"id": "smart-scan/smart-scan",
				"label": "Smart Scan"
			}
		]
	},
	{
		"type": "category",
		"label": "Biométrie & Vivacité",
		"link": {
			"type": "doc",
			"id": "biometrics/overview"
		},
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "category",
				"label": "HumanID & Biométrie faciale",
				"collapsible": true,
				"items": [
					{
						"type": "category",
						"label": "HumanID (Preuves Zero-Knowledge)",
						"collapsible": true,
						"items": [
							"biometrics/zero-knowledge-face-proofs-overview",
							"biometrics/humanauthn-vs-ur-codes",
							"biometrics/zero-knowledge-face-proofs-encrypt",
							"biometrics/zero-knowledge-face-proofs-encrypt-qr-code",
							"biometrics/zero-knowledge-face-proofs-decrypt",
							"biometrics/zero-knowledge-face-proofs-preview"
						]
					},
					"biometrics/face-image-requirements",
					"biometrics/liveness",
					"biometrics/liveness-score",
					{
						"type": "category",
						"label": "Comparaison faciale",
						"collapsible": true,
						"items": [
							"biometrics/compare",
							"biometrics/compare-live",
							"biometrics/compare-with-liveness"
						]
					},
					{
						"type": "category",
						"label": "Recherche faciale",
						"collapsible": true,
						"items": [
							"biometrics/search",
							"biometrics/search-live-face",
							"biometrics/search-active-user",
							"biometrics/search-crops",
							"biometrics/face-validation"
						]
					}
				]
			},
			{
				"type": "category",
				"label": "Persons (CRUD)",
				"link": {
					"type": "doc",
					"id": "resources/persons/persons"
				},
				"collapsible": true,
				"items": [
					"resources/persons/the-person-object",
					"resources/persons/create-a-person",
					"resources/persons/retrieve-a-person",
					"resources/persons/list-all-persons",
					"resources/persons/lookup-a-person"
				]
			},
			{
				"type": "category",
				"label": "Collections (CRUD)",
				"collapsible": true,
				"items": [
					"resources/collections/the-collection-object",
					"resources/collections/create-a-collection",
					"resources/collections/retrieve-a-collection",
					"resources/collections/list-all-collections"
				]
			},
			{
				"type": "category",
				"label": "Biometric Validations (CRUD)",
				"link": {
					"type": "doc",
					"id": "resources/biometric-validations/biometric-validations"
				},
				"collapsible": true,
				"items": [
					"resources/biometric-validations/the-biometric-validation-object",
					"resources/biometric-validations/create-a-biometric-validation",
					"resources/biometric-validations/retrieve-a-biometric-validation",
					"resources/biometric-validations/list-all-biometric-validations",
					"resources/biometric-validations/update-a-biometric-validation",
					"resources/biometric-validations/delete-a-biometric-validation"
				]
			},
			{
				"type": "category",
				"label": "Vivacité documentaire (CRUD)",
				"link": {
					"type": "doc",
					"id": "resources/document-liveness/document-liveness"
				},
				"collapsible": true,
				"items": [
					"resources/document-liveness/scoring-and-forensics",
					"resources/document-liveness/capture-pricing-and-reliability",
					"resources/document-liveness/the-document-liveness-object",
					"resources/document-liveness/create-a-document-liveness",
					"resources/document-liveness/retrieve-a-document-liveness",
					"resources/document-liveness/list-all-document-liveness",
					"resources/document-liveness/delete-a-document-liveness"
				]
			},
			{
				"type": "category",
				"label": "Numérisation de documents & OCR",
				"collapsible": true,
				"items": [
					"ocr-engines/scan-studio",
					"ocr-engines/scan-agent",
					"ocr-engines/scan-prompt",
					{
						"type": "category",
						"label": "Modèles Scan Prompt (CRUD)",
						"collapsible": true,
						"items": [
							"ocr-engines/scan-prompt/ocr-engines-scan-prompt-create-a-scan-prompt-template"
						]
					}
				]
			},
			{
				"type": "category",
				"label": "Document Validations (CRUD)",
				"link": {
					"type": "doc",
					"id": "resources/document-validations/document-validations"
				},
				"collapsible": true,
				"items": [
					"resources/document-validations/the-document-validation-object",
					"resources/document-validations/create-a-document-validation",
					"resources/document-validations/retrieve-a-document-validation",
					"resources/document-validations/list-all-document-validations",
					"resources/document-validations/update-a-document-validation",
					"resources/document-validations/create-a-name-validation",
					"resources/document-validations/delete-a-document-validation"
				]
			}
		]
	},
	{
		"type": "category",
		"label": "Communication",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "communication/email-otp",
				"label": "OTP par e-mail"
			},
			{
				"type": "doc",
				"id": "communication/sms",
				"label": "SMS"
			},
			{
				"type": "doc",
				"id": "communication/whatsapp",
				"label": "WhatsApp"
			}
		]
	},
	{
		"type": "category",
		"label": "Vérification d'identité",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "identity/identity-verification"
		},
		"items": [
			{
				"type": "doc",
				"id": "identity/argentina",
				"label": "🇦🇷 Citoyen argentin (DNI)",
				"key": "identity-argentina"
			},
			{
				"type": "doc",
				"id": "identity/argentina-extra",
				"label": "🇦🇷 Argentine — identité étendue"
			},
			{
				"type": "doc",
				"id": "identity/bolivia",
				"label": "🇧🇴 Citoyen bolivien (CI)",
				"key": "identity-bolivia"
			},
			{
				"type": "doc",
				"id": "identity/identity-brazil",
				"label": "🇧🇷 Brazil",
				"key": "identity-brazil"
			},
			{
				"type": "doc",
				"id": "identity/canada",
				"label": "🇨🇦 Canada — Permis (CB et Ontario)",
				"key": "identity-canada"
			},
			{
				"type": "doc",
				"id": "identity/chile",
				"label": "🇨🇱 Citoyen chilien (RUN)",
				"key": "identity-chile"
			},
			{
				"type": "doc",
				"id": "identity/chile-taxpayer",
				"label": "🇨🇱 Chili — Contribuable (RUT)",
				"key": "identity-chile-taxpayer"
			},
			{
				"type": "doc",
				"id": "identity/chile-validate-documents",
				"label": "🇨🇱 Chili — Validation de document d'identité",
				"key": "identity-chile-validate-documents"
			},
			{
				"type": "doc",
				"id": "identity/colombia",
				"label": "🇨🇴 Colombia"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombia-identity-documents-guide",
				"label": "🇨🇴 Colombie — Guide documents d'identité"
			},
			{
				"type": "doc",
				"id": "identity/colombia-full-id",
				"label": "🇨🇴 Colombie — CNI étendu"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-certificate",
				"label": "🇨🇴 Colombie — Certificat Registraduría"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-citizen-by-name",
				"label": "🇨🇴 Colombie — Citoyen par nom (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-cedula-barcode",
				"label": "🇨🇴 Colombia — Cédula barcode (PDF417)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-registraduria",
				"label": "🇨🇴 Colombie — Citoyen via Registraduría (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-serial",
				"label": "🇨🇴 Colombie — Registre civil par serial"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-matrimonio",
				"label": "🇨🇴 Colombie — Registre civil de mariage"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ce",
				"label": "🇨🇴 Colombie — CE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-pep-id",
				"label": "🇨🇴 Colombie — PEP"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ppt",
				"label": "🇨🇴 Colombie — PPT"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
				"label": "🇨🇴 Colombie — PEP (AML)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-electoral-candidates",
				"label": "Colombie — PEP candidats électoraux"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-political-parties",
				"label": "Colombie — PEP responsables de partis politiques"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-government-structure",
				"label": "Colombie — PEP structure du gouvernement"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-diplomatic-corps",
				"label": "Colombie — PEP corps diplomatique"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-foreign-missions",
				"label": "Colombie — PEP missions à l'étranger"
			},
			{
				"type": "doc",
				"id": "identity/colombia-situacion-militar",
				"label": "🇨🇴 Situation militaire"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-vigencia",
				"label": "🇨🇴 Colombie — Statut de la cédula"
			},
			{
				"type": "doc",
				"id": "identity/colombia-electrical-mechanical-license",
				"label": "🇨🇴 Colombie — Licence électrique et mécanique"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cpae-license",
				"label": "🇨🇴 Colombie — Licence CPAE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-chemical-engineering-license",
				"label": "🇨🇴 Colombie — Licence CPIQ"
			},
			{
				"type": "doc",
				"id": "identity/colombia-sst-license",
				"label": "🇨🇴 Colombie — Licence SST"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica",
				"label": "🇨🇷 Citoyen costaricien (CCCR)",
				"key": "identity-costa-rica"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica/votacion",
				"label": "🇨🇷 Costa Rica — Lieu de vote"
			},
			{
				"type": "doc",
				"id": "identity/dominican-republic",
				"label": "🇩🇴 Dominican Republic",
				"key": "identity-dominican-republic"
			},
			{
				"type": "doc",
				"id": "identity/ecuador",
				"label": "🇪🇨 Citoyen équatorien (CCEC)",
				"key": "identity-ecuador"
			},
			{
				"type": "doc",
				"id": "identity/ecuador/votacion",
				"label": "🇪🇨 Équateur — Lieu de vote"
			},
			{
				"type": "doc",
				"id": "identity/el-salvador",
				"label": "🇸🇻 El Salvador"
			},
			{
				"type": "doc",
				"id": "identity/guatemala",
				"label": "🇬🇹 Guatemala"
			},
			{
				"type": "doc",
				"id": "identity/guatemala-extra",
				"label": "🇬🇹 Guatemala - Extra"
			},
			{
				"type": "doc",
				"id": "identity/honduras",
				"label": "🇭🇳 Honduras"
			},
			{
				"type": "doc",
				"id": "identity/honduras/votacion",
				"label": "🇭🇳 Honduras — Lieu de vote"
			},
			{
				"type": "doc",
				"id": "identity/mexico",
				"label": "🇲🇽 Citoyen mexicain",
				"key": "identity-mexico"
			},
			{
				"type": "doc",
				"id": "identity/mexico-rfc",
				"label": "🇲🇽 Mexico — RFC by CURP"
			},
			{
				"type": "doc",
				"id": "identity/mexico-issste",
				"label": "🇲🇽 Mexico — ISSSTE Affiliation"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine",
				"label": "🇫🇷 Mexique — Validation INE"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine-ocr",
				"label": "🇫🇷 Mexique — OCR INE"
			},
			{
				"type": "doc",
				"id": "identity/mexico-cedula-profesional",
				"label": "🇲🇽 Mexique — Licence professionnelle"
			},
			{
				"type": "doc",
				"id": "identity/mexico-siged-certificado",
				"label": "🇲🇽 Mexique — Certificat d'études (folio)"
			},
			{
				"type": "doc",
				"id": "identity/panama",
				"label": "🇵🇦 Citoyen panaméen (CCPA)",
				"key": "identity-panama"
			},
			{
				"type": "doc",
				"id": "identity/panama-lawyer-idoneidad",
				"label": "🇵🇦 Panama — Idoneidad d'avocat"
			},
			{
				"type": "doc",
				"id": "identity/panama-jtia-license",
				"label": "🇵🇦 Panama — Licence JTIA"
			},
			{
				"type": "doc",
				"id": "identity/paraguay",
				"label": "🇵🇾 Citoyen paraguayen (CIC)",
				"key": "identity-paraguay"
			},
			{
				"type": "doc",
				"id": "identity/peru",
				"label": "🇵🇪 Pérou — Citoyen (DNI)",
				"key": "identity-peru"
			},
			{
				"type": "doc",
				"id": "identity/peru-foreigner-id",
				"label": "🇵🇪 Pérou — CE étranger"
			},
			{
				"type": "doc",
				"id": "identity/peru-full-id",
				"label": "🇵🇪 Pérou — DNI (données étendues)"
			},
			{
				"type": "doc",
				"id": "identity/peru-renacyt",
				"label": "🇵🇪 Pérou — RENACYT et diplômes"
			},
			{
				"type": "doc",
				"id": "identity/spain-citizen",
				"label": "🇪🇸 Citoyen espagnol"
			},
			{
				"type": "doc",
				"id": "identity/united-states",
				"label": "🇺🇸 United States",
				"key": "identity-united-states"
			},
			{
				"type": "doc",
				"id": "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
				"label": "🇺🇸 United States — Driver License Barcode (AAMVA PDF417)"
			},
			{
				"type": "doc",
				"id": "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
				"label": "🇺🇸 United States — Driver License Barcode Cross-Check"
			},
			{
				"type": "doc",
				"id": "identity/uruguay",
				"label": "🇺🇾 Uruguay"
			},
			{
				"type": "doc",
				"id": "identity/venezuela",
				"label": "🇻🇪 Citoyen vénézuélien (CCVE)"
			},
			{
				"type": "doc",
				"id": "identity/venezuela-foreigner-id",
				"label": "🇻🇪 Venezuela — Cédula d'étranger (CEVE)"
			},
			{
				"type": "doc",
				"id": "identity/australia-citizen",
				"label": "🇦🇺 Australie — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/czechia-citizen",
				"label": "🇨🇿 Tchéquie — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/denmark-citizen",
				"label": "🇩🇰 Danemark — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/estonia-citizen",
				"label": "🇪🇪 Estonie — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/france-citizen",
				"label": "🇫🇷 France — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/norway-citizen",
				"label": "🇳🇴 Norvège — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/poland-citizen",
				"label": "🇵🇱 Pologne — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/romania-citizen",
				"label": "🇷🇴 Roumanie — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/slovakia-citizen",
				"label": "🇸🇰 Slovaquie — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/united-states-citizen",
				"label": "🇺🇸 États-Unis — Citoyen et entreprise individuelle"
			},
			{
				"type": "doc",
				"id": "identity/latam-education-score",
				"label": "LATAM — Score d'éducation"
			},
			{
				"type": "doc",
				"id": "identity/identity-ip-lookup",
				"label": "🌐 Géolocalisation IP",
				"key": "identity-ip-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-lookup",
				"label": "🌐 Recherche de téléphone",
				"key": "identity-phone-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-basic",
				"label": "🌐 Global - Phone Basic",
				"key": "identity-phone-basic"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-social",
				"label": "🌐 Global - Phone Social",
				"key": "identity-phone-social"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-identity-enrichment",
				"label": "🌐 Global - Phone Identity Enrichment",
				"key": "identity-phone-identity-enrichment"
			}
		]
	},
	{
		"type": "category",
		"label": "Vérification d'entreprise",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "business-validation/business-verification"
		},
		"items": [
			{
				"type": "doc",
				"id": "business-validation/argentina",
				"label": "🇦🇷 Entreprise argentine (CUIT)",
				"key": "business-argentina"
			},
			{
				"type": "doc",
				"id": "business-validation/bolivia",
				"label": "🇧🇴 Bolivia",
				"key": "business-bolivia"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-brazil",
				"label": "🇧🇷 Brazil",
				"key": "business-brazil"
			},
			{
				"type": "doc",
				"id": "business-validation/canada",
				"label": "🇨🇦 Vérification d'entreprise au Canada",
				"key": "business-canada"
			},
			{
				"type": "doc",
				"id": "business-validation/chilean",
				"label": "🇨🇱 Chili — Entreprise (RUT)"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-dian-verification",
				"label": "🇨🇴 Colombie — Vérification DIAN"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-fictitious-suppliers",
				"label": "🇨🇴 Colombie — Fournisseurs fictifs"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-siis",
				"label": "🇨🇴 Colombie — SIIS"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-financial-insolvency",
				"label": "🇨🇴 Colombie — Insolvabilité financière"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-solidarity-sanctions",
				"label": "🇨🇴 Colombie — Sanctions solidaires"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-legal-invoicer-verification",
				"label": "🇨🇴 Colombie — Facturier légal"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-colombia-rues-v3",
				"label": "🇨🇴 Colombie — Consultation RUES (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/rues-complete-v3",
				"label": "🇨🇴 Colombie — RUES dossier complet"
			},
			{
				"type": "doc",
				"id": "business-validation/costa-rica",
				"label": "🇨🇷 Entreprise costaricienne (NITE)",
				"key": "business-costa-rica"
			},
			{
				"type": "doc",
				"id": "business-validation/ecuador",
				"label": "🇪🇨 Équateur — Entreprise (RUCEC)",
				"key": "business-ecuador"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-european-union-vies-vat",
				"label": "🇪🇺 European Union — VIES VAT Validation"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-france-company-sirene",
				"label": "🇫🇷 France — SIRENE Company Registry"
			},
			{
				"type": "doc",
				"id": "business-validation/mexico",
				"label": "🇲🇽 Vérification d'entreprise au Mexique",
				"key": "business-mexico"
			},
			{
				"type": "doc",
				"id": "business-validation/panama",
				"label": "🇵🇦 Entreprise panaméenne (RUC)",
				"key": "business-panama"
			},
			{
				"type": "doc",
				"id": "business-validation/paraguay",
				"label": "🇵🇾 Entreprise paraguayenne (RUC)",
				"key": "business-paraguay"
			},
			{
				"type": "doc",
				"id": "business-validation/peru",
				"label": "🇵🇪 Pérou — Entreprise (RUC)",
				"key": "business-peru"
			},
			{
				"type": "doc",
				"id": "business-validation/spain",
				"label": "🇪🇸 Spain"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-spain-tax-id-validation",
				"label": "🇪🇸 Spain — Tax ID Validation (NIF / NIE / CIF)"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uk-company-lookup",
				"label": "🇬🇧 United Kingdom — Company Lookup"
			},
			{
				"type": "doc",
				"id": "business-validation/united-states",
				"label": "🇺🇸 United States",
				"key": "business-united-states"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-world-gleif-lei",
				"label": "🌐 Global — Legal Entity Identifier (GLEIF LEI)"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-australia-company-lookup",
				"label": "🇦🇺 Australie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-belgium-company-lookup",
				"label": "🇧🇪 Belgique — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-czechia-company-lookup",
				"label": "🇨🇿 Tchéquie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-denmark-company-lookup",
				"label": "🇩🇰 Danemark — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-dominican-republic-company-lookup",
				"label": "🇩🇴 République dominicaine — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-estonia-company-lookup",
				"label": "🇪🇪 Estonie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-finland-company-lookup",
				"label": "🇫🇮 Finlande — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-israel-company-lookup",
				"label": "🇮🇱 Israël — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-japan-company-lookup",
				"label": "🇯🇵 Japon — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-latvia-company-lookup",
				"label": "🇱🇻 Lettonie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-new-zealand-company-lookup",
				"label": "🇳🇿 Nouvelle-Zélande — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-norway-company-lookup",
				"label": "🇳🇴 Norvège — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-poland-company-lookup",
				"label": "🇵🇱 Pologne — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-portugal-company-lookup",
				"label": "🇵🇹 Portugal — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-puerto-rico-company-lookup",
				"label": "🇵🇷 Porto Rico — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-romania-company-lookup",
				"label": "🇷🇴 Roumanie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-singapore-company-lookup",
				"label": "🇸🇬 Singapour — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-slovakia-company-lookup",
				"label": "🇸🇰 Slovaquie — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-switzerland-company-lookup",
				"label": "🇨🇭 Suisse — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-taiwan-company-lookup",
				"label": "🇹🇼 Taïwan — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-trinidad-and-tobago-company-lookup",
				"label": "🇹🇹 Trinité-et-Tobago — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uruguay-company-lookup",
				"label": "🇺🇾 Uruguay — Registre des entreprises"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-venezuela-company-lookup",
				"label": "🇻🇪 Venezuela — Registre des entreprises"
			}
		]
	},
	{
		"type": "category",
		"label": "Vérification de véhicules",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "vehicle-validation/vehicle-verification"
		},
		"items": [
			{
				"type": "category",
				"label": "🇦🇷 Argentina",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "vehicle-validation/argentina",
						"label": "Aperçu",
						"key": "vehicle-argentina-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
						"label": "Véhicule v3"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
						"label": "Buenos Aires - Infractions routières"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
						"label": "Buenos Aires - Contrôle technique"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-rto",
						"label": "RTO"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/bolivia",
				"label": "🇧🇴 Bolivie — Informations véhicule",
				"key": "vehicle-bolivia"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/vehicle-validation-brazil",
				"label": "🇧🇷 Brazil",
				"key": "vehicle-brazil"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile",
				"label": "🇨🇱 Chili — Véhicule (plaque)",
				"key": "vehicle-chile"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
				"label": "🇨🇱 Chili — Transport public",
				"key": "vehicle-chile-transport-vehicle"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
				"label": "🇨🇱 Chili — Contrôle technique",
				"key": "vehicle-chile-vehicle-technical-review"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
				"label": "🇨🇱 Chili — SOAP véhicule",
				"key": "vehicle-chile-vehicle-soap"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
				"label": "🇨🇱 Chili — SOAP véhicule (par plaque)",
				"key": "vehicle-chile-vehicle-soap-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
				"label": "🇨🇱 Chili — Véhicule volé",
				"key": "vehicle-chile-vehicle-stolen"
			},
			{
				"type": "category",
				"label": "🇨🇴 Colombia",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "vehicle-validation/colombia",
						"label": "Overview",
						"key": "vehicle-colombia-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
						"label": "🇨🇴 Bogotá — taxe véhicule"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
						"label": "🇨🇴 Bogotá — amendes véhicule"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
						"label": "🇨🇴 Medellín - Amendes"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
						"label": "🇨🇴 Bogotá — accidents"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
						"label": "🇨🇴 Bogotá — Pico y Placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
						"label": "🇨🇴 Bogotá — taxi par plaque"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
						"label": "🇨🇴 Bogotá - taxi par carte de contrôle"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
						"label": "🇨🇴 Fasecolda — valeur par plaque"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
						"label": "🇨🇴 Fasecolda — valeur par code"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
						"label": "🇨🇴 Fasecolda — sinistres"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
						"label": "🇨🇴 RUNT — véhicule par plaque (complet)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
						"label": "🇨🇴 RUNT — véhicule par plaque uniquement"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
						"label": "🇨🇴 SIBGA — valeur commerciale"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
						"label": "🇨🇴 RUNT — véhicule par plaque (simplifié)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
						"label": "🇨🇴 RUNT — véhicule (base)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
						"label": "🇨🇴 RUNT — propriétaires par plaque"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
						"label": "🇨🇴 RUNT — par NIV"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
						"label": "RUNT - SOAT and RTM"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
						"label": "🇨🇴 SIMIT - Amendes"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
						"label": "🇨🇴 SIMIT - Détail comparendo"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
						"label": "🇨🇴 SIMIT - Accords de paiement"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
						"label": "🇨🇴 SIMIT - Résolutions"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
						"label": "🇨🇴 SIMIT — Suspensions"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
						"label": "🇨🇴 SIMIT - Requête générale par pièce d'identité"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
						"label": "🇨🇴 SIMIT - Requête générale par plaque"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
						"label": "🇨🇴 SISCONMP — formation transport"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica",
				"label": "🇨🇷 Costa Rica — Véhicule par plaque",
				"key": "vehicle-costa-rica"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica/traffic-infractions",
				"label": "🇨🇷 Costa Rica — Infractions routières"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/canada/ontario-plate",
				"label": "🇨🇦 Canada — Expiration plaque Ontario",
				"key": "vehicle-canada-ontario-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador",
				"label": "🇪🇨 Équateur — Amendes véhicule",
				"key": "vehicle-ecuador"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador/vehicle-by-plate-v3",
				"label": "🇪🇨 Équateur — Véhicule par plaque v3"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/mexico",
				"label": "🇲🇽 Mexico",
				"key": "vehicle-mexico"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/paraguay",
				"label": "🇵🇾 Paraguay — Informations véhicule",
				"key": "vehicle-paraguay"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/spain",
				"label": "🇪🇸 Espagne",
				"key": "vehicle-spain"
			},
			{
				"type": "category",
				"label": "🇵🇪 Peru",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "vehicle-validation/peru",
						"label": "🇵🇪 Pérou — Véhicules",
						"key": "vehicle-peru-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-information",
						"label": "🇵🇪 Pérou — Véhicule par plaque"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-v3",
						"label": "🇵🇪 Pérou — Véhicule par plaque (v3)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-insurance",
						"label": "🇵🇪 Pérou — Assurance SOAT"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-setare-arequipa",
						"label": "🇵🇪 Pérou — Permis taxi SETARE Arequipa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-citv",
						"label": "🇵🇪 Pérou — Inspection technique (CITV)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-sat-captura",
						"label": "🇵🇪 Pérou — Ordre de capture (SAT Lima)"
					}
				]
			},
			{
				"type": "category",
				"label": "🇺🇸 United States",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "vehicle-validation/united-states/vehicle-by-vin",
						"label": "Vehicle by VIN",
						"key": "vehicle-united-states"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
						"label": "🇺🇸 United States — Vehicle Safety Recalls"
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "Validation du permis de conduire",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "driver-validation/driver-verification"
		},
		"items": [
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license",
				"label": "🇨🇴 Colombie — RUNT permis (Premium)"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
				"label": "🇨🇴 Colombie — RUNT permis (Basique)"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license",
				"label": "🇨🇱 Chili — Permis de conduire"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license-block",
				"label": "🇨🇱 Chili — Blocage permis de conduire (Registro Civil)"
			},
			{
				"type": "doc",
				"id": "driver-validation/peru-driver-license",
				"label": "🇵🇪 Pérou — Permis de conduire"
			},
			{
				"type": "doc",
				"id": "driver-validation/florida-driver-license",
				"label": "🇺🇸 Floride — Permis de conduire"
			},
			{
				"type": "doc",
				"id": "driver-validation/kansas-driver-license",
				"label": "🇺🇸 Kansas — Permis de conduire"
			},
			{
				"type": "doc",
				"id": "driver-validation/ontario-driver-license",
				"label": "🇨🇦 Ontario — Permis de conduire"
			}
		]
	},
	{
		"type": "category",
		"label": "Vérification d'antécédents",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "background-check"
		},
		"items": [
			{
				"type": "doc",
				"id": "background-check/brazil",
				"label": "🇧🇷 Brésil",
				"key": "background-check-brazil"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-certificate-verify",
				"label": "🇦🇷 Casier judiciaire"
			},
			{
				"type": "doc",
				"id": "background-check/chile-certificate-verify",
				"label": "🇨🇱 Registro Civil"
			},
			{
				"type": "doc",
				"id": "background-check/chile-antecedentes",
				"label": "🇨🇱 Chile - Certificado de Antecedentes"
			},
			{
				"type": "doc",
				"id": "background-check/chile-d80",
				"label": "🇨🇱 Chile - Transport Register (D80)"
			},
			{
				"type": "doc",
				"id": "background-check/united-states-passport-entries",
				"label": "🇺🇸 United States - Passport & U.S. entries"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-public-contracts",
				"label": "🇨🇴 Contrats publics"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-record-check",
				"label": "🇨🇴 Casier judiciaire (Police)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures",
				"label": "🇨🇴 Mesures correctives (RNMC)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures-premium",
				"label": "🇨🇴 Colombia - Police RNMC premium"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-comptroller-certificate",
				"label": "🇨🇴 Contraloría"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-disciplinary-records-attorneys-office",
				"label": "🇨🇴 Discipline (Procuraduría)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-inpec",
				"label": "🇨🇴 INPEC"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-rui",
				"label": "🇨🇴 Colombia - RUI Classification"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-jcc-sanctions",
				"label": "🇨🇴 Colombia - Disciplinary Sanctions (JCC)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-paco-anticorruption",
				"label": "🇨🇴 Colombia - Anti-Corruption Transparency (PACO)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-rama-jepms",
				"label": "🇨🇴 Colombia - Sentence Execution Courts (JEPMS)"
			},
			{
				"type": "doc",
				"id": "background-check/peru-politically-exposed-persons",
				"label": "🇵🇪 Peru - Politically Exposed Persons (PEP / SBS)"
			},
			{
				"type": "doc",
				"id": "background-check/brazil-politically-exposed-persons",
				"label": "🇧🇷 Brazil - Politically Exposed Persons (PEP / COAF)"
			},
			{
				"type": "doc",
				"id": "background-check/chile-politically-exposed-persons",
				"label": "🇨🇱 Chile - Politically Exposed Persons (PEP / UAF)"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-politically-exposed-persons",
				"label": "🇦🇷 Argentina - Politically Exposed Persons (PEP / UIF)"
			},
			{
				"type": "doc",
				"id": "background-check/panama-politically-exposed-persons",
				"label": "🇵🇦 Panama - Politically Exposed Persons (PEP / SBP)"
			},
			{
				"type": "doc",
				"id": "background-check/belgium-politically-exposed-persons",
				"label": "🇧🇪 Belgique — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/bolivia-politically-exposed-persons",
				"label": "🇧🇴 Bolivie — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/belarus-politically-exposed-persons",
				"label": "🇧🇾 Biélorussie — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/canada-politically-exposed-persons",
				"label": "🇨🇦 Canada — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/costa-rica-politically-exposed-persons",
				"label": "🇨🇷 Costa Rica — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/cuba-politically-exposed-persons",
				"label": "🇨🇺 Cuba — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/germany-politically-exposed-persons",
				"label": "🇩🇪 Allemagne — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/ecuador-politically-exposed-persons",
				"label": "🇪🇨 Équateur — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/estonia-politically-exposed-persons",
				"label": "🇪🇪 Estonie — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/spain-politically-exposed-persons",
				"label": "🇪🇸 Espagne — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/finland-politically-exposed-persons",
				"label": "🇫🇮 Finlande — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/france-politically-exposed-persons",
				"label": "🇫🇷 France — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/guatemala-politically-exposed-persons",
				"label": "🇬🇹 Guatemala — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/honduras-politically-exposed-persons",
				"label": "🇭🇳 Honduras — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/iceland-politically-exposed-persons",
				"label": "🇮🇸 Islande — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/lithuania-politically-exposed-persons",
				"label": "🇱🇹 Lituanie — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/latvia-politically-exposed-persons",
				"label": "🇱🇻 Lettonie — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/mexico-politically-exposed-persons",
				"label": "🇲🇽 Mexique — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/nicaragua-politically-exposed-persons",
				"label": "🇳🇮 Nicaragua — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/netherlands-politically-exposed-persons",
				"label": "🇳🇱 Pays-Bas — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/norway-politically-exposed-persons",
				"label": "🇳🇴 Norvège — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/poland-politically-exposed-persons",
				"label": "🇵🇱 Pologne — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/paraguay-politically-exposed-persons",
				"label": "🇵🇾 Paraguay — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/sweden-politically-exposed-persons",
				"label": "🇸🇪 Suède — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/el-salvador-politically-exposed-persons",
				"label": "🇸🇻 Salvador — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/uruguay-politically-exposed-persons",
				"label": "🇺🇾 Uruguay — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/venezuela-politically-exposed-persons",
				"label": "🇻🇪 Venezuela — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/world-politically-exposed-persons",
				"label": "🌐 Monde — PPE"
			},
			{
				"type": "doc",
				"id": "background-check/adverse-media-google-rss",
				"label": "🌐 Adverse Media & Google News RSS"
			},
			{
				"type": "doc",
				"id": "background-check/dea-background-check",
				"label": "🌐 DEA"
			},
			{
				"type": "doc",
				"id": "background-check/europol-background-check",
				"label": "🌐 Europol"
			},
			{
				"type": "doc",
				"id": "background-check/fbi-background-check",
				"label": "🌐 FBI"
			},
			{
				"type": "doc",
				"id": "background-check/interpol-background-check",
				"label": "🌐 Interpol"
			},
			{
				"type": "doc",
				"id": "background-check/ofac-background-check",
				"label": "🌐 OFAC"
			},
			{
				"type": "doc",
				"id": "background-check/onu-background-check",
				"label": "🌐 ONU"
			},
			{
				"type": "doc",
				"id": "background-check/international/cia-world-leaders",
				"label": "🌐 CIA World Leaders (PEP)"
			},
			{
				"type": "doc",
				"id": "background-check/international/us-consolidated-screening-list",
				"label": "🌐 US Consolidated Screening List (CSL)"
			},
			{
				"type": "doc",
				"id": "background-check/international/dss-most-wanted",
				"label": "🌐 DSS Most Wanted (Rewards for Justice)"
			},
			{
				"type": "doc",
				"id": "background-check/international/secret-service",
				"label": "🌐 Secret Service Most Wanted"
			},
			{
				"type": "doc",
				"id": "background-check/international/us-state-terrorists",
				"label": "🌐 US State Terrorists & Exclusion List"
			},
			{
				"type": "doc",
				"id": "background-check/international/sec-sanctions",
				"label": "🌐 SEC Sanctions & Enforcement"
			},
			{
				"type": "doc",
				"id": "background-check/international/eu-terrorists",
				"label": "🇪🇺 EU Terrorists (CP931)"
			},
			{
				"type": "doc",
				"id": "background-check/international/eu-financial-sanctions",
				"label": "🇪🇺 EU Financial Sanctions (FSF)"
			},
			{
				"type": "doc",
				"id": "background-check/international/uk-ofsi-sanctions",
				"label": "🌐 UK OFSI Consolidated Sanctions"
			},
			{
				"type": "doc",
				"id": "background-check/international/world-bank",
				"label": "🌐 World Bank Debarred List"
			},
			{
				"type": "doc",
				"id": "background-check/international/iadb-sanctions",
				"label": "🌐 IDB Sanctions"
			},
			{
				"type": "doc",
				"id": "background-check/international/icij-offshore-leaks",
				"label": "🌐 ICIJ Offshore Leaks Database"
			},
			{
				"type": "category",
				"label": "Listes de surveillance et sanctions",
				"collapsible": true,
				"collapsed": true,
				"key": "watchlists-101-en-0",
				"items": [
					{
						"type": "category",
						"label": "États-Unis",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-us",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/anti-kleptocracy-visa",
								"label": "🇺🇸 Restrictions de visa pour anticorruption et droits humains",
								"key": "watchlist-en-0-anti-kleptocracy-visa"
							},
							{
								"type": "doc",
								"id": "background-check/international/cbp-wro",
								"label": "🇺🇸 Withhold Release Orders et constats du CBP",
								"key": "watchlist-en-0-cbp-wro"
							},
							{
								"type": "doc",
								"id": "background-check/international/fincen-special-measures",
								"label": "🇺🇸 Mesures spéciales 311 et 9714 du FinCEN",
								"key": "watchlist-en-0-fincen-special-measures"
							},
							{
								"type": "doc",
								"id": "background-check/international/cuba-restricted",
								"label": "🇺🇸 Liste restreinte Cuba du département d'État",
								"key": "watchlist-en-0-cuba-restricted"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-aeca-debarments",
								"label": "🇺🇸 Déchéances AECA de la DDTC des États-Unis",
								"key": "watchlist-en-0-ddtc-aeca-debarments"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-penalties",
								"label": "🇺🇸 Sanctions et accords de supervision de la DDTC des États-Unis",
								"key": "watchlist-en-0-ddtc-penalties"
							},
							{
								"type": "doc",
								"id": "background-check/international/dod-chinese-military-companies",
								"label": "🇺🇸 Entreprises militaires chinoises du département de la Défense des États-Unis",
								"key": "watchlist-en-0-dod-chinese-military-companies"
							},
							{
								"type": "doc",
								"id": "background-check/international/fcc-covered-list",
								"label": "🇺🇸 Covered List de la FCC des États-Unis",
								"key": "watchlist-en-0-fcc-covered-list"
							},
							{
								"type": "doc",
								"id": "background-check/international/fdic-failed-banks",
								"label": "🇺🇸 Banques en faillite de la FDIC des États-Unis",
								"key": "watchlist-en-0-fdic-failed-banks"
							},
							{
								"type": "doc",
								"id": "background-check/international/fed-reserve-actions",
								"label": "🇺🇸 Mesures d'exécution de la Réserve fédérale des États-Unis",
								"key": "watchlist-en-0-fed-reserve-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/finra-actions",
								"label": "🇺🇸 Mesures d'exécution de la FINRA des États-Unis",
								"key": "watchlist-en-0-finra-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ice-most-wanted",
								"label": "🇺🇸 Fugitifs les plus recherchés de l'ICE des États-Unis",
								"key": "watchlist-en-0-ice-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/occ-actions",
								"label": "🇺🇸 Mesures d'exécution de l'OCC des États-Unis",
								"key": "watchlist-en-0-occ-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bis-antiboycott-requesters",
								"label": "🇺🇸 Liste des demandeurs de l'Office of Antiboycott Compliance des États-Unis",
								"key": "watchlist-en-0-bis-antiboycott-requesters"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-exclusions",
								"label": "🇺🇸 Exclusions d'achats SAM des États-Unis",
								"key": "watchlist-en-0-sam-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-special-exclusions",
								"label": "🇺🇸 Exclusions législatives spéciales des États-Unis",
								"key": "watchlist-en-0-sam-special-exclusions"
							}
						]
					},
					{
						"type": "category",
						"label": "Union européenne",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-eu",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/eu-travel-bans",
								"label": "🇪🇺 Interdictions de voyage consolidées de l'UE",
								"key": "watchlist-en-0-eu-travel-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-council-sanctions",
								"label": "🇪🇺 Entités sanctionnées au Journal officiel du Conseil de l'UE",
								"key": "watchlist-en-0-eu-council-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-sanctions",
								"label": "🇪🇺 Sanctions de l'ESMA de l'UE",
								"key": "watchlist-en-0-esma-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-suspensions",
								"label": "🇪🇺 Suspensions et retraits de l'ESMA de l'UE",
								"key": "watchlist-en-0-esma-suspensions"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-sanctions-map",
								"label": "🇪🇺 Carte des sanctions de l'UE",
								"key": "watchlist-en-0-eu-sanctions-map"
							}
						]
					},
					{
						"type": "category",
						"label": "International",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-international",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/argentina-repet",
								"label": "🇦🇷 Sanctions RePET de l'Argentine",
								"key": "watchlist-en-0-argentina-repet"
							},
							{
								"type": "doc",
								"id": "background-check/international/australia-sanctions",
								"label": "🇦🇺 Liste consolidée des sanctions australiennes",
								"key": "watchlist-en-0-australia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/austria-sanctions",
								"label": "🇦🇹 Restrictions de financement du terrorisme de la Banque nationale d'Autriche",
								"key": "watchlist-en-0-austria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/azerbaijan-fms-sanctions",
								"label": "🇦🇿 Liste nationale de l'Azerbaïdjan",
								"key": "watchlist-en-0-azerbaijan-fms-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/belgium-sanctions",
								"label": "🇧🇪 Sanctions financières belges",
								"key": "watchlist-en-0-belgium-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bulgaria-sanctions",
								"label": "🇧🇬 Personnes d'intérêt de Bulgarie",
								"key": "watchlist-en-0-bulgaria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-autonomous-sanctions",
								"label": "🇨🇦 Liste consolidée des sanctions autonomes du Canada",
								"key": "watchlist-en-0-canada-autonomous-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-facfoa",
								"label": "🇨🇦 Loi canadienne sur le blocage des biens de dirigeants étrangers corrompus",
								"key": "watchlist-en-0-canada-facfoa"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-terrorist-entities",
								"label": "🇨🇦 Entités terroristes inscrites du Canada",
								"key": "watchlist-en-0-canada-terrorist-entities"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-nro",
								"label": "🇨🇦 Organisations de recherche désignées du Canada",
								"key": "watchlist-en-0-canada-nro"
							},
							{
								"type": "doc",
								"id": "background-check/international/china-sanctions",
								"label": "🇨🇳 Recherche sur les sanctions de la Chine",
								"key": "watchlist-en-0-china-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/czech-sanctions",
								"label": "🇨🇿 Sanctions nationales de la République tchèque",
								"key": "watchlist-en-0-czech-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/egypt-terrorists",
								"label": "🇪🇬 Liste nationale terroriste de l'Égypte",
								"key": "watchlist-en-0-egypt-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/estonia-sanctions",
								"label": "🇪🇪 Liste de la loi estonienne sur les sanctions internationales",
								"key": "watchlist-en-0-estonia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-blacklist",
								"label": "🇫🇷 Liste des services financiers illégaux de l'AMF",
								"key": "watchlist-en-0-france-amf-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-sanctions",
								"label": "🇫🇷 Sanctions réglementaires de l'AMF",
								"key": "watchlist-en-0-france-amf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-gels-avoirs",
								"label": "🇫🇷 Registre national des gels d'avoirs",
								"key": "watchlist-en-0-france-gels-avoirs"
							},
							{
								"type": "doc",
								"id": "background-check/international/georgia-otkhozoria-tatunashvili",
								"label": "🇬🇪 Liste Otkhozoria–Tatunashvili de Géorgie",
								"key": "watchlist-en-0-georgia-otkhozoria-tatunashvili"
							},
							{
								"type": "doc",
								"id": "background-check/international/bka-wanted",
								"label": "🇩🇪 Fugitifs recherchés par le BKA d'Allemagne",
								"key": "watchlist-en-0-bka-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/guernsey-gfsc-prohibitions",
								"label": "🇬🇬 Interdictions et administrateurs frappés d'interdiction de la FSC de Guernesey",
								"key": "watchlist-en-0-guernsey-gfsc-prohibitions"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-nse-debarred",
								"label": "🇮🇳 Entités exclues de la NSE de l'Inde",
								"key": "watchlist-en-0-india-nse-debarred"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-mha-banned",
								"label": "🇮🇳 Organisations interdites du ministère de l'Intérieur indien",
								"key": "watchlist-en-0-india-mha-banned"
							},
							{
								"type": "doc",
								"id": "background-check/international/indonesia-dttot",
								"label": "🇮🇩 Liste indonésienne des terroristes présumés (DTTOT)",
								"key": "watchlist-en-0-indonesia-dttot"
							},
							{
								"type": "doc",
								"id": "background-check/international/iran-mfa-sanctions",
								"label": "🇮🇷 Liste de sanctions de l'Iran",
								"key": "watchlist-en-0-iran-mfa-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ireland-unlawful-organisations",
								"label": "🇮🇪 Ordonnances de suppression d'organisations illicites d'Irlande",
								"key": "watchlist-en-0-ireland-unlawful-organisations"
							},
							{
								"type": "doc",
								"id": "background-check/international/isle-of-man-disqualified",
								"label": "🇮🇲 Administrateurs frappés d'interdiction de la FSA de l'île de Man",
								"key": "watchlist-en-0-isle-of-man-disqualified"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-crypto-seizures",
								"label": "🇮🇱 Liste des portefeuilles crypto sanctionnés d'Israël",
								"key": "watchlist-en-0-israel-crypto-seizures"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-mod-terrorists",
								"label": "🇮🇱 Organisations terroristes et associations non autorisées d'Israël",
								"key": "watchlist-en-0-israel-mod-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-nbctf-wmd",
								"label": "🇮🇱 Désignations d'Israël sur la diffusion et le financement d'ADM",
								"key": "watchlist-en-0-israel-nbctf-wmd"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-mof-sanctions",
								"label": "🇯🇵 Sanctions économiques du Japon et liste des personnes éligibles",
								"key": "watchlist-en-0-japan-mof-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-meti-end-user",
								"label": "🇯🇵 Liste des utilisateurs finaux du METI du Japon",
								"key": "watchlist-en-0-japan-meti-end-user"
							},
							{
								"type": "doc",
								"id": "background-check/international/kazakhstan-afm-sanctions",
								"label": "🇰🇿 Listes terroristes et de financement du terrorisme du Kazakhstan",
								"key": "watchlist-en-0-kazakhstan-afm-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/kyrgyzstan-sfis-sanctions",
								"label": "🇰🇬 Liste nationale du Kirghizistan",
								"key": "watchlist-en-0-kyrgyzstan-sfis-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-fiu-sanctions",
								"label": "🇱🇻 Sanctions de la CRF de Lettonie",
								"key": "watchlist-en-0-latvia-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-magnitsky",
								"label": "🇱🇻 Liste de sanctions de la loi Magnitski de Lettonie",
								"key": "watchlist-en-0-latvia-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-magnitsky",
								"label": "🇱🇹 Personnes désignées de Lituanie – amendements Magnitski",
								"key": "watchlist-en-0-lithuania-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lb-blacklist",
								"label": "🇱🇹 Services financiers illégaux de Lituanie",
								"key": "watchlist-en-0-lithuania-lb-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lpt-blocklist",
								"label": "🇱🇹 Opérateurs de jeux illégaux de Lituanie",
								"key": "watchlist-en-0-lithuania-lpt-blocklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-sanctions",
								"label": "🇱🇹 Sanctions internationales de Lituanie",
								"key": "watchlist-en-0-lithuania-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/luxembourg-cssf-sanctions",
								"label": "🇱🇺 Sanctions administratives du Luxembourg",
								"key": "watchlist-en-0-luxembourg-cssf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-bnm-fca",
								"label": "🇲🇾 Liste d'alerte aux consommateurs financiers de Malaisie",
								"key": "watchlist-en-0-malaysia-bnm-fca"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-moha-sanctions",
								"label": "🇲🇾 Liste de sanctions du MOHA de Malaisie",
								"key": "watchlist-en-0-malaysia-moha-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-aob",
								"label": "🇲🇾 Mesures de l'AOB de la Securities Commission de Malaisie",
								"key": "watchlist-en-0-malaysia-sc-aob"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-investor-alert",
								"label": "🇲🇾 Liste d'alerte aux investisseurs de la Securities Commission de Malaisie",
								"key": "watchlist-en-0-malaysia-sc-investor-alert"
							},
							{
								"type": "doc",
								"id": "background-check/international/moldova-sanctions",
								"label": "🇲🇩 Sanctions de Moldavie – terrorisme et ADM",
								"key": "watchlist-en-0-moldova-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/monaco-gel-fonds",
								"label": "🇲🇨 Liste nationale de gel des fonds de Monaco",
								"key": "watchlist-en-0-monaco-gel-fonds"
							},
							{
								"type": "doc",
								"id": "background-check/international/nepal-fiu-sanctions",
								"label": "🇳🇵 Personnes ou groupes interdits du Népal",
								"key": "watchlist-en-0-nepal-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/netherlands-terrorist-sanctions",
								"label": "🇳🇱 Liste nationale de sanctions terrorisme des Pays-Bas",
								"key": "watchlist-en-0-netherlands-terrorist-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/politie-opsporingslijst",
								"label": "🇳🇱 Liste nationale de recherche de la police des Pays-Bas",
								"key": "watchlist-en-0-politie-opsporingslijst"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-terrorists",
								"label": "🇳🇿 Entités terroristes désignées de Nouvelle-Zélande",
								"key": "watchlist-en-0-new-zealand-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-russia-sanctions",
								"label": "🇳🇿 Sanctions de la Nouvelle-Zélande visant la Russie",
								"key": "watchlist-en-0-new-zealand-russia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/nigeria-sanctions",
								"label": "🇳🇬 Liste de sanctions du Nigeria",
								"key": "watchlist-en-0-nigeria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/norges-bank-exclusions",
								"label": "🇳🇴 Observation et exclusion de Norges Bank",
								"key": "watchlist-en-0-norges-bank-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ohchr-settlements",
								"label": "🇺🇳 Entreprises liées aux colonies en Cisjordanie selon le HCDH",
								"key": "watchlist-en-0-ohchr-settlements"
							},
							{
								"type": "doc",
								"id": "background-check/international/pakistan-nacta-proscribed",
								"label": "🇵🇰 Personnes proscrites de la NACTA du Pakistan",
								"key": "watchlist-en-0-pakistan-nacta-proscribed"
							},
							{
								"type": "doc",
								"id": "background-check/international/palestine-pma-freezing",
								"label": "🇵🇸 Liste locale de gel de l'Autorité monétaire de Palestine",
								"key": "watchlist-en-0-palestine-pma-freezing"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-procor-wanted",
								"label": "🇵🇭 Personnes les plus recherchées des Philippines – région de la Cordillère",
								"key": "watchlist-en-0-philippines-procor-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-sec-advisories",
								"label": "🇵🇭 Avis de la SEC des Philippines",
								"key": "watchlist-en-0-philippines-sec-advisories"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-mswia-sanctions",
								"label": "🇵🇱 Liste polonaise des personnes et entités soumises à des sanctions",
								"key": "watchlist-en-0-poland-mswia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-giif-sanctions",
								"label": "🇵🇱 Sanctions polonaises – blanchiment et financement du terrorisme",
								"key": "watchlist-en-0-poland-giif-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/qatar-natc-sanctions",
								"label": "🇶🇦 Registre unifié des personnes et entités sanctionnées du Qatar",
								"key": "watchlist-en-0-qatar-natc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/romania-terrorists",
								"label": "🇷🇴 Romania Suspected Terrorists under Decision 1.272/2005",
								"key": "watchlist-en-0-romania-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/serbia-apml-sanctions",
								"label": "🇷🇸 Liste nationale serbe des personnes désignées",
								"key": "watchlist-en-0-serbia-apml-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/singapore-mas-sanctions",
								"label": "🇸🇬 Sanctions financières ciblées de Singapour",
								"key": "watchlist-en-0-singapore-mas-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-fic-tfs",
								"label": "🇿🇦 Sanctions financières ciblées d'Afrique du Sud",
								"key": "watchlist-en-0-south-africa-fic-tfs"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-wanted",
								"label": "🇿🇦 Personnes recherchées d'Afrique du Sud",
								"key": "watchlist-en-0-south-africa-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/spain-police-wanted",
								"label": "🇪🇸 Liste des personnes les plus recherchées de la police nationale d'Espagne",
								"key": "watchlist-en-0-spain-police-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-rulings",
								"label": "🇨🇭 Décisions définitives de la FINMA",
								"key": "watchlist-en-0-switzerland-finma-rulings"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-warning",
								"label": "🇨🇭 Liste d'avertissement de la FINMA",
								"key": "watchlist-en-0-switzerland-finma-warning"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-seco-sanctions",
								"label": "🇨🇭 Sanctions et embargos du SECO",
								"key": "watchlist-en-0-switzerland-seco-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/thailand-amlo-sanctions",
								"label": "🇹🇭 Liste des personnes désignées de Thaïlande",
								"key": "watchlist-en-0-thailand-amlo-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-masak-sanctions",
								"label": "🇹🇷 Liste de sanctions de gel des avoirs de Türkiye (MASAK)",
								"key": "watchlist-en-0-turkey-masak-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-terror-wanted",
								"label": "🇹🇷 Liste des terroristes recherchés du ministère de l'Intérieur de Türkiye",
								"key": "watchlist-en-0-turkey-terror-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-disqualified-directors",
								"label": "🇬🇧 Administrateurs frappés d'interdiction de Companies House",
								"key": "watchlist-en-0-uk-disqualified-directors"
							},
							{
								"type": "doc",
								"id": "background-check/international/ofsi-investment-bans",
								"label": "🇬🇧 UK HMT/OFSI Investment Bans",
								"key": "watchlist-en-0-ofsi-investment-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/nca-most-wanted",
								"label": "🇬🇧 Personnes les plus recherchées de la NCA du Royaume-Uni",
								"key": "watchlist-en-0-nca-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-proscribed-terrorists",
								"label": "🇬🇧 Groupes ou organisations terroristes proscrits du Royaume-Uni",
								"key": "watchlist-en-0-uk-proscribed-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-nsdc-sanctions",
								"label": "🇺🇦 Registre d'État des sanctions du NSDC d'Ukraine",
								"key": "watchlist-en-0-ukraine-nsdc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-sfms-blacklist",
								"label": "🇺🇦 Liste noire du SFMS d'Ukraine",
								"key": "watchlist-en-0-ukraine-sfms-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/uae-local-terrorists",
								"label": "🇦🇪 Liste terroriste locale des Émirats arabes unis",
								"key": "watchlist-en-0-uae-local-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-bcb-disqualified",
								"label": "Liste — Personnes disqualifiées BCB du Brésil"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-tcu-disqualified",
								"label": "Liste — Disqualification TCU du service public au Brésil"
							},
							{
								"type": "doc",
								"id": "background-check/international/fbi-lazarus-crypto-wallets",
								"label": "Liste — Portefeuilles crypto Lazarus du FBI"
							},
							{
								"type": "doc",
								"id": "background-check/international/ransomwhere-crypto-addresses",
								"label": "Liste — Adresses ransomware ransomwhe.re"
							}
						]
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "Registres électoraux",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "voting-records/voting-records"
		},
		"items": [
			{
				"type": "doc",
				"id": "legal/voting",
				"label": "🇨🇴 Colombie — Lieu de vote (Registraduría)"
			},
			{
				"type": "doc",
				"id": "legal/epic-eci",
				"label": "🇮🇳 Inde — Recherche de nom EPIC (Voter ID)"
			},
			{
				"type": "doc",
				"id": "legal/voting-eci-epic",
				"label": "🇮🇳 Inde — Lieu de vote EPIC"
			}
		]
	},
	{
		"type": "category",
		"label": "Santé",
		"collapsible": true,
		"collapsed": true,
		"link": {
			"type": "doc",
			"id": "health/health"
		},
		"items": [
			{
				"type": "doc",
				"id": "identity/argentina-health-worker",
				"label": "🇦🇷 Argentine — Professionnels de santé (SISA)"
			},
			{
				"type": "doc",
				"id": "identity/brazil-medical-professional",
				"label": "🇧🇷 Brésil — Professionnels médicaux (CRM)"
			},
			{
				"type": "doc",
				"id": "identity/chile-health-worker",
				"label": "🇨🇱 Chili — Professionnels de santé (RNPI)"
			},
			{
				"type": "doc",
				"id": "legal/health",
				"label": "🇨🇴 Colombie — API santé"
			},
			{
				"type": "doc",
				"id": "legal/colombia-rethus",
				"label": "🇨🇴 Colombie — RETHUS"
			},
			{
				"type": "doc",
				"id": "legal/colombia-adres",
				"label": "🇨🇴 Colombie — ADRES"
			},
			{
				"type": "doc",
				"id": "legal/verify-colombian-affiliations",
				"label": "🇨🇴 Colombie — Santé et sécurité sociale"
			},
			{
				"type": "doc",
				"id": "identity/mexico-health-worker",
				"label": "🇲🇽 Mexique — Licence de professionnel de santé"
			},
			{
				"type": "doc",
				"id": "identity/panama-health-worker",
				"label": "🇵🇦 Panama — Professionnels de santé (MINSA)"
			},
			{
				"type": "doc",
				"id": "background-check/international/health-exclusions",
				"label": "🌐 Exclusions sanitaires HHS OIG (LEIE)"
			}
		]
	},
	{
		"type": "category",
		"label": "Vérifications légales",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "legal/lawyer-verification",
				"label": "🇨🇴 Colombian Lawyer Verification"
			},
			{
				"type": "doc",
				"id": "legal/colombian-legal-processes",
				"label": "🇨🇴 Colombian Legal Processes"
			},
			{
				"type": "doc",
				"id": "legal/colombia-sicaac-cases",
				"label": "🇨🇴 Colombia — Pre-Litigation & Insolvency"
			},
			{
				"type": "doc",
				"id": "legal/colombia-judicial-records",
				"label": "🇨🇴 Colombia — Judicial Records"
			},
			{
				"type": "doc",
				"id": "legal/retrieve-details-of-a-legal-process-by-number",
				"label": "🇨🇴 Colombian Legal Process Details"
			},
			{
				"type": "doc",
				"id": "legal/certificate-of-validity-for-legal-professionals",
				"label": "🇨🇴 Colombian Legal Professional Validity"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia",
				"label": "🇨🇴 Colombie — COPNIA par document"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia-license",
				"label": "🇨🇴 Colombie — COPNIA par matrícula"
			},
			{
				"type": "doc",
				"id": "legal/sigep-public-servant-by-number",
				"label": "🇨🇴 Colombia - Public Servant Query by Number (SIGEP)"
			},
			{
				"type": "doc",
				"id": "legal/sigep-public-servant-by-name",
				"label": "🇨🇴 Colombia - Public Servant Query by Name (SIGEP)"
			}
		]
	},
	{
		"type": "category",
		"label": "Ressources",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "resources/app-features/app-features",
				"label": "App Features"
			},
			{
				"type": "category",
				"label": "Projets",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/projects/projects",
						"label": "Projects"
					},
					{
						"type": "doc",
						"id": "resources/projects/the-project-object",
						"label": "The Project Object"
					},
					{
						"type": "doc",
						"id": "resources/projects/projects-list",
						"label": "List Projects"
					},
					{
						"type": "doc",
						"id": "resources/projects/projects-show",
						"label": "Get Project"
					},
					{
						"type": "doc",
						"id": "resources/projects/projects-create",
						"label": "Create Project"
					},
					{
						"type": "doc",
						"id": "resources/projects/projects-update",
						"label": "Update Project"
					},
					{
						"type": "doc",
						"id": "resources/projects/projects-delete",
						"label": "Delete Project"
					}
				]
			},
			{
				"type": "category",
				"label": "Flux de projet",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/project-flows/project-flows",
						"label": "Project Flows"
					},
					{
						"type": "doc",
						"id": "resources/project-flows/the-project-flow-object",
						"label": "The Project Flow Object"
					},
					{
						"type": "doc",
						"id": "resources/project-flows/project-flows-update",
						"label": "Update Project Flow"
					},
					{
						"type": "doc",
						"id": "resources/project-flows/project-flows-delete",
						"label": "Delete Project Flow"
					}
				]
			},
			{
				"type": "category",
				"label": "Connexions d'application",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/app-logins/app-logins",
						"label": "App Logins"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/the-app-login-object",
						"label": "The App Login Object"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/create-an-app-login",
						"label": "Create an App Login"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/retrieve-an-app-login",
						"label": "Retrieve an App Login"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/list-all-app-logins",
						"label": "List All App Logins"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/create-an-app-login-biometric-validation",
						"label": "Create an App Login Biometric Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/validate-an-app-login-biometric-validation",
						"label": "Validate an App Login Biometric Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-logins/email-access-example",
						"label": "Email Access Example"
					}
				]
			},
			{
				"type": "category",
				"label": "Inscriptions d'application",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/app-registrations/app-registrations",
						"label": "App Registrations"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/the-app-registration-object",
						"label": "The App Registration Object"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/create-an-app-registration",
						"label": "Create an App Registration"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/retrieve-an-app-registration",
						"label": "Get App Registration"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/resend-an-app-registration-link",
						"label": "Resend an App Registration Link"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/list-all-app-registrations",
						"label": "List App Registrations"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/create-an-app-registration-biometric-validation",
						"label": "Create an App Registration Biometric Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/create-an-app-registration-document-validation",
						"label": "Create an App Registration Document Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/create-an-app-registration-email-validation",
						"label": "Create an App Registration Email Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/create-an-app-registration-phone-validation",
						"label": "Create an App Registration Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/validate-an-app-registration-email-validation",
						"label": "Validate an App Registration Email Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/validate-an-app-registration-phone-validation",
						"label": "Validate an App Registration Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/app-registrations/sync-app-registration-status",
						"label": "Sync App Registration Status"
					}
				]
			},
			{
				"type": "category",
				"label": "Crédits",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/credits/credits",
						"label": "Credits"
					},
					{
						"type": "doc",
						"id": "resources/credits/the-credit-object",
						"label": "The Credit Object"
					},
					{
						"type": "doc",
						"id": "resources/credits/list-all-credit-records",
						"label": "List All Credit Records"
					},
					{
						"type": "doc",
						"id": "resources/credits/retrieve-a-credit-record",
						"label": "Retrieve a Credit Record"
					}
				]
			},
			{
				"type": "category",
				"label": "Validations d'e-mail",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/email-validations/email-validations",
						"label": "Email Validations"
					},
					{
						"type": "doc",
						"id": "resources/email-validations/the-email-validation-object",
						"label": "The Email Validation Object"
					},
					{
						"type": "doc",
						"id": "resources/email-validations/create-an-email-validation",
						"label": "Create an Email Validation"
					},
					{
						"type": "doc",
						"id": "resources/email-validations/retrieve-an-email-validation",
						"label": "Retrieve an Email Validation"
					},
					{
						"type": "doc",
						"id": "resources/email-validations/list-all-email-validations",
						"label": "List All Email Validations"
					},
					{
						"type": "doc",
						"id": "resources/email-validations/validate-an-email-validation",
						"label": "Validate an Email Validation"
					}
				]
			},
			{
				"type": "category",
				"label": "Validations téléphoniques",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/phone-validations/phone-validations",
						"label": "Validations téléphoniques"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/the-phone-validation-object",
						"label": "L'objet Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-manual-phone-validation",
						"label": "Créer une Phone Validation manuelle"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-phone-validation",
						"label": "Créer une Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/retrieve-a-phone-validation",
						"label": "Récupérer une Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/list-all-phone-validations",
						"label": "Lister toutes les Phone Validations"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/validate-a-phone-validation",
						"label": "Valider une Phone Validation"
					},
					{
						"type": "doc",
						"id": "phone-validations/sms-and-whatsapp-prices",
						"label": "Tarifs SMS et WhatsApp"
					}
				]
			},
			{
				"type": "category",
				"label": "Tickets de support",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/support-tickets/support-tickets",
						"label": "Support Tickets"
					},
					{
						"type": "doc",
						"id": "resources/support-tickets/the-support-ticket-object",
						"label": "The Support Ticket Object"
					},
					{
						"type": "doc",
						"id": "resources/support-tickets/sla-ans-policy",
						"label": "Service Level Agreement (SLA / ANS)"
					},
					{
						"type": "doc",
						"id": "resources/support-tickets/create-a-support-ticket",
						"label": "Create a Support Ticket"
					},
					{
						"type": "doc",
						"id": "resources/support-tickets/retrieve-a-support-ticket",
						"label": "Retrieve a Support Ticket"
					},
					{
						"type": "doc",
						"id": "resources/support-tickets/list-all-support-tickets",
						"label": "List All Support Tickets"
					}
				]
			},
			{
				"type": "doc",
				"id": "resources/usage/usage",
				"label": "Usage API"
			},
			{
				"type": "category",
				"label": "Centres de coûts",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/cost-centers/cost-centers",
						"label": "Centres de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/the-cost-center-object",
						"label": "L'objet centre de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/create-a-cost-center",
						"label": "Créer un centre de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/retrieve-a-cost-center",
						"label": "Consulter un centre de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/list-all-cost-centers",
						"label": "Lister les centres de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/update-a-cost-center",
						"label": "Mettre à jour un centre de coût"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/delete-a-cost-center",
						"label": "Désactiver un centre de coût"
					}
				]
			},
			{
				"type": "category",
				"label": "Gestion d'équipe et d'accès",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "team-and-access/overview-and-roles",
						"label": "Overview & System Roles"
					},
					{
						"type": "doc",
						"id": "team-and-access/sub-teams-and-visibility",
						"label": "Sub-Teams, Hierarchy & Visibility"
					},
					{
						"type": "doc",
						"id": "team-and-access/multi-country-setup-guide",
						"label": "Multi-Country & Multi-Unit Setup Guide"
					},
					{
						"type": "doc",
						"id": "team-and-access/api-and-permissions-reference",
						"label": "API, Permissions Matrix & MCP Reference"
					}
				]
			},
			{
				"type": "category",
				"label": "Webhooks",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/webhooks/webhooks",
						"label": "Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-integration",
						"label": "Intégration Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-enroll-kyc-webhooks",
						"label": "Webhooks Smart Enroll (KYC)"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-fleet-webhooks",
						"label": "Webhooks SmartFleet"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-reports-webhooks",
						"label": "Webhooks SmartReports"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/reports-b2c-webhooks",
						"label": "Webhooks Reports B2C"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/supported-events",
						"label": "Événements pris en charge"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/the-webhook-object",
						"label": "L'objet Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/create-a-webhook",
						"label": "Créer un Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/retrieve-a-webhook",
						"label": "Récupérer un Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/list-all-webhooks",
						"label": "Lister tous les Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/update-a-webhook",
						"label": "Mettre à jour un Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/delete-a-webhook",
						"label": "Supprimer un Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/test-a-webhook",
						"label": "Tester un Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/rotate-webhook-secret",
						"label": "Rotation du secret Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-events",
						"label": "Événements et renvoi de Webhook"
					},
					webhookEventsSidebar.fr
				]
			},
			{
				"type": "category",
				"label": "Rétention et effacement des données",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/data-retention/data-retention-overview",
						"label": "Data Retention & Privacy APIs"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/the-data-retention-policy-object",
						"label": "The Data Retention Policy Object"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/retrieve-data-retention-policy",
						"label": "Retrieve Retention Policy"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/update-client-retention-policy",
						"label": "Update Account Retention Policy"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/update-project-retention-policy",
						"label": "Update Project Retention Policy"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/delete-document-validation-files",
						"label": "Delete Document Files"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/delete-app-registration-data",
						"label": "Delete Enrollee Data (Right to Erasure)"
					},
					{
						"type": "doc",
						"id": "resources/data-retention/erase-data-bulk",
						"label": "Bulk Erase Data"
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "VERIFIK LLC",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "legal/privacy-policy",
				"label": "Politique de confidentialité"
			},
			{
				"type": "doc",
				"id": "legal/terms-and-conditions",
				"label": "Conditions générales"
			},
			{
				"type": "doc",
				"id": "legal/service-level-agreement",
				"label": "Accord de niveau de service"
			},
			{
				"type": "doc",
				"id": "legal/billing-policy",
				"label": "Politique de facturation"
			},
			{
				"type": "doc",
				"id": "legal/verifik-for-enterprises-hub-eng",
				"label": "Verifik for Enterprises HUB"
			},
			{
				"type": "doc",
				"id": "legal/smartcheck-terms-and-conditions-of-use",
				"label": "Conditions d'utilisation SmartCheck"
			}
		]
	},
	{
		"type": "category",
		"label": "Feuille de route",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "roadmap/roadmap-2026",
				"label": "Feuille de route 2026"
			}
		]
	},
	{
		"type": "category",
		"label": "Référence",
		"collapsible": true,
		"items": [
			{
				"type": "doc",
				"id": "reference/endpoint-doc-index",
				"label": "Endpoint Index"
			}
		]
	}
],
};

export default sidebars;
