import React from "react";
import NavbarItem from "@theme-original/NavbarItem";
import { useLocation } from "@docusaurus/router";
import { uiStringsFor } from "@site/src/i18n/uiStrings";

const LABEL_KEYS = { Language: "language", Status: "status" };

/** Shows the static navbar labels in the language of the current docs section. */
export default function NavbarItemWrapper(props) {
	const { pathname } = useLocation();
	const strings = uiStringsFor(pathname);
	const next = { ...props };

	const label = strings[LABEL_KEYS[props.label]];
	if (label) next.label = label;
	if (props.type === "html" && strings.askAi && props.value?.includes("data-verifik-ask-ai")) {
		next.value = props.value.replace("<span>Ask AI</span>", `<span>${strings.askAi}</span>`);
	}

	return <NavbarItem {...next} />;
}
