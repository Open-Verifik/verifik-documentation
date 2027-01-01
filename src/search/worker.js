/**
 * Search worker for the compact indexes written by src/plugins/compact-search.js.
 *
 * Same search as the worker of @easyops-cn/docusaurus-search-local, with two
 * differences: it reads the compact format, and it answers from titles, headings,
 * descriptions and keywords without waiting for the much larger page texts when
 * those already fill the list.
 */
import * as Comlink from "comlink";
import lunr from "lunr";
import {
	language,
	removeDefaultStopWordFilter,
	searchIndexUrl,
} from "@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGeneratedConstants";
import { processTreeStatusOfSearchResults } from "@easyops-cn/docusaurus-search-local/dist/client/client/utils/processTreeStatusOfSearchResults";
import { smartQueries } from "@easyops-cn/docusaurus-search-local/dist/client/client/utils/smartQueries";
import { sortSearchResults } from "@easyops-cn/docusaurus-search-local/dist/client/client/utils/sortSearchResults";
import { tokenize } from "@easyops-cn/docusaurus-search-local/dist/client/client/utils/tokenize";
import { createTextBuilder, findPositions, loadSearchIndex } from "./compactIndex";
import { CONTENT_TYPE, searchFileNames } from "./searchFiles";

const HAN = /\p{Unified_Ideograph}/u;
const textBuilder = createTextBuilder(lunr, { language, removeDefaultStopWordFilter });
const cache = new Map();

async function fetchIndex(url) {
	// Catch potential attacks.
	if (new URL(url, location.origin).origin !== location.origin) {
		throw new Error("Unexpected version url");
	}
	const response = await fetch(url);
	return (await response.json()).map((compact) => ({ terms: compact.terms, ...loadSearchIndex(lunr, compact) }));
}

function loadIndexes(baseUrl, searchContext) {
	const cacheKey = `${baseUrl}${searchContext}`;
	let indexes = cache.get(cacheKey);
	if (!indexes) {
		const files = searchFileNames(searchIndexUrl.replace("{dir}", searchContext ? `-${searchContext.replace(/\//g, "-")}` : ""));
		indexes = { titles: fetchIndex(baseUrl + files.titles), content: fetchIndex(baseUrl + files.content) };
		// Let the next search try again after a failed download.
		const forget = () => cache.delete(cacheKey);
		indexes.titles.catch(forget);
		indexes.content.catch(forget);
		cache.set(cacheKey, indexes);
	}
	return indexes;
}

export class SearchWorker {
	async fetchIndexes(baseUrl, searchContext) {
		await loadIndexes(baseUrl, searchContext).titles;
	}

	async search(baseUrl, searchContext, input, limit) {
		const rawTokens = tokenize(input, language);
		if (rawTokens.length === 0) return [];

		const indexes = loadIndexes(baseUrl, searchContext);
		const titles = await indexes.titles;
		const getIndex = async (type) => (type === CONTENT_TYPE ? (await indexes.content)[0] : titles[type]);

		// Chinese characters are split with the words of the whole index.
		const hanWords = rawTokens.some((token) => HAN.test(token))
			? [...titles, ...(await indexes.content)].flatMap(({ terms }) => terms.filter((term) => HAN.test(term[0])))
			: [];

		const found = new Set();
		const results = [];
		search: for (const { term, tokens } of smartQueries(rawTokens, [...new Set(hanWords)])) {
			for (let type = 0; type <= CONTENT_TYPE; type += 1) {
				const { index, documentByRef } = await getIndex(type);
				const matches = index
					.query((query) => {
						for (const { value, wildcard, presence, editDistance } of term) {
							query.term(value, { wildcard, presence, ...(editDistance ? { editDistance } : null) });
						}
					})
					.slice(0, limit)
					.filter(({ ref }) => !found.has(ref))
					.slice(0, limit - results.length);

				for (const { ref, score, matchData } of matches) {
					const document = documentByRef(ref);
					const positions = findPositions(textBuilder, document.t);
					const words = Object.keys(matchData.metadata);
					found.add(ref);
					results.push({
						document,
						type,
						page: type !== 0 && titles[0].documentByRef(String(document.p)),
						metadata: Object.fromEntries(words.map((word) => [word, { t: { position: positions[word] } }])),
						tokens,
						score,
					});
				}
				if (results.length >= limit) break search;
			}
		}
		sortSearchResults(results);
		processTreeStatusOfSearchResults(results);
		return results;
	}
}

Comlink.expose(SearchWorker);
