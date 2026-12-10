import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import Head from "@docusaurus/Head";
import { useLocation } from "@docusaurus/router";
import { LanguageProvider } from "@site/src/contexts/CodeLanguageContext";
import { VerifikAuthProvider } from "@site/src/context/VerifikAuthContext";

const AskAiDrawer = lazy(() => import("@site/src/components/AskAiDrawer"));
const VerifikConnectModal = lazy(() => import("@site/src/components/VerifikConnectModal"));

/**
 * Wraps the app with {@link LanguageProvider} and {@link VerifikAuthProvider}
 * so MDX components such as `CodeExamples`, `ApiEndpointWorkbench`,
 * `TryItPlayground`, `DocumentLivenessSimulator`, and `LiveDemosRunner` share
 * code-language and in-memory Verifik session state cleanly during SSG & CSR.
 *
 * Default `robots` / `googlebot` tags were removed from `headTags` so unlisted
 * LSE pages are not followed by a conflicting `index, follow` meta.
 */
export default function Root({ children }) {
	const { pathname } = useLocation();
	const isLseIntegrationGuide = pathname.includes(
		"london-stock-exchange-integration",
	);

	const [isBrowser, setIsBrowser] = useState(false);
	const [askAiOpen, setAskAiOpen] = useState(false);

	const handleOpenAskAi = useCallback(() => {
		setAskAiOpen(true);
	}, []);

	const handleCloseAskAi = useCallback(() => {
		setAskAiOpen(false);
	}, []);

	useEffect(() => {
		setIsBrowser(true);

		const onKeyDown = (event) => {
			if (
				(event.metaKey || event.ctrlKey) &&
				!event.altKey &&
				!event.shiftKey &&
				event.key?.toLowerCase() === "i"
			) {
				event.preventDefault();
				setAskAiOpen((prev) => !prev);
			}
		};

		const onOpenEvent = () => setAskAiOpen(true);
		const onCloseEvent = () => setAskAiOpen(false);

		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("verifik:open-ask-ai", onOpenEvent);
		window.addEventListener("verifik:close-ask-ai", onCloseEvent);

		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("verifik:open-ask-ai", onOpenEvent);
			window.removeEventListener("verifik:close-ask-ai", onCloseEvent);
		};
	}, []);

	return (
		<LanguageProvider>
			<VerifikAuthProvider>
				{!isLseIntegrationGuide ? (
					<Head>
						<meta name="robots" content="index, follow" />
						<meta name="googlebot" content="index, follow" />
					</Head>
				) : null}
				{children}
				{isBrowser ? (
					<>
						<Suspense fallback={null}>
							<AskAiDrawer
								open={askAiOpen}
								onClose={handleCloseAskAi}
								onOpen={handleOpenAskAi}
							/>
						</Suspense>
						<Suspense fallback={null}>
							<VerifikConnectModal />
						</Suspense>
					</>
				) : null}
			</VerifikAuthProvider>
		</LanguageProvider>
	);
}
