// @ts-check
/** ZH docs; unified with sidebars.js (Biometrics & Liveness CRUD + developer hubs). */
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
		"label": "主页"
	},
	{
		"type": "doc",
		"id": "api-reference/overview",
		"label": "API 参考"
	},
	{
		"type": "doc",
		"id": "ai/mcp",
		"label": "AI 与 MCP"
	},
	{
		"type": "doc",
		"id": "ai/skills",
		"label": "代理技能"
	},
	{
		"type": "doc",
		"id": "demos/index",
		"label": "交互式演示"
	},
	{
		"type": "doc",
		"id": "sdks/index",
		"label": "SDK 与集成库"
	},
	{
		"type": "doc",
		"id": "changelog/index",
		"label": "更新日志"
	},
	{
		"type": "category",
		"label": "认证",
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
		"label": "客户",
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
				"label": "数据保留"
			}
		]
	},
	{
		"type": "category",
		"label": "Smart 产品",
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
						"label": "以队列方式调用接口 (async)"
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
						"label": "概述"
					},
					{
						"type": "doc",
						"id": "smart-reports/headless-api-guide",
						"label": "无界面 API 指南"
					},
					{
						"type": "doc",
						"id": "smart-reports/mcp-and-ai-agents",
						"label": "MCP 与 AI 智能体"
					},
					{
						"type": "category",
						"label": "报告",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/run-a-smart-report",
								"label": "运行 SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-smart-reports",
								"label": "列出 SmartReports"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-report",
								"label": "创建 SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-report",
								"label": "获取 SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-report",
								"label": "更新 SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-report",
								"label": "删除 SmartReport"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-smart-report-pdf",
								"label": "生成 SmartReport PDF"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-smart-report-pdf",
								"label": "下载 SmartReport PDF"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-smart-report-html",
								"label": "获取 SmartReport HTML"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-smart-report-email",
								"label": "发送 SmartReport 邮件"
							}
						]
					},
					{
						"type": "category",
						"label": "报告模板",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-templates",
								"label": "列出报告模板"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-report-template",
								"label": "创建报告模板"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-report-template",
								"label": "获取报告模板"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-report-template",
								"label": "更新报告模板"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-report-template",
								"label": "删除报告模板"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-template-layout",
								"label": "AI 生成模板布局"
							},
							{
								"type": "doc",
								"id": "smart-reports/preview-template-html",
								"label": "预览模板 HTML"
							},
							{
								"type": "doc",
								"id": "smart-reports/introspect-sample-data",
								"label": "解析示例数据结构"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-theme-starters",
								"label": "列出起始主题"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-score-profiles",
								"label": "列出评分配置方案"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-simulated-responses",
								"label": "列出模拟响应"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-simulated-response",
								"label": "获取模拟响应"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-template-sample",
								"label": "发送模板示例邮件"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-template-sample",
								"label": "下载模板示例 PDF"
							}
						]
					},
					{
						"type": "category",
						"label": "预设与批量配置",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-presets",
								"label": "列出报告预设"
							},
							{
								"type": "doc",
								"id": "smart-reports/clone-a-report-preset",
								"label": "克隆报告预设"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-batch-configurations",
								"label": "列出批量配置"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-batch-configuration",
								"label": "创建批量配置"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-batch-configuration",
								"label": "获取批量配置"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-configuration-input-schema",
								"label": "获取输入结构 Schema"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-batch-configuration",
								"label": "更新批量配置"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-batch-configuration",
								"label": "删除批量配置"
							}
						]
					},
					{
						"type": "category",
						"label": "批量执行",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-smart-batches",
								"label": "列出批次 (SmartBatches)"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-batch",
								"label": "创建 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-smart-batch-from-file",
								"label": "从文件创建 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-batch",
								"label": "获取 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-batch",
								"label": "更新 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-batch",
								"label": "删除 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/start-a-smart-batch",
								"label": "启动 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/estimate-smart-batch-cost",
								"label": "估算 SmartBatch 费用"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-smart-batch-progress",
								"label": "查询 SmartBatch 进度"
							},
							{
								"type": "doc",
								"id": "smart-reports/pause-a-smart-batch",
								"label": "暂停 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/resume-a-smart-batch",
								"label": "恢复 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-failed-batch-rows",
								"label": "重试失败行"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-batch-row-steps",
								"label": "重试行步骤"
							},
							{
								"type": "doc",
								"id": "smart-reports/cancel-a-smart-batch",
								"label": "取消 SmartBatch"
							},
							{
								"type": "doc",
								"id": "smart-reports/append-smart-batch-rows",
								"label": "追加 SmartBatch 行"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-batch-row-report",
								"label": "获取行报告"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-configuration-batch-stats",
								"label": "获取配置批次统计"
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
						"label": "Check List API 指南"
					},
					{
						"type": "doc",
						"id": "check-list/list-all-check-lists",
						"label": "列出清单"
					},
					{
						"type": "doc",
						"id": "check-list/create-a-check-list",
						"label": "创建清单"
					},
					{
						"type": "doc",
						"id": "check-list/retrieve-a-check-list",
						"label": "获取清单"
					},
					{
						"type": "doc",
						"id": "check-list/update-a-check-list",
						"label": "更新清单"
					},
					{
						"type": "doc",
						"id": "check-list/delete-a-check-list",
						"label": "删除清单"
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
						"label": "控制台配置向导与演练场"
					},
					{
						"type": "category",
						"label": "SDK 开发包",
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
								"label": "核心 SDK (@verifik/access)"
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
						"label": "OAuth 2.0 / OIDC 与 ES256 JWKS"
					},
					{
						"type": "doc",
						"id": "access/passkeys-magic-links-mfa",
						"label": "通行密钥、魔法链接与 TOTP MFA"
					},
					{
						"type": "doc",
						"id": "access/security-portal",
						"label": "托管安全门户与自助 API"
					},
					{
						"type": "doc",
						"id": "access/users-sessions-webhooks",
						"label": "认证用户、会话与签名 Webhook"
					},
					{
						"type": "doc",
						"id": "access/bot-protection-and-attack-mode",
						"label": "机器人与欺诈防护及攻击模式"
					},
					{
						"type": "category",
						"label": "阶跃认证 (Step-Up)",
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
								"label": "阶跃验证方式"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/usage-mau-and-sandbox",
						"label": "MAU 计量与沙盒模式"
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
						"label": "SmartEnroll API 指南"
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
		"label": "生物识别与防伪检测",
		"link": {
			"type": "doc",
			"id": "biometrics/overview"
		},
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "category",
				"label": "HumanID 与人脸生物识别",
				"collapsible": true,
				"items": [
					{
						"type": "category",
						"label": "HumanID（零知识证明）",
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
						"label": "人脸比对",
						"collapsible": true,
						"items": [
							"biometrics/compare",
							"biometrics/compare-live",
							"biometrics/compare-with-liveness",
							"biometrics/verify-face"
						]
					},
					{
						"type": "category",
						"label": "人脸检索",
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
					"resources/persons/create-a-person-with-liveness",
					"resources/persons/retrieve-a-person",
					"resources/persons/list-all-persons",
					"resources/persons/lookup-a-person",
					"resources/persons/update-a-person",
					"resources/persons/delete-a-person"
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
					"resources/collections/list-all-collections",
					"resources/collections/update-a-collection",
					"resources/collections/delete-a-collection"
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
				"label": "证件防伪检测 (CRUD)",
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
				"label": "证件扫描与 OCR",
				"collapsible": true,
				"items": [
					"ocr-engines/scan-studio",
					"ocr-engines/scan-agent",
					"ocr-engines/scan-prompt",
					{
						"type": "category",
						"label": "Scan Prompt 模板 (CRUD)",
						"collapsible": true,
						"items": [
							"ocr-engines/scan-prompt/ocr-engines-scan-prompt-create-a-scan-prompt-template",
							"ocr-engines/scan-prompt/ocr-engines-scan-prompt-list-of-scan-prompt-templates",
							"ocr-engines/scan-prompt/ocr-engines-scan-prompt-update-a-scan-prompt-template",
							"ocr-engines/scan-prompt/ocr-engines-scan-prompt-delete-a-scan-prompt-template"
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
		"label": "通信",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "communication/email-otp",
				"label": "邮件 OTP"
			},
			{
				"type": "doc",
				"id": "communication/sms",
				"label": "短信"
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
		"label": "身份核验",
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
				"label": "🇦🇷 阿根廷公民（DNI）",
				"key": "identity-argentina"
			},
			{
				"type": "doc",
				"id": "identity/argentina-extra",
				"label": "🇦🇷 阿根廷 — 扩展身份"
			},
			{
				"type": "doc",
				"id": "identity/bolivia",
				"label": "🇧🇴 玻利维亚公民（CI）",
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
				"label": "🇨🇦 加拿大 — 驾驶证（BC 与安大略）",
				"key": "identity-canada"
			},
			{
				"type": "doc",
				"id": "identity/chile",
				"label": "🇨🇱 智利国民身份证（RUN）",
				"key": "identity-chile"
			},
			{
				"type": "doc",
				"id": "identity/chile-taxpayer",
				"label": "🇨🇱 智利 — 纳税人（RUT）",
				"key": "identity-chile-taxpayer"
			},
			{
				"type": "doc",
				"id": "identity/chile-validate-documents",
				"label": "🇨🇱 智利 — 身份证件有效性",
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
				"label": "🇨🇴 哥伦比亚证件指南"
			},
			{
				"type": "doc",
				"id": "identity/colombia-full-id",
				"label": "🇨🇴 国民身份证（扩展）"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-certificate",
				"label": "🇨🇴 选举机构有效性证明"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-citizen-by-name",
				"label": "🇨🇴 哥伦比亚 — 按姓名查公民 (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-cedula-barcode",
				"label": "🇨🇴 Colombia — Cédula barcode (PDF417)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-registraduria",
				"label": "🇨🇴 哥伦比亚 — 通过 Registraduría（SCCRC）查询公民"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-serial",
				"label": "🇨🇴 哥伦比亚 — 按序列号查民事登记"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-matrimonio",
				"label": "🇨🇴 哥伦比亚 — 婚姻民事登记"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ce",
				"label": "🇨🇴 外国人 CE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-pep-id",
				"label": "🇨🇴 PEP（特别居留）"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ppt",
				"label": "🇨🇴 PPT（临时保护）"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
				"label": "🇨🇴 PEP 查询（AML）"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-electoral-candidates",
				"label": "哥伦比亚 — PEP 选举候选人"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-political-parties",
				"label": "哥伦比亚 — PEP 政党官员"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-government-structure",
				"label": "哥伦比亚 — PEP 政府架构"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-diplomatic-corps",
				"label": "哥伦比亚 — PEP 外交使团"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-foreign-missions",
				"label": "哥伦比亚 — PEP 驻外使团"
			},
			{
				"type": "doc",
				"id": "identity/colombia-situacion-militar",
				"label": "🇨🇴 兵役状况"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-vigencia",
				"label": "🇨🇴 哥伦比亚 — 身份证状态"
			},
			{
				"type": "doc",
				"id": "identity/colombia-electrical-mechanical-license",
				"label": "🇨🇴 哥伦比亚 — 电气与机械执照"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cpae-license",
				"label": "🇨🇴 哥伦比亚 — CPAE 执照"
			},
			{
				"type": "doc",
				"id": "identity/colombia-chemical-engineering-license",
				"label": "🇨🇴 哥伦比亚 — CPIQ 执照"
			},
			{
				"type": "doc",
				"id": "identity/colombia-sst-license",
				"label": "🇨🇴 哥伦比亚 — SST 执照"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica",
				"label": "🇨🇷 哥斯达黎加国民身份证（CCCR）",
				"key": "identity-costa-rica"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica/votacion",
				"label": "🇨🇷 哥斯达黎加 — 投票地点"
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
				"label": "🇪🇨 厄瓜多尔公民（CCEC）",
				"key": "identity-ecuador"
			},
			{
				"type": "doc",
				"id": "identity/ecuador/votacion",
				"label": "🇪🇨 厄瓜多尔 — 投票地点"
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
				"label": "🇭🇳 洪都拉斯 — 投票地点"
			},
			{
				"type": "doc",
				"id": "identity/mexico",
				"label": "🇲🇽 墨西哥公民",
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
				"label": "🇲🇽 墨西哥 — INE 验证"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine-ocr",
				"label": "🇲🇽 墨西哥 — INE OCR"
			},
			{
				"type": "doc",
				"id": "identity/mexico-cedula-profesional",
				"label": "🇲🇽 墨西哥 — 专业执照"
			},
			{
				"type": "doc",
				"id": "identity/mexico-siged-certificado",
				"label": "🇲🇽 墨西哥 — 学历证书（folio）"
			},
			{
				"type": "doc",
				"id": "identity/panama",
				"label": "🇵🇦 巴拿马国民身份证（CCPA）",
				"key": "identity-panama"
			},
			{
				"type": "doc",
				"id": "identity/panama-lawyer-idoneidad",
				"label": "🇵🇦 巴拿马 — 律师适任"
			},
			{
				"type": "doc",
				"id": "identity/panama-jtia-license",
				"label": "🇵🇦 巴拿马 — JTIA 执照"
			},
			{
				"type": "doc",
				"id": "identity/paraguay",
				"label": "🇵🇾 巴拉圭公民（CIC）",
				"key": "identity-paraguay"
			},
			{
				"type": "doc",
				"id": "identity/peru",
				"label": "🇵🇪 秘鲁公民（DNI）",
				"key": "identity-peru"
			},
			{
				"type": "doc",
				"id": "identity/peru-foreigner-id",
				"label": "🇵🇪 秘鲁外国人 CE"
			},
			{
				"type": "doc",
				"id": "identity/peru-full-id",
				"label": "🇵🇪 秘鲁 DNI（扩展）"
			},
			{
				"type": "doc",
				"id": "identity/peru-renacyt",
				"label": "🇵🇪 秘鲁 — RENACYT 与学位"
			},
			{
				"type": "doc",
				"id": "identity/spain-citizen",
				"label": "🇪🇸 西班牙公民"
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
				"label": "🇻🇪 委内瑞拉国民（CCVE）"
			},
			{
				"type": "doc",
				"id": "identity/venezuela-foreigner-id",
				"label": "🇻🇪 委内瑞拉 — 外国人身份证（CEVE）"
			},
			{
				"type": "doc",
				"id": "identity/australia-citizen",
				"label": "🇦🇺 澳大利亚 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/czechia-citizen",
				"label": "🇨🇿 捷克 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/denmark-citizen",
				"label": "🇩🇰 丹麦 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/estonia-citizen",
				"label": "🇪🇪 爱沙尼亚 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/france-citizen",
				"label": "🇫🇷 法国 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/norway-citizen",
				"label": "🇳🇴 挪威 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/poland-citizen",
				"label": "🇵🇱 波兰 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/romania-citizen",
				"label": "🇷🇴 罗马尼亚 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/slovakia-citizen",
				"label": "🇸🇰 斯洛伐克 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/united-states-citizen",
				"label": "🇺🇸 美国 — 公民与个体户"
			},
			{
				"type": "doc",
				"id": "identity/latam-education-score",
				"label": "拉美 — 教育评分"
			},
			{
				"type": "doc",
				"id": "identity/identity-ip-lookup",
				"label": "🌐 IP 地理定位",
				"key": "identity-ip-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-lookup",
				"label": "🌐 电话号码查询",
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
		"label": "企业核验",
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
				"label": "🇦🇷 阿根廷企业（CUIT）",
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
				"label": "🇨🇦 加拿大企业核验",
				"key": "business-canada"
			},
			{
				"type": "doc",
				"id": "business-validation/chilean",
				"label": "🇨🇱 智利 — 企业（RUT）"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-dian-verification",
				"label": "🇨🇴 DIAN 税务核验"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-fictitious-suppliers",
				"label": "🇨🇴 哥伦比亚 — 虚假供应商"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-siis",
				"label": "🇨🇴 哥伦比亚 — SIIS"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-financial-insolvency",
				"label": "🇨🇴 哥伦比亚 — 金融和解"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-solidarity-sanctions",
				"label": "🇨🇴 哥伦比亚 — 互助处分"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-legal-invoicer-verification",
				"label": "🇨🇴 法定开票人核验"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-colombia-rues-v3",
				"label": "🇨🇴 RUES 企业查询 (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/rues-complete-v3",
				"label": "🇨🇴 RUES 完整核验 (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/costa-rica",
				"label": "🇨🇷 哥斯达黎加企业（NITE）",
				"key": "business-costa-rica"
			},
			{
				"type": "doc",
				"id": "business-validation/ecuador",
				"label": "🇪🇨 厄瓜多尔企业（RUCEC）",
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
				"label": "🇲🇽 墨西哥企业核验",
				"key": "business-mexico"
			},
			{
				"type": "doc",
				"id": "business-validation/panama",
				"label": "🇵🇦 巴拿马企业（RUC）",
				"key": "business-panama"
			},
			{
				"type": "doc",
				"id": "business-validation/paraguay",
				"label": "🇵🇾 巴拉圭企业（RUC）",
				"key": "business-paraguay"
			},
			{
				"type": "doc",
				"id": "business-validation/peru",
				"label": "🇵🇪 秘鲁企业（RUC）",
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
				"label": "🇦🇺 澳大利亚 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-belgium-company-lookup",
				"label": "🇧🇪 比利时 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-czechia-company-lookup",
				"label": "🇨🇿 捷克 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-denmark-company-lookup",
				"label": "🇩🇰 丹麦 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-dominican-republic-company-lookup",
				"label": "🇩🇴 多米尼加共和国 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-estonia-company-lookup",
				"label": "🇪🇪 爱沙尼亚 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-finland-company-lookup",
				"label": "🇫🇮 芬兰 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-israel-company-lookup",
				"label": "🇮🇱 以色列 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-japan-company-lookup",
				"label": "🇯🇵 日本 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-latvia-company-lookup",
				"label": "🇱🇻 拉脱维亚 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-new-zealand-company-lookup",
				"label": "🇳🇿 新西兰 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-norway-company-lookup",
				"label": "🇳🇴 挪威 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-poland-company-lookup",
				"label": "🇵🇱 波兰 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-portugal-company-lookup",
				"label": "🇵🇹 葡萄牙 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-puerto-rico-company-lookup",
				"label": "🇵🇷 波多黎各 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-romania-company-lookup",
				"label": "🇷🇴 罗马尼亚 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-singapore-company-lookup",
				"label": "🇸🇬 新加坡 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-slovakia-company-lookup",
				"label": "🇸🇰 斯洛伐克 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-switzerland-company-lookup",
				"label": "🇨🇭 瑞士 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-taiwan-company-lookup",
				"label": "🇹🇼 台湾 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-trinidad-and-tobago-company-lookup",
				"label": "🇹🇹 特立尼达和多巴哥 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uruguay-company-lookup",
				"label": "🇺🇾 乌拉圭 — 企业登记"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-venezuela-company-lookup",
				"label": "🇻🇪 委内瑞拉 — 企业登记"
			}
		]
	},
	{
		"type": "category",
		"label": "车辆核验",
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
						"label": "概览",
						"key": "vehicle-argentina-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
						"label": "车辆 v3"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
						"label": "布宜诺斯艾利斯 - 交通违章"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
						"label": "布宜诺斯艾利斯 - 技术检验"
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
				"label": "🇧🇴 玻利维亚 — 车辆信息",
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
				"label": "🇨🇱 智利 — 车辆（号牌）",
				"key": "vehicle-chile"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
				"label": "🇨🇱 智利 — 公共交通车辆",
				"key": "vehicle-chile-transport-vehicle"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
				"label": "🇨🇱 智利 — 车辆技术检验",
				"key": "vehicle-chile-vehicle-technical-review"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
				"label": "🇨🇱 智利 — 车辆 SOAP",
				"key": "vehicle-chile-vehicle-soap"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
				"label": "🇨🇱 智利 — 车辆 SOAP（仅车牌）",
				"key": "vehicle-chile-vehicle-soap-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
				"label": "🇨🇱 智利 — 被盗车辆",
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
						"label": "🇨🇴 波哥大 — 车辆税费"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
						"label": "🇨🇴 波哥大 — 车辆罚单"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
						"label": "🇨🇴 麦德林 - 交通罚单"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
						"label": "🇨🇴 波哥大 — 事故记录"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
						"label": "🇨🇴 波哥大 — Pico y Placa"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
						"label": "🇨🇴 波哥大 — 出租车（车牌）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
						"label": "🇨🇴 波哥大 - 出租车（控制卡）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
						"label": "🇨🇴 Fasecolda — 按车牌车辆价值"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
						"label": "🇨🇴 Fasecolda — 按代码车辆价值"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
						"label": "🇨🇴 Fasecolda — 理赔记录"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
						"label": "🇨🇴 RUNT — 按车牌车辆(完整)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
						"label": "🇨🇴 RUNT — 仅凭车牌查询车辆"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
						"label": "🇨🇴 SIBGA — 商业估价"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
						"label": "🇨🇴 RUNT — 按车牌车辆(简化)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
						"label": "🇨🇴 RUNT — 车辆(基本)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
						"label": "🇨🇴 RUNT — 按车牌查询所有人"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
						"label": "🇨🇴 RUNT — 车辆(VIN)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
						"label": "RUNT - SOAT and RTM"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
						"label": "🇨🇴 SIMIT - 罚款"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
						"label": "🇨🇴 SIMIT - 罚单详情"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
						"label": "🇨🇴 SIMIT - 分期付款协议"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
						"label": "🇨🇴 SIMIT - 决议"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
						"label": "🇨🇴 SIMIT — 驾照停用"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
						"label": "🇨🇴 SIMIT - 按身份证件综合查询"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
						"label": "🇨🇴 SIMIT - 按车牌综合查询"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
						"label": "🇨🇴 SISCONMP — 运输培训核验"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica",
				"label": "🇨🇷 哥斯达黎加 — 车辆（号牌）",
				"key": "vehicle-costa-rica"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica/traffic-infractions",
				"label": "🇨🇷 哥斯达黎加 — 交通违法"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/canada/ontario-plate",
				"label": "🇨🇦 加拿大 — 安大略车牌到期",
				"key": "vehicle-canada-ontario-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador",
				"label": "🇪🇨 厄瓜多尔 — 车辆罚单",
				"key": "vehicle-ecuador"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador/vehicle-by-plate-v3",
				"label": "🇪🇨 厄瓜多尔 — 车牌车辆 v3"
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
				"label": "🇵🇾 巴拉圭 — 车辆信息",
				"key": "vehicle-paraguay"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/spain",
				"label": "🇪🇸 西班牙",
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
						"label": "🇵🇪 秘鲁 — 车辆",
						"key": "vehicle-peru-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-information",
						"label": "🇵🇪 秘鲁 — 车辆（号牌）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-v3",
						"label": "🇵🇪 秘鲁 — 车辆（号牌 v3）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-insurance",
						"label": "🇵🇪 秘鲁 — SOAT 保险"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-setare-arequipa",
						"label": "🇵🇪 秘鲁 — 阿雷基帕 SETARE 许可"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-citv",
						"label": "🇵🇪 秘鲁 — 车辆技术检验 (CITV)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-sat-captura",
						"label": "🇵🇪 秘鲁 — 车辆扣押令（利马 SAT）"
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
		"label": "驾驶证",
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
				"label": "🇨🇴 哥伦比亚 — RUNT 驾驶证 (Premium)"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
				"label": "🇨🇴 哥伦比亚 — RUNT 驾驶证 (Basic)"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license",
				"label": "🇨🇱 智利 — 驾驶证"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license-block",
				"label": "🇨🇱 智利 — 驾驶证冻结记录 (Registro Civil)"
			},
			{
				"type": "doc",
				"id": "driver-validation/peru-driver-license",
				"label": "🇵🇪 秘鲁 — 驾驶证"
			},
			{
				"type": "doc",
				"id": "driver-validation/florida-driver-license",
				"label": "🇺🇸 佛罗里达 — 驾驶证"
			},
			{
				"type": "doc",
				"id": "driver-validation/kansas-driver-license",
				"label": "🇺🇸 堪萨斯 — 驾驶证"
			},
			{
				"type": "doc",
				"id": "driver-validation/ontario-driver-license",
				"label": "🇨🇦 安大略 — 驾驶证"
			}
		]
	},
	{
		"type": "category",
		"label": "背景调查",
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
				"label": "🇧🇷 巴西",
				"key": "background-check-brazil"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-certificate-verify",
				"label": "🇦🇷 犯罪记录证明"
			},
			{
				"type": "doc",
				"id": "background-check/chile-certificate-verify",
				"label": "🇨🇱 民事登记证明"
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
				"label": "🇨🇴 公共合同"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-record-check",
				"label": "🇨🇴 警方记录查询"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures",
				"label": "🇨🇴 RNMC 纠正措施"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures-premium",
				"label": "🇨🇴 Colombia - Police RNMC premium"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-comptroller-certificate",
				"label": "🇨🇴 审计署证明"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-disciplinary-records-attorneys-office",
				"label": "🇨🇴 纪律处分记录"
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
				"label": "🇧🇪 比利时 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/bolivia-politically-exposed-persons",
				"label": "🇧🇴 玻利维亚 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/belarus-politically-exposed-persons",
				"label": "🇧🇾 白俄罗斯 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/canada-politically-exposed-persons",
				"label": "🇨🇦 加拿大 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/costa-rica-politically-exposed-persons",
				"label": "🇨🇷 哥斯达黎加 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/cuba-politically-exposed-persons",
				"label": "🇨🇺 古巴 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/germany-politically-exposed-persons",
				"label": "🇩🇪 德国 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/ecuador-politically-exposed-persons",
				"label": "🇪🇨 厄瓜多尔 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/estonia-politically-exposed-persons",
				"label": "🇪🇪 爱沙尼亚 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/spain-politically-exposed-persons",
				"label": "🇪🇸 西班牙 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/finland-politically-exposed-persons",
				"label": "🇫🇮 芬兰 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/france-politically-exposed-persons",
				"label": "🇫🇷 法国 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/guatemala-politically-exposed-persons",
				"label": "🇬🇹 危地马拉 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/honduras-politically-exposed-persons",
				"label": "🇭🇳 洪都拉斯 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/iceland-politically-exposed-persons",
				"label": "🇮🇸 冰岛 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/lithuania-politically-exposed-persons",
				"label": "🇱🇹 立陶宛 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/latvia-politically-exposed-persons",
				"label": "🇱🇻 拉脱维亚 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/mexico-politically-exposed-persons",
				"label": "🇲🇽 墨西哥 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/nicaragua-politically-exposed-persons",
				"label": "🇳🇮 尼加拉瓜 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/netherlands-politically-exposed-persons",
				"label": "🇳🇱 荷兰 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/norway-politically-exposed-persons",
				"label": "🇳🇴 挪威 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/poland-politically-exposed-persons",
				"label": "🇵🇱 波兰 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/paraguay-politically-exposed-persons",
				"label": "🇵🇾 巴拉圭 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/sweden-politically-exposed-persons",
				"label": "🇸🇪 瑞典 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/el-salvador-politically-exposed-persons",
				"label": "🇸🇻 萨尔瓦多 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/uruguay-politically-exposed-persons",
				"label": "🇺🇾 乌拉圭 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/venezuela-politically-exposed-persons",
				"label": "🇻🇪 委内瑞拉 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/world-politically-exposed-persons",
				"label": "🌐 全球 — PEP"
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
				"label": "观察名单与制裁",
				"collapsible": true,
				"collapsed": true,
				"key": "watchlists-101-en-0",
				"items": [
					{
						"type": "category",
						"label": "美国",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-us",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/anti-kleptocracy-visa",
								"label": "🇺🇸 反腐败与人权签证限制",
								"key": "watchlist-en-0-anti-kleptocracy-visa"
							},
							{
								"type": "doc",
								"id": "background-check/international/cbp-wro",
								"label": "🇺🇸 CBP暂扣放行令与认定",
								"key": "watchlist-en-0-cbp-wro"
							},
							{
								"type": "doc",
								"id": "background-check/international/fincen-special-measures",
								"label": "🇺🇸 FinCEN第311条与第9714条特别措施",
								"key": "watchlist-en-0-fincen-special-measures"
							},
							{
								"type": "doc",
								"id": "background-check/international/cuba-restricted",
								"label": "🇺🇸 国务院古巴限制名单",
								"key": "watchlist-en-0-cuba-restricted"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-aeca-debarments",
								"label": "🇺🇸 美国DDTC的AECA取消资格",
								"key": "watchlist-en-0-ddtc-aeca-debarments"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-penalties",
								"label": "🇺🇸 美国DDTC处罚与监督协议",
								"key": "watchlist-en-0-ddtc-penalties"
							},
							{
								"type": "doc",
								"id": "background-check/international/dod-chinese-military-companies",
								"label": "🇺🇸 美国国防部中国军事企业",
								"key": "watchlist-en-0-dod-chinese-military-companies"
							},
							{
								"type": "doc",
								"id": "background-check/international/fcc-covered-list",
								"label": "🇺🇸 美国FCC涵盖清单",
								"key": "watchlist-en-0-fcc-covered-list"
							},
							{
								"type": "doc",
								"id": "background-check/international/fdic-failed-banks",
								"label": "🇺🇸 美国FDIC倒闭银行",
								"key": "watchlist-en-0-fdic-failed-banks"
							},
							{
								"type": "doc",
								"id": "background-check/international/fed-reserve-actions",
								"label": "🇺🇸 美国联邦储备执法行动",
								"key": "watchlist-en-0-fed-reserve-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/finra-actions",
								"label": "🇺🇸 美国FINRA执法行动",
								"key": "watchlist-en-0-finra-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ice-most-wanted",
								"label": "🇺🇸 美国ICE头号通缉逃犯",
								"key": "watchlist-en-0-ice-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/occ-actions",
								"label": "🇺🇸 美国OCC执法行动",
								"key": "watchlist-en-0-occ-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bis-antiboycott-requesters",
								"label": "🇺🇸 美国反抵制合规办公室请求方名单",
								"key": "watchlist-en-0-bis-antiboycott-requesters"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-exclusions",
								"label": "🇺🇸 美国SAM采购排除",
								"key": "watchlist-en-0-sam-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-special-exclusions",
								"label": "🇺🇸 美国特别立法排除",
								"key": "watchlist-en-0-sam-special-exclusions"
							}
						]
					},
					{
						"type": "category",
						"label": "欧盟",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-eu",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/eu-travel-bans",
								"label": "🇪🇺 欧盟综合旅行禁令",
								"key": "watchlist-en-0-eu-travel-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-council-sanctions",
								"label": "🇪🇺 欧盟理事会官方公报受制裁实体",
								"key": "watchlist-en-0-eu-council-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-sanctions",
								"label": "🇪🇺 欧盟ESMA制裁",
								"key": "watchlist-en-0-esma-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-suspensions",
								"label": "🇪🇺 欧盟ESMA停牌与摘牌",
								"key": "watchlist-en-0-esma-suspensions"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-sanctions-map",
								"label": "🇪🇺 欧盟制裁地图",
								"key": "watchlist-en-0-eu-sanctions-map"
							}
						]
					},
					{
						"type": "category",
						"label": "国际",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-international",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/argentina-repet",
								"label": "🇦🇷 阿根廷RePET制裁",
								"key": "watchlist-en-0-argentina-repet"
							},
							{
								"type": "doc",
								"id": "background-check/international/australia-sanctions",
								"label": "🇦🇺 澳大利亚综合制裁名单",
								"key": "watchlist-en-0-australia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/austria-sanctions",
								"label": "🇦🇹 奥地利国家银行恐怖融资限制",
								"key": "watchlist-en-0-austria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/azerbaijan-fms-sanctions",
								"label": "🇦🇿 阿塞拜疆国内名单",
								"key": "watchlist-en-0-azerbaijan-fms-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/belgium-sanctions",
								"label": "🇧🇪 比利时金融制裁",
								"key": "watchlist-en-0-belgium-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bulgaria-sanctions",
								"label": "🇧🇬 保加利亚关注人员",
								"key": "watchlist-en-0-bulgaria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-autonomous-sanctions",
								"label": "🇨🇦 加拿大自主制裁综合名单",
								"key": "watchlist-en-0-canada-autonomous-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-facfoa",
								"label": "🇨🇦 加拿大冻结腐败外国官员资产法",
								"key": "watchlist-en-0-canada-facfoa"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-terrorist-entities",
								"label": "🇨🇦 加拿大列名恐怖实体",
								"key": "watchlist-en-0-canada-terrorist-entities"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-nro",
								"label": "🇨🇦 加拿大列名研究机构",
								"key": "watchlist-en-0-canada-nro"
							},
							{
								"type": "doc",
								"id": "background-check/international/china-sanctions",
								"label": "🇨🇳 中国制裁研究名单",
								"key": "watchlist-en-0-china-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/czech-sanctions",
								"label": "🇨🇿 捷克国家制裁",
								"key": "watchlist-en-0-czech-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/egypt-terrorists",
								"label": "🇪🇬 埃及国内恐怖分子名单",
								"key": "watchlist-en-0-egypt-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/estonia-sanctions",
								"label": "🇪🇪 爱沙尼亚国际制裁法名单",
								"key": "watchlist-en-0-estonia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-blacklist",
								"label": "🇫🇷 法国AMF非法金融服务名单",
								"key": "watchlist-en-0-france-amf-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-sanctions",
								"label": "🇫🇷 法国AMF监管制裁",
								"key": "watchlist-en-0-france-amf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-gels-avoirs",
								"label": "🇫🇷 法国国家资产冻结系统",
								"key": "watchlist-en-0-france-gels-avoirs"
							},
							{
								"type": "doc",
								"id": "background-check/international/georgia-otkhozoria-tatunashvili",
								"label": "🇬🇪 格鲁吉亚Otkhozoria–Tatunashvili名单",
								"key": "watchlist-en-0-georgia-otkhozoria-tatunashvili"
							},
							{
								"type": "doc",
								"id": "background-check/international/bka-wanted",
								"label": "🇩🇪 德国BKA通缉逃犯",
								"key": "watchlist-en-0-bka-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/guernsey-gfsc-prohibitions",
								"label": "🇬🇬 根西FSC禁令与取消董事资格",
								"key": "watchlist-en-0-guernsey-gfsc-prohibitions"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-nse-debarred",
								"label": "🇮🇳 印度NSE被禁实体",
								"key": "watchlist-en-0-india-nse-debarred"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-mha-banned",
								"label": "🇮🇳 印度内政部被禁组织",
								"key": "watchlist-en-0-india-mha-banned"
							},
							{
								"type": "doc",
								"id": "background-check/international/indonesia-dttot",
								"label": "🇮🇩 印度尼西亚恐怖嫌疑名单（DTTOT）",
								"key": "watchlist-en-0-indonesia-dttot"
							},
							{
								"type": "doc",
								"id": "background-check/international/iran-mfa-sanctions",
								"label": "🇮🇷 伊朗制裁名单",
								"key": "watchlist-en-0-iran-mfa-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ireland-unlawful-organisations",
								"label": "🇮🇪 爱尔兰非法组织镇压令",
								"key": "watchlist-en-0-ireland-unlawful-organisations"
							},
							{
								"type": "doc",
								"id": "background-check/international/isle-of-man-disqualified",
								"label": "🇮🇲 马恩岛FSA被取消资格的董事",
								"key": "watchlist-en-0-isle-of-man-disqualified"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-crypto-seizures",
								"label": "🇮🇱 以色列受制裁加密钱包名单",
								"key": "watchlist-en-0-israel-crypto-seizures"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-mod-terrorists",
								"label": "🇮🇱 以色列恐怖组织与未经授权的社团",
								"key": "watchlist-en-0-israel-mod-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-nbctf-wmd",
								"label": "🇮🇱 以色列大规模杀伤性武器扩散与融资指定",
								"key": "watchlist-en-0-israel-nbctf-wmd"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-mof-sanctions",
								"label": "🇯🇵 日本经济制裁与适格人员名单",
								"key": "watchlist-en-0-japan-mof-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-meti-end-user",
								"label": "🇯🇵 日本经济产业省最终用户名单",
								"key": "watchlist-en-0-japan-meti-end-user"
							},
							{
								"type": "doc",
								"id": "background-check/international/kazakhstan-afm-sanctions",
								"label": "🇰🇿 哈萨克斯坦恐怖分子与恐怖融资名单",
								"key": "watchlist-en-0-kazakhstan-afm-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/kyrgyzstan-sfis-sanctions",
								"label": "🇰🇬 吉尔吉斯斯坦国家名单",
								"key": "watchlist-en-0-kyrgyzstan-sfis-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-fiu-sanctions",
								"label": "🇱🇻 拉脱维亚金融情报单位制裁",
								"key": "watchlist-en-0-latvia-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-magnitsky",
								"label": "🇱🇻 拉脱维亚马格尼茨基法制裁名单",
								"key": "watchlist-en-0-latvia-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-magnitsky",
								"label": "🇱🇹 立陶宛被指定人员——马格尼茨基修正案",
								"key": "watchlist-en-0-lithuania-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lb-blacklist",
								"label": "🇱🇹 立陶宛非法金融服务",
								"key": "watchlist-en-0-lithuania-lb-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lpt-blocklist",
								"label": "🇱🇹 立陶宛非法赌博运营商",
								"key": "watchlist-en-0-lithuania-lpt-blocklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-sanctions",
								"label": "🇱🇹 立陶宛国际制裁",
								"key": "watchlist-en-0-lithuania-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/luxembourg-cssf-sanctions",
								"label": "🇱🇺 卢森堡行政处罚",
								"key": "watchlist-en-0-luxembourg-cssf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-bnm-fca",
								"label": "🇲🇾 马来西亚金融消费者警示名单",
								"key": "watchlist-en-0-malaysia-bnm-fca"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-moha-sanctions",
								"label": "🇲🇾 马来西亚内政部制裁名单",
								"key": "watchlist-en-0-malaysia-moha-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-aob",
								"label": "🇲🇾 马来西亚证券委员会AOB执法",
								"key": "watchlist-en-0-malaysia-sc-aob"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-investor-alert",
								"label": "🇲🇾 马来西亚证券委员会投资者警示名单",
								"key": "watchlist-en-0-malaysia-sc-investor-alert"
							},
							{
								"type": "doc",
								"id": "background-check/international/moldova-sanctions",
								"label": "🇲🇩 摩尔多瓦制裁——恐怖主义与大规模杀伤性武器",
								"key": "watchlist-en-0-moldova-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/monaco-gel-fonds",
								"label": "🇲🇨 摩纳哥国家资金冻结名单",
								"key": "watchlist-en-0-monaco-gel-fonds"
							},
							{
								"type": "doc",
								"id": "background-check/international/nepal-fiu-sanctions",
								"label": "🇳🇵 尼泊尔被禁止人员或团体",
								"key": "watchlist-en-0-nepal-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/netherlands-terrorist-sanctions",
								"label": "🇳🇱 荷兰国家恐怖主义制裁名单",
								"key": "watchlist-en-0-netherlands-terrorist-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/politie-opsporingslijst",
								"label": "🇳🇱 荷兰警察全国通缉名单",
								"key": "watchlist-en-0-politie-opsporingslijst"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-terrorists",
								"label": "🇳🇿 新西兰被指定恐怖实体",
								"key": "watchlist-en-0-new-zealand-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-russia-sanctions",
								"label": "🇳🇿 新西兰对俄罗斯制裁",
								"key": "watchlist-en-0-new-zealand-russia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/nigeria-sanctions",
								"label": "🇳🇬 尼日利亚制裁名单",
								"key": "watchlist-en-0-nigeria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/norges-bank-exclusions",
								"label": "🇳🇴 挪威银行观察与排除",
								"key": "watchlist-en-0-norges-bank-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ohchr-settlements",
								"label": "🇺🇳 人权高专办与西岸定居点有关的公司",
								"key": "watchlist-en-0-ohchr-settlements"
							},
							{
								"type": "doc",
								"id": "background-check/international/pakistan-nacta-proscribed",
								"label": "🇵🇰 巴基斯坦NACTA被禁人员",
								"key": "watchlist-en-0-pakistan-nacta-proscribed"
							},
							{
								"type": "doc",
								"id": "background-check/international/palestine-pma-freezing",
								"label": "🇵🇸 巴勒斯坦货币局地方冻结名单",
								"key": "watchlist-en-0-palestine-pma-freezing"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-procor-wanted",
								"label": "🇵🇭 菲律宾通缉——科迪勒拉地区",
								"key": "watchlist-en-0-philippines-procor-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-sec-advisories",
								"label": "🇵🇭 菲律宾证监会警示",
								"key": "watchlist-en-0-philippines-sec-advisories"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-mswia-sanctions",
								"label": "🇵🇱 波兰受制裁人员与实体名单",
								"key": "watchlist-en-0-poland-mswia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-giif-sanctions",
								"label": "🇵🇱 波兰制裁——洗钱与恐怖融资",
								"key": "watchlist-en-0-poland-giif-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/qatar-natc-sanctions",
								"label": "🇶🇦 卡塔尔受制裁人员与实体统一记录",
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
								"label": "🇷🇸 塞尔维亚国内被指定人员名单",
								"key": "watchlist-en-0-serbia-apml-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/singapore-mas-sanctions",
								"label": "🇸🇬 新加坡定向金融制裁",
								"key": "watchlist-en-0-singapore-mas-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-fic-tfs",
								"label": "🇿🇦 南非定向金融制裁",
								"key": "watchlist-en-0-south-africa-fic-tfs"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-wanted",
								"label": "🇿🇦 南非通缉人员",
								"key": "watchlist-en-0-south-africa-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/spain-police-wanted",
								"label": "🇪🇸 西班牙国家警察头号通缉名单",
								"key": "watchlist-en-0-spain-police-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-rulings",
								"label": "🇨🇭 瑞士FINMA终局裁决",
								"key": "watchlist-en-0-switzerland-finma-rulings"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-warning",
								"label": "🇨🇭 瑞士FINMA警示名单",
								"key": "watchlist-en-0-switzerland-finma-warning"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-seco-sanctions",
								"label": "🇨🇭 瑞士SECO制裁与禁运",
								"key": "watchlist-en-0-switzerland-seco-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/thailand-amlo-sanctions",
								"label": "🇹🇭 泰国被指定人员名单",
								"key": "watchlist-en-0-thailand-amlo-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-masak-sanctions",
								"label": "🇹🇷 土耳其资产冻结制裁名单（MASAK）",
								"key": "watchlist-en-0-turkey-masak-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-terror-wanted",
								"label": "🇹🇷 土耳其内政部恐怖分子通缉名单",
								"key": "watchlist-en-0-turkey-terror-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-disqualified-directors",
								"label": "🇬🇧 英国公司注册处被取消资格的董事",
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
								"label": "🇬🇧 英国NCA头号通缉",
								"key": "watchlist-en-0-nca-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-proscribed-terrorists",
								"label": "🇬🇧 英国被禁止的恐怖团体或组织",
								"key": "watchlist-en-0-uk-proscribed-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-nsdc-sanctions",
								"label": "🇺🇦 乌克兰国家安全与国防委员会国家制裁登记册",
								"key": "watchlist-en-0-ukraine-nsdc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-sfms-blacklist",
								"label": "🇺🇦 乌克兰SFMS黑名单",
								"key": "watchlist-en-0-ukraine-sfms-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/uae-local-terrorists",
								"label": "🇦🇪 阿拉伯联合酋长国地方恐怖分子名单",
								"key": "watchlist-en-0-uae-local-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-bcb-disqualified",
								"label": "观察名单 — 巴西央行取消资格人员"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-tcu-disqualified",
								"label": "观察名单 — 巴西联邦审计法院取消公职资格"
							},
							{
								"type": "doc",
								"id": "background-check/international/fbi-lazarus-crypto-wallets",
								"label": "观察名单 — FBI Lazarus 加密钱包"
							},
							{
								"type": "doc",
								"id": "background-check/international/ransomwhere-crypto-addresses",
								"label": "观察名单 — ransomwhe.re 勒索软件地址"
							}
						]
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "选举记录",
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
				"label": "🇨🇴 哥伦比亚 — 投票地点（Registraduría）"
			},
			{
				"type": "doc",
				"id": "legal/epic-eci",
				"label": "🇮🇳 印度 — EPIC（选民证）姓名查询"
			},
			{
				"type": "doc",
				"id": "legal/voting-eci-epic",
				"label": "🇮🇳 India - EPIC polling & voting location"
			}
		]
	},
	{
		"type": "category",
		"label": "医疗",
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
				"label": "🇦🇷 阿根廷 — 医疗从业者 (SISA)"
			},
			{
				"type": "doc",
				"id": "identity/brazil-medical-professional",
				"label": "🇧🇷 巴西 — 医生 (CRM)"
			},
			{
				"type": "doc",
				"id": "identity/chile-health-worker",
				"label": "🇨🇱 智利 — 医疗从业者 (RNPI)"
			},
			{
				"type": "doc",
				"id": "legal/health",
				"label": "🇨🇴 哥伦比亚 — 医疗 API"
			},
			{
				"type": "doc",
				"id": "legal/colombia-rethus",
				"label": "🇨🇴 哥伦比亚 — RETHUS"
			},
			{
				"type": "doc",
				"id": "legal/colombia-adres",
				"label": "🇨🇴 哥伦比亚 — ADRES"
			},
			{
				"type": "doc",
				"id": "legal/verify-colombian-affiliations",
				"label": "🇨🇴 哥伦比亚 — 医疗与社会保障"
			},
			{
				"type": "doc",
				"id": "identity/mexico-health-worker",
				"label": "🇲🇽 墨西哥 — 卫生执照"
			},
			{
				"type": "doc",
				"id": "identity/panama-health-worker",
				"label": "🇵🇦 巴拿马 — 医疗从业者 (MINSA)"
			},
			{
				"type": "doc",
				"id": "background-check/international/health-exclusions",
				"label": "🌐 HHS OIG 医疗排除名单 (LEIE)"
			}
		]
	},
	{
		"type": "category",
		"label": "法律核验",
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
				"label": "🇨🇴 哥伦比亚 — 按证件查询 COPNIA"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia-license",
				"label": "🇨🇴 哥伦比亚 — 按注册号查询 COPNIA"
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
		"label": "资源",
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
				"label": "项目",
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
				"label": "项目流程",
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
				"label": "应用登录",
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
				"label": "应用注册",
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
				"label": "积分",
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
				"label": "邮箱验证",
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
				"label": "电话验证",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/phone-validations/phone-validations",
						"label": "手机验证"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/the-phone-validation-object",
						"label": "手机验证对象"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-manual-phone-validation",
						"label": "创建手动手机验证"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-phone-validation",
						"label": "创建手机验证"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/retrieve-a-phone-validation",
						"label": "检索手机验证"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/list-all-phone-validations",
						"label": "列出所有手机验证"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/validate-a-phone-validation",
						"label": "验证手机验证"
					},
					{
						"type": "doc",
						"id": "phone-validations/sms-and-whatsapp-prices",
						"label": "SMS 与 WhatsApp 价格"
					}
				]
			},
			{
				"type": "category",
				"label": "支持工单",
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
				"label": "成本中心",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/cost-centers/cost-centers",
						"label": "成本中心"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/the-cost-center-object",
						"label": "成本中心对象"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/create-a-cost-center",
						"label": "创建成本中心"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/retrieve-a-cost-center",
						"label": "查询一个成本中心"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/list-all-cost-centers",
						"label": "列出成本中心"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/update-a-cost-center",
						"label": "更新成本中心"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/delete-a-cost-center",
						"label": "停用成本中心"
					}
				]
			},
			{
				"type": "category",
				"label": "团队与访问控制",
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
						"label": "Webhook 集成"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-enroll-kyc-webhooks",
						"label": "Smart Enroll (KYC) Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-fleet-webhooks",
						"label": "SmartFleet Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-reports-webhooks",
						"label": "SmartReports Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/reports-b2c-webhooks",
						"label": "Reports B2C Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/supported-events",
						"label": "支持的事件"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/the-webhook-object",
						"label": "Webhook 对象"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/create-a-webhook",
						"label": "创建 Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/retrieve-a-webhook",
						"label": "获取 Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/list-all-webhooks",
						"label": "列出所有 Webhooks"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/update-a-webhook",
						"label": "更新 Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/delete-a-webhook",
						"label": "删除 Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/test-a-webhook",
						"label": "测试 Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/rotate-webhook-secret",
						"label": "轮换 Webhook 密钥"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-events",
						"label": "Webhook 事件与重发"
					},
					webhookEventsSidebar.zh
				]
			},
			{
				"type": "category",
				"label": "数据保留与擦除",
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
				"label": "隐私政策"
			},
			{
				"type": "doc",
				"id": "legal/terms-and-conditions",
				"label": "条款与条件"
			},
			{
				"type": "doc",
				"id": "legal/service-level-agreement",
				"label": "服务级别协议"
			},
			{
				"type": "doc",
				"id": "legal/billing-policy",
				"label": "积分计费与消耗政策"
			},
			{
				"type": "doc",
				"id": "legal/verifik-for-enterprises-hub-eng",
				"label": "Verifik for Enterprises HUB"
			},
			{
				"type": "doc",
				"id": "legal/smartcheck-terms-and-conditions-of-use",
				"label": "SmartCheck使用条款与条件"
			}
		]
	},
	{
		"type": "category",
		"label": "路线图",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "roadmap/roadmap-2026",
				"label": "2026 路线图"
			}
		]
	},
	{
		"type": "category",
		"label": "参考",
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
