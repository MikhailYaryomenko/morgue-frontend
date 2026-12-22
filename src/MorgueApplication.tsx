import { LogOut } from "lucide-react";
import { useAuth } from "./auth/useAuth";
import t from "./locales/dictionary";
import LoginPage from "./pages/LoginPage/LoginPage";
import DeceasedExamplePage from "./pages/DeceasedExamplePage/DeceasedExamplePage";

export default function MorgueApplication() {
	const { session, logout } = useAuth();
	if (!session) return <LoginPage />;

	return (
		<main className="container py-4">
			<header className="d-flex align-items-center gap-3 mb-4">
				<h1 className="h4 me-auto mb-0">{t.auth.records}</h1>
				<span className="text-truncate">{session.username}</span>
				<button className="btn btn-outline-secondary text-nowrap" onClick={logout}>
					<LogOut size={16} aria-hidden /> {t.auth.logout}
				</button>
			</header>
			<DeceasedExamplePage api={session.api} />
		</main>
	);
}
