import React from "react";
import { useLocation } from "@docusaurus/router";
import { interpolate } from "@docusaurus/Interpolate";
import OriginalTranslate, {
	translate as originalTranslate,
} from "@docusaurus/core/lib/client/exports/Translate";
import es from "@docusaurus/theme-translations/locales/es/theme-common.json";
import fr from "@docusaurus/theme-translations/locales/fr/theme-common.json";
import pt from "@docusaurus/theme-translations/locales/pt-BR/theme-common.json";
import ko from "@docusaurus/theme-translations/locales/ko/theme-common.json";
import ja from "@docusaurus/theme-translations/locales/ja/theme-common.json";
import zh from "@docusaurus/theme-translations/locales/zh-Hans/theme-common.json";
import { localeFromPath } from "./uiStrings";

const THEME_MESSAGES = { es, fr, pt, ko, ja, zh };

/**
 * Drop-in replacement for `@docusaurus/Translate` (aliased in
 * `src/plugins/locale-theme-strings.js`): theme labels such as "Next",
 * "On this page" or "Edit this page" follow the language in the URL.
 */
export default function Translate(props) {
	const { pathname } = useLocation();
	const message = THEME_MESSAGES[localeFromPath(pathname)]?.[props.id];
	if (!message) return <OriginalTranslate {...props} />;
	return <>{interpolate(message, props.values)}</>;
}

// The imperative form has no access to the current route, so it stays in English.
export const translate = originalTranslate;
