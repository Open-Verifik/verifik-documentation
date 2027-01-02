// @ts-check

/**
 * Portuguese sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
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
			label: "Início",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "Referência da API",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "IA e MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "Agent Skills",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "Demos interativos",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDKs e bibliotecas",
		},
		{
			type: "doc",
			id: "plans-and-pricing/plans-and-pricing",
			label: "Planos e preços",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "Histórico de alterações",
		},
		{
			type: "category",
			label: "Autenticação",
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
			label: "Clientes",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/account-information",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Produtos Smart",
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
							label: "Visão geral",
						},
						"smart-reports/visual-walkthrough",
						"smart-reports/headless-api-guide",
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "Relatórios",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "Executar um SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "Listar SmartReports",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "Criar um SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "Consultar um SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "Atualizar um SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "Excluir um SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "Gerar PDF do SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "Baixar PDF do SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "Obter HTML do SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "Enviar SmartReport por e-mail",
								},
							],
						},
						{
							type: "category",
							label: "Modelos de Relatório",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-templates",
									label: "Listar modelos de relatório",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-report-template",
									label: "Criar modelo de relatório",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-report-template",
									label: "Consultar modelo de relatório",
								},
								"smart-reports/get-branding-entitlement",
								{
									type: "doc",
									id: "smart-reports/update-a-report-template",
									label: "Atualizar modelo de relatório",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-report-template",
									label: "Excluir modelo de relatório",
								},
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "Gerar layout de modelo (IA)",
								},
								{
									type: "doc",
									id: "smart-reports/preview-template-html",
									label: "Pré-visualizar HTML do modelo",
								},
								{
									type: "doc",
									id: "smart-reports/introspect-sample-data",
									label: "Introspeccionar dados de amostra",
								},
								"smart-reports/list-theme-starters",
								"smart-reports/list-score-profiles",
								"smart-reports/list-simulated-responses",
								{
									type: "doc",
									id: "smart-reports/retrieve-simulated-response",
									label: "Consultar resposta simulada",
								},
								{
									type: "doc",
									id: "smart-reports/send-template-sample",
									label: "Enviar amostra do modelo",
								},
								{
									type: "doc",
									id: "smart-reports/download-template-sample",
									label: "Baixar amostra do modelo",
								},
							],
						},
						{
							type: "category",
							label: "Predefinições e Configurações de Lote",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-presets",
									label: "Listar predefinições de relatório",
								},
								{
									type: "doc",
									id: "smart-reports/clone-a-report-preset",
									label: "Clonar predefinição de relatório",
								},
								"smart-reports/list-batch-configurations",
								{
									type: "doc",
									id: "smart-reports/create-a-batch-configuration",
									label: "Criar configuração de lote",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-batch-configuration",
									label: "Consultar configuração de lote",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "Obter esquema de entrada",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-batch-configuration",
									label: "Atualizar configuração de lote",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-batch-configuration",
									label: "Excluir configuração de lote",
								},
							],
						},
						{
							type: "category",
							label: "Execução em Lote",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-smart-batches",
									label: "Listar lotes (SmartBatches)",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-batch",
									label: "Criar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "Criar SmartBatch a partir de arquivo",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "Consultar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "Atualizar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "Excluir SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "Iniciar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "Estimar custo do SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "Consultar progresso do SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "Pausar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "Retomar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "Repetir linhas com falha",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "Repetir etapas de linha",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "Cancelar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "Adicionar linhas ao SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "Obter relatório da linha",
								},
								{
									type: "doc",
									id: "smart-reports/get-configuration-batch-stats",
									label: "Estatísticas de lotes",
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
							label: "Assistente no Console e Playground",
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
							label: "Portal de Segurança hospedado",
						},
						{
							type: "doc",
							id: "access/users-sessions-webhooks",
							label: "Usuários, sessões e webhooks assinados",
						},
						{
							type: "doc",
							id: "access/bot-protection-and-attack-mode",
							label: "Proteção contra bots e Attack Mode",
						},
						{
							type: "category",
							label: "Autenticação Step-Up",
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
			label: "Biometria e Vivacidade",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID e Biometria facial",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID (Provas Zero-Knowledge)",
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
							label: "Comparação facial",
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
							label: "Pesquisa facial",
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
					label: "Pessoas (CRUD)",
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
					label: "Coleções (CRUD)",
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
					label: "Validações biométricas (CRUD)",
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
					label: "Vivacidade de documentos (CRUD)",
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
					label: "Digitalização de documentos e OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/scan-prompt",
						"ocr-engines/scan-studio",
						{
							type: "category",
							label: "Templates Scan Prompt (CRUD)",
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
					label: "Validações de documentos (CRUD)",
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
			label: "Comunicação",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "OTP por e-mail",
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
			label: "Verificação de identidade",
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
					label: "🇦🇷 Argentina",
				},
				{
					type: "doc",
					id: "identity/argentina-extra",
					label: "🇦🇷 Argentina — identidade ampliada",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 Bolívia",
				},
				{
					type: "doc",
					id: "identity/identity-brazil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "identity/canada",
					label: "🇨🇦 Canadá",
				},
				{
					type: "doc",
					id: "identity/chile",
					label: "🇨🇱 Chile",
				},
				{
					type: "doc",
					id: "identity/chile-taxpayer",
					label: "🇨🇱 Chile — Contribuinte (RUT)",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 Chile — Validação de documento de identidade",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 Colômbia",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombia-identity-documents-guide",
					label: "🇨🇴 Colômbia — Guia de documentos",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 Colômbia — RG estendido",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 Colômbia — Certificado Registraduría",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 Colômbia — Cidadão por nome (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 Colômbia — Código de barras da cédula (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 Colômbia — Cidadão via Registraduría (SCCRC)",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 Colômbia — Registro civil por serial",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 Colômbia — Registro civil de casamento",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 Colômbia — CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 Colômbia — PEP",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 Colômbia — PPT",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 Colômbia — PEP (AML)",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "Colômbia — PEP candidatos eleitorais",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "Colômbia — PEP dirigentes de partidos políticos",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "Colômbia — PEP estrutura de governo",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "Colômbia — PEP corpo diplomático",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "Colômbia — PEP missões no exterior",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 Situação militar",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 Colômbia — Estado da cédula",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 Colômbia — Licença elétrica e mecânica",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 Colômbia — Licença CPAE",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 Colômbia — Licença CPIQ",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 Colômbia — Licença SST",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 Costa Rica — Local de votação",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 República Dominicana",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 Equador",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 Equador — Local de votação",
				},
				{
					type: "doc",
					id: "identity/el-salvador",
					label: "🇸🇻 El Salvador",
				},
				{
					type: "doc",
					id: "identity/guatemala",
					label: "🇬🇹 Guatemala",
				},
				{
					type: "doc",
					id: "identity/guatemala-extra",
					label: "🇬🇹 Guatemala — Extra",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 Honduras",
				},
				{
					type: "doc",
					id: "identity/honduras/votacion",
					label: "🇭🇳 Honduras — Local de votação",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 Cidadão mexicano",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 México — RFC por CURP",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 México — Afiliação ISSSTE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 México — Validação INE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 México — OCR INE",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 México — Licença profissional",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 México — Certificado de estudos (folio)",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 Panamá",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 Panamá — Idoneidade de advogado",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 Panamá — Licença JTIA",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 Paraguai",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 Peru",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 Peru — Cédula de estrangeiro (CE)",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 Peru — DNI (dados estendidos)",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 Peru — RENACYT e graus",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 Espanha",
				},
				{
					type: "doc",
					id: "identity/united-states",
					label: "🇺🇸 Estados Unidos",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 Estados Unidos — Código de barras da habilitação (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 Estados Unidos — Verificação cruzada do código de barras da habilitação",
				},
				{
					type: "doc",
					id: "identity/uruguay",
					label: "🇺🇾 Uruguai",
				},
				{
					type: "doc",
					id: "identity/venezuela",
					label: "🇻🇪 Venezuela",
				},
				{
					type: "doc",
					id: "identity/venezuela-foreigner-id",
					label: "🇻🇪 Venezuela — Cédula de estrangeiro (CEVE)",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 Austrália — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 Chéquia — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 Dinamarca — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 Estônia — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 França — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 Noruega — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 Polônia — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 Romênia — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 Eslováquia — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 Estados Unidos — Cidadão e empresário individual",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "LATAM — Score de educação",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 Geolocalização IP",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 Consulta de telefone",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 Global — Telefone básico",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 Global — Telefone e redes sociais",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 Global — Enriquecimento de identidade por telefone",
				},
			],
		},
		{
			type: "category",
			label: "Verificação empresarial",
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
					label: "🇦🇷 Argentina",
				},
				{
					type: "doc",
					id: "business-validation/bolivia",
					label: "🇧🇴 Bolívia",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-brazil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "business-validation/canada",
					label: "🇨🇦 Canadá",
				},
				{
					type: "doc",
					id: "business-validation/chilean",
					label: "🇨🇱 Chile",
				},
				{
					type: "doc",
					id: "business-validation/colombia-dian-verification",
					label: "🇨🇴 Colômbia — Verificação DIAN",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 Colômbia — Fornecedores fictícios",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 Colômbia — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 Colômbia — Insolvência financeira",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 Colômbia — Sanções solidárias",
				},
				{
					type: "doc",
					id: "business-validation/colombia-legal-invoicer-verification",
					label: "🇨🇴 Colômbia — Faturador legal",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-colombia-rues-v3",
					label: "🇨🇴 Colômbia — Consulta RUES (v3)",
				},
				{
					type: "doc",
					id: "business-validation/rues-complete-v3",
					label: "🇨🇴 Colômbia — RUES empresa completa",
				},
				{
					type: "doc",
					id: "business-validation/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "business-validation/ecuador",
					label: "🇪🇨 Equador",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 União Europeia — Validação de IVA (VIES)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 França — Registro de empresas SIRENE",
				},
				{
					type: "doc",
					id: "business-validation/mexico",
					label: "🇲🇽 México",
				},
				{
					type: "doc",
					id: "business-validation/panama",
					label: "🇵🇦 Panamá",
				},
				{
					type: "doc",
					id: "business-validation/paraguay",
					label: "🇵🇾 Paraguai",
				},
				{
					type: "doc",
					id: "business-validation/peru",
					label: "🇵🇪 Peru",
				},
				{
					type: "doc",
					id: "business-validation/spain",
					label: "🇪🇸 Espanha",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 Espanha — Validação de identificação fiscal (NIF / NIE / CIF)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 Reino Unido — Consulta de empresas",
				},
				{
					type: "doc",
					id: "business-validation/united-states",
					label: "🇺🇸 Estados Unidos",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 Global — Identificador de entidade jurídica (GLEIF LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 Austrália — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 Bélgica — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 Chéquia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 Dinamarca — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 República Dominicana — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 Estônia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 Finlândia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 Israel — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 Japão — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 Letônia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 Nova Zelândia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 Noruega — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 Polônia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 Portugal — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 Porto Rico — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 Romênia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 Singapura — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 Eslováquia — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 Suíça — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 Taiwan — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 Trinidad e Tobago — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 Uruguai — Registro empresarial",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 Venezuela — Registro empresarial",
				},
			],
		},
		{
			type: "category",
			label: "Verificação de veículos",
			link: {
				type: "doc",
				id: "vehicle-validation/vehicle-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "🇦🇷 Argentina",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/argentina",
							label: "Visão geral",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
							label: "Veículo v3",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
							label: "Buenos Aires - Infrações de trânsito",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
							label: "Buenos Aires - Inspeção técnica",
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
					label: "🇧🇴 Bolívia",
				},
				{
					type: "doc",
					id: "vehicle-validation/vehicle-validation-brazil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile",
					label: "🇨🇱 Chile",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
					label: "🇨🇱 Chile — Transporte público",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
					label: "🇨🇱 Chile — Revisão técnica",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
					label: "🇨🇱 Chile — SOAP veicular",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
					label: "🇨🇱 Chile — SOAP veicular (por placa)",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
					label: "🇨🇱 Chile — Veículo roubado",
				},
				{
					type: "category",
					label: "🇨🇴 Colômbia",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/colombia",
							label: "Visão geral",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
							label: "Bogotá — imposto veículo",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
							label: "Bogotá — multas de veículo",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
							label: "Medellín - Multas",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
							label: "Bogotá — acidentes",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
							label: "Bogotá — Pico y Placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
							label: "Bogotá — táxi por placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
							label: "Bogotá - táxi por cartão de controle",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
							label: "Fasecolda — valores por placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
							label: "Fasecolda — valores por código",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
							label: "Fasecolda — sinistros",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
							label: "RUNT — veículo por placa (completo)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
							label: "RUNT — veículo somente pela placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
							label: "SIBGA — avaliação comercial",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
							label: "RUNT — veículo por placa (simplificado)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
							label: "RUNT — veículo (básico)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
							label: "RUNT — proprietários por placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
							label: "RUNT — por VIN",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
							label: "RUNT - SOAT e RTM",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
							label: "SIMIT - Multas",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
							label: "SIMIT - Detalhes comparendo",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
							label: "SIMIT - Acordos de pagamento",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
							label: "SIMIT - Resoluções",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
							label: "SIMIT — Suspensões",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
							label: "SIMIT - Consulta geral por documento de identificação",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
							label: "SIMIT - Consulta geral por placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
							label: "SISCONMP — formação (transporte)",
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
					label: "🇨🇷 Costa Rica — Infrações de trânsito",
				},
				{
					type: "doc",
					id: "vehicle-validation/canada/ontario-plate",
					label: "🇨🇦 Canadá — Vencimento placa Ontário",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador",
					label: "🇪🇨 Equador",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 Equador — Veículo por placa v3",
				},
				{
					type: "doc",
					id: "vehicle-validation/mexico",
					label: "🇲🇽 México",
				},
				{
					type: "doc",
					id: "vehicle-validation/paraguay",
					label: "🇵🇾 Paraguai",
				},
				{
					type: "doc",
					id: "vehicle-validation/spain",
					label: "🇪🇸 Espanha",
				},
				{
					type: "category",
					label: "🇵🇪 Peru",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/peru",
							label: "Visão geral",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-information",
							label: "Veículo por placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-v3",
							label: "Veículo por placa (v3)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-insurance",
							label: "Seguro SOAT",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-setare-arequipa",
							label: "Permissão SETARE Arequipa",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-citv",
							label: "Inspeção técnica (CITV)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-sat-captura",
							label: "Ordem de captura (SAT Lima)",
						},
					],
				},
				{
					type: "category",
					label: "🇺🇸 Estados Unidos",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-by-vin",
							label: "Veículo por VIN",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 Estados Unidos — Recalls de segurança de veículos",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Carteira de motorista",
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
					label: "🇨🇴 Colômbia — RUNT habilitação (Premium)",
				},
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
					label: "🇨🇴 Colômbia — RUNT habilitação (Básica)",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license",
					label: "🇨🇱 Chile — Carteira de motorista",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license-block",
					label: "🇨🇱 Chile — Bloqueio de carteira de motorista (Registro Civil)",
				},
				{
					type: "doc",
					id: "driver-validation/peru-driver-license",
					label: "🇵🇪 Peru — Carteira de motorista",
				},
				{
					type: "doc",
					id: "driver-validation/florida-driver-license",
					label: "🇺🇸 Flórida (EUA) — Carteira de motorista",
				},
				{
					type: "doc",
					id: "driver-validation/kansas-driver-license",
					label: "🇺🇸 Kansas (EUA) — Carteira de motorista",
				},
				{
					type: "doc",
					id: "driver-validation/ontario-driver-license",
					label: "🇨🇦 Ontário — Carteira de motorista",
				},
			],
		},
		{
			type: "category",
			label: "Verificação de antecedentes",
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
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "background-check/argentina-certificate-verify",
					label: "🇦🇷 Antecedentes criminais",
				},
				{
					type: "doc",
					id: "background-check/chile-certificate-verify",
					label: "🇨🇱 Registro Civil",
				},
				{
					type: "doc",
					id: "background-check/chile-antecedentes",
					label: "🇨🇱 Chile — Certidão de antecedentes",
				},
				{
					type: "doc",
					id: "background-check/chile-d80",
					label: "🇨🇱 Chile — Registro de transporte (D80)",
				},
				{
					type: "doc",
					id: "background-check/united-states-passport-entries",
					label: "🇺🇸 Estados Unidos — Passaporte e entradas nos EUA",
				},
				{
					type: "doc",
					id: "background-check/colombia-public-contracts",
					label: "🇨🇴 Contratos públicos",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-record-check",
					label: "🇨🇴 Antecedentes na Polícia",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures",
					label: "🇨🇴 Colômbia — Medidas corretivas da polícia",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures-premium",
					label: "🇨🇴 Colômbia — Polícia RNMC premium",
				},
				{
					type: "doc",
					id: "background-check/colombia-comptroller-certificate",
					label: "🇨🇴 Contraloria",
				},
				{
					type: "doc",
					id: "background-check/colombia-disciplinary-records-attorneys-office",
					label: "🇨🇴 Disciplinares (Procuradoria)",
				},
				{
					type: "doc",
					id: "background-check/colombia-inpec",
					label: "🇨🇴 INPEC",
				},
				{
					type: "doc",
					id: "background-check/colombia-rui",
					label: "🇨🇴 Colômbia — Classificação RUI",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 Colômbia — Sanções disciplinares (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 Colômbia — Transparência anticorrupção (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 Colômbia — Varas de execução penal (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 Peru — Pessoas politicamente expostas (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 Brasil — Pessoas politicamente expostas (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 Chile — Pessoas politicamente expostas (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 Argentina — Pessoas politicamente expostas (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 Panamá — Pessoas politicamente expostas (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 Bélgica — PEP",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 Bolívia — PEP",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 Bielorrússia — PEP",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 Canadá — PEP",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 Costa Rica — PEP",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 Cuba — PEP",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 Alemanha — PEP",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 Equador — PEP",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 Estônia — PEP",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 Espanha — PEP",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 Finlândia — PEP",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 França — PEP",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 Guatemala — PEP",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 Honduras — PEP",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 Islândia — PEP",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 Lituânia — PEP",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 Letônia — PEP",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 México — PEP",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 Nicarágua — PEP",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 Países Baixos — PEP",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 Noruega — PEP",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 Polônia — PEP",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 Paraguai — PEP",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 Suécia — PEP",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 El Salvador — PEP",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 Uruguai — PEP",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 Venezuela — PEP",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 Global — PEP",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 Mídia adversa e Google News RSS",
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
					label: "🌐 Líderes mundiais da CIA (PEP)",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 Lista consolidada de triagem dos EUA (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 Mais procurados do DSS (Rewards for Justice)",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 Mais procurados do Serviço Secreto",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 Terroristas e lista de exclusão do Departamento de Estado",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 Sanções e ações da SEC",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 Terroristas da UE (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 Sanções financeiras da UE (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 Sanções consolidadas OFSI do Reino Unido",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 Lista de impedidos do Banco Mundial",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 Sanções do BID",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 Banco de dados Offshore Leaks do ICIJ",
				},
				{
					type: "category",
					label: "Listas de vigilância e sanções",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "category",
							label: "Estados Unidos",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/anti-kleptocracy-visa",
									label: "🇺🇸 Restrições de visto por anticorrupção e direitos humanos",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 Ordens de retenção e constatações da CBP",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 Medidas especiais 311 e 9714 da FinCEN",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 Lista restrita de Cuba do Departamento de Estado",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 Inabilitações AECA da DDTC dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 Penalidades e acordos de supervisão da DDTC dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 Empresas militares chinesas do Departamento de Defesa dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 Covered List da FCC dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 Bancos em falência da FDIC dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 Ações de enforcement do Federal Reserve dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 Ações de enforcement da FINRA dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 Foragidos mais procurados do ICE dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 Ações de enforcement da OCC dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 Lista de solicitantes do Escritório de Conformidade Antiboicote dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 Exclusões de compras do SAM dos EUA",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 Exclusões legislativas especiais dos EUA",
								},
							],
						},
						{
							type: "category",
							label: "União Europeia",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 Proibições de viagem consolidadas da UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 Entidades sancionadas no Jornal Oficial do Conselho da UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 Sanções da ESMA da UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 Suspensões e remoções da ESMA da UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 Mapa de sanções da UE",
								},
							],
						},
						{
							type: "category",
							label: "Internacional",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/argentina-repet",
									label: "🇦🇷 Sanções RePET da Argentina",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 Lista consolidada de sanções da Austrália",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 Restrições de financiamento do terrorismo do Banco Nacional da Áustria",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 Lista nacional do Azerbaijão",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 Sanções financeiras da Bélgica",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 Pessoas de interesse da Bulgária",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 Lista consolidada de sanções autônomas do Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 Lei canadense de congelamento de bens de agentes públicos estrangeiros corruptos",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 Entidades terroristas listadas do Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 Organizações de pesquisa designadas do Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 Pesquisa de sanções da China",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 Sanções nacionais da República Tcheca",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 Lista nacional de terroristas do Egito",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 Lista da Lei de sanções internacionais da Estônia",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 Lista de serviços financeiros ilegais da AMF da França",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 Sanções regulatórias da AMF da França",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 Registro nacional de congelamento de bens da França",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 Lista Otkhozoria–Tatunashvili da Geórgia",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 Foragidos procurados pelo BKA da Alemanha",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 Proibições e diretores inabilitados da FSC de Guernsey",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 Entidades inabilitadas da NSE da Índia",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 Organizações banidas do Ministério do Interior da Índia",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 Lista indonésia de suspeitos de terrorismo (DTTOT)",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 Lista de sanções do Irã",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 Ordens de supressão de organizações ilícitas da Irlanda",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 Diretores inabilitados da FSA da Ilha de Man",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 Lista de carteiras cripto sancionadas de Israel",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 Organizações terroristas e associações não autorizadas de Israel",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 Designações de Israel sobre distribuição e financiamento de ADM",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 Sanções econômicas do Japão e lista de pessoas elegíveis",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 Lista de usuários finais do METI do Japão",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 Listas de terrorismo e financiamento do terrorismo do Cazaquistão",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 Lista nacional do Quirguistão",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 Sanções da UIF da Letônia",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 Lista de sanções da lei Magnitsky da Letônia",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 Pessoas designadas da Lituânia – emendas Magnitsky",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 Serviços financeiros ilegais da Lituânia",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 Operadores de jogo ilegal da Lituânia",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 Sanções internacionais da Lituânia",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 Sanções administrativas de Luxemburgo",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 Lista de alerta ao consumidor financeiro da Malásia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 Lista de sanções do MOHA da Malásia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 Atuações do AOB da Comissão de Valores da Malásia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 Lista de alerta ao investidor da Comissão de Valores da Malásia",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 Sanções da Moldávia – terrorismo e ADM",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 Lista nacional de congelamento de fundos de Mônaco",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 Pessoas ou grupos proibidos do Nepal",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 Lista nacional de sanções por terrorismo dos Países Baixos",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 Lista nacional de procura da polícia dos Países Baixos",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 Entidades terroristas designadas da Nova Zelândia",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 Sanções da Nova Zelândia contra a Rússia",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 Lista de sanções da Nigéria",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 Observação e exclusão do Norges Bank",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 Empresas ligadas a assentamentos na Cisjordânia segundo o ACNUDH",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 Pessoas proscritas da NACTA do Paquistão",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 Lista local de congelamento da Autoridade Monetária da Palestina",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 Mais procurados das Filipinas – região da Cordilheira",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 Avisos da SEC das Filipinas",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 Lista polonesa de pessoas e entidades sujeitas a sanções",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 Sanções da Polônia – lavagem de dinheiro e financiamento do terrorismo",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 Registro unificado de pessoas e entidades sancionadas do Catar",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 Romênia: suspeitos de terrorismo, Decisão 1.272/2005",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 Lista nacional sérvia de pessoas designadas",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 Sanções financeiras direcionadas de Singapura",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 Sanções financeiras direcionadas da África do Sul",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 Pessoas procuradas da África do Sul",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 Lista dos mais procurados da Polícia Nacional da Espanha",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 Decisões finais da FINMA da Suíça",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 Lista de alertas da FINMA da Suíça",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 Sanções e embargos da SECO da Suíça",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 Lista de pessoas designadas da Tailândia",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 Lista de sanções de congelamento de bens da Turquia (MASAK)",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 Lista de terroristas procurados do Ministério do Interior da Turquia",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 Diretores inabilitados do Companies House do Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 Proibições de investimento HMT/OFSI do Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 Mais procurados da NCA do Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 Grupos ou organizações terroristas proscritos do Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 Registro estatal de sanções do NSDC da Ucrânia",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 Lista negra do SFMS da Ucrânia",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 Lista local de terroristas dos Emirados Árabes Unidos",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "Lista — Pessoas inabilitadas do BCB do Brasil",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "Lista — Inabilitados do TCU do Brasil",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "Lista — Carteiras cripto Lazarus do FBI",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "Lista — Endereços de ransomware ransomwhe.re",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Registros eleitorais",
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
					label: "🇨🇴 Colômbia — Local de votação (Registraduría)",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 Índia — Consulta de nome EPIC (Voter ID)",
				},
				{
					type: "doc",
					id: "legal/voting-eci-epic",
					label: "🇮🇳 Índia — Local de votação EPIC",
				},
			],
		},
		{
			type: "category",
			label: "Saúde",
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
					label: "🇦🇷 Argentina — Profissional de saúde (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 Brasil — Profissional médico (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 Chile — Profissional de saúde (RNPI)",
				},
				{
					type: "doc",
					id: "legal/health",
					label: "🇨🇴 Colômbia — APIs de saúde",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 Colômbia — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 Colômbia — ADRES",
				},
				{
					type: "doc",
					id: "legal/verify-colombian-affiliations",
					label: "🇨🇴 Colômbia — Saúde e previdência",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 México — Licença de saúde",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 Panamá — Profissional de saúde (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 Exclusões de saúde HHS OIG (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "Verificações legais",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/lawyer-verification",
					label: "🇨🇴 Verificação de advogado colombiano",
				},
				{
					type: "doc",
					id: "legal/colombian-legal-processes",
					label: "🇨🇴 Processos judiciais colombianos",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 Colômbia — Conciliação e insolvência",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-records",
					label: "🇨🇴 Colômbia — Antecedentes judiciais",
				},
				{
					type: "doc",
					id: "legal/retrieve-details-of-a-legal-process-by-number",
					label: "🇨🇴 Detalhes de um processo judicial colombiano",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 Colômbia — Processo por radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 Colômbia — Corporações SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 Colômbia — Processos SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 Colômbia — Publicações judiciais",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 Colômbia — Audiências por radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 Colômbia — Agenda de audiências",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 Colômbia — Caso da Fiscalía",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 Colômbia — Processos TYBA",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 Colômbia — Monitoramento judicial",
				},
				{
					type: "doc",
					id: "legal/certificate-of-validity-for-legal-professionals",
					label: "🇨🇴 Vigência de profissionais do direito colombianos",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 Colômbia — COPNIA por documento",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 Colômbia — COPNIA por matrícula",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-number",
					label: "🇨🇴 Colômbia — Servidor público por número (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-name",
					label: "🇨🇴 Colômbia — Servidor público por nome (SIGEP)",
				},
			],
		},
		{
			type: "category",
			label: "Recursos",
			collapsible: true,
			collapsed: true,
			items: [
				"resources/app-features/app-features",
				{
					type: "category",
					label: "Projetos",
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
					label: "Fluxos de projeto",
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
					label: "Logins de aplicativo",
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
					label: "Registros de aplicativo",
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
					label: "Créditos",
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
					label: "Validações de e-mail",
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
					label: "Validações de telefone",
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
					label: "Tickets de suporte",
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
					label: "API de uso",
				},
				{
					type: "category",
					label: "Centros de custo",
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
					label: "Gestão de equipe e acesso",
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
							label: "Recuperar um Webhook",
						},
						"resources/webhooks/list-all-webhooks",
						{
							type: "doc",
							id: "resources/webhooks/update-a-webhook",
							label: "Atualizar um Webhook",
						},
						{
							type: "doc",
							id: "resources/webhooks/delete-a-webhook",
							label: "Excluir um Webhook",
						},
						"resources/webhooks/test-a-webhook",
						"resources/webhooks/rotate-webhook-secret",
						"resources/webhooks/webhook-events",
						webhookEventsSidebar.pt,
					],
				},
				{
					type: "category",
					label: "Retenção e exclusão de dados",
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
					label: "Política de faturamento",
				},
				"legal/verifik-for-enterprises-hub-eng",
				"legal/smartcheck-terms-and-conditions-of-use",
			],
		},
		{
			type: "category",
			label: "Roteiro",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "roadmap/roadmap-2026",
					label: "Roteiro 2026",
				},
			],
		},
		{
			type: "category",
			label: "Referência",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
