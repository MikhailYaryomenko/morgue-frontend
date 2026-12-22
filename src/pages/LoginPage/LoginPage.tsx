import { useState, type FormEvent } from "react";
import axios from "axios";
import { LockKeyhole } from "lucide-react";
import { useAuth } from "../../auth/useAuth";
import { errorMessage } from "../../api/api";
import t from "../../locales/dictionary";

export default function LoginPage() {
	const { login, expired } = useAuth();
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState("");

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (busy) return;
		const fields = new FormData(event.currentTarget);
		setBusy(true);
		setError("");
		try {
			await login({
				username: String(fields.get("username")),
				password: String(fields.get("password")),
			});
		} catch (err) {
			setError(axios.isAxiosError(err) && err.response?.status === 401
				? t.auth.invalid : errorMessage(err));
		} finally {
			setBusy(false);
		}
	}

	return (
		<main className="min-vh-100 bg-body-tertiary d-flex align-items-center justify-content-center p-3">
			<form onSubmit={submit} className="card shadow-sm p-4 w-100" style={{ maxWidth: "25rem" }}>
				<LockKeyhole className="text-primary mb-3" aria-hidden />
				<h1 className="h4">{t.auth.records}</h1>
				<p className="text-body-secondary">{t.auth.prompt}</p>
				{error ? <p role="alert" className="text-danger">{error}</p> :
					expired && <p role="status">{t.auth.expired}</p>}
				<label className="form-label" htmlFor="username">{t.auth.username}</label>
				<input className="form-control mb-3" id="username" name="username" autoComplete="username" required />
				<label className="form-label" htmlFor="password">{t.auth.password}</label>
				<input className="form-control mb-4" id="password" name="password" type="password"
					autoComplete="current-password" required />
				<button className="btn btn-primary" disabled={busy}>
					{busy ? t.auth.busy : t.auth.login}
				</button>
			</form>
		</main>
	);
}
