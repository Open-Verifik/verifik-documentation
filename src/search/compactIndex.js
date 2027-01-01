/**
 * Compact form of the lunr indexes built by @easyops-cn/docusaurus-search-local.
 *
 * lunr's own JSON repeats data that can be worked out from the rest of the file:
 * the score of every word in every section, and the position of every word in
 * the text. We keep only the texts, the words, and how often each word appears
 * in each section, and work out the rest when a search needs it. Results and
 * their order are the same.
 *
 * Shared by the build (compactSearchIndex) and the search worker (loadSearchIndex).
 *
 * { documents, terms, postings, pipeline }
 * - terms: every word, in lunr's term order.
 * - postings: for each term, the number of documents that have it, then one entry
 *   per document: (distance from the previous document * 2), plus 1 when the word
 *   appears more than once, in which case the number of times follows.
 */

const { hasCjk, splitWord } = require("./cjk");

const FIELD = "t";
// Defaults of lunr.Builder; the search plugin doesn't change them.
const B = 0.75;
const K1 = 1.2;

function encodeIndex({ documents, index }) {
	const positionByRef = new Map(documents.map((doc, position) => [String(doc.i), position]));
	const terms = [];
	const counts = [];

	for (const [term, posting] of index.invertedIndex) {
		terms[posting._index] = term;
		counts[posting._index] = posting[FIELD];
	}

	const postings = [];
	for (const byRef of counts) {
		const entries = Object.entries(byRef)
			.map(([ref, metadata]) => [positionByRef.get(ref), metadata.position.length])
			.sort((a, b) => a[0] - b[0]);
		postings.push(entries.length);
		let previous = 0;
		for (const [position, count] of entries) {
			const distance = (position - previous) * 2;
			if (count > 1) postings.push(distance + 1, count);
			else postings.push(distance);
			previous = position;
		}
	}

	return { documents, terms, postings, pipeline: index.pipeline };
}

/**
 * Splits texts into words with the same steps that buildIndex() in the search
 * plugin uses, except for Chinese, Japanese and Korean (see cjk.js): the plugin's
 * English and Spanish steps would delete those characters.
 */
function createTextBuilder(lunr, { language, removeDefaultStopWordFilter }) {
	const builder = new lunr.Builder();
	builder.pipeline.add(lunr.trimmer, lunr.stopWordFilter, lunr.stemmer);
	if (language.length > 1) builder.use(lunr.multiLanguage(...language));
	else if (language[0] !== "en") builder.use(lunr[language[0]]);
	for (const lang of removeDefaultStopWordFilter) {
		const filter = lang === "en" ? lunr.stopWordFilter : lunr[lang] && lunr[lang].stopWordFilter;
		if (filter) builder.pipeline.remove(filter);
	}

	const { tokenizer, pipeline } = builder;
	builder.tokenizer = (text, metadata) =>
		tokenizer(text, metadata).flatMap((token) => {
			const [offset] = token.metadata.position;
			return splitWord(token.toString()).map(
				(part) => new lunr.Token(part.text, { ...token.metadata, position: [offset + part.start, part.text.length] }),
			);
		});
	builder.pipeline = { run: (tokens) => tokens.flatMap((token) => (hasCjk(token.toString()) ? [token] : pipeline.run([token]))) };
	return builder;
}

/** Builds a lunr index of the plugin's documents, in the plugin's own format. */
function buildTextIndex(lunr, textBuilder, documents) {
	const builder = new lunr.Builder();
	builder.tokenizer = textBuilder.tokenizer;
	builder.pipeline = textBuilder.pipeline;
	builder.searchPipeline = textBuilder.searchPipeline;
	builder.ref("i");
	builder.field(FIELD);
	builder.metadataWhitelist = ["position"];
	for (const doc of documents) builder.add({ ...doc, i: String(doc.i) });
	return { documents, index: JSON.parse(JSON.stringify(builder.build())) };
}

/** Positions of each word in a text: { word: [[start, length], ...] }. */
function findPositions(builder, text) {
	const positions = Object.create(null);
	for (const token of builder.pipeline.run(builder.tokenizer(text, { fields: [FIELD] }))) {
		const term = token.toString();
		(positions[term] ||= []).push(token.metadata.position);
	}
	return positions;
}

/** Object whose values are worked out the first time they are read. */
function lazyRecord(create) {
	const values = new Map();
	return new Proxy(Object.create(null), {
		get(_target, key) {
			let value = values.get(key);
			if (value === undefined) {
				value = create(key);
				values.set(key, value);
			}
			return value;
		},
	});
}

const NO_METADATA = Object.freeze({});

function loadSearchIndex(lunr, { documents, terms, postings, pipeline }) {
	const termCount = terms.length;
	const documentCount = documents.length;
	const termIndexes = new Map(terms.map((term, termIndex) => [term, termIndex]));

	// First pass: where each term starts, its weight, and the size of each document.
	const termStarts = new Uint32Array(termCount);
	const weights = new Float64Array(termCount);
	const lengths = new Float64Array(documentCount);
	const distinctTerms = new Uint32Array(documentCount + 1);
	for (let termIndex = 0, at = 0; termIndex < termCount; termIndex += 1) {
		termStarts[termIndex] = at;
		const documentsWithTerm = postings[at++];
		const x = (documentCount - documentsWithTerm + 0.5) / (documentsWithTerm + 0.5);
		weights[termIndex] = Math.log(1 + Math.abs(x));
		for (let n = 0, position = 0; n < documentsWithTerm; n += 1) {
			const entry = postings[at++];
			position += entry >> 1;
			lengths[position] += entry & 1 ? postings[at++] : 1;
			distinctTerms[position + 1] += 1;
		}
	}
	const averageLength = lengths.reduce((sum, length) => sum + length, 0) / documentCount;

	// Second pass: the terms of each document, in term order.
	const starts = distinctTerms;
	for (let position = 0; position < documentCount; position += 1) starts[position + 1] += starts[position];
	const next = starts.slice(0, documentCount);
	const documentTerms = new Uint32Array(starts[documentCount]);
	const documentCounts = new Uint32Array(starts[documentCount]);
	for (let termIndex = 0, at = 0; termIndex < termCount; termIndex += 1) {
		const documentsWithTerm = postings[at++];
		for (let n = 0, position = 0; n < documentsWithTerm; n += 1) {
			const entry = postings[at++];
			position += entry >> 1;
			documentTerms[next[position]] = termIndex;
			documentCounts[next[position]++] = entry & 1 ? postings[at++] : 1;
		}
	}

	const positionByRef = new Map(documents.map((doc, position) => [String(doc.i), position]));

	// Same formula and rounding as lunr.Builder.createFieldVectors.
	const fieldVectors = lazyRecord((fieldRef) => {
		const position = positionByRef.get(fieldRef.slice(FIELD.length + 1));
		const elements = [];
		for (let at = starts[position]; at < starts[position + 1]; at += 1) {
			const count = documentCounts[at];
			const score =
				(weights[documentTerms[at]] * ((K1 + 1) * count)) / (K1 * (1 - B + B * (lengths[position] / averageLength)) + count);
			elements.push(documentTerms[at], Math.round(score * 1000) / 1000);
		}
		return new lunr.Vector(elements);
	});

	const invertedIndex = lazyRecord((term) => {
		const termIndex = termIndexes.get(term);
		const byRef = Object.create(null);
		let at = termStarts[termIndex];
		for (let n = postings[at++], position = 0; n > 0; n -= 1) {
			const entry = postings[at++];
			position += entry >> 1;
			if (entry & 1) at += 1;
			byRef[documents[position].i] = NO_METADATA;
		}
		return { _index: termIndex, [FIELD]: byRef };
	});

	return {
		documentByRef: (ref) => documents[positionByRef.get(ref)],
		index: new lunr.Index({
			fields: [FIELD],
			fieldVectors,
			invertedIndex,
			tokenSet: lunr.TokenSet.fromArray(terms.slice().sort()),
			pipeline: lunr.Pipeline.load(pipeline),
		}),
	};
}

/** Indexes the plugin's documents in the compact form, and fails when any detail of lunr's own index would be lost. */
function compactSearchIndex(lunr, builder, documents) {
	const wrapped = buildTextIndex(lunr, builder, documents);
	const compact = encodeIndex(wrapped);
	const { index } = loadSearchIndex(lunr, compact);
	const fail = (what) => {
		throw new Error(`The compact search index doesn't match the original one (${what}). See src/search/compactIndex.js.`);
	};

	for (const [fieldRef, elements] of wrapped.index.fieldVectors) {
		const actual = index.fieldVectors[fieldRef].elements;
		if (actual.length !== elements.length || actual.some((value, i) => value !== elements[i])) fail(`scores of ${fieldRef}`);
	}

	const expected = new Map(wrapped.documents.map((doc) => [String(doc.i), Object.create(null)]));
	for (const [term, posting] of wrapped.index.invertedIndex) {
		const actual = index.invertedIndex[term];
		if (actual._index !== posting._index) fail(`order of "${term}"`);
		const refs = Object.keys(posting[FIELD]);
		if (Object.keys(actual[FIELD]).join() !== refs.join()) fail(`documents with "${term}"`);
		for (const ref of refs) expected.get(ref)[term] = posting[FIELD][ref].position;
	}
	for (const doc of wrapped.documents) {
		const positions = findPositions(builder, doc.t);
		const terms = expected.get(String(doc.i));
		if (Object.keys(positions).length !== Object.keys(terms).length) fail(`words of ${doc.u}`);
		for (const term in terms) {
			if (String(positions[term]) !== String(terms[term])) fail(`positions of "${term}" in ${doc.u}`);
		}
	}

	return compact;
}

module.exports = { compactSearchIndex, loadSearchIndex, createTextBuilder, findPositions };
