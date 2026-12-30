import React, { useEffect, useRef } from "react";
import SearchBar from "@theme-original/SearchBar";
import { useLocation } from "@docusaurus/router";
import { UI_STRINGS, localeFromPath } from "@site/src/i18n/uiStrings";

/** The search theme only knows one placeholder, so set it after each navigation. */
export default function SearchBarWrapper(props) {
	const ref = useRef(null);
	const { pathname } = useLocation();
	const label = UI_STRINGS[localeFromPath(pathname)].search || "Search";

	useEffect(() => {
		const input = ref.current?.querySelector("input");
		if (!input) return;
		input.placeholder = label;
		input.setAttribute("aria-label", label);
	}, [label]);

	return (
		<div ref={ref} style={{ display: "contents" }}>
			<SearchBar {...props} />
		</div>
	);
}
