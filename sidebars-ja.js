// @ts-check

/**
 * Japanese sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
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
			label: "ホーム",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "API リファレンス",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "AI と MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "エージェントスキル",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "インタラクティブデモ",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDK & ライブラリ",
		},
		{
			type: "doc",
			id: "plans-and-pricing/plans-and-pricing",
			label: "プランと料金",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "変更履歴",
		},
		{
			type: "category",
			label: "認証",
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
			label: "クライアント",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/account-information",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Smart 製品",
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
							label: "概要",
						},
						"smart-reports/visual-walkthrough",
						"smart-reports/headless-api-guide",
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "レポート",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "SmartReport を実行",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "SmartReport 一覧取得",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "SmartReport 作成",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "SmartReport 詳細取得",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "SmartReport 更新",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "SmartReport 削除",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "SmartReport PDF 生成",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "SmartReport PDF ダウンロード",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "SmartReport HTML 取得",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "SmartReport メール送信",
								},
							],
						},
						{
							type: "category",
							label: "レポートテンプレート",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-templates",
									label: "テンプレート一覧取得",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-report-template",
									label: "テンプレート作成",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-report-template",
									label: "テンプレート詳細取得",
								},
								"smart-reports/get-branding-entitlement",
								{
									type: "doc",
									id: "smart-reports/update-a-report-template",
									label: "テンプレート更新",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-report-template",
									label: "テンプレート削除",
								},
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "AI レイアウト生成",
								},
								{
									type: "doc",
									id: "smart-reports/preview-template-html",
									label: "テンプレート HTML プレビュー",
								},
								{
									type: "doc",
									id: "smart-reports/introspect-sample-data",
									label: "サンプルデータ構造解析",
								},
								{
									type: "doc",
									id: "smart-reports/list-theme-starters",
									label: "テーマスターター一覧",
								},
								{
									type: "doc",
									id: "smart-reports/list-score-profiles",
									label: "スコアプロファイル一覧",
								},
								{
									type: "doc",
									id: "smart-reports/list-simulated-responses",
									label: "シミュレーション応答一覧",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-simulated-response",
									label: "シミュレーション応答取得",
								},
								{
									type: "doc",
									id: "smart-reports/send-template-sample",
									label: "テンプレートサンプル送信",
								},
								{
									type: "doc",
									id: "smart-reports/download-template-sample",
									label: "テンプレートサンプルダウンロード",
								},
							],
						},
						{
							type: "category",
							label: "プリセットとバッチ構成",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-presets",
									label: "プリセット一覧取得",
								},
								{
									type: "doc",
									id: "smart-reports/clone-a-report-preset",
									label: "プリセット複製",
								},
								{
									type: "doc",
									id: "smart-reports/list-batch-configurations",
									label: "バッチ構成一覧取得",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-batch-configuration",
									label: "バッチ構成作成",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-batch-configuration",
									label: "バッチ構成詳細取得",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "入力スキーマ取得",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-batch-configuration",
									label: "バッチ構成更新",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-batch-configuration",
									label: "バッチ構成削除",
								},
							],
						},
						{
							type: "category",
							label: "バッチ実行",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-smart-batches",
									label: "バッチ一覧取得",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-batch",
									label: "SmartBatch 作成",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "ファイルから SmartBatch 作成",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "SmartBatch 詳細取得",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "SmartBatch 更新",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "SmartBatch 削除",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "SmartBatch 開始",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "SmartBatch コスト見積もり",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "SmartBatch 進捗取得",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "SmartBatch 一時停止",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "SmartBatch 再開",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "失敗行を再試行",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "行ステップを再試行",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "SmartBatch キャンセル",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "SmartBatch に行を追加",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "バッチ行レポート取得",
								},
								{
									type: "doc",
									id: "smart-reports/get-configuration-batch-stats",
									label: "バッチ構成統計取得",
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
						"access/console-setup-and-playground",
						{
							type: "category",
							label: "SDK",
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
							label: "Step-Up 認証",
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
			label: "生体認証 & ライブネス",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID & 顔生体認証",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID（ゼロ知識証明）",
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
							label: "顔比較",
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
							label: "顔検索",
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
					label: "人物 (CRUD)",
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
					label: "コレクション (CRUD)",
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
					label: "生体認証の検証 (CRUD)",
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
					label: "書類真贋判定 (CRUD)",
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
					label: "書類スキャン & OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/scan-prompt",
						"ocr-engines/scan-studio",
						{
							type: "category",
							label: "Scan Prompt テンプレート (CRUD)",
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
					label: "書類検証 (CRUD)",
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
			label: "コミュニケーション",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "メール OTP",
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
			label: "本人確認",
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
					label: "🇦🇷 アルゼンチン",
				},
				{
					type: "doc",
					id: "identity/argentina-extra",
					label: "🇦🇷 アルゼンチン — 拡張本人確認",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 ボリビア",
				},
				{
					type: "doc",
					id: "identity/identity-brazil",
					label: "🇧🇷 ブラジル",
				},
				{
					type: "doc",
					id: "identity/canada",
					label: "🇨🇦 カナダ",
				},
				{
					type: "doc",
					id: "identity/chile",
					label: "🇨🇱 チリ",
				},
				{
					type: "doc",
					id: "identity/chile-taxpayer",
					label: "🇨🇱 チリ — 納税者（RUT）",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 チリ — 身分証の有効性確認",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 コロンビア",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombia-identity-documents-guide",
					label: "🇨🇴 コロンビア身分証ガイド",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 国民ID（拡張）",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 選挙管理庁 有効性証明",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 コロンビア — 氏名で市民照会 (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 コロンビア — セドゥラのバーコード (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 コロンビア — Registraduría（SCCRC）市民照会",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 コロンビア — シリアルで民事登録",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 コロンビア — 婚姻民事登録",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 外国人 CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 PEP（特別滞在）",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 PPT（一時保護）",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 PEP 検索（AML）",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "コロンビア — PEP 選挙候補",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "コロンビア — PEP 政党役員",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "コロンビア — PEP 政府機構",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "コロンビア — PEP 外交団",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "コロンビア — PEP 在外公館",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 兵役状況",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 コロンビア — 市民証の状態",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 コロンビア — 電気・機械免許",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 コロンビア — CPAE 免許",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 コロンビア — CPIQ 免許",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 コロンビア — SST 免許",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 コスタリカ",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 コスタリカ — 投票所",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 ドミニカ共和国",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 エクアドル",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 エクアドル — 投票所",
				},
				{
					type: "doc",
					id: "identity/el-salvador",
					label: "🇸🇻 エルサルバドル",
				},
				{
					type: "doc",
					id: "identity/guatemala",
					label: "🇬🇹 グアテマラ",
				},
				{
					type: "doc",
					id: "identity/guatemala-extra",
					label: "🇬🇹 グアテマラ — 追加情報",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 ホンジュラス",
				},
				{
					type: "doc",
					id: "identity/honduras/votacion",
					label: "🇭🇳 ホンジュラス — 投票所",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 メキシコ国民",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 メキシコ — CURP による RFC 照会",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 メキシコ — ISSSTE 加入情報",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 メキシコ — INE 検証",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 メキシコ — INE OCR",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 メキシコ — 専門免許",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 メキシコ — 学業証明書（folio）",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 パナマ",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 パナマ — 弁護士の適格",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 パナマ — JTIA 免許",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 パラグアイ",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 ペルー",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 ペルー外国人CE",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 ペルーDNI（拡張）",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 ペルー — RENACYT と学位",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 スペイン",
				},
				{
					type: "doc",
					id: "identity/united-states",
					label: "🇺🇸 アメリカ合衆国",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 アメリカ合衆国 — 運転免許証バーコード (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 アメリカ合衆国 — 運転免許証バーコードの照合",
				},
				{
					type: "doc",
					id: "identity/uruguay",
					label: "🇺🇾 ウルグアイ",
				},
				{
					type: "doc",
					id: "identity/venezuela",
					label: "🇻🇪 ベネズエラ",
				},
				{
					type: "doc",
					id: "identity/venezuela-foreigner-id",
					label: "🇻🇪 ベネズエラ — 外国人身分証（CEVE）",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 オーストラリア — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 チェコ — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 デンマーク — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 エストニア — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 フランス — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 ノルウェー — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 ポーランド — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 ルーマニア — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 スロバキア — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 米国 — 個人・個人事業主",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "LATAM — 教育スコア",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 IP ジオロケーション",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 電話番号照会",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 グローバル — 電話番号 基本照会",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 グローバル — 電話番号 ソーシャル照会",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 グローバル — 電話番号による本人情報の補完",
				},
			],
		},
		{
			type: "category",
			label: "法人確認",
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
					label: "🇦🇷 アルゼンチン",
				},
				{
					type: "doc",
					id: "business-validation/bolivia",
					label: "🇧🇴 ボリビア",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-brazil",
					label: "🇧🇷 ブラジル",
				},
				{
					type: "doc",
					id: "business-validation/canada",
					label: "🇨🇦 カナダ",
				},
				{
					type: "doc",
					id: "business-validation/chilean",
					label: "🇨🇱 チリ",
				},
				{
					type: "doc",
					id: "business-validation/colombia-dian-verification",
					label: "🇨🇴 コロンビア — DIAN 税務確認",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 コロンビア — 架空供給者",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 コロンビア — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 コロンビア — 金融の和議",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 コロンビア — 連帯制裁",
				},
				{
					type: "doc",
					id: "business-validation/colombia-legal-invoicer-verification",
					label: "🇨🇴 コロンビア — DIAN 法定請求者",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-colombia-rues-v3",
					label: "🇨🇴 コロンビア — RUES 企業照会 (v3)",
				},
				{
					type: "doc",
					id: "business-validation/rues-complete-v3",
					label: "🇨🇴 コロンビア — RUES 企業フル",
				},
				{
					type: "doc",
					id: "business-validation/costa-rica",
					label: "🇨🇷 コスタリカ",
				},
				{
					type: "doc",
					id: "business-validation/ecuador",
					label: "🇪🇨 エクアドル",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 欧州連合 — VIES VAT 検証",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 フランス — SIRENE 企業登記",
				},
				{
					type: "doc",
					id: "business-validation/mexico",
					label: "🇲🇽 メキシコ",
				},
				{
					type: "doc",
					id: "business-validation/panama",
					label: "🇵🇦 パナマ",
				},
				{
					type: "doc",
					id: "business-validation/paraguay",
					label: "🇵🇾 パラグアイ",
				},
				{
					type: "doc",
					id: "business-validation/peru",
					label: "🇵🇪 ペルー",
				},
				{
					type: "doc",
					id: "business-validation/spain",
					label: "🇪🇸 スペイン",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 スペイン — 税務番号の検証 (NIF / NIE / CIF)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 イギリス — 企業照会",
				},
				{
					type: "doc",
					id: "business-validation/united-states",
					label: "🇺🇸 アメリカ合衆国",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 グローバル — 取引主体識別子 (GLEIF LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 オーストラリア — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 ベルギー — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 チェコ — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 デンマーク — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 ドミニカ共和国 — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 エストニア — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 フィンランド — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 イスラエル — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 日本 — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 ラトビア — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 ニュージーランド — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 ノルウェー — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 ポーランド — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 ポルトガル — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 プエルトリコ — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 ルーマニア — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 シンガポール — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 スロバキア — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 スイス — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 台湾 — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 トリニダード・トバゴ — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 ウルグアイ — 法人登記",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 ベネズエラ — 法人登記",
				},
			],
		},
		{
			type: "category",
			label: "車両検証",
			link: {
				type: "doc",
				id: "vehicle-validation/vehicle-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "🇦🇷 アルゼンチン",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/argentina",
							label: "概要",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
							label: "車両 v3",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
							label: "ブエノスアイレス - 交通違反",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
							label: "ブエノスアイレス - 技術検査",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-rto",
							label: "RTO 車両検査",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/bolivia",
					label: "🇧🇴 ボリビア",
				},
				{
					type: "doc",
					id: "vehicle-validation/vehicle-validation-brazil",
					label: "🇧🇷 ブラジル",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile",
					label: "🇨🇱 チリ",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
					label: "🇨🇱 チリ — 公共交通車両",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
					label: "🇨🇱 チリ — 車両技術検査",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
					label: "🇨🇱 チリ — 車両 SOAP",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
					label: "🇨🇱 チリ — 車両 SOAP（番号のみ）",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
					label: "🇨🇱 チリ — 盗難車両",
				},
				{
					type: "category",
					label: "🇨🇴 コロンビア",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/colombia",
							label: "概要",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
							label: "ボゴタ — 車両税",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
							label: "ボゴタ — 車両反則金",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
							label: "メデジン - 交通違反",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
							label: "ボゴタ — 交通事故履歴",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
							label: "ボゴタ — ピコ・イ・プラカ",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
							label: "ボゴタ — タクシー（プレート）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
							label: "ボゴタ - タクシー（管理カード）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
							label: "Fasecolda — ナンバー別車両価格",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
							label: "Fasecolda — コード別車両価格",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
							label: "Fasecolda — 保険請求履歴",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
							label: "RUNT — 車両（ナンバー・詳細）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
							label: "RUNT — ナンバーのみの車両",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
							label: "SIBGA — 商業評価額",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
							label: "RUNT — 車両（ナンバー・簡易）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
							label: "RUNT — 車両(基本)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
							label: "RUNT — ナンバー別所有者",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
							label: "RUNT - VIN による車両照会",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
							label: "RUNT - SOAT と RTM",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
							label: "SIMIT - 反則金",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
							label: "SIMIT - 違反切符詳細",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
							label: "SIMIT - 分割払い合意",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
							label: "SIMIT - 決議",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
							label: "SIMIT — 免許停止",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
							label: "SIMIT - 身分証明書による一般照会",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
							label: "SIMIT - ナンバープレートによる一般照会",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
							label: "SISCONMP — 運送検証",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica",
					label: "🇨🇷 コスタリカ",
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica/traffic-infractions",
					label: "🇨🇷 コスタリカ — 交通違反",
				},
				{
					type: "doc",
					id: "vehicle-validation/canada/ontario-plate",
					label: "🇨🇦 カナダ — オンタリオ ナンバー有効期限",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador",
					label: "🇪🇨 エクアドル",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 エクアドル — ナンバー車両 v3",
				},
				{
					type: "doc",
					id: "vehicle-validation/mexico",
					label: "🇲🇽 メキシコ",
				},
				{
					type: "doc",
					id: "vehicle-validation/paraguay",
					label: "🇵🇾 パラグアイ",
				},
				{
					type: "doc",
					id: "vehicle-validation/spain",
					label: "🇪🇸 スペイン",
				},
				{
					type: "category",
					label: "🇵🇪 ペルー",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/peru",
							label: "概要",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-information",
							label: "車両（ナンバー）",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-v3",
							label: "車両（ナンバー v3）",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-insurance",
							label: "SOAT保険",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-setare-arequipa",
							label: "SETARE アレキパ許可",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-citv",
							label: "車両技術検査 (CITV)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-sat-captura",
							label: "車両差押命令（SATリマ）",
						},
					],
				},
				{
					type: "category",
					label: "🇺🇸 アメリカ合衆国",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-by-vin",
							label: "車両（VIN）",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 アメリカ合衆国 — 車両の安全リコール",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "運転免許",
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
					label: "🇨🇴 コロンビア — RUNT 運転免許 (Premium)",
				},
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
					label: "🇨🇴 コロンビア — RUNT 運転免許 (Basic)",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license",
					label: "🇨🇱 チリ — 運転免許",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license-block",
					label: "🇨🇱 チリ — 運転免許停止・失効登録簿 (Registro Civil)",
				},
				{
					type: "doc",
					id: "driver-validation/peru-driver-license",
					label: "🇵🇪 ペルー — 運転免許",
				},
				{
					type: "doc",
					id: "driver-validation/florida-driver-license",
					label: "🇺🇸 フロリダ州 — 運転免許",
				},
				{
					type: "doc",
					id: "driver-validation/kansas-driver-license",
					label: "🇺🇸 カンザス州 — 運転免許",
				},
				{
					type: "doc",
					id: "driver-validation/ontario-driver-license",
					label: "🇨🇦 オンタリオ — 運転免許",
				},
			],
		},
		{
			type: "category",
			label: "背景調査",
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
					label: "🇧🇷 ブラジル",
				},
				{
					type: "doc",
					id: "background-check/argentina-certificate-verify",
					label: "🇦🇷 犯罪歴証明",
				},
				{
					type: "doc",
					id: "background-check/chile-certificate-verify",
					label: "🇨🇱 チリ — 戸籍登録証明書",
				},
				{
					type: "doc",
					id: "background-check/chile-antecedentes",
					label: "🇨🇱 チリ — 犯罪経歴証明書",
				},
				{
					type: "doc",
					id: "background-check/chile-d80",
					label: "🇨🇱 チリ — 運送登録 (D80)",
				},
				{
					type: "doc",
					id: "background-check/united-states-passport-entries",
					label: "🇺🇸 パスポート・米国入出国",
				},
				{
					type: "doc",
					id: "background-check/colombia-public-contracts",
					label: "🇨🇴 公共契約",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-record-check",
					label: "🇨🇴 警察記録照会",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures",
					label: "🇨🇴 RNMC 是正措置",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures-premium",
					label: "🇨🇴 コロンビア — 警察 RNMC プレミアム",
				},
				{
					type: "doc",
					id: "background-check/colombia-comptroller-certificate",
					label: "🇨🇴 会計検査院証明",
				},
				{
					type: "doc",
					id: "background-check/colombia-disciplinary-records-attorneys-office",
					label: "🇨🇴 懲戒記録",
				},
				{
					type: "doc",
					id: "background-check/colombia-inpec",
					label: "🇨🇴 コロンビア — INPEC 収監記録",
				},
				{
					type: "doc",
					id: "background-check/colombia-rui",
					label: "🇨🇴 コロンビア — RUI 分類",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 コロンビア — 懲戒処分 (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 コロンビア — 汚職防止の透明性 (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 コロンビア — 刑執行裁判所 (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 ペルー — 重要な公的地位を有する者 (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 ブラジル — 重要な公的地位を有する者 (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 チリ — 重要な公的地位を有する者 (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 アルゼンチン — 重要な公的地位を有する者 (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 パナマ — 重要な公的地位を有する者 (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 ベルギー — PEP",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 ボリビア — PEP",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 ベラルーシ — PEP",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 カナダ — PEP",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 コスタリカ — PEP",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 キューバ — PEP",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 ドイツ — PEP",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 エクアドル — PEP",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 エストニア — PEP",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 スペイン — PEP",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 フィンランド — PEP",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 フランス — PEP",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 グアテマラ — PEP",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 ホンジュラス — PEP",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 アイスランド — PEP",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 リトアニア — PEP",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 ラトビア — PEP",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 メキシコ — PEP",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 ニカラグア — PEP",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 オランダ — PEP",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 ノルウェー — PEP",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 ポーランド — PEP",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 パラグアイ — PEP",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 スウェーデン — PEP",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 エルサルバドル — PEP",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 ウルグアイ — PEP",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 ベネズエラ — PEP",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 グローバル — PEP",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 ネガティブ報道と Google News RSS",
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
					label: "🌐 CIA 世界の指導者 (PEP)",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 米国統合スクリーニングリスト (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 DSS 最重要指名手配 (Rewards for Justice)",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 シークレットサービス最重要指名手配",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 米国務省テロリスト・排除リスト",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 SEC 制裁と執行",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 EU テロリスト (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 EU 金融制裁 (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 英国 OFSI 統合制裁リスト",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 世界銀行の資格停止リスト",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 米州開発銀行 (IDB) 制裁",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 ICIJ オフショアリークスデータベース",
				},
				{
					type: "category",
					label: "ウォッチリストと制裁",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "category",
							label: "米国",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/anti-kleptocracy-visa",
									label: "🇺🇸 反腐敗・人権査証制限",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 CBPの留置命令と認定",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 FinCENの311条および9714条特別措置",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 国務省キューバ制限リスト",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 米国DDTCのAECAデバーメント",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 米国DDTCの制裁金と監督合意",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 米国国防総省の中国軍事企業",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 米国FCCカバードリスト",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 米国FDICの破綻銀行",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 米国連邦準備制度の執行措置",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 米国FINRAの執行措置",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 米国ICEの最重要手配者",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 米国OCCの執行措置",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 米国反ボイコット遵守局の要請者リスト",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 米国SAMの調達排除",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 米国の特別法定排除",
								},
							],
						},
						{
							type: "category",
							label: "欧州連合",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 EU統合渡航禁止",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 EU理事会官報の制裁対象",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 EU ESMAの制裁",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 EU ESMAの取引停止と上場廃止",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 EU制裁マップ",
								},
							],
						},
						{
							type: "category",
							label: "国際",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/argentina-repet",
									label: "🇦🇷 アルゼンチンRePET制裁",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 オーストラリア制裁統合リスト",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 オーストリア国立銀行のテロ資金供与制限",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 アゼルバイジャン国内リスト",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 ベルギーの金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 ブルガリアの関心対象者",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 カナダ自主制裁統合リスト",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 カナダ腐敗外国公務員資産凍結法",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 カナダのテロ団体指定",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 カナダの指定研究機関",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 中国制裁リサーチ",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 チェコの国家制裁",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 エジプト国内テロリスト",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 エストニア国際制裁法リスト",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 フランスAMFの違法金融サービスリスト",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 フランスAMFの規制上の制裁",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 フランス国家資産凍結名簿",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 ジョージアのオトホゾリア＝タトゥナシヴィリ・リスト",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 ドイツBKAの手配逃亡者",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 ガーンジーFSCの禁止と欠格取締役",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 インドNSEの排除対象",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 インド内務省の禁止団体",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 インドネシアテロ容疑者リスト（DTTOT）",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 イラン制裁リスト",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 アイルランド不法組織抑圧命令",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 マン島FSAの欠格取締役",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 イスラエルの制裁対象暗号資産ウォレット",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 イスラエルのテロ組織と未承認団体",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 イスラエルの大量破壊兵器拡散・資金供与指定",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 日本の経済制裁と対象者リスト",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 日本METIエンドユーザーリスト",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 カザフスタンのテロ・テロ資金供与リスト",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 キルギス国家リスト",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 ラトビアFIUの制裁",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 ラトビア・マグニツキー法制裁リスト",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 リトアニア指定者 – マグニツキー改正",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 リトアニアの違法金融サービス",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 リトアニアの違法賭博事業者",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 リトアニアの国際制裁",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 ルクセンブルクの行政制裁",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 マレーシア金融消費者警告リスト",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 マレーシア内務省制裁リスト",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 マレーシア証券委員会AOBの執行",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 マレーシア証券委員会の投資家警告リスト",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 モルドバの制裁 – テロと大量破壊兵器",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 モナコ国家資金凍結リスト",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 ネパールの禁止対象者または集団",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 オランダ国家テロ制裁リスト",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 オランダ警察の全国捜査リスト",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 ニュージーランドの指定テロ団体",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 ニュージーランドの対ロシア制裁",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 ナイジェリア制裁リスト",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 ノルウェー銀行の観察と除外",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 OHCHRのヨルダン川西岸入植地関連企業",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 パキスタンNACTAの禁止対象者",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 パレスチナ通貨庁の現地凍結リスト",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 フィリピン最重要手配 – コルディリェラ地域",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 フィリピンSECの警告",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 制裁対象のポーランド個人・団体リスト",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 ポーランドの制裁 – 資金洗浄とテロ資金供与",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 カタール制裁対象者の統一記録",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 ルーマニア テロ容疑者、決定 1.272/2005",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 セルビア国内指定者リスト",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 シンガポールの対象を特定した金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 南アフリカの対象を特定した金融制裁",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 南アフリカの手配者",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 スペイン国家警察の最重要手配リスト",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 スイスFINMAの最終裁定",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 スイスFINMA警告リスト",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 スイスSECOの制裁と禁輸",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 タイの指定者リスト",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 トルコ資産凍結制裁リスト（MASAK）",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 トルコ内務省のテロリスト手配リスト",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 英国Companies Houseの欠格取締役",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 英国 HMT/OFSI 投資禁止",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 英国NCAの最重要手配",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 英国の禁止テロ集団または組織",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 ウクライナNSDC国家制裁登録",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 ウクライナSFMSブラックリスト",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 アラブ首長国連邦の現地テロリスト",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "ウォッチリスト — ブラジル BCB 欠格",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "ウォッチリスト — ブラジル TCU 公職欠格",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "ウォッチリスト — FBI Lazarus 暗号ウォレット",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "ウォッチリスト — ransomwhe.re のランサムウェア住所",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "選挙記録",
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
					label: "🇨🇴 コロンビア — 投票場所（Registraduría）",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 インド — EPIC（Voter ID）氏名照会",
				},
				{
					type: "doc",
					id: "legal/voting-eci-epic",
					label: "🇮🇳 インド — EPIC 投票所・投票場所",
				},
			],
		},
		{
			type: "category",
			label: "医療",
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
					label: "🇦🇷 アルゼンチン — 医療従事者 (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 ブラジル — 医師 (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 チリ — 医療従事者 (RNPI)",
				},
				{
					type: "doc",
					id: "legal/health",
					label: "🇨🇴 コロンビア — 医療 API",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 コロンビア — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 コロンビア — ADRES",
				},
				{
					type: "doc",
					id: "legal/verify-colombian-affiliations",
					label: "🇨🇴 コロンビア — 医療・社会保障",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 メキシコ — 医療従事者の免許",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 パナマ — 医療従事者 (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 HHS OIG 医療除外リスト (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "法的検証",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/lawyer-verification",
					label: "🇨🇴 コロンビア弁護士の確認",
				},
				{
					type: "doc",
					id: "legal/colombian-legal-processes",
					label: "🇨🇴 コロンビアの訴訟手続き",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 コロンビア — 訴訟前調停と倒産",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-records",
					label: "🇨🇴 コロンビア — 司法記録",
				},
				{
					type: "doc",
					id: "legal/retrieve-details-of-a-legal-process-by-number",
					label: "🇨🇴 コロンビアの訴訟手続きの詳細",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 コロンビア — radicado 照会",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 コロンビア — SAMAI 機関",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 コロンビア — SAMAI 事件",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 コロンビア — 司法公告",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 コロンビア — radicado の期日",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 コロンビア — 期日予定",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 コロンビア — Fiscalía 事件",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 コロンビア — TYBA 事件",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 コロンビア — 司法監視",
				},
				{
					type: "doc",
					id: "legal/certificate-of-validity-for-legal-professionals",
					label: "🇨🇴 コロンビア法律専門家の有効性",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 コロンビア — 書類で COPNIA 照会",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 コロンビア — 登録番号で COPNIA 照会",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-number",
					label: "🇨🇴 コロンビア — 番号による公務員照会 (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-name",
					label: "🇨🇴 コロンビア — 氏名による公務員照会 (SIGEP)",
				},
			],
		},
		{
			type: "category",
			label: "リソース",
			collapsible: true,
			collapsed: true,
			items: [
				"resources/app-features/app-features",
				{
					type: "category",
					label: "プロジェクト",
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
					label: "プロジェクトフロー",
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
					label: "アプリログイン",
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
					label: "アプリ登録",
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
					label: "クレジット",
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
					label: "メール認証",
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
					label: "電話認証",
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
					label: "サポートチケット",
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
					label: "利用状況 API",
				},
				{
					type: "category",
					label: "コストセンター",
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
					label: "チームとアクセス管理",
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
					label: "Webhook",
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
							label: "Webhook 取得",
						},
						"resources/webhooks/list-all-webhooks",
						{
							type: "doc",
							id: "resources/webhooks/update-a-webhook",
							label: "Webhook 更新",
						},
						{
							type: "doc",
							id: "resources/webhooks/delete-a-webhook",
							label: "Webhook 削除",
						},
						"resources/webhooks/test-a-webhook",
						"resources/webhooks/rotate-webhook-secret",
						"resources/webhooks/webhook-events",
						webhookEventsSidebar.ja,
					],
				},
				{
					type: "category",
					label: "データ保持と消去",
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
			label: "ロードマップ",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "roadmap/roadmap-2026",
					label: "2026 ロードマップ",
				},
			],
		},
		{
			type: "category",
			label: "リファレンス",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
