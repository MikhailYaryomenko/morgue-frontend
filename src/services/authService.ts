import { jwtDecode } from "jwt-decode";
import { publicApi } from "../api/api";

export interface Credentials {
	username: string;
	password: string;
}

export async function login(credentials: Credentials) {
	const { data } = await publicApi.post<{ accessToken: string }>("/auth/login", credentials);
	// The API enforces authorization. Decoded claims are for the UI and expiry timer.
	const { sub, exp } = jwtDecode(data.accessToken);
	if (!sub || typeof exp !== "number" || exp * 1000 <= Date.now()) {
		throw new Error("Invalid session");
	}
	return { username: sub, expiresAt: exp * 1000, token: data.accessToken };
}
