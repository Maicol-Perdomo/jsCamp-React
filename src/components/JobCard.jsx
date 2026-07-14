// crear componente jobcard
// importarlo y usarlo en App.jsx
import React from "react";

export function JobCard({job}) {

	const { data, titulo, empresa, ubicacion, descripcion } = job

	const [isApplied, setIsApplied] = React.useState(false);

	const text = isApplied ? "Aplicado" : "Aplicar";

	const buttonClasses = isApplied ? "btn-apply  is-applied" : "btn-apply"

	function handleClick() {
		setIsApplied(true);
	}
	return (
		<article
			className="job-card"
			data-modalidad={data?.modalidad}
			data-technology={data?.technology}
			data-nivel={data?.nivel}
		>
			<div className="job-main">
				<h3 className="job-title">{titulo}</h3>
				<p className="job-meta">{empresa} | {ubicacion}</p>
				<p className="job-desc">{descripcion}</p>
			</div>
			<div className="job-actions">
				<button className={buttonClasses} disabled={isApplied} onClick={handleClick}>{text}</button>
			</div>
		</article>
	)
}

