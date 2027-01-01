/**
 * Word splitting for Chinese, Japanese and Korean.
 *
 * These languages don't put spaces between all their words (Korean also glues
 * particles to them), so each run of their characters is indexed as overlapping
 * pairs: 本人確認 becomes 本人, 人確, 確認. Searches are split in the same way.
 */

const CHARACTERS = "\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}\\p{Script=Hangul}ー";
const PUNCTUATION = "\\u3000-\\u303f\\u30fb\\uff00-\\uff0f\\uff1a-\\uff20\\uff3b-\\uff40\\uff5b-\\uff65";

const HAS_CJK = new RegExp(`[${CHARACTERS}]`, "u");
const NEEDS_SPLIT = new RegExp(`[${CHARACTERS}${PUNCTUATION}]`, "u");
// A run of CJK characters, or a run of anything else that isn't their punctuation.
const PARTS = new RegExp(`[${CHARACTERS}]+|[^${CHARACTERS}${PUNCTUATION}]+`, "gu");
const HAS_LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

const hasCjk = (text) => HAS_CJK.test(text);

/** Splits a text without spaces: [{ text, start, cjk }]. Returns it whole when it has nothing to split. */
function splitWord(word) {
	if (!NEEDS_SPLIT.test(word)) return [{ text: word, start: 0, cjk: false }];

	const parts = [];
	for (const { 0: run, index } of word.matchAll(PARTS)) {
		if (!HAS_LETTER_OR_DIGIT.test(run)) continue;
		if (!hasCjk(run)) {
			parts.push({ text: run, start: index, cjk: false });
			continue;
		}
		const characters = Array.from(run);
		if (characters.length === 1) {
			parts.push({ text: run, start: index, cjk: true });
			continue;
		}
		let start = index;
		for (let i = 0; i + 1 < characters.length; i += 1) {
			parts.push({ text: characters[i] + characters[i + 1], start, cjk: true });
			start += characters[i].length;
		}
	}
	return parts;
}

/** Joins overlapping [start, length] positions, so that pairs are highlighted as one piece. */
function joinPositions(positions) {
	const joined = [];
	for (const [start, length] of positions.slice().sort((a, b) => a[0] - b[0] || b[1] - a[1])) {
		const last = joined[joined.length - 1];
		if (last && start < last[0] + last[1]) last[1] = Math.max(last[1], start + length - last[0]);
		else joined.push([start, length]);
	}
	return joined;
}

module.exports = { hasCjk, joinPositions, splitWord };
