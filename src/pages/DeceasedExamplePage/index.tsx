import api from "../../api/api";
import { useRef } from "react";

import en from "../../locales/en.json";
import ru from "../../locales/ru.json";
const translations = { en, ru };

import styles from "./deceasedExamplePage.module.css";

import DeceasedList from "../../components/DeceasedList";
import DeceasedListElement from "../../components/DeceasedListElement";

async function handleCreate(
	deceasedIdRef: React.RefObject<HTMLInputElement | null>,
) {
	const deceasedId = deceasedIdRef.current?.value;

	if (!deceasedId) return;

	await createDeceased(deceasedId);
}

async function createDeceased(deceasedId: string) {
	try {
		const res = await api.post("/deceased", {
			deceasedId: deceasedId,
		});
		console.log(res.data);
	} catch (err) {
		console.log(err);
	}
}

export default function DeceasedExamplePage() {
	const language = "en";
	const t = translations[language];

	const deceasedIdRef = useRef<HTMLInputElement>(null);

	return (
		<>
			<div>
				<label htmlFor="name" className={styles.label}>
					{t.deceasedExample.enterDeceasedNumber}
				</label>
				<input
					ref={deceasedIdRef}
					className={styles.input}
					type="text"
					id="name"
					name="name"
					required
				/>
				<button
					type="button"
					onClick={() => handleCreate(deceasedIdRef)}
				>
					{t.deceasedExample.addDeceased}
				</button>
			</div>
			<DeceasedList>
				<DeceasedListElement />
				<DeceasedListElement />
				<DeceasedListElement />
				<DeceasedListElement />
				<DeceasedListElement />
				<DeceasedListElement />
				<DeceasedListElement />
			</DeceasedList>
		</>
	);
}
