import AuthProvider from "./auth/AuthProvider";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import MorgueApplication from "./MorgueApplication.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<AuthProvider>
			<MorgueApplication />
		</AuthProvider>
	</StrictMode>,
);
