import "./App.css";

import { lazy, Suspense, useState } from "react";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Routes, Route} from "react-router";

const HomePage = lazy(() => import("./pages/Home.jsx"));
const SearchPage = lazy(() => import("./pages/Search.jsx"));
const JobDetail = lazy(() => import("./pages/Detail.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

function App() {
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	const handleLogin = () => {
		setIsLoggedIn(true);
	}

	const handleLogout = () => {
		setIsLoggedIn(false);
	}
	return (
		<>
			<Header isLoggedIn={isLoggedIn} onLogin={handleLogin} onLogout={handleLogout} />
			<Suspense fallback={<div className="loading">Cargando...</div>}>
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/search" element={<SearchPage />} />
				<Route path="/jobs/:id" element={<JobDetail isLoggedIn={isLoggedIn} />} />
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
			</Suspense>
			<Footer />
		</>
	);
}

export default App;
