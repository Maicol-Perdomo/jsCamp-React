import { NavLink } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Link } from "./Link";

const HeaderUserButton = () => {
	const { isLoggedIn, Login, Logout } = useContext(AuthContext);
	return (
		<>
			{isLoggedIn ? (
				<button onClick={Logout}>Cerrar sesión</button>
			) : (
				<button onClick={Login}>Iniciar sesión</button>
			)}
		</>
	);
};
		
export function Header() {

	return (
		<header>
			<div className="header-left">
				<Link href="/">
				<h1>
					<svg
						fill="none"
						stroke="currentColor"
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth="2"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<polyline points="16 18 22 12 16 6"></polyline>
						<polyline points="8 6 2 12 8 18"></polyline>
					</svg>
					DevJobs
				</h1>
				</Link>

				<nav>
					<NavLink 
						className={({ isActive }) => (isActive ? "nav-link-active" : "")}
						to="/">
						Inicio
					</NavLink>
					<NavLink 
						className={({ isActive }) => (isActive ? "nav-link-active" : "")}
						to="/search">
						Empleos
					</NavLink>
				</nav>
			</div>
			<div>
				<Link href="">Publicar un empleo</Link>
				<HeaderUserButton />
			</div>
			
		</header>
	);
}