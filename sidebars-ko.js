// @ts-check
/** KO docs; unified with sidebars.js (Biometrics & Liveness CRUD + developer hubs). */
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
		"label": "홈"
	},
	{
		"type": "doc",
		"id": "api-reference/overview",
		"label": "API 레퍼런스"
	},
	{
		"type": "doc",
		"id": "ai/mcp",
		"label": "AI 및 MCP"
	},
	{
		"type": "doc",
		"id": "ai/skills",
		"label": "에이전트 스킬"
	},
	{
		"type": "doc",
		"id": "demos/index",
		"label": "인터랙티브 데모"
	},
	{
		"type": "doc",
		"id": "sdks/index",
		"label": "SDK 및 라이브러리"
	},
	{
		"type": "doc",
		"id": "changelog/index",
		"label": "변경 로그"
	},
	{
		"type": "category",
		"label": "인증",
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
		"label": "클라이언트",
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
				"label": "데이터 보존"
			}
		]
	},
	{
		"type": "category",
		"label": "Smart 제품",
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
						"label": "엔드포인트를 큐로 호출 (async)"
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
						"label": "개요"
					},
					{
						"type": "doc",
						"id": "smart-reports/headless-api-guide",
						"label": "헤드리스 API 가이드"
					},
					{
						"type": "doc",
						"id": "smart-reports/mcp-and-ai-agents",
						"label": "MCP 및 AI 에이전트"
					},
					{
						"type": "category",
						"label": "보고서",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/run-a-smart-report",
								"label": "SmartReport 실행"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-smart-reports",
								"label": "SmartReport 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-report",
								"label": "SmartReport 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-report",
								"label": "SmartReport 단건 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-report",
								"label": "SmartReport 수정"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-report",
								"label": "SmartReport 삭제"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-smart-report-pdf",
								"label": "SmartReport PDF 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-smart-report-pdf",
								"label": "SmartReport PDF 다운로드"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-smart-report-html",
								"label": "SmartReport HTML 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-smart-report-email",
								"label": "SmartReport 이메일 전송"
							}
						]
					},
					{
						"type": "category",
						"label": "보고서 템플릿",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-templates",
								"label": "보고서 템플릿 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-report-template",
								"label": "보고서 템플릿 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-report-template",
								"label": "보고서 템플릿 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-report-template",
								"label": "보고서 템플릿 수정"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-report-template",
								"label": "보고서 템플릿 삭제"
							},
							{
								"type": "doc",
								"id": "smart-reports/generate-template-layout",
								"label": "템플릿 레이아웃 AI 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/preview-template-html",
								"label": "템플릿 HTML 미리보기"
							},
							{
								"type": "doc",
								"id": "smart-reports/introspect-sample-data",
								"label": "샘플 데이터 구조 분석"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-theme-starters",
								"label": "스타터 테마 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-score-profiles",
								"label": "점수 프로필 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-simulated-responses",
								"label": "시뮬레이션 응답 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-simulated-response",
								"label": "시뮬레이션 응답 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/send-template-sample",
								"label": "템플릿 샘플 이메일 전송"
							},
							{
								"type": "doc",
								"id": "smart-reports/download-template-sample",
								"label": "템플릿 샘플 PDF 다운로드"
							}
						]
					},
					{
						"type": "category",
						"label": "프리셋 및 배치 구성",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-report-presets",
								"label": "보고서 프리셋 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/clone-a-report-preset",
								"label": "보고서 프리셋 복제"
							},
							{
								"type": "doc",
								"id": "smart-reports/list-batch-configurations",
								"label": "배치 구성 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-batch-configuration",
								"label": "배치 구성 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-batch-configuration",
								"label": "배치 구성 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-configuration-input-schema",
								"label": "입력 스키마 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-batch-configuration",
								"label": "배치 구성 수정"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-batch-configuration",
								"label": "배치 구성 삭제"
							}
						]
					},
					{
						"type": "category",
						"label": "배치 실행",
						"collapsible": true,
						"items": [
							{
								"type": "doc",
								"id": "smart-reports/list-smart-batches",
								"label": "배치(SmartBatch) 목록 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-a-smart-batch",
								"label": "SmartBatch 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/create-smart-batch-from-file",
								"label": "파일로 SmartBatch 생성"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-a-smart-batch",
								"label": "SmartBatch 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/update-a-smart-batch",
								"label": "SmartBatch 수정"
							},
							{
								"type": "doc",
								"id": "smart-reports/delete-a-smart-batch",
								"label": "SmartBatch 삭제"
							},
							{
								"type": "doc",
								"id": "smart-reports/start-a-smart-batch",
								"label": "SmartBatch 시작"
							},
							{
								"type": "doc",
								"id": "smart-reports/estimate-smart-batch-cost",
								"label": "SmartBatch 비용 예상"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-smart-batch-progress",
								"label": "SmartBatch 진행 상황 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/pause-a-smart-batch",
								"label": "SmartBatch 일시 중지"
							},
							{
								"type": "doc",
								"id": "smart-reports/resume-a-smart-batch",
								"label": "SmartBatch 재개"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-failed-batch-rows",
								"label": "실패한 행 재시도"
							},
							{
								"type": "doc",
								"id": "smart-reports/retry-batch-row-steps",
								"label": "행 단계 재시도"
							},
							{
								"type": "doc",
								"id": "smart-reports/cancel-a-smart-batch",
								"label": "SmartBatch 취소"
							},
							{
								"type": "doc",
								"id": "smart-reports/append-smart-batch-rows",
								"label": "SmartBatch 행 추가"
							},
							{
								"type": "doc",
								"id": "smart-reports/retrieve-batch-row-report",
								"label": "배치 행 보고서 조회"
							},
							{
								"type": "doc",
								"id": "smart-reports/get-configuration-batch-stats",
								"label": "구성 배치 통계 조회"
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
						"label": "Check List API 가이드"
					},
					{
						"type": "doc",
						"id": "check-list/list-all-check-lists",
						"label": "체크리스트 목록"
					},
					{
						"type": "doc",
						"id": "check-list/create-a-check-list",
						"label": "체크리스트 만들기"
					},
					{
						"type": "doc",
						"id": "check-list/retrieve-a-check-list",
						"label": "체크리스트 조회"
					},
					{
						"type": "doc",
						"id": "check-list/update-a-check-list",
						"label": "체크리스트 수정"
					},
					{
						"type": "doc",
						"id": "check-list/delete-a-check-list",
						"label": "체크리스트 삭제"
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
						"label": "콘솔 설정 마법사 및 플레이그라운드"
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
						"label": "OAuth 2.0 / OIDC 및 ES256 JWKS"
					},
					{
						"type": "doc",
						"id": "access/passkeys-magic-links-mfa",
						"label": "패스키, 매직 링크 및 TOTP MFA"
					},
					{
						"type": "doc",
						"id": "access/security-portal",
						"label": "호스팅 보안 포털 및 셀프 서비스 API"
					},
					{
						"type": "doc",
						"id": "access/users-sessions-webhooks",
						"label": "인증 사용자, 세션 및 서명된 웹훅"
					},
					{
						"type": "doc",
						"id": "access/bot-protection-and-attack-mode",
						"label": "봇·부정행위 방지 및 공격 모드"
					},
					{
						"type": "category",
						"label": "Step-Up 인증",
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
								"label": "Step-Up 인증 수단"
							}
						]
					},
					{
						"type": "doc",
						"id": "access/usage-mau-and-sandbox",
						"label": "MAU 과금 측정 및 샌드박스 모드"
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
						"label": "SmartEnroll API 가이드"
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
		"label": "생체인식 및 라이브니스",
		"link": {
			"type": "doc",
			"id": "biometrics/overview"
		},
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "category",
				"label": "HumanID 및 얼굴 생체인식",
				"collapsible": true,
				"items": [
					{
						"type": "category",
						"label": "HumanID (영지식 증명)",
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
						"label": "얼굴 비교",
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
						"label": "얼굴 검색",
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
				"label": "문서 진위 검증 (CRUD)",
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
				"label": "문서 스캔 및 OCR",
				"collapsible": true,
				"items": [
					"ocr-engines/scan-studio",
					"ocr-engines/scan-agent",
					"ocr-engines/scan-prompt",
					{
						"type": "category",
						"label": "Scan Prompt 템플릿 (CRUD)",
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
		"label": "커뮤니케이션",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "communication/email-otp",
				"label": "이메일 OTP"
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
		"label": "신원 검증",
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
				"label": "🇦🇷 아르헨티나 시민(DNI)",
				"key": "identity-argentina"
			},
			{
				"type": "doc",
				"id": "identity/argentina-extra",
				"label": "🇦🇷 아르헨티나 — 확장 신원"
			},
			{
				"type": "doc",
				"id": "identity/bolivia",
				"label": "🇧🇴 볼리비아 국민(CI)",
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
				"label": "🇨🇦 캐나다 — 운전면허(BC·온타리오)",
				"key": "identity-canada"
			},
			{
				"type": "doc",
				"id": "identity/chile",
				"label": "🇨🇱 칠레 국민 식별(RUN)",
				"key": "identity-chile"
			},
			{
				"type": "doc",
				"id": "identity/chile-taxpayer",
				"label": "🇨🇱 칠레 — 납세자(RUT)",
				"key": "identity-chile-taxpayer"
			},
			{
				"type": "doc",
				"id": "identity/chile-validate-documents",
				"label": "🇨🇱 칠레 — 신분증 유효성 검증",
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
				"label": "🇨🇴 콜롬비아 신분증 가이드"
			},
			{
				"type": "doc",
				"id": "identity/colombia-full-id",
				"label": "🇨🇴 국민ID (확장)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-certificate",
				"label": "🇨🇴 선거청 유효성 증명"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-citizen-by-name",
				"label": "🇨🇴 콜롬비아 — 이름으로 시민 조회 (SCCRC)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/colombian-cedula-barcode",
				"label": "🇨🇴 Colombia — Cédula barcode (PDF417)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-registraduria",
				"label": "🇨🇴 콜롬비아 — Registraduría(SCCRC) 시민 조회"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-serial",
				"label": "🇨🇴 콜롬비아 — 일련번호로 민사 등록"
			},
			{
				"type": "doc",
				"id": "identity/colombia-registraduria-matrimonio",
				"label": "🇨🇴 콜롬비아 — 혼인 민사 등록"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ce",
				"label": "🇨🇴 외국인 CE"
			},
			{
				"type": "doc",
				"id": "identity/colombia-pep-id",
				"label": "🇨🇴 PEP (특별 체류)"
			},
			{
				"type": "doc",
				"id": "identity/colombia-ppt",
				"label": "🇨🇴 PPT (임시 보호)"
			},
			{
				"type": "doc",
				"id": "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
				"label": "🇨🇴 PEP 조회 (AML)"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-electoral-candidates",
				"label": "콜롬비아 — PEP 선거 후보"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-political-parties",
				"label": "콜롬비아 — PEP 정당 임원"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-government-structure",
				"label": "콜롬비아 — PEP 정부 구조"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-diplomatic-corps",
				"label": "콜롬비아 — PEP 외교단"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-pep-foreign-missions",
				"label": "콜롬비아 — PEP 재외 공관"
			},
			{
				"type": "doc",
				"id": "identity/colombia-situacion-militar",
				"label": "🇨🇴 군 복무 기록"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cedula-vigencia",
				"label": "🇨🇴 콜롬비아 — 시민증 상태"
			},
			{
				"type": "doc",
				"id": "identity/colombia-electrical-mechanical-license",
				"label": "🇨🇴 콜롬비아 — 전기·기계 면허"
			},
			{
				"type": "doc",
				"id": "identity/colombia-cpae-license",
				"label": "🇨🇴 콜롬비아 — CPAE 면허"
			},
			{
				"type": "doc",
				"id": "identity/colombia-chemical-engineering-license",
				"label": "🇨🇴 콜롬비아 — CPIQ 면허"
			},
			{
				"type": "doc",
				"id": "identity/colombia-sst-license",
				"label": "🇨🇴 콜롬비아 — SST 면허"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica",
				"label": "🇨🇷 코스타리카 국민 신분증(CCCR)",
				"key": "identity-costa-rica"
			},
			{
				"type": "doc",
				"id": "identity/costa-rica/votacion",
				"label": "🇨🇷 코스타리카 — 투표 장소"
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
				"label": "🇪🇨 에콰도르 국민(CCEC)",
				"key": "identity-ecuador"
			},
			{
				"type": "doc",
				"id": "identity/ecuador/votacion",
				"label": "🇪🇨 에콰도르 — 투표 장소"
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
				"label": "🇭🇳 온두라스 — 투표 장소"
			},
			{
				"type": "doc",
				"id": "identity/mexico",
				"label": "🇲🇽 멕시코 시민",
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
				"label": "🇲🇽 멕시코 — INE 검증"
			},
			{
				"type": "doc",
				"id": "identity/mexico-ine-ocr",
				"label": "🇲🇽 멕시코 — INE OCR"
			},
			{
				"type": "doc",
				"id": "identity/mexico-cedula-profesional",
				"label": "🇲🇽 멕시코 — 전문 면허"
			},
			{
				"type": "doc",
				"id": "identity/mexico-siged-certificado",
				"label": "🇲🇽 멕시코 — 학업 증명서 (folio)"
			},
			{
				"type": "doc",
				"id": "identity/panama",
				"label": "🇵🇦 파나마 국민 (CCPA)",
				"key": "identity-panama"
			},
			{
				"type": "doc",
				"id": "identity/panama-lawyer-idoneidad",
				"label": "🇵🇦 파나마 — 변호사 적격"
			},
			{
				"type": "doc",
				"id": "identity/panama-jtia-license",
				"label": "🇵🇦 파나마 — JTIA 면허"
			},
			{
				"type": "doc",
				"id": "identity/paraguay",
				"label": "🇵🇾 파라과이 국민 (CIC)",
				"key": "identity-paraguay"
			},
			{
				"type": "doc",
				"id": "identity/peru",
				"label": "🇵🇪 페루 국민(DNI)",
				"key": "identity-peru"
			},
			{
				"type": "doc",
				"id": "identity/peru-foreigner-id",
				"label": "🇵🇪 페루 외국인 CE"
			},
			{
				"type": "doc",
				"id": "identity/peru-full-id",
				"label": "🇵🇪 페루 DNI(확장)"
			},
			{
				"type": "doc",
				"id": "identity/peru-renacyt",
				"label": "🇵🇪 페루 — RENACYT와 학위"
			},
			{
				"type": "doc",
				"id": "identity/spain-citizen",
				"label": "🇪🇸 스페인 국민"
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
				"label": "🇻🇪 베네수엘라 국민(CCVE)"
			},
			{
				"type": "doc",
				"id": "identity/venezuela-foreigner-id",
				"label": "🇻🇪 베네수엘라 — 외국인 신분증(CEVE)"
			},
			{
				"type": "doc",
				"id": "identity/australia-citizen",
				"label": "🇦🇺 호주 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/czechia-citizen",
				"label": "🇨🇿 체코 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/denmark-citizen",
				"label": "🇩🇰 덴마크 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/estonia-citizen",
				"label": "🇪🇪 에스토니아 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/france-citizen",
				"label": "🇫🇷 프랑스 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/norway-citizen",
				"label": "🇳🇴 노르웨이 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/poland-citizen",
				"label": "🇵🇱 폴란드 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/romania-citizen",
				"label": "🇷🇴 루마니아 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/slovakia-citizen",
				"label": "🇸🇰 슬로바키아 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/united-states-citizen",
				"label": "🇺🇸 미국 — 개인·개인사업자"
			},
			{
				"type": "doc",
				"id": "identity/latam-education-score",
				"label": "LATAM — 교육 점수"
			},
			{
				"type": "doc",
				"id": "identity/identity-ip-lookup",
				"label": "🌐 IP 지리적 위치",
				"key": "identity-ip-lookup"
			},
			{
				"type": "doc",
				"id": "identity/identity-phone-lookup",
				"label": "🌐 전화번호 조회",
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
		"label": "기업 검증",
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
				"label": "🇦🇷 아르헨티나 기업(CUIT)",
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
				"label": "🇨🇦 캐나다 기업 검증",
				"key": "business-canada"
			},
			{
				"type": "doc",
				"id": "business-validation/chilean",
				"label": "🇨🇱 칠레 — 기업(RUT)"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-dian-verification",
				"label": "🇨🇴 콜롬비아 — 세금 정보 확인 (DIAN)"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-fictitious-suppliers",
				"label": "🇨🇴 콜롬비아 — 허위 공급자"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-siis",
				"label": "🇨🇴 콜롬비아 — SIIS"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-financial-insolvency",
				"label": "🇨🇴 콜롬비아 — 금융 회생"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-solidarity-sanctions",
				"label": "🇨🇴 콜롬비아 — 연대 제재"
			},
			{
				"type": "doc",
				"id": "business-validation/colombia-legal-invoicer-verification",
				"label": "🇨🇴 콜롬비아 — DIAN 전자 청구"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-colombia-rues-v3",
				"label": "🇨🇴 콜롬비아 — RUES 기업 조회 (v3)"
			},
			{
				"type": "doc",
				"id": "business-validation/rues-complete-v3",
				"label": "🇨🇴 콜롬비아 — RUES 전체 검증"
			},
			{
				"type": "doc",
				"id": "business-validation/costa-rica",
				"label": "🇨🇷 코스타리카 기업(NITE)",
				"key": "business-costa-rica"
			},
			{
				"type": "doc",
				"id": "business-validation/ecuador",
				"label": "🇪🇨 에콰도르 기업(RUCEC)",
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
				"label": "🇲🇽 멕시코 기업 검증",
				"key": "business-mexico"
			},
			{
				"type": "doc",
				"id": "business-validation/panama",
				"label": "🇵🇦 파나마 기업 (RUC)",
				"key": "business-panama"
			},
			{
				"type": "doc",
				"id": "business-validation/paraguay",
				"label": "🇵🇾 파라과이 기업 (RUC)",
				"key": "business-paraguay"
			},
			{
				"type": "doc",
				"id": "business-validation/peru",
				"label": "🇵🇪 페루 기업(RUC)",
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
				"label": "🇦🇺 호주 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-belgium-company-lookup",
				"label": "🇧🇪 벨기에 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-czechia-company-lookup",
				"label": "🇨🇿 체코 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-denmark-company-lookup",
				"label": "🇩🇰 덴마크 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-dominican-republic-company-lookup",
				"label": "🇩🇴 도미니카 공화국 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-estonia-company-lookup",
				"label": "🇪🇪 에스토니아 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-finland-company-lookup",
				"label": "🇫🇮 핀란드 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-israel-company-lookup",
				"label": "🇮🇱 이스라엘 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-japan-company-lookup",
				"label": "🇯🇵 일본 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-latvia-company-lookup",
				"label": "🇱🇻 라트비아 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-new-zealand-company-lookup",
				"label": "🇳🇿 뉴질랜드 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-norway-company-lookup",
				"label": "🇳🇴 노르웨이 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-poland-company-lookup",
				"label": "🇵🇱 폴란드 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-portugal-company-lookup",
				"label": "🇵🇹 포르투갈 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-puerto-rico-company-lookup",
				"label": "🇵🇷 푸에르토리코 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-romania-company-lookup",
				"label": "🇷🇴 루마니아 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-singapore-company-lookup",
				"label": "🇸🇬 싱가포르 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-slovakia-company-lookup",
				"label": "🇸🇰 슬로바키아 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-switzerland-company-lookup",
				"label": "🇨🇭 스위스 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-taiwan-company-lookup",
				"label": "🇹🇼 대만 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-trinidad-and-tobago-company-lookup",
				"label": "🇹🇹 트리니다드 토바고 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-uruguay-company-lookup",
				"label": "🇺🇾 우루과이 — 법인 등기"
			},
			{
				"type": "doc",
				"id": "business-validation/business-validation-venezuela-company-lookup",
				"label": "🇻🇪 베네수엘라 — 법인 등기"
			}
		]
	},
	{
		"type": "category",
		"label": "차량 검증",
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
						"label": "개요",
						"key": "vehicle-argentina-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
						"label": "차량 v3"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
						"label": "부에노스아이레스 - 교통 위반"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
						"label": "부에노스아이레스 - 기술 검사"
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
				"label": "🇧🇴 볼리비아 — 차량 정보",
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
				"label": "🇨🇱 칠레 — 차량(번호판)",
				"key": "vehicle-chile"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
				"label": "🇨🇱 칠레 — 대중교통 차량",
				"key": "vehicle-chile-transport-vehicle"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
				"label": "🇨🇱 칠레 — 차량 기술 검사",
				"key": "vehicle-chile-vehicle-technical-review"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
				"label": "🇨🇱 칠레 — 차량 SOAP",
				"key": "vehicle-chile-vehicle-soap"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
				"label": "🇨🇱 칠레 — 차량 SOAP (번호판)",
				"key": "vehicle-chile-vehicle-soap-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
				"label": "🇨🇱 칠레 — 도난 차량",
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
						"label": "🇨🇴 보고타 — 차량세"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
						"label": "🇨🇴 보고타 — 차량 과태료"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
						"label": "🇨🇴 메데인 - 교통 벌금"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
						"label": "🇨🇴 보고타 — 사고 이력"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
						"label": "🇨🇴 보고타 — 피코이플라카"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
						"label": "🇨🇴 보고타 — 택시（번호판）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
						"label": "🇨🇴 보고타 - 택시（관리 카드）"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
						"label": "🇨🇴 Fasecolda — 번호판 차량 가치"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
						"label": "🇨🇴 Fasecolda — 코드별 차량 가치"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
						"label": "🇨🇴 Fasecolda — 보험 청구"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
						"label": "🇨🇴 RUNT — 차량 확인"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
						"label": "🇨🇴 RUNT — 번호판만 차량 조회"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
						"label": "🇨🇴 SIBGA — 상업 평가액"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
						"label": "🇨🇴 RUNT — 차량 확인(간편)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
						"label": "🇨🇴 RUNT — 차량 확인(기본)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
						"label": "🇨🇴 RUNT — 번호판별 소유자"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
						"label": "🇨🇴 RUNT — VIN 차량 확인"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
						"label": "RUNT - SOAT and RTM"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
						"label": "🇨🇴 SIMIT - 과태료"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
						"label": "🇨🇴 SIMIT - 범칙금 상세"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
						"label": "🇨🇴 SIMIT - 분할 납부 합의"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
						"label": "🇨🇴 SIMIT - 결의"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
						"label": "🇨🇴 SIMIT — 면허 정지"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
						"label": "🇨🇴 SIMIT - 신분증 기반 일반 조회"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
						"label": "🇨🇴 SIMIT - 번호판 기반 일반 조회"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
						"label": "🇨🇴 SISCONMP — 운송 검증"
					}
				]
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica",
				"label": "🇨🇷 코스타리카 — 차량(번호판)",
				"key": "vehicle-costa-rica"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/costa-rica/traffic-infractions",
				"label": "🇨🇷 코스타리카 — 교통 위반"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/canada/ontario-plate",
				"label": "🇨🇦 캐나다 — 온타리오 번호판 만료",
				"key": "vehicle-canada-ontario-plate"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador",
				"label": "🇪🇨 에콰도르 — 차량 벌금",
				"key": "vehicle-ecuador"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/ecuador/vehicle-by-plate-v3",
				"label": "🇪🇨 에콰도르 — 번호판 차량 v3"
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
				"label": "🇵🇾 파라과이 — 차량 정보",
				"key": "vehicle-paraguay"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/spain",
				"label": "🇪🇸 스페인",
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
						"label": "🇵🇪 페루 — 차량",
						"key": "vehicle-peru-overview"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-information",
						"label": "🇵🇪 페루 — 차량(번호판)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-v3",
						"label": "🇵🇪 페루 — 차량(번호판 v3)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-insurance",
						"label": "🇵🇪 페루 — SOAT 보험"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-setare-arequipa",
						"label": "🇵🇪 페루 — SETARE 아레키파 허가"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-citv",
						"label": "🇵🇪 페루 — 차량 기술검사 (CITV)"
					},
					{
						"type": "doc",
						"id": "vehicle-validation/peru/peru-vehicle-sat-captura",
						"label": "🇵🇪 페루 — 차량 압류 명령 (SAT 리마)"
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
		"label": "운전면허",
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
				"label": "🇨🇴 콜롬비아 — RUNT 운전면허 (Premium)"
			},
			{
				"type": "doc",
				"id": "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
				"label": "🇨🇴 콜롬비아 — RUNT 운전면허 (Basic)"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license",
				"label": "🇨🇱 칠레 — 운전면허"
			},
			{
				"type": "doc",
				"id": "driver-validation/chile-driver-license-block",
				"label": "🇨🇱 칠레 — 운전면허 정지 및 차단 등록부 (Registro Civil)"
			},
			{
				"type": "doc",
				"id": "driver-validation/peru-driver-license",
				"label": "🇵🇪 페루 — 운전면허"
			},
			{
				"type": "doc",
				"id": "driver-validation/florida-driver-license",
				"label": "🇺🇸 플로리다주 — 운전면허"
			},
			{
				"type": "doc",
				"id": "driver-validation/kansas-driver-license",
				"label": "🇺🇸 캔자스주 — 운전면허"
			},
			{
				"type": "doc",
				"id": "driver-validation/ontario-driver-license",
				"label": "🇨🇦 온타리오 — 운전면허"
			}
		]
	},
	{
		"type": "category",
		"label": "배경 조회",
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
				"label": "🇧🇷 브라질",
				"key": "background-check-brazil"
			},
			{
				"type": "doc",
				"id": "background-check/argentina-certificate-verify",
				"label": "🇦🇷 범죄 경력 증명"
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
				"label": "🇨🇴 공공 계약"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-record-check",
				"label": "🇨🇴 경찰 기록 조회"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures",
				"label": "🇨🇴 RNMC 시정 조치"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-police-compliance-corrective-measures-premium",
				"label": "🇨🇴 Colombia - Police RNMC premium"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-comptroller-certificate",
				"label": "🇨🇴 감사원 증명"
			},
			{
				"type": "doc",
				"id": "background-check/colombia-disciplinary-records-attorneys-office",
				"label": "🇨🇴 징계 기록"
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
				"label": "🇧🇪 벨기에 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/bolivia-politically-exposed-persons",
				"label": "🇧🇴 볼리비아 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/belarus-politically-exposed-persons",
				"label": "🇧🇾 벨라루스 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/canada-politically-exposed-persons",
				"label": "🇨🇦 캐나다 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/costa-rica-politically-exposed-persons",
				"label": "🇨🇷 코스타리카 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/cuba-politically-exposed-persons",
				"label": "🇨🇺 쿠바 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/germany-politically-exposed-persons",
				"label": "🇩🇪 독일 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/ecuador-politically-exposed-persons",
				"label": "🇪🇨 에콰도르 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/estonia-politically-exposed-persons",
				"label": "🇪🇪 에스토니아 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/spain-politically-exposed-persons",
				"label": "🇪🇸 스페인 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/finland-politically-exposed-persons",
				"label": "🇫🇮 핀란드 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/france-politically-exposed-persons",
				"label": "🇫🇷 프랑스 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/guatemala-politically-exposed-persons",
				"label": "🇬🇹 과테말라 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/honduras-politically-exposed-persons",
				"label": "🇭🇳 온두라스 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/iceland-politically-exposed-persons",
				"label": "🇮🇸 아이슬란드 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/lithuania-politically-exposed-persons",
				"label": "🇱🇹 리투아니아 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/latvia-politically-exposed-persons",
				"label": "🇱🇻 라트비아 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/mexico-politically-exposed-persons",
				"label": "🇲🇽 멕시코 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/nicaragua-politically-exposed-persons",
				"label": "🇳🇮 니카라과 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/netherlands-politically-exposed-persons",
				"label": "🇳🇱 네덜란드 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/norway-politically-exposed-persons",
				"label": "🇳🇴 노르웨이 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/poland-politically-exposed-persons",
				"label": "🇵🇱 폴란드 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/paraguay-politically-exposed-persons",
				"label": "🇵🇾 파라과이 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/sweden-politically-exposed-persons",
				"label": "🇸🇪 스웨덴 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/el-salvador-politically-exposed-persons",
				"label": "🇸🇻 엘살바도르 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/uruguay-politically-exposed-persons",
				"label": "🇺🇾 우루과이 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/venezuela-politically-exposed-persons",
				"label": "🇻🇪 베네수엘라 — PEP"
			},
			{
				"type": "doc",
				"id": "background-check/world-politically-exposed-persons",
				"label": "🌐 글로벌 — PEP"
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
				"label": "감시 목록 및 제재",
				"collapsible": true,
				"collapsed": true,
				"key": "watchlists-101-en-0",
				"items": [
					{
						"type": "category",
						"label": "미국",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-us",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/anti-kleptocracy-visa",
								"label": "🇺🇸 부패 척결 및 인권 비자 제한",
								"key": "watchlist-en-0-anti-kleptocracy-visa"
							},
							{
								"type": "doc",
								"id": "background-check/international/cbp-wro",
								"label": "🇺🇸 CBP 반출보류명령 및 판정",
								"key": "watchlist-en-0-cbp-wro"
							},
							{
								"type": "doc",
								"id": "background-check/international/fincen-special-measures",
								"label": "🇺🇸 FinCEN 311 및 9714 특별조치",
								"key": "watchlist-en-0-fincen-special-measures"
							},
							{
								"type": "doc",
								"id": "background-check/international/cuba-restricted",
								"label": "🇺🇸 국무부 쿠바 제한 명단",
								"key": "watchlist-en-0-cuba-restricted"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-aeca-debarments",
								"label": "🇺🇸 미국 DDTC의 AECA 제재(디바먼트)",
								"key": "watchlist-en-0-ddtc-aeca-debarments"
							},
							{
								"type": "doc",
								"id": "background-check/international/ddtc-penalties",
								"label": "🇺🇸 미국 DDTC 과태료 및 감독 합의",
								"key": "watchlist-en-0-ddtc-penalties"
							},
							{
								"type": "doc",
								"id": "background-check/international/dod-chinese-military-companies",
								"label": "🇺🇸 미국 국방부 중국 군산복합 기업",
								"key": "watchlist-en-0-dod-chinese-military-companies"
							},
							{
								"type": "doc",
								"id": "background-check/international/fcc-covered-list",
								"label": "🇺🇸 미국 FCC 커버드 리스트",
								"key": "watchlist-en-0-fcc-covered-list"
							},
							{
								"type": "doc",
								"id": "background-check/international/fdic-failed-banks",
								"label": "🇺🇸 미국 FDIC 파산 은행",
								"key": "watchlist-en-0-fdic-failed-banks"
							},
							{
								"type": "doc",
								"id": "background-check/international/fed-reserve-actions",
								"label": "🇺🇸 미국 연방준비제도 집행 조치",
								"key": "watchlist-en-0-fed-reserve-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/finra-actions",
								"label": "🇺🇸 미국 FINRA 집행 조치",
								"key": "watchlist-en-0-finra-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ice-most-wanted",
								"label": "🇺🇸 미국 ICE 주요 지명수배자",
								"key": "watchlist-en-0-ice-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/occ-actions",
								"label": "🇺🇸 미국 OCC 집행 조치",
								"key": "watchlist-en-0-occ-actions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bis-antiboycott-requesters",
								"label": "🇺🇸 미국 반보이콧 준수국 요청자 명단",
								"key": "watchlist-en-0-bis-antiboycott-requesters"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-exclusions",
								"label": "🇺🇸 미국 SAM 조달 배제",
								"key": "watchlist-en-0-sam-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/sam-special-exclusions",
								"label": "🇺🇸 미국 특별 법률 배제",
								"key": "watchlist-en-0-sam-special-exclusions"
							}
						]
					},
					{
						"type": "category",
						"label": "유럽연합",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-eu",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/eu-travel-bans",
								"label": "🇪🇺 EU 통합 여행금지",
								"key": "watchlist-en-0-eu-travel-bans"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-council-sanctions",
								"label": "🇪🇺 EU 이사회 관보 제재 대상",
								"key": "watchlist-en-0-eu-council-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-sanctions",
								"label": "🇪🇺 EU ESMA 제재",
								"key": "watchlist-en-0-esma-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/esma-suspensions",
								"label": "🇪🇺 EU ESMA 거래정지 및 상장폐지",
								"key": "watchlist-en-0-esma-suspensions"
							},
							{
								"type": "doc",
								"id": "background-check/international/eu-sanctions-map",
								"label": "🇪🇺 EU 제재 지도",
								"key": "watchlist-en-0-eu-sanctions-map"
							}
						]
					},
					{
						"type": "category",
						"label": "국제",
						"collapsible": true,
						"collapsed": true,
						"key": "watchlists-101-en-0-international",
						"items": [
							{
								"type": "doc",
								"id": "background-check/international/argentina-repet",
								"label": "🇦🇷 아르헨티나 RePET 제재",
								"key": "watchlist-en-0-argentina-repet"
							},
							{
								"type": "doc",
								"id": "background-check/international/australia-sanctions",
								"label": "🇦🇺 호주 제재 통합 명단",
								"key": "watchlist-en-0-australia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/austria-sanctions",
								"label": "🇦🇹 오스트리아 국립은행 테러자금조달 제한",
								"key": "watchlist-en-0-austria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/azerbaijan-fms-sanctions",
								"label": "🇦🇿 아제르바이잔 국내 명단",
								"key": "watchlist-en-0-azerbaijan-fms-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/belgium-sanctions",
								"label": "🇧🇪 벨기에 금융제재",
								"key": "watchlist-en-0-belgium-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/bulgaria-sanctions",
								"label": "🇧🇬 불가리아 관심 인물",
								"key": "watchlist-en-0-bulgaria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-autonomous-sanctions",
								"label": "🇨🇦 캐나다 자율제재 통합 명단",
								"key": "watchlist-en-0-canada-autonomous-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-facfoa",
								"label": "🇨🇦 캐나다 부패 외국공직자 자산동결법",
								"key": "watchlist-en-0-canada-facfoa"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-terrorist-entities",
								"label": "🇨🇦 캐나다 등재 테러 단체",
								"key": "watchlist-en-0-canada-terrorist-entities"
							},
							{
								"type": "doc",
								"id": "background-check/international/canada-nro",
								"label": "🇨🇦 캐나다 지정 연구기관",
								"key": "watchlist-en-0-canada-nro"
							},
							{
								"type": "doc",
								"id": "background-check/international/china-sanctions",
								"label": "🇨🇳 중국 제재 연구 명단",
								"key": "watchlist-en-0-china-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/czech-sanctions",
								"label": "🇨🇿 체코 국가 제재",
								"key": "watchlist-en-0-czech-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/egypt-terrorists",
								"label": "🇪🇬 이집트 국내 테러 명단",
								"key": "watchlist-en-0-egypt-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/estonia-sanctions",
								"label": "🇪🇪 에스토니아 국제제재법 명단",
								"key": "watchlist-en-0-estonia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-blacklist",
								"label": "🇫🇷 프랑스 AMF 불법 금융서비스 명단",
								"key": "watchlist-en-0-france-amf-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-amf-sanctions",
								"label": "🇫🇷 프랑스 AMF 규제 제재",
								"key": "watchlist-en-0-france-amf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/france-gels-avoirs",
								"label": "🇫🇷 프랑스 국가 자산동결 명부",
								"key": "watchlist-en-0-france-gels-avoirs"
							},
							{
								"type": "doc",
								"id": "background-check/international/georgia-otkhozoria-tatunashvili",
								"label": "🇬🇪 조지아 오트호조리아–타투나슈빌리 명단",
								"key": "watchlist-en-0-georgia-otkhozoria-tatunashvili"
							},
							{
								"type": "doc",
								"id": "background-check/international/bka-wanted",
								"label": "🇩🇪 독일 BKA 지명수배자",
								"key": "watchlist-en-0-bka-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/guernsey-gfsc-prohibitions",
								"label": "🇬🇬 건지 FSC 금지 및 결격 이사",
								"key": "watchlist-en-0-guernsey-gfsc-prohibitions"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-nse-debarred",
								"label": "🇮🇳 인도 NSE 제재 대상",
								"key": "watchlist-en-0-india-nse-debarred"
							},
							{
								"type": "doc",
								"id": "background-check/international/india-mha-banned",
								"label": "🇮🇳 인도 내무부 금지 단체",
								"key": "watchlist-en-0-india-mha-banned"
							},
							{
								"type": "doc",
								"id": "background-check/international/indonesia-dttot",
								"label": "🇮🇩 인도네시아 테러 용의자 명단(DTTOT)",
								"key": "watchlist-en-0-indonesia-dttot"
							},
							{
								"type": "doc",
								"id": "background-check/international/iran-mfa-sanctions",
								"label": "🇮🇷 이란 제재 명단",
								"key": "watchlist-en-0-iran-mfa-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ireland-unlawful-organisations",
								"label": "🇮🇪 아일랜드 불법단체 탄압 명령",
								"key": "watchlist-en-0-ireland-unlawful-organisations"
							},
							{
								"type": "doc",
								"id": "background-check/international/isle-of-man-disqualified",
								"label": "🇮🇲 맨섬 FSA 결격 이사",
								"key": "watchlist-en-0-isle-of-man-disqualified"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-crypto-seizures",
								"label": "🇮🇱 이스라엘 제재 암호자산 지갑 명단",
								"key": "watchlist-en-0-israel-crypto-seizures"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-mod-terrorists",
								"label": "🇮🇱 이스라엘 테러 단체 및 미승인 단체",
								"key": "watchlist-en-0-israel-mod-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/israel-nbctf-wmd",
								"label": "🇮🇱 이스라엘 대량살상무기 유통·자금조달 지정",
								"key": "watchlist-en-0-israel-nbctf-wmd"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-mof-sanctions",
								"label": "🇯🇵 일본 경제제재 및 적격자 명단",
								"key": "watchlist-en-0-japan-mof-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/japan-meti-end-user",
								"label": "🇯🇵 일본 METI 최종사용자 명단",
								"key": "watchlist-en-0-japan-meti-end-user"
							},
							{
								"type": "doc",
								"id": "background-check/international/kazakhstan-afm-sanctions",
								"label": "🇰🇿 카자흐스탄 테러 및 테러자금조달 명단",
								"key": "watchlist-en-0-kazakhstan-afm-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/kyrgyzstan-sfis-sanctions",
								"label": "🇰🇬 키르기스 국가 명단",
								"key": "watchlist-en-0-kyrgyzstan-sfis-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-fiu-sanctions",
								"label": "🇱🇻 라트비아 FIU 제재",
								"key": "watchlist-en-0-latvia-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/latvia-magnitsky",
								"label": "🇱🇻 라트비아 마그니츠키법 제재 명단",
								"key": "watchlist-en-0-latvia-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-magnitsky",
								"label": "🇱🇹 리투아니아 지정인 – 마그니츠키 개정",
								"key": "watchlist-en-0-lithuania-magnitsky"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lb-blacklist",
								"label": "🇱🇹 리투아니아 불법 금융서비스",
								"key": "watchlist-en-0-lithuania-lb-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-lpt-blocklist",
								"label": "🇱🇹 리투아니아 불법 도박업자",
								"key": "watchlist-en-0-lithuania-lpt-blocklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/lithuania-sanctions",
								"label": "🇱🇹 리투아니아 국제제재",
								"key": "watchlist-en-0-lithuania-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/luxembourg-cssf-sanctions",
								"label": "🇱🇺 룩셈부르크 행정제재",
								"key": "watchlist-en-0-luxembourg-cssf-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-bnm-fca",
								"label": "🇲🇾 말레이시아 금융소비자 경보 명단",
								"key": "watchlist-en-0-malaysia-bnm-fca"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-moha-sanctions",
								"label": "🇲🇾 말레이시아 내무부 제재 명단",
								"key": "watchlist-en-0-malaysia-moha-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-aob",
								"label": "🇲🇾 말레이시아 증권위원회 AOB 집행",
								"key": "watchlist-en-0-malaysia-sc-aob"
							},
							{
								"type": "doc",
								"id": "background-check/international/malaysia-sc-investor-alert",
								"label": "🇲🇾 말레이시아 증권위원회 투자자 경보 명단",
								"key": "watchlist-en-0-malaysia-sc-investor-alert"
							},
							{
								"type": "doc",
								"id": "background-check/international/moldova-sanctions",
								"label": "🇲🇩 몰도바 제재 – 테러와 대량살상무기",
								"key": "watchlist-en-0-moldova-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/monaco-gel-fonds",
								"label": "🇲🇨 모나코 국가 자금동결 명단",
								"key": "watchlist-en-0-monaco-gel-fonds"
							},
							{
								"type": "doc",
								"id": "background-check/international/nepal-fiu-sanctions",
								"label": "🇳🇵 네팔 금지 개인 또는 단체",
								"key": "watchlist-en-0-nepal-fiu-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/netherlands-terrorist-sanctions",
								"label": "🇳🇱 네덜란드 국가 테러 제재 명단",
								"key": "watchlist-en-0-netherlands-terrorist-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/politie-opsporingslijst",
								"label": "🇳🇱 네덜란드 경찰 국가 수배 명단",
								"key": "watchlist-en-0-politie-opsporingslijst"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-terrorists",
								"label": "🇳🇿 뉴질랜드 지정 테러 단체",
								"key": "watchlist-en-0-new-zealand-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/new-zealand-russia-sanctions",
								"label": "🇳🇿 뉴질랜드 러시아 제재",
								"key": "watchlist-en-0-new-zealand-russia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/nigeria-sanctions",
								"label": "🇳🇬 나이지리아 제재 명단",
								"key": "watchlist-en-0-nigeria-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/norges-bank-exclusions",
								"label": "🇳🇴 노르웨이 중앙은행 관찰 및 배제",
								"key": "watchlist-en-0-norges-bank-exclusions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ohchr-settlements",
								"label": "🇺🇳 OHCHR 서안지구 정착촌 관련 기업",
								"key": "watchlist-en-0-ohchr-settlements"
							},
							{
								"type": "doc",
								"id": "background-check/international/pakistan-nacta-proscribed",
								"label": "🇵🇰 파키스탄 NACTA 금지 인물",
								"key": "watchlist-en-0-pakistan-nacta-proscribed"
							},
							{
								"type": "doc",
								"id": "background-check/international/palestine-pma-freezing",
								"label": "🇵🇸 팔레스타인 통화청 현지 동결 명단",
								"key": "watchlist-en-0-palestine-pma-freezing"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-procor-wanted",
								"label": "🇵🇭 필리핀 코르디예라 지역 주요 수배자",
								"key": "watchlist-en-0-philippines-procor-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/philippines-sec-advisories",
								"label": "🇵🇭 필리핀 SEC 권고",
								"key": "watchlist-en-0-philippines-sec-advisories"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-mswia-sanctions",
								"label": "🇵🇱 제재 대상 폴란드 개인·단체 명단",
								"key": "watchlist-en-0-poland-mswia-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/poland-giif-sanctions",
								"label": "🇵🇱 폴란드 제재 – 자금세탁과 테러자금조달",
								"key": "watchlist-en-0-poland-giif-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/qatar-natc-sanctions",
								"label": "🇶🇦 카타르 제재 개인·단체 통합 기록",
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
								"label": "🇷🇸 세르비아 국내 지정인 명단",
								"key": "watchlist-en-0-serbia-apml-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/singapore-mas-sanctions",
								"label": "🇸🇬 싱가포르 표적 금융제재",
								"key": "watchlist-en-0-singapore-mas-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-fic-tfs",
								"label": "🇿🇦 남아프리카 표적 금융제재",
								"key": "watchlist-en-0-south-africa-fic-tfs"
							},
							{
								"type": "doc",
								"id": "background-check/international/south-africa-wanted",
								"label": "🇿🇦 남아프리카 수배자",
								"key": "watchlist-en-0-south-africa-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/spain-police-wanted",
								"label": "🇪🇸 스페인 국립경찰 주요 수배 명단",
								"key": "watchlist-en-0-spain-police-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-rulings",
								"label": "🇨🇭 스위스 FINMA 최종 결정",
								"key": "watchlist-en-0-switzerland-finma-rulings"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-finma-warning",
								"label": "🇨🇭 스위스 FINMA 경고 명단",
								"key": "watchlist-en-0-switzerland-finma-warning"
							},
							{
								"type": "doc",
								"id": "background-check/international/switzerland-seco-sanctions",
								"label": "🇨🇭 스위스 SECO 제재와 금수",
								"key": "watchlist-en-0-switzerland-seco-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/thailand-amlo-sanctions",
								"label": "🇹🇭 태국 지정인 명단",
								"key": "watchlist-en-0-thailand-amlo-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-masak-sanctions",
								"label": "🇹🇷 튀르키예 자산동결 제재 명단(MASAK)",
								"key": "watchlist-en-0-turkey-masak-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/turkey-terror-wanted",
								"label": "🇹🇷 튀르키예 내무부 테러 수배 명단",
								"key": "watchlist-en-0-turkey-terror-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-disqualified-directors",
								"label": "🇬🇧 영국 Companies House 결격 이사",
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
								"label": "🇬🇧 영국 NCA 주요 수배자",
								"key": "watchlist-en-0-nca-most-wanted"
							},
							{
								"type": "doc",
								"id": "background-check/international/uk-proscribed-terrorists",
								"label": "🇬🇧 영국 금지 테러 단체",
								"key": "watchlist-en-0-uk-proscribed-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-nsdc-sanctions",
								"label": "🇺🇦 우크라이나 NSDC 국가 제재 등록부",
								"key": "watchlist-en-0-ukraine-nsdc-sanctions"
							},
							{
								"type": "doc",
								"id": "background-check/international/ukraine-sfms-blacklist",
								"label": "🇺🇦 우크라이나 SFMS 블랙리스트",
								"key": "watchlist-en-0-ukraine-sfms-blacklist"
							},
							{
								"type": "doc",
								"id": "background-check/international/uae-local-terrorists",
								"label": "🇦🇪 아랍에미리트 현지 테러 명단",
								"key": "watchlist-en-0-uae-local-terrorists"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-bcb-disqualified",
								"label": "감시 목록 — 브라질 BCB 결격"
							},
							{
								"type": "doc",
								"id": "background-check/international/brazil-tcu-disqualified",
								"label": "감시 목록 — 브라질 TCU 공직 결격"
							},
							{
								"type": "doc",
								"id": "background-check/international/fbi-lazarus-crypto-wallets",
								"label": "감시 목록 — FBI Lazarus 암호자산 지갑"
							},
							{
								"type": "doc",
								"id": "background-check/international/ransomwhere-crypto-addresses",
								"label": "감시 목록 — ransomwhe.re 랜섬웨어 주소"
							}
						]
					}
				]
			}
		]
	},
	{
		"type": "category",
		"label": "선거 기록",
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
				"label": "🇨🇴 콜롬비아 — 투표 장소 (Registraduría)"
			},
			{
				"type": "doc",
				"id": "legal/epic-eci",
				"label": "🇮🇳 인도 — EPIC (Voter ID) 이름 조회"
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
		"label": "보건",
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
				"label": "🇦🇷 아르헨티나 — 보건 전문가 (SISA)"
			},
			{
				"type": "doc",
				"id": "identity/brazil-medical-professional",
				"label": "🇧🇷 브라질 — 의료 전문가 (CRM)"
			},
			{
				"type": "doc",
				"id": "identity/chile-health-worker",
				"label": "🇨🇱 칠레 — 보건 전문가 (RNPI)"
			},
			{
				"type": "doc",
				"id": "legal/health",
				"label": "🇨🇴 콜롬비아 — 보건 API"
			},
			{
				"type": "doc",
				"id": "legal/colombia-rethus",
				"label": "🇨🇴 콜롬비아 — RETHUS"
			},
			{
				"type": "doc",
				"id": "legal/colombia-adres",
				"label": "🇨🇴 콜롬비아 — ADRES"
			},
			{
				"type": "doc",
				"id": "legal/verify-colombian-affiliations",
				"label": "🇨🇴 콜롬비아 — 보건 및 사회보장"
			},
			{
				"type": "doc",
				"id": "identity/mexico-health-worker",
				"label": "🇲🇽 멕시코 — 보건 면허"
			},
			{
				"type": "doc",
				"id": "identity/panama-health-worker",
				"label": "🇵🇦 파나마 — 보건 전문가 (MINSA)"
			},
			{
				"type": "doc",
				"id": "background-check/international/health-exclusions",
				"label": "🌐 HHS OIG 보건 제외 목록 (LEIE)"
			}
		]
	},
	{
		"type": "category",
		"label": "법률 검증",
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
				"label": "🇨🇴 콜롬비아 — 서류로 COPNIA 조회"
			},
			{
				"type": "doc",
				"id": "legal/colombia-copnia-license",
				"label": "🇨🇴 콜롬비아 — 등록 번호로 COPNIA 조회"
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
		"label": "리소스",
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
				"label": "프로젝트",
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
				"label": "프로젝트 플로우",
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
				"label": "앱 로그인",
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
				"label": "앱 등록",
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
				"label": "크레딧",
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
				"label": "이메일 인증",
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
				"label": "전화 인증",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/phone-validations/phone-validations",
						"label": "전화번호 검증"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/the-phone-validation-object",
						"label": "전화번호 검증 객체"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-manual-phone-validation",
						"label": "수동 전화번호 검증 생성"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/create-a-phone-validation",
						"label": "전화번호 검증 생성"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/retrieve-a-phone-validation",
						"label": "전화번호 검증 조회"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/list-all-phone-validations",
						"label": "모든 전화번호 검증 목록"
					},
					{
						"type": "doc",
						"id": "resources/phone-validations/validate-a-phone-validation",
						"label": "전화번호 검증 확인"
					},
					{
						"type": "doc",
						"id": "phone-validations/sms-and-whatsapp-prices",
						"label": "SMS & WhatsApp 요금"
					}
				]
			},
			{
				"type": "category",
				"label": "지원 티켓",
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
				"label": "비용 센터",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/cost-centers/cost-centers",
						"label": "비용 센터"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/the-cost-center-object",
						"label": "비용 센터 객체"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/create-a-cost-center",
						"label": "비용 센터 만들기"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/retrieve-a-cost-center",
						"label": "비용 센터 조회"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/list-all-cost-centers",
						"label": "비용 센터 목록"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/update-a-cost-center",
						"label": "비용 센터 수정"
					},
					{
						"type": "doc",
						"id": "resources/cost-centers/delete-a-cost-center",
						"label": "비용 센터 비활성화"
					}
				]
			},
			{
				"type": "category",
				"label": "팀 및 접근 관리",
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
				"label": "웹훅",
				"collapsible": true,
				"items": [
					{
						"type": "doc",
						"id": "resources/webhooks/webhooks",
						"label": "웹훅"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-integration",
						"label": "웹훅 연동"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-enroll-kyc-webhooks",
						"label": "Smart Enroll (KYC) 웹훅"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-fleet-webhooks",
						"label": "SmartFleet 웹훅"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/smart-reports-webhooks",
						"label": "SmartReports 웹훅"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/reports-b2c-webhooks",
						"label": "Reports B2C 웹훅"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/supported-events",
						"label": "지원되는 이벤트"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/the-webhook-object",
						"label": "Webhook 객체"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/create-a-webhook",
						"label": "Webhook 생성"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/retrieve-a-webhook",
						"label": "Webhook 조회"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/list-all-webhooks",
						"label": "모든 Webhook 목록 조회"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/update-a-webhook",
						"label": "Webhook 수정"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/delete-a-webhook",
						"label": "Webhook 삭제"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/test-a-webhook",
						"label": "Webhook 테스트"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/rotate-webhook-secret",
						"label": "Webhook 시크릿 순환"
					},
					{
						"type": "doc",
						"id": "resources/webhooks/webhook-events",
						"label": "Webhook 이벤트 및 재전송"
					},
					webhookEventsSidebar.ko
				]
			},
			{
				"type": "category",
				"label": "데이터 보존 및 삭제",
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
				"label": "개인정보 처리방침"
			},
			{
				"type": "doc",
				"id": "legal/terms-and-conditions",
				"label": "이용약관"
			},
			{
				"type": "doc",
				"id": "legal/service-level-agreement",
				"label": "서비스 수준 계약"
			},
			{
				"type": "doc",
				"id": "legal/billing-policy",
				"label": "크레딧 청구 및 소비 정책"
			},
			{
				"type": "doc",
				"id": "legal/verifik-for-enterprises-hub-eng",
				"label": "Verifik for Enterprises HUB"
			},
			{
				"type": "doc",
				"id": "legal/smartcheck-terms-and-conditions-of-use",
				"label": "SmartCheck 이용약관"
			}
		]
	},
	{
		"type": "category",
		"label": "로드맵",
		"collapsible": true,
		"collapsed": true,
		"items": [
			{
				"type": "doc",
				"id": "roadmap/roadmap-2026",
				"label": "2026 로드맵"
			}
		]
	},
	{
		"type": "category",
		"label": "레퍼런스",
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
