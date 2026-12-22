import { useEffect, useState, type ReactNode } from "react";
import { protectedApi } from "../api/api";
import { login as authenticate, type Credentials } from "../services/authService";
import { AuthContext, type Session } from "./useAuth";

interface ActiveSession extends Session {
	expiresAt: number;
	controller: AbortController;
}

export default function AuthProvider({ children }: { children: ReactNode }) {
	const [session, setSession] = useState<ActiveSession | null>(null);
	const [expired, setExpired] = useState(false);

	function endSession(expired: boolean) {
		setSession(null);
		setExpired(expired);
	}

	async function login(credentials: Credentials) {
		const { username, token, expiresAt } = await authenticate(credentials);
		const controller = new AbortController();
		const api = protectedApi(token, controller.signal, () => endSession(true));
		setExpired(false);
		setSession({ username, api, expiresAt, controller });
	}

	useEffect(() => {
		if (!session) return;
		const timer = window.setTimeout(() => endSession(true), session.expiresAt - Date.now());
		function checkExpiry() {
			if (session && Date.now() >= session.expiresAt) endSession(true);
		}
		document.addEventListener("visibilitychange", checkExpiry);
		return () => {
			session.controller.abort();
			window.clearTimeout(timer);
			document.removeEventListener("visibilitychange", checkExpiry);
		};
	}, [session]);

	return (
		<AuthContext.Provider value={{ session, expired, login, logout: () => endSession(false) }}>
			{children}
		</AuthContext.Provider>
	);
}
