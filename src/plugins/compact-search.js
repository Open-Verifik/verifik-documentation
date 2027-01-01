const fs = require("fs");
const path = require("path");
const v8 = require("v8");
const searchLocal = require("@easyops-cn/docusaurus-search-local");

const BUILD_DATA_FILE = "compact-search-build-data.bin";

/**
 * @easyops-cn/docusaurus-search-local, with its search-index files replaced by
 * smaller ones (see src/search/compactIndex.js) and a worker that reads them.
 *
 * The search files are written by scripts/build-search-index.js, which
 * "npm run build" runs as soon as Docusaurus ends. Indexing needs about 2 GB, and
 * doing it while the bundler still holds its memory can take a 16 GB machine
 * over its limit.
 */
module.exports = function compactSearch(context, options) {
	const plugin = searchLocal.default(context, options);

	return {
		...plugin,

		async postBuild({ outDir, baseUrl, routesPaths, siteConfig, plugins }) {
			// Only what the search plugin reads, without the pages' content.
			const docsPlugins = plugins
				.filter(({ name }) => name === "docusaurus-plugin-content-docs")
				.map(({ name, content }) => ({
					name,
					content: {
						loadedVersions: content.loadedVersions.map(({ path: versionPath, isLast, docs }) => ({
							path: versionPath,
							isLast,
							docs: docs.map(({ permalink }) => ({ permalink })),
						})),
					},
				}));
			const { siteDir, generatedFilesDir, i18n } = context;
			const data = {
				context: { siteDir, generatedFilesDir, baseUrl, i18n, siteConfig: { themeConfig: { navbar: siteConfig.themeConfig.navbar } } },
				options,
				buildData: { outDir, baseUrl, routesPaths, siteConfig: { trailingSlash: siteConfig.trailingSlash }, plugins: docsPlugins },
			};
			fs.writeFileSync(path.join(generatedFilesDir, BUILD_DATA_FILE), v8.serialize(data));
		},

		configureWebpack(config, isServer, utils) {
			const { NormalModuleReplacementPlugin } = utils.currentBundler.instance;
			return {
				...plugin.configureWebpack(config, isServer, utils),
				plugins: [new NormalModuleReplacementPlugin(/\/searchByWorker(\.js)?$/, path.resolve(__dirname, "../search/searchByWorker.js"))],
			};
		},
	};
};

module.exports.validateOptions = searchLocal.validateOptions;
module.exports.BUILD_DATA_FILE = BUILD_DATA_FILE;
