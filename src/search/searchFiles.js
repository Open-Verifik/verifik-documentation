/** Position of the page texts in the plugin's list: title, heading, description, keywords, content. */
const CONTENT_TYPE = 4;

/** "search-index-verifik-es.json" becomes one small file to search first and one with the page texts. */
function searchFileNames(originalName) {
	return {
		titles: originalName.replace("search-index", "search-titles"),
		content: originalName.replace("search-index", "search-content"),
	};
}

module.exports = { CONTENT_TYPE, searchFileNames };
