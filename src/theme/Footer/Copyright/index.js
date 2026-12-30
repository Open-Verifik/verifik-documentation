import React from "react";
import Copyright from "@theme-original/Footer/Copyright";
import { useLocation } from "@docusaurus/router";
import { uiStringsFor } from "@site/src/i18n/uiStrings";

export default function CopyrightWrapper({ copyright, ...props }) {
	const { rights } = uiStringsFor(useLocation().pathname);
	const text = rights ? copyright.replace("All rights reserved.", rights) : copyright;
	return <Copyright {...props} copyright={text} />;
}
