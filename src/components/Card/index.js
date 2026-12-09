import React from "react";
import Link from "@docusaurus/Link";
import styles from "./Card.module.css";

export function Card({ title, description, image, icon, eyebrow, link, cta = "Open guide" }) {
	return (
		<Link to={link} className={styles.card}>
			{image && (
				<div className={styles.cardImage}>
					<img src={image} alt="" loading="lazy" />
				</div>
			)}
			<div className={styles.cardContent}>
				{icon && <span className={styles.cardIcon}>{icon}</span>}
				{eyebrow && <span className={styles.cardEyebrow}>{eyebrow}</span>}
				<span className={styles.cardTitle}>{title}</span>
				{description && <span className={styles.cardDescription}>{description}</span>}
				<span className={styles.cardLink}>
					{cta}
					<svg viewBox="0 0 20 20" aria-hidden="true">
						<path d="M4 10h12M11 5l5 5-5 5" />
					</svg>
				</span>
			</div>
		</Link>
	);
}
