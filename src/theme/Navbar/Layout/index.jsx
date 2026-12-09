import React, { useCallback } from "react";
import clsx from "clsx";
import { ThemeClassNames, useThemeConfig } from "@docusaurus/theme-common";
import {
	useHideableNavbar,
	useNavbarMobileSidebar,
} from "@docusaurus/theme-common/internal";
import { translate } from "@docusaurus/Translate";
import NavbarMobileSidebar from "@theme/Navbar/MobileSidebar";
import ProductTabBar from "@site/src/components/ProductTabBar";
import styles from "./styles.module.css";

function NavbarBackdrop(props) {
	return (
		<div
			role="presentation"
			{...props}
			className={clsx("navbar-sidebar__backdrop", props.className)}
		/>
	);
}

export default function NavbarLayout({ children }) {
	const {
		navbar: { hideOnScroll, style },
	} = useThemeConfig();
	const mobileSidebar = useNavbarMobileSidebar();
	const { navbarRef, isNavbarVisible } = useHideableNavbar(hideOnScroll);

	const handleNavbarClick = useCallback((event) => {
		const trigger = event.target?.closest?.("[data-verifik-ask-ai]");
		if (trigger && typeof window !== "undefined") {
			event.preventDefault();
			window.dispatchEvent(new CustomEvent("verifik:open-ask-ai"));
		}
	}, []);

	return (
		<nav
			ref={navbarRef}
			onClick={handleNavbarClick}
			aria-label={translate({
				id: "theme.NavBar.navAriaLabel",
				message: "Main",
				description: "The ARIA label for the main navigation",
			})}
			className={clsx(
				ThemeClassNames.layout.navbar.container,
				"navbar",
				"navbar--fixed-top",
				styles.twoTierNavbar,
				hideOnScroll && [
					styles.navbarHideable,
					!isNavbarVisible && styles.navbarHidden,
				],
				{
					"navbar--dark": style === "dark",
					"navbar--primary": style === "primary",
					"navbar-sidebar--show": mobileSidebar.shown,
				},
			)}
		>
			<div className={styles.rowPrimary}>{children}</div>
			<ProductTabBar />
			<NavbarBackdrop onClick={mobileSidebar.toggle} />
			<NavbarMobileSidebar />
		</nav>
	);
}
