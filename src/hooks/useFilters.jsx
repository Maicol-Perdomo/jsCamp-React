import { useEffect, useState, useMemo} from "react"

const FILTERS_STORAGE_KEY = "jobFilters"

const defaultFilters = {
  text: "",
  technology: "",
  location: "",
  experience: "",
}

const getInitialFilters = () => {
	const savedFilters = localStorage.getItem(FILTERS_STORAGE_KEY)

	if (!savedFilters) return defaultFilters

	try {
		return {
			...defaultFilters,
			...JSON.parse(savedFilters),
		}
	} catch {
		localStorage.removeItem(FILTERS_STORAGE_KEY)
		return defaultFilters
	}
}

const getFiltersFromUrl = () => {
	const params = new URLSearchParams(window.location.search)
	const hasUrlFilters =
		params.has("text") ||
		params.has("technology") ||
		params.has("location") ||
		params.has("experience")

	if (!hasUrlFilters) return null

	return {
		...defaultFilters,
		text: params.get("text") || "",
		technology: params.get("technology") || "",
		location: params.get("location") || "",
		experience: params.get("experience") || "",
	}
}

const getInitialPage = () => {
	const params = new URLSearchParams(window.location.search)
	const page = Number(params.get("page"))
	return Number.isInteger(page) && page > 0 ? page : 1
}

const areFiltersEqual = (firstFilters, secondFilters) => {
	return Object.keys(defaultFilters).every((key) => firstFilters[key] === secondFilters[key])
}

export function useFilters ({RESULTS_PER_PAGE = 5}) {
	const [currentPage, setCurrentPage] = useState(getInitialPage)
	const [filters, setFilters] = useState(() => getFiltersFromUrl() ?? getInitialFilters())

	const [jobs, setJobs] = useState([])
	const [total, setTotal] = useState(0)
	const [loading, setLoading] = useState(false)

	const hasActiveFilters = useMemo(() => {
		return Object.values(filters).some(value => value !== "")
	}, [filters])

	const handleClearFilters = () => {
		setFilters(defaultFilters)
		setCurrentPage(1)
	}

	useEffect(() => {
		if (!hasActiveFilters) {
			localStorage.removeItem(FILTERS_STORAGE_KEY)
			return
		}

		localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters))
	}, [filters, hasActiveFilters])

	useEffect(() => {
		async function fetchData() {
			console.log(currentPage)
			try {
				setLoading(true)

				const params = new URLSearchParams()
				if(filters.text) params.append("text", filters.text)
				if(filters.technology) params.append("technology", filters.technology)
				if(filters.location) params.append("type", filters.location)
				if(filters.experience) params.append("experience", filters.experience)

				const offset = (currentPage - 1) * RESULTS_PER_PAGE
				console.log(offset)
				params.append("offset", offset)
				params.append("limit", RESULTS_PER_PAGE)

				const queryParams = params.toString()
				const response = await fetch(`https://jscamp-api.vercel.app/api/jobs?${queryParams}`)
				const data = await response.json()
				setJobs(data.data) 
				console.log(data.data)
				setTotal(data.total)
			}catch (error) {
				console.log("Error fetching data:", error)
			}finally {
				setLoading(false)
			}
		}

		fetchData()

	}, [filters, currentPage, RESULTS_PER_PAGE])

	useEffect(() => {
		const params = new URLSearchParams()
		if(filters.text) params.append("text", filters.text)
		if(filters.technology) params.append("technology", filters.technology)
		if(filters.location) params.append("location", filters.location)
		if(filters.experience) params.append("experience", filters.experience)

		if(currentPage > 1) params.append("page", currentPage)

		const queryParams = params.toString()
		const newUrl = queryParams
			? `${window.location.pathname}?${queryParams}`
			: window.location.pathname

		const currentUrl = `${window.location.pathname}${window.location.search}`
		if (newUrl === currentUrl) return

		window.history.replaceState({}, "", newUrl)
	}, [filters, currentPage])

	useEffect(() => {
		const handleLocationChange = () => {
			const nextFilters = getFiltersFromUrl() ?? defaultFilters
			const nextPage = getInitialPage()

			setFilters((currentFilters) => {
				return areFiltersEqual(currentFilters, nextFilters) ? currentFilters : nextFilters
			})

			setCurrentPage((currentPage) => {
				return currentPage === nextPage ? currentPage : nextPage
			})
		}

		window.addEventListener("popstate", handleLocationChange)

		return () => {
			window.removeEventListener("popstate", handleLocationChange)
		}
	}, [])

	const totalPages = total ? Math.ceil(total / RESULTS_PER_PAGE) : 0
	
	/*
	const pageResults = jobs.slice(
		(currentPage -1 ) * RESULTS_PER_PAGE,
		currentPage*RESULTS_PER_PAGE
	)
	*/
	/* la api ya devuelve solo los resultados de la página actual (offset/limit) */
	
	const pageResults = jobs
	const handlePage = (page) =>{
		setCurrentPage(Number.isInteger(page) && page > 0 ? page : 1)
	}

	const handleSearch = (filters) => {
		setFilters(filters)
		setCurrentPage(1)
	}

	return {
		loading,
		currentPage,
		filters,
		pageResults,
		total,
		totalPages,
		handlePage,
		handleSearch,
		handleClearFilters,
		hasActiveFilters,
	}
}
