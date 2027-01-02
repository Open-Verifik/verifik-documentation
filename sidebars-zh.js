// @ts-check

/**
 * Chinese sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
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
			label: "主页",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "API 参考",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "AI 与 MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "代理技能",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "交互式演示",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDK 与集成库",
		},
		{
			type: "doc",
			id: "plans-and-pricing/plans-and-pricing",
			label: "套餐与价格",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "更新日志",
		},
		{
			type: "category",
			label: "认证",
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
			label: "客户",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/account-information",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Smart 产品",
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
							label: "概述",
						},
						"smart-reports/visual-walkthrough",
						{
							type: "doc",
							id: "smart-reports/headless-api-guide",
							label: "无界面 API 指南",
						},
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "报告",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "运行 SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "列出 SmartReports",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "创建 SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "获取 SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "更新 SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "删除 SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "生成 SmartReport PDF",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "下载 SmartReport PDF",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "获取 SmartReport HTML",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "发送 SmartReport 邮件",
								},
							],
						},
						{
							type: "category",
							label: "报告模板",
							collapsible: true,
							items: [
								"smart-reports/list-report-templates",
								"smart-reports/create-a-report-template",
								"smart-reports/retrieve-a-report-template",
								"smart-reports/get-branding-entitlement",
								"smart-reports/update-a-report-template",
								"smart-reports/delete-a-report-template",
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "AI 生成模板布局",
								},
								"smart-reports/preview-template-html",
								{
									type: "doc",
									id: "smart-reports/introspect-sample-data",
									label: "解析示例数据结构",
								},
								{
									type: "doc",
									id: "smart-reports/list-theme-starters",
									label: "列出起始主题",
								},
								{
									type: "doc",
									id: "smart-reports/list-score-profiles",
									label: "列出评分配置方案",
								},
								"smart-reports/list-simulated-responses",
								"smart-reports/retrieve-simulated-response",
								{
									type: "doc",
									id: "smart-reports/send-template-sample",
									label: "发送模板示例邮件",
								},
								{
									type: "doc",
									id: "smart-reports/download-template-sample",
									label: "下载模板示例 PDF",
								},
							],
						},
						{
							type: "category",
							label: "预设与批量配置",
							collapsible: true,
							items: [
								"smart-reports/list-report-presets",
								"smart-reports/clone-a-report-preset",
								{
									type: "doc",
									id: "smart-reports/list-batch-configurations",
									label: "列出批量配置",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-batch-configuration",
									label: "创建批量配置",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-batch-configuration",
									label: "获取批量配置",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "获取输入结构 Schema",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-batch-configuration",
									label: "更新批量配置",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-batch-configuration",
									label: "删除批量配置",
								},
							],
						},
						{
							type: "category",
							label: "批量执行",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-smart-batches",
									label: "列出批次 (SmartBatches)",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-batch",
									label: "创建 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "从文件创建 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "获取 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "更新 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "删除 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "启动 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "估算 SmartBatch 费用",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "查询 SmartBatch 进度",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "暂停 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "恢复 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "重试失败行",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "重试行步骤",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "取消 SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "追加 SmartBatch 行",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "获取行报告",
								},
								"smart-reports/get-configuration-batch-stats",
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
						"access/console-setup-and-playground",
						{
							type: "category",
							label: "SDK 开发包",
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
						"access/security-portal",
						"access/users-sessions-webhooks",
						"access/bot-protection-and-attack-mode",
						{
							type: "category",
							label: "阶跃认证 (Step-Up)",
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
			label: "生物识别与防伪检测",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID 与人脸生物识别",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID（零知识证明）",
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
							label: "人脸比对",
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
							label: "人脸检索",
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
					label: "人员 (CRUD)",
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
					label: "集合 (CRUD)",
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
					label: "生物识别验证 (CRUD)",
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
					label: "证件防伪检测 (CRUD)",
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
					label: "证件扫描与 OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/scan-prompt",
						"ocr-engines/scan-studio",
						{
							type: "category",
							label: "Scan Prompt 模板 (CRUD)",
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
					label: "证件验证 (CRUD)",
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
			label: "通信",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "邮件 OTP",
				},
				{
					type: "doc",
					id: "communication/sms",
					label: "短信",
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
			label: "身份核验",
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
					label: "🇦🇷 阿根廷",
				},
				{
					type: "doc",
					id: "identity/argentina-extra",
					label: "🇦🇷 阿根廷 — 扩展身份",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 玻利维亚",
				},
				{
					type: "doc",
					id: "identity/identity-brazil",
					label: "🇧🇷 巴西",
				},
				{
					type: "doc",
					id: "identity/canada",
					label: "🇨🇦 加拿大",
				},
				{
					type: "doc",
					id: "identity/chile",
					label: "🇨🇱 智利",
				},
				{
					type: "doc",
					id: "identity/chile-taxpayer",
					label: "🇨🇱 智利 — 纳税人（RUT）",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 智利 — 身份证件有效性",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 哥伦比亚",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombia-identity-documents-guide",
					label: "🇨🇴 哥伦比亚证件指南",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 国民身份证（扩展）",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 选举机构有效性证明",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 哥伦比亚 — 按姓名查公民 (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 哥伦比亚 — 身份证条码 (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 哥伦比亚 — 通过 Registraduría（SCCRC）查询公民",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 哥伦比亚 — 按序列号查民事登记",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 哥伦比亚 — 婚姻民事登记",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 外国人 CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 PEP（特别居留）",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 PPT（临时保护）",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 PEP 查询（AML）",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "哥伦比亚 — PEP 选举候选人",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "哥伦比亚 — PEP 政党官员",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "哥伦比亚 — PEP 政府架构",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "哥伦比亚 — PEP 外交使团",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "哥伦比亚 — PEP 驻外使团",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 兵役状况",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 哥伦比亚 — 身份证状态",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 哥伦比亚 — 电气与机械执照",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 哥伦比亚 — CPAE 执照",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 哥伦比亚 — CPIQ 执照",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 哥伦比亚 — SST 执照",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 哥斯达黎加",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 哥斯达黎加 — 投票地点",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 多米尼加共和国",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 厄瓜多尔",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 厄瓜多尔 — 投票地点",
				},
				{
					type: "doc",
					id: "identity/el-salvador",
					label: "🇸🇻 萨尔瓦多",
				},
				{
					type: "doc",
					id: "identity/guatemala",
					label: "🇬🇹 危地马拉",
				},
				{
					type: "doc",
					id: "identity/guatemala-extra",
					label: "🇬🇹 危地马拉 — 扩展信息",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 洪都拉斯",
				},
				{
					type: "doc",
					id: "identity/honduras/votacion",
					label: "🇭🇳 洪都拉斯 — 投票地点",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 墨西哥公民",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 墨西哥 — 通过 CURP 查询 RFC",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 墨西哥 — ISSSTE 参保信息",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 墨西哥 — INE 验证",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 墨西哥 — INE OCR",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 墨西哥 — 专业执照",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 墨西哥 — 学历证书（folio）",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 巴拿马",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 巴拿马 — 律师适任",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 巴拿马 — JTIA 执照",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 巴拉圭",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 秘鲁",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 秘鲁外国人 CE",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 秘鲁 DNI（扩展）",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 秘鲁 — RENACYT 与学位",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 西班牙",
				},
				{
					type: "doc",
					id: "identity/united-states",
					label: "🇺🇸 美国",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 美国 — 驾照条码 (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 美国 — 驾照条码交叉核对",
				},
				{
					type: "doc",
					id: "identity/uruguay",
					label: "🇺🇾 乌拉圭",
				},
				{
					type: "doc",
					id: "identity/venezuela",
					label: "🇻🇪 委内瑞拉",
				},
				{
					type: "doc",
					id: "identity/venezuela-foreigner-id",
					label: "🇻🇪 委内瑞拉 — 外国人身份证（CEVE）",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 澳大利亚 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 捷克 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 丹麦 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 爱沙尼亚 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 法国 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 挪威 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 波兰 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 罗马尼亚 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 斯洛伐克 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 美国 — 公民与个体户",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "拉美 — 教育评分",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 IP 地理定位",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 电话号码查询",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 全球 — 电话基础查询",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 全球 — 电话社交查询",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 全球 — 电话身份信息补全",
				},
			],
		},
		{
			type: "category",
			label: "企业核验",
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
					label: "🇦🇷 阿根廷",
				},
				{
					type: "doc",
					id: "business-validation/bolivia",
					label: "🇧🇴 玻利维亚",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-brazil",
					label: "🇧🇷 巴西",
				},
				{
					type: "doc",
					id: "business-validation/canada",
					label: "🇨🇦 加拿大",
				},
				{
					type: "doc",
					id: "business-validation/chilean",
					label: "🇨🇱 智利",
				},
				{
					type: "doc",
					id: "business-validation/colombia-dian-verification",
					label: "🇨🇴 DIAN 税务核验",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 哥伦比亚 — 虚假供应商",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 哥伦比亚 — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 哥伦比亚 — 金融和解",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 哥伦比亚 — 互助处分",
				},
				{
					type: "doc",
					id: "business-validation/colombia-legal-invoicer-verification",
					label: "🇨🇴 法定开票人核验",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-colombia-rues-v3",
					label: "🇨🇴 RUES 企业查询 (v3)",
				},
				{
					type: "doc",
					id: "business-validation/rues-complete-v3",
					label: "🇨🇴 RUES 完整核验 (v3)",
				},
				{
					type: "doc",
					id: "business-validation/costa-rica",
					label: "🇨🇷 哥斯达黎加",
				},
				{
					type: "doc",
					id: "business-validation/ecuador",
					label: "🇪🇨 厄瓜多尔",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 欧盟 — VIES 增值税号验证",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 法国 — SIRENE 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/mexico",
					label: "🇲🇽 墨西哥",
				},
				{
					type: "doc",
					id: "business-validation/panama",
					label: "🇵🇦 巴拿马",
				},
				{
					type: "doc",
					id: "business-validation/paraguay",
					label: "🇵🇾 巴拉圭",
				},
				{
					type: "doc",
					id: "business-validation/peru",
					label: "🇵🇪 秘鲁",
				},
				{
					type: "doc",
					id: "business-validation/spain",
					label: "🇪🇸 西班牙",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 西班牙 — 税号验证 (NIF / NIE / CIF)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 英国 — 企业查询",
				},
				{
					type: "doc",
					id: "business-validation/united-states",
					label: "🇺🇸 美国",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 全球 — 法人机构识别编码 (GLEIF LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 澳大利亚 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 比利时 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 捷克 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 丹麦 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 多米尼加共和国 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 爱沙尼亚 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 芬兰 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 以色列 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 日本 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 拉脱维亚 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 新西兰 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 挪威 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 波兰 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 葡萄牙 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 波多黎各 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 罗马尼亚 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 新加坡 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 斯洛伐克 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 瑞士 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 台湾 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 特立尼达和多巴哥 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 乌拉圭 — 企业登记",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 委内瑞拉 — 企业登记",
				},
			],
		},
		{
			type: "category",
			label: "车辆核验",
			link: {
				type: "doc",
				id: "vehicle-validation/vehicle-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "🇦🇷 阿根廷",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/argentina",
							label: "概览",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
							label: "车辆 v3",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
							label: "布宜诺斯艾利斯 - 交通违章",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
							label: "布宜诺斯艾利斯 - 技术检验",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-rto",
							label: "RTO 车辆检验",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/bolivia",
					label: "🇧🇴 玻利维亚",
				},
				{
					type: "doc",
					id: "vehicle-validation/vehicle-validation-brazil",
					label: "🇧🇷 巴西",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile",
					label: "🇨🇱 智利",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
					label: "🇨🇱 智利 — 公共交通车辆",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
					label: "🇨🇱 智利 — 车辆技术检验",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
					label: "🇨🇱 智利 — 车辆 SOAP",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
					label: "🇨🇱 智利 — 车辆 SOAP（仅车牌）",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
					label: "🇨🇱 智利 — 被盗车辆",
				},
				{
					type: "category",
					label: "🇨🇴 哥伦比亚",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/colombia",
							label: "概览",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
							label: "波哥大 — 车辆税费",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
							label: "波哥大 — 车辆罚单",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
							label: "麦德林 - 交通罚单",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
							label: "波哥大 — 事故记录",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
							label: "波哥大 — Pico y Placa",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
							label: "波哥大 — 出租车（车牌）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
							label: "波哥大 - 出租车（控制卡）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
							label: "Fasecolda — 按车牌车辆价值",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
							label: "Fasecolda — 按代码车辆价值",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
							label: "Fasecolda — 理赔记录",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
							label: "RUNT — 按车牌车辆(完整)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
							label: "RUNT — 仅凭车牌查询车辆",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
							label: "SIBGA — 商业估价",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
							label: "RUNT — 按车牌车辆(简化)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
							label: "RUNT — 车辆(基本)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
							label: "RUNT — 按车牌查询所有人",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
							label: "RUNT — 车辆(VIN)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
							label: "RUNT - SOAT 与 RTM",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
							label: "SIMIT - 罚款",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
							label: "SIMIT - 罚单详情",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
							label: "SIMIT - 分期付款协议",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
							label: "SIMIT - 决议",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
							label: "SIMIT — 驾照停用",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
							label: "SIMIT - 按身份证件综合查询",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
							label: "SIMIT - 按车牌综合查询",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
							label: "SISCONMP — 运输培训核验",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica",
					label: "🇨🇷 哥斯达黎加",
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica/traffic-infractions",
					label: "🇨🇷 哥斯达黎加 — 交通违法",
				},
				{
					type: "doc",
					id: "vehicle-validation/canada/ontario-plate",
					label: "🇨🇦 加拿大 — 安大略车牌到期",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador",
					label: "🇪🇨 厄瓜多尔",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 厄瓜多尔 — 车牌车辆 v3",
				},
				{
					type: "doc",
					id: "vehicle-validation/mexico",
					label: "🇲🇽 墨西哥",
				},
				{
					type: "doc",
					id: "vehicle-validation/paraguay",
					label: "🇵🇾 巴拉圭",
				},
				{
					type: "doc",
					id: "vehicle-validation/spain",
					label: "🇪🇸 西班牙",
				},
				{
					type: "category",
					label: "🇵🇪 秘鲁",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/peru",
							label: "概览",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-information",
							label: "车辆（号牌）",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-v3",
							label: "车辆（号牌 v3）",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-insurance",
							label: "SOAT 保险",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-setare-arequipa",
							label: "阿雷基帕 SETARE 许可",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-citv",
							label: "车辆技术检验 (CITV)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-sat-captura",
							label: "车辆扣押令（利马 SAT）",
						},
					],
				},
				{
					type: "category",
					label: "🇺🇸 美国",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-by-vin",
							label: "通过 VIN 查询车辆",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 美国 — 车辆安全召回",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "驾驶证",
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
					label: "🇨🇴 哥伦比亚 — RUNT 驾驶证 (Premium)",
				},
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
					label: "🇨🇴 哥伦比亚 — RUNT 驾驶证 (Basic)",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license",
					label: "🇨🇱 智利 — 驾驶证",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license-block",
					label: "🇨🇱 智利 — 驾驶证冻结记录 (Registro Civil)",
				},
				{
					type: "doc",
					id: "driver-validation/peru-driver-license",
					label: "🇵🇪 秘鲁 — 驾驶证",
				},
				{
					type: "doc",
					id: "driver-validation/florida-driver-license",
					label: "🇺🇸 佛罗里达 — 驾驶证",
				},
				{
					type: "doc",
					id: "driver-validation/kansas-driver-license",
					label: "🇺🇸 堪萨斯 — 驾驶证",
				},
				{
					type: "doc",
					id: "driver-validation/ontario-driver-license",
					label: "🇨🇦 安大略 — 驾驶证",
				},
			],
		},
		{
			type: "category",
			label: "背景调查",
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
					label: "🇧🇷 巴西",
				},
				{
					type: "doc",
					id: "background-check/argentina-certificate-verify",
					label: "🇦🇷 犯罪记录证明",
				},
				{
					type: "doc",
					id: "background-check/chile-certificate-verify",
					label: "🇨🇱 民事登记证明",
				},
				{
					type: "doc",
					id: "background-check/chile-antecedentes",
					label: "🇨🇱 智利 — 无犯罪记录证明",
				},
				{
					type: "doc",
					id: "background-check/chile-d80",
					label: "🇨🇱 智利 — 运输登记 (D80)",
				},
				{
					type: "doc",
					id: "background-check/united-states-passport-entries",
					label: "🇺🇸 美国 — 护照与美国入境记录",
				},
				{
					type: "doc",
					id: "background-check/colombia-public-contracts",
					label: "🇨🇴 公共合同",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-record-check",
					label: "🇨🇴 警方记录查询",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures",
					label: "🇨🇴 RNMC 纠正措施",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures-premium",
					label: "🇨🇴 哥伦比亚 — 警方 RNMC 高级版",
				},
				{
					type: "doc",
					id: "background-check/colombia-comptroller-certificate",
					label: "🇨🇴 审计署证明",
				},
				{
					type: "doc",
					id: "background-check/colombia-disciplinary-records-attorneys-office",
					label: "🇨🇴 纪律处分记录",
				},
				{
					type: "doc",
					id: "background-check/colombia-inpec",
					label: "🇨🇴 哥伦比亚 — INPEC 监狱记录",
				},
				{
					type: "doc",
					id: "background-check/colombia-rui",
					label: "🇨🇴 哥伦比亚 — RUI 分类",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 哥伦比亚 — 纪律处分 (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 哥伦比亚 — 反腐败透明度 (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 哥伦比亚 — 刑罚执行法院 (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 秘鲁 — 政治公众人物 (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 巴西 — 政治公众人物 (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 智利 — 政治公众人物 (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 阿根廷 — 政治公众人物 (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 巴拿马 — 政治公众人物 (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 比利时 — PEP",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 玻利维亚 — PEP",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 白俄罗斯 — PEP",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 加拿大 — PEP",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 哥斯达黎加 — PEP",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 古巴 — PEP",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 德国 — PEP",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 厄瓜多尔 — PEP",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 爱沙尼亚 — PEP",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 西班牙 — PEP",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 芬兰 — PEP",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 法国 — PEP",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 危地马拉 — PEP",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 洪都拉斯 — PEP",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 冰岛 — PEP",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 立陶宛 — PEP",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 拉脱维亚 — PEP",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 墨西哥 — PEP",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 尼加拉瓜 — PEP",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 荷兰 — PEP",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 挪威 — PEP",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 波兰 — PEP",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 巴拉圭 — PEP",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 瑞典 — PEP",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 萨尔瓦多 — PEP",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 乌拉圭 — PEP",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 委内瑞拉 — PEP",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 全球 — PEP",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 负面新闻与 Google News RSS",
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
					label: "🌐 CIA 世界领导人 (PEP)",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 美国综合筛查清单 (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 DSS 通缉名单 (Rewards for Justice)",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 美国特勤局通缉名单",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 美国国务院恐怖分子与排除名单",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 SEC 制裁与执法",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 欧盟恐怖分子名单 (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 欧盟金融制裁 (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 英国 OFSI 综合制裁",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 世界银行禁入名单",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 美洲开发银行 (IDB) 制裁",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 ICIJ 离岸解密数据库",
				},
				{
					type: "category",
					label: "观察名单与制裁",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "category",
							label: "美国",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/anti-kleptocracy-visa",
									label: "🇺🇸 反腐败与人权签证限制",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 CBP暂扣放行令与认定",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 FinCEN第311条与第9714条特别措施",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 国务院古巴限制名单",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 美国DDTC的AECA取消资格",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 美国DDTC处罚与监督协议",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 美国国防部中国军事企业",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 美国FCC涵盖清单",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 美国FDIC倒闭银行",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 美国联邦储备执法行动",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 美国FINRA执法行动",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 美国ICE头号通缉逃犯",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 美国OCC执法行动",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 美国反抵制合规办公室请求方名单",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 美国SAM采购排除",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 美国特别立法排除",
								},
							],
						},
						{
							type: "category",
							label: "欧盟",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 欧盟综合旅行禁令",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 欧盟理事会官方公报受制裁实体",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 欧盟ESMA制裁",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 欧盟ESMA停牌与摘牌",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 欧盟制裁地图",
								},
							],
						},
						{
							type: "category",
							label: "国际",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/argentina-repet",
									label: "🇦🇷 阿根廷RePET制裁",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 澳大利亚综合制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 奥地利国家银行恐怖融资限制",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 阿塞拜疆国内名单",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 比利时金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 保加利亚关注人员",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 加拿大自主制裁综合名单",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 加拿大冻结腐败外国官员资产法",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 加拿大列名恐怖实体",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 加拿大列名研究机构",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 中国制裁研究名单",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 捷克国家制裁",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 埃及国内恐怖分子名单",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 爱沙尼亚国际制裁法名单",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 法国AMF非法金融服务名单",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 法国AMF监管制裁",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 法国国家资产冻结系统",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 格鲁吉亚Otkhozoria–Tatunashvili名单",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 德国BKA通缉逃犯",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 根西FSC禁令与取消董事资格",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 印度NSE被禁实体",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 印度内政部被禁组织",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 印度尼西亚恐怖嫌疑名单（DTTOT）",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 伊朗制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 爱尔兰非法组织镇压令",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 马恩岛FSA被取消资格的董事",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 以色列受制裁加密钱包名单",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 以色列恐怖组织与未经授权的社团",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 以色列大规模杀伤性武器扩散与融资指定",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 日本经济制裁与适格人员名单",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 日本经济产业省最终用户名单",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 哈萨克斯坦恐怖分子与恐怖融资名单",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 吉尔吉斯斯坦国家名单",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 拉脱维亚金融情报单位制裁",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 拉脱维亚马格尼茨基法制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 立陶宛被指定人员——马格尼茨基修正案",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 立陶宛非法金融服务",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 立陶宛非法赌博运营商",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 立陶宛国际制裁",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 卢森堡行政处罚",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 马来西亚金融消费者警示名单",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 马来西亚内政部制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 马来西亚证券委员会AOB执法",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 马来西亚证券委员会投资者警示名单",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 摩尔多瓦制裁——恐怖主义与大规模杀伤性武器",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 摩纳哥国家资金冻结名单",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 尼泊尔被禁止人员或团体",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 荷兰国家恐怖主义制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 荷兰警察全国通缉名单",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 新西兰被指定恐怖实体",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 新西兰对俄罗斯制裁",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 尼日利亚制裁名单",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 挪威银行观察与排除",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 人权高专办与西岸定居点有关的公司",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 巴基斯坦NACTA被禁人员",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 巴勒斯坦货币局地方冻结名单",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 菲律宾通缉——科迪勒拉地区",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 菲律宾证监会警示",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 波兰受制裁人员与实体名单",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 波兰制裁——洗钱与恐怖融资",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 卡塔尔受制裁人员与实体统一记录",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 罗马尼亚涉恐嫌疑人，第 1.272/2005 号决定",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 塞尔维亚国内被指定人员名单",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 新加坡定向金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 南非定向金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 南非通缉人员",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 西班牙国家警察头号通缉名单",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 瑞士FINMA终局裁决",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 瑞士FINMA警示名单",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 瑞士SECO制裁与禁运",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 泰国被指定人员名单",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 土耳其资产冻结制裁名单（MASAK）",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 土耳其内政部恐怖分子通缉名单",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 英国公司注册处被取消资格的董事",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 英国 HMT/OFSI 投资禁令",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 英国NCA头号通缉",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 英国被禁止的恐怖团体或组织",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 乌克兰国家安全与国防委员会国家制裁登记册",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 乌克兰SFMS黑名单",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 阿拉伯联合酋长国地方恐怖分子名单",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "观察名单 — 巴西央行取消资格人员",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "观察名单 — 巴西联邦审计法院取消公职资格",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "观察名单 — FBI Lazarus 加密钱包",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "观察名单 — ransomwhe.re 勒索软件地址",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "选举记录",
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
					label: "🇨🇴 哥伦比亚 — 投票地点（Registraduría）",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 印度 — EPIC（选民证）姓名查询",
				},
				{
					type: "doc",
					id: "legal/voting-eci-epic",
					label: "🇮🇳 印度 — EPIC 投票地点",
				},
			],
		},
		{
			type: "category",
			label: "医疗",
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
					label: "🇦🇷 阿根廷 — 医疗从业者 (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 巴西 — 医生 (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 智利 — 医疗从业者 (RNPI)",
				},
				{
					type: "doc",
					id: "legal/health",
					label: "🇨🇴 哥伦比亚 — 医疗 API",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 哥伦比亚 — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 哥伦比亚 — ADRES",
				},
				{
					type: "doc",
					id: "legal/verify-colombian-affiliations",
					label: "🇨🇴 哥伦比亚 — 医疗与社会保障",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 墨西哥 — 卫生执照",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 巴拿马 — 医疗从业者 (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 HHS OIG 医疗排除名单 (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "法律核验",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/lawyer-verification",
					label: "🇨🇴 哥伦比亚律师核验",
				},
				{
					type: "doc",
					id: "legal/colombian-legal-processes",
					label: "🇨🇴 哥伦比亚司法程序",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 哥伦比亚 — 诉前调解与破产",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-records",
					label: "🇨🇴 哥伦比亚 — 司法记录",
				},
				{
					type: "doc",
					id: "legal/retrieve-details-of-a-legal-process-by-number",
					label: "🇨🇴 哥伦比亚司法程序详情",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 哥伦比亚 — 按 radicado 查询",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 哥伦比亚 — SAMAI 机构",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 哥伦比亚 — SAMAI 案件",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 哥伦比亚 — 司法公告",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 哥伦比亚 — 按 radicado 查询庭审",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 哥伦比亚 — 庭审日程",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 哥伦比亚 — Fiscalía 案件",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 哥伦比亚 — TYBA 案件",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 哥伦比亚 — 法院案件监控",
				},
				{
					type: "doc",
					id: "legal/certificate-of-validity-for-legal-professionals",
					label: "🇨🇴 哥伦比亚法律从业者有效性",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 哥伦比亚 — 按证件查询 COPNIA",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 哥伦比亚 — 按注册号查询 COPNIA",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-number",
					label: "🇨🇴 哥伦比亚 — 按编号查询公职人员 (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-name",
					label: "🇨🇴 哥伦比亚 — 按姓名查询公职人员 (SIGEP)",
				},
			],
		},
		{
			type: "category",
			label: "资源",
			collapsible: true,
			collapsed: true,
			items: [
				"resources/app-features/app-features",
				{
					type: "category",
					label: "项目",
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
					label: "项目流程",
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
					label: "应用登录",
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
					label: "应用注册",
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
					label: "积分",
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
					label: "邮箱验证",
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
					label: "电话验证",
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
					label: "支持工单",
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
					label: "用量 API",
				},
				{
					type: "category",
					label: "成本中心",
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
					label: "团队与访问控制",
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
							label: "获取 Webhook",
						},
						"resources/webhooks/list-all-webhooks",
						{
							type: "doc",
							id: "resources/webhooks/update-a-webhook",
							label: "更新 Webhook",
						},
						{
							type: "doc",
							id: "resources/webhooks/delete-a-webhook",
							label: "删除 Webhook",
						},
						"resources/webhooks/test-a-webhook",
						"resources/webhooks/rotate-webhook-secret",
						"resources/webhooks/webhook-events",
						webhookEventsSidebar.zh,
					],
				},
				{
					type: "category",
					label: "数据保留与擦除",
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
				"legal/billing-policy",
				"legal/verifik-for-enterprises-hub-eng",
				"legal/smartcheck-terms-and-conditions-of-use",
			],
		},
		{
			type: "category",
			label: "路线图",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "roadmap/roadmap-2026",
					label: "2026 路线图",
				},
			],
		},
		{
			type: "category",
			label: "参考",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
