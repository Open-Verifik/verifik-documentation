const path = require("path");

/**
 * Points `@docusaurus/Translate` at `src/i18n/Translate.js`, so the theme's own
 * labels are shown in the language of the current docs section.
 */
module.exports = function localeThemeStrings() {
	return {
		name: "locale-theme-strings",
		configureWebpack() {
			return {
				resolve: {
					alias: {
						"@docusaurus/Translate": path.resolve(__dirname, "../i18n/Translate.js"),
					},
				},
			};
		},
	};
};
