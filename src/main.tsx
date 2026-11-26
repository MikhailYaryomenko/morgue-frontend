import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MorgueApplication from "./MorgueApplication.tsx";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<MorgueApplication />
	</StrictMode>,
);
