import { createContext, useContext } from "react";
import type { AxiosInstance } from "axios";
import type { Credentials } from "../services/authService";

export interface Session {
	username: string;
	api: AxiosInstance;
}

export const AuthContext = createContext<{
	session: Session | null;
	expired: boolean;
	login: (credentials: Credentials) => Promise<void>;
	logout: () => void;
} | null>(null);

export function useAuth() {
	const auth = useContext(AuthContext);
	if (!auth) throw new Error("AuthProvider is missing");
	return auth;
}
