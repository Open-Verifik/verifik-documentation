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
