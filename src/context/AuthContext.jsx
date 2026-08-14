import { createContext, useState, use} from "react";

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

export function useAuth() {
  const context = use(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}