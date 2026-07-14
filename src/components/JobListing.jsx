import { JobCard } from "./JobCard.jsx";
import { Pagination } from "./Pagination.jsx";

import React from "react";

export function JobListing({currentPage = 1, totalPages = 5, onPageChange, jobsData={}}) {

	return (
		<section className="jobs-listing" aria-labelledby="results-title">
			<div className="results-header">
				<h2 id="results-title">Resultados de búsqueda</h2>
				<p className="results-count">Mostrando pagina {currentPage} de {totalPages}</p>
			</div>	
		
			<div className="job-list">

			{
				jobsData.length === 0 && (
					<p style={{textAlign: 'center', padding: '1rem', textWrap: 'balance'}}>No se encontraron resultados</p>)
			}

				{jobsData.map((job)=>(
					<JobCard
						job={job}
						key={job.id}
					/>
				))}

			</div>

			<Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange}/>
		</section>
	);
}
