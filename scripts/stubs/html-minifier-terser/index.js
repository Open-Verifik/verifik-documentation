/**
 * Stand-in for html-minifier-terser. Docusaurus and html-webpack-plugin load the
 * package, but this site never calls it: pages are minified by SWC
 * (future.faster.swcHtmlMinimizer, on through future.v4 in docusaurus.config.js).
 *
 * Remove this folder, the dependency and the override in package.json once
 * Docusaurus stops depending on html-minifier-terser.
 */
exports.minify = async function minify() {
	throw new Error(
		"html-minifier-terser is replaced by a stub in this repository (scripts/stubs/html-minifier-terser). " +
			"Keep future.faster.swcHtmlMinimizer on, or install a real HTML minifier.",
	);
};
