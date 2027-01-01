const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const sidebar = require(path.join(root, "sidebars.js")).default.tutorialSidebar;

const categoryLabels = [
	["Identity verification", "Identity"],
	["Business verification", "Business"],
	["Vehicle verification", "Vehicles"],
	["Driver validation", "Drivers"],
	["Background checks", "Background"],
	["Health", "Health"],
	["Legal verifications", "Legal"],
	["Voting records", "Voting"],
];

const countryAliases = {
	Chile: "Chile",
	Chilean: "Chile",
	Brazilian: "Brazil",
	Colombian: "Colombia",
	Argentinian: "Argentina",
	Bolivian: "Bolivia",
	Ecuadorian: "Ecuador",
	Guatemalan: "Guatemala",
	Honduran: "Honduras",
	Mexican: "Mexico",
	Peruvian: "Peru",
	Venezuelan: "Venezuela",
	"Dominican Republic": "Dominican Republic",
	Florida: "United States",
	Kansas: "United States",
	Ontario: "Canada",
	UK: "United Kingdom",
	EU: "European Union",
	"European Union": "European Union",
	Global: "Global",
	LATAM: "LATAM",
};

const countryFlags = {
	Argentina: "🇦🇷",
	Australia: "🇦🇺",
	Belgium: "🇧🇪",
	Belarus: "🇧🇾",
	Bolivia: "🇧🇴",
	Brazil: "🇧🇷",
	Canada: "🇨🇦",
	Chile: "🇨🇱",
	Colombia: "🇨🇴",
	"Costa Rica": "🇨🇷",
	Cuba: "🇨🇺",
	Czechia: "🇨🇿",
	Denmark: "🇩🇰",
	"Dominican Republic": "🇩🇴",
	Ecuador: "🇪🇨",
	"El Salvador": "🇸🇻",
	Estonia: "🇪🇪",
	"European Union": "🇪🇺",
	Finland: "🇫🇮",
	France: "🇫🇷",
	Germany: "🇩🇪",
	Guatemala: "🇬🇹",
	Honduras: "🇭🇳",
	Iceland: "🇮🇸",
	Israel: "🇮🇱",
	Japan: "🇯🇵",
	Latvia: "🇱🇻",
	Lithuania: "🇱🇹",
	Mexico: "🇲🇽",
	Netherlands: "🇳🇱",
	"New Zealand": "🇳🇿",
	Nicaragua: "🇳🇮",
	Norway: "🇳🇴",
	Panama: "🇵🇦",
	Paraguay: "🇵🇾",
	Peru: "🇵🇪",
	Poland: "🇵🇱",
	Portugal: "🇵🇹",
	"Puerto Rico": "🇵🇷",
	Romania: "🇷🇴",
	Singapore: "🇸🇬",
	Slovakia: "🇸🇰",
	Spain: "🇪🇸",
	Sweden: "🇸🇪",
	Switzerland: "🇨🇭",
	Taiwan: "🇹🇼",
	"Trinidad and Tobago": "🇹🇹",
	"United Kingdom": "🇬🇧",
	"United States": "🇺🇸",
	Uruguay: "🇺🇾",
	Venezuela: "🇻🇪",
	Global: "🌐",
	LATAM: "🌎",
};

const countryNames = Object.keys(countryFlags).sort((a, b) => b.length - a.length);

const localeDocRoots = {
	en: path.join(root, "docs"),
	es: path.join(root, "docs-es"),
	fr: path.join(root, "docs-fr"),
	pt: path.join(root, "docs-pt"),
	ko: path.join(root, "docs-ko"),
	ja: path.join(root, "docs-ja"),
	"zh-CN": path.join(root, "docs-zh"),
};
const docsByLocale = Object.fromEntries(
	Object.keys(localeDocRoots).map((locale) => [locale, new Map()])
);

function walkDocs(directory, docsById) {
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		const fullPath = path.join(directory, entry.name);
		if (entry.isDirectory()) {
			walkDocs(fullPath, docsById);
			continue;
		}
		if (!/\.(md|mdx)$/.test(entry.name)) continue;
		const source = fs.readFileSync(fullPath, "utf8");
		const id = source.match(/^id:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
		const slug = source.match(/^slug:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
		if (!id) continue;
		const relativePath = path.relative(path.join(root, "docs"), fullPath).replace(/\.(md|mdx)$/, "");
		const relativeDirectory = path.dirname(relativePath);
		const doc = { file: fullPath, slug };
		docsById.set(id, doc);
		docsById.set(relativePath, doc);
		docsById.set(relativeDirectory === "." ? id : `${relativeDirectory}/${id}`, doc);
	}
}

for (const [locale, docsRoot] of Object.entries(localeDocRoots)) {
	walkDocs(docsRoot, docsByLocale[locale]);
}

function hrefForDoc(id, locale = "en") {
	const doc = docsByLocale[locale]?.get(id);
	if (doc?.slug) {
		const slug = doc.slug.endsWith("/") ? doc.slug : `${doc.slug}/`;
		return locale === "en" ? slug : `/verifik-${locale === "zh-CN" ? "zh" : locale}${slug.startsWith("/") ? "" : "/"}${slug}`;
	}
	return null;
}

function codeForFlag(flag) {
	const chars = [...flag];
	if (chars.length !== 2) return null;
	const first = chars[0].codePointAt(0) - 0x1f1e6;
	const second = chars[1].codePointAt(0) - 0x1f1e6;
	if (first < 0 || first > 25 || second < 0 || second > 25) return null;
	return `${String.fromCharCode(65 + first)}${String.fromCharCode(65 + second)}`;
}

/** Pages inside a country group ("🇨🇴 Colombia" > "Taxes in Bogotá") take the group's country. */
function flattenDocs(items, output = [], groupCountry = null) {
	for (const item of items || []) {
		if (typeof item === "string") {
			output.push({ id: item, label: path.basename(item), groupCountry });
		} else if (item?.type === "doc") {
			output.push({ ...item, groupCountry });
		} else if (item?.type === "category") {
			flattenDocs(item.items, output, countryForLabel(item.label || "") || groupCountry);
		}
	}
	return output;
}

/** False for menu pages that only list other pages, so they are linked but not counted. */
function documentsAnEndpoint(id) {
	const doc = docsByLocale.en.get(id);
	return Boolean(doc) && /\/v[23]\/[a-z]/.test(fs.readFileSync(doc.file, "utf8"));
}

function countryForLabel(label) {
	const clean = label
		.replace(/^[^\p{L}]+/u, "")
		.trim();

	for (const candidate of countryNames) {
		if (
			clean === candidate ||
			clean.startsWith(`${candidate} `) ||
			clean.startsWith(`${candidate}-`) ||
			clean.startsWith(`${candidate}—`)
		) {
			return countryAliases[candidate] || candidate;
		}
	}

	const first = clean.split(/\s+[—-]\s+| — /)[0].trim();
	return countryAliases[first] || null;
}

const coverage = new Map();

for (const [sidebarLabel, categoryName] of categoryLabels) {
	const category = sidebar.find((item) => item?.label === sidebarLabel);
	for (const doc of flattenDocs(category?.items)) {
		const label = doc.label || doc.id;
		const country = countryForLabel(label) || doc.groupCountry;
		if (!country || !countryFlags[country]) continue;

		const entry = coverage.get(country) || {
			name: country,
			flag: countryFlags[country],
			code: codeForFlag(countryFlags[country]),
			endpointCount: 0,
			categories: [],
		};
		let categoryEntry = entry.categories.find((item) => item.name === categoryName);
		if (!categoryEntry) {
			const hrefs = Object.fromEntries(
				Object.keys(localeDocRoots)
					.map((locale) => [locale, hrefForDoc(doc.id, locale)])
					.filter(([, href]) => href)
			);
			categoryEntry = {
				name: categoryName,
				endpointCount: 0,
				docId: doc.id,
				href: hrefs.en || hrefForDoc(doc.id, "en") || `/${doc.id}/`,
				hrefs,
			};
			entry.categories.push(categoryEntry);
		}
		// Pages named after their country keep counting as before.
		if (countryForLabel(label) || documentsAnEndpoint(doc.id)) {
			entry.endpointCount += 1;
			categoryEntry.endpointCount += 1;
		}
		coverage.set(country, entry);
	}
}

const countries = [...coverage.values()]
	.map((country) => ({
		...country,
		categories: country.categories.sort((a, b) => a.name.localeCompare(b.name)),
	}))
	.sort((a, b) => {
		if (a.name === "Global" || a.name === "LATAM") return 1;
		if (b.name === "Global" || b.name === "LATAM") return -1;
		return a.name.localeCompare(b.name);
	});

const summary = {
	generatedAt: new Date().toISOString(),
	source: "English docs sidebar",
	countryCount: countries.filter((country) => !["Global", "LATAM"].includes(country.name)).length,
	documentedEndpointCount: countries.reduce((sum, country) => sum + country.endpointCount, 0),
	categoryCount: new Set(countries.flatMap((country) => country.categories.map((category) => category.name))).size,
	countries,
};

const output = path.join(root, "src/data/smartcheck-coverage.json");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(summary, null, 2)}\n`);
console.log(`Wrote ${path.relative(root, output)} with ${summary.countryCount} countries and ${summary.documentedEndpointCount} endpoints`);
