import { useEffect } from "react";

import { SearchFormSection } from "../components/SearchFormSection.jsx";
import { JobListing }  from "../components/JobListing.jsx";

import { useFilters } from "../hooks/useFilters.jsx";


const 	RESULTS_PER_PAGE = 5
const SKELETON_ITEMS = 5

function JobsLoading() {
	return (
		<section className="jobs-listing" aria-labelledby="loading-results-title" aria-busy="true">
			<div className="results-header">
				<h2 id="loading-results-title">Buscando trabajos</h2>
				<p className="results-count">Cargando resultados...</p>
			</div>

			<div className="job-list loading-list">
				{Array.from({ length: SKELETON_ITEMS }, (_, index) => (
					<article className="job-card job-card-skeleton" key={index}>
						<div className="job-main">
							<span className="skeleton-line skeleton-title" />
							<span className="skeleton-line skeleton-meta" />
							<span className="skeleton-line skeleton-desc" />
						</div>

						<div className="job-actions">
							<span className="skeleton-button" />
						</div>
					</article>
				))}
			</div>
		</section>
	)
}

export default function SearchPage() {

	const {
		currentPage,
		filters, 
		handleSearch,
		pageResults,
		totalPages,
		handlePage,
		loading,
		total,
		handleClearFilters,
		hasActiveFilters
	} = useFilters({ RESULTS_PER_PAGE })

	useEffect(() => {

		// limpieza: se ejecuta antes de desmontar el componente o antes de ejecutar el efecto nuevamente
		return () => {
			// Aquí puedes realizar cualquier limpieza necesaria, como cancelar solicitudes de red, limpiar timers, etc.
		};
	}, [currentPage, filters])

	const title = loading ? "Cargando..." : `${total} resultados, página ${currentPage}`

	return (
		<>
			<main>
				<title>{title}</title>
				<SearchFormSection 
					onSearch={handleSearch} 
					onClearFilters={handleClearFilters}
					hasActiveFilters={hasActiveFilters}
					filters={filters}
				/>
				{
					loading ? <JobsLoading /> : <JobListing jobsData={pageResults} currentPage={currentPage} totalPages={totalPages} onPageChange={handlePage} />
				}
			</main>
		</>
	);
}
