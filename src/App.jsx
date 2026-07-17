import "./App.css";

import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Routes, Route} from "react-router";

import { SearchPage } from "./pages/Search.jsx";
import { HomePage } from "./pages/Home.jsx";
import { NotFoundPage } from "./pages/NotFoundPage.jsx";


function App() {
	
	return (
		<>
			<Header />
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/search" element={<SearchPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
			<Footer />
		</>
	);
}

export default App;
