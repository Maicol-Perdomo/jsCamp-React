// crear componente jobcard
// importarlo y usarlo en App.jsx
import React from "react";
import { Link } from "./Link.jsx";
import styles from "./JobCard.module.css";

export function JobCard({job}) {

	const { data, titulo, empresa, ubicacion, descripcion } = job

	const [isApplied, setIsApplied] = React.useState(false);

	const text = isApplied ? "Aplicado" : "Aplicar";

	const buttonClasses = isApplied
		? `${styles.applyButton} ${styles.isApplied}`
		: styles.applyButton;

	function handleClick() {
		setIsApplied(true);
	}
	return (
		<article
			className={styles.card}
			data-modalidad={data?.modalidad}
			data-technology={data?.technology}
			data-nivel={data?.nivel}
		>
			<div className={styles.main}>
				<h3>
					<Link to ={`/jobs/${job.id}`} className={styles.title}>
						{titulo}
					</Link>
				</h3>
				<p className={styles.meta}>{empresa} | {ubicacion}</p>
				<p className={styles.description}>{descripcion}</p>
			</div>
			<div className={styles.actions}>
				<Link to={`/jobs/${job.id}`} className={buttonClasses}>Ver detalles</Link>
				<button className={buttonClasses} disabled={isApplied} onClick={handleClick}>{text}</button>
			</div>
		</article>
	)
}

