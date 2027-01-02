// @ts-check

/**
 * Spanish sidebar. Same categories, order and dropdown behaviour as sidebars.js (English).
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
			label: "Inicio",
		},
		{
			type: "doc",
			id: "quickstart",
			label: "Inicio rápido",
		},
		{
			type: "doc",
			id: "api-reference/overview",
			label: "Referencia API",
		},
		{
			type: "doc",
			id: "ai/mcp",
			label: "IA y MCP",
		},
		{
			type: "doc",
			id: "ai/skills",
			label: "Agent Skills",
		},
		{
			type: "doc",
			id: "demos/index",
			label: "Demos Interactivos",
		},
		{
			type: "doc",
			id: "sdks/index",
			label: "SDKs y Librerías",
		},
		{
			type: "doc",
			id: "when-to-use-verifik/when-to-use-verifik",
			label: "Cuándo usar Verifik",
		},
		{
			type: "doc",
			id: "planes-y-precios/planes-y-precios",
			label: "Planes y Precios",
		},
		{
			type: "doc",
			id: "changelog/index",
			label: "Historial de Cambios",
		},
		{
			type: "category",
			label: "Autenticación",
			collapsible: true,
			collapsed: true,
			items: [
				"autenticacion/api-key-acceso-por-email",
				"autenticacion/api-key-acceso-por-telefono",
				"autenticacion/renovar-tu-token-jwt",
				"autenticacion/crear-nuevo-token-y-revocar-tokens-previos",
			],
		},
		{
			type: "category",
			label: "Clientes",
			collapsible: true,
			collapsed: true,
			items: [
				"clients/informacion-cuenta",
				"getting-started/data-retention",
			],
		},
		{
			type: "category",
			label: "Productos Smart",
			collapsible: true,
			collapsed: true,
			items: [
				"smartcheck/verificacion-inteligente",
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
							label: "Descripción general",
						},
						"smart-reports/visual-walkthrough",
						"smart-reports/headless-api-guide",
						"smart-reports/mcp-and-ai-agents",
						{
							type: "category",
							label: "Reportes",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/run-a-smart-report",
									label: "Ejecutar un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/list-smart-reports",
									label: "Listar SmartReports",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-smart-report",
									label: "Crear un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-report",
									label: "Consultar un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-report",
									label: "Actualizar un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-report",
									label: "Eliminar un SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/generate-smart-report-pdf",
									label: "Generar PDF de SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/download-smart-report-pdf",
									label: "Descargar PDF de SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-smart-report-html",
									label: "Obtener HTML de SmartReport",
								},
								{
									type: "doc",
									id: "smart-reports/send-smart-report-email",
									label: "Enviar SmartReport por correo",
								},
							],
						},
						{
							type: "category",
							label: "Plantillas de Reportes",
							collapsible: true,
							items: [
								{
									type: "doc",
									id: "smart-reports/list-report-templates",
									label: "Listar plantillas de reportes",
								},
								{
									type: "doc",
									id: "smart-reports/create-a-report-template",
									label: "Crear plantilla de reporte",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-report-template",
									label: "Consultar plantilla de reporte",
								},
								"smart-reports/get-branding-entitlement",
								{
									type: "doc",
									id: "smart-reports/update-a-report-template",
									label: "Actualizar plantilla de reporte",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-report-template",
									label: "Eliminar plantilla de reporte",
								},
								{
									type: "doc",
									id: "smart-reports/generate-template-layout",
									label: "Generar diseño de plantilla (IA)",
								},
								"smart-reports/preview-template-html",
								"smart-reports/introspect-sample-data",
								"smart-reports/list-theme-starters",
								{
									type: "doc",
									id: "smart-reports/list-score-profiles",
									label: "Listar perfiles de puntuación",
								},
								"smart-reports/list-simulated-responses",
								{
									type: "doc",
									id: "smart-reports/retrieve-simulated-response",
									label: "Consultar respuesta simulada",
								},
								"smart-reports/send-template-sample",
								"smart-reports/download-template-sample",
							],
						},
						{
							type: "category",
							label: "Presets y Configuraciones de Lote",
							collapsible: true,
							items: [
								"smart-reports/list-report-presets",
								{
									type: "doc",
									id: "smart-reports/clone-a-report-preset",
									label: "Clonar preset de reporte",
								},
								"smart-reports/list-batch-configurations",
								{
									type: "doc",
									id: "smart-reports/create-a-batch-configuration",
									label: "Crear configuración de lote",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-batch-configuration",
									label: "Consultar configuración de lote",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-configuration-input-schema",
									label: "Obtener esquema de entrada",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-batch-configuration",
									label: "Actualizar configuración de lote",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-batch-configuration",
									label: "Eliminar configuración de lote",
								},
							],
						},
						{
							type: "category",
							label: "Ejecución por Lotes",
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
									label: "Crear SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/create-smart-batch-from-file",
									label: "Crear SmartBatch desde archivo",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-a-smart-batch",
									label: "Consultar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/update-a-smart-batch",
									label: "Actualizar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/delete-a-smart-batch",
									label: "Eliminar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/start-a-smart-batch",
									label: "Iniciar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/estimate-smart-batch-cost",
									label: "Estimar costo de SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/get-smart-batch-progress",
									label: "Consultar progreso de SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/pause-a-smart-batch",
									label: "Pausar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/resume-a-smart-batch",
									label: "Reanudar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retry-failed-batch-rows",
									label: "Reintentar filas fallidas",
								},
								{
									type: "doc",
									id: "smart-reports/retry-batch-row-steps",
									label: "Reintentar pasos de fila",
								},
								{
									type: "doc",
									id: "smart-reports/cancel-a-smart-batch",
									label: "Cancelar SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/append-smart-batch-rows",
									label: "Agregar filas a SmartBatch",
								},
								{
									type: "doc",
									id: "smart-reports/retrieve-batch-row-report",
									label: "Obtener reporte de fila",
								},
								{
									type: "doc",
									id: "smart-reports/get-configuration-batch-stats",
									label: "Estadísticas de lotes",
								},
							],
						},
					],
				},
				"smart-fleet/smart-fleet",
				{
					type: "category",
					label: "Check List",
					collapsible: true,
					collapsed: true,
					items: [
						"check-list/check-list",
						"check-list/check-list-guia-api",
						"check-list/listar-check-lists",
						"check-list/crear-un-check-list",
						"check-list/obtener-un-check-list",
						"check-list/actualizar-un-check-list",
						"check-list/eliminar-un-check-list",
					],
				},
				{
					type: "category",
					label: "SmartAccess",
					collapsible: true,
					collapsed: true,
					items: [
						"smartaccess/acceso-inteligente",
						"access/acceso",
						"access/consola-configuracion-y-playground",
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
						"access/oidc-y-jwks",
						"access/passkeys-magic-links-mfa",
						"access/portal-de-seguridad",
						"access/usuarios-sesiones-webhooks",
						"access/proteccion-bots-y-modo-ataque",
						{
							type: "category",
							label: "Autenticación Step-Up",
							link: {
								type: "doc",
								id: "access/autenticacion-step-up",
							},
							collapsible: true,
							collapsed: false,
							items: [
								"access/metodos-step-up",
							],
						},
						"access/uso-mau-y-sandbox",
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
						"smartenroll/smartenroll-flujo-kyc",
						"smartenroll/smartenroll-pantallas-nuevas",
						"smartenroll/smartenroll-reanudar",
						"smartenroll/smartenroll-admin-revision-kyc",
						"smartenroll/smartenroll-guia-api",
						"smartenroll/retencion-de-datos",
						"smart-enroll-auto-alojado/smart-enroll-self-hosted",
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
						"smartsign/guia-para-firmantes",
					],
				},
				{
					type: "category",
					label: "SmartBusiness",
					link: {
						type: "doc",
						id: "smartbusiness/smartbusiness",
					},
					collapsible: true,
					collapsed: true,
					items: ["smartbusiness/guia-para-empresas"],
				},
				"smart-scan/escaneo-inteligente",
			],
		},
		{
			type: "category",
			label: "Biometría y Vivacidad",
			link: {
				type: "doc",
				id: "biometrics/overview",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "category",
					label: "HumanID y Biometría Facial",
					collapsible: true,
					items: [
						{
							type: "category",
							label: "HumanID (Pruebas Zero-Knowledge)",
							collapsible: true,
							items: [
								"biometrics/pruebas-faciales-conocimiento-cero-resumen",
								"biometrics/humanauthn-vs-ur-codes",
								"biometrics/pruebas-faciales-conocimiento-cero-encriptar",
								"biometrics/pruebas-faciales-conocimiento-cero-encriptar-codigo-qr",
								"biometrics/pruebas-faciales-conocimiento-cero-desencriptar",
								"biometrics/pruebas-faciales-conocimiento-cero-vista-previa",
							],
						},
						"biometrics/requisitos-imagen-facial",
						"biometrics/deteccion-vitalidad",
						"biometrics/puntaje-vitalidad",
						{
							type: "category",
							label: "Comparación Facial",
							collapsible: true,
							items: [
								"biometrics/comparar",
								"biometrics/comparar-en-vivo",
								"biometrics/comparar-con-deteccion-vitalidad",
								"biometrics/verificar-cara",
							],
						},
						{
							type: "category",
							label: "Búsqueda Facial",
							collapsible: true,
							items: [
								"biometrics/buscar",
								"biometrics/buscar-cara-en-vivo",
								"biometrics/buscar-usuario-activo",
								"biometrics/buscar-recortes",
								"biometrics/face-validation",
							],
						},
					],
				},
				{
					type: "category",
					label: "Personas (CRUD)",
					link: {
						type: "doc",
						id: "resources/personas/personas",
					},
					collapsible: true,
					items: [
						"resources/personas/el-objeto-persona",
						"resources/personas/crear-una-persona",
						"resources/personas/crear-una-persona-con-deteccion-de-vida",
						"resources/personas/recuperar-una-persona",
						"resources/personas/listar-todas-las-personas",
						"resources/persons/lookup-a-person",
						"resources/persons/update-a-person",
						"resources/personas/eliminar-una-persona",
					],
				},
				{
					type: "category",
					label: "Colecciones (CRUD)",
					collapsible: true,
					items: [
						"resources/colecciones/el-objeto-coleccion",
						"resources/colecciones/crear-una-coleccion",
						"resources/colecciones/recuperar-una-coleccion",
						"resources/colecciones/listar-todas-las-colecciones",
						"resources/colecciones/actualizar-una-coleccion",
						"resources/colecciones/eliminar-una-coleccion",
					],
				},
				{
					type: "category",
					label: "Validaciones Biométricas (CRUD)",
					link: {
						type: "doc",
						id: "resources/validaciones-biometricas/validaciones-biometricas",
					},
					collapsible: true,
					items: [
						"resources/validaciones-biometricas/el-objeto-validacion-biometrica",
						"resources/validaciones-biometricas/crear-una-validacion-biometrica",
						"resources/validaciones-biometricas/recuperar-una-validacion-biometrica",
						"resources/validaciones-biometricas/listar-todas-las-validaciones-biometricas",
						"resources/validaciones-biometricas/actualizar-una-validacion-biometrica",
						"resources/validaciones-biometricas/eliminar-una-validacion-biometrica",
					],
				},
				{
					type: "category",
					label: "Vivacidad de Documentos (CRUD)",
					link: {
						type: "doc",
						id: "resources/vivacidad-documentos/vivacidad-documentos",
					},
					collapsible: true,
					items: [
						"resources/vivacidad-documentos/puntuacion-y-analisis-forense",
						"resources/vivacidad-documentos/captura-precios-y-confiabilidad",
						"resources/vivacidad-documentos/el-objeto-vivacidad-documento",
						"resources/vivacidad-documentos/crear-una-vivacidad-documento",
						"resources/vivacidad-documentos/recuperar-una-vivacidad-documento",
						"resources/vivacidad-documentos/listar-todas-las-vivacidades-documentos",
						"resources/vivacidad-documentos/eliminar-una-vivacidad-documento",
					],
				},
				{
					type: "category",
					label: "Escaneo de Documentos y OCR",
					collapsible: true,
					items: [
						"ocr-engines/scan-agent",
						"ocr-engines/escaneo-prompt",
						"ocr-engines/escaneo-estudio",
						{
							type: "category",
							label: "Plantillas Scan Prompt (CRUD)",
							collapsible: true,
							items: [
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-crear-una-plantilla",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-listar-plantillas",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-actualizar-una-plantilla",
								"ocr-engines/scan-prompt/ocr-engines-scan-prompt-eliminar-una-plantilla",
							],
						},
					],
				},
				{
					type: "category",
					label: "Validaciones de Documentos (CRUD)",
					link: {
						type: "doc",
						id: "resources/validaciones-documentos/validaciones-documentos",
					},
					collapsible: true,
					items: [
						"resources/validaciones-documentos/el-objeto-validacion-documento",
						"resources/validaciones-documentos/crear-una-validacion-documento",
						"resources/validaciones-documentos/crear-validacion-documento-registro-aplicacion",
						"resources/validaciones-documentos/recuperar-una-validacion-documento",
						"resources/validaciones-documentos/listar-todas-las-validaciones-documentos",
						"resources/validaciones-documentos/actualizar-una-validacion-documento",
						"resources/validaciones-documentos/crear-una-validacion-nombre",
						"resources/validaciones-documentos/eliminar-una-validacion-documento",
					],
				},
			],
		},
		{
			type: "category",
			label: "Comunicación",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "communication/email-otp",
					label: "OTP por correo",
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
			label: "Verificación de identidad",
			link: {
				type: "doc",
				id: "identity/verificacion-identidad",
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
					label: "🇦🇷 Argentina - Extra",
				},
				{
					type: "doc",
					id: "identity/bolivia",
					label: "🇧🇴 Bolivia",
				},
				{
					type: "doc",
					id: "identity/brazil",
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
					label: "🇨🇱 Chile — Contribuyente (RUT)",
				},
				{
					type: "doc",
					id: "identity/chile-validate-documents",
					label: "🇨🇱 Chile — Validación de documento",
				},
				{
					type: "doc",
					id: "identity/colombia",
					label: "🇨🇴 Colombia",
				},
				{
					type: "doc",
					id: "validacion-identidad/colombia/guia-documentos-identidad-colombia",
					label: "🇨🇴 Guía de documentos de identidad",
				},
				{
					type: "doc",
					id: "identity/colombia-full-id",
					label: "🇨🇴 Colombia - ID Completo",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-certificate",
					label: "🇨🇴 Colombia - Certificado Registraduría",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-citizen-by-name",
					label: "🇨🇴 Colombia — Ciudadano por nombre (SCCRC)",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/colombian-cedula-barcode",
					label: "🇨🇴 Colombia — Código de barras cédula (PDF417)",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-registraduria",
					label: "🇨🇴 Colombia — Ciudadano vía Registraduría (SCCRC)",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-serial",
					label: "🇨🇴 Colombia — Registro civil por serial",
				},
				{
					type: "doc",
					id: "identity/colombia-registraduria-matrimonio",
					label: "🇨🇴 Colombia — Registro civil de matrimonio",
				},
				{
					type: "doc",
					id: "identity/colombia-ce",
					label: "🇨🇴 Colombia - CE",
				},
				{
					type: "doc",
					id: "identity/colombia-pep-id",
					label: "🇨🇴 Colombia — PEP",
				},
				{
					type: "doc",
					id: "identity/colombia-ppt",
					label: "🇨🇴 Colombia - PPT",
				},
				{
					type: "doc",
					id: "identity-validation/colombia/identity-validation-colombia-colombian-politically-exposed-persons",
					label: "🇨🇴 Colombia — PEP (AML)",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-electoral-candidates",
					label: "Colombia — PEP candidatos electorales",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-political-parties",
					label: "Colombia — PEP funcionarios de partidos políticos",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-government-structure",
					label: "Colombia — PEP estructura de gobierno",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-diplomatic-corps",
					label: "Colombia — PEP cuerpo diplomático",
				},
				{
					type: "doc",
					id: "background-check/colombia-pep-foreign-missions",
					label: "Colombia — PEP misiones en el exterior",
				},
				{
					type: "doc",
					id: "identity/colombia-situacion-militar",
					label: "🇨🇴 Colombia - Situación militar",
				},
				{
					type: "doc",
					id: "identity/colombia-cedula-vigencia",
					label: "🇨🇴 Colombia — Estado de cédula (CC)",
				},
				{
					type: "doc",
					id: "identity/colombia-electrical-mechanical-license",
					label: "🇨🇴 Colombia — Matrícula eléctrica y mecánica",
				},
				{
					type: "doc",
					id: "identity/colombia-cpae-license",
					label: "🇨🇴 Colombia — Matrícula CPAE",
				},
				{
					type: "doc",
					id: "identity/colombia-chemical-engineering-license",
					label: "🇨🇴 Colombia — Matrícula CPIQ",
				},
				{
					type: "doc",
					id: "identity/colombia-sst-license",
					label: "🇨🇴 Colombia — Licencia SST",
				},
				{
					type: "doc",
					id: "identity/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "identity/costa-rica/votacion",
					label: "🇨🇷 Costa Rica — Lugar de Votación",
				},
				{
					type: "doc",
					id: "identity/dominican-republic",
					label: "🇩🇴 República Dominicana",
				},
				{
					type: "doc",
					id: "identity/ecuador",
					label: "🇪🇨 Ecuador",
				},
				{
					type: "doc",
					id: "identity/ecuador/votacion",
					label: "🇪🇨 Ecuador — Lugar de votación",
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
					label: "🇬🇹 Guatemala - Extra",
				},
				{
					type: "doc",
					id: "identity/honduras",
					label: "🇭🇳 Honduras",
				},
				{
					type: "doc",
					id: "identidad/honduras/votacion",
					label: "🇭🇳 Honduras — Lugar de Votación",
				},
				{
					type: "doc",
					id: "identity/mexico",
					label: "🇲🇽 México — CURP",
				},
				{
					type: "doc",
					id: "identity/mexico-rfc",
					label: "🇲🇽 México — RFC por CURP",
				},
				{
					type: "doc",
					id: "identity/mexico-issste",
					label: "🇲🇽 México — Acreditación ISSSTE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine",
					label: "🇲🇽 México — Validación INE",
				},
				{
					type: "doc",
					id: "identity/mexico-ine-ocr",
					label: "🇲🇽 México — OCR INE",
				},
				{
					type: "doc",
					id: "identity/mexico-cedula-profesional",
					label: "🇲🇽 México — Cédula profesional",
				},
				{
					type: "doc",
					id: "identity/mexico-siged-certificado",
					label: "🇲🇽 México — Certificado de estudios (folio)",
				},
				{
					type: "doc",
					id: "identity/panama",
					label: "🇵🇦 Panamá",
				},
				{
					type: "doc",
					id: "identity/panama-lawyer-idoneidad",
					label: "🇵🇦 Panamá — Idoneidad de abogado",
				},
				{
					type: "doc",
					id: "identity/panama-jtia-license",
					label: "🇵🇦 Panamá — Licencia JTIA",
				},
				{
					type: "doc",
					id: "identity/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "identity/peru",
					label: "🇵🇪 Perú",
				},
				{
					type: "doc",
					id: "identity/peru-foreigner-id",
					label: "🇵🇪 Perú - Cédula de Extranjero",
				},
				{
					type: "doc",
					id: "identity/peru-full-id",
					label: "🇵🇪 Perú - ID Completo",
				},
				{
					type: "doc",
					id: "identity/peru-renacyt",
					label: "🇵🇪 Perú — RENACYT y grados",
				},
				{
					type: "doc",
					id: "identity/spain-citizen",
					label: "🇪🇸 España",
				},
				{
					type: "doc",
					id: "identity/estados-unidos",
					label: "🇺🇸 Estados Unidos",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-barcode",
					label: "🇺🇸 EE. UU. — Código de Barras Licencia (AAMVA PDF417)",
				},
				{
					type: "doc",
					id: "identity-validation/united-states/identity-validation-usa-driver-license-cross-check",
					label: "🇺🇸 EE. UU. — Verificación Cruzada Licencia (Frente vs Reverso)",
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
					label: "🇻🇪 Venezuela - Cédula de Extranjero",
				},
				{
					type: "doc",
					id: "identity/australia-citizen",
					label: "🇦🇺 Australia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/czechia-citizen",
					label: "🇨🇿 Chequia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/denmark-citizen",
					label: "🇩🇰 Dinamarca — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/estonia-citizen",
					label: "🇪🇪 Estonia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/france-citizen",
					label: "🇫🇷 Francia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/norway-citizen",
					label: "🇳🇴 Noruega — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/poland-citizen",
					label: "🇵🇱 Polonia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/romania-citizen",
					label: "🇷🇴 Rumania — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/slovakia-citizen",
					label: "🇸🇰 Eslovaquia — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/united-states-citizen",
					label: "🇺🇸 Estados Unidos — Ciudadano y autónomo",
				},
				{
					type: "doc",
					id: "identity/latam-education-score",
					label: "LATAM — Score de educación",
				},
				{
					type: "doc",
					id: "identity/identity-ip-lookup",
					label: "🌐 Geolocalización IP",
				},
				{
					type: "doc",
					id: "identity/identity-phone-lookup",
					label: "🌐 Consulta de Teléfono",
				},
				{
					type: "doc",
					id: "identity/identity-phone-basic",
					label: "🌐 Teléfono Básico",
				},
				{
					type: "doc",
					id: "identity/identity-phone-social",
					label: "🌐 Teléfono Social",
				},
				{
					type: "doc",
					id: "identity/identity-phone-identity-enrichment",
					label: "🌐 Identidad por Teléfono",
				},
			],
		},
		{
			type: "category",
			label: "Verificación empresarial",
			link: {
				type: "doc",
				id: "validacion-empresarial/verificacion-empresarial",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "validacion-empresarial/argentina",
					label: "🇦🇷 Argentina",
				},
				{
					type: "doc",
					id: "validacion-empresarial/bolivia",
					label: "🇧🇴 Bolivia",
				},
				{
					type: "doc",
					id: "validacion-empresarial/brazil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "validacion-empresarial/canada",
					label: "🇨🇦 Canadá",
				},
				{
					type: "doc",
					id: "validacion-empresarial/chilean",
					label: "🇨🇱 Chile",
				},
				{
					type: "doc",
					id: "validacion-empresarial/colombia-verificacion-dian",
					label: "🇨🇴 Colombia — Verificación DIAN (NIT)",
				},
				{
					type: "doc",
					id: "business-validation/colombia-fictitious-suppliers",
					label: "🇨🇴 Colombia — Proveedores ficticios",
				},
				{
					type: "doc",
					id: "business-validation/colombia-siis",
					label: "🇨🇴 Colombia — SIIS",
				},
				{
					type: "doc",
					id: "business-validation/colombia-financial-insolvency",
					label: "🇨🇴 Colombia — Concordatos financieros",
				},
				{
					type: "doc",
					id: "business-validation/colombia-solidarity-sanctions",
					label: "🇨🇴 Colombia — Sanciones solidarias",
				},
				{
					type: "doc",
					id: "validacion-empresarial/colombia-verificacion-facturador-legal",
					label: "🇨🇴 Colombia — Facturación electrónica DIAN",
				},
				{
					type: "doc",
					id: "validacion-empresarial/colombia-rues-v3",
					label: "🇨🇴 Colombia — RUES (v3 básico)",
				},
				{
					type: "doc",
					id: "validacion-empresarial/colombia-validacion-empresarial-rues-completa-v3",
					label: "🇨🇴 Colombia — RUES expediente completo (v3)",
				},
				{
					type: "doc",
					id: "validacion-empresarial/costa-rica-empresarial",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "validacion-empresarial/ecuador",
					label: "🇪🇨 Ecuador",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-european-union-vies-vat",
					label: "🇪🇺 Unión Europea — Validación de IVA (VIES)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-france-company-sirene",
					label: "🇫🇷 Francia — Registro de Empresas (SIRENE)",
				},
				{
					type: "doc",
					id: "validacion-empresarial/mexico",
					label: "🇲🇽 México",
				},
				{
					type: "doc",
					id: "validacion-empresarial/panama",
					label: "🇵🇦 Panamá",
				},
				{
					type: "doc",
					id: "validacion-empresarial/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "validacion-empresarial/peru",
					label: "🇵🇪 Perú",
				},
				{
					type: "doc",
					id: "validacion-empresarial/spain",
					label: "🇪🇸 España",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-spain-tax-id-validation",
					label: "🇪🇸 España — Validación NIF / NIE / CIF",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uk-company-lookup",
					label: "🇬🇧 Reino Unido — Consulta de Empresas",
				},
				{
					type: "doc",
					id: "validacion-empresarial/united-states",
					label: "🇺🇸 Estados Unidos",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-world-gleif-lei",
					label: "🌐 Global — Identificador de Entidad Jurídica (LEI)",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-australia-company-lookup",
					label: "🇦🇺 Australia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-belgium-company-lookup",
					label: "🇧🇪 Bélgica — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-czechia-company-lookup",
					label: "🇨🇿 Chequia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-denmark-company-lookup",
					label: "🇩🇰 Dinamarca — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-dominican-republic-company-lookup",
					label: "🇩🇴 República Dominicana — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-estonia-company-lookup",
					label: "🇪🇪 Estonia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-finland-company-lookup",
					label: "🇫🇮 Finlandia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-israel-company-lookup",
					label: "🇮🇱 Israel — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-japan-company-lookup",
					label: "🇯🇵 Japón — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-latvia-company-lookup",
					label: "🇱🇻 Letonia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-new-zealand-company-lookup",
					label: "🇳🇿 Nueva Zelanda — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-norway-company-lookup",
					label: "🇳🇴 Noruega — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-poland-company-lookup",
					label: "🇵🇱 Polonia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-portugal-company-lookup",
					label: "🇵🇹 Portugal — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-puerto-rico-company-lookup",
					label: "🇵🇷 Puerto Rico — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-romania-company-lookup",
					label: "🇷🇴 Rumania — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-singapore-company-lookup",
					label: "🇸🇬 Singapur — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-slovakia-company-lookup",
					label: "🇸🇰 Eslovaquia — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-switzerland-company-lookup",
					label: "🇨🇭 Suiza — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-taiwan-company-lookup",
					label: "🇹🇼 Taiwán — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-trinidad-and-tobago-company-lookup",
					label: "🇹🇹 Trinidad y Tobago — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-uruguay-company-lookup",
					label: "🇺🇾 Uruguay — Registro de empresas",
				},
				{
					type: "doc",
					id: "business-validation/business-validation-venezuela-company-lookup",
					label: "🇻🇪 Venezuela — Registro de empresas",
				},
			],
		},
		{
			type: "category",
			label: "Verificación de vehículos",
			link: {
				type: "doc",
				id: "validacion-vehiculos/verificacion-vehiculos",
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
							id: "validacion-vehiculos/argentina",
							label: "Resumen",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/argentina/validacion-vehiculos-argentina-vehicle-v3",
							label: "Vehículo v3",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/argentina/validacion-vehiculos-argentina-buenos-aires-traffic-infractions",
							label: "Buenos Aires - Infracciones de Tránsito",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/argentina/validacion-vehiculos-argentina-buenos-aires-technical-inspection",
							label: "Buenos Aires - Inspección Técnica",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/argentina/validacion-vehiculos-argentina-rto",
							label: "RTO",
						},
					],
				},
				{
					type: "doc",
					id: "validacion-vehiculos/bolivia",
					label: "🇧🇴 Bolivia",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/brazil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile",
					label: "🇨🇱 Chile",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile/validacion-vehiculos-chile-transport-vehicle",
					label: "🇨🇱 Chile - Vehículo de transporte público",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile/validacion-vehiculos-chile-vehicle-technical-review",
					label: "🇨🇱 Chile - Revisión técnica vehicular",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile/validacion-vehiculos-chile-vehicle-soap",
					label: "🇨🇱 Chile - SOAP vehicular",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile/validacion-vehiculos-chile-vehicle-soap-plate",
					label: "🇨🇱 Chile - SOAP vehicular (por patente)",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/chile/validacion-vehiculos-chile-vehicle-stolen",
					label: "🇨🇱 Chile - Vehículo Robado",
				},
				{
					type: "category",
					label: "🇨🇴 Colombia",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "validacion-vehiculos/colombia",
							label: "Resumen",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/impuestos-bogota",
							label: "Impuestos en Bogotá",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/multas-vehiculos-bogota",
							label: "Verificación de Multas de Vehículos",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/validacion-vehiculos-colombia-medellin-multas-vehiculo",
							label: "Medellín - Multas de tránsito",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/accidentalidad-vehiculos-bogota",
							label: "Accidentalidad de Vehículos",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/pico-y-placa-bogota",
							label: "Pico y Placa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/taxis-conductores-bogota-por-placa",
							label: "Bogotá - Taxis (por placa)",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/taxis-conductores-bogota-por-tarjeta",
							label: "Bogotá - Taxis (por tarjeta)",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/valores-vehiculos-por-placa-fasecolda",
							label: "Valores de Vehículos por Placa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/vehiculo-por-codigo-fasecolda",
							label: "Vehículo por Código",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/verificacion-siniestros-fasecolda",
							label: "Verificación de Siniestros",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/registros-vehiculos-por-placa-runt",
							label: "RUNT - Validación de vehículos por placa y cédula",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/runt-vehicle-by-plate-only",
							label: "RUNT - Vehículo solo por placa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/sibga-vehicle-valuation",
							label: "SIBGA - Avalúo comercial de vehículo",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/registros-vehiculos-por-placa-simplificado-runt",
							label: "Registros de Vehículos por Placa (Simplificado)",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/runt-vehiculo",
							label: "RUNT - Vehículo (básico)",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/runt-propietarios-vehiculo",
							label: "RUNT - Propietarios por placa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/registros-vehiculos-por-vin-runt",
							label: "Registros de Vehículos por VIN",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/colombia-runt-soat-rtm",
							label: "RUNT - SOAT y RTM",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/multas-simit",
							label: "SIMIT - Multas",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/validacion-vehiculos-colombia-simit-comparendo-detalles",
							label: "SIMIT - Detalles de comparendo",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/acuerdos-simit",
							label: "SIMIT - Acuerdos",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/resoluciones-simit",
							label: "SIMIT - Resoluciones",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/suspensiones-licencia-simit",
							label: "SIMIT - Suspensiones de licencia",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/consulta-general-por-documento-simit",
							label: "Consulta General por Documento",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/consulta-general-por-placa-simit",
							label: "Consulta General por Placa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/colombia/registros-entrenamiento-sisconmp",
							label: "Registros de Entrenamiento SISCONMP",
						},
					],
				},
				{
					type: "doc",
					id: "validacion-vehiculos/costa-rica",
					label: "🇨🇷 Costa Rica",
				},
				{
					type: "doc",
					id: "vehicle-validation/costa-rica/traffic-infractions",
					label: "🇨🇷 Costa Rica — Infracciones de tránsito",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/canada/placa-ontario",
					label: "🇨🇦 Canadá - Vencimiento de Placa Ontario",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/ecuador",
					label: "🇪🇨 Ecuador",
				},
				{
					type: "doc",
					id: "vehicle-validation/ecuador/vehicle-by-plate-v3",
					label: "🇪🇨 Ecuador — Vehículo por placa v3",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/mexico",
					label: "🇲🇽 México",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/paraguay",
					label: "🇵🇾 Paraguay",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/spain",
					label: "🇪🇸 España",
				},
				{
					type: "category",
					label: "🇵🇪 Perú",
					collapsible: true,
					items: [
						{
							type: "doc",
							id: "validacion-vehiculos/peru",
							label: "Resumen",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-informacion-vehiculo",
							label: "Información de Vehículo",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-informacion-vehiculo-v3",
							label: "Información de Vehículo (v3)",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-seguro-vehiculo",
							label: "Seguro de Vehículo",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-setare-arequipa",
							label: "Permiso de Taxi SETARE Arequipa",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-inspeccion-tecnica",
							label: "Certificado de Inspección Técnica Vehicular",
						},
						{
							type: "doc",
							id: "validacion-vehiculos/peru/peru-orden-captura",
							label: "Orden de Captura Vehicular (SAT Lima)",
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
							id: "validacion-vehiculos/estados-unidos-vin",
							label: "Vehículo por VIN",
						},
						{
							type: "doc",
							id: "vehicle-validation/united-states/vehicle-validation-usa-vehicle-safety-recalls",
							label: "🇺🇸 EE. UU. — Retiros de Seguridad (NHTSA Recalls)",
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Licencias de conducir",
			link: {
				type: "doc",
				id: "driver-validation/driver-verification",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "validacion-vehiculos/colombia/licencia-conducir-runt",
					label: "🇨🇴 Colombia — RUNT licencia (Premium)",
				},
				{
					type: "doc",
					id: "validacion-vehiculos/colombia/licencia-conducir-runt-basico",
					label: "🇨🇴 Colombia — RUNT licencia (Básica)",
				},
				{
					type: "doc",
					id: "validaciones-conductores/chile-licencia-conducir",
					label: "🇨🇱 Chile - Licencia de Conducir",
				},
				{
					type: "doc",
					id: "validaciones-conductores/chile-licencia-bloqueo",
					label: "🇨🇱 Chile - Bloqueo de Licencia (Registro Civil)",
				},
				{
					type: "doc",
					id: "validaciones-conductores/peru-licencia-conducir",
					label: "🇵🇪 Perú - Licencia de Conducir",
				},
				{
					type: "doc",
					id: "validaciones-vehiculos/licencia-de-manejo-florida",
					label: "🇺🇸 Florida - Licencia de Manejo",
				},
				{
					type: "doc",
					id: "validaciones-vehiculos/licencia-de-manejo-kansas",
					label: "🇺🇸 Kansas - Licencia de Manejo",
				},
				{
					type: "doc",
					id: "validaciones-vehiculos/licencia-de-manejo-ontario",
					label: "🇨🇦 Ontario - Licencia de Manejo",
				},
			],
		},
		{
			type: "category",
			label: "Verificación de antecedentes",
			link: {
				type: "doc",
				id: "services/background-check",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-brasil",
					label: "🇧🇷 Brasil",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-argentina-certificado-penal",
					label: "🇦🇷 Argentina - Certificado de Antecedentes Penales",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-chile-certificado-registro-civil",
					label: "🇨🇱 Chile - Certificado Registro Civil",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-chile-antecedentes",
					label: "🇨🇱 Chile - Certificado de Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-chile-d80",
					label: "🇨🇱 Chile - Registro de transporte (D80)",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-estados-unidos-entradas-pasaporte",
					label: "🇺🇸 EE. UU. - Pasaporte y entradas/salidas",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-contratos-publicos",
					label: "🇨🇴 Colombia - Contratos Públicos",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-policia",
					label: "🇨🇴 Colombia - Antecedentes Policiales",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial",
					label: "🇨🇴 Colombia - Cumplimiento Policial",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial-premium",
					label: "🇨🇴 Colombia - RNMC de la Policía premium",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-contraloria",
					label: "🇨🇴 Colombia - Contraloría",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-procuraduria",
					label: "🇨🇴 Colombia - Procuraduría",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-inpec",
					label: "🇨🇴 Colombia - INPEC",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-colombia-rui",
					label: "🇨🇴 Colombia - Clasificación RUI",
				},
				{
					type: "doc",
					id: "background-check/colombia-jcc-sanctions",
					label: "🇨🇴 Colombia - Junta Central de Contadores (JCC)",
				},
				{
					type: "doc",
					id: "background-check/colombia-paco-anticorruption",
					label: "🇨🇴 Colombia - Portal Anticorrupción (PACO)",
				},
				{
					type: "doc",
					id: "background-check/colombia-rama-jepms",
					label: "🇨🇴 Colombia - Juzgados de Ejecución de Penas (JEPMS)",
				},
				{
					type: "doc",
					id: "background-check/peru-politically-exposed-persons",
					label: "🇵🇪 Perú - Personas Expuestas Políticamente (PEP / SBS)",
				},
				{
					type: "doc",
					id: "background-check/brazil-politically-exposed-persons",
					label: "🇧🇷 Brasil - Personas Expuestas Políticamente (PEP / COAF)",
				},
				{
					type: "doc",
					id: "background-check/chile-politically-exposed-persons",
					label: "🇨🇱 Chile - Personas Expuestas Políticamente (PEP / UAF)",
				},
				{
					type: "doc",
					id: "background-check/argentina-politically-exposed-persons",
					label: "🇦🇷 Argentina - Personas Expuestas Políticamente (PEP / UIF)",
				},
				{
					type: "doc",
					id: "background-check/panama-politically-exposed-persons",
					label: "🇵🇦 Panamá - Personas Expuestas Políticamente (PEP / SBP)",
				},
				{
					type: "doc",
					id: "background-check/belgium-politically-exposed-persons",
					label: "🇧🇪 Bélgica - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/bolivia-politically-exposed-persons",
					label: "🇧🇴 Bolivia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/belarus-politically-exposed-persons",
					label: "🇧🇾 Bielorrusia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/canada-politically-exposed-persons",
					label: "🇨🇦 Canadá - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/costa-rica-politically-exposed-persons",
					label: "🇨🇷 Costa Rica - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/cuba-politically-exposed-persons",
					label: "🇨🇺 Cuba - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/germany-politically-exposed-persons",
					label: "🇩🇪 Alemania - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/ecuador-politically-exposed-persons",
					label: "🇪🇨 Ecuador - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/estonia-politically-exposed-persons",
					label: "🇪🇪 Estonia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/spain-politically-exposed-persons",
					label: "🇪🇸 España - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/finland-politically-exposed-persons",
					label: "🇫🇮 Finlandia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/france-politically-exposed-persons",
					label: "🇫🇷 Francia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/guatemala-politically-exposed-persons",
					label: "🇬🇹 Guatemala - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/honduras-politically-exposed-persons",
					label: "🇭🇳 Honduras - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/iceland-politically-exposed-persons",
					label: "🇮🇸 Islandia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/lithuania-politically-exposed-persons",
					label: "🇱🇹 Lituania - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/latvia-politically-exposed-persons",
					label: "🇱🇻 Letonia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/mexico-politically-exposed-persons",
					label: "🇲🇽 México - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/nicaragua-politically-exposed-persons",
					label: "🇳🇮 Nicaragua - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/netherlands-politically-exposed-persons",
					label: "🇳🇱 Países Bajos - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/norway-politically-exposed-persons",
					label: "🇳🇴 Noruega - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/poland-politically-exposed-persons",
					label: "🇵🇱 Polonia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/paraguay-politically-exposed-persons",
					label: "🇵🇾 Paraguay - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/sweden-politically-exposed-persons",
					label: "🇸🇪 Suecia - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/el-salvador-politically-exposed-persons",
					label: "🇸🇻 El Salvador - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/uruguay-politically-exposed-persons",
					label: "🇺🇾 Uruguay - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/venezuela-politically-exposed-persons",
					label: "🇻🇪 Venezuela - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/world-politically-exposed-persons",
					label: "🌐 Global - Personas Expuestas Políticamente (PEP)",
				},
				{
					type: "doc",
					id: "background-check/adverse-media-google-rss",
					label: "🌐 Medios Adversos - Google RSS",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-dea",
					label: "🌐 DEA - Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-europol",
					label: "🌐 Europol - Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-fbi",
					label: "🌐 FBI - Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-interpol",
					label: "🌐 Interpol - Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-antecendentes/verificacion-antecendentes-ofac",
					label: "🌐 OFAC - Antecedentes",
				},
				{
					type: "doc",
					id: "verificacion-de-antecedentes/internacional/verificacion-antecedentes-onu",
					label: "🌐 ONU - Antecedentes",
				},
				{
					type: "doc",
					id: "background-check/international/cia-world-leaders",
					label: "🌐 CIA — Líderes Mundiales y PEPs",
				},
				{
					type: "doc",
					id: "background-check/international/us-consolidated-screening-list",
					label: "🌐 Lista Consolidada de Control (CSL)",
				},
				{
					type: "doc",
					id: "background-check/international/dss-most-wanted",
					label: "🌐 DSS Más Buscados",
				},
				{
					type: "doc",
					id: "background-check/international/secret-service",
					label: "🌐 Servicio Secreto Más Buscados",
				},
				{
					type: "doc",
					id: "background-check/international/us-state-terrorists",
					label: "🌐 Terroristas Depto. de Estado",
				},
				{
					type: "doc",
					id: "background-check/international/sec-sanctions",
					label: "🌐 Sanciones SEC",
				},
				{
					type: "doc",
					id: "background-check/international/eu-terrorists",
					label: "🇪🇺 Unión Europea — Terroristas (CP931)",
				},
				{
					type: "doc",
					id: "background-check/international/eu-financial-sanctions",
					label: "🇪🇺 Unión Europea — Sanciones Financieras (FSF)",
				},
				{
					type: "doc",
					id: "background-check/international/uk-ofsi-sanctions",
					label: "🌐 Sanciones Financieras OFSI",
				},
				{
					type: "doc",
					id: "background-check/international/world-bank",
					label: "🌐 Banco Mundial — Empresas e Individuos Inhabilitados",
				},
				{
					type: "doc",
					id: "background-check/international/iadb-sanctions",
					label: "🌐 BID — Sanciones del Banco Interamericano de Desarrollo",
				},
				{
					type: "doc",
					id: "background-check/international/icij-offshore-leaks",
					label: "🌐 ICIJ — Base de Datos Offshore Leaks",
				},
				{
					type: "category",
					label: "Listas restrictivas y sanciones",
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
									label: "🇺🇸 Restricciones de visa por anticorrupción y derechos humanos",
								},
								{
									type: "doc",
									id: "background-check/international/cbp-wro",
									label: "🇺🇸 Órdenes de retención y determinaciones de CBP",
								},
								{
									type: "doc",
									id: "background-check/international/fincen-special-measures",
									label: "🇺🇸 Medidas especiales 311 y 9714 de FinCEN",
								},
								{
									type: "doc",
									id: "background-check/international/cuba-restricted",
									label: "🇺🇸 Lista restringida de Cuba del Departamento de Estado",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-aeca-debarments",
									label: "🇺🇸 Inhabilitaciones AECA de la DDTC de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/ddtc-penalties",
									label: "🇺🇸 Sanciones y acuerdos de supervisión de la DDTC de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/dod-chinese-military-companies",
									label: "🇺🇸 Empresas militares chinas del Departamento de Defensa de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/fcc-covered-list",
									label: "🇺🇸 Lista cubierta de la FCC de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/fdic-failed-banks",
									label: "🇺🇸 Bancos en quiebra de la FDIC de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/fed-reserve-actions",
									label: "🇺🇸 Actuaciones de ejecución de la Reserva Federal de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/finra-actions",
									label: "🇺🇸 Actuaciones de ejecución de FINRA de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/ice-most-wanted",
									label: "🇺🇸 Prófugos más buscados de ICE de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/occ-actions",
									label: "🇺🇸 Actuaciones de ejecución de la OCC de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/bis-antiboycott-requesters",
									label: "🇺🇸 Lista de solicitantes de la Oficina de Cumplimiento Antiboicot de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/sam-exclusions",
									label: "🇺🇸 Exclusiones de compras de SAM de EE. UU.",
								},
								{
									type: "doc",
									id: "background-check/international/sam-special-exclusions",
									label: "🇺🇸 Exclusiones legislativas especiales de EE. UU.",
								},
							],
						},
						{
							type: "category",
							label: "Unión Europea",
							collapsible: true,
							collapsed: true,
							items: [
								{
									type: "doc",
									id: "background-check/international/eu-travel-bans",
									label: "🇪🇺 Prohibiciones de viaje consolidadas de la UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-council-sanctions",
									label: "🇪🇺 Entidades sancionadas en el Diario Oficial del Consejo de la UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-sanctions",
									label: "🇪🇺 Sanciones de la ESMA de la UE",
								},
								{
									type: "doc",
									id: "background-check/international/esma-suspensions",
									label: "🇪🇺 Suspensiones y exclusiones de la ESMA de la UE",
								},
								{
									type: "doc",
									id: "background-check/international/eu-sanctions-map",
									label: "🇪🇺 Mapa de sanciones de la UE",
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
									label: "🇦🇷 Sanciones RePET de Argentina",
								},
								{
									type: "doc",
									id: "background-check/international/australia-sanctions",
									label: "🇦🇺 Lista consolidada de sanciones de Australia",
								},
								{
									type: "doc",
									id: "background-check/international/austria-sanctions",
									label: "🇦🇹 Restricciones de financiación del terrorismo del Banco Nacional de Austria",
								},
								{
									type: "doc",
									id: "background-check/international/azerbaijan-fms-sanctions",
									label: "🇦🇿 Lista nacional de Azerbaiyán",
								},
								{
									type: "doc",
									id: "background-check/international/belgium-sanctions",
									label: "🇧🇪 Sanciones financieras de Bélgica",
								},
								{
									type: "doc",
									id: "background-check/international/bulgaria-sanctions",
									label: "🇧🇬 Personas de interés de Bulgaria",
								},
								{
									type: "doc",
									id: "background-check/international/canada-autonomous-sanctions",
									label: "🇨🇦 Lista consolidada de sanciones autónomas de Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/canada-facfoa",
									label: "🇨🇦 Ley canadiense de congelación de bienes de funcionarios extranjeros corruptos",
								},
								{
									type: "doc",
									id: "background-check/international/canada-terrorist-entities",
									label: "🇨🇦 Entidades terroristas listadas de Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/canada-nro",
									label: "🇨🇦 Organizaciones de investigación designadas de Canadá",
								},
								{
									type: "doc",
									id: "background-check/international/china-sanctions",
									label: "🇨🇳 Investigación de sanciones de China",
								},
								{
									type: "doc",
									id: "background-check/international/czech-sanctions",
									label: "🇨🇿 Sanciones nacionales de la República Checa",
								},
								{
									type: "doc",
									id: "background-check/international/egypt-terrorists",
									label: "🇪🇬 Lista nacional de terroristas de Egipto",
								},
								{
									type: "doc",
									id: "background-check/international/estonia-sanctions",
									label: "🇪🇪 Lista de la Ley de sanciones internacionales de Estonia",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-blacklist",
									label: "🇫🇷 Lista de servicios financieros ilegales de la AMF de Francia",
								},
								{
									type: "doc",
									id: "background-check/international/france-amf-sanctions",
									label: "🇫🇷 Sanciones regulatorias de la AMF de Francia",
								},
								{
									type: "doc",
									id: "background-check/international/france-gels-avoirs",
									label: "🇫🇷 Registro nacional de congelación de bienes de Francia",
								},
								{
									type: "doc",
									id: "background-check/international/georgia-otkhozoria-tatunashvili",
									label: "🇬🇪 Lista Otkhozoria–Tatunashvili de Georgia",
								},
								{
									type: "doc",
									id: "background-check/international/bka-wanted",
									label: "🇩🇪 Prófugos buscados por el BKA de Alemania",
								},
								{
									type: "doc",
									id: "background-check/international/guernsey-gfsc-prohibitions",
									label: "🇬🇬 Prohibiciones y directores inhabilitados de la FSC de Guernsey",
								},
								{
									type: "doc",
									id: "background-check/international/india-nse-debarred",
									label: "🇮🇳 Entidades inhabilitadas de la NSE de la India",
								},
								{
									type: "doc",
									id: "background-check/international/india-mha-banned",
									label: "🇮🇳 Organizaciones prohibidas del Ministerio del Interior de la India",
								},
								{
									type: "doc",
									id: "background-check/international/indonesia-dttot",
									label: "🇮🇩 Lista indonesia de presuntos terroristas (DTTOT)",
								},
								{
									type: "doc",
									id: "background-check/international/iran-mfa-sanctions",
									label: "🇮🇷 Lista de sanciones de Irán",
								},
								{
									type: "doc",
									id: "background-check/international/ireland-unlawful-organisations",
									label: "🇮🇪 Órdenes de supresión de organizaciones ilícitas de Irlanda",
								},
								{
									type: "doc",
									id: "background-check/international/isle-of-man-disqualified",
									label: "🇮🇲 Directores inhabilitados de la FSA de la Isla de Man",
								},
								{
									type: "doc",
									id: "background-check/international/israel-crypto-seizures",
									label: "🇮🇱 Lista de monederos cripto sancionados de Israel",
								},
								{
									type: "doc",
									id: "background-check/international/israel-mod-terrorists",
									label: "🇮🇱 Organizaciones terroristas y asociaciones no autorizadas de Israel",
								},
								{
									type: "doc",
									id: "background-check/international/israel-nbctf-wmd",
									label: "🇮🇱 Designaciones de Israel sobre distribución y financiación de ADM",
								},
								{
									type: "doc",
									id: "background-check/international/japan-mof-sanctions",
									label: "🇯🇵 Sanciones económicas de Japón y lista de personas elegibles",
								},
								{
									type: "doc",
									id: "background-check/international/japan-meti-end-user",
									label: "🇯🇵 Lista de usuarios finales del METI de Japón",
								},
								{
									type: "doc",
									id: "background-check/international/kazakhstan-afm-sanctions",
									label: "🇰🇿 Listas de terroristas y financiación del terrorismo de Kazajistán",
								},
								{
									type: "doc",
									id: "background-check/international/kyrgyzstan-sfis-sanctions",
									label: "🇰🇬 Lista nacional de Kirguistán",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-fiu-sanctions",
									label: "🇱🇻 Sanciones de la UIF de Letonia",
								},
								{
									type: "doc",
									id: "background-check/international/latvia-magnitsky",
									label: "🇱🇻 Lista de sanciones de la ley Magnitsky de Letonia",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-magnitsky",
									label: "🇱🇹 Personas designadas de Lituania – enmiendas Magnitsky",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lb-blacklist",
									label: "🇱🇹 Servicios financieros ilegales de Lituania",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-lpt-blocklist",
									label: "🇱🇹 Operadores de juego ilegal de Lituania",
								},
								{
									type: "doc",
									id: "background-check/international/lithuania-sanctions",
									label: "🇱🇹 Sanciones internacionales de Lituania",
								},
								{
									type: "doc",
									id: "background-check/international/luxembourg-cssf-sanctions",
									label: "🇱🇺 Sanciones administrativas de Luxemburgo",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-bnm-fca",
									label: "🇲🇾 Lista de alerta al consumidor financiero de Malasia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-moha-sanctions",
									label: "🇲🇾 Lista de sanciones del MOHA de Malasia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-aob",
									label: "🇲🇾 Actuaciones del AOB de la Comisión de Valores de Malasia",
								},
								{
									type: "doc",
									id: "background-check/international/malaysia-sc-investor-alert",
									label: "🇲🇾 Lista de alerta al inversor de la Comisión de Valores de Malasia",
								},
								{
									type: "doc",
									id: "background-check/international/moldova-sanctions",
									label: "🇲🇩 Sanciones de Moldavia – terrorismo y ADM",
								},
								{
									type: "doc",
									id: "background-check/international/monaco-gel-fonds",
									label: "🇲🇨 Lista nacional de congelación de fondos de Mónaco",
								},
								{
									type: "doc",
									id: "background-check/international/nepal-fiu-sanctions",
									label: "🇳🇵 Personas o grupos prohibidos de Nepal",
								},
								{
									type: "doc",
									id: "background-check/international/netherlands-terrorist-sanctions",
									label: "🇳🇱 Lista nacional de sanciones por terrorismo de los Países Bajos",
								},
								{
									type: "doc",
									id: "background-check/international/politie-opsporingslijst",
									label: "🇳🇱 Lista nacional de búsqueda de la policía de los Países Bajos",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-terrorists",
									label: "🇳🇿 Entidades terroristas designadas de Nueva Zelanda",
								},
								{
									type: "doc",
									id: "background-check/international/new-zealand-russia-sanctions",
									label: "🇳🇿 Sanciones de Nueva Zelanda contra Rusia",
								},
								{
									type: "doc",
									id: "background-check/international/nigeria-sanctions",
									label: "🇳🇬 Lista de sanciones de Nigeria",
								},
								{
									type: "doc",
									id: "background-check/international/norges-bank-exclusions",
									label: "🇳🇴 Observación y exclusión de Norges Bank",
								},
								{
									type: "doc",
									id: "background-check/international/ohchr-settlements",
									label: "🇺🇳 Empresas vinculadas a asentamientos en Cisjordania según el ACNUDH",
								},
								{
									type: "doc",
									id: "background-check/international/pakistan-nacta-proscribed",
									label: "🇵🇰 Personas proscritas de la NACTA de Pakistán",
								},
								{
									type: "doc",
									id: "background-check/international/palestine-pma-freezing",
									label: "🇵🇸 Lista local de congelación de la Autoridad Monetaria de Palestina",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-procor-wanted",
									label: "🇵🇭 Más buscados de Filipinas – región de la Cordillera",
								},
								{
									type: "doc",
									id: "background-check/international/philippines-sec-advisories",
									label: "🇵🇭 Avisos de la SEC de Filipinas",
								},
								{
									type: "doc",
									id: "background-check/international/poland-mswia-sanctions",
									label: "🇵🇱 Lista polaca de personas y entidades sujetas a sanciones",
								},
								{
									type: "doc",
									id: "background-check/international/poland-giif-sanctions",
									label: "🇵🇱 Sanciones de Polonia – blanqueo y financiación del terrorismo",
								},
								{
									type: "doc",
									id: "background-check/international/qatar-natc-sanctions",
									label: "🇶🇦 Registro unificado de personas y entidades sancionadas de Catar",
								},
								{
									type: "doc",
									id: "background-check/international/romania-terrorists",
									label: "🇷🇴 Presuntos terroristas de Rumanía según la Decisión 1.272/2005",
								},
								{
									type: "doc",
									id: "background-check/international/serbia-apml-sanctions",
									label: "🇷🇸 Lista nacional serbia de personas designadas",
								},
								{
									type: "doc",
									id: "background-check/international/singapore-mas-sanctions",
									label: "🇸🇬 Sanciones financieras selectivas de Singapur",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-fic-tfs",
									label: "🇿🇦 Sanciones financieras selectivas de Sudáfrica",
								},
								{
									type: "doc",
									id: "background-check/international/south-africa-wanted",
									label: "🇿🇦 Personas buscadas de Sudáfrica",
								},
								{
									type: "doc",
									id: "background-check/international/spain-police-wanted",
									label: "🇪🇸 Lista de los más buscados de la Policía Nacional de España",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-rulings",
									label: "🇨🇭 Resoluciones firmes de la FINMA de Suiza",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-finma-warning",
									label: "🇨🇭 Lista de advertencias de la FINMA de Suiza",
								},
								{
									type: "doc",
									id: "background-check/international/switzerland-seco-sanctions",
									label: "🇨🇭 Sanciones y embargos de la SECO de Suiza",
								},
								{
									type: "doc",
									id: "background-check/international/thailand-amlo-sanctions",
									label: "🇹🇭 Lista de personas designadas de Tailandia",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-masak-sanctions",
									label: "🇹🇷 Lista de sanciones de congelación de bienes de Turquía (MASAK)",
								},
								{
									type: "doc",
									id: "background-check/international/turkey-terror-wanted",
									label: "🇹🇷 Lista de terroristas buscados del Ministerio del Interior de Turquía",
								},
								{
									type: "doc",
									id: "background-check/international/uk-disqualified-directors",
									label: "🇬🇧 Directores inhabilitados de Companies House del Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/ofsi-investment-bans",
									label: "🇬🇧 Prohibiciones de inversión de HMT/OFSI del Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/nca-most-wanted",
									label: "🇬🇧 Más buscados de la NCA del Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/uk-proscribed-terrorists",
									label: "🇬🇧 Grupos u organizaciones terroristas proscritos del Reino Unido",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-nsdc-sanctions",
									label: "🇺🇦 Registro estatal de sanciones del NSDC de Ucrania",
								},
								{
									type: "doc",
									id: "background-check/international/ukraine-sfms-blacklist",
									label: "🇺🇦 Lista negra del SFMS de Ucrania",
								},
								{
									type: "doc",
									id: "background-check/international/uae-local-terrorists",
									label: "🇦🇪 Lista local de terroristas de los Emiratos Árabes Unidos",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-bcb-disqualified",
									label: "Lista restrictiva — Inhabilitados del BCB de Brasil",
								},
								{
									type: "doc",
									id: "background-check/international/brazil-tcu-disqualified",
									label: "Lista restrictiva — Inhabilitados del TCU de Brasil",
								},
								{
									type: "doc",
									id: "background-check/international/fbi-lazarus-crypto-wallets",
									label: "Lista restrictiva — Billeteras cripto Lazarus del FBI",
								},
								{
									type: "doc",
									id: "background-check/international/ransomwhere-crypto-addresses",
									label: "Lista restrictiva — Direcciones de ransomware ransomwhe.re",
								},
							],
						},
					],
				},
			],
		},
		{
			type: "category",
			label: "Registros electorales",
			link: {
				type: "doc",
				id: "voting-records/voting-records",
			},
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/votacion",
					label: "🇨🇴 Colombia — Información de votación",
				},
				{
					type: "doc",
					id: "legal/epic-eci",
					label: "🇮🇳 India - Consulta de nombre EPIC (Voter ID)",
				},
				{
					type: "doc",
					id: "legal/votacion-eci-epic",
					label: "🇮🇳 India - Ubicación de votación EPIC",
				},
			],
		},
		{
			type: "category",
			label: "Salud",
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
					label: "🇦🇷 Argentina — Profesional de la Salud (SISA)",
				},
				{
					type: "doc",
					id: "identity/brazil-medical-professional",
					label: "🇧🇷 Brasil — Profesional Médico (CRM)",
				},
				{
					type: "doc",
					id: "identity/chile-health-worker",
					label: "🇨🇱 Chile — Profesional de la Salud (RNPI)",
				},
				{
					type: "doc",
					id: "legal/salud",
					label: "🇨🇴 Colombia — APIs de salud",
				},
				{
					type: "doc",
					id: "legal/colombia-rethus",
					label: "🇨🇴 Colombia — RETHUS",
				},
				{
					type: "doc",
					id: "legal/colombia-adres",
					label: "🇨🇴 Colombia — ADRES",
				},
				{
					type: "doc",
					id: "legal/verificar-afiliaciones-colombianas",
					label: "🇨🇴 Colombia — Salud y seguridad social",
				},
				{
					type: "doc",
					id: "identity/mexico-health-worker",
					label: "🇲🇽 México — Profesionista de salud",
				},
				{
					type: "doc",
					id: "identity/panama-health-worker",
					label: "🇵🇦 Panamá — Profesional de la Salud (MINSA)",
				},
				{
					type: "doc",
					id: "background-check/international/health-exclusions",
					label: "🌐 Exclusiones sanitarias HHS OIG (LEIE)",
				},
			],
		},
		{
			type: "category",
			label: "Verificaciones legales",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "legal/verificacion-abogados",
					label: "🇨🇴 Verificación de Abogado Colombiano",
				},
				{
					type: "doc",
					id: "legal/procesos-legales-colombianos",
					label: "🇨🇴 Procesos Legales Colombianos",
				},
				{
					type: "doc",
					id: "legal/colombia-sicaac-cases",
					label: "🇨🇴 Colombia — Conciliación e Insolvencia",
				},
				{
					type: "doc",
					id: "legal/antecedentes-judiciales-colombia",
					label: "🇨🇴 Colombia — Antecedentes Judiciales",
				},
				{
					type: "doc",
					id: "legal/recuperar-detalles-proceso-legal-por-numero",
					label: "🇨🇴 Detalles de Proceso Legal Colombiano",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-radicado",
					label: "🇨🇴 Colombia — Proceso por radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-corporaciones",
					label: "🇨🇴 Colombia — Corporaciones SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-samai-procesos",
					label: "🇨🇴 Colombia — Procesos SAMAI",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-publicaciones",
					label: "🇨🇴 Colombia — Publicaciones judiciales",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias",
					label: "🇨🇴 Colombia — Audiencias por radicado",
				},
				{
					type: "doc",
					id: "legal/colombia-judicial-audiencias-agenda",
					label: "🇨🇴 Colombia — Agenda de audiencias",
				},
				{
					type: "doc",
					id: "legal/colombia-fiscalia-caso",
					label: "🇨🇴 Colombia — Caso de la Fiscalía",
				},
				{
					type: "doc",
					id: "legal/colombia-tyba-procesos",
					label: "🇨🇴 Colombia — Procesos TYBA",
				},
				{
					type: "doc",
					id: "legal/colombia-court-case-monitoring",
					label: "🇨🇴 Colombia — Monitoreo judicial",
				},
				{
					type: "doc",
					id: "legal/certificado-vigencia-profesionales-legales",
					label: "🇨🇴 Vigencia de Profesionales Legales Colombianos",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia",
					label: "🇨🇴 Colombia — COPNIA por cédula",
				},
				{
					type: "doc",
					id: "legal/colombia-copnia-license",
					label: "🇨🇴 Colombia — COPNIA por matrícula",
				},
				{
					type: "doc",
					id: "legal/sigep-servidor-publico-por-numero",
					label: "🇨🇴 Colombia - Consulta de Servidor Público por Número (SIGEP)",
				},
				{
					type: "doc",
					id: "legal/sigep-servidor-publico-por-nombre",
					label: "🇨🇴 Colombia - Consulta de Servidor Público por Nombre (SIGEP)",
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
					label: "Proyectos",
					collapsible: true,
					items: [
						"resources/proyectos/proyectos",
						"resources/proyectos/el-objeto-proyecto",
						"resources/proyectos/listar-todos-los-proyectos",
						"resources/proyectos/recuperar-un-proyecto",
						"resources/proyectos/crear-un-proyecto",
						"resources/proyectos/actualizar-un-proyecto",
						"resources/proyectos/eliminar-un-proyecto",
					],
				},
				{
					type: "category",
					label: "Flujos de Proyecto",
					collapsible: true,
					items: [
						"resources/project-flows/project-flows",
						"resources/flujos-de-proyecto/el-objeto-flujo-de-proyecto",
						"resources/flujos-de-proyecto/actualizar-un-flujo-de-proyecto",
						"resources/flujos-de-proyecto/eliminar-un-flujo-de-proyecto",
					],
				},
				{
					type: "category",
					label: "Inicios de Sesión de Aplicación",
					collapsible: true,
					items: [
						"resources/inicios-sesion-aplicacion/inicios-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/el-objeto-inicio-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/crear-un-inicio-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/recuperar-un-inicio-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/listar-todos-los-inicios-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/crear-una-validacion-biometrica-inicio-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/validar-una-validacion-biometrica-inicio-sesion-aplicacion",
						"resources/inicios-sesion-aplicacion/ejemplo-acceso-por-email",
					],
				},
				{
					type: "category",
					label: "Registros de Aplicación",
					collapsible: true,
					items: [
						"resources/registros-aplicacion/registros-aplicacion",
						"resources/registros-aplicacion/el-objeto-registro-aplicacion",
						"resources/registros-aplicacion/crear-un-registro-aplicacion",
						"resources/registros-aplicacion/recuperar-un-registro-aplicacion",
						"resources/registros-aplicacion/reenviar-enlace-registro-aplicacion",
						"resources/registros-aplicacion/listar-todos-los-registros-aplicacion",
						"resources/registros-aplicacion/crear-una-validacion-biometrica-registro-aplicacion",
						"resources/registros-aplicacion/crear-una-validacion-documento-registro-aplicacion",
						"resources/registros-aplicacion/crear-una-validacion-email-registro-aplicacion",
						"resources/registros-aplicacion/crear-una-validacion-telefono-registro-aplicacion",
						"resources/registros-aplicacion/validar-una-validacion-email-registro-aplicacion",
						"resources/registros-aplicacion/validar-una-validacion-telefono-registro-aplicacion",
						"resources/registros-aplicacion/sincronizar-estado-registro-aplicacion",
					],
				},
				{
					type: "category",
					label: "Créditos",
					collapsible: true,
					items: [
						"resources/creditos/creditos",
						"resources/creditos/el-objeto-credito",
						"resources/creditos/listar-todos-los-registros-credito",
						"resources/creditos/recuperar-un-registro-credito",
					],
				},
				{
					type: "category",
					label: "Validaciones de Email",
					collapsible: true,
					items: [
						"resources/validaciones-email/validaciones-email",
						"resources/validaciones-email/el-objeto-validacion-email",
						"resources/validaciones-email/crear-una-validacion-email",
						"resources/validaciones-email/recuperar-una-validacion-email",
						"resources/validaciones-email/listar-todas-las-validaciones-email",
						"resources/validaciones-email/validar-una-validacion-email",
					],
				},
				{
					type: "category",
					label: "Validaciones de Teléfono",
					collapsible: true,
					items: [
						"resources/validaciones-telefono/validaciones-telefono",
						"resources/validaciones-telefono/el-objeto-validacion-telefono",
						"resources/validaciones-telefono/crear-una-validacion-telefono-manual",
						"resources/validaciones-telefono/crear-una-validacion-telefono",
						"resources/validaciones-telefono/recuperar-una-validacion-telefono",
						"resources/validaciones-telefono/listar-todas-las-validaciones-telefono",
						"resources/validaciones-telefono/validar-una-validacion-telefono",
						"phone-validations/sms-and-whatsapp-prices",
					],
				},
				{
					type: "category",
					label: "Tickets de Soporte",
					collapsible: true,
					items: [
						"resources/tickets-soporte/tickets-soporte",
						"resources/tickets-soporte/el-objeto-ticket-soporte",
						"resources/tickets-soporte/politica-sla-ans",
						"resources/tickets-soporte/crear-un-ticket-soporte",
						"resources/tickets-soporte/recuperar-un-ticket-soporte",
						"resources/tickets-soporte/listar-todos-los-tickets-soporte",
					],
				},
				{
					type: "doc",
					id: "resources/uso/uso",
					label: "API de uso",
				},
				{
					type: "category",
					label: "Centros de costo",
					collapsible: true,
					items: [
						"resources/centros-de-costo/centros-de-costo",
						"resources/centros-de-costo/el-objeto-centro-de-costo",
						"resources/centros-de-costo/crear-un-centro-de-costo",
						"resources/centros-de-costo/recuperar-un-centro-de-costo",
						"resources/centros-de-costo/listar-centros-de-costo",
						"resources/centros-de-costo/actualizar-un-centro-de-costo",
						"resources/centros-de-costo/desactivar-un-centro-de-costo",
					],
				},
				{
					type: "category",
					label: "Equipos y Control de Acceso",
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
						"resources/webhooks/integracion-webhook",
						"resources/webhooks/smart-enroll-kyc-webhooks",
						"resources/webhooks/smart-fleet-webhooks",
						"resources/webhooks/smart-reports-webhooks",
						"resources/webhooks/reports-b2c-webhooks",
						"resources/webhooks/eventos-soportados",
						"resources/webhooks/el-objeto-webhook",
						"resources/webhooks/crear-un-webhook",
						"resources/webhooks/recuperar-un-webhook",
						"resources/webhooks/listar-todos-los-webhooks",
						"resources/webhooks/actualizar-un-webhook",
						"resources/webhooks/eliminar-un-webhook",
						"resources/webhooks/probar-un-webhook",
						"resources/webhooks/rotar-secreto-webhook",
						"resources/webhooks/eventos-de-webhook",
						webhookEventsSidebar.es,
					],
				},
				{
					type: "category",
					label: "Retención y Borrado de Datos",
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
				"legal/politica-privacidad",
				"legal/terminos-y-condiciones",
				"legal/acuerdo-de-niveles-de-servicio",
				"legal/politica-de-facturacion",
				"legal/verifik-for-enterprises-hub-esp",
				"legal/smartcheck-terminos-y-condiciones-de-uso",
			],
		},
		{
			type: "category",
			label: "Hoja de ruta",
			collapsible: true,
			collapsed: true,
			items: [
				{
					type: "doc",
					id: "hoja-ruta/roadmap-2026",
					label: "Hoja de ruta 2026",
				},
			],
		},
		{
			type: "category",
			label: "Referencia",
			collapsible: true,
			collapsed: true,
			items: [
				"reference/endpoint-doc-index",
			],
		},
	],
};

export default sidebars;
