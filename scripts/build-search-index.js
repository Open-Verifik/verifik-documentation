/**
 * Writes the search files of the site that was just built.
 * Runs at the end of "npm run build" (see src/plugins/compact-search.js).
 */

const fs = require("fs");
const path = require("path");
const v8 = require("v8");
const lunr = require("lunr");
const searchLocal = require("@easyops-cn/docusaurus-search-local");
const { BUILD_DATA_FILE } = require("../src/plugins/compact-search");
const { compactSearchIndex, createTextBuilder } = require("../src/search/compactIndex");
const { CONTENT_TYPE, searchFileNames } = require("../src/search/searchFiles");

const INDEX_FILE = /^search-index.*\.json$/;
// The host refuses files over 25 MiB. Stop well before that, at build time.
const MAX_FILE_BYTES = 20 * 1024 * 1024;

async function main() {
	const dataFile = path.join(__dirname, "../.docusaurus", BUILD_DATA_FILE);
	const { context, options, buildData } = v8.deserialize(fs.readFileSync(dataFile));
	const { outDir } = buildData;

	await searchLocal.default(context, options).postBuild(buildData);

	// The plugin has registered its languages in lunr by now.
	const builder = createTextBuilder(lunr, options);
	for (const name of fs.readdirSync(outDir).filter((file) => INDEX_FILE.test(file))) {
		const original = path.join(outDir, name);
		const indexes = JSON.parse(fs.readFileSync(original, "utf8")).map(({ documents }) => compactSearchIndex(lunr, builder, documents));
		const files = searchFileNames(name);
		const sizes = [
			writeIndex(path.join(outDir, files.titles), indexes.slice(0, CONTENT_TYPE)),
			writeIndex(path.join(outDir, files.content), indexes.slice(CONTENT_TYPE)),
		];
		fs.unlinkSync(original);
		console.log(`[search] ${files.titles} (${sizes[0]} MiB), ${files.content} (${sizes[1]} MiB)`);
	}
	fs.unlinkSync(dataFile);
}

function writeIndex(file, indexes) {
	const json = JSON.stringify(indexes);
	const bytes = Buffer.byteLength(json);
	const size = (bytes / 1024 / 1024).toFixed(1);
	if (bytes > MAX_FILE_BYTES) {
		throw new Error(`${path.basename(file)} is ${size} MiB. The host refuses files over 25 MiB, so split it first.`);
	}
	fs.writeFileSync(file, json);
	return size;
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
