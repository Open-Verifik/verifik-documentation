// @ts-check

/**
 * Korean sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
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
			label: "홈",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "API 레퍼런스",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "AI 및 MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "에이전트 스킬",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "인터랙티브 데모",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDK 및 라이브러리",
		},
		{
			type: "doc",
			id: "plans-and-pricing/plans-and-pricing",
			label: "요금제 및 가격",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "변경 로그",
		},
		{
			type: "category",
			label: "인증",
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
			label: "클라이언트",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/account-information",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Smart 제품",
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
							label: "개요",
						},
						"smart-reports/visual-walkthrough",
						"smart-reports/headless-api-guide",
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "보고서",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "SmartReport 실행",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "SmartReport 목록 조회",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "SmartReport 생성",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "SmartReport 단건 조회",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "SmartReport 수정",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "SmartReport 삭제",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "SmartReport PDF 생성",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "SmartReport PDF 다운로드",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "SmartReport HTML 조회",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "SmartReport 이메일 전송",
								},
							],
						},
						{
							type: "category",
							label: "보고서 템플릿",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-templates",
									label: "보고서 템플릿 목록 조회",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-report-template",
									label: "보고서 템플릿 생성",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-report-template",
									label: "보고서 템플릿 조회",
								},
								"smart-reports/get-branding-entitlement",
								{
									type: "doc",
									id: "smart-reports/update-a-report-template",
									label: "보고서 템플릿 수정",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-report-template",
									label: "보고서 템플릿 삭제",
								},
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "템플릿 레이아웃 AI 생성",
								},
								"smart-reports/preview-template-html",
								"smart-reports/introspect-sample-data",
								{
									type: "doc",
									id: "smart-reports/list-theme-starters",
									label: "스타터 테마 목록 조회",
								},
								"smart-reports/list-score-profiles",
								"smart-reports/list-simulated-responses",
								"smart-reports/retrieve-simulated-response",
								{
									type: "doc",
									id: "smart-reports/send-template-sample",
									label: "템플릿 샘플 이메일 전송",
								},
								{
									type: "doc",
									id: "smart-reports/download-template-sample",
									label: "템플릿 샘플 PDF 다운로드",
								},
							],
						},
						{
							type: "category",
							label: "프리셋 및 배치 구성",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-presets",
									label: "보고서 프리셋 목록 조회",
								},
								"smart-reports/clone-a-report-preset",
								{
									type: "doc",
									id: "smart-reports/list-batch-configurations",
									label: "배치 구성 목록 조회",
								},
								"smart-reports/create-a-batch-configuration",
								"smart-reports/retrieve-a-batch-configuration",
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "입력 스키마 조회",
								},
								"smart-reports/update-a-batch-configuration",
								"smart-reports/delete-a-batch-configuration",
							],
						},
						{
							type: "category",
							label: "배치 실행",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-smart-batches",
									label: "배치(SmartBatch) 목록 조회",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-batch",
									label: "SmartBatch 생성",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "파일로 SmartBatch 생성",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "SmartBatch 조회",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "SmartBatch 수정",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "SmartBatch 삭제",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "SmartBatch 시작",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "SmartBatch 비용 예상",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "SmartBatch 진행 상황 조회",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "SmartBatch 일시 중지",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "SmartBatch 재개",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "실패한 행 재시도",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "행 단계 재시도",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "SmartBatch 취소",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "SmartBatch 행 추가",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "배치 행 보고서 조회",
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
							label: "Step-Up 인증",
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
			label: "생체인식 및 라이브니스",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID 및 얼굴 생체인식",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID (영지식 증명)",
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
							label: "얼굴 비교",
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
							label: "얼굴 검색",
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
					label: "사람 (CRUD)",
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
					label: "컬렉션 (CRUD)",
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
					label: "생체인식 검증 (CRUD)",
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
					label: "문서 진위 검증 (CRUD)",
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
					label: "문서 스캔 및 OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/scan-prompt",
						"ocr-engines/scan-studio",
						{
							type: "category",
							label: "Scan Prompt 템플릿 (CRUD)",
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
					label: "문서 검증 (CRUD)",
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
			label: "커뮤니케이션",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "이메일 OTP",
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
			label: "신원 검증",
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
					label: "🇦🇷 아르헨티나",
				},
				{
					type: "doc",
					id: "identity/argentina-extra",
					label: "🇦🇷 아르헨티나 — 확장 신원",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 볼리비아",
				},
				{
					type: "doc",
					id: "identity/identity-brazil",
					label: "🇧🇷 브라질",
				},
				{
					type: "doc",
					id: "identity/canada",
					label: "🇨🇦 캐나다",
				},
				{
					type: "doc",
					id: "identity/chile",
					label: "🇨🇱 칠레",
				},
				{
					type: "doc",
					id: "identity/chile-taxpayer",
					label: "🇨🇱 칠레 — 납세자(RUT)",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 칠레 — 신분증 유효성 검증",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 콜롬비아",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombia-identity-documents-guide",
					label: "🇨🇴 콜롬비아 신분증 가이드",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 국민ID (확장)",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 선거청 유효성 증명",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 콜롬비아 — 이름으로 시민 조회 (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 콜롬비아 — 세둘라 바코드 (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 콜롬비아 — Registraduría(SCCRC) 시민 조회",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 콜롬비아 — 일련번호로 민사 등록",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 콜롬비아 — 혼인 민사 등록",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 외국인 CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 PEP (특별 체류)",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 PPT (임시 보호)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 PEP 조회 (AML)",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "콜롬비아 — PEP 선거 후보",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "콜롬비아 — PEP 정당 임원",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "콜롬비아 — PEP 정부 구조",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "콜롬비아 — PEP 외교단",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "콜롬비아 — PEP 재외 공관",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 군 복무 기록",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 콜롬비아 — 시민증 상태",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 콜롬비아 — 전기·기계 면허",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 콜롬비아 — CPAE 면허",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 콜롬비아 — CPIQ 면허",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 콜롬비아 — SST 면허",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 코스타리카",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 코스타리카 — 투표 장소",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 도미니카 공화국",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 에콰도르",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 에콰도르 — 투표 장소",
				},
				{
					type: "doc",
					id: "identity/el-salvador",
					label: "🇸🇻 엘살바도르",
				},
				{
					type: "doc",
					id: "identity/guatemala",
					label: "🇬🇹 과테말라",
				},
				{
					type: "doc",
					id: "identity/guatemala-extra",
					label: "🇬🇹 과테말라 — 추가 정보",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 온두라스",
				},
				{
					type: "doc",
					id: "identity/honduras/votacion",
					label: "🇭🇳 온두라스 — 투표 장소",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 멕시코 시민",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 멕시코 — CURP로 RFC 조회",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 멕시코 — ISSSTE 가입 정보",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 멕시코 — INE 검증",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 멕시코 — INE OCR",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 멕시코 — 전문 면허",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 멕시코 — 학업 증명서 (folio)",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 파나마",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 파나마 — 변호사 적격",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 파나마 — JTIA 면허",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 파라과이",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 페루",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 페루 외국인 CE",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 페루 DNI(확장)",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 페루 — RENACYT와 학위",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 스페인",
				},
				{
					type: "doc",
					id: "identity/united-states",
					label: "🇺🇸 미국",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 미국 — 운전면허 바코드 (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 미국 — 운전면허 바코드 교차 확인",
				},
				{
					type: "doc",
					id: "identity/uruguay",
					label: "🇺🇾 우루과이",
				},
				{
					type: "doc",
					id: "identity/venezuela",
					label: "🇻🇪 베네수엘라",
				},
				{
					type: "doc",
					id: "identity/venezuela-foreigner-id",
					label: "🇻🇪 베네수엘라 — 외국인 신분증(CEVE)",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 호주 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 체코 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 덴마크 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 에스토니아 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 프랑스 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 노르웨이 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 폴란드 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 루마니아 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 슬로바키아 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 미국 — 개인·개인사업자",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "LATAM — 교육 점수",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 IP 지리적 위치",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 전화번호 조회",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 전 세계 — 전화 기본 조회",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 전 세계 — 전화 소셜 조회",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 전 세계 — 전화 기반 신원 보강",
				},
			],
		},
		{
			type: "category",
			label: "기업 검증",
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
					label: "🇦🇷 아르헨티나",
				},
				{
					type: "doc",
					id: "business-validation/bolivia",
					label: "🇧🇴 볼리비아",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-brazil",
					label: "🇧🇷 브라질",
				},
				{
					type: "doc",
					id: "business-validation/canada",
					label: "🇨🇦 캐나다",
				},
				{
					type: "doc",
					id: "business-validation/chilean",
					label: "🇨🇱 칠레",
				},
				{
					type: "doc",
					id: "business-validation/colombia-dian-verification",
					label: "🇨🇴 콜롬비아 — 세금 정보 확인 (DIAN)",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 콜롬비아 — 허위 공급자",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 콜롬비아 — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 콜롬비아 — 금융 회생",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 콜롬비아 — 연대 제재",
				},
				{
					type: "doc",
					id: "business-validation/colombia-legal-invoicer-verification",
					label: "🇨🇴 콜롬비아 — DIAN 전자 청구",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-colombia-rues-v3",
					label: "🇨🇴 콜롬비아 — RUES 기업 조회 (v3)",
				},
				{
					type: "doc",
					id: "business-validation/rues-complete-v3",
					label: "🇨🇴 콜롬비아 — RUES 전체 검증",
				},
				{
					type: "doc",
					id: "business-validation/costa-rica",
					label: "🇨🇷 코스타리카",
				},
				{
					type: "doc",
					id: "business-validation/ecuador",
					label: "🇪🇨 에콰도르",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 유럽 연합 — VIES 부가세 검증",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 프랑스 — SIRENE 기업 등록부",
				},
				{
					type: "doc",
					id: "business-validation/mexico",
					label: "🇲🇽 멕시코",
				},
				{
					type: "doc",
					id: "business-validation/panama",
					label: "🇵🇦 파나마",
				},
				{
					type: "doc",
					id: "business-validation/paraguay",
					label: "🇵🇾 파라과이",
				},
				{
					type: "doc",
					id: "business-validation/peru",
					label: "🇵🇪 페루",
				},
				{
					type: "doc",
					id: "business-validation/spain",
					label: "🇪🇸 스페인",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 스페인 — 세금 번호 검증 (NIF / NIE / CIF)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 영국 — 기업 조회",
				},
				{
					type: "doc",
					id: "business-validation/united-states",
					label: "🇺🇸 미국",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 전 세계 — 법인식별기호 (GLEIF LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 호주 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 벨기에 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 체코 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 덴마크 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 도미니카 공화국 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 에스토니아 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 핀란드 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 이스라엘 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 일본 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 라트비아 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 뉴질랜드 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 노르웨이 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 폴란드 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 포르투갈 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 푸에르토리코 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 루마니아 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 싱가포르 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 슬로바키아 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 스위스 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 대만 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 트리니다드 토바고 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 우루과이 — 법인 등기",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 베네수엘라 — 법인 등기",
				},
			],
		},
		{
			type: "category",
			label: "차량 검증",
			link: {
				type: "doc",
				id: "vehicle-validation/vehicle-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "🇦🇷 아르헨티나",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/argentina",
							label: "개요",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-vehicle-v3",
							label: "차량 v3",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-traffic-infractions",
							label: "부에노스아이레스 - 교통 위반",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-buenos-aires-technical-inspection",
							label: "부에노스아이레스 - 기술 검사",
						},
						{
							type: "doc",
							id: "vehicle-validation/argentina/vehicle-validation-argentina-rto",
							label: "RTO 차량 검사",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/bolivia",
					label: "🇧🇴 볼리비아",
				},
				{
					type: "doc",
					id: "vehicle-validation/vehicle-validation-brazil",
					label: "🇧🇷 브라질",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile",
					label: "🇨🇱 칠레",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-transport-vehicle",
					label: "🇨🇱 칠레 — 대중교통 차량",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-technical-review",
					label: "🇨🇱 칠레 — 차량 기술 검사",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap",
					label: "🇨🇱 칠레 — 차량 SOAP",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-soap-plate",
					label: "🇨🇱 칠레 — 차량 SOAP (번호판)",
				},
				{
					type: "doc",
					id: "vehicle-validation/chile/vehicle-validation-chile-vehicle-stolen",
					label: "🇨🇱 칠레 — 도난 차량",
				},
				{
					type: "category",
					label: "🇨🇴 콜롬비아",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/colombia",
							label: "개요",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxes",
							label: "보고타 — 차량세",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-fines",
							label: "보고타 — 차량 과태료",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-medellin-vehicle-fines",
							label: "메데인 - 교통 벌금",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-vehicle-accidentality",
							label: "보고타 — 사고 이력",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-pico-y-placa",
							label: "보고타 — 피코이플라카",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-plate",
							label: "보고타 — 택시（번호판）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-bogota-taxi-drivers-by-control-card",
							label: "보고타 - 택시（관리 카드）",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-values-by-plate",
							label: "Fasecolda — 번호판 차량 가치",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-vehicle-by-code",
							label: "Fasecolda — 코드별 차량 가치",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/colombia-fasecolda-claims-verification",
							label: "Fasecolda — 보험 청구",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate",
							label: "RUNT — 차량 확인",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-only",
							label: "RUNT — 번호판만 차량 조회",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sibga-vehicle-valuation",
							label: "SIBGA — 상업 평가액",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-plate-simplified",
							label: "RUNT — 차량 확인(간편)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehiculo",
							label: "RUNT — 차량 확인(기본)",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-owners",
							label: "RUNT — 번호판별 소유자",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-by-vin",
							label: "RUNT — VIN 차량 확인",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-vehicle-soat-rtm",
							label: "RUNT - SOAT 및 RTM",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-fines",
							label: "SIMIT - 과태료",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-comparendo-details",
							label: "SIMIT - 범칙금 상세",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-agreements",
							label: "SIMIT - 분할 납부 합의",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-resolutions",
							label: "SIMIT - 결의",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-suspensiones",
							label: "SIMIT — 면허 정지",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-document",
							label: "SIMIT - 신분증 기반 일반 조회",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-simit-general-query-by-plate",
							label: "SIMIT - 번호판 기반 일반 조회",
						},
						{
							type: "doc",
							id: "vehicle-validation/colombia/vehicle-validation-colombia-sisconmp-trainings",
							label: "SISCONMP — 운송 검증",
						},
					],
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica",
					label: "🇨🇷 코스타리카",
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica/traffic-infractions",
					label: "🇨🇷 코스타리카 — 교통 위반",
				},
				{
					type: "doc",
					id: "vehicle-validation/canada/ontario-plate",
					label: "🇨🇦 캐나다 — 온타리오 번호판 만료",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador",
					label: "🇪🇨 에콰도르",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 에콰도르 — 번호판 차량 v3",
				},
				{
					type: "doc",
					id: "vehicle-validation/mexico",
					label: "🇲🇽 멕시코",
				},
				{
					type: "doc",
					id: "vehicle-validation/paraguay",
					label: "🇵🇾 파라과이",
				},
				{
					type: "doc",
					id: "vehicle-validation/spain",
					label: "🇪🇸 스페인",
				},
				{
					type: "category",
					label: "🇵🇪 페루",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/peru",
							label: "개요",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-information",
							label: "차량(번호판)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-v3",
							label: "차량(번호판 v3)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-insurance",
							label: "SOAT 보험",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-setare-arequipa",
							label: "SETARE 아레키파 허가",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-citv",
							label: "차량 기술검사 (CITV)",
						},
						{
							type: "doc",
							id: "vehicle-validation/peru/peru-vehicle-sat-captura",
							label: "차량 압류 명령 (SAT 리마)",
						},
					],
				},
				{
					type: "category",
					label: "🇺🇸 미국",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-by-vin",
							label: "VIN으로 차량 조회",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 미국 — 차량 안전 리콜",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "운전면허",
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
					label: "🇨🇴 콜롬비아 — RUNT 운전면허 (Premium)",
				},
				{
					type: "doc",
					id: "vehicle-validation/colombia/vehicle-validation-colombia-runt-drivers-license-basic",
					label: "🇨🇴 콜롬비아 — RUNT 운전면허 (Basic)",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license",
					label: "🇨🇱 칠레 — 운전면허",
				},
				{
					type: "doc",
					id: "driver-validation/chile-driver-license-block",
					label: "🇨🇱 칠레 — 운전면허 정지 및 차단 등록부 (Registro Civil)",
				},
				{
					type: "doc",
					id: "driver-validation/peru-driver-license",
					label: "🇵🇪 페루 — 운전면허",
				},
				{
					type: "doc",
					id: "driver-validation/florida-driver-license",
					label: "🇺🇸 플로리다주 — 운전면허",
				},
				{
					type: "doc",
					id: "driver-validation/kansas-driver-license",
					label: "🇺🇸 캔자스주 — 운전면허",
				},
				{
					type: "doc",
					id: "driver-validation/ontario-driver-license",
					label: "🇨🇦 온타리오 — 운전면허",
				},
			],
		},
		{
			type: "category",
			label: "배경 조회",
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
					label: "🇧🇷 브라질",
				},
				{
					type: "doc",
					id: "background-check/argentina-certificate-verify",
					label: "🇦🇷 범죄 경력 증명",
				},
				{
					type: "doc",
					id: "background-check/chile-certificate-verify",
					label: "🇨🇱 칠레 — 시민 등록 증명서",
				},
				{
					type: "doc",
					id: "background-check/chile-antecedentes",
					label: "🇨🇱 칠레 — 범죄경력 증명서",
				},
				{
					type: "doc",
					id: "background-check/chile-d80",
					label: "🇨🇱 칠레 — 운송 등록부 (D80)",
				},
				{
					type: "doc",
					id: "background-check/united-states-passport-entries",
					label: "🇺🇸 미국 — 여권 및 미국 입국 기록",
				},
				{
					type: "doc",
					id: "background-check/colombia-public-contracts",
					label: "🇨🇴 공공 계약",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-record-check",
					label: "🇨🇴 경찰 기록 조회",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures",
					label: "🇨🇴 RNMC 시정 조치",
				},
				{
					type: "doc",
					id: "background-check/colombia-police-compliance-corrective-measures-premium",
					label: "🇨🇴 콜롬비아 — 경찰 RNMC 프리미엄",
				},
				{
					type: "doc",
					id: "background-check/colombia-comptroller-certificate",
					label: "🇨🇴 감사원 증명",
				},
				{
					type: "doc",
					id: "background-check/colombia-disciplinary-records-attorneys-office",
					label: "🇨🇴 징계 기록",
				},
				{
					type: "doc",
					id: "background-check/colombia-inpec",
					label: "🇨🇴 콜롬비아 — INPEC 수감 기록",
				},
				{
					type: "doc",
					id: "background-check/colombia-rui",
					label: "🇨🇴 콜롬비아 — RUI 분류",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 콜롬비아 — 징계 제재 (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 콜롬비아 — 반부패 투명성 (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 콜롬비아 — 형 집행 법원 (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 페루 — 정치적 주요 인물 (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 브라질 — 정치적 주요 인물 (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 칠레 — 정치적 주요 인물 (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 아르헨티나 — 정치적 주요 인물 (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 파나마 — 정치적 주요 인물 (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 벨기에 — PEP",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 볼리비아 — PEP",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 벨라루스 — PEP",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 캐나다 — PEP",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 코스타리카 — PEP",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 쿠바 — PEP",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 독일 — PEP",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 에콰도르 — PEP",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 에스토니아 — PEP",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 스페인 — PEP",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 핀란드 — PEP",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 프랑스 — PEP",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 과테말라 — PEP",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 온두라스 — PEP",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 아이슬란드 — PEP",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 리투아니아 — PEP",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 라트비아 — PEP",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 멕시코 — PEP",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 니카라과 — PEP",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 네덜란드 — PEP",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 노르웨이 — PEP",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 폴란드 — PEP",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 파라과이 — PEP",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 스웨덴 — PEP",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 엘살바도르 — PEP",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 우루과이 — PEP",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 베네수엘라 — PEP",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 글로벌 — PEP",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 부정적 언론 보도 및 Google News RSS",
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
					label: "🌐 CIA 세계 지도자 (PEP)",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 미국 통합 심사 목록 (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 DSS 지명수배 (Rewards for Justice)",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 비밀경호국 지명수배",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 미 국무부 테러리스트 및 배제 목록",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 SEC 제재 및 집행",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 EU 테러리스트 (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 EU 금융 제재 (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 영국 OFSI 통합 제재",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 세계은행 자격 정지 목록",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 미주개발은행(IDB) 제재",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 ICIJ 역외 유출 데이터베이스",
				},
				{
					type: "category",
					label: "감시 목록 및 제재",
					collapsible: true,
					collapsed: true,
					items: [
						{
							type: "category",
							label: "미국",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/anti-kleptocracy-visa",
									label: "🇺🇸 부패 척결 및 인권 비자 제한",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 CBP 반출보류명령 및 판정",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 FinCEN 311 및 9714 특별조치",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 국무부 쿠바 제한 명단",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 미국 DDTC의 AECA 제재(디바먼트)",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 미국 DDTC 과태료 및 감독 합의",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 미국 국방부 중국 군산복합 기업",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 미국 FCC 커버드 리스트",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 미국 FDIC 파산 은행",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 미국 연방준비제도 집행 조치",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 미국 FINRA 집행 조치",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 미국 ICE 주요 지명수배자",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 미국 OCC 집행 조치",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 미국 반보이콧 준수국 요청자 명단",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 미국 SAM 조달 배제",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 미국 특별 법률 배제",
								},
							],
						},
						{
							type: "category",
							label: "유럽연합",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 EU 통합 여행금지",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 EU 이사회 관보 제재 대상",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 EU ESMA 제재",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 EU ESMA 거래정지 및 상장폐지",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 EU 제재 지도",
								},
							],
						},
						{
							type: "category",
							label: "국제",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/argentina-repet",
									label: "🇦🇷 아르헨티나 RePET 제재",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 호주 제재 통합 명단",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 오스트리아 국립은행 테러자금조달 제한",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 아제르바이잔 국내 명단",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 벨기에 금융제재",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 불가리아 관심 인물",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 캐나다 자율제재 통합 명단",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 캐나다 부패 외국공직자 자산동결법",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 캐나다 등재 테러 단체",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 캐나다 지정 연구기관",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 중국 제재 연구 명단",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 체코 국가 제재",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 이집트 국내 테러 명단",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 에스토니아 국제제재법 명단",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 프랑스 AMF 불법 금융서비스 명단",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 프랑스 AMF 규제 제재",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 프랑스 국가 자산동결 명부",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 조지아 오트호조리아–타투나슈빌리 명단",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 독일 BKA 지명수배자",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 건지 FSC 금지 및 결격 이사",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 인도 NSE 제재 대상",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 인도 내무부 금지 단체",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 인도네시아 테러 용의자 명단(DTTOT)",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 이란 제재 명단",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 아일랜드 불법단체 탄압 명령",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 맨섬 FSA 결격 이사",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 이스라엘 제재 암호자산 지갑 명단",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 이스라엘 테러 단체 및 미승인 단체",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 이스라엘 대량살상무기 유통·자금조달 지정",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 일본 경제제재 및 적격자 명단",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 일본 METI 최종사용자 명단",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 카자흐스탄 테러 및 테러자금조달 명단",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 키르기스 국가 명단",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 라트비아 FIU 제재",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 라트비아 마그니츠키법 제재 명단",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 리투아니아 지정인 – 마그니츠키 개정",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 리투아니아 불법 금융서비스",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 리투아니아 불법 도박업자",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 리투아니아 국제제재",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 룩셈부르크 행정제재",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 말레이시아 금융소비자 경보 명단",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 말레이시아 내무부 제재 명단",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 말레이시아 증권위원회 AOB 집행",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 말레이시아 증권위원회 투자자 경보 명단",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 몰도바 제재 – 테러와 대량살상무기",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 모나코 국가 자금동결 명단",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 네팔 금지 개인 또는 단체",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 네덜란드 국가 테러 제재 명단",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 네덜란드 경찰 국가 수배 명단",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 뉴질랜드 지정 테러 단체",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 뉴질랜드 러시아 제재",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 나이지리아 제재 명단",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 노르웨이 중앙은행 관찰 및 배제",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 OHCHR 서안지구 정착촌 관련 기업",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 파키스탄 NACTA 금지 인물",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 팔레스타인 통화청 현지 동결 명단",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 필리핀 코르디예라 지역 주요 수배자",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 필리핀 SEC 권고",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 제재 대상 폴란드 개인·단체 명단",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 폴란드 제재 – 자금세탁과 테러자금조달",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 카타르 제재 개인·단체 통합 기록",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 루마니아 테러 용의자, 결정 1.272/2005",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 세르비아 국내 지정인 명단",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 싱가포르 표적 금융제재",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 남아프리카 표적 금융제재",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 남아프리카 수배자",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 스페인 국립경찰 주요 수배 명단",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 스위스 FINMA 최종 결정",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 스위스 FINMA 경고 명단",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 스위스 SECO 제재와 금수",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 태국 지정인 명단",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 튀르키예 자산동결 제재 명단(MASAK)",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 튀르키예 내무부 테러 수배 명단",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 영국 Companies House 결격 이사",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 영국 HMT/OFSI 투자 금지",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 영국 NCA 주요 수배자",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 영국 금지 테러 단체",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 우크라이나 NSDC 국가 제재 등록부",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 우크라이나 SFMS 블랙리스트",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 아랍에미리트 현지 테러 명단",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "감시 목록 — 브라질 BCB 결격",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "감시 목록 — 브라질 TCU 공직 결격",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "감시 목록 — FBI Lazarus 암호자산 지갑",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "감시 목록 — ransomwhe.re 랜섬웨어 주소",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "선거 기록",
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
					label: "🇨🇴 콜롬비아 — 투표 장소 (Registraduría)",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 인도 — EPIC (Voter ID) 이름 조회",
				},
				{
					type: "doc",
					id: "legal/voting-eci-epic",
					label: "🇮🇳 인도 — EPIC 투표소 위치",
				},
			],
		},
		{
			type: "category",
			label: "보건",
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
					label: "🇦🇷 아르헨티나 — 보건 전문가 (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 브라질 — 의료 전문가 (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 칠레 — 보건 전문가 (RNPI)",
				},
				{
					type: "doc",
					id: "legal/health",
					label: "🇨🇴 콜롬비아 — 보건 API",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 콜롬비아 — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 콜롬비아 — ADRES",
				},
				{
					type: "doc",
					id: "legal/verify-colombian-affiliations",
					label: "🇨🇴 콜롬비아 — 보건 및 사회보장",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 멕시코 — 보건 면허",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 파나마 — 보건 전문가 (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 HHS OIG 보건 제외 목록 (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "법률 검증",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/lawyer-verification",
					label: "🇨🇴 콜롬비아 변호사 확인",
				},
				{
					type: "doc",
					id: "legal/colombian-legal-processes",
					label: "🇨🇴 콜롬비아 소송 절차",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 콜롬비아 — 소송 전 조정 및 파산",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-records",
					label: "🇨🇴 콜롬비아 — 사법 기록",
				},
				{
					type: "doc",
					id: "legal/retrieve-details-of-a-legal-process-by-number",
					label: "🇨🇴 콜롬비아 소송 상세",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 콜롬비아 — radicado 사건 조회",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 콜롬비아 — SAMAI 기관",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 콜롬비아 — SAMAI 사건",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 콜롬비아 — 사법 공고",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 콜롬비아 — radicado 기일",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 콜롬비아 — 기일 일정",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 콜롬비아 — Fiscalía 사건",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 콜롬비아 — TYBA 사건",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 콜롬비아 — 사법 모니터링",
				},
				{
					type: "doc",
					id: "legal/certificate-of-validity-for-legal-professionals",
					label: "🇨🇴 콜롬비아 법률 전문가 유효성",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 콜롬비아 — 서류로 COPNIA 조회",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 콜롬비아 — 등록 번호로 COPNIA 조회",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-number",
					label: "🇨🇴 콜롬비아 — 번호로 공무원 조회 (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-public-servant-by-name",
					label: "🇨🇴 콜롬비아 — 이름으로 공무원 조회 (SIGEP)",
				},
			],
		},
		{
			type: "category",
			label: "리소스",
			collapsible: true,
			collapsed: true,
			items: [
				"resources/app-features/app-features",
				{
					type: "category",
					label: "프로젝트",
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
					label: "프로젝트 플로우",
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
					label: "앱 로그인",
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
					label: "앱 등록",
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
					label: "크레딧",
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
					label: "이메일 인증",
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
					label: "전화 인증",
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
					label: "지원 티켓",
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
					label: "사용량 API",
				},
				{
					type: "category",
					label: "비용 센터",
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
					label: "팀 및 접근 관리",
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
					label: "웹훅",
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
							label: "Webhook 조회",
						},
						"resources/webhooks/list-all-webhooks",
						{
							type: "doc",
							id: "resources/webhooks/update-a-webhook",
							label: "Webhook 수정",
						},
						{
							type: "doc",
							id: "resources/webhooks/delete-a-webhook",
							label: "Webhook 삭제",
						},
						"resources/webhooks/test-a-webhook",
						"resources/webhooks/rotate-webhook-secret",
						"resources/webhooks/webhook-events",
						webhookEventsSidebar.ko,
					],
				},
				{
					type: "category",
					label: "데이터 보존 및 삭제",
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
			label: "로드맵",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "roadmap/roadmap-2026",
					label: "2026 로드맵",
				},
			],
		},
		{
			type: "category",
			label: "레퍼런스",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
