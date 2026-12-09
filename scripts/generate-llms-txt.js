/**
 * Generates `static/llms.txt` and companion agent-native static artifacts.
 * Delegates to `scripts/generate-agent-docs.js --prebuild` so `static/llms.txt`,
 * `static/llms-full.txt`, `static/llms-api.txt`, `static/skill.md`, `static/skills/*`,
 * `static/openapi.json`, and `static/_headers` stay in sync.
 */
const { runPrebuild } = require("./generate-agent-docs");

runPrebuild();
