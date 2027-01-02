// @ts-check

/**
 * French sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
 * Run `npm run check-sidebar-parity` after changing any sidebar.
 *
 * @type {import('@docusaurus/plugin-content-docs').SidebarsConfig}
 */
import fs from "node:fs";

const webhookEventsSidebar = JSON.parse(
	fs.readFileSync(new URL("./src/data/webhook-events-sidebar.generated.json", import.meta.url), "utf8")
);

const sidebars = {
	tutorialSidebar: [
		{
			type: "doc",
			id: "intro",
			label: "Accueil",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "Référence API",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "IA et MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "Agent Skills",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "Démos interactives",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDK & bibliothèques",
		},
		{
			type: "doc",
			id: "plans-and-pricing/plans-and-pricing",
			label: "Forfaits et tarifs",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "Journal des modifications",
		},
		{
			type: "category",
			label: "Authentification",
			collapsible: true,
			collapsed: true,
			items: [
				"authentication/api-key-access-via-email",
				"authentication/api-key-access-via-phone",
				"authentication/renew-your-token-jwt",
				"authentication/create-new-token-and-revoke-previous-tokens",
			],
		},
		{
			type: "category",
			label: "Clients",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/account-information",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Produits Smart",
			collapsible: true,
			collapsed: true,
			items: [
				"smartcheck/smartcheck",
				{
					type: "category",
					label: "SmartBatch",
					collapsible: true,
					collapsed: true,
					items: [
						"smart-batch/smart-batch",
						"smart-batch/async-queue",
					],
				},
				{
					type: "category",
					label: "SmartReports",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "doc",
							id: "smart-reports/smart-reports",
							label: "Présentation générale",
						},
						"smart-reports/visual-walkthrough",
						{
							type: "doc",
							id: "smart-reports/headless-api-guide",
							label: "Guide API Headless",
						},
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "Rapports",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "Exécuter un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "Lister les SmartReports",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "Créer un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "Consulter un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "Mettre à jour un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "Supprimer un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "Générer le PDF d'un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "Télécharger le PDF d'un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "Obtenir le HTML d'un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "Envoyer un SmartReport par e-mail",
								},
							],
						},
						{
							type: "category",
							label: "Modèles de rapports",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-templates",
									label: "Lister les modèles de rapports",
								},
								"smart-reports/create-a-report-template",
								{
									type: "doc",
									id: "smart-reports/retrieve-a-report-template",
									label: "Consulter un modèle de rapport",
								},
								"smart-reports/get-branding-entitlement",
								"smart-reports/update-a-report-template",
								"smart-reports/delete-a-report-template",
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "Générer la mise en page (IA)",
								},
								{
									type: "doc",
									id: "smart-reports/preview-template-html",
									label: "Prévisualiser le HTML du modèle",
								},
								{
									type: "doc",
									id: "smart-reports/introspect-sample-data",
									label: "Introspecter les données d'exemple",
								},
								{
									type: "doc",
									id: "smart-reports/list-theme-starters",
									label: "Lister les thèmes de départ",
								},
								"smart-reports/list-score-profiles",
								"smart-reports/list-simulated-responses",
								{
									type: "doc",
									id: "smart-reports/retrieve-simulated-response",
									label: "Consulter une réponse simulée",
								},
								"smart-reports/send-template-sample",
								"smart-reports/download-template-sample",
							],
						},
						{
							type: "category",
							label: "Préréglages et configurations de lot",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-presets",
									label: "Lister les préréglages de rapports",
								},
								"smart-reports/clone-a-report-preset",
								"smart-reports/list-batch-configurations",
								"smart-reports/create-a-batch-configuration",
								{
									type: "doc",
									id: "smart-reports/retrieve-a-batch-configuration",
									label: "Consulter une configuration de lot",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "Obtenir le schéma d'entrée",
								},
								"smart-reports/update-a-batch-configuration",
								"smart-reports/delete-a-batch-configuration",
							],
						},
						{
							type: "category",
							label: "Exécution par lots",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-smart-batches",
									label: "Lister les lots (SmartBatches)",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-batch",
									label: "Créer un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "Créer un SmartBatch depuis un fichier",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "Consulter un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "Mettre à jour un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "Supprimer un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "Démarrer un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "Estimer le coût d'un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "Consulter la progression",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "Mettre en pause un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "Reprendre un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "Relancer les lignes en échec",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "Relancer des étapes de ligne",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "Annuler un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "Ajouter des lignes à un SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "Obtenir le rapport d'une ligne",
								},
								{
									type: "doc",
									id: "smart-reports/get-configuration-batch-stats",
									label: "Statistiques des lots",
								},
							],
						},
					],
				},
				{
					type: "category",
					label: "Check List",
					collapsible: true,
					collapsed: true,
					items: [
						"check-list/check-list",
						"check-list/check-list-api-companion",
						"check-list/list-all-check-lists",
						"check-list/create-a-check-list",
						"check-list/retrieve-a-check-list",
						"check-list/update-a-check-list",
						"check-list/delete-a-check-list",
					],
				},
				{
					type: "category",
					label: "SmartAccess",
					collapsible: true,
					collapsed: true,
					items: [
						"smartaccess/smartaccess",
						"access/access",
						{
							type: "doc",
							id: "access/console-setup-and-playground",
							label: "Assistant Console et Playground",
						},
						{
							type: "category",
							label: "SDKs",
							link: {
								type: "doc",
								id: "access/sdks/index",
							},
							collapsible: true,
							collapsed: false,
							items: [
								"access/sdks/core",
								"access/sdks/react",
								"access/sdks/nextjs",
								"access/sdks/angular",
							],
						},
						"access/oidc-and-jwks",
						"access/passkeys-magic-links-mfa",
						{
							type: "doc",
							id: "access/security-portal",
							label: "Portail de sécurité hébergé",
						},
						{
							type: "doc",
							id: "access/users-sessions-webhooks",
							label: "Utilisateurs Auth, sessions et webhooks",
						},
						{
							type: "doc",
							id: "access/bot-protection-and-attack-mode",
							label: "Protection anti-bots et Mode Attaque",
						},
						{
							type: "category",
							label: "Authentification Step-Up",
							link: {
								type: "doc",
								id: "access/step-up-authentication",
							},
							collapsible: true,
							collapsed: false,
							items: [
								"access/step-up-methods",
							],
						},
						"access/usage-mau-and-sandbox",
					],
				},
				{
					type: "category",
					label: "SmartEnroll",
					link: {
						type: "doc",
						id: "smartenroll/smartenroll",
					},
					collapsible: true,
					collapsed: true,
					items: [
						"smartenroll/smartenroll-kyc-flow",
						"smartenroll/smartenroll-new-screens",
						"smartenroll/smartenroll-resume",
						"smartenroll/smartenroll-admin-kyc-review",
						"smartenroll/smartenroll-api-companion",
						"smartenroll/data-retention",
						"smart-enroll-self-hosted/smart-enroll-self-hosted",
					],
				},
				{
					type: "category",
					label: "SmartSign",
					link: {
						type: "doc",
						id: "smartsign/smartsign",
					},
					collapsible: true,
					collapsed: true,
					items: [
						"smartsign/signer-guide",
					],
				},
				"smart-scan/smart-scan",
			],
		},
		{
			type: "category",
			label: "Biométrie & Vivacité",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID & Biométrie faciale",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID (Preuves Zero-Knowledge)",
							collapsible: true,
							items: [
								"biometrics/zero-knowledge-face-proofs-overview",
								"biometrics/humanauthn-vs-ur-codes",
								"biometrics/zero-knowledge-face-proofs-encrypt",
								"biometrics/zero-knowledge-face-proofs-encrypt-qr-code",
								"biometrics/zero-knowledge-face-proofs-decrypt",
								"biometrics/zero-knowledge-face-proofs-preview",
							],
						},
						"biometrics/face-image-requirements",
						"biometrics/liveness",
						"biometrics/liveness-score",
						{
							type: "category",
							label: "Comparaison faciale",
							collapsible: true,
							items: [
								"biometrics/compare",
								"biometrics/compare-live",
								"biometrics/compare-with-liveness",
								"biometrics/verify-face",
							],
						},
						{
							type: "category",
							label: "Recherche faciale",
							collapsible: true,
							items: [
								"biometrics/search",
								"biometrics/search-live-face",
								"biometrics/search-active-user",
								"biometrics/search-crops",
								"biometrics/face-validation",
							],
						},
					],
				},
				{
					type: "category",
					label: "Personnes (CRUD)",
					link: {
						type: "doc",
						id: "resources/persons/persons",
					},
					collapsible: true,
					items: [
						"resources/persons/the-person-object",
						"resources/persons/create-a-person",
						"resources/persons/create-a-person-with-liveness",
						"resources/persons/retrieve-a-person",
						"resources/persons/list-all-persons",
						"resources/persons/lookup-a-person",
						"resources/persons/update-a-person",
						"resources/persons/delete-a-person",
					],
				},
				{
					type: "category",
					label: "Collections (CRUD)",
					collapsible: true,
					items: [
						"resources/collections/the-collection-object",
						"resources/collections/create-a-collection",
						"resources/collections/retrieve-a-collection",
						"resources/collections/list-all-collections",
						"resources/collections/update-a-collection",
						"resources/collections/delete-a-collection",
					],
				},
				{
					type: "category",
					label: "Validations biométriques (CRUD)",
					link: {
						type: "doc",
						id: "resources/biometric-validations/biometric-validations",
					},
					collapsible: true,
					items: [
						"resources/biometric-validations/the-biometric-validation-object",
						"resources/biometric-validations/create-a-biometric-validation",
						"resources/biometric-validations/retrieve-a-biometric-validation",
						"resources/biometric-validations/list-all-biometric-validations",
						"resources/biometric-validations/update-a-biometric-validation",
						"resources/biometric-validations/delete-a-biometric-validation",
					],
				},
				{
					type: "category",
					label: "Vivacité documentaire (CRUD)",
					link: {
						type: "doc",
						id: "resources/document-liveness/document-liveness",
					},
					collapsible: true,
					items: [
						"resources/document-liveness/scoring-and-forensics",
						"resources/document-liveness/capture-pricing-and-reliability",
						"resources/document-liveness/the-document-liveness-object",
						"resources/document-liveness/create-a-document-liveness",
						"resources/document-liveness/retrieve-a-document-liveness",
						"resources/document-liveness/list-all-document-liveness",
						"resources/document-liveness/delete-a-document-liveness",
					],
				},
				{
					type: "category",
					label: "Numérisation de documents & OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/scan-prompt",
						"ocr-engines/scan-studio",
						{
							type: "category",
							label: "Modèles Scan Prompt (CRUD)",
							collapsible: true,
							items: [
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-create-a-scan-prompt-template",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-list-of-scan-prompt-templates",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-update-a-scan-prompt-template",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-delete-a-scan-prompt-template",
							],
						},
					],
				},
				{
					type: "category",
					label: "Validations de documents (CRUD)",
					link: {
						type: "doc",
						id: "resources/document-validations/document-validations",
					},
					collapsible: true,
					items: [
						"resources/document-validations/the-document-validation-object",
						"resources/document-validations/create-a-document-validation",
						"resources/document-validations/resources-document-validations-create-an-app-registration-document-validation",
						"resources/document-validations/retrieve-a-document-validation",
						"resources/document-validations/list-all-document-validations",
						"resources/document-validations/update-a-document-validation",
						"resources/document-validations/create-a-name-validation",
						"resources/document-validations/delete-a-document-validation",
					],
				},
			],
		},
		{
			type: "category",
			label: "Communication",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "OTP par e-mail",
				},
				{
					type: "doc",
					id: "communication/sms",
					label: "SMS",
				},
				{
					type: "doc",
					id: "communication/whatsapp",
					label: "WhatsApp",
				},
			],
		},
		{
			type: "category",
			label: "Vérification d'identité",
			link: {
				type: "doc",
				id: "identity/identity-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "identity/argentina",
					label: "🇦🇷 Argentine",
				},
				{
					type: "doc",
					id: "identity/argentina-extra",
					label: "🇦🇷 Argentine — identité étendue",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 Bolivie",
				},
				{
					type: "doc",
					id: "identity/identity-brazil",
					label: "🇧🇷 Brésil",
				},
				{
					type: "doc",
					id: "identity/canada",
					label: "🇨🇦 Canada",
				},
				{
					type: "doc",
					id: "identity/chile",
					label: "🇨🇱 Chili",
				},
				{
					type: "doc",
					id: "identity/chile-taxpayer",
					label: "🇨🇱 Chili — Contribuable (RUT)",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 Chili — Validation de document d'identité",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 Colombie",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombia-identity-documents-guide",
					label: "🇨🇴 Colombie — Guide documents d'identité",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 Colombie — CNI étendu",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 Colombie — Certificat Registraduría",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 Colombie — Citoyen par nom (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 Colombie — Code-barres de la cédula (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 Colombie — Citoyen via Registraduría (SCCRC)",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 Colombie — Registre civil par serial",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 Colombie — Registre civil de mariage",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 Colombie — CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 Colombie — PEP",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 Colombie — PPT",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 Colombie — PEP (AML)",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "Colombie — PEP candidats électoraux",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "Colombie — PEP responsables de partis politiques",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "Colombie — PEP structure du gouvernement",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "Colombie — PEP corps diplomatique",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "Colombie — PEP missions à l'étranger",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 Situation militaire",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 Colombie — Statut de la cédula",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 Colombie — Licence électrique et mécanique",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 Colombie — Licence CPAE",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 Colombie — Licence CPIQ",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 Colombie — Licence SST",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 Costa Rica — Lieu de vote",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 République dominicaine",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 Équateur",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 Équateur — Lieu de vote",
				},
				{
					type: "doc",
					id: "identity/el-salvador",
					label: "🇸🇻 Salvador",
				},
				{
					type: "doc",
					id: "identity/guatemala",
					label: "🇬🇹 Guatemala",
				},
				{
					type: "doc",
					id: "identity/guatemala-extra",
					label: "🇬🇹 Guatemala — Identité étendue",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 Honduras",
				},
				{
					type: "doc",
					id: "identity/honduras/votacion",
					label: "🇭🇳 Honduras — Lieu de vote",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 Citoyen mexicain",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 Mexique — RFC par CURP",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 Mexique — Affiliation ISSSTE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 Mexique — Validation INE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 Mexique — OCR INE",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 Mexique — Licence professionnelle",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 Mexique — Certificat d'études (folio)",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 Panama",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 Panama — Idoneidad d'avocat",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 Panama — Licence JTIA",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 Pérou",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 Pérou — CE étranger",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 Pérou — DNI (données étendues)",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 Pérou — RENACYT et diplômes",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 Espagne",
				},
				{
					type: "doc",
					id: "identity/united-states",
					label: "🇺🇸 États-Unis",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 États-Unis — Code-barres du permis (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 États-Unis — Contrôle croisé du code-barres du permis",
				},
				{
					type: "doc",
					id: "identity/uruguay",
					label: "🇺🇾 Uruguay",
				},
				{
					type: "doc",
					id: "identity/venezuela",
					label: "🇻🇪 Venezuela",
				},
				{
					type: "doc",
					id: "identity/venezuela-foreigner-id",
					label: "🇻🇪 Venezuela — Cédula d'étranger (CEVE)",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 Australie — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 Tchéquie — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 Danemark — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 Estonie — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 France — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 Norvège — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 Pologne — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 Roumanie — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 Slovaquie — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 États-Unis — Citoyen et entreprise individuelle",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "LATAM — Score d'éducation",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 Géolocalisation IP",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 Recherche de téléphone",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 Monde — Téléphone de base",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 Monde — Téléphone et réseaux sociaux",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 Monde — Enrichissement d'identité par téléphone",
				},
			],
		},
		{
			type: "category",
			label: "Vérification d'entreprise",
			link: {
				type: "doc",
				id: "business-validation/business-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "business-validation/argentina",
					label: "🇦🇷 Argentine",
				},
				{
					type: "doc",
					id: "business-validation/bolivia",
					label: "🇧🇴 Bolivie",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-brazil",
					label: "🇧🇷 Brésil",
				},
				{
					type: "doc",
					id: "business-validation/canada",
					label: "🇨🇦 Canada",
				},
				{
					type: "doc",
					id: "business-validation/chilean",
					label: "🇨🇱 Chili",
				},
				{
					type: "doc",
					id: "business-validation/colombia-dian-verification",
					label: "🇨🇴 Colombie — Vérification DIAN",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 Colombie — Fournisseurs fictifs",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 Colombie — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 Colombie — Insolvabilité financière",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 Colombie — Sanctions solidaires",
				},
				{
					type: "doc",
					id: "business-validation/colombia-legal-invoicer-verification",
					label: "🇨🇴 Colombie — Facturier légal",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-colombia-rues-v3",
					label: "🇨🇴 Colombie — Consultation RUES (v3)",
				},
				{
					type: "doc",
					id: "business-validation/rues-complete-v3",
					label: "🇨🇴 Colombie — RUES dossier complet",
				},
				{
					type: "doc",
					id: "business-validation/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "business-validation/ecuador",
					label: "🇪🇨 Équateur",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 Union européenne — Validation TVA (VIES)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 France — Registre des entreprises SIRENE",
				},
				{
					type: "doc",
					id: "business-validation/mexico",
					label: "🇲🇽 Mexique",
				},
				{
					type: "doc",
					id: "business-validation/panama",
					label: "🇵🇦 Panama",
				},
				{
					type: "doc",
					id: "business-validation/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "business-validation/peru",
					label: "🇵🇪 Pérou",
				},
				{
					type: "doc",
					id: "business-validation/spain",
					label: "🇪🇸 Espagne",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 Espagne — Validation du numéro fiscal (NIF / NIE / CIF)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 Royaume-Uni — Recherche d'entreprise",
				},
				{
					type: "doc",
					id: "business-validation/united-states",
					label: "🇺🇸 États-Unis",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 Monde — Identifiant d'entité juridique (GLEIF LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 Australie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 Belgique — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 Tchéquie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 Danemark — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 République dominicaine — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 Estonie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 Finlande — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 Israël — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 Japon — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 Lettonie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 Nouvelle-Zélande — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 Norvège — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 Pologne — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 Portugal — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 Porto Rico — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 Roumanie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 Singapour — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 Slovaquie — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 Suisse — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 Taïwan — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 Trinité-et-Tobago — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 Uruguay — Registre des entreprises",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 Venezuela — Registre des entreprises",
				},
			],
		},
		{
			type: "category",
			label: "Vérification de véhicules",
			link: {
				type: "doc",
				id: "vehicle-validation/vehicle-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "🇦🇷 Argentine",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/argentina",
							label: "Aperçu",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
							label: "Véhicule v3",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
							label: "Buenos Aires - Infractions routières",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
							label: "Buenos Aires - Contrôle technique",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-rto",
							label: "RTO",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/bolivia",
					label: "🇧🇴 Bolivie",
				},
				{
					type: "doc",
					id: "vehicle-validation/vehicle-validation-brazil",
					label: "🇧🇷 Brésil",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile",
					label: "🇨🇱 Chili",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
					label: "🇨🇱 Chili — Transport public",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
					label: "🇨🇱 Chili — Contrôle technique",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
					label: "🇨🇱 Chili — SOAP véhicule",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
					label: "🇨🇱 Chili — SOAP véhicule (par plaque)",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
					label: "🇨🇱 Chili — Véhicule volé",
				},
				{
					type: "category",
					label: "🇨🇴 Colombie",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/colombia",
							label: "Vue d'ensemble",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
							label: "Bogotá — taxe véhicule",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
							label: "Bogotá — amendes véhicule",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
							label: "Medellín - Amendes",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
							label: "Bogotá — accidents",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
							label: "Bogotá — Pico y Placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
							label: "Bogotá — taxi par plaque",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
							label: "Bogotá - taxi par carte de contrôle",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
							label: "Fasecolda — valeur par plaque",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
							label: "Fasecolda — valeur par code",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
							label: "Fasecolda — sinistres",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
							label: "RUNT — véhicule par plaque (complet)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
							label: "RUNT — véhicule par plaque uniquement",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
							label: "SIBGA — valeur commerciale",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
							label: "RUNT — véhicule par plaque (simplifié)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
							label: "RUNT — véhicule (base)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
							label: "RUNT — propriétaires par plaque",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
							label: "RUNT — par NIV",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
							label: "RUNT - SOAT et RTM",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
							label: "SIMIT - Amendes",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
							label: "SIMIT - Détail comparendo",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
							label: "SIMIT - Accords de paiement",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
							label: "SIMIT - Résolutions",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
							label: "SIMIT — Suspensions",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
							label: "SIMIT - Requête générale par pièce d'identité",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
							label: "SIMIT - Requête générale par plaque",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
							label: "SISCONMP — formation transport",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica/traffic-infractions",
					label: "🇨🇷 Costa Rica — Infractions routières",
				},
				{
					type: "doc",
					id: "vehicle-validation/canada/ontario-plate",
					label: "🇨🇦 Canada — Expiration plaque Ontario",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador",
					label: "🇪🇨 Équateur",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 Équateur — Véhicule par plaque v3",
				},
				{
					type: "doc",
					id: "vehicle-validation/mexico",
					label: "🇲🇽 Mexique",
				},
				{
					type: "doc",
					id: "vehicle-validation/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "vehicle-validation/spain",
					label: "🇪🇸 Espagne",
				},
				{
					type: "category",
					label: "🇵🇪 Pérou",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/peru",
							label: "Vue d'ensemble",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-information",
							label: "Véhicule par plaque",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-v3",
							label: "Véhicule par plaque (v3)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-insurance",
							label: "Assurance SOAT",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-setare-arequipa",
							label: "Permis taxi SETARE Arequipa",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-citv",
							label: "Inspection technique (CITV)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-sat-captura",
							label: "Ordre de capture (SAT Lima)",
						},
					],
				},
				{
					type: "category",
					label: "🇺🇸 États-Unis",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-by-vin",
							label: "Véhicule par VIN",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 États-Unis — Rappels de sécurité des véhicules",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Permis de conduire",
			link: {
				type: "doc",
				id: "driver-validation/driver-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license",
					label: "🇨🇴 Colombie — RUNT permis (Premium)",
				},
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
					label: "🇨🇴 Colombie — RUNT permis (Basique)",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license",
					label: "🇨🇱 Chili — Permis de conduire",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license-block",
					label: "🇨🇱 Chili — Blocage permis de conduire (Registro Civil)",
				},
				{
					type: "doc",
					id: "driver-validation/peru-driver-license",
					label: "🇵🇪 Pérou — Permis de conduire",
				},
				{
					type: "doc",
					id: "driver-validation/florida-driver-license",
					label: "🇺🇸 Floride — Permis de conduire",
				},
				{
					type: "doc",
					id: "driver-validation/kansas-driver-license",
					label: "🇺🇸 Kansas — Permis de conduire",
				},
				{
					type: "doc",
					id: "driver-validation/ontario-driver-license",
					label: "🇨🇦 Ontario — Permis de conduire",
				},
			],
		},
		{
			type: "category",
			label: "Vérification d'antécédents",
			link: {
				type: "doc",
				id: "background-check",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "background-check/brazil",
					label: "🇧🇷 Brésil",
				},
				{
					type: "doc",
					id: "background-check/argentina-certificate-verify",
					label: "🇦🇷 Casier judiciaire",
				},
				{
					type: "doc",
					id: "background-check/chile-certificate-verify",
					label: "🇨🇱 Registro Civil",
				},
				{
					type: "doc",
					id: "background-check/chile-antecedentes",
					label: "🇨🇱 Chili — Extrait de casier judiciaire",
				},
				{
					type: "doc",
					id: "background-check/chile-d80",
					label: "🇨🇱 Chili — Registre des transports (D80)",
				},
				{
					type: "doc",
					id: "background-check/united-states-passport-entries",
					label: "🇺🇸 États-Unis — Passeport et entrées aux États-Unis",
				},
				{
					type: "doc",
					id: "background-check/colombia-public-contracts",
					label: "🇨🇴 Contrats publics",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-record-check",
					label: "🇨🇴 Casier judiciaire (Police)",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures",
					label: "🇨🇴 Mesures correctives (RNMC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures-premium",
					label: "🇨🇴 Colombie — Police RNMC premium",
				},
				{
					type: "doc",
					id: "background-check/colombia-comptroller-certificate",
					label: "🇨🇴 Contraloría",
				},
				{
					type: "doc",
					id: "background-check/colombia-disciplinary-records-attorneys-office",
					label: "🇨🇴 Discipline (Procuraduría)",
				},
				{
					type: "doc",
					id: "background-check/colombia-inpec",
					label: "🇨🇴 INPEC",
				},
				{
					type: "doc",
					id: "background-check/colombia-rui",
					label: "🇨🇴 Colombie — Classification RUI",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 Colombie — Sanctions disciplinaires (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 Colombie — Transparence anticorruption (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 Colombie — Tribunaux d'exécution des peines (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 Pérou — Personnes politiquement exposées (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 Brésil — Personnes politiquement exposées (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 Chili — Personnes politiquement exposées (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 Argentine — Personnes politiquement exposées (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 Panama — Personnes politiquement exposées (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 Belgique — PPE",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 Bolivie — PPE",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 Biélorussie — PPE",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 Canada — PPE",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 Costa Rica — PPE",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 Cuba — PPE",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 Allemagne — PPE",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 Équateur — PPE",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 Estonie — PPE",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 Espagne — PPE",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 Finlande — PPE",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 France — PPE",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 Guatemala — PPE",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 Honduras — PPE",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 Islande — PPE",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 Lituanie — PPE",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 Lettonie — PPE",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 Mexique — PPE",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 Nicaragua — PPE",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 Pays-Bas — PPE",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 Norvège — PPE",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 Pologne — PPE",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 Paraguay — PPE",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 Suède — PPE",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 Salvador — PPE",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 Uruguay — PPE",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 Venezuela — PPE",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 Monde — PPE",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 Médias défavorables et Google News RSS",
				},
				{
					type: "doc",
					id: "background-check/dea-background-check",
					label: "🌐 DEA",
				},
				{
					type: "doc",
					id: "background-check/europol-background-check",
					label: "🌐 Europol",
				},
				{
					type: "doc",
					id: "background-check/fbi-background-check",
					label: "🌐 FBI",
				},
				{
					type: "doc",
					id: "background-check/interpol-background-check",
					label: "🌐 Interpol",
				},
				{
					type: "doc",
					id: "background-check/ofac-background-check",
					label: "🌐 OFAC",
				},
				{
					type: "doc",
					id: "background-check/onu-background-check",
					label: "🌐 ONU",
				},
				{
					type: "doc",
					id: "background-check/international/cia-world-leaders",
					label: "🌐 Dirigeants mondiaux CIA (PEP)",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 Liste consolidée de contrôle des États-Unis (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 Plus recherchés du DSS (Rewards for Justice)",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 Plus recherchés du Secret Service",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 Terroristes et liste d'exclusion du Département d'État",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 Sanctions et poursuites de la SEC",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 Terroristes UE (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 Sanctions financières de l'UE (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 Sanctions consolidées OFSI du Royaume-Uni",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 Liste d'exclusion de la Banque mondiale",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 Sanctions de la BID",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 Base de données Offshore Leaks de l'ICIJ",
				},
				{
					type: "category",
					label: "Listes de surveillance et sanctions",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "category",
							label: "États-Unis",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/anti-kleptocracy-visa",
									label: "🇺🇸 Restrictions de visa pour anticorruption et droits humains",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 Withhold Release Orders et constats du CBP",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 Mesures spéciales 311 et 9714 du FinCEN",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 Liste restreinte Cuba du département d'État",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 Déchéances AECA de la DDTC des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 Sanctions et accords de supervision de la DDTC des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 Entreprises militaires chinoises du département de la Défense des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 Covered List de la FCC des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 Banques en faillite de la FDIC des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 Mesures d'exécution de la Réserve fédérale des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 Mesures d'exécution de la FINRA des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 Fugitifs les plus recherchés de l'ICE des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 Mesures d'exécution de l'OCC des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 Liste des demandeurs de l'Office of Antiboycott Compliance des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 Exclusions d'achats SAM des États-Unis",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 Exclusions législatives spéciales des États-Unis",
								},
							],
						},
						{
							type: "category",
							label: "Union européenne",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 Interdictions de voyage consolidées de l'UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 Entités sanctionnées au Journal officiel du Conseil de l'UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 Sanctions de l'ESMA de l'UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 Suspensions et retraits de l'ESMA de l'UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 Carte des sanctions de l'UE",
								},
							],
						},
						{
							type: "category",
							label: "International",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/argentina-repet",
									label: "🇦🇷 Sanctions RePET de l'Argentine",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 Liste consolidée des sanctions australiennes",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 Restrictions de financement du terrorisme de la Banque nationale d'Autriche",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 Liste nationale de l'Azerbaïdjan",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 Sanctions financières belges",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 Personnes d'intérêt de Bulgarie",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 Liste consolidée des sanctions autonomes du Canada",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 Loi canadienne sur le blocage des biens de dirigeants étrangers corrompus",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 Entités terroristes inscrites du Canada",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 Organisations de recherche désignées du Canada",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 Recherche sur les sanctions de la Chine",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 Sanctions nationales de la République tchèque",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 Liste nationale terroriste de l'Égypte",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 Liste de la loi estonienne sur les sanctions internationales",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 Liste des services financiers illégaux de l'AMF",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 Sanctions réglementaires de l'AMF",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 Registre national des gels d'avoirs",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 Liste Otkhozoria–Tatunashvili de Géorgie",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 Fugitifs recherchés par le BKA d'Allemagne",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 Interdictions et administrateurs frappés d'interdiction de la FSC de Guernesey",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 Entités exclues de la NSE de l'Inde",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 Organisations interdites du ministère de l'Intérieur indien",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 Liste indonésienne des terroristes présumés (DTTOT)",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 Liste de sanctions de l'Iran",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 Ordonnances de suppression d'organisations illicites d'Irlande",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 Administrateurs frappés d'interdiction de la FSA de l'île de Man",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 Liste des portefeuilles crypto sanctionnés d'Israël",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 Organisations terroristes et associations non autorisées d'Israël",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 Désignations d'Israël sur la diffusion et le financement d'ADM",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 Sanctions économiques du Japon et liste des personnes éligibles",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 Liste des utilisateurs finaux du METI du Japon",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 Listes terroristes et de financement du terrorisme du Kazakhstan",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 Liste nationale du Kirghizistan",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 Sanctions de la CRF de Lettonie",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 Liste de sanctions de la loi Magnitski de Lettonie",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 Personnes désignées de Lituanie – amendements Magnitski",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 Services financiers illégaux de Lituanie",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 Opérateurs de jeux illégaux de Lituanie",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 Sanctions internationales de Lituanie",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 Sanctions administratives du Luxembourg",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 Liste d'alerte aux consommateurs financiers de Malaisie",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 Liste de sanctions du MOHA de Malaisie",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 Mesures de l'AOB de la Securities Commission de Malaisie",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 Liste d'alerte aux investisseurs de la Securities Commission de Malaisie",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 Sanctions de Moldavie – terrorisme et ADM",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 Liste nationale de gel des fonds de Monaco",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 Personnes ou groupes interdits du Népal",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 Liste nationale de sanctions terrorisme des Pays-Bas",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 Liste nationale de recherche de la police des Pays-Bas",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 Entités terroristes désignées de Nouvelle-Zélande",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 Sanctions de la Nouvelle-Zélande visant la Russie",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 Liste de sanctions du Nigeria",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 Observation et exclusion de Norges Bank",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 Entreprises liées aux colonies en Cisjordanie selon le HCDH",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 Personnes proscrites de la NACTA du Pakistan",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 Liste locale de gel de l'Autorité monétaire de Palestine",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 Personnes les plus recherchées des Philippines – région de la Cordillère",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 Avis de la SEC des Philippines",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 Liste polonaise des personnes et entités soumises à des sanctions",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 Sanctions polonaises – blanchiment et financement du terrorisme",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 Registre unifié des personnes et entités sanctionnées du Qatar",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 Roumanie : terroristes présumés, décision 1.272/2005",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 Liste nationale serbe des personnes désignées",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 Sanctions financières ciblées de Singapour",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 Sanctions financières ciblées d'Afrique du Sud",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 Personnes recherchées d'Afrique du Sud",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 Liste des personnes les plus recherchées de la police nationale d'Espagne",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 Décisions définitives de la FINMA",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 Liste d'avertissement de la FINMA",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 Sanctions et embargos du SECO",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 Liste des personnes désignées de Thaïlande",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 Liste de sanctions de gel des avoirs de Türkiye (MASAK)",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 Liste des terroristes recherchés du ministère de l'Intérieur de Türkiye",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 Administrateurs frappés d'interdiction de Companies House",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 Interdictions d'investissement HMT/OFSI du Royaume-Uni",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 Personnes les plus recherchées de la NCA du Royaume-Uni",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 Groupes ou organisations terroristes proscrits du Royaume-Uni",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 Registre d'État des sanctions du NSDC d'Ukraine",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 Liste noire du SFMS d'Ukraine",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 Liste terroriste locale des Émirats arabes unis",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "Liste — Personnes disqualifiées BCB du Brésil",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "Liste — Disqualification TCU du service public au Brésil",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "Liste — Portefeuilles crypto Lazarus du FBI",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "Liste — Adresses ransomware ransomwhe.re",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Registres électoraux",
			link: {
				type: "doc",
				id: "voting-records/voting-records",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/voting",
					label: "🇨🇴 Colombie — Lieu de vote (Registraduría)",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 Inde — Recherche de nom EPIC (Voter ID)",
				},
				{
					type: "doc",
					id: "legal/voting-eci-epic",
					label: "🇮🇳 Inde — Lieu de vote EPIC",
				},
			],
		},
		{
			type: "category",
			label: "Santé",
			link: {
				type: "doc",
				id: "health/health",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "identity/argentina-health-worker",
					label: "🇦🇷 Argentine — Professionnels de santé (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 Brésil — Professionnels médicaux (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 Chili — Professionnels de santé (RNPI)",
				},
				{
					type: "doc",
					id: "legal/health",
					label: "🇨🇴 Colombie — API santé",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 Colombie — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 Colombie — ADRES",
				},
				{
					type: "doc",
					id: "legal/verify-colombian-affiliations",
					label: "🇨🇴 Colombie — Santé et sécurité sociale",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 Mexique — Licence de professionnel de santé",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 Panama — Professionnels de santé (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 Exclusions sanitaires HHS OIG (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "Vérifications légales",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/lawyer-verification",
					label: "🇨🇴 Vérification d'avocat colombien",
				},
				{
					type: "doc",
					id: "legal/colombian-legal-processes",
					label: "🇨🇴 Procédures judiciaires colombiennes",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 Colombie — Conciliation et insolvabilité",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-records",
					label: "🇨🇴 Colombie — Antécédents judiciaires",
				},
				{
					type: "doc",
					id: "legal/retrieve-details-of-a-legal-process-by-number",
					label: "🇨🇴 Détails d'une procédure judiciaire colombienne",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 Colombie — Procédure par radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 Colombie — Corporations SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 Colombie — Procédures SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 Colombie — Publications judiciaires",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 Colombie — Audiences par radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 Colombie — Agenda des audiences",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 Colombie — Dossier Fiscalía",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 Colombie — Procédures TYBA",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 Colombie — Suivi judiciaire",
				},
				{
					type: "doc",
					id: "legal/certificate-of-validity-for-legal-professionals",
					label: "🇨🇴 Validité des professionnels du droit colombiens",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 Colombie — COPNIA par document",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 Colombie — COPNIA par matrícula",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-number",
					label: "🇨🇴 Colombie — Agent public par numéro (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-name",
					label: "🇨🇴 Colombie — Agent public par nom (SIGEP)",
				},
			],
		},
		{
			type: "category",
			label: "Ressources",
			collapsible: true,
			collapsed: true,
			items: [
				"resources/app-features/app-features",
				{
					type: "category",
					label: "Projets",
					collapsible: true,
					items: [
						"resources/projects/projects",
						"resources/projects/the-project-object",
						"resources/projects/projects-list",
						"resources/projects/projects-show",
						"resources/projects/projects-create",
						"resources/projects/projects-update",
						"resources/projects/projects-delete",
					],
				},
				{
					type: "category",
					label: "Flux de projet",
					collapsible: true,
					items: [
						"resources/project-flows/project-flows",
						"resources/project-flows/the-project-flow-object",
						"resources/project-flows/project-flows-update",
						"resources/project-flows/project-flows-delete",
					],
				},
				{
					type: "category",
					label: "Connexions d'application",
					collapsible: true,
					items: [
						"resources/app-logins/app-logins",
						"resources/app-logins/the-app-login-object",
						"resources/app-logins/create-an-app-login",
						"resources/app-logins/retrieve-an-app-login",
						"resources/app-logins/list-all-app-logins",
						"resources/app-logins/create-an-app-login-biometric-validation",
						"resources/app-logins/validate-an-app-login-biometric-validation",
						"resources/app-logins/email-access-example",
					],
				},
				{
					type: "category",
					label: "Inscriptions d'application",
					collapsible: true,
					items: [
						"resources/app-registrations/app-registrations",
						"resources/app-registrations/the-app-registration-object",
						"resources/app-registrations/create-an-app-registration",
						"resources/app-registrations/retrieve-an-app-registration",
						"resources/app-registrations/resend-an-app-registration-link",
						"resources/app-registrations/list-all-app-registrations",
						"resources/app-registrations/create-an-app-registration-biometric-validation",
						"resources/app-registrations/create-an-app-registration-document-validation",
						"resources/app-registrations/create-an-app-registration-email-validation",
						"resources/app-registrations/create-an-app-registration-phone-validation",
						"resources/app-registrations/validate-an-app-registration-email-validation",
						"resources/app-registrations/validate-an-app-registration-phone-validation",
						"resources/app-registrations/sync-app-registration-status",
					],
				},
				{
					type: "category",
					label: "Crédits",
					collapsible: true,
					items: [
						"resources/credits/credits",
						"resources/credits/the-credit-object",
						"resources/credits/list-all-credit-records",
						"resources/credits/retrieve-a-credit-record",
					],
				},
				{
					type: "category",
					label: "Validations d'e-mail",
					collapsible: true,
					items: [
						"resources/email-validations/email-validations",
						"resources/email-validations/the-email-validation-object",
						"resources/email-validations/create-an-email-validation",
						"resources/email-validations/retrieve-an-email-validation",
						"resources/email-validations/list-all-email-validations",
						"resources/email-validations/validate-an-email-validation",
					],
				},
				{
					type: "category",
					label: "Validations téléphoniques",
					collapsible: true,
					items: [
						"resources/phone-validations/phone-validations",
						"resources/phone-validations/the-phone-validation-object",
						"resources/phone-validations/create-a-manual-phone-validation",
						"resources/phone-validations/create-a-phone-validation",
						"resources/phone-validations/retrieve-a-phone-validation",
						"resources/phone-validations/list-all-phone-validations",
						"resources/phone-validations/validate-a-phone-validation",
						"phone-validations/sms-and-whatsapp-prices",
					],
				},
				{
					type: "category",
					label: "Tickets de support",
					collapsible: true,
					items: [
						"resources/support-tickets/support-tickets",
						"resources/support-tickets/the-support-ticket-object",
						"resources/support-tickets/sla-ans-policy",
						"resources/support-tickets/create-a-support-ticket",
						"resources/support-tickets/retrieve-a-support-ticket",
						"resources/support-tickets/list-all-support-tickets",
					],
				},
				{
					type: "doc",
					id: "resources/usage/usage",
					label: "API d'utilisation",
				},
				{
					type: "category",
					label: "Centres de coûts",
					collapsible: true,
					items: [
						"resources/cost-centers/cost-centers",
						"resources/cost-centers/the-cost-center-object",
						"resources/cost-centers/create-a-cost-center",
						"resources/cost-centers/retrieve-a-cost-center",
						"resources/cost-centers/list-all-cost-centers",
						"resources/cost-centers/update-a-cost-center",
						"resources/cost-centers/delete-a-cost-center",
					],
				},
				{
					type: "category",
					label: "Gestion d'équipe et d'accès",
					collapsible: true,
					items: [
						"team-and-access/overview-and-roles",
						"team-and-access/sub-teams-and-visibility",
						"team-and-access/multi-country-setup-guide",
						"team-and-access/api-and-permissions-reference",
					],
				},
				{
					type: "category",
					label: "Webhooks",
					collapsible: true,
					items: [
						"resources/webhooks/webhooks",
						"resources/webhooks/webhook-integration",
						"resources/webhooks/smart-enroll-kyc-webhooks",
						"resources/webhooks/smart-fleet-webhooks",
						"resources/webhooks/smart-reports-webhooks",
						"resources/webhooks/reports-b2c-webhooks",
						"resources/webhooks/supported-events",
						"resources/webhooks/the-webhook-object",
						"resources/webhooks/create-a-webhook",
						{
							type: "doc",
							id: "resources/webhooks/retrieve-a-webhook",
							label: "Récupérer un Webhook",
						},
						"resources/webhooks/list-all-webhooks",
						{
							type: "doc",
							id: "resources/webhooks/update-a-webhook",
							label: "Mettre à jour un Webhook",
						},
						{
							type: "doc",
							id: "resources/webhooks/delete-a-webhook",
							label: "Supprimer un Webhook",
						},
						"resources/webhooks/test-a-webhook",
						"resources/webhooks/rotate-webhook-secret",
						"resources/webhooks/webhook-events",
						webhookEventsSidebar.fr,
					],
				},
				{
					type: "category",
					label: "Rétention et effacement des données",
					collapsible: true,
					items: [
						"resources/data-retention/data-retention-overview",
						"resources/data-retention/the-data-retention-policy-object",
						"resources/data-retention/retrieve-data-retention-policy",
						"resources/data-retention/update-client-retention-policy",
						"resources/data-retention/update-project-retention-policy",
						"resources/data-retention/delete-document-validation-files",
						"resources/data-retention/delete-app-registration-data",
						"resources/data-retention/erase-data-bulk",
					],
				},
			],
		},
		{
			type: "category",
			label: "Verifik LLC",
			collapsible: true,
			collapsed: true,
			items: [
				"legal/privacy-policy",
				"legal/terms-and-conditions",
				"legal/service-level-agreement",
				{
					type: "doc",
					id: "legal/billing-policy",
					label: "Politique de facturation",
				},
				"legal/verifik-for-enterprises-hub-eng",
				"legal/smartcheck-terms-and-conditions-of-use",
			],
		},
		{
			type: "category",
			label: "Feuille de route",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "roadmap/roadmap-2026",
					label: "Feuille de route 2026",
				},
			],
		},
		{
			type: "category",
			label: "Référence",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
