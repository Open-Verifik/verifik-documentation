/**
 * Interface labels for the partial-locale docs (`/verifik-es`, `/verifik-fr`, ...).
 *
 * The languages are separate docs plugins, not Docusaurus i18n locales, so the
 * theme always renders English. The locale is read from the URL instead.
 */
const LOCALE_RE = /(?:^|\/)verifik-(es|fr|pt|ko|ja|zh)(?=\/|$)/;

export function localeFromPath(pathname = "") {
	const match = LOCALE_RE.exec(pathname);
	return match ? match[1] : "en";
}

export const UI_STRINGS = {
	en: {
		openGuide: "Open guide",
	},
	es: {
		openGuide: "Abrir guía",
		search: "Buscar",
		language: "Idioma",
		askAi: "Preguntar a Veri",
		status: "Estado",
		rights: "Todos los derechos reservados.",
	},
	fr: {
		openGuide: "Ouvrir le guide",
		search: "Rechercher",
		language: "Langue",
		askAi: "Demander à Veri",
		status: "Statut",
		rights: "Tous droits réservés.",
	},
	pt: {
		openGuide: "Abrir guia",
		search: "Pesquisar",
		language: "Idioma",
		askAi: "Perguntar à Veri",
		status: "Status",
		rights: "Todos os direitos reservados.",
	},
	ko: {
		openGuide: "가이드 열기",
		search: "검색",
		language: "언어",
		askAi: "Veri에게 묻기",
		status: "상태",
		rights: "모든 권리 보유.",
	},
	ja: {
		openGuide: "ガイドを開く",
		search: "検索",
		language: "言語",
		askAi: "Veriに質問",
		status: "稼働状況",
		rights: "無断複写・転載を禁じます。",
	},
	zh: {
		openGuide: "打开指南",
		search: "搜索",
		language: "语言",
		askAi: "询问 Veri",
		status: "状态",
		rights: "保留所有权利。",
	},
};

export function uiStringsFor(pathname) {
	return UI_STRINGS[localeFromPath(pathname)];
}
