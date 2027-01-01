/**
 * Build static/hreflang-manifest.json for multilingual SEO (hreflang alternates).
 * Groups equivalent docs by canonical logical path (English-style path under docs/).
 *
 * Usage: node scripts/generate-hreflang-manifest.js
 * Run before production build (see package.json "prebuild").
 */

const fs = require("fs");
const path = require("path");

const { isNonCanonicalPermalink } = require("../src/seo/endpoint-canonicals");

const SITE_URL = "https://docs.verifik.co";
const TRAILING_SLASH = true;

/** Doc plugins that participate in hreflang (main localized trees). */
const DOC_PLUGINS = [
	{ root: "docs", routeBasePath: "", hreflang: "en" },
	{ root: "docs-es", routeBasePath: "verifik-es", hreflang: "es" },
	{ root: "docs-fr", routeBasePath: "verifik-fr", hreflang: "fr" },
	{ root: "docs-pt", routeBasePath: "verifik-pt", hreflang: "pt" },
	{ root: "docs-ko", routeBasePath: "verifik-ko", hreflang: "ko" },
	{ root: "docs-ja", routeBasePath: "verifik-ja", hreflang: "ja" },
	{ root: "docs-zh", routeBasePath: "verifik-zh", hreflang: "zh" },
];

const SUPPORTED_EXT = new Set([".mdx", ".md"]);

/**
 * When docs-es uses different folder/file names than docs/, map docs-es relative path (no ext)
 * to the canonical logical key (same as docs/ relative path without ext).
 */
const ES_REL_PATH_TO_CANONICAL = {
	"services/background-check": "background-check/background-check",
	"validacion-vehiculos/spain": "vehicle-validation/spain",
	"validacion-vehiculos/colombia/runt-vehicle-by-plate-only": "vehicle-validation/colombia/runt-vehicle-by-plate-only",
	"validacion-vehiculos/colombia/sibga-vehicle-valuation": "vehicle-validation/colombia/sibga-vehicle-valuation",
	"validacion-empresarial/spain": "business-validation/spain",
	"verificacion-antecendentes/verificacion-antecendentes-brasil": "background-check/brazil",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-inpec": "background-check/colombia-inpec",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-rui": "background-check/colombia-rui",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-procuraduria":
		"background-check/colombia-disciplinary-records-attorneys-office",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-policia":
		"background-check/colombia-police-record-check",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial":
		"background-check/colombia-police-compliance-corrective-measures",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-contratos-publicos":
		"background-check/colombia-public-contracts",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-contraloria": "background-check/colombia-comptroller-certificate",
	"verificacion-antecendentes/verificacion-antecendentes-dea": "background-check/dea-background-check",
	"verificacion-antecendentes/verificacion-antecendentes-europol": "background-check/europol-background-check",
	"verificacion-antecendentes/verificacion-antecendentes-fbi": "background-check/fbi-background-check",
	"verificacion-antecendentes/verificacion-antecendentes-interpol": "background-check/interpol-background-check",
	"verificacion-antecendentes/verificacion-antecendentes-ofac": "background-check/ofac-background-check",
	"finance/deudores-morosos": "finance/delinquent-debtors",
	"certificados/colombia-ministerio-trabajo-certificados-v3": "certificates/colombia-ministerio-trabajo-certificados-v3",
	"validacion-empresarial/colombia-rues-v3": "business-validation/colombia-rues-v3",
	"validacion-empresarial/validacion-empresarial-rues-completa-v3": "business-validation/rues-complete-v3",
	"validacion-empresarial/verificacion-dian": "business-validation/colombia-dian-verification",
	"validacion-empresarial/verificacion-facturador-legal": "business-validation/colombia-legal-invoicer-verification",
	"smartenroll/smartenroll-reanudar": "smartenroll/smartenroll-resume",
	"smartenroll/smartenroll-pantallas-nuevas": "smartenroll/smartenroll-new-screens",
	"smartsign/guia-para-firmantes": "smartsign/signer-guide",
	"smartbusiness/guia-para-empresas": "smartbusiness/company-guide",
	"check-list/check-list-guia-api": "check-list/check-list-api-companion",
	"check-list/listar-check-lists": "check-list/list-all-check-lists",
	"check-list/crear-un-check-list": "check-list/create-a-check-list",
	"check-list/obtener-un-check-list": "check-list/retrieve-a-check-list",
	"check-list/actualizar-un-check-list": "check-list/update-a-check-list",
	"check-list/eliminar-un-check-list": "check-list/delete-a-check-list",
	"resources/registros-aplicacion/reenviar-enlace-registro-aplicacion":
		"resources/app-registrations/resend-an-app-registration-link",
	"resources/centros-de-costo/centros-de-costo": "resources/cost-centers/cost-centers",
	"resources/centros-de-costo/el-objeto-centro-de-costo": "resources/cost-centers/the-cost-center-object",
	"resources/centros-de-costo/crear-un-centro-de-costo": "resources/cost-centers/create-a-cost-center",
	"resources/centros-de-costo/recuperar-un-centro-de-costo": "resources/cost-centers/retrieve-a-cost-center",
	"resources/centros-de-costo/listar-centros-de-costo": "resources/cost-centers/list-all-cost-centers",
	"resources/centros-de-costo/actualizar-un-centro-de-costo": "resources/cost-centers/update-a-cost-center",
	"resources/centros-de-costo/desactivar-un-centro-de-costo": "resources/cost-centers/delete-a-cost-center",
	"smartaccess/acceso-inteligente": "smartaccess/smartaccess",
	"access/acceso": "access/access",
	"access/consola-configuracion-y-playground": "access/console-setup-and-playground",
	"access/oidc-y-jwks": "access/oidc-and-jwks",
	"access/portal-de-seguridad": "access/security-portal",
	"access/usuarios-sesiones-webhooks": "access/users-sessions-webhooks",
	"access/proteccion-bots-y-modo-ataque": "access/bot-protection-and-attack-mode",
	"access/autenticacion-step-up": "access/step-up-authentication",
	"access/metodos-step-up": "access/step-up-methods",
	"access/uso-mau-y-sandbox": "access/usage-mau-and-sandbox",
	"planes-y-precios/planes-y-precios": "plans-and-pricing/plans-and-pricing",
	"autenticacion/api-key-acceso-por-email": "authentication/api-key-access-via-email",
	"autenticacion/api-key-acceso-por-telefono": "authentication/api-key-access-via-phone",
	"autenticacion/renovar-tu-token-jwt": "authentication/renew-your-token-jwt",
	"autenticacion/crear-nuevo-token-y-revocar-tokens-previos": "authentication/create-new-token-and-revoke-previous-tokens",
	"smartenroll/smartenroll-flujo-kyc": "smartenroll/smartenroll-kyc-flow",
	"smartenroll/smartenroll-admin-revision-kyc": "smartenroll/smartenroll-admin-kyc-review",
	"smartenroll/smartenroll-guia-api": "smartenroll/smartenroll-api-companion",
	"smartenroll/retencion-de-datos": "smartenroll/data-retention",
	"smart-enroll-auto-alojado/smart-enroll-auto-alojado": "smart-enroll-self-hosted/smart-enroll-self-hosted",
	"biometrics/pruebas-faciales-conocimiento-cero-resumen": "biometrics/zero-knowledge-face-proofs-overview",
	"biometrics/pruebas-faciales-conocimiento-cero-encriptar": "biometrics/zero-knowledge-face-proofs-encrypt",
	"biometrics/pruebas-faciales-conocimiento-cero-encriptar-codigo-qr": "biometrics/zero-knowledge-face-proofs-encrypt-qr-code",
	"biometrics/pruebas-faciales-conocimiento-cero-desencriptar": "biometrics/zero-knowledge-face-proofs-decrypt",
	"biometrics/pruebas-faciales-conocimiento-cero-vista-previa": "biometrics/zero-knowledge-face-proofs-preview",
	"biometrics/verificar-cara": "biometrics/verify-face",
	"resources/personas/personas": "resources/persons/persons",
	"resources/personas/el-objeto-persona": "resources/persons/the-person-object",
	"resources/personas/crear-una-persona": "resources/persons/create-a-person",
	"resources/personas/crear-una-persona-con-deteccion-de-vida": "resources/persons/create-a-person-with-liveness",
	"resources/personas/recuperar-una-persona": "resources/persons/retrieve-a-person",
	"resources/personas/listar-todas-las-personas": "resources/persons/list-all-persons",
	"resources/personas/eliminar-una-persona": "resources/persons/delete-a-person",
	"resources/colecciones/el-objeto-coleccion": "resources/collections/the-collection-object",
	"resources/colecciones/crear-una-coleccion": "resources/collections/create-a-collection",
	"resources/colecciones/recuperar-una-coleccion": "resources/collections/retrieve-a-collection",
	"resources/colecciones/listar-todas-las-colecciones": "resources/collections/list-all-collections",
	"resources/colecciones/actualizar-una-coleccion": "resources/collections/update-a-collection",
	"resources/colecciones/eliminar-una-coleccion": "resources/collections/delete-a-collection",
	"resources/validaciones-biometricas/validaciones-biometricas": "resources/biometric-validations/biometric-validations",
	"resources/validaciones-biometricas/el-objeto-validacion-biometrica": "resources/biometric-validations/the-biometric-validation-object",
	"resources/validaciones-biometricas/crear-una-validacion-biometrica": "resources/biometric-validations/create-a-biometric-validation",
	"resources/validaciones-biometricas/recuperar-una-validacion-biometrica": "resources/biometric-validations/retrieve-a-biometric-validation",
	"resources/validaciones-biometricas/listar-todas-las-validaciones-biometricas": "resources/biometric-validations/list-all-biometric-validations",
	"resources/validaciones-biometricas/actualizar-una-validacion-biometrica": "resources/biometric-validations/update-a-biometric-validation",
	"resources/validaciones-biometricas/eliminar-una-validacion-biometrica": "resources/biometric-validations/delete-a-biometric-validation",
	"resources/vivacidad-documentos/vivacidad-documentos": "resources/document-liveness/document-liveness",
	"resources/vivacidad-documentos/puntuacion-y-analisis-forense": "resources/document-liveness/scoring-and-forensics",
	"resources/vivacidad-documentos/captura-precios-y-confiabilidad": "resources/document-liveness/capture-pricing-and-reliability",
	"resources/vivacidad-documentos/el-objeto-vivacidad-documento": "resources/document-liveness/the-document-liveness-object",
	"resources/vivacidad-documentos/crear-una-vivacidad-documento": "resources/document-liveness/create-a-document-liveness",
	"resources/vivacidad-documentos/recuperar-una-vivacidad-documento": "resources/document-liveness/retrieve-a-document-liveness",
	"resources/vivacidad-documentos/listar-todas-las-vivacidades-documentos": "resources/document-liveness/list-all-document-liveness",
	"resources/vivacidad-documentos/eliminar-una-vivacidad-documento": "resources/document-liveness/delete-a-document-liveness",
	"ocr-engines/scan-prompt/crear-una-plantilla-scan-prompt": "ocr-engines/scan-prompt/create-a-scan-prompt-template",
	"ocr-engines/scan-prompt/listar-plantillas": "ocr-engines/scan-prompt/list-of-scan-prompt-templates",
	"ocr-engines/scan-prompt/actualizar-una-plantilla": "ocr-engines/scan-prompt/update-a-scan-prompt-template",
	"ocr-engines/scan-prompt/eliminar-una-plantilla": "ocr-engines/scan-prompt/delete-a-scan-prompt-template",
	"resources/validaciones-documentos/validaciones-documentos": "resources/document-validations/document-validations",
	"resources/validaciones-documentos/el-objeto-validacion-documento": "resources/document-validations/the-document-validation-object",
	"resources/validaciones-documentos/crear-una-validacion-documento": "resources/document-validations/create-a-document-validation",
	"resources/validaciones-documentos/crear-validacion-documento-registro-aplicacion": "resources/document-validations/create-an-app-registration-document-validation",
	"resources/validaciones-documentos/recuperar-una-validacion-documento": "resources/document-validations/retrieve-a-document-validation",
	"resources/validaciones-documentos/listar-todas-las-validaciones-documentos": "resources/document-validations/list-all-document-validations",
	"resources/validaciones-documentos/actualizar-una-validacion-documento": "resources/document-validations/update-a-document-validation",
	"resources/validaciones-documentos/crear-una-validacion-nombre": "resources/document-validations/create-a-name-validation",
	"resources/validaciones-documentos/eliminar-una-validacion-documento": "resources/document-validations/delete-a-document-validation",
	"identity/verificacion-identidad": "identity/identity-verification",
	"validacion-identidad/colombia/guia-documentos-identidad-colombia": "identity-validation/colombia/colombia-identity-documents-guide",
	"identidad/honduras/votacion": "identity/honduras/votacion",
	"identity/estados-unidos": "identity/united-states",
	"validacion-empresarial/verificacion-empresarial": "business-validation/business-verification",
	"validacion-empresarial/argentina": "business-validation/argentina",
	"validacion-empresarial/bolivia": "business-validation/bolivia",
	"validacion-empresarial/brazil": "business-validation/brazil",
	"validacion-empresarial/canada": "business-validation/canada",
	"validacion-empresarial/chilean": "business-validation/chilean",
	"validacion-empresarial/costa-rica": "business-validation/costa-rica",
	"validacion-empresarial/ecuador": "business-validation/ecuador",
	"validacion-empresarial/mexico": "business-validation/mexico",
	"validacion-empresarial/panama": "business-validation/panama",
	"validacion-empresarial/paraguay": "business-validation/paraguay",
	"validacion-empresarial/peru": "business-validation/peru",
	"validacion-empresarial/united-states": "business-validation/united-states",
	"validacion-vehiculos/verificacion-vehiculos": "vehicle-validation/vehicle-verification",
	"validacion-vehiculos/argentina": "vehicle-validation/argentina",
	"validacion-vehiculos/argentina/vehicle-v3": "vehicle-validation/argentina/vehicle-v3",
	"validacion-vehiculos/argentina/buenos-aires-traffic-infractions": "vehicle-validation/argentina/buenos-aires-traffic-infractions",
	"validacion-vehiculos/argentina/buenos-aires-technical-inspection": "vehicle-validation/argentina/buenos-aires-technical-inspection",
	"validacion-vehiculos/argentina/rto": "vehicle-validation/argentina/rto",
	"validacion-vehiculos/bolivia": "vehicle-validation/bolivia",
	"validacion-vehiculos/brazil": "vehicle-validation/brazil",
	"validacion-vehiculos/chile": "vehicle-validation/chile",
	"validacion-vehiculos/chile/transport-vehicle": "vehicle-validation/chile/transport-vehicle",
	"validacion-vehiculos/chile/vehicle-technical-review": "vehicle-validation/chile/vehicle-technical-review",
	"validacion-vehiculos/chile/vehicle-soap": "vehicle-validation/chile/vehicle-soap",
	"validacion-vehiculos/chile/vehicle-soap-plate": "vehicle-validation/chile/vehicle-soap-plate",
	"validacion-vehiculos/chile/vehicle-stolen": "vehicle-validation/chile/vehicle-stolen",
	"validacion-vehiculos/colombia": "vehicle-validation/colombia",
	"validacion-vehiculos/colombia/impuestos-bogota": "vehicle-validation/colombia/bogota-taxes",
	"validacion-vehiculos/colombia/multas-vehiculos-bogota": "vehicle-validation/colombia/bogota-vehicle-fines",
	"validacion-vehiculos/colombia/medellin-multas-vehiculo": "vehicle-validation/colombia/medellin-vehicle-fines",
	"validacion-vehiculos/colombia/accidentalidad-vehiculos-bogota": "vehicle-validation/colombia/bogota-vehicle-accidentality",
	"validacion-vehiculos/colombia/pico-y-placa-bogota": "vehicle-validation/colombia/bogota-pico-y-placa",
	"validacion-vehiculos/colombia/taxis-conductores-bogota-por-placa": "vehicle-validation/colombia/bogota-taxi-drivers-by-plate",
	"validacion-vehiculos/colombia/taxis-conductores-bogota-por-tarjeta": "vehicle-validation/colombia/bogota-taxi-drivers-by-control-card",
	"validacion-vehiculos/colombia/valores-vehiculos-por-placa-fasecolda": "vehicle-validation/colombia/fasecolda-values-by-plate",
	"validacion-vehiculos/colombia/vehiculo-por-codigo-fasecolda": "vehicle-validation/colombia/fasecolda-vehicle-by-code",
	"validacion-vehiculos/colombia/verificacion-siniestros-fasecolda": "vehicle-validation/colombia/fasecolda-sinister-verification",
	"validacion-vehiculos/colombia/registros-vehiculos-por-placa-runt": "vehicle-validation/colombia/runt-vehicle-by-plate",
	"validacion-vehiculos/colombia/registros-vehiculos-por-placa-simplificado-runt": "vehicle-validation/colombia/runt-vehicle-by-plate-simplified",
	"validacion-vehiculos/colombia/runt-vehiculo": "vehicle-validation/colombia/runt-vehiculo",
	"validacion-vehiculos/colombia/runt-propietarios-vehiculo": "vehicle-validation/colombia/runt-vehicle-owners",
	"validacion-vehiculos/colombia/registros-vehiculos-por-vin-runt": "vehicle-validation/colombia/runt-vehicle-by-vin",
	"validacion-vehiculos/colombia/runt-soat-rtm": "vehicle-validation/colombia/runt-vehicle-soat-rtm",
	"validacion-vehiculos/colombia/multas-simit": "vehicle-validation/colombia/simit-fines",
	"validacion-vehiculos/colombia/simit-comparendo-detalles": "vehicle-validation/colombia/simit-comparendo-details",
	"validacion-vehiculos/colombia/acuerdos-simit": "vehicle-validation/colombia/simit-agreements",
	"validacion-vehiculos/colombia/resoluciones-simit": "vehicle-validation/colombia/simit-resolutions",
	"validacion-vehiculos/colombia/suspensiones-licencia-simit": "vehicle-validation/colombia/simit-suspensiones",
	"validacion-vehiculos/colombia/consulta-general-por-documento-simit": "vehicle-validation/colombia/simit-general-query-by-document",
	"validacion-vehiculos/colombia/consulta-general-por-placa-simit": "vehicle-validation/colombia/simit-general-query-by-plate",
	"validacion-vehiculos/colombia/registros-entrenamiento-sisconmp": "vehicle-validation/colombia/sisconmp-trainings",
	"validacion-vehiculos/costa-rica": "vehicle-validation/costa-rica",
	"validacion-vehiculos/canada/placa-ontario": "vehicle-validation/canada/ontario-plate",
	"validacion-vehiculos/ecuador": "vehicle-validation/ecuador",
	"validacion-vehiculos/mexico": "vehicle-validation/mexico",
	"validacion-vehiculos/paraguay": "vehicle-validation/paraguay",
	"validacion-vehiculos/peru": "vehicle-validation/peru",
	"validacion-vehiculos/peru/informacion-vehiculo": "vehicle-validation/peru/vehicle-information",
	"validacion-vehiculos/peru/peru-informacion-vehiculo-v3": "vehicle-validation/peru/peru-vehicle-v3",
	"validacion-vehiculos/peru/seguro-vehiculo": "vehicle-validation/peru/vehicle-insurance",
	"validacion-vehiculos/peru/peru-setare-arequipa": "vehicle-validation/peru/peru-setare-arequipa",
	"validacion-vehiculos/peru/peru-inspeccion-tecnica": "vehicle-validation/peru/peru-vehicle-citv",
	"validacion-vehiculos/peru/peru-orden-captura": "vehicle-validation/peru/peru-vehicle-sat-captura",
	"validacion-vehiculos/estados-unidos-vin": "vehicle-validation/united-states/vehicle-by-vin",
	"validacion-vehiculos/colombia/licencia-conducir-runt": "vehicle-validation/colombia/runt-drivers-license",
	"validacion-vehiculos/colombia/licencia-conducir-runt-basico": "vehicle-validation/colombia/runt-drivers-license-basic",
	"validaciones-conductores/chile-licencia-conducir": "driver-validation/chile-driver-license",
	"validaciones-conductores/chile-licencia-bloqueo": "driver-validation/chile-driver-license-block",
	"validaciones-conductores/peru-licencia-conducir": "driver-validation/peru-driver-license",
	"validaciones-vehiculos/licencia-de-manejo-florida": "driver-validation/florida-driver-license",
	"validaciones-vehiculos/licencia-de-manejo-kansas": "driver-validation/kansas-driver-license",
	"validaciones-vehiculos/licencia-de-manejo-ontario": "driver-validation/ontario-driver-license",
	"verificacion-antecendentes/verificacion-antecendentes-argentina-certificado-penal": "background-check/argentina-certificate-verify",
	"verificacion-antecendentes/verificacion-antecendentes-chile-certificado-registro-civil": "background-check/chile-certificate-verify",
	"verificacion-antecendentes/verificacion-antecendentes-chile-antecedentes": "background-check/chile-antecedentes",
	"verificacion-antecendentes/verificacion-antecendentes-chile-d80": "background-check/chile-d80",
	"verificacion-antecendentes/verificacion-antecendentes-estados-unidos-entradas-pasaporte": "background-check/united-states-passport-entries",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-contratos-publicos": "background-check/colombia-public-contracts",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-policia": "background-check/colombia-police-record-check",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial": "background-check/colombia-police-compliance-corrective-measures",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-cumplimiento-policial-premium": "background-check/colombia-police-compliance-corrective-measures-premium",
	"verificacion-antecendentes/verificacion-antecendentes-colombia-procuraduria": "background-check/colombia-disciplinary-records-attorneys-office",
	"verificacion-de-antecedentes/internacional/verificacion-de-antecedentes-onu": "background-check/onu-background-check",
	"legal/votacion": "legal/voting",
	"legal/votacion-eci-epic": "legal/voting-eci-epic",
	"legal/salud": "legal/health",
	"legal/verificar-afiliaciones-colombianas": "legal/verify-colombian-affiliations",
	"resources/proyectos/proyectos": "resources/projects/projects",
	"resources/proyectos/el-objeto-proyecto": "resources/projects/the-project-object",
	"resources/proyectos/listar-todos-los-proyectos": "resources/projects/projects-list",
	"resources/proyectos/recuperar-un-proyecto": "resources/projects/projects-show",
	"resources/proyectos/crear-un-proyecto": "resources/projects/projects-create",
	"resources/proyectos/actualizar-un-proyecto": "resources/projects/projects-update",
	"resources/proyectos/eliminar-un-proyecto": "resources/projects/projects-delete",
	"resources/flujos-de-proyecto/el-objeto-flujo-de-proyecto": "resources/project-flows/the-project-flow-object",
	"resources/flujos-de-proyecto/actualizar-un-flujo-de-proyecto": "resources/project-flows/project-flows-update",
	"resources/flujos-de-proyecto/eliminar-un-flujo-de-proyecto": "resources/project-flows/project-flows-delete",
	"resources/inicios-sesion-aplicacion/inicios-sesion-aplicacion": "resources/app-logins/app-logins",
	"resources/inicios-sesion-aplicacion/el-objeto-inicio-sesion-aplicacion": "resources/app-logins/the-app-login-object",
	"resources/inicios-sesion-aplicacion/crear-un-inicio-sesion-aplicacion": "resources/app-logins/create-an-app-login",
	"resources/inicios-sesion-aplicacion/recuperar-un-inicio-sesion-aplicacion": "resources/app-logins/retrieve-an-app-login",
	"resources/inicios-sesion-aplicacion/listar-todos-los-inicios-sesion-aplicacion": "resources/app-logins/list-all-app-logins",
	"resources/inicios-sesion-aplicacion/crear-una-validacion-biometrica-inicio-sesion-aplicacion": "resources/app-logins/create-an-app-login-biometric-validation",
	"resources/inicios-sesion-aplicacion/validar-una-validacion-biometrica-inicio-sesion-aplicacion": "resources/app-logins/validate-an-app-login-biometric-validation",
	"resources/inicios-sesion-aplicacion/ejemplo-acceso-por-email": "resources/app-logins/email-access-example",
	"resources/registros-aplicacion/registros-aplicacion": "resources/app-registrations/app-registrations",
	"resources/registros-aplicacion/el-objeto-registro-aplicacion": "resources/app-registrations/the-app-registration-object",
	"resources/registros-aplicacion/crear-un-registro-aplicacion": "resources/app-registrations/create-an-app-registration",
	"resources/registros-aplicacion/recuperar-un-registro-aplicacion": "resources/app-registrations/retrieve-an-app-registration",
	"resources/registros-aplicacion/reenviar-enlace-registro-aplicacion": "resources/app-registrations/resend-an-app-registration-link",
	"resources/registros-aplicacion/listar-todos-los-registros-aplicacion": "resources/app-registrations/list-all-app-registrations",
	"resources/registros-aplicacion/crear-una-validacion-biometrica-registro-aplicacion": "resources/app-registrations/create-an-app-registration-biometric-validation",
	"resources/registros-aplicacion/crear-una-validacion-documento-registro-aplicacion": "resources/app-registrations/create-an-app-registration-document-validation",
	"resources/registros-aplicacion/crear-una-validacion-email-registro-aplicacion": "resources/app-registrations/create-an-app-registration-email-validation",
	"resources/registros-aplicacion/crear-una-validacion-telefono-registro-aplicacion": "resources/app-registrations/create-an-app-registration-phone-validation",
	"resources/registros-aplicacion/validar-una-validacion-email-registro-aplicacion": "resources/app-registrations/validate-an-app-registration-email-validation",
	"resources/registros-aplicacion/validar-una-validacion-telefono-registro-aplicacion": "resources/app-registrations/validate-an-app-registration-phone-validation",
	"resources/registros-aplicacion/sincronizar-estado-registro-aplicacion": "resources/app-registrations/sync-app-registration-status",
	"resources/creditos/creditos": "resources/credits/credits",
	"resources/creditos/el-objeto-credito": "resources/credits/the-credit-object",
	"resources/creditos/listar-todos-los-registros-credito": "resources/credits/list-all-credit-records",
	"resources/creditos/recuperar-un-registro-credito": "resources/credits/retrieve-a-credit-record",
	"resources/validaciones-email/validaciones-email": "resources/email-validations/email-validations",
	"resources/validaciones-email/el-objeto-validacion-email": "resources/email-validations/the-email-validation-object",
	"resources/validaciones-email/crear-una-validacion-email": "resources/email-validations/create-an-email-validation",
	"resources/validaciones-email/recuperar-una-validacion-email": "resources/email-validations/retrieve-an-email-validation",
	"resources/validaciones-email/listar-todas-las-validaciones-email": "resources/email-validations/list-all-email-validations",
	"resources/validaciones-email/validar-una-validacion-email": "resources/email-validations/validate-an-email-validation",
	"resources/validaciones-telefono/validaciones-telefono": "resources/phone-validations/phone-validations",
	"resources/validaciones-telefono/el-objeto-validacion-telefono": "resources/phone-validations/the-phone-validation-object",
	"resources/validaciones-telefono/crear-una-validacion-telefono-manual": "resources/phone-validations/create-a-manual-phone-validation",
	"resources/validaciones-telefono/crear-una-validacion-telefono": "resources/phone-validations/create-a-phone-validation",
	"resources/validaciones-telefono/recuperar-una-validacion-telefono": "resources/phone-validations/retrieve-a-phone-validation",
	"resources/validaciones-telefono/listar-todas-las-validaciones-telefono": "resources/phone-validations/list-all-phone-validations",
	"resources/validaciones-telefono/validar-una-validacion-telefono": "resources/phone-validations/validate-a-phone-validation",
	"resources/tickets-soporte/tickets-soporte": "resources/support-tickets/support-tickets",
	"resources/tickets-soporte/el-objeto-ticket-soporte": "resources/support-tickets/the-support-ticket-object",
	"resources/tickets-soporte/politica-sla-ans": "resources/support-tickets/sla-ans-policy",
	"resources/tickets-soporte/crear-un-ticket-soporte": "resources/support-tickets/create-a-support-ticket",
	"resources/tickets-soporte/recuperar-un-ticket-soporte": "resources/support-tickets/retrieve-a-support-ticket",
	"resources/tickets-soporte/listar-todos-los-tickets-soporte": "resources/support-tickets/list-all-support-tickets",
	"resources/uso/uso": "resources/usage/usage",
	"resources/webhooks/integracion-webhook": "resources/webhooks/webhook-integration",
	"resources/webhooks/eventos-soportados": "resources/webhooks/supported-events",
	"resources/webhooks/el-objeto-webhook": "resources/webhooks/the-webhook-object",
	"resources/webhooks/crear-un-webhook": "resources/webhooks/create-a-webhook",
	"resources/webhooks/recuperar-un-webhook": "resources/webhooks/retrieve-a-webhook",
	"resources/webhooks/listar-todos-los-webhooks": "resources/webhooks/list-all-webhooks",
	"resources/webhooks/actualizar-un-webhook": "resources/webhooks/update-a-webhook",
	"resources/webhooks/eliminar-un-webhook": "resources/webhooks/delete-a-webhook",
	"resources/webhooks/probar-un-webhook": "resources/webhooks/test-a-webhook",
	"resources/webhooks/rotar-secreto-webhook": "resources/webhooks/rotate-webhook-secret",
	"resources/webhooks/eventos-de-webhook": "resources/webhooks/webhook-events",
	"resources/webhooks/eventos/onboarding-app-registration-created": "resources/webhooks/events/onboarding-app-registration-created",
	"resources/webhooks/eventos/onboarding-app-registration-sync-sign-up-form": "resources/webhooks/events/onboarding-app-registration-sync-sign-up-form",
	"resources/webhooks/eventos/onboarding-app-registration-sync-instructions": "resources/webhooks/events/onboarding-app-registration-sync-instructions",
	"resources/webhooks/eventos/onboarding-app-registration-sync-document": "resources/webhooks/events/onboarding-app-registration-sync-document",
	"resources/webhooks/eventos/onboarding-app-registration-sync-liveness": "resources/webhooks/events/onboarding-app-registration-sync-liveness",
	"resources/webhooks/eventos/onboarding-app-registration-completed": "resources/webhooks/events/onboarding-app-registration-completed",
	"resources/webhooks/eventos/onboarding-app-registration-needs-manual-verification": "resources/webhooks/events/onboarding-app-registration-needs-manual-verification",
	"resources/webhooks/eventos/onboarding-app-registration-completed-without-kyc": "resources/webhooks/events/onboarding-app-registration-completed-without-kyc",
	"resources/webhooks/eventos/onboarding-app-registration-failed": "resources/webhooks/events/onboarding-app-registration-failed",
	"resources/webhooks/eventos/onboarding-app-registration-person-already-set": "resources/webhooks/events/onboarding-app-registration-person-already-set",
	"resources/webhooks/eventos/onboarding-verification-session-updated": "resources/webhooks/events/onboarding-verification-session-updated",
	"resources/webhooks/eventos/onboarding-email-validation-created": "resources/webhooks/events/onboarding-email-validation-created",
	"resources/webhooks/eventos/onboarding-email-validation-resend": "resources/webhooks/events/onboarding-email-validation-resend",
	"resources/webhooks/eventos/onboarding-email-validation-validated": "resources/webhooks/events/onboarding-email-validation-validated",
	"resources/webhooks/eventos/onboarding-email-validation-otp-incorect": "resources/webhooks/events/onboarding-email-validation-otp-incorect",
	"resources/webhooks/eventos/onboarding-email-validation-failed": "resources/webhooks/events/onboarding-email-validation-failed",
	"resources/webhooks/eventos/onboarding-email-validation-expired": "resources/webhooks/events/onboarding-email-validation-expired",
	"resources/webhooks/eventos/onboarding-phone-validation-created": "resources/webhooks/events/onboarding-phone-validation-created",
	"resources/webhooks/eventos/onboarding-phone-validation-resend": "resources/webhooks/events/onboarding-phone-validation-resend",
	"resources/webhooks/eventos/onboarding-phone-validation-validated": "resources/webhooks/events/onboarding-phone-validation-validated",
	"resources/webhooks/eventos/onboarding-phone-validation-otp-incorect": "resources/webhooks/events/onboarding-phone-validation-otp-incorect",
	"resources/webhooks/eventos/onboarding-phone-validation-failed": "resources/webhooks/events/onboarding-phone-validation-failed",
	"resources/webhooks/eventos/onboarding-phone-validation-expired": "resources/webhooks/events/onboarding-phone-validation-expired",
	"resources/webhooks/eventos/onboarding-document-liveness-failed": "resources/webhooks/events/onboarding-document-liveness-failed",
	"resources/webhooks/eventos/onboarding-document-validation-created": "resources/webhooks/events/onboarding-document-validation-created",
	"resources/webhooks/eventos/onboarding-document-validation-source-lookup": "resources/webhooks/events/onboarding-document-validation-source-lookup",
	"resources/webhooks/eventos/onboarding-document-validation-data-source-error": "resources/webhooks/events/onboarding-document-validation-data-source-error",
	"resources/webhooks/eventos/onboarding-document-validation-manual-name-reviewed": "resources/webhooks/events/onboarding-document-validation-manual-name-reviewed",
	"resources/webhooks/eventos/onboarding-document-validation-manual-verification-required": "resources/webhooks/events/onboarding-document-validation-manual-verification-required",
	"resources/webhooks/eventos/onboarding-information-validation-background-check": "resources/webhooks/events/onboarding-information-validation-background-check",
	"resources/webhooks/eventos/onboarding-information-validation-updated": "resources/webhooks/events/onboarding-information-validation-updated",
	"resources/webhooks/eventos/document-liveness-completed": "resources/webhooks/events/document-liveness-completed",
	"resources/webhooks/eventos/document-liveness-failed": "resources/webhooks/events/document-liveness-failed",
	"resources/webhooks/eventos/onboarding-biometric-validation-new": "resources/webhooks/events/onboarding-biometric-validation-new",
	"resources/webhooks/eventos/onboarding-biometric-validation-validated": "resources/webhooks/events/onboarding-biometric-validation-validated",
	"resources/webhooks/eventos/onboarding-biometric-validation-failed": "resources/webhooks/events/onboarding-biometric-validation-failed",
	"resources/webhooks/eventos/onboarding-biometric-validation-created-person": "resources/webhooks/events/onboarding-biometric-validation-created-person",
	"resources/webhooks/eventos/onboarding-biometric-validation-liveness-failed": "resources/webhooks/events/onboarding-biometric-validation-liveness-failed",
	"resources/webhooks/eventos/onboarding-biometrics-liveness-score-not-acceptable": "resources/webhooks/events/onboarding-biometrics-liveness-score-not-acceptable",
	"resources/webhooks/eventos/onboarding-face-verification-compare": "resources/webhooks/events/onboarding-face-verification-compare",
	"resources/webhooks/eventos/fleet-alert-soat-expiring": "resources/webhooks/events/fleet-alert-soat-expiring",
	"resources/webhooks/eventos/fleet-alert-license-expiring": "resources/webhooks/events/fleet-alert-license-expiring",
	"resources/webhooks/eventos/fleet-alert-license-expired": "resources/webhooks/events/fleet-alert-license-expired",
	"resources/webhooks/eventos/fleet-alert-new-driver-fine": "resources/webhooks/events/fleet-alert-new-driver-fine",
	"resources/webhooks/eventos/fleet-alert-driver-fine-amount-changed": "resources/webhooks/events/fleet-alert-driver-fine-amount-changed",
	"resources/webhooks/eventos/fleet-alert-soat-expired": "resources/webhooks/events/fleet-alert-soat-expired",
	"resources/webhooks/eventos/fleet-alert-rtm-expiring": "resources/webhooks/events/fleet-alert-rtm-expiring",
	"resources/webhooks/eventos/fleet-alert-rtm-expired": "resources/webhooks/events/fleet-alert-rtm-expired",
	"resources/webhooks/eventos/fleet-alert-new-comparendo": "resources/webhooks/events/fleet-alert-new-comparendo",
	"resources/webhooks/eventos/fleet-alert-fine-amount-changed": "resources/webhooks/events/fleet-alert-fine-amount-changed",
	"resources/webhooks/eventos/fleet-alert-ownership-changed": "resources/webhooks/events/fleet-alert-ownership-changed",
	"resources/webhooks/eventos/fleet-alert-new-claim": "resources/webhooks/events/fleet-alert-new-claim",
	"resources/webhooks/eventos/fleet-alert-check-failed": "resources/webhooks/events/fleet-alert-check-failed",
	"resources/webhooks/eventos/fleet-alert-custom": "resources/webhooks/events/fleet-alert-custom",
	"resources/webhooks/eventos/smart-batch-report-generated": "resources/webhooks/events/smart-batch-report-generated",
	"resources/webhooks/eventos/smart-batch-report-generation-failed": "resources/webhooks/events/smart-batch-report-generation-failed",
	"resources/webhooks/eventos/smart-batch-report-sent": "resources/webhooks/events/smart-batch-report-sent",
	"resources/webhooks/eventos/smart-batch-report-delivery-failed": "resources/webhooks/events/smart-batch-report-delivery-failed",
	"resources/webhooks/eventos/smart-batch-batch-completed": "resources/webhooks/events/smart-batch-batch-completed",
	"resources/webhooks/eventos/smart-batch-row-completed": "resources/webhooks/events/smart-batch-row-completed",
	"resources/webhooks/eventos/reports-b2c-order-created": "resources/webhooks/events/reports-b2c-order-created",
	"resources/webhooks/eventos/reports-b2c-order-paid": "resources/webhooks/events/reports-b2c-order-paid",
	"resources/webhooks/eventos/reports-b2c-order-running": "resources/webhooks/events/reports-b2c-order-running",
	"resources/webhooks/eventos/reports-b2c-order-completed": "resources/webhooks/events/reports-b2c-order-completed",
	"resources/webhooks/eventos/reports-b2c-order-partial": "resources/webhooks/events/reports-b2c-order-partial",
	"resources/webhooks/eventos/reports-b2c-order-updated": "resources/webhooks/events/reports-b2c-order-updated",
	"resources/webhooks/eventos/reports-b2c-order-failed": "resources/webhooks/events/reports-b2c-order-failed",
	"resources/webhooks/eventos/reports-b2c-order-refunded": "resources/webhooks/events/reports-b2c-order-refunded",
	"resources/webhooks/eventos/reports-b2c-order-expired": "resources/webhooks/events/reports-b2c-order-expired",
	"resources/webhooks/eventos/reports-b2c-order-pdf-exported": "resources/webhooks/events/reports-b2c-order-pdf-exported",
	"resources/webhooks/eventos/reports-b2c-order-share-link-created": "resources/webhooks/events/reports-b2c-order-share-link-created",
	"resources/webhooks/eventos/reports-b2c-order-share-link-revoked": "resources/webhooks/events/reports-b2c-order-share-link-revoked",
	"resources/webhooks/eventos/reports-b2c-pack-order-paid": "resources/webhooks/events/reports-b2c-pack-order-paid",
	"resources/webhooks/eventos/reports-b2c-pack-order-expired": "resources/webhooks/events/reports-b2c-pack-order-expired",
	"resources/webhooks/eventos/reports-b2c-webhook-test": "resources/webhooks/events/reports-b2c-webhook-test",
	"resources/webhooks/eventos/auth-login-succeeded": "resources/webhooks/events/auth-login-succeeded",
	"resources/webhooks/eventos/auth-session-revoked": "resources/webhooks/events/auth-session-revoked",
	"resources/webhooks/eventos/auth-user-blocked": "resources/webhooks/events/auth-user-blocked",
	"resources/webhooks/eventos/auth-user-unblocked": "resources/webhooks/events/auth-user-unblocked",
	"resources/webhooks/eventos/auth-user-erased": "resources/webhooks/events/auth-user-erased",
	"resources/webhooks/eventos/auth-passkey-registered": "resources/webhooks/events/auth-passkey-registered",
	"resources/webhooks/eventos/auth-passkey-revoked": "resources/webhooks/events/auth-passkey-revoked",
	"resources/webhooks/eventos/auth-mfa-enrolled": "resources/webhooks/events/auth-mfa-enrolled",
	"resources/webhooks/eventos/auth-mfa-reset": "resources/webhooks/events/auth-mfa-reset",
	"resources/webhooks/eventos/auth-account-locked": "resources/webhooks/events/auth-account-locked",
	"resources/webhooks/eventos/auth-new-device": "resources/webhooks/events/auth-new-device",
	"resources/webhooks/eventos/auth-step-up-completed": "resources/webhooks/events/auth-step-up-completed",
	"resources/webhooks/eventos/auth-webhook-test": "resources/webhooks/events/auth-webhook-test",
	"legal/politica-privacidad": "legal/privacy-policy",
	"legal/terminos-y-condiciones": "legal/terms-and-conditions",
	"legal/acuerdo-de-niveles-de-servicio": "legal/service-level-agreement",
	"legal/politica-de-facturacion": "legal/billing-policy",
	"legal/verifik-for-enterprises-hub-esp": "legal/verifik-for-enterprises-hub-eng",
	"legal/smartcheck-terminos-y-condiciones-de-uso": "legal/smartcheck-terms-and-conditions-of-use",
	"hoja-ruta/roadmap-2026": "roadmap/roadmap-2026",
};

/**
 * Korean citizen page uses the identity-validation path. Fold it into the
 * same cluster as docs/identity/colombia.mdx.
 */
const KO_REL_PATH_TO_CANONICAL = {
	"identity-validation/colombia/colombian-citizen": "identity/colombia",
};

/**
 * @param {string} rootFolder
 * @param {string} relPathNoExt
 */
const canonicalLogicalKey = (rootFolder, relPathNoExt) => {
	if (rootFolder === "docs-es") {
		return ES_REL_PATH_TO_CANONICAL[relPathNoExt] || relPathNoExt;
	}
	if (rootFolder === "docs-ko") {
		return KO_REL_PATH_TO_CANONICAL[relPathNoExt] || relPathNoExt;
	}
	return relPathNoExt;
};

const walkDocs = (rootAbs) => {
	const out = [];
	if (!fs.existsSync(rootAbs)) return out;
	const stack = [rootAbs];
	while (stack.length) {
		const current = stack.pop();
		for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
			const full = path.join(current, entry.name);
			if (entry.isDirectory()) {
				stack.push(full);
				continue;
			}
			const ext = path.extname(entry.name).toLowerCase();
			if (SUPPORTED_EXT.has(ext)) out.push(full);
		}
	}
	return out;
};

const stripFrontmatter = (text) => {
	if (!text.startsWith("---")) return "";
	const end = text.indexOf("\n---", 3);
	if (end === -1) return "";
	return text.slice(3, end);
};

const extractSlug = (frontmatter) => {
	const m = /^slug:\s*(\/.*)\s*$/m.exec(frontmatter);
	return m ? m[1].trim() : null;
};

const defaultSlugFromRelPath = (relPath) => `/${relPath.replace(/\\/g, "/")}`;

const joinUrlPath = (routeBasePath, slug) => {
	const rb = routeBasePath ? `/${routeBasePath.replace(/^\/|\/$/g, "")}` : "";
	const sl = slug.startsWith("/") ? slug : `/${slug}`;
	const combined = `${rb}${sl}`;
	const parts = combined.split("/").filter(Boolean);
	const joined = `/${parts.join("/")}`;
	return TRAILING_SLASH ? (joined.endsWith("/") ? joined : `${joined}/`) : joined.replace(/\/$/, "") || "/";
};

const toAbsolutePermalink = (pathname) => {
	const base = SITE_URL.endsWith("/") ? SITE_URL.slice(0, -1) : SITE_URL;
	const p = pathname.startsWith("/") ? pathname : `/${pathname}`;
	return `${base}${p}`;
};

const main = () => {
	const repoRoot = path.resolve(__dirname, "..");
	/** @type {Record<string, Record<string, string>>} */
	const clusters = {};

	for (const plugin of DOC_PLUGINS) {
		const rootAbs = path.join(repoRoot, plugin.root);
		const files = walkDocs(rootAbs);
		for (const abs of files) {
			const rel = path.relative(rootAbs, abs).replace(/\\/g, "/");
			const relNoExt = rel.replace(/\.(mdx|md)$/i, "");
			const raw = fs.readFileSync(abs, "utf8");
			const fm = stripFrontmatter(raw);
			let slug = extractSlug(fm);
			if (!slug) slug = defaultSlugFromRelPath(relNoExt);
			const pathname = joinUrlPath(plugin.routeBasePath, slug);
			const permalink = toAbsolutePermalink(pathname);
			if (isNonCanonicalPermalink(permalink)) continue;
			const logicalKey = canonicalLogicalKey(plugin.root, relNoExt);

			if (!clusters[logicalKey]) clusters[logicalKey] = {};
			clusters[logicalKey][plugin.hreflang] = permalink;
		}
	}

	const filtered = {};
	for (const [key, locales] of Object.entries(clusters)) {
		if (Object.keys(locales).length >= 2) filtered[key] = locales;
	}

	/** @type {Record<string, string>} */
	const permalinkToKey = {};
	for (const [key, locales] of Object.entries(filtered)) {
		for (const url of Object.values(locales)) {
			permalinkToKey[url] = key;
		}
	}

	const outDir = path.join(repoRoot, "static");
	if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
	const outPath = path.join(outDir, "hreflang-manifest.json");
	const payload = {
		generatedAt: new Date().toISOString(),
		siteUrl: SITE_URL,
		clusters: filtered,
		permalinkToKey,
	};

	fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
	console.log(
		`Wrote ${outPath} (${Object.keys(filtered).length} clusters, ${Object.keys(permalinkToKey).length} permalinks)`,
	);
};

main();
