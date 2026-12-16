// @ts-check
/** JA docs; unified with sidebars.js (Biometrics & Liveness CRUD + developer hubs). */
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
		"label": "ホーム"
	},
	{
		"type": "doc",
		"id": "api-reference/overview",
		"label": "API リファレンス"
	},
	{
		"type": "doc",
		"id": "ai/mcp",
		"label": "AI & MCP"
	},
	{
		"type": "doc",
		"id": "ai/skills",
		"label": "エージェントスキル"
	},
	{
		"type": "doc",
		"id": "demos/index",
		"label": "インタラクティブデモ"
	},
	{
		"type": "doc",
		"id": "sdks/index",
		"label": "SDK & ライブラリ"
	},
	{
		"type": "doc",
		"id": "changelog/index",
		"label": "変更履歴"
	},
	{
		"type": "category",
		"label": "認証",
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
		"label": "クライアント",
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
				"label": "データ保持"
			}
		]
	},
	{
		"type": "category",
		"label": "Smart 製品",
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
						"label": "エンドポイントをキューとして呼び出す (async)"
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
						"label": "概要"
					},
					{
						"type": "doc",
						"id": "smart-reports/headless-api-guide",
						"label": "ヘッドレス API ガイド"
					},
					{
						"type": "doc",
						"id": "smart-reports/mcp-and-ai-agents",
						"label": "MCP と AI エージェント"
					},
					{
						"type": "category",
						"label": "レポート",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/run-a-smart-report",
								"label": "SmartReport を実行"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-smart-reports",
								"label": "SmartReport 一覧取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-report",
								"label": "SmartReport 作成"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-report",
								"label": "SmartReport 詳細取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-report",
								"label": "SmartReport 更新"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-report",
								"label": "SmartReport 削除"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-smart-report-pdf",
								"label": "SmartReport PDF 生成"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-smart-report-pdf",
								"label": "SmartReport PDF ダウンロード"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-smart-report-html",
								"label": "SmartReport HTML 取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-smart-report-email",
								"label": "SmartReport メール送信"
							}
						]
					},
					{
						"type": "category",
						"label": "レポートテンプレート",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-templates",
								"label": "テンプレート一覧取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-report-template",
								"label": "テンプレート作成"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-report-template",
								"label": "テンプレート詳細取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-report-template",
								"label": "テンプレート更新"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-report-template",
								"label": "テンプレート削除"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-template-layout",
								"label": "AI レイアウト生成"
							},
							{
								"type": "doc",
								"id": "smart-reports/preview-template-html",
								"label": "テンプレート HTML プレビュー"
							},
							{
								"type": "doc",
								"id": "smart-reports/introspect-sample-data",
								"label": "サンプルデータ構造解析"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-theme-starters",
								"label": "テーマスターター一覧"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-score-profiles",
								"label": "スコアプロファイル一覧"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-simulated-responses",
								"label": "シミュレーション応答一覧"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-simulated-response",
								"label": "シミュレーション応答取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-template-sample",
								"label": "テンプレートサンプル送信"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-template-sample",
								"label": "テンプレートサンプルダウンロード"
							}
						]
					},
					{
						"type": "category",
						"label": "プリセットとバッチ構成",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-presets",
								"label": "プリセット一覧取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/clone-a-report-preset",
								"label": "プリセット複製"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-batch-configurations",
								"label": "バッチ構成一覧取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-batch-configuration",
								"label": "バッチ構成作成"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-batch-configuration",
								"label": "バッチ構成詳細取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-configuration-input-schema",
								"label": "入力スキーマ取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-batch-configuration",
								"label": "バッチ構成更新"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-batch-configuration",
								"label": "バッチ構成削除"
							}
						]
					},
					{
						"type": "category",
						"label": "バッチ実行",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-smart-batches",
								"label": "バッチ一覧取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-batch",
								"label": "SmartBatch 作成"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-smart-batch-from-file",
								"label": "ファイルから SmartBatch 作成"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-batch",
								"label": "SmartBatch 詳細取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-batch",
								"label": "SmartBatch 更新"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-batch",
								"label": "SmartBatch 削除"
							},
							{
								"type": "doc",
								"id": "smart-reports/start-a-smart-batch",
								"label": "SmartBatch 開始"
							},
							{
								"type": "doc",
								"id": "smart-reports/estimate-smart-batch-cost",
								"label": "SmartBatch コスト見積もり"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-smart-batch-progress",
								"label": "SmartBatch 進捗取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/pause-a-smart-batch",
								"label": "SmartBatch 一時停止"
							},
							{
								"type": "doc",
								"id": "smart-reports/resume-a-smart-batch",
								"label": "SmartBatch 再開"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-failed-batch-rows",
								"label": "失敗行を再試行"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-batch-row-steps",
								"label": "行ステップを再試行"
							},
							{
								"type": "doc",
								"id": "smart-reports/cancel-a-smart-batch",
								"label": "SmartBatch キャンセル"
							},
							{
								"type": "doc",
								"id": "smart-reports/append-smart-batch-rows",
								"label": "SmartBatch に行を追加"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-batch-row-report",
								"label": "バッチ行レポート取得"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-configuration-batch-stats",
								"label": "バッチ構成統計取得"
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
						"label": "Check List API ガイド"
					},
					{
						"type": "doc",
						"id": "check-list/list-all-check-lists",
						"label": "チェックリスト一覧"
					},
					{
						"type": "doc",
						"id": "check-list/create-a-check-list",
						"label": "チェックリストを作成"
					},
					{
						"type": "doc",
						"id": "check-list/retrieve-a-check-list",
						"label": "チェックリストを取得"
					},
					{
						"type": "doc",
						"id": "check-list/update-a-check-list",
						"label": "チェックリストを更新"
					},
					{
						"type": "doc",
						"id": "check-list/delete-a-check-list",
						"label": "チェックリストを削除"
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
						"label": "コンソール設定ウィザード & プレイグラウンド"
					},
					{
						"type": "category",
						"label": "SDK",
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
						"label": "OAuth 2.0 / OIDC & ES256 JWKS"
					},
					{
						"type": "doc",
						"id": "access/passkeys-magic-links-mfa",
						"label": "パスキー、マジックリンク & TOTP MFA"
					},
					{
						"type": "doc",
						"id": "access/security-portal",
						"label": "ホステッドセキュリティポータル & セルフサービス API"
					},
					{
						"type": "doc",
						"id": "access/users-sessions-webhooks",
						"label": "認証ユーザー、セッション & 署名付き Webhook"
					},
					{
						"type": "doc",
						"id": "access/bot-protection-and-attack-mode",
						"label": "ボット・不正対策 & アタックモード"
					},
					{
						"type": "category",
						"label": "Step-Up 認証",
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
								"label": "Step-Up 検証方式"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/usage-mau-and-sandbox",
						"label": "MAU 計測 & サンドボックスモード"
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
						"label": "SmartEnroll API コンパニオン"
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
		"label": "生体認証 & ライブネス",
		"link": {
			"type": "doc",
			"id": "biometrics/overview"
		},
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "category",
				"label": "HumanID & 顔生体認証",
				"collapsible": true,
				"items": [
					{
						"type": "category",
						"label": "HumanID（ゼロ知識証明）",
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
						"label": "顔比較",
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
						"label": "顔検索",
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
				"label": "書類真贋判定 (CRUD)",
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
				"label": "書類スキャン & OCR",
				"collapsible": true,
				"items": [
					"ocr-engines/scan-studio",
					"ocr-engines/scan-agent",
					"ocr-engines/scan-prompt",
					{
						"type": "category",
						"label": "Scan Prompt テンプレート (CRUD)",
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
		"label": "コミュニケーション",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "communication/email-otp",
				"label": "メール OTP"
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
		"label": "本人確認",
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
				"label": "🇦🇷 アルゼンチン — 国民身分証",
				"key": "identity-argentina"
			},
			{
				"type": "doc",
				"id": "identity/argentina-extra",
				"label": "🇦🇷 アルゼンチン — 拡張本人確認"
			},
			{
				"type": "doc",
				"id": "identity/bolivia",
				"label": "🇧🇴 ボリビア国民（CI）",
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
				"label": "🇨🇦 カナダ — 運転免許（BC・オンタリオ）",
				"key": "identity-canada"
			},
			{
				"type": "doc",
				"id": "identity/chile",
				"label": "🇨🇱 チリ国民（RUN）",
				"key": "identity-chile"
			},
			{
				"type": "doc",
				"id": "identity/chile-taxpayer",
				"label": "🇨🇱 チリ — 納税者（RUT）",
				"key": "identity-chile-taxpayer"
			},
			{
				"type": "doc",
				"id": "identity/chile-validate-documents",
				"label": "🇨🇱 チリ — 身分証の有効性確認",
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
				"label": "🇨🇴 コロンビア身分証ガイド"
			},
			{
				"type": "doc",
				"id": "identity/colombia-full-id",
				"label": "🇨🇴 国民ID（拡張）"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-certificate",
				"label": "🇨🇴 選挙管理庁 有効性証明"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-citizen-by-name",
				"label": "🇨🇴 コロンビア — 氏名で市民照会 (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-cedula-barcode",
				"label": "🇨🇴 Colombia — Cédula barcode (PDF417)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-registraduria",
				"label": "🇨🇴 コロンビア — Registraduría（SCCRC）市民照会"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-serial",
				"label": "🇨🇴 コロンビア — シリアルで民事登録"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-matrimonio",
				"label": "🇨🇴 コロンビア — 婚姻民事登録"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ce",
				"label": "🇨🇴 外国人 CE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-pep-id",
				"label": "🇨🇴 PEP（特別滞在）"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ppt",
				"label": "🇨🇴 PPT（一時保護）"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
				"label": "🇨🇴 PEP 検索（AML）"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-electoral-candidates",
				"label": "コロンビア — PEP 選挙候補"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-political-parties",
				"label": "コロンビア — PEP 政党役員"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-government-structure",
				"label": "コロンビア — PEP 政府機構"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-diplomatic-corps",
				"label": "コロンビア — PEP 外交団"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-foreign-missions",
				"label": "コロンビア — PEP 在外公館"
			},
			{
				"type": "doc",
				"id": "identity/colombia-situacion-militar",
				"label": "🇨🇴 兵役状況"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-vigencia",
				"label": "🇨🇴 コロンビア — 市民証の状態"
			},
			{
				"type": "doc",
				"id": "identity/colombia-electrical-mechanical-license",
				"label": "🇨🇴 コロンビア — 電気・機械免許"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cpae-license",
				"label": "🇨🇴 コロンビア — CPAE 免許"
			},
			{
				"type": "doc",
				"id": "identity/colombia-chemical-engineering-license",
				"label": "🇨🇴 コロンビア — CPIQ 免許"
			},
			{
				"type": "doc",
				"id": "identity/colombia-sst-license",
				"label": "🇨🇴 コロンビア — SST 免許"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica",
				"label": "🇨🇷 コスタリカ国民（CCCR）",
				"key": "identity-costa-rica"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica/votacion",
				"label": "🇨🇷 コスタリカ — 投票所"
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
				"label": "🇪🇨 エクアドル国民（CCEC）",
				"key": "identity-ecuador"
			},
			{
				"type": "doc",
				"id": "identity/ecuador/votacion",
				"label": "🇪🇨 エクアドル — 投票所"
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
				"label": "🇭🇳 ホンジュラス — 投票所"
			},
			{
				"type": "doc",
				"id": "identity/mexico",
				"label": "🇲🇽 メキシコ国民",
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
				"label": "🇲🇽 メキシコ — INE 検証"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine-ocr",
				"label": "🇲🇽 メキシコ — INE OCR"
			},
			{
				"type": "doc",
				"id": "identity/mexico-cedula-profesional",
				"label": "🇲🇽 メキシコ — 専門免許"
			},
			{
				"type": "doc",
				"id": "identity/mexico-siged-certificado",
				"label": "🇲🇽 メキシコ — 学業証明書（folio）"
			},
			{
				"type": "doc",
				"id": "identity/panama",
				"label": "🇵🇦 パナマ国民（CCPA）",
				"key": "identity-panama"
			},
			{
				"type": "doc",
				"id": "identity/panama-lawyer-idoneidad",
				"label": "🇵🇦 パナマ — 弁護士の適格"
			},
			{
				"type": "doc",
				"id": "identity/panama-jtia-license",
				"label": "🇵🇦 パナマ — JTIA 免許"
			},
			{
				"type": "doc",
				"id": "identity/paraguay",
				"label": "🇵🇾 パラグアイ国民（CIC）",
				"key": "identity-paraguay"
			},
			{
				"type": "doc",
				"id": "identity/peru",
				"label": "🇵🇪 ペルー国民（DNI）",
				"key": "identity-peru"
			},
			{
				"type": "doc",
				"id": "identity/peru-foreigner-id",
				"label": "🇵🇪 ペルー外国人CE"
			},
			{
				"type": "doc",
				"id": "identity/peru-full-id",
				"label": "🇵🇪 ペルーDNI（拡張）"
			},
			{
				"type": "doc",
				"id": "identity/peru-renacyt",
				"label": "🇵🇪 ペルー — RENACYT と学位"
			},
			{
				"type": "doc",
				"id": "identity/spain-citizen",
				"label": "🇪🇸 スペイン国民"
			},
			{
				"type": "doc",
				"id": "identity/united-states",
				"label": "🇺🇸 アメリカ — SSN",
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
				"label": "🇻🇪 ベネズエラ国民（CCVE）"
			},
			{
				"type": "doc",
				"id": "identity/venezuela-foreigner-id",
				"label": "🇻🇪 ベネズエラ — 外国人身分証（CEVE）"
			},
			{
				"type": "doc",
				"id": "identity/australia-citizen",
				"label": "🇦🇺 オーストラリア — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/czechia-citizen",
				"label": "🇨🇿 チェコ — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/denmark-citizen",
				"label": "🇩🇰 デンマーク — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/estonia-citizen",
				"label": "🇪🇪 エストニア — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/france-citizen",
				"label": "🇫🇷 フランス — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/norway-citizen",
				"label": "🇳🇴 ノルウェー — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/poland-citizen",
				"label": "🇵🇱 ポーランド — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/romania-citizen",
				"label": "🇷🇴 ルーマニア — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/slovakia-citizen",
				"label": "🇸🇰 スロバキア — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/united-states-citizen",
				"label": "🇺🇸 米国 — 個人・個人事業主"
			},
			{
				"type": "doc",
				"id": "identity/latam-education-score",
				"label": "LATAM — 教育スコア"
			},
			{
				"type": "doc",
				"id": "identity/identity-ip-lookup",
				"label": "🌐 IP ジオロケーション",
				"key": "identity-ip-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-lookup",
				"label": "🌐 電話番号照会",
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
		"label": "法人確認",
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
				"label": "🇦🇷 アルゼンチン — 法人検証",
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
				"label": "🇨🇦 カナダ法人検証",
				"key": "business-canada"
			},
			{
				"type": "doc",
				"id": "business-validation/chilean",
				"label": "🇨🇱 チリ — 企業（RUT）"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-dian-verification",
				"label": "🇨🇴 コロンビア — DIAN 税務確認"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-fictitious-suppliers",
				"label": "🇨🇴 コロンビア — 架空供給者"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-siis",
				"label": "🇨🇴 コロンビア — SIIS"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-financial-insolvency",
				"label": "🇨🇴 コロンビア — 金融の和議"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-solidarity-sanctions",
				"label": "🇨🇴 コロンビア — 連帯制裁"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-legal-invoicer-verification",
				"label": "🇨🇴 コロンビア — DIAN 法定請求者"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-colombia-rues-v3",
				"label": "🇨🇴 コロンビア — RUES 企業照会 (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/rues-complete-v3",
				"label": "🇨🇴 コロンビア — RUES 企業フル"
			},
			{
				"type": "doc",
				"id": "business-validation/costa-rica",
				"label": "🇨🇷 コスタリカ法人（NITE）",
				"key": "business-costa-rica"
			},
			{
				"type": "doc",
				"id": "business-validation/ecuador",
				"label": "🇪🇨 エクアドル法人（RUCEC）",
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
				"label": "🇲🇽 メキシコ法人検証",
				"key": "business-mexico"
			},
			{
				"type": "doc",
				"id": "business-validation/panama",
				"label": "🇵🇦 パナマ企業（RUC）",
				"key": "business-panama"
			},
			{
				"type": "doc",
				"id": "business-validation/paraguay",
				"label": "🇵🇾 パラグアイ企業（RUC）",
				"key": "business-paraguay"
			},
			{
				"type": "doc",
				"id": "business-validation/peru",
				"label": "🇵🇪 ペルー企業（RUC）",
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
				"label": "🇺🇸 アメリカ法人（SEC EDGAR）",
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
				"label": "🇦🇺 オーストラリア — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-belgium-company-lookup",
				"label": "🇧🇪 ベルギー — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-czechia-company-lookup",
				"label": "🇨🇿 チェコ — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-denmark-company-lookup",
				"label": "🇩🇰 デンマーク — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-dominican-republic-company-lookup",
				"label": "🇩🇴 ドミニカ共和国 — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-estonia-company-lookup",
				"label": "🇪🇪 エストニア — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-finland-company-lookup",
				"label": "🇫🇮 フィンランド — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-israel-company-lookup",
				"label": "🇮🇱 イスラエル — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-japan-company-lookup",
				"label": "🇯🇵 日本 — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-latvia-company-lookup",
				"label": "🇱🇻 ラトビア — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-new-zealand-company-lookup",
				"label": "🇳🇿 ニュージーランド — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-norway-company-lookup",
				"label": "🇳🇴 ノルウェー — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-poland-company-lookup",
				"label": "🇵🇱 ポーランド — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-portugal-company-lookup",
				"label": "🇵🇹 ポルトガル — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-puerto-rico-company-lookup",
				"label": "🇵🇷 プエルトリコ — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-romania-company-lookup",
				"label": "🇷🇴 ルーマニア — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-singapore-company-lookup",
				"label": "🇸🇬 シンガポール — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-slovakia-company-lookup",
				"label": "🇸🇰 スロバキア — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-switzerland-company-lookup",
				"label": "🇨🇭 スイス — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-taiwan-company-lookup",
				"label": "🇹🇼 台湾 — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-trinidad-and-tobago-company-lookup",
				"label": "🇹🇹 トリニダード・トバゴ — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uruguay-company-lookup",
				"label": "🇺🇾 ウルグアイ — 法人登記"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-venezuela-company-lookup",
				"label": "🇻🇪 ベネズエラ — 法人登記"
			}
		]
	},
	{
		"type": "category",
		"label": "車両検証",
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
						"label": "概要",
						"key": "vehicle-argentina-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
						"label": "車両 v3"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
						"label": "ブエノスアイレス - 交通違反"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
						"label": "ブエノスアイレス - 技術検査"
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
				"label": "🇧🇴 ボリビア — 車両情報",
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
				"label": "🇨🇱 チリ — 車両（ナンバー）",
				"key": "vehicle-chile"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
				"label": "🇨🇱 チリ — 公共交通車両",
				"key": "vehicle-chile-transport-vehicle"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
				"label": "🇨🇱 チリ — 車両技術検査",
				"key": "vehicle-chile-vehicle-technical-review"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
				"label": "🇨🇱 チリ — 車両 SOAP",
				"key": "vehicle-chile-vehicle-soap"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
				"label": "🇨🇱 チリ — 車両 SOAP（番号のみ）",
				"key": "vehicle-chile-vehicle-soap-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
				"label": "🇨🇱 チリ — 盗難車両",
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
						"label": "🇨🇴 ボゴタ — 車両税"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
						"label": "🇨🇴 ボゴタ — 車両反則金"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
						"label": "🇨🇴 メデジン - 交通違反"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
						"label": "🇨🇴 ボゴタ — 交通事故履歴"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
						"label": "🇨🇴 ボゴタ — ピコ・イ・プラカ"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
						"label": "🇨🇴 ボゴタ — タクシー（プレート）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
						"label": "🇨🇴 ボゴタ - タクシー（管理カード）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
						"label": "🇨🇴 Fasecolda — ナンバー別車両価格"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
						"label": "🇨🇴 Fasecolda — コード別車両価格"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
						"label": "🇨🇴 Fasecolda — 保険請求履歴"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
						"label": "🇨🇴 RUNT — 車両（ナンバー・詳細）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
						"label": "🇨🇴 RUNT — ナンバーのみの車両"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
						"label": "🇨🇴 SIBGA — 商業評価額"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
						"label": "🇨🇴 RUNT — 車両（ナンバー・簡易）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
						"label": "🇨🇴 RUNT — 車両(基本)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
						"label": "🇨🇴 RUNT — ナンバー別所有者"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
						"label": "🇨🇴 RUNT — VIN"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
						"label": "RUNT - SOAT and RTM"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
						"label": "🇨🇴 SIMIT - 反則金"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
						"label": "🇨🇴 SIMIT - 違反切符詳細"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
						"label": "🇨🇴 SIMIT - 分割払い合意"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
						"label": "🇨🇴 SIMIT - 決議"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
						"label": "🇨🇴 SIMIT — 免許停止"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
						"label": "🇨🇴 SIMIT - 身分証明書による一般照会"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
						"label": "🇨🇴 SIMIT - ナンバープレートによる一般照会"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
						"label": "🇨🇴 SISCONMP — 運送検証"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica",
				"label": "🇨🇷 コスタリカ — 車両（ナンバー）",
				"key": "vehicle-costa-rica"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica/traffic-infractions",
				"label": "🇨🇷 コスタリカ — 交通違反"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/canada/ontario-plate",
				"label": "🇨🇦 カナダ — オンタリオ ナンバー有効期限",
				"key": "vehicle-canada-ontario-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador",
				"label": "🇪🇨 エクアドル — 車両罰金",
				"key": "vehicle-ecuador"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador/vehicle-by-plate-v3",
				"label": "🇪🇨 エクアドル — ナンバー車両 v3"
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
				"label": "🇵🇾 パラグアイ — 車両情報",
				"key": "vehicle-paraguay"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/spain",
				"label": "🇪🇸 スペイン",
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
						"label": "🇵🇪 ペルー — 車両",
						"key": "vehicle-peru-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-information",
						"label": "🇵🇪 ペルー — 車両（ナンバー）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-v3",
						"label": "🇵🇪 ペルー — 車両（ナンバー v3）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-insurance",
						"label": "🇵🇪 ペルー — SOAT保険"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-setare-arequipa",
						"label": "🇵🇪 ペルー — SETARE アレキパ許可"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-citv",
						"label": "🇵🇪 ペルー — 車両技術検査 (CITV)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-sat-captura",
						"label": "🇵🇪 ペルー — 車両差押命令（SATリマ）"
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
						"label": "車両（VIN）",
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
		"label": "運転免許",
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
				"label": "🇨🇴 コロンビア — RUNT 運転免許 (Premium)"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
				"label": "🇨🇴 コロンビア — RUNT 運転免許 (Basic)"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license",
				"label": "🇨🇱 チリ — 運転免許"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license-block",
				"label": "🇨🇱 チリ — 運転免許停止・失効登録簿 (Registro Civil)"
			},
			{
				"type": "doc",
				"id": "driver-validation/peru-driver-license",
				"label": "🇵🇪 ペルー — 運転免許"
			},
			{
				"type": "doc",
				"id": "driver-validation/florida-driver-license",
				"label": "🇺🇸 フロリダ州 — 運転免許"
			},
			{
				"type": "doc",
				"id": "driver-validation/kansas-driver-license",
				"label": "🇺🇸 カンザス州 — 運転免許"
			},
			{
				"type": "doc",
				"id": "driver-validation/ontario-driver-license",
				"label": "🇨🇦 オンタリオ — 運転免許"
			}
		]
	},
	{
		"type": "category",
		"label": "背景調査",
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
				"label": "🇧🇷 ブラジル",
				"key": "background-check-brazil"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-certificate-verify",
				"label": "🇦🇷 犯罪歴証明"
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
				"label": "🇺🇸 パスポート・米国入出国"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-public-contracts",
				"label": "🇨🇴 公共契約"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-record-check",
				"label": "🇨🇴 警察記録照会"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures",
				"label": "🇨🇴 RNMC 是正措置"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures-premium",
				"label": "🇨🇴 Colombia - Police RNMC premium"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-comptroller-certificate",
				"label": "🇨🇴 会計検査院証明"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-disciplinary-records-attorneys-office",
				"label": "🇨🇴 懲戒記録"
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
				"label": "🇧🇪 ベルギー — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/bolivia-politically-exposed-persons",
				"label": "🇧🇴 ボリビア — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/belarus-politically-exposed-persons",
				"label": "🇧🇾 ベラルーシ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/canada-politically-exposed-persons",
				"label": "🇨🇦 カナダ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/costa-rica-politically-exposed-persons",
				"label": "🇨🇷 コスタリカ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/cuba-politically-exposed-persons",
				"label": "🇨🇺 キューバ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/germany-politically-exposed-persons",
				"label": "🇩🇪 ドイツ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/ecuador-politically-exposed-persons",
				"label": "🇪🇨 エクアドル — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/estonia-politically-exposed-persons",
				"label": "🇪🇪 エストニア — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/spain-politically-exposed-persons",
				"label": "🇪🇸 スペイン — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/finland-politically-exposed-persons",
				"label": "🇫🇮 フィンランド — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/france-politically-exposed-persons",
				"label": "🇫🇷 フランス — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/guatemala-politically-exposed-persons",
				"label": "🇬🇹 グアテマラ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/honduras-politically-exposed-persons",
				"label": "🇭🇳 ホンジュラス — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/iceland-politically-exposed-persons",
				"label": "🇮🇸 アイスランド — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/lithuania-politically-exposed-persons",
				"label": "🇱🇹 リトアニア — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/latvia-politically-exposed-persons",
				"label": "🇱🇻 ラトビア — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/mexico-politically-exposed-persons",
				"label": "🇲🇽 メキシコ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/nicaragua-politically-exposed-persons",
				"label": "🇳🇮 ニカラグア — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/netherlands-politically-exposed-persons",
				"label": "🇳🇱 オランダ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/norway-politically-exposed-persons",
				"label": "🇳🇴 ノルウェー — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/poland-politically-exposed-persons",
				"label": "🇵🇱 ポーランド — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/paraguay-politically-exposed-persons",
				"label": "🇵🇾 パラグアイ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/sweden-politically-exposed-persons",
				"label": "🇸🇪 スウェーデン — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/el-salvador-politically-exposed-persons",
				"label": "🇸🇻 エルサルバドル — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/uruguay-politically-exposed-persons",
				"label": "🇺🇾 ウルグアイ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/venezuela-politically-exposed-persons",
				"label": "🇻🇪 ベネズエラ — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/world-politically-exposed-persons",
				"label": "🌐 グローバル — PEP"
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
				"label": "ウォッチリストと制裁",
				"collapsible": true,
				"collapsed": true,
				"key": "watchlists-101-en-0",
				"items": [
					{
						"type": "category",
						"label": "米国",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-us",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/anti-kleptocracy-visa",
								"label": "🇺🇸 反腐敗・人権査証制限",
								"key": "watchlist-en-0-anti-kleptocracy-visa"
							},
							{
								"type": "doc",
								"id": "background-check/international/cbp-wro",
								"label": "🇺🇸 CBPの留置命令と認定",
								"key": "watchlist-en-0-cbp-wro"
							},
							{
								"type": "doc",
								"id": "background-check/international/fincen-special-measures",
								"label": "🇺🇸 FinCENの311条および9714条特別措置",
								"key": "watchlist-en-0-fincen-special-measures"
							},
							{
								"type": "doc",
								"id": "background-check/international/cuba-restricted",
								"label": "🇺🇸 国務省キューバ制限リスト",
								"key": "watchlist-en-0-cuba-restricted"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-aeca-debarments",
								"label": "🇺🇸 米国DDTCのAECAデバーメント",
								"key": "watchlist-en-0-ddtc-aeca-debarments"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-penalties",
								"label": "🇺🇸 米国DDTCの制裁金と監督合意",
								"key": "watchlist-en-0-ddtc-penalties"
							},
							{
								"type": "doc",
								"id": "background-check/international/dod-chinese-military-companies",
								"label": "🇺🇸 米国国防総省の中国軍事企業",
								"key": "watchlist-en-0-dod-chinese-military-companies"
							},
							{
								"type": "doc",
								"id": "background-check/international/fcc-covered-list",
								"label": "🇺🇸 米国FCCカバードリスト",
								"key": "watchlist-en-0-fcc-covered-list"
							},
							{
								"type": "doc",
								"id": "background-check/international/fdic-failed-banks",
								"label": "🇺🇸 米国FDICの破綻銀行",
								"key": "watchlist-en-0-fdic-failed-banks"
							},
							{
								"type": "doc",
								"id": "background-check/international/fed-reserve-actions",
								"label": "🇺🇸 米国連邦準備制度の執行措置",
								"key": "watchlist-en-0-fed-reserve-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/finra-actions",
								"label": "🇺🇸 米国FINRAの執行措置",
								"key": "watchlist-en-0-finra-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ice-most-wanted",
								"label": "🇺🇸 米国ICEの最重要手配者",
								"key": "watchlist-en-0-ice-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/occ-actions",
								"label": "🇺🇸 米国OCCの執行措置",
								"key": "watchlist-en-0-occ-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bis-antiboycott-requesters",
								"label": "🇺🇸 米国反ボイコット遵守局の要請者リスト",
								"key": "watchlist-en-0-bis-antiboycott-requesters"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-exclusions",
								"label": "🇺🇸 米国SAMの調達排除",
								"key": "watchlist-en-0-sam-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-special-exclusions",
								"label": "🇺🇸 米国の特別法定排除",
								"key": "watchlist-en-0-sam-special-exclusions"
							}
						]
					},
					{
						"type": "category",
						"label": "欧州連合",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-eu",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/eu-travel-bans",
								"label": "🇪🇺 EU統合渡航禁止",
								"key": "watchlist-en-0-eu-travel-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-council-sanctions",
								"label": "🇪🇺 EU理事会官報の制裁対象",
								"key": "watchlist-en-0-eu-council-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-sanctions",
								"label": "🇪🇺 EU ESMAの制裁",
								"key": "watchlist-en-0-esma-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-suspensions",
								"label": "🇪🇺 EU ESMAの取引停止と上場廃止",
								"key": "watchlist-en-0-esma-suspensions"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-sanctions-map",
								"label": "🇪🇺 EU制裁マップ",
								"key": "watchlist-en-0-eu-sanctions-map"
							}
						]
					},
					{
						"type": "category",
						"label": "国際",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-international",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/argentina-repet",
								"label": "🇦🇷 アルゼンチンRePET制裁",
								"key": "watchlist-en-0-argentina-repet"
							},
							{
								"type": "doc",
								"id": "background-check/international/australia-sanctions",
								"label": "🇦🇺 オーストラリア制裁統合リスト",
								"key": "watchlist-en-0-australia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/austria-sanctions",
								"label": "🇦🇹 オーストリア国立銀行のテロ資金供与制限",
								"key": "watchlist-en-0-austria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/azerbaijan-fms-sanctions",
								"label": "🇦🇿 アゼルバイジャン国内リスト",
								"key": "watchlist-en-0-azerbaijan-fms-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/belgium-sanctions",
								"label": "🇧🇪 ベルギーの金融制裁",
								"key": "watchlist-en-0-belgium-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bulgaria-sanctions",
								"label": "🇧🇬 ブルガリアの関心対象者",
								"key": "watchlist-en-0-bulgaria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-autonomous-sanctions",
								"label": "🇨🇦 カナダ自主制裁統合リスト",
								"key": "watchlist-en-0-canada-autonomous-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-facfoa",
								"label": "🇨🇦 カナダ腐敗外国公務員資産凍結法",
								"key": "watchlist-en-0-canada-facfoa"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-terrorist-entities",
								"label": "🇨🇦 カナダのテロ団体指定",
								"key": "watchlist-en-0-canada-terrorist-entities"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-nro",
								"label": "🇨🇦 カナダの指定研究機関",
								"key": "watchlist-en-0-canada-nro"
							},
							{
								"type": "doc",
								"id": "background-check/international/china-sanctions",
								"label": "🇨🇳 中国制裁リサーチ",
								"key": "watchlist-en-0-china-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/czech-sanctions",
								"label": "🇨🇿 チェコの国家制裁",
								"key": "watchlist-en-0-czech-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/egypt-terrorists",
								"label": "🇪🇬 エジプト国内テロリスト",
								"key": "watchlist-en-0-egypt-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/estonia-sanctions",
								"label": "🇪🇪 エストニア国際制裁法リスト",
								"key": "watchlist-en-0-estonia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-blacklist",
								"label": "🇫🇷 フランスAMFの違法金融サービスリスト",
								"key": "watchlist-en-0-france-amf-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-sanctions",
								"label": "🇫🇷 フランスAMFの規制上の制裁",
								"key": "watchlist-en-0-france-amf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-gels-avoirs",
								"label": "🇫🇷 フランス国家資産凍結名簿",
								"key": "watchlist-en-0-france-gels-avoirs"
							},
							{
								"type": "doc",
								"id": "background-check/international/georgia-otkhozoria-tatunashvili",
								"label": "🇬🇪 ジョージアのオトホゾリア＝タトゥナシヴィリ・リスト",
								"key": "watchlist-en-0-georgia-otkhozoria-tatunashvili"
							},
							{
								"type": "doc",
								"id": "background-check/international/bka-wanted",
								"label": "🇩🇪 ドイツBKAの手配逃亡者",
								"key": "watchlist-en-0-bka-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/guernsey-gfsc-prohibitions",
								"label": "🇬🇬 ガーンジーFSCの禁止と欠格取締役",
								"key": "watchlist-en-0-guernsey-gfsc-prohibitions"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-nse-debarred",
								"label": "🇮🇳 インドNSEの排除対象",
								"key": "watchlist-en-0-india-nse-debarred"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-mha-banned",
								"label": "🇮🇳 インド内務省の禁止団体",
								"key": "watchlist-en-0-india-mha-banned"
							},
							{
								"type": "doc",
								"id": "background-check/international/indonesia-dttot",
								"label": "🇮🇩 インドネシアテロ容疑者リスト（DTTOT）",
								"key": "watchlist-en-0-indonesia-dttot"
							},
							{
								"type": "doc",
								"id": "background-check/international/iran-mfa-sanctions",
								"label": "🇮🇷 イラン制裁リスト",
								"key": "watchlist-en-0-iran-mfa-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ireland-unlawful-organisations",
								"label": "🇮🇪 アイルランド不法組織抑圧命令",
								"key": "watchlist-en-0-ireland-unlawful-organisations"
							},
							{
								"type": "doc",
								"id": "background-check/international/isle-of-man-disqualified",
								"label": "🇮🇲 マン島FSAの欠格取締役",
								"key": "watchlist-en-0-isle-of-man-disqualified"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-crypto-seizures",
								"label": "🇮🇱 イスラエルの制裁対象暗号資産ウォレット",
								"key": "watchlist-en-0-israel-crypto-seizures"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-mod-terrorists",
								"label": "🇮🇱 イスラエルのテロ組織と未承認団体",
								"key": "watchlist-en-0-israel-mod-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-nbctf-wmd",
								"label": "🇮🇱 イスラエルの大量破壊兵器拡散・資金供与指定",
								"key": "watchlist-en-0-israel-nbctf-wmd"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-mof-sanctions",
								"label": "🇯🇵 日本の経済制裁と対象者リスト",
								"key": "watchlist-en-0-japan-mof-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-meti-end-user",
								"label": "🇯🇵 日本METIエンドユーザーリスト",
								"key": "watchlist-en-0-japan-meti-end-user"
							},
							{
								"type": "doc",
								"id": "background-check/international/kazakhstan-afm-sanctions",
								"label": "🇰🇿 カザフスタンのテロ・テロ資金供与リスト",
								"key": "watchlist-en-0-kazakhstan-afm-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/kyrgyzstan-sfis-sanctions",
								"label": "🇰🇬 キルギス国家リスト",
								"key": "watchlist-en-0-kyrgyzstan-sfis-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-fiu-sanctions",
								"label": "🇱🇻 ラトビアFIUの制裁",
								"key": "watchlist-en-0-latvia-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-magnitsky",
								"label": "🇱🇻 ラトビア・マグニツキー法制裁リスト",
								"key": "watchlist-en-0-latvia-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-magnitsky",
								"label": "🇱🇹 リトアニア指定者 – マグニツキー改正",
								"key": "watchlist-en-0-lithuania-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lb-blacklist",
								"label": "🇱🇹 リトアニアの違法金融サービス",
								"key": "watchlist-en-0-lithuania-lb-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lpt-blocklist",
								"label": "🇱🇹 リトアニアの違法賭博事業者",
								"key": "watchlist-en-0-lithuania-lpt-blocklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-sanctions",
								"label": "🇱🇹 リトアニアの国際制裁",
								"key": "watchlist-en-0-lithuania-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/luxembourg-cssf-sanctions",
								"label": "🇱🇺 ルクセンブルクの行政制裁",
								"key": "watchlist-en-0-luxembourg-cssf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-bnm-fca",
								"label": "🇲🇾 マレーシア金融消費者警告リスト",
								"key": "watchlist-en-0-malaysia-bnm-fca"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-moha-sanctions",
								"label": "🇲🇾 マレーシア内務省制裁リスト",
								"key": "watchlist-en-0-malaysia-moha-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-aob",
								"label": "🇲🇾 マレーシア証券委員会AOBの執行",
								"key": "watchlist-en-0-malaysia-sc-aob"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-investor-alert",
								"label": "🇲🇾 マレーシア証券委員会の投資家警告リスト",
								"key": "watchlist-en-0-malaysia-sc-investor-alert"
							},
							{
								"type": "doc",
								"id": "background-check/international/moldova-sanctions",
								"label": "🇲🇩 モルドバの制裁 – テロと大量破壊兵器",
								"key": "watchlist-en-0-moldova-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/monaco-gel-fonds",
								"label": "🇲🇨 モナコ国家資金凍結リスト",
								"key": "watchlist-en-0-monaco-gel-fonds"
							},
							{
								"type": "doc",
								"id": "background-check/international/nepal-fiu-sanctions",
								"label": "🇳🇵 ネパールの禁止対象者または集団",
								"key": "watchlist-en-0-nepal-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/netherlands-terrorist-sanctions",
								"label": "🇳🇱 オランダ国家テロ制裁リスト",
								"key": "watchlist-en-0-netherlands-terrorist-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/politie-opsporingslijst",
								"label": "🇳🇱 オランダ警察の全国捜査リスト",
								"key": "watchlist-en-0-politie-opsporingslijst"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-terrorists",
								"label": "🇳🇿 ニュージーランドの指定テロ団体",
								"key": "watchlist-en-0-new-zealand-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-russia-sanctions",
								"label": "🇳🇿 ニュージーランドの対ロシア制裁",
								"key": "watchlist-en-0-new-zealand-russia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/nigeria-sanctions",
								"label": "🇳🇬 ナイジェリア制裁リスト",
								"key": "watchlist-en-0-nigeria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/norges-bank-exclusions",
								"label": "🇳🇴 ノルウェー銀行の観察と除外",
								"key": "watchlist-en-0-norges-bank-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ohchr-settlements",
								"label": "🇺🇳 OHCHRのヨルダン川西岸入植地関連企業",
								"key": "watchlist-en-0-ohchr-settlements"
							},
							{
								"type": "doc",
								"id": "background-check/international/pakistan-nacta-proscribed",
								"label": "🇵🇰 パキスタンNACTAの禁止対象者",
								"key": "watchlist-en-0-pakistan-nacta-proscribed"
							},
							{
								"type": "doc",
								"id": "background-check/international/palestine-pma-freezing",
								"label": "🇵🇸 パレスチナ通貨庁の現地凍結リスト",
								"key": "watchlist-en-0-palestine-pma-freezing"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-procor-wanted",
								"label": "🇵🇭 フィリピン最重要手配 – コルディリェラ地域",
								"key": "watchlist-en-0-philippines-procor-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-sec-advisories",
								"label": "🇵🇭 フィリピンSECの警告",
								"key": "watchlist-en-0-philippines-sec-advisories"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-mswia-sanctions",
								"label": "🇵🇱 制裁対象のポーランド個人・団体リスト",
								"key": "watchlist-en-0-poland-mswia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-giif-sanctions",
								"label": "🇵🇱 ポーランドの制裁 – 資金洗浄とテロ資金供与",
								"key": "watchlist-en-0-poland-giif-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/qatar-natc-sanctions",
								"label": "🇶🇦 カタール制裁対象者の統一記録",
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
								"label": "🇷🇸 セルビア国内指定者リスト",
								"key": "watchlist-en-0-serbia-apml-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/singapore-mas-sanctions",
								"label": "🇸🇬 シンガポールの対象を特定した金融制裁",
								"key": "watchlist-en-0-singapore-mas-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-fic-tfs",
								"label": "🇿🇦 南アフリカの対象を特定した金融制裁",
								"key": "watchlist-en-0-south-africa-fic-tfs"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-wanted",
								"label": "🇿🇦 南アフリカの手配者",
								"key": "watchlist-en-0-south-africa-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/spain-police-wanted",
								"label": "🇪🇸 スペイン国家警察の最重要手配リスト",
								"key": "watchlist-en-0-spain-police-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-rulings",
								"label": "🇨🇭 スイスFINMAの最終裁定",
								"key": "watchlist-en-0-switzerland-finma-rulings"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-warning",
								"label": "🇨🇭 スイスFINMA警告リスト",
								"key": "watchlist-en-0-switzerland-finma-warning"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-seco-sanctions",
								"label": "🇨🇭 スイスSECOの制裁と禁輸",
								"key": "watchlist-en-0-switzerland-seco-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/thailand-amlo-sanctions",
								"label": "🇹🇭 タイの指定者リスト",
								"key": "watchlist-en-0-thailand-amlo-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-masak-sanctions",
								"label": "🇹🇷 トルコ資産凍結制裁リスト（MASAK）",
								"key": "watchlist-en-0-turkey-masak-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-terror-wanted",
								"label": "🇹🇷 トルコ内務省のテロリスト手配リスト",
								"key": "watchlist-en-0-turkey-terror-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-disqualified-directors",
								"label": "🇬🇧 英国Companies Houseの欠格取締役",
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
								"label": "🇬🇧 英国NCAの最重要手配",
								"key": "watchlist-en-0-nca-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-proscribed-terrorists",
								"label": "🇬🇧 英国の禁止テロ集団または組織",
								"key": "watchlist-en-0-uk-proscribed-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-nsdc-sanctions",
								"label": "🇺🇦 ウクライナNSDC国家制裁登録",
								"key": "watchlist-en-0-ukraine-nsdc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-sfms-blacklist",
								"label": "🇺🇦 ウクライナSFMSブラックリスト",
								"key": "watchlist-en-0-ukraine-sfms-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/uae-local-terrorists",
								"label": "🇦🇪 アラブ首長国連邦の現地テロリスト",
								"key": "watchlist-en-0-uae-local-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-bcb-disqualified",
								"label": "ウォッチリスト — ブラジル BCB 欠格"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-tcu-disqualified",
								"label": "ウォッチリスト — ブラジル TCU 公職欠格"
							},
							{
								"type": "doc",
								"id": "background-check/international/fbi-lazarus-crypto-wallets",
								"label": "ウォッチリスト — FBI Lazarus 暗号ウォレット"
							},
							{
								"type": "doc",
								"id": "background-check/international/ransomwhere-crypto-addresses",
								"label": "ウォッチリスト — ransomwhe.re のランサムウェア住所"
							}
						]
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "選挙記録",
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
				"label": "🇨🇴 コロンビア — 投票場所（Registraduría）"
			},
			{
				"type": "doc",
				"id": "legal/epic-eci",
				"label": "🇮🇳 インド — EPIC（Voter ID）氏名照会"
			},
			{
				"type": "doc",
				"id": "legal/voting-eci-epic",
				"label": "🇮🇳 インド — EPIC 投票所・投票場所"
			}
		]
	},
	{
		"type": "category",
		"label": "医療",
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
				"label": "🇦🇷 アルゼンチン — 医療従事者 (SISA)"
			},
			{
				"type": "doc",
				"id": "identity/brazil-medical-professional",
				"label": "🇧🇷 ブラジル — 医師 (CRM)"
			},
			{
				"type": "doc",
				"id": "identity/chile-health-worker",
				"label": "🇨🇱 チリ — 医療従事者 (RNPI)"
			},
			{
				"type": "doc",
				"id": "legal/health",
				"label": "🇨🇴 コロンビア — 医療 API"
			},
			{
				"type": "doc",
				"id": "legal/colombia-rethus",
				"label": "🇨🇴 コロンビア — RETHUS"
			},
			{
				"type": "doc",
				"id": "legal/colombia-adres",
				"label": "🇨🇴 コロンビア — ADRES"
			},
			{
				"type": "doc",
				"id": "legal/verify-colombian-affiliations",
				"label": "🇨🇴 コロンビア — 医療・社会保障"
			},
			{
				"type": "doc",
				"id": "identity/mexico-health-worker",
				"label": "🇲🇽 メキシコ — 医療従事者の免許"
			},
			{
				"type": "doc",
				"id": "identity/panama-health-worker",
				"label": "🇵🇦 パナマ — 医療従事者 (MINSA)"
			},
			{
				"type": "doc",
				"id": "background-check/international/health-exclusions",
				"label": "🌐 HHS OIG 医療除外リスト (LEIE)"
			}
		]
	},
	{
		"type": "category",
		"label": "法的検証",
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
				"label": "🇨🇴 コロンビア — 書類で COPNIA 照会"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia-license",
				"label": "🇨🇴 コロンビア — 登録番号で COPNIA 照会"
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
		"label": "リソース",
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
				"label": "プロジェクト",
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
				"label": "プロジェクトフロー",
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
				"label": "アプリログイン",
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
				"label": "アプリ登録",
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
				"label": "クレジット",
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
				"label": "メール認証",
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
				"label": "電話認証",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/phone-validations/phone-validations",
						"label": "電話番号認証"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/the-phone-validation-object",
						"label": "電話番号認証オブジェクト"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-manual-phone-validation",
						"label": "手動の電話番号認証を作成"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-phone-validation",
						"label": "電話番号認証を作成"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/retrieve-a-phone-validation",
						"label": "電話番号認証を取得"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/list-all-phone-validations",
						"label": "すべての電話番号認証を一覧取得"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/validate-a-phone-validation",
						"label": "電話番号認証を検証"
					},
					{
						"type": "doc",
						"id": "phone-validations/sms-and-whatsapp-prices",
						"label": "SMS & WhatsApp 料金"
					}
				]
			},
			{
				"type": "category",
				"label": "サポートチケット",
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
				"label": "コストセンター",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/cost-centers/cost-centers",
						"label": "コストセンター"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/the-cost-center-object",
						"label": "コストセンターオブジェクト"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/create-a-cost-center",
						"label": "コストセンターを作成する"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/retrieve-a-cost-center",
						"label": "コストセンターを取得する"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/list-all-cost-centers",
						"label": "コストセンターを一覧する"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/update-a-cost-center",
						"label": "コストセンターを更新する"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/delete-a-cost-center",
						"label": "コストセンターを無効にする"
					}
				]
			},
			{
				"type": "category",
				"label": "チームとアクセス管理",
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
				"label": "Webhook",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/webhooks/webhooks",
						"label": "Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-integration",
						"label": "Webhook 連携"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-enroll-kyc-webhooks",
						"label": "Smart Enroll (KYC) Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-fleet-webhooks",
						"label": "SmartFleet Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-reports-webhooks",
						"label": "SmartReports Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/reports-b2c-webhooks",
						"label": "Reports B2C Webhook"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/supported-events",
						"label": "対応イベント一覧"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/the-webhook-object",
						"label": "Webhook オブジェクト"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/create-a-webhook",
						"label": "Webhook 作成"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/retrieve-a-webhook",
						"label": "Webhook 取得"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/list-all-webhooks",
						"label": "すべての Webhook を一覧取得"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/update-a-webhook",
						"label": "Webhook 更新"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/delete-a-webhook",
						"label": "Webhook 削除"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/test-a-webhook",
						"label": "Webhook テスト"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/rotate-webhook-secret",
						"label": "Webhook シークレットローテーション"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-events",
						"label": "Webhook イベントと再送"
					},
					webhookEventsSidebar.ja
				]
			},
			{
				"type": "category",
				"label": "データ保持と消去",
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
				"label": "プライバシーポリシー"
			},
			{
				"type": "doc",
				"id": "legal/terms-and-conditions",
				"label": "利用規約"
			},
			{
				"type": "doc",
				"id": "legal/service-level-agreement",
				"label": "サービスレベル契約"
			},
			{
				"type": "doc",
				"id": "legal/billing-policy",
				"label": "クレジット請求・消費ポリシー"
			},
			{
				"type": "doc",
				"id": "legal/verifik-for-enterprises-hub-eng",
				"label": "Verifik for Enterprises HUB"
			},
			{
				"type": "doc",
				"id": "legal/smartcheck-terms-and-conditions-of-use",
				"label": "SmartCheck利用規約"
			}
		]
	},
	{
		"type": "category",
		"label": "ロードマップ",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "roadmap/roadmap-2026",
				"label": "2026 ロードマップ"
			}
		]
	},
	{
		"type": "category",
		"label": "リファレンス",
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
