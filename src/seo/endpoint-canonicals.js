/**
 * Canonical URLs and client redirects for the Nov 2026 SEO pass.
 *
 * One preferred URL per endpoint per language. Other copies stay in the repo.
 * Identical copies are client redirects. Different write-ups of the same
 * endpoint keep their page and point rel=canonical at the preferred URL.
 * The sitemap drops the non-canonical URLs.
 *
 * Spanish is not on Docusaurus i18n (follow-up). Locale HTML is rewritten in
 * src/plugins/hreflang-inject.js from the URL prefix.
 */

const fs = require("fs");

const SITE = "https://docs.verifik.co";

/** @param {string} pathname site path, with or without trailing slash */
const withSlash = (pathname) => {
	if (!pathname || pathname === "/") return "/";
	return pathname.endsWith("/") ? pathname : `${pathname}/`;
};

const abs = (pathname) => `${SITE}${withSlash(pathname)}`;

/**
 * Preferred URL for each endpoint that has more than one route.
 * Keys are the non-canonical pathnames (trailing slash).
 *
 * Colombia citizen (GET/POST /v2/co/cedula) — sidebar doc identity/colombia.
 * Colombia full ID (GET /v2/co/cedula/extra) — sidebar doc identity/colombia-full-id.
 *
 * Registraduría certificate and Policía Nacional have a single public URL per
 * language (listed in ALREADY_CANONICAL). The misspelled Policía slug is a
 * client redirect, not a second canonical.
 *
 * @type {Record<string, string>}
 */
const CANONICAL_BY_PATH = {
	// EN — Colombian citizen. /identity/colombia/ is the sidebar page.
	"/identity-validation/colombia/colombian-citizen/": abs("/identity/colombia"),
	// ES — same endpoint. /verifik-es/identity-validation/colombia/ is an identical
	// copy and is a client redirect, so it is not listed here.
	"/verifik-es/validacion-identidad/colombia/ciudadano-colombiano/": abs("/verifik-es/identidad/colombia"),
	// ZH — same title on both routes. identity/colombia is the preferred page.
	"/verifik-zh/identity-validation/colombia/colombian-citizen/": abs("/verifik-zh/identity/colombia"),
	// EN — Colombia full ID.
	"/identity-validation/colombia/colombian-citizen-with-extra-data/": abs("/identity/colombia-full-id"),
	// ES — Colombia full ID. Slug on the preferred page is /identidad/colombia-full-id.
	"/verifik-es/validacion-identidad/colombia/ciudadano-colombiano-con-datos-extra/": abs(
		"/verifik-es/identidad/colombia-full-id",
	),
};

/**
 * Endpoints in this pass that already have one URL per language.
 * Documented so the mapping is complete. Not excluded from the sitemap.
 */
const ALREADY_CANONICAL = [
	abs("/identity/colombia"),
	abs("/verifik-es/identidad/colombia"),
	abs("/verifik-zh/identity/colombia"),
	// Korean tree has only the identity-validation route for this endpoint.
	abs("/verifik-ko/identity-validation/colombia/colombian-citizen"),
	abs("/identity/colombia-full-id"),
	abs("/verifik-es/identidad/colombia-full-id"),
	abs("/identity/colombia-registraduria-certificate"),
	abs("/verifik-es/identidad/colombia-registraduria-certificate"),
	abs("/verifik-fr/identity/colombia-registraduria-certificate"),
	abs("/verifik-pt/identity/colombia-registraduria-certificate"),
	abs("/verifik-ko/identity/colombia-registraduria-certificate"),
	abs("/verifik-ja/identity/colombia-registraduria-certificate"),
	abs("/verifik-zh/identity/colombia-registraduria-certificate"),
	abs("/background-check/colombia-police-record-check"),
	abs("/verifik-es/verificacion-antecedentes/verificacion-antecedentes-colombia-policia"),
	abs("/verifik-fr/background-check/colombia-police-record-check"),
	abs("/verifik-pt/background-check/colombia-police-record-check"),
	abs("/verifik-ko/background-check/colombia-police-record-check"),
	abs("/verifik-ja/background-check/colombia-police-record-check"),
	abs("/verifik-zh/background-check/colombia-police-record-check"),
];

/**
 * Paths that must not be real routes, so @docusaurus/plugin-client-redirects
 * can emit a static meta-refresh HTML file. nginx will serve that file
 * instead of the SPA shell. The docs homepage is a real page (src/pages/index.js),
 * not a redirect, so the navbar logo and in-app links to "/" keep working.
 */
const CLIENT_REDIRECTS = [
	{ from: "/docs-es/terminos-y-condiciones", to: "/verifik-es/terminos-y-condiciones" },
	{ from: "/docs-es/legal/politica-privacidad", to: "/verifik-es/legal/politica-privacidad" },
	{ from: "/docs-es/acuerdo-de-niveles-de-servicio", to: "/verifik-es/acuerdo-de-niveles-de-servicio" },
	{ from: "/identity/identity-verification", to: "/identity/ekyc-identity-verification-guide" },
	{
		from: "/verifik-es/identidad/verificacion-identidad",
		to: "/verifik-es/identidad/guia-verificacion-identidad-ekyc",
	},
	// Identical body to docs-es/identity/colombia.mdx (drafted so this path is free).
	{ from: "/verifik-es/identity-validation/colombia", to: "/verifik-es/identidad/colombia" },
	{
		from: "/verifik-es/verificacion-antecendentes/verificacion-antecendentes-colombia-policia",
		to: "/verifik-es/verificacion-antecedentes/verificacion-antecedentes-colombia-policia",
	},
	// Pages removed or moved in the Dec 2026 docs redesign (old sitemap URLs). Each points at the page that now documents the same endpoint.
	{ from: "/accounts/authentication/api-key-access-via-email", to: "/authentication/api-key-access-via-email/" },
	{ from: "/accounts/authentication/api-key-access-via-phone", to: "/authentication/api-key-access-via-phone/" },
	{ from: "/accounts/authentication/create-new-token-and-revoke-previous-tokens", to: "/authentication/create-new-token-and-revoke-previous-tokens/" },
	{ from: "/accounts/clients/account-information", to: "/clients/account-information/" },
	{ from: "/background-check/colombia/disciplinary-records-in-colombia-attorneys-office", to: "/identity/colombia-procuraduria/" },
	{ from: "/business-validation/colombia/verify-legal-invoicer-in-dian-for-colombian-companies", to: "/business-validation/colombia-legal-invoicer-verification/" },
	{ from: "/business-validation/mexican-companies", to: "/business-validation/mexico/" },
	{ from: "/identity-validation/argentina", to: "/identity/argentina/" },
	{ from: "/identity-validation/brazil", to: "/identity/brazil/" },
	{ from: "/identity-validation/ecuador", to: "/identity/ecuador/" },
	{ from: "/identity-validation/guatemala", to: "/identity/guatemala/" },
	{ from: "/identity-validation/spain-citizen", to: "/identity/spain-citizen/" },
	{ from: "/identity-validation/uruguay-citizen", to: "/identity/uruguay/" },
	{ from: "/ocr-engines/scan-gpt", to: "/ocr-engines/scan-agent/" },
	{ from: "/resources/app-logins/the-applogin-object", to: "/resources/the-app-login-object/" },
	{ from: "/resources/biometric-validations/create-an-app-login-biometric-validation", to: "/resources/create-an-app-login-biometric-validation/" },
	{ from: "/resources/biometric-validations/create-an-app-registration-biometric-validation", to: "/resources/app-registrations/create-an-app-registration-biometric-validation/" },
	{ from: "/resources/biometric-validations/list-all-biometric-validations", to: "/resources/list-all-biometric-validations/" },
	{ from: "/resources/biometric-validations/validate-an-app-login-biometric-validation", to: "/resources/validate-an-app-login-biometric-validation/" },
	{ from: "/resources/collections-1/list-all-collection", to: "/resources/list-all-collections/" },
	{ from: "/resources/collections/list-all-collection", to: "/resources/list-all-collections/" },
	{ from: "/resources/document-liveness/the-documentliveness-object", to: "/resources/the-document-liveness-object/" },
	{ from: "/resources/document-validations/the-documentvalidation-object", to: "/resources/the-document-validation-object/" },
	{ from: "/resources/email-validations/create-an-app-registration-email-validation", to: "/resources/app-registrations/create-an-app-registration-email-validation/" },
	{ from: "/resources/email-validations/create-email-validation", to: "/resources/create-an-email-validation/" },
	{ from: "/resources/email-validations/list-of-email-validations", to: "/resources/list-all-email-validations/" },
	{ from: "/resources/email-validations/validate-an-app-registration-email-validation", to: "/resources/app-registrations/validate-an-app-registration-email-validation/" },
	{ from: "/resources/phone-validations/validate-an-app-registration-phone-validation", to: "/resources/app-registrations/validate-an-app-registration-phone-validation/" },
	{ from: "/vehicle-validation/chile/chile-driver-license", to: "/driver-validation/chile-driver-license/" },
	{ from: "/vehicle-validation/chile/chile-vehicle-information", to: "/vehicle-validation/chile/" },
	{ from: "/vehicle-validation/colombia/colombian-vehicle-information-service", to: "/vehicle-validation/colombia/runt-vehicle-by-plate/" },
	{ from: "/vehicle-validation/colombia/complete-vehicle-with-historical-records-by-license-plate-and-identification-card", to: "/vehicle-validation/colombia/runt-vehicle-by-plate/" },
	{ from: "/vehicle-validation/colombia/general-query-of-simit-by-identification-document", to: "/vehicle-validation/colombia/simit-consultation/" },
	{ from: "/vehicle-validation/colombia/general-query-of-simit-by-license-plate", to: "/vehicle-validation/colombia/simit-general-query-by-plate/" },
	{ from: "/vehicle-validation/colombia/information-system-for-drivers-transporting-dangerous-goods", to: "/vehicle-validation/colombia/sisconmp-trainings/" },
	{ from: "/vehicle-validation/colombia/runt-colombian-vehicle", to: "/vehicle-validation/colombia/runt-vehicle-by-plate/" },
	{ from: "/vehicle-validation/colombia/runt-vehicle-records-by-plate-number-simplified", to: "/vehicle-validation/colombia/runt-vehicle-by-plate-simplified/" },
	{ from: "/vehicle-validation/colombia/sinister-verification-fasecolda", to: "/vehicle-validation/colombia-fasecolda-claims-verification/" },
	{ from: "/vehicle-validation/colombia/vehicle-fines-check-in-bogot-tta-colombia", to: "/vehicle-validation/colombia/bogota-vehicle-fines/" },
	{ from: "/vehicle-validation/colombia/vehicle-fines-check-in-bogota-colombia", to: "/vehicle-validation/colombia/bogota-vehicle-fines/" },
	{ from: "/vehicle-validation/colombia/vehicle-s-soat-and-rtm-by-plate-and-identification-document", to: "/vehicle-validation/colombia/runt-vehicle-soat-rtm/" },
	{ from: "/vehicle-validation/colombia/vehicle-values-by-code-fasecolda", to: "/vehicle-validation/colombia-fasecolda-vehicle-by-code/" },
	{ from: "/vehicle-validation/colombia/vehicle-values-by-plate-fasecolda", to: "/vehicle-validation/colombia-fasecolda-values-by-plate/" },
	{ from: "/vehicle-validation/ecuador/vehicle-information-lookup", to: "/vehicle-validation/ecuador/" },
	{ from: "/vehicle-validation/peru/peruvian-vehicle-insurance", to: "/vehicle-validation/peru/vehicle-insurance/" },
	{ from: "/verifik-biometrics-apis-1/scan-prompt", to: "/ocr-engines/scan-prompt/" },
	{ from: "/verifik-biometrics-apis/liveness/liveness-detection", to: "/biometrics/liveness/" },
	{ from: "/verifik-es/ocr-engines/scan-gpt", to: "/verifik-es/ocr-engines/scan-agent/" },
	{ from: "/verifik-es/verifik-es/smartenroll/retencion-de-datos", to: "/verifik-es/smartenroll/retencion-de-datos/" },
	{ from: "/verifik-fr/ocr-engines/scan-gpt", to: "/verifik-fr/ocr-engines/scan-agent/" },
	{ from: "/verifik-ja/ocr-engines/scan-gpt", to: "/verifik-ja/ocr-engines/scan-agent/" },
	{ from: "/verifik-ko/ocr-engines/scan-gpt", to: "/verifik-ko/ocr-engines/scan-agent/" },
	{ from: "/verifik-pt/ocr-engines/scan-gpt", to: "/verifik-pt/ocr-engines/scan-agent/" },
	{ from: "/verifik-zh/ocr-engines/scan-gpt", to: "/verifik-zh/ocr-engines/scan-agent/" },
	{ from: "/verifik-fr/vehicle-validation/peru/vehicle-information", to: "/verifik-fr/vehicle-validation/peru/peruvian-vehicle/" },
	{ from: "/verifik-ja/vehicle-validation/peru/vehicle-information", to: "/verifik-ja/vehicle-validation/peru/peruvian-vehicle/" },
	{ from: "/verifik-ko/vehicle-validation/peru/vehicle-information", to: "/verifik-ko/vehicle-validation/peru/peruvian-vehicle/" },
	{ from: "/verifik-pt/vehicle-validation/peru/vehicle-information", to: "/verifik-pt/vehicle-validation/peru/peruvian-vehicle/" },
	{ from: "/verifik-zh/vehicle-validation/peru/vehicle-information", to: "/verifik-zh/vehicle-validation/peru/peruvian-vehicle/" },
	// Unified Global Subscription Plans & orphaned duplicate/typo cleanup redirects
	{ from: "/verifik-es/planes-y-precios/planes-de-smart-access/planes-empresariales", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/planes-y-precios/planes-de-smart-access/sesiones", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/plans-and-pricings/planes-de-smart-access", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/plans-and-pricings/planes-de-smart-access/usuarios-activos", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/plans-and-pricings/planes-de-smartenroll", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/plans-and-pricings/smart-access-plans-planes-de-acceso-inteligente/sessions-sesiones", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/plans-and-pricings/smart-access-plans/extra-charges", to: "/verifik-es/planes-y-precios/" },
	{ from: "/verifik-es/resources/webhooks/create-a-webhook-crear-un-webhook", to: "/verifik-es/resources/webhooks/crear-un-webhook/" },
	{ from: "/verifik-es/resources/webhooks/delete-a-webhook-eliminar-un-webhook", to: "/verifik-es/resources/webhooks/delete-a-webhook/" },
	{ from: "/verifik-es/recursos/webhooks/el-objeto-de-webhook", to: "/verifik-es/resources/webhooks/el-objeto-de-webhook/" },
	{ from: "/verifik-es/recursos/webhooks/listar-todos-los-webhooks", to: "/verifik-es/resources/listar-todos-los-webhooks/" },
	{ from: "/resources/project-flows-flujos-de-proyecto/the-projectflow-object-objetos-de-flujo-de-proyecto", to: "/resources/project-flows/the-project-flow-object/" },
	{ from: "/verifik-es/apis-de-escaneo-de-documnetos/scan-studio/documentos-permitidos", to: "/verifik-es/ocr-engines/scan-agent/" },
	// Language home addresses have no page of their own (nginx answered 403). Each opens that language's introduction page.
	...["es", "fr", "pt", "ko", "ja", "zh"].map((locale) => ({
		from: `/verifik-${locale}`,
		to: `/verifik-${locale}/intro/`,
	})),
	// Partial-locale overview pages that now use the same path as English.
	...["fr", "pt", "ko", "ja", "zh"].flatMap((locale) =>
		["app-registrations", "project-flows"].map((page) => ({
			from: `/verifik-${locale}/resources/${page}`,
			to: `/verifik-${locale}/resources/${page}/${page}/`,
		})),
	),
];

const SITEMAP_IGNORE_PATTERNS = [
	"/api/**",
	"/blog/welcome",
	"/blog/welcome/**",
	"/blog/authors/yangshun",
	"/blog/authors/yangshun/**",
	"/blog/authors/all-sebastien-lorber-articles",
	"/blog/authors/all-sebastien-lorber-articles/**",
	"/blog/tags/docusaurus",
	"/blog/tags/docusaurus/**",
	"/blog/tags/facebook",
	"/blog/tags/facebook/**",
	"/blog/tags/hello",
	"/blog/tags/hello/**",
];

/**
 * @param {string} url absolute or path
 * @returns {string} pathname with trailing slash
 */
const pathnameOf = (url) => {
	try {
		const parsed = url.startsWith("http") ? new URL(url) : new URL(url, SITE);
		return withSlash(parsed.pathname);
	} catch {
		return withSlash(url);
	}
};

/**
 * @param {string} url
 */
const canonicalFor = (url) => CANONICAL_BY_PATH[pathnameOf(url)] || null;

/**
 * @param {string} url absolute permalink or pathname
 */
const isNonCanonicalPermalink = (url) => Boolean(canonicalFor(url));

/**
 * @param {string} url sitemap item URL
 */
/**
 * Docusaurus lastmod reads `git log` for the whole repo. This repo commits
 * the static build, so that log exceeds Node's maxBuffer and the build fails.
 * Use each route's source file mtime instead.
 *
 * @param {Array<{path?: string, metadata?: {sourceFilePath?: string}, routes?: any[]}>} routes
 * @returns {Map<string, string>} pathname with trailing slash -> YYYY-MM-DD
 */
const lastmodByRoutePath = (routes) => {
	const map = new Map();
	const stack = Array.isArray(routes) ? [...routes] : [];
	while (stack.length) {
		const route = stack.pop();
		if (!route || typeof route !== "object") continue;
		if (Array.isArray(route.routes)) stack.push(...route.routes);
		const src = route.metadata && route.metadata.sourceFilePath;
		if (!route.path || !src) continue;
		try {
			const day = fs.statSync(src).mtime.toISOString().slice(0, 10);
			map.set(pathnameOf(route.path), day);
		} catch {
			// Missing source files keep the fallback date applied by the caller.
		}
	}
	return map;
};

const shouldDropFromSitemap = (url) => {
	const path = pathnameOf(url);
	if (path.startsWith("/api/")) return true;
	if (path === "/blog/welcome/" || path.startsWith("/blog/welcome/")) return true;
	if (path.startsWith("/blog/authors/yangshun/")) return true;
	if (path.startsWith("/blog/authors/all-sebastien-lorber-articles/")) return true;
	if (path.startsWith("/blog/tags/docusaurus/")) return true;
	if (path.startsWith("/blog/tags/facebook/")) return true;
	if (path.startsWith("/blog/tags/hello/")) return true;
	return Boolean(CANONICAL_BY_PATH[path]);
};

module.exports = {
	SITE,
	CANONICAL_BY_PATH,
	ALREADY_CANONICAL,
	CLIENT_REDIRECTS,
	SITEMAP_IGNORE_PATTERNS,
	pathnameOf,
	canonicalFor,
	isNonCanonicalPermalink,
	shouldDropFromSitemap,
	lastmodByRoutePath,
};
