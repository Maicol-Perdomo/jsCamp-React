import React from "react";

import styles from './Pagination.module.css'

export function Pagination({ currentPage = 1, totalPages = 5, onPageChange}) {

	const isFirstPage = currentPage === 1 ? { pointerEvents: 'none', opacity: 0.5} : {}
	const isLastPage = currentPage === totalPages ? { pointerEvents: 'none', opacity: 0.5} : {}

	const pages = Array.from(
		{length: totalPages},
		(_, i)=> i+1
	);

	const handlePrevClick = (event)=>{
		event.preventDefault();
		onPageChange(Math.max(1, currentPage-1));
	}

	const handleNextClick = (event) => {
		event.preventDefault();
		onPageChange(Math.min(totalPages, currentPage+1));
	}

	const handleChangePage = (event, page) =>{
		event.preventDefault();
		if(page != currentPage){
			onPageChange(page)
		}
	}	

	const buildPageUrl = (page) => {
		const url = new URL(window.location.href)
		url.searchParams.set('page', page)
		return `${url.pathname}?${url.searchParams.toString()}`
	}

	return (
		<nav className={styles.pagination} aria-label="Paginación de resultados">
			{currentPage > 1 && (
				<a style={isFirstPage} href={buildPageUrl(currentPage - 1)} onClick={handlePrevClick} className="page-btn" aria-label="Página anterior">&lt;</a>
			)}
			{
				pages.map(page => (
					<a 
						className={`page-num ${page === currentPage ? styles.isActive : ''}`} 
						data-page={page}
						key={page}
						href={buildPageUrl(page)}
						onClick={(event) => handleChangePage(event, page)} 
					>
						{page}
					</a>
				))
			}

			{currentPage < totalPages && (
				<a style={isLastPage} href={buildPageUrl(currentPage + 1)} onClick={handleNextClick} className="page-btn" aria-label="Página siguiente">&gt;</a>
			)}
		</nav>
	)
}
