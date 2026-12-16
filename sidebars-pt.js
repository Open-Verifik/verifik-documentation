// @ts-check
/** PT docs; unified with sidebars.js (Biometrics & Liveness CRUD + developer hubs). */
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
		"label": "Início"
	},
	{
		"type": "doc",
		"id": "api-reference/overview",
		"label": "Referência da API"
	},
	{
		"type": "doc",
		"id": "ai/mcp",
		"label": "IA e MCP"
	},
	{
		"type": "doc",
		"id": "ai/skills",
		"label": "Agent Skills"
	},
	{
		"type": "doc",
		"id": "demos/index",
		"label": "Demos interativos"
	},
	{
		"type": "doc",
		"id": "sdks/index",
		"label": "SDKs e bibliotecas"
	},
	{
		"type": "doc",
		"id": "changelog/index",
		"label": "Changelog"
	},
	{
		"type": "category",
		"label": "Autenticação",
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
		"label": "Clientes",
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
				"label": "Retenção de dados"
			}
		]
	},
	{
		"type": "category",
		"label": "Produtos Smart",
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
						"label": "Chamar endpoints como fila (async)"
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
						"label": "Visão geral"
					},
					{
						"type": "doc",
						"id": "smart-reports/headless-api-guide",
						"label": "Guia da API Headless"
					},
					{
						"type": "doc",
						"id": "smart-reports/mcp-and-ai-agents",
						"label": "MCP e Agentes de IA"
					},
					{
						"type": "category",
						"label": "Relatórios",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/run-a-smart-report",
								"label": "Executar um SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-smart-reports",
								"label": "Listar SmartReports"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-report",
								"label": "Criar um SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-report",
								"label": "Consultar um SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-report",
								"label": "Atualizar um SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-report",
								"label": "Excluir um SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-smart-report-pdf",
								"label": "Gerar PDF do SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-smart-report-pdf",
								"label": "Baixar PDF do SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-smart-report-html",
								"label": "Obter HTML do SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-smart-report-email",
								"label": "Enviar SmartReport por e-mail"
							}
						]
					},
					{
						"type": "category",
						"label": "Modelos de Relatório",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-templates",
								"label": "Listar modelos de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-report-template",
								"label": "Criar modelo de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-report-template",
								"label": "Consultar modelo de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-report-template",
								"label": "Atualizar modelo de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-report-template",
								"label": "Excluir modelo de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-template-layout",
								"label": "Gerar layout de modelo (IA)"
							},
							{
								"type": "doc",
								"id": "smart-reports/preview-template-html",
								"label": "Pré-visualizar HTML do modelo"
							},
							{
								"type": "doc",
								"id": "smart-reports/introspect-sample-data",
								"label": "Introspeccionar dados de amostra"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-theme-starters",
								"label": "Listar temas iniciais"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-score-profiles",
								"label": "Listar perfis de pontuação"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-simulated-responses",
								"label": "Listar respostas simuladas"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-simulated-response",
								"label": "Consultar resposta simulada"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-template-sample",
								"label": "Enviar amostra do modelo"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-template-sample",
								"label": "Baixar amostra do modelo"
							}
						]
					},
					{
						"type": "category",
						"label": "Predefinições e Configurações de Lote",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-presets",
								"label": "Listar predefinições de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/clone-a-report-preset",
								"label": "Clonar predefinição de relatório"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-batch-configurations",
								"label": "Listar configurações de lote"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-batch-configuration",
								"label": "Criar configuração de lote"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-batch-configuration",
								"label": "Consultar configuração de lote"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-configuration-input-schema",
								"label": "Obter esquema de entrada"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-batch-configuration",
								"label": "Atualizar configuração de lote"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-batch-configuration",
								"label": "Excluir configuração de lote"
							}
						]
					},
					{
						"type": "category",
						"label": "Execução em Lote",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-smart-batches",
								"label": "Listar lotes (SmartBatches)"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-batch",
								"label": "Criar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-smart-batch-from-file",
								"label": "Criar SmartBatch a partir de arquivo"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-batch",
								"label": "Consultar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-batch",
								"label": "Atualizar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-batch",
								"label": "Excluir SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/start-a-smart-batch",
								"label": "Iniciar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/estimate-smart-batch-cost",
								"label": "Estimar custo do SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-smart-batch-progress",
								"label": "Consultar progresso do SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/pause-a-smart-batch",
								"label": "Pausar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/resume-a-smart-batch",
								"label": "Retomar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-failed-batch-rows",
								"label": "Repetir linhas com falha"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-batch-row-steps",
								"label": "Repetir etapas de linha"
							},
							{
								"type": "doc",
								"id": "smart-reports/cancel-a-smart-batch",
								"label": "Cancelar SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/append-smart-batch-rows",
								"label": "Adicionar linhas ao SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-batch-row-report",
								"label": "Obter relatório da linha"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-configuration-batch-stats",
								"label": "Estatísticas de lotes"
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
						"label": "Check List — Guia da API"
					},
					{
						"type": "doc",
						"id": "check-list/list-all-check-lists",
						"label": "Listar checklists"
					},
					{
						"type": "doc",
						"id": "check-list/create-a-check-list",
						"label": "Criar uma checklist"
					},
					{
						"type": "doc",
						"id": "check-list/retrieve-a-check-list",
						"label": "Obter uma checklist"
					},
					{
						"type": "doc",
						"id": "check-list/update-a-check-list",
						"label": "Atualizar uma checklist"
					},
					{
						"type": "doc",
						"id": "check-list/delete-a-check-list",
						"label": "Apagar uma checklist"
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
						"label": "Assistente no Console e Playground"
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
						"label": "OAuth 2.0 / OIDC e JWKS ES256"
					},
					{
						"type": "doc",
						"id": "access/passkeys-magic-links-mfa",
						"label": "Passkeys, Magic Links e MFA TOTP"
					},
					{
						"type": "doc",
						"id": "access/security-portal",
						"label": "Portal de Segurança hospedado"
					},
					{
						"type": "doc",
						"id": "access/users-sessions-webhooks",
						"label": "Usuários, sessões e webhooks assinados"
					},
					{
						"type": "doc",
						"id": "access/bot-protection-and-attack-mode",
						"label": "Proteção contra bots e Attack Mode"
					},
					{
						"type": "category",
						"label": "Autenticação Step-Up",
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
								"label": "Métodos de verificação Step-Up"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/usage-mau-and-sandbox",
						"label": "Medição de MAU e modo Sandbox"
					}
				]
			},
			{
				"type": "category",
				"label": "SmartEnroll",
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
						"label": "SmartEnroll — Guia da API"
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
		"label": "Biometria e Vivacidade",
		"link": {
			"type": "doc",
			"id": "biometrics/overview"
		},
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "category",
				"label": "HumanID e Biometria facial",
				"collapsible": true,
				"items": [
					{
						"type": "category",
						"label": "HumanID (Provas Zero-Knowledge)",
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
						"label": "Comparação facial",
						"collapsible": true,
						"items": [
							"biometrics/compare",
							"biometrics/compare-live",
							"biometrics/compare-with-liveness"
						]
					},
					{
						"type": "category",
						"label": "Pesquisa facial",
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
				"label": "Vivacidade de documentos (CRUD)",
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
				"label": "Digitalização de documentos e OCR",
				"collapsible": true,
				"items": [
					"ocr-engines/scan-studio",
					"ocr-engines/scan-agent",
					"ocr-engines/scan-prompt",
					{
						"type": "category",
						"label": "Templates Scan Prompt (CRUD)",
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
		"label": "Comunicação",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "communication/email-otp",
				"label": "OTP por e-mail"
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
		"label": "Verificação de identidade",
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
				"label": "🇦🇷 Cidadão argentino (DNI)",
				"key": "identity-argentina"
			},
			{
				"type": "doc",
				"id": "identity/argentina-extra",
				"label": "🇦🇷 Argentina — identidade ampliada"
			},
			{
				"type": "doc",
				"id": "identity/bolivia",
				"label": "🇧🇴 Cidadão boliviano (CI)",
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
				"label": "🇨🇦 Canadá — Habilitação (BC e ON)",
				"key": "identity-canada"
			},
			{
				"type": "doc",
				"id": "identity/chile",
				"label": "🇨🇱 Cidadão chileno (RUN)",
				"key": "identity-chile"
			},
			{
				"type": "doc",
				"id": "identity/chile-taxpayer",
				"label": "🇨🇱 Chile — Contribuinte (RUT)",
				"key": "identity-chile-taxpayer"
			},
			{
				"type": "doc",
				"id": "identity/chile-validate-documents",
				"label": "🇨🇱 Chile — Validação de documento de identidade",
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
				"label": "🇨🇴 Colômbia — Guia de documentos"
			},
			{
				"type": "doc",
				"id": "identity/colombia-full-id",
				"label": "🇨🇴 Colômbia — RG estendido"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-certificate",
				"label": "🇨🇴 Colômbia — Certificado Registraduría"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-citizen-by-name",
				"label": "🇨🇴 Colômbia — Cidadão por nome (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-cedula-barcode",
				"label": "🇨🇴 Colombia — Cédula barcode (PDF417)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-registraduria",
				"label": "🇨🇴 Colômbia — Cidadão via Registraduría (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-serial",
				"label": "🇨🇴 Colômbia — Registro civil por serial"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-matrimonio",
				"label": "🇨🇴 Colômbia — Registro civil de casamento"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ce",
				"label": "🇨🇴 Colômbia — CE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-pep-id",
				"label": "🇨🇴 Colômbia — PEP"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ppt",
				"label": "🇨🇴 Colômbia — PPT"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
				"label": "🇨🇴 Colômbia — PEP (AML)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-electoral-candidates",
				"label": "Colômbia — PEP candidatos eleitorais"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-political-parties",
				"label": "Colômbia — PEP dirigentes de partidos políticos"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-government-structure",
				"label": "Colômbia — PEP estrutura de governo"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-diplomatic-corps",
				"label": "Colômbia — PEP corpo diplomático"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-foreign-missions",
				"label": "Colômbia — PEP missões no exterior"
			},
			{
				"type": "doc",
				"id": "identity/colombia-situacion-militar",
				"label": "🇨🇴 Situação militar"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-vigencia",
				"label": "🇨🇴 Colômbia — Estado da cédula"
			},
			{
				"type": "doc",
				"id": "identity/colombia-electrical-mechanical-license",
				"label": "🇨🇴 Colômbia — Licença elétrica e mecânica"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cpae-license",
				"label": "🇨🇴 Colômbia — Licença CPAE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-chemical-engineering-license",
				"label": "🇨🇴 Colômbia — Licença CPIQ"
			},
			{
				"type": "doc",
				"id": "identity/colombia-sst-license",
				"label": "🇨🇴 Colômbia — Licença SST"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica",
				"label": "🇨🇷 Cidadão costa-riquenho (CCCR)",
				"key": "identity-costa-rica"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica/votacion",
				"label": "🇨🇷 Costa Rica — Local de votação"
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
				"label": "🇪🇨 Cidadão equatoriano (CCEC)",
				"key": "identity-ecuador"
			},
			{
				"type": "doc",
				"id": "identity/ecuador/votacion",
				"label": "🇪🇨 Equador — Local de votação"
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
				"label": "🇭🇳 Honduras — Local de votação"
			},
			{
				"type": "doc",
				"id": "identity/mexico",
				"label": "🇲🇽 Cidadão mexicano",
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
				"label": "🇲🇽 México — Validação INE"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine-ocr",
				"label": "🇲🇽 México — OCR INE"
			},
			{
				"type": "doc",
				"id": "identity/mexico-cedula-profesional",
				"label": "🇲🇽 México — Licença profissional"
			},
			{
				"type": "doc",
				"id": "identity/mexico-siged-certificado",
				"label": "🇲🇽 México — Certificado de estudos (folio)"
			},
			{
				"type": "doc",
				"id": "identity/panama",
				"label": "🇵🇦 Cidadão panamenho (CCPA)",
				"key": "identity-panama"
			},
			{
				"type": "doc",
				"id": "identity/panama-lawyer-idoneidad",
				"label": "🇵🇦 Panamá — Idoneidade de advogado"
			},
			{
				"type": "doc",
				"id": "identity/panama-jtia-license",
				"label": "🇵🇦 Panamá — Licença JTIA"
			},
			{
				"type": "doc",
				"id": "identity/paraguay",
				"label": "🇵🇾 Cidadão paraguaio (CIC)",
				"key": "identity-paraguay"
			},
			{
				"type": "doc",
				"id": "identity/peru",
				"label": "🇵🇪 Peru — Cidadão (DNI)",
				"key": "identity-peru"
			},
			{
				"type": "doc",
				"id": "identity/peru-foreigner-id",
				"label": "🇵🇪 Peru — Cédula de estrangeiro (CE)"
			},
			{
				"type": "doc",
				"id": "identity/peru-full-id",
				"label": "🇵🇪 Peru — DNI (dados estendidos)"
			},
			{
				"type": "doc",
				"id": "identity/peru-renacyt",
				"label": "🇵🇪 Peru — RENACYT e graus"
			},
			{
				"type": "doc",
				"id": "identity/spain-citizen",
				"label": "🇪🇸 Cidadão espanhol"
			},
			{
				"type": "doc",
				"id": "identity/united-states",
				"label": "🇺🇸 EUA — SSN (Social Security Number)",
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
				"label": "🇻🇪 Cidadão venezuelano (CCVE)"
			},
			{
				"type": "doc",
				"id": "identity/venezuela-foreigner-id",
				"label": "🇻🇪 Venezuela — Cédula de estrangeiro (CEVE)"
			},
			{
				"type": "doc",
				"id": "identity/australia-citizen",
				"label": "🇦🇺 Austrália — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/czechia-citizen",
				"label": "🇨🇿 Chéquia — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/denmark-citizen",
				"label": "🇩🇰 Dinamarca — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/estonia-citizen",
				"label": "🇪🇪 Estônia — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/france-citizen",
				"label": "🇫🇷 França — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/norway-citizen",
				"label": "🇳🇴 Noruega — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/poland-citizen",
				"label": "🇵🇱 Polônia — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/romania-citizen",
				"label": "🇷🇴 Romênia — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/slovakia-citizen",
				"label": "🇸🇰 Eslováquia — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/united-states-citizen",
				"label": "🇺🇸 Estados Unidos — Cidadão e empresário individual"
			},
			{
				"type": "doc",
				"id": "identity/latam-education-score",
				"label": "LATAM — Score de educação"
			},
			{
				"type": "doc",
				"id": "identity/identity-ip-lookup",
				"label": "🌐 Geolocalização IP",
				"key": "identity-ip-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-lookup",
				"label": "🌐 Consulta de telefone",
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
		"label": "Verificação empresarial",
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
				"label": "🇦🇷 Empresa argentina (CUIT)",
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
				"label": "🇨🇦 Verificação de empresas no Canadá",
				"key": "business-canada"
			},
			{
				"type": "doc",
				"id": "business-validation/chilean",
				"label": "🇨🇱 Chile — Empresa (RUT)"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-dian-verification",
				"label": "🇨🇴 Colômbia — Verificação DIAN"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-fictitious-suppliers",
				"label": "🇨🇴 Colômbia — Fornecedores fictícios"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-siis",
				"label": "🇨🇴 Colômbia — SIIS"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-financial-insolvency",
				"label": "🇨🇴 Colômbia — Insolvência financeira"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-solidarity-sanctions",
				"label": "🇨🇴 Colômbia — Sanções solidárias"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-legal-invoicer-verification",
				"label": "🇨🇴 Colômbia — Faturador legal"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-colombia-rues-v3",
				"label": "🇨🇴 Colômbia — Consulta RUES (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/rues-complete-v3",
				"label": "🇨🇴 Colômbia — RUES empresa completa"
			},
			{
				"type": "doc",
				"id": "business-validation/costa-rica",
				"label": "🇨🇷 Empresa na Costa Rica (NITE)",
				"key": "business-costa-rica"
			},
			{
				"type": "doc",
				"id": "business-validation/ecuador",
				"label": "🇪🇨 Equador — Empresa (RUCEC)",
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
				"label": "🇲🇽 Verificação de empresas no México",
				"key": "business-mexico"
			},
			{
				"type": "doc",
				"id": "business-validation/panama",
				"label": "🇵🇦 Empresa panamenha (RUC)",
				"key": "business-panama"
			},
			{
				"type": "doc",
				"id": "business-validation/paraguay",
				"label": "🇵🇾 Empresa paraguaia (RUC)",
				"key": "business-paraguay"
			},
			{
				"type": "doc",
				"id": "business-validation/peru",
				"label": "🇵🇪 Peru — Empresa (RUC)",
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
				"label": "🇺🇸 EUA — Empresa (SEC EDGAR)",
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
				"label": "🇦🇺 Austrália — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-belgium-company-lookup",
				"label": "🇧🇪 Bélgica — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-czechia-company-lookup",
				"label": "🇨🇿 Chéquia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-denmark-company-lookup",
				"label": "🇩🇰 Dinamarca — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-dominican-republic-company-lookup",
				"label": "🇩🇴 República Dominicana — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-estonia-company-lookup",
				"label": "🇪🇪 Estônia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-finland-company-lookup",
				"label": "🇫🇮 Finlândia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-israel-company-lookup",
				"label": "🇮🇱 Israel — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-japan-company-lookup",
				"label": "🇯🇵 Japão — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-latvia-company-lookup",
				"label": "🇱🇻 Letônia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-new-zealand-company-lookup",
				"label": "🇳🇿 Nova Zelândia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-norway-company-lookup",
				"label": "🇳🇴 Noruega — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-poland-company-lookup",
				"label": "🇵🇱 Polônia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-portugal-company-lookup",
				"label": "🇵🇹 Portugal — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-puerto-rico-company-lookup",
				"label": "🇵🇷 Porto Rico — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-romania-company-lookup",
				"label": "🇷🇴 Romênia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-singapore-company-lookup",
				"label": "🇸🇬 Singapura — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-slovakia-company-lookup",
				"label": "🇸🇰 Eslováquia — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-switzerland-company-lookup",
				"label": "🇨🇭 Suíça — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-taiwan-company-lookup",
				"label": "🇹🇼 Taiwan — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-trinidad-and-tobago-company-lookup",
				"label": "🇹🇹 Trinidad e Tobago — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uruguay-company-lookup",
				"label": "🇺🇾 Uruguai — Registro empresarial"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-venezuela-company-lookup",
				"label": "🇻🇪 Venezuela — Registro empresarial"
			}
		]
	},
	{
		"type": "category",
		"label": "Validação de veículos",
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
						"label": "Visão geral",
						"key": "vehicle-argentina-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
						"label": "Veículo v3"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
						"label": "Buenos Aires - Infrações de trânsito"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
						"label": "Buenos Aires - Inspeção técnica"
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
				"label": "🇧🇴 Bolívia — Informações do veículo",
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
				"label": "🇨🇱 Chile — Veículo (placa)",
				"key": "vehicle-chile"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
				"label": "🇨🇱 Chile — Transporte público",
				"key": "vehicle-chile-transport-vehicle"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
				"label": "🇨🇱 Chile — Revisão técnica",
				"key": "vehicle-chile-vehicle-technical-review"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
				"label": "🇨🇱 Chile — SOAP veicular",
				"key": "vehicle-chile-vehicle-soap"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
				"label": "🇨🇱 Chile — SOAP veicular (por placa)",
				"key": "vehicle-chile-vehicle-soap-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
				"label": "🇨🇱 Chile — Veículo roubado",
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
						"label": "🇨🇴 Bogotá — imposto veículo"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
						"label": "🇨🇴 Bogotá — multas de veículo"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
						"label": "🇨🇴 Medellín - Multas"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
						"label": "🇨🇴 Bogotá — acidentes"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
						"label": "🇨🇴 Bogotá — Pico y Placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
						"label": "🇨🇴 Bogotá — táxi por placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
						"label": "🇨🇴 Bogotá - táxi por cartão de controle"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
						"label": "🇨🇴 Fasecolda — valores por placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
						"label": "🇨🇴 Fasecolda — valores por código"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
						"label": "🇨🇴 Fasecolda — sinistros"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
						"label": "🇨🇴 RUNT — veículo por placa (completo)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
						"label": "🇨🇴 RUNT — veículo somente pela placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
						"label": "🇨🇴 SIBGA — avaliação comercial"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
						"label": "🇨🇴 RUNT — veículo por placa (simplificado)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
						"label": "🇨🇴 RUNT — veículo (básico)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
						"label": "🇨🇴 RUNT — proprietários por placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
						"label": "🇨🇴 RUNT — por VIN"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
						"label": "RUNT - SOAT and RTM"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
						"label": "🇨🇴 SIMIT - Multas"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
						"label": "🇨🇴 SIMIT - Detalhes comparendo"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
						"label": "🇨🇴 SIMIT - Acordos de pagamento"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
						"label": "🇨🇴 SIMIT - Resoluções"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
						"label": "🇨🇴 SIMIT — Suspensões"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
						"label": "🇨🇴 SIMIT - Consulta geral por documento de identificação"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
						"label": "🇨🇴 SIMIT - Consulta geral por placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
						"label": "🇨🇴 SISCONMP — formação (transporte)"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica",
				"label": "🇨🇷 Costa Rica — Veículo por placa",
				"key": "vehicle-costa-rica"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica/traffic-infractions",
				"label": "🇨🇷 Costa Rica — Infrações de trânsito"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/canada/ontario-plate",
				"label": "🇨🇦 Canadá — Vencimento placa Ontário",
				"key": "vehicle-canada-ontario-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador",
				"label": "🇪🇨 Equador — Multas de veículo",
				"key": "vehicle-ecuador"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador/vehicle-by-plate-v3",
				"label": "🇪🇨 Equador — Veículo por placa v3"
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
				"label": "🇵🇾 Paraguai — Informações do veículo",
				"key": "vehicle-paraguay"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/spain",
				"label": "🇪🇸 Espanha",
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
						"label": "🇵🇪 Peru — Veículos",
						"key": "vehicle-peru-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-information",
						"label": "🇵🇪 Peru — Veículo por placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-v3",
						"label": "🇵🇪 Peru — Veículo por placa (v3)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-insurance",
						"label": "🇵🇪 Peru — Seguro SOAT"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-setare-arequipa",
						"label": "🇵🇪 Peru — Permissão SETARE Arequipa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-citv",
						"label": "🇵🇪 Peru — Inspeção técnica (CITV)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-sat-captura",
						"label": "🇵🇪 Peru — Ordem de captura (SAT Lima)"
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
						"label": "Veículo por VIN",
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
		"label": "Carteira de motorista",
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
				"label": "🇨🇴 Colômbia — RUNT habilitação (Premium)"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
				"label": "🇨🇴 Colômbia — RUNT habilitação (Básica)"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license",
				"label": "🇨🇱 Chile — Carteira de motorista"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license-block",
				"label": "🇨🇱 Chile — Bloqueio de carteira de motorista (Registro Civil)"
			},
			{
				"type": "doc",
				"id": "driver-validation/peru-driver-license",
				"label": "🇵🇪 Peru — Carteira de motorista"
			},
			{
				"type": "doc",
				"id": "driver-validation/florida-driver-license",
				"label": "🇺🇸 Flórida (EUA) — Carteira de motorista"
			},
			{
				"type": "doc",
				"id": "driver-validation/kansas-driver-license",
				"label": "🇺🇸 Kansas (EUA) — Carteira de motorista"
			},
			{
				"type": "doc",
				"id": "driver-validation/ontario-driver-license",
				"label": "🇨🇦 Ontário — Carteira de motorista"
			}
		]
	},
	{
		"type": "category",
		"label": "Verificação de antecedentes",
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
				"label": "🇧🇷 Brasil",
				"key": "background-check-brazil"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-certificate-verify",
				"label": "🇦🇷 Antecedentes criminais"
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
				"label": "🇨🇴 Contratos públicos"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-record-check",
				"label": "🇨🇴 Antecedentes na Polícia"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures",
				"label": "🇨🇴 Colombia - Verify Police Compliance with Corrective Measures"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures-premium",
				"label": "🇨🇴 Colombia - Police RNMC premium"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-comptroller-certificate",
				"label": "🇨🇴 Contraloria"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-disciplinary-records-attorneys-office",
				"label": "🇨🇴 Disciplinares (Procuradoria)"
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
				"label": "🇧🇪 Bélgica — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/bolivia-politically-exposed-persons",
				"label": "🇧🇴 Bolívia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/belarus-politically-exposed-persons",
				"label": "🇧🇾 Bielorrússia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/canada-politically-exposed-persons",
				"label": "🇨🇦 Canadá — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/costa-rica-politically-exposed-persons",
				"label": "🇨🇷 Costa Rica — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/cuba-politically-exposed-persons",
				"label": "🇨🇺 Cuba — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/germany-politically-exposed-persons",
				"label": "🇩🇪 Alemanha — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/ecuador-politically-exposed-persons",
				"label": "🇪🇨 Equador — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/estonia-politically-exposed-persons",
				"label": "🇪🇪 Estônia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/spain-politically-exposed-persons",
				"label": "🇪🇸 Espanha — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/finland-politically-exposed-persons",
				"label": "🇫🇮 Finlândia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/france-politically-exposed-persons",
				"label": "🇫🇷 França — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/guatemala-politically-exposed-persons",
				"label": "🇬🇹 Guatemala — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/honduras-politically-exposed-persons",
				"label": "🇭🇳 Honduras — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/iceland-politically-exposed-persons",
				"label": "🇮🇸 Islândia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/lithuania-politically-exposed-persons",
				"label": "🇱🇹 Lituânia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/latvia-politically-exposed-persons",
				"label": "🇱🇻 Letônia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/mexico-politically-exposed-persons",
				"label": "🇲🇽 México — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/nicaragua-politically-exposed-persons",
				"label": "🇳🇮 Nicarágua — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/netherlands-politically-exposed-persons",
				"label": "🇳🇱 Países Baixos — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/norway-politically-exposed-persons",
				"label": "🇳🇴 Noruega — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/poland-politically-exposed-persons",
				"label": "🇵🇱 Polônia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/paraguay-politically-exposed-persons",
				"label": "🇵🇾 Paraguai — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/sweden-politically-exposed-persons",
				"label": "🇸🇪 Suécia — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/el-salvador-politically-exposed-persons",
				"label": "🇸🇻 El Salvador — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/uruguay-politically-exposed-persons",
				"label": "🇺🇾 Uruguai — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/venezuela-politically-exposed-persons",
				"label": "🇻🇪 Venezuela — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/world-politically-exposed-persons",
				"label": "🌐 Global — PEP"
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
				"label": "Listas de vigilância e sanções",
				"collapsible": true,
				"collapsed": true,
				"key": "watchlists-101-en-0",
				"items": [
					{
						"type": "category",
						"label": "Estados Unidos",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-us",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/anti-kleptocracy-visa",
								"label": "🇺🇸 Restrições de visto por anticorrupção e direitos humanos",
								"key": "watchlist-en-0-anti-kleptocracy-visa"
							},
							{
								"type": "doc",
								"id": "background-check/international/cbp-wro",
								"label": "🇺🇸 Ordens de retenção e constatações da CBP",
								"key": "watchlist-en-0-cbp-wro"
							},
							{
								"type": "doc",
								"id": "background-check/international/fincen-special-measures",
								"label": "🇺🇸 Medidas especiais 311 e 9714 da FinCEN",
								"key": "watchlist-en-0-fincen-special-measures"
							},
							{
								"type": "doc",
								"id": "background-check/international/cuba-restricted",
								"label": "🇺🇸 Lista restrita de Cuba do Departamento de Estado",
								"key": "watchlist-en-0-cuba-restricted"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-aeca-debarments",
								"label": "🇺🇸 Inabilitações AECA da DDTC dos EUA",
								"key": "watchlist-en-0-ddtc-aeca-debarments"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-penalties",
								"label": "🇺🇸 Penalidades e acordos de supervisão da DDTC dos EUA",
								"key": "watchlist-en-0-ddtc-penalties"
							},
							{
								"type": "doc",
								"id": "background-check/international/dod-chinese-military-companies",
								"label": "🇺🇸 Empresas militares chinesas do Departamento de Defesa dos EUA",
								"key": "watchlist-en-0-dod-chinese-military-companies"
							},
							{
								"type": "doc",
								"id": "background-check/international/fcc-covered-list",
								"label": "🇺🇸 Covered List da FCC dos EUA",
								"key": "watchlist-en-0-fcc-covered-list"
							},
							{
								"type": "doc",
								"id": "background-check/international/fdic-failed-banks",
								"label": "🇺🇸 Bancos em falência da FDIC dos EUA",
								"key": "watchlist-en-0-fdic-failed-banks"
							},
							{
								"type": "doc",
								"id": "background-check/international/fed-reserve-actions",
								"label": "🇺🇸 Ações de enforcement do Federal Reserve dos EUA",
								"key": "watchlist-en-0-fed-reserve-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/finra-actions",
								"label": "🇺🇸 Ações de enforcement da FINRA dos EUA",
								"key": "watchlist-en-0-finra-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ice-most-wanted",
								"label": "🇺🇸 Foragidos mais procurados do ICE dos EUA",
								"key": "watchlist-en-0-ice-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/occ-actions",
								"label": "🇺🇸 Ações de enforcement da OCC dos EUA",
								"key": "watchlist-en-0-occ-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bis-antiboycott-requesters",
								"label": "🇺🇸 Lista de solicitantes do Escritório de Conformidade Antiboicote dos EUA",
								"key": "watchlist-en-0-bis-antiboycott-requesters"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-exclusions",
								"label": "🇺🇸 Exclusões de compras do SAM dos EUA",
								"key": "watchlist-en-0-sam-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-special-exclusions",
								"label": "🇺🇸 Exclusões legislativas especiais dos EUA",
								"key": "watchlist-en-0-sam-special-exclusions"
							}
						]
					},
					{
						"type": "category",
						"label": "União Europeia",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-eu",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/eu-travel-bans",
								"label": "🇪🇺 Proibições de viagem consolidadas da UE",
								"key": "watchlist-en-0-eu-travel-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-council-sanctions",
								"label": "🇪🇺 Entidades sancionadas no Jornal Oficial do Conselho da UE",
								"key": "watchlist-en-0-eu-council-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-sanctions",
								"label": "🇪🇺 Sanções da ESMA da UE",
								"key": "watchlist-en-0-esma-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-suspensions",
								"label": "🇪🇺 Suspensões e remoções da ESMA da UE",
								"key": "watchlist-en-0-esma-suspensions"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-sanctions-map",
								"label": "🇪🇺 Mapa de sanções da UE",
								"key": "watchlist-en-0-eu-sanctions-map"
							}
						]
					},
					{
						"type": "category",
						"label": "Internacional",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-international",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/argentina-repet",
								"label": "🇦🇷 Sanções RePET da Argentina",
								"key": "watchlist-en-0-argentina-repet"
							},
							{
								"type": "doc",
								"id": "background-check/international/australia-sanctions",
								"label": "🇦🇺 Lista consolidada de sanções da Austrália",
								"key": "watchlist-en-0-australia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/austria-sanctions",
								"label": "🇦🇹 Restrições de financiamento do terrorismo do Banco Nacional da Áustria",
								"key": "watchlist-en-0-austria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/azerbaijan-fms-sanctions",
								"label": "🇦🇿 Lista nacional do Azerbaijão",
								"key": "watchlist-en-0-azerbaijan-fms-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/belgium-sanctions",
								"label": "🇧🇪 Sanções financeiras da Bélgica",
								"key": "watchlist-en-0-belgium-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bulgaria-sanctions",
								"label": "🇧🇬 Pessoas de interesse da Bulgária",
								"key": "watchlist-en-0-bulgaria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-autonomous-sanctions",
								"label": "🇨🇦 Lista consolidada de sanções autônomas do Canadá",
								"key": "watchlist-en-0-canada-autonomous-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-facfoa",
								"label": "🇨🇦 Lei canadense de congelamento de bens de agentes públicos estrangeiros corruptos",
								"key": "watchlist-en-0-canada-facfoa"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-terrorist-entities",
								"label": "🇨🇦 Entidades terroristas listadas do Canadá",
								"key": "watchlist-en-0-canada-terrorist-entities"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-nro",
								"label": "🇨🇦 Organizações de pesquisa designadas do Canadá",
								"key": "watchlist-en-0-canada-nro"
							},
							{
								"type": "doc",
								"id": "background-check/international/china-sanctions",
								"label": "🇨🇳 Pesquisa de sanções da China",
								"key": "watchlist-en-0-china-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/czech-sanctions",
								"label": "🇨🇿 Sanções nacionais da República Tcheca",
								"key": "watchlist-en-0-czech-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/egypt-terrorists",
								"label": "🇪🇬 Lista nacional de terroristas do Egito",
								"key": "watchlist-en-0-egypt-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/estonia-sanctions",
								"label": "🇪🇪 Lista da Lei de sanções internacionais da Estônia",
								"key": "watchlist-en-0-estonia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-blacklist",
								"label": "🇫🇷 Lista de serviços financeiros ilegais da AMF da França",
								"key": "watchlist-en-0-france-amf-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-sanctions",
								"label": "🇫🇷 Sanções regulatórias da AMF da França",
								"key": "watchlist-en-0-france-amf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-gels-avoirs",
								"label": "🇫🇷 Registro nacional de congelamento de bens da França",
								"key": "watchlist-en-0-france-gels-avoirs"
							},
							{
								"type": "doc",
								"id": "background-check/international/georgia-otkhozoria-tatunashvili",
								"label": "🇬🇪 Lista Otkhozoria–Tatunashvili da Geórgia",
								"key": "watchlist-en-0-georgia-otkhozoria-tatunashvili"
							},
							{
								"type": "doc",
								"id": "background-check/international/bka-wanted",
								"label": "🇩🇪 Foragidos procurados pelo BKA da Alemanha",
								"key": "watchlist-en-0-bka-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/guernsey-gfsc-prohibitions",
								"label": "🇬🇬 Proibições e diretores inabilitados da FSC de Guernsey",
								"key": "watchlist-en-0-guernsey-gfsc-prohibitions"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-nse-debarred",
								"label": "🇮🇳 Entidades inabilitadas da NSE da Índia",
								"key": "watchlist-en-0-india-nse-debarred"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-mha-banned",
								"label": "🇮🇳 Organizações banidas do Ministério do Interior da Índia",
								"key": "watchlist-en-0-india-mha-banned"
							},
							{
								"type": "doc",
								"id": "background-check/international/indonesia-dttot",
								"label": "🇮🇩 Lista indonésia de suspeitos de terrorismo (DTTOT)",
								"key": "watchlist-en-0-indonesia-dttot"
							},
							{
								"type": "doc",
								"id": "background-check/international/iran-mfa-sanctions",
								"label": "🇮🇷 Lista de sanções do Irã",
								"key": "watchlist-en-0-iran-mfa-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ireland-unlawful-organisations",
								"label": "🇮🇪 Ordens de supressão de organizações ilícitas da Irlanda",
								"key": "watchlist-en-0-ireland-unlawful-organisations"
							},
							{
								"type": "doc",
								"id": "background-check/international/isle-of-man-disqualified",
								"label": "🇮🇲 Diretores inabilitados da FSA da Ilha de Man",
								"key": "watchlist-en-0-isle-of-man-disqualified"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-crypto-seizures",
								"label": "🇮🇱 Lista de carteiras cripto sancionadas de Israel",
								"key": "watchlist-en-0-israel-crypto-seizures"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-mod-terrorists",
								"label": "🇮🇱 Organizações terroristas e associações não autorizadas de Israel",
								"key": "watchlist-en-0-israel-mod-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-nbctf-wmd",
								"label": "🇮🇱 Designações de Israel sobre distribuição e financiamento de ADM",
								"key": "watchlist-en-0-israel-nbctf-wmd"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-mof-sanctions",
								"label": "🇯🇵 Sanções econômicas do Japão e lista de pessoas elegíveis",
								"key": "watchlist-en-0-japan-mof-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-meti-end-user",
								"label": "🇯🇵 Lista de usuários finais do METI do Japão",
								"key": "watchlist-en-0-japan-meti-end-user"
							},
							{
								"type": "doc",
								"id": "background-check/international/kazakhstan-afm-sanctions",
								"label": "🇰🇿 Listas de terrorismo e financiamento do terrorismo do Cazaquistão",
								"key": "watchlist-en-0-kazakhstan-afm-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/kyrgyzstan-sfis-sanctions",
								"label": "🇰🇬 Lista nacional do Quirguistão",
								"key": "watchlist-en-0-kyrgyzstan-sfis-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-fiu-sanctions",
								"label": "🇱🇻 Sanções da UIF da Letônia",
								"key": "watchlist-en-0-latvia-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-magnitsky",
								"label": "🇱🇻 Lista de sanções da lei Magnitsky da Letônia",
								"key": "watchlist-en-0-latvia-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-magnitsky",
								"label": "🇱🇹 Pessoas designadas da Lituânia – emendas Magnitsky",
								"key": "watchlist-en-0-lithuania-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lb-blacklist",
								"label": "🇱🇹 Serviços financeiros ilegais da Lituânia",
								"key": "watchlist-en-0-lithuania-lb-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lpt-blocklist",
								"label": "🇱🇹 Operadores de jogo ilegal da Lituânia",
								"key": "watchlist-en-0-lithuania-lpt-blocklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-sanctions",
								"label": "🇱🇹 Sanções internacionais da Lituânia",
								"key": "watchlist-en-0-lithuania-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/luxembourg-cssf-sanctions",
								"label": "🇱🇺 Sanções administrativas de Luxemburgo",
								"key": "watchlist-en-0-luxembourg-cssf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-bnm-fca",
								"label": "🇲🇾 Lista de alerta ao consumidor financeiro da Malásia",
								"key": "watchlist-en-0-malaysia-bnm-fca"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-moha-sanctions",
								"label": "🇲🇾 Lista de sanções do MOHA da Malásia",
								"key": "watchlist-en-0-malaysia-moha-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-aob",
								"label": "🇲🇾 Atuações do AOB da Comissão de Valores da Malásia",
								"key": "watchlist-en-0-malaysia-sc-aob"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-investor-alert",
								"label": "🇲🇾 Lista de alerta ao investidor da Comissão de Valores da Malásia",
								"key": "watchlist-en-0-malaysia-sc-investor-alert"
							},
							{
								"type": "doc",
								"id": "background-check/international/moldova-sanctions",
								"label": "🇲🇩 Sanções da Moldávia – terrorismo e ADM",
								"key": "watchlist-en-0-moldova-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/monaco-gel-fonds",
								"label": "🇲🇨 Lista nacional de congelamento de fundos de Mônaco",
								"key": "watchlist-en-0-monaco-gel-fonds"
							},
							{
								"type": "doc",
								"id": "background-check/international/nepal-fiu-sanctions",
								"label": "🇳🇵 Pessoas ou grupos proibidos do Nepal",
								"key": "watchlist-en-0-nepal-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/netherlands-terrorist-sanctions",
								"label": "🇳🇱 Lista nacional de sanções por terrorismo dos Países Baixos",
								"key": "watchlist-en-0-netherlands-terrorist-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/politie-opsporingslijst",
								"label": "🇳🇱 Lista nacional de procura da polícia dos Países Baixos",
								"key": "watchlist-en-0-politie-opsporingslijst"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-terrorists",
								"label": "🇳🇿 Entidades terroristas designadas da Nova Zelândia",
								"key": "watchlist-en-0-new-zealand-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-russia-sanctions",
								"label": "🇳🇿 Sanções da Nova Zelândia contra a Rússia",
								"key": "watchlist-en-0-new-zealand-russia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/nigeria-sanctions",
								"label": "🇳🇬 Lista de sanções da Nigéria",
								"key": "watchlist-en-0-nigeria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/norges-bank-exclusions",
								"label": "🇳🇴 Observação e exclusão do Norges Bank",
								"key": "watchlist-en-0-norges-bank-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ohchr-settlements",
								"label": "🇺🇳 Empresas ligadas a assentamentos na Cisjordânia segundo o ACNUDH",
								"key": "watchlist-en-0-ohchr-settlements"
							},
							{
								"type": "doc",
								"id": "background-check/international/pakistan-nacta-proscribed",
								"label": "🇵🇰 Pessoas proscritas da NACTA do Paquistão",
								"key": "watchlist-en-0-pakistan-nacta-proscribed"
							},
							{
								"type": "doc",
								"id": "background-check/international/palestine-pma-freezing",
								"label": "🇵🇸 Lista local de congelamento da Autoridade Monetária da Palestina",
								"key": "watchlist-en-0-palestine-pma-freezing"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-procor-wanted",
								"label": "🇵🇭 Mais procurados das Filipinas – região da Cordilheira",
								"key": "watchlist-en-0-philippines-procor-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-sec-advisories",
								"label": "🇵🇭 Avisos da SEC das Filipinas",
								"key": "watchlist-en-0-philippines-sec-advisories"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-mswia-sanctions",
								"label": "🇵🇱 Lista polonesa de pessoas e entidades sujeitas a sanções",
								"key": "watchlist-en-0-poland-mswia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-giif-sanctions",
								"label": "🇵🇱 Sanções da Polônia – lavagem de dinheiro e financiamento do terrorismo",
								"key": "watchlist-en-0-poland-giif-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/qatar-natc-sanctions",
								"label": "🇶🇦 Registro unificado de pessoas e entidades sancionadas do Catar",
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
								"label": "🇷🇸 Lista nacional sérvia de pessoas designadas",
								"key": "watchlist-en-0-serbia-apml-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/singapore-mas-sanctions",
								"label": "🇸🇬 Sanções financeiras direcionadas de Singapura",
								"key": "watchlist-en-0-singapore-mas-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-fic-tfs",
								"label": "🇿🇦 Sanções financeiras direcionadas da África do Sul",
								"key": "watchlist-en-0-south-africa-fic-tfs"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-wanted",
								"label": "🇿🇦 Pessoas procuradas da África do Sul",
								"key": "watchlist-en-0-south-africa-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/spain-police-wanted",
								"label": "🇪🇸 Lista dos mais procurados da Polícia Nacional da Espanha",
								"key": "watchlist-en-0-spain-police-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-rulings",
								"label": "🇨🇭 Decisões finais da FINMA da Suíça",
								"key": "watchlist-en-0-switzerland-finma-rulings"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-warning",
								"label": "🇨🇭 Lista de alertas da FINMA da Suíça",
								"key": "watchlist-en-0-switzerland-finma-warning"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-seco-sanctions",
								"label": "🇨🇭 Sanções e embargos da SECO da Suíça",
								"key": "watchlist-en-0-switzerland-seco-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/thailand-amlo-sanctions",
								"label": "🇹🇭 Lista de pessoas designadas da Tailândia",
								"key": "watchlist-en-0-thailand-amlo-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-masak-sanctions",
								"label": "🇹🇷 Lista de sanções de congelamento de bens da Turquia (MASAK)",
								"key": "watchlist-en-0-turkey-masak-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-terror-wanted",
								"label": "🇹🇷 Lista de terroristas procurados do Ministério do Interior da Turquia",
								"key": "watchlist-en-0-turkey-terror-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-disqualified-directors",
								"label": "🇬🇧 Diretores inabilitados do Companies House do Reino Unido",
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
								"label": "🇬🇧 Mais procurados da NCA do Reino Unido",
								"key": "watchlist-en-0-nca-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-proscribed-terrorists",
								"label": "🇬🇧 Grupos ou organizações terroristas proscritos do Reino Unido",
								"key": "watchlist-en-0-uk-proscribed-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-nsdc-sanctions",
								"label": "🇺🇦 Registro estatal de sanções do NSDC da Ucrânia",
								"key": "watchlist-en-0-ukraine-nsdc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-sfms-blacklist",
								"label": "🇺🇦 Lista negra do SFMS da Ucrânia",
								"key": "watchlist-en-0-ukraine-sfms-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/uae-local-terrorists",
								"label": "🇦🇪 Lista local de terroristas dos Emirados Árabes Unidos",
								"key": "watchlist-en-0-uae-local-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-bcb-disqualified",
								"label": "Lista — Pessoas inabilitadas do BCB do Brasil"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-tcu-disqualified",
								"label": "Lista — Inabilitados do TCU do Brasil"
							},
							{
								"type": "doc",
								"id": "background-check/international/fbi-lazarus-crypto-wallets",
								"label": "Lista — Carteiras cripto Lazarus do FBI"
							},
							{
								"type": "doc",
								"id": "background-check/international/ransomwhere-crypto-addresses",
								"label": "Lista — Endereços de ransomware ransomwhe.re"
							}
						]
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "Registros eleitorais",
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
				"label": "🇨🇴 Colômbia — Local de votação (Registraduría)"
			},
			{
				"type": "doc",
				"id": "legal/epic-eci",
				"label": "🇮🇳 Índia — Consulta de nome EPIC (Voter ID)"
			},
			{
				"type": "doc",
				"id": "legal/voting-eci-epic",
				"label": "🇮🇳 Índia — Local de votação EPIC"
			}
		]
	},
	{
		"type": "category",
		"label": "Saúde",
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
				"label": "🇦🇷 Argentina — Profissional de saúde (SISA)"
			},
			{
				"type": "doc",
				"id": "identity/brazil-medical-professional",
				"label": "🇧🇷 Brasil — Profissional médico (CRM)"
			},
			{
				"type": "doc",
				"id": "identity/chile-health-worker",
				"label": "🇨🇱 Chile — Profissional de saúde (RNPI)"
			},
			{
				"type": "doc",
				"id": "legal/health",
				"label": "🇨🇴 Colômbia — APIs de saúde"
			},
			{
				"type": "doc",
				"id": "legal/colombia-rethus",
				"label": "🇨🇴 Colômbia — RETHUS"
			},
			{
				"type": "doc",
				"id": "legal/colombia-adres",
				"label": "🇨🇴 Colômbia — ADRES"
			},
			{
				"type": "doc",
				"id": "legal/verify-colombian-affiliations",
				"label": "🇨🇴 Colômbia — Saúde e previdência"
			},
			{
				"type": "doc",
				"id": "identity/mexico-health-worker",
				"label": "🇲🇽 México — Licença de saúde"
			},
			{
				"type": "doc",
				"id": "identity/panama-health-worker",
				"label": "🇵🇦 Panamá — Profissional de saúde (MINSA)"
			},
			{
				"type": "doc",
				"id": "background-check/international/health-exclusions",
				"label": "🌐 Exclusões de saúde HHS OIG (LEIE)"
			}
		]
	},
	{
		"type": "category",
		"label": "Verificações legais",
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
				"label": "🇨🇴 Colômbia — COPNIA por documento"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia-license",
				"label": "🇨🇴 Colômbia — COPNIA por matrícula"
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
		"label": "Recursos",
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
				"label": "Projetos",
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
				"label": "Fluxos de projeto",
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
				"label": "Logins de aplicativo",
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
				"label": "Registros de aplicativo",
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
				"label": "Créditos",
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
				"label": "Validações de e-mail",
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
				"label": "Validações de telefone",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/phone-validations/phone-validations",
						"label": "Validações de Telefone"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/the-phone-validation-object",
						"label": "O Objeto Phone Validation"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-manual-phone-validation",
						"label": "Criar uma Validação de Telefone Manual"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-phone-validation",
						"label": "Criar uma Validação de Telefone"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/retrieve-a-phone-validation",
						"label": "Recuperar uma Validação de Telefone"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/list-all-phone-validations",
						"label": "Listar Todas as Validações de Telefone"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/validate-a-phone-validation",
						"label": "Validar uma Validação de Telefone"
					},
					{
						"type": "doc",
						"id": "phone-validations/sms-and-whatsapp-prices",
						"label": "Preços de SMS e WhatsApp"
					}
				]
			},
			{
				"type": "category",
				"label": "Tickets de suporte",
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
				"label": "Centros de custo",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/cost-centers/cost-centers",
						"label": "Centros de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/the-cost-center-object",
						"label": "O objeto centro de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/create-a-cost-center",
						"label": "Criar um centro de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/retrieve-a-cost-center",
						"label": "Consultar um centro de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/list-all-cost-centers",
						"label": "Listar centros de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/update-a-cost-center",
						"label": "Atualizar um centro de custo"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/delete-a-cost-center",
						"label": "Desativar um centro de custo"
					}
				]
			},
			{
				"type": "category",
				"label": "Gestão de equipe e acesso",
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
						"label": "Integração de Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-enroll-kyc-webhooks",
						"label": "Webhooks do Smart Enroll (KYC)"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-fleet-webhooks",
						"label": "Webhooks do SmartFleet"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-reports-webhooks",
						"label": "Webhooks do SmartReports"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/reports-b2c-webhooks",
						"label": "Webhooks Reports B2C"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/supported-events",
						"label": "Eventos suportados"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/the-webhook-object",
						"label": "O objeto Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/create-a-webhook",
						"label": "Criar um Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/retrieve-a-webhook",
						"label": "Recuperar um Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/list-all-webhooks",
						"label": "Listar todos os Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/update-a-webhook",
						"label": "Atualizar um Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/delete-a-webhook",
						"label": "Excluir um Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/test-a-webhook",
						"label": "Testar um Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/rotate-webhook-secret",
						"label": "Rotacionar segredo do Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-events",
						"label": "Eventos e reenvio de Webhook"
					},
					webhookEventsSidebar.pt
				]
			},
			{
				"type": "category",
				"label": "Retenção e exclusão de dados",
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
				"label": "Política de Privacidade"
			},
			{
				"type": "doc",
				"id": "legal/terms-and-conditions",
				"label": "Termos e Condições"
			},
			{
				"type": "doc",
				"id": "legal/service-level-agreement",
				"label": "Acordo de Nível de Serviço"
			},
			{
				"type": "doc",
				"id": "legal/billing-policy",
				"label": "Política de faturamento"
			},
			{
				"type": "doc",
				"id": "legal/verifik-for-enterprises-hub-eng",
				"label": "Verifik for Enterprises HUB"
			},
			{
				"type": "doc",
				"id": "legal/smartcheck-terms-and-conditions-of-use",
				"label": "Termos e Condições de Uso do SmartCheck"
			}
		]
	},
	{
		"type": "category",
		"label": "Roteiro",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "roadmap/roadmap-2026",
				"label": "Roteiro 2026"
			}
		]
	},
	{
		"type": "category",
		"label": "Referência",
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
