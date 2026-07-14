import { useEffect, useId, useRef, useState } from "react";
import styles from "./SearchFormSection.module.css";

const useSearchForm = ({filters, onSearch, idTechnology, idLocation, idExperience}) => {
	const timeoutId = useRef(null)
	const [searchText, setSearchText] = useState(filters.text)

	useEffect(() => {
		return () => {
			if(timeoutId.current) clearTimeout(timeoutId.current)
		}
	}, [])

	const handleTextChange = (event) => {
		const text = event.target.value
		setSearchText(text)

		// DEBOUNCE
		// cancelar el timeout anterior
		if(timeoutId.current) clearTimeout(timeoutId.current)

		timeoutId.current = setTimeout(() => {
			onSearch({
				...filters,
				text,
			})
		}, 500) // 500ms
	}

	const handleFilterChange = (event) => {
		const { name, value } = event.target
		const filterNameById = {
			[idTechnology]: "technology",
			[idLocation]: "location",
			[idExperience]: "experience",
		}
		const filterName = filterNameById[name]
		if(!filterName) return

		if(timeoutId.current) clearTimeout(timeoutId.current)

		onSearch({
			...filters,
			text: searchText,
			[filterName]: value,
		})
	}

	const handleSubmit = (event) => {
		event.preventDefault()
		if(timeoutId.current) clearTimeout(timeoutId.current)

		onSearch({
			...filters,
			text: searchText,
		})
	}

	const clearSearchText = () => {
		if(timeoutId.current) clearTimeout(timeoutId.current)
		setSearchText("")
	}

	return {searchText, handleTextChange, handleFilterChange, handleSubmit, clearSearchText}
}

export function SearchFormSection({onSearch, onClearFilters, hasActiveFilters, filters}) {

	const idText = useId();
	const idTechnology = useId();
	const idLocation = useId();
	const idExperience = useId();
	const inputRef = useRef();

	const {searchText, handleTextChange, handleFilterChange, handleSubmit, clearSearchText} = useSearchForm({
		filters,
		onSearch,
		idText,
		idTechnology,
		idLocation,
		idExperience,
	})

	const handleClear = (event) => {
		event.preventDefault()
		clearSearchText()
		onClearFilters?.()
	}

	return (
		<section className="jobs-search">
			<h1>Encuentra tu próximo trabajo</h1>

			<p>Explora miles de oportunidades en el selector tecnólogico.</p>

			<form id="empleos-search-form" role="search" onSubmit={handleSubmit}>
				<div className="search-bar">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1"
						strokeLinecap="round"
						strokeLinejoin="round"
						className="icon icon-tabler icons-tabler-outline icon-tabler-search"
					>
						<path stroke="none" d="M0 0h24v24H0z" fill="none" />
						<path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
						<path d="M21 21l-6 -6" />
					</svg>

					<input
						ref={inputRef}
						name={idText}
						id={idText}
						type="text"
						value={searchText}
						onChange={handleTextChange}
						placeholder="Buscar empleos por título, habilidad o empresa"
					/>

				</div>

				<div className="search-filters">
					<select name={idTechnology} id={idTechnology} value={filters.technology} onChange={handleFilterChange}>
						<option value="">Tecnología</option>
						<option value="javascript">JavaScript</option>
						<option value="csharp">C#</option>
						<option value="java">Java</option>
						<option value="python">Python</option>
						<option value="react">React</option>
						<option value="node">Node.js</option>
						<option value="python">Python</option>
						<option value="mobile">Mobile</option>
					</select>

					<select name={idLocation} id={idLocation} value={filters.location} onChange={handleFilterChange}>
						<option value="">Ubicación</option>
						<option value="remoto">Remoto</option>
						<option value="uy">Uruguay</option>
						<option value="bsas">Buenos Aires</option>
						<option value="cdmx">Ciudad de México</option>
						<option value="monterrey">Monterrey</option>
						<option value="guadalajara">Guadalajara</option>
						<option value="barcelona">Barcelona</option>
						<option value="madrid">Madrid</option>
						<option value="valencia">Valencia</option>
						<option value="bogota">Bogotá</option>
						<option value="lima">Lima</option>
						<option value="santiago">Santiago</option>
					</select>

					<select name={idExperience} id={idExperience} value={filters.experience} onChange={handleFilterChange}>
						<option value="">Nivel de experiencia</option>
						<option value="junior">Junior</option>
						<option value="mid">Semi Senior</option>
						<option value="senior">Senior</option>
					</select>

					<button type="button" onClick={handleClear} className={styles.iconButton} style={!hasActiveFilters ? {display: 'none'} : {}}>
						<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg>
					</button>
				</div>
			</form>
		</section>
	);
}
