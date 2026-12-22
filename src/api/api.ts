import axios from "axios";
import t from "../locales/dictionary";

const options = {
	baseURL: import.meta.env.VITE_API_URL || "/api",
	timeout: 10000,
	allowAbsoluteUrls: false,
};

export const publicApi = axios.create(options);

// Each session owns its client. Pending requests cannot adopt a later user's token.
export function protectedApi(token: string, signal: AbortSignal, expire: () => void) {
	const api = axios.create({
		...options,
		signal,
		headers: { Authorization: `Bearer ${token}` },
	});
	api.interceptors.response.use(undefined, (error: unknown) => {
		if (!signal.aborted && axios.isAxiosError(error) && error.response?.status === 401) {
			expire();
		}
		return Promise.reject(error);
	});
	return api;
}

export function errorMessage(error: unknown) {
	if (axios.isAxiosError(error)) {
		if (!error.response) return t.auth.network;
		if (error.response.status === 403) return t.auth.forbidden;
		if (error.response.status === 404) return t.auth.missing;
	}
	return t.auth.failed;
}
