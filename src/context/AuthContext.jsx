import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

	const Login = () => {
		setIsLoggedIn(true);
	}

	const Logout = () => {
		setIsLoggedIn(false);
	}

  const value = {
    isLoggedIn,
    Login,
    Logout,
  };

  return <AuthContext value={value}>
      {children}
    </AuthContext>;
}