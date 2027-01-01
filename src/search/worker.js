/**
 * Search worker for the compact indexes written by src/plugins/compact-search.js.
 *
 * Same search as the worker of @easyops-cn/docusaurus-search-local, with three
 * differences: it reads the compact format, it answers from titles, headings,
 * descriptions and keywords without waiting for the much larger page texts when
 * those already fill the list, and it finds Chinese, Japanese and Korean words.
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
import { hasCjk, joinPositions, splitWord } from "./cjk";
import { createTextBuilder, findPositions, loadSearchIndex } from "./compactIndex";
import { CONTENT_TYPE, searchFileNames } from "./searchFiles";

const textBuilder = createTextBuilder(lunr, { language, removeDefaultStopWordFilter });
const cache = new Map();

async function fetchIndex(url) {
	// Catch potential attacks.
	if (new URL(url, location.origin).origin !== location.origin) {
		throw new Error("Unexpected version url");
	}
	const response = await fetch(url);
	return (await response.json()).map((compact) => loadSearchIndex(lunr, compact));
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

// Stands for a CJK word while the plugin combines the words of a search. The plugin
// would cut Chinese words again, and would look for similar spellings of each pair.
const PLACEHOLDER = 0xe000;
const OUTER_PUNCTUATION = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;

function createQueries(rawTokens) {
	if (!rawTokens.some(hasCjk)) return smartQueries(rawTokens, []);

	const cjkWords = [];
	const words = rawTokens
		.flatMap(splitWord)
		.map(({ text, cjk }) => (cjk ? String.fromCharCode(PLACEHOLDER + cjkWords.push(text) - 1) : text.replace(OUTER_PUNCTUATION, "")))
		.filter(Boolean);
	return smartQueries(words, []).map(({ term }) => ({
		tokens: rawTokens,
		term: term.map((item) => {
			const value = item.value.length === 1 && cjkWords[item.value.charCodeAt(0) - PLACEHOLDER];
			if (!value) return item;
			// A single character matches every pair that starts with it.
			const wildcard = Array.from(value).length === 1 ? lunr.Query.wildcard.TRAILING : item.wildcard;
			return { ...item, value, wildcard, usePipeline: false };
		}),
	}));
}

function getMetadata(text, matchedWords, isCjk) {
	const positions = findPositions(textBuilder, text);
	if (isCjk) return { [matchedWords[0]]: { t: { position: joinPositions(matchedWords.flatMap((word) => positions[word])) } } };
	return Object.fromEntries(matchedWords.map((word) => [word, { t: { position: positions[word] } }]));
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

		const isCjk = hasCjk(input);
		const found = new Set();
		const results = [];
		search: for (const { term, tokens } of createQueries(rawTokens)) {
			for (let type = 0; type <= CONTENT_TYPE; type += 1) {
				const { index, documentByRef } = await getIndex(type);
				const matches = index
					.query((query) => {
						for (const { value, editDistance, ...options } of term) {
							query.term(value, { ...options, ...(editDistance ? { editDistance } : null) });
						}
					})
					.slice(0, limit)
					.filter(({ ref }) => !found.has(ref))
					.slice(0, limit - results.length);

				for (const { ref, score, matchData } of matches) {
					const document = documentByRef(ref);
					found.add(ref);
					results.push({
						document,
						type,
						page: type !== 0 && titles[0].documentByRef(String(document.p)),
						metadata: getMetadata(document.t, Object.keys(matchData.metadata), isCjk),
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
