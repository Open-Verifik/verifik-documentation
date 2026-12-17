import React from "react";
import Link from "@docusaurus/Link";
import styles from "./styles.module.css";

const PLANS_HREF = "https://ai.verifik.co/subscription-plans";
const ACCESS_HREF = "https://ai.verifik.co/support";

/**
 * Two-step subscription card. Matches the API Explorer "Requires a subscription" layout:
 * tinted header, two requirement rows, optional dashed pay-as-you-go footer.
 */
export default function PremiumAccessCallout({
	heading,
	stepsLabel,
	step1Title,
	step1Detail,
	plansLabel,
	plansHref = PLANS_HREF,
	step2Title,
	step2Detail,
	accessLabel,
	accessHref = ACCESS_HREF,
	footerLead,
	plateLabel,
	plateHref,
	footerMiddle,
	simpleLabel,
	simpleHref,
	footerTail,
}) {
	const showFooter = Boolean(plateHref && simpleHref);

	return (
		<aside className={styles.callout} role="note">
			<div className={styles.header}>
				<span className={styles.lock} aria-hidden="true">
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<rect width="18" height="11" x="3" y="11" rx="2" />
						<path d="M7 11V7a5 5 0 0 1 10 0v4" />
					</svg>
				</span>
				<p className={styles.heading}>
					{heading}
					{stepsLabel ? <span className={styles.stepsLabel}> · {stepsLabel}</span> : null}
				</p>
			</div>
			<div className={styles.body}>
				<div className={styles.step}>
					<div className={styles.stepMain}>
						<span className={styles.bullet} aria-hidden="true" />
						<div>
							<p className={styles.stepTitle}>{step1Title}</p>
							<p className={styles.stepDetail}>{step1Detail}</p>
						</div>
					</div>
					<a className={styles.primary} href={plansHref} target="_blank" rel="noopener noreferrer">
						{plansLabel}
					</a>
				</div>
				<div className={styles.step}>
					<div className={styles.stepMain}>
						<span className={styles.bullet} aria-hidden="true" />
						<div>
							<p className={styles.stepTitle}>{step2Title}</p>
							<p className={styles.stepDetail}>{step2Detail}</p>
						</div>
					</div>
					<a className={styles.outline} href={accessHref} target="_blank" rel="noopener noreferrer">
						{accessLabel}
					</a>
				</div>
				{showFooter ? (
					<p className={styles.footer}>
						{footerLead} <Link to={plateHref}>{plateLabel}</Link> {footerMiddle}{" "}
						<Link to={simpleHref}>{simpleLabel}</Link>
						{footerTail}
					</p>
				) : null}
			</div>
		</aside>
	);
}
