import api from "../../api/api";
import { useEffect, useRef, useState } from "react";

import en from "../../locales/en.json";
import ru from "../../locales/ru.json";
const translations = { en, ru };

import styles from "./deceasedExamplePage.module.css";
import DeceasedList from "../../components/DeceasedList";

interface Deceased {
	id: string;
	deceasedId: string;
	deletionRequested: boolean;
	createdAt: string;
	lastModifiedAt: string;
}

export default function DeceasedExamplePage() {
	const language = "en";
	const t = translations[language];

	const deceasedIdRef = useRef<HTMLInputElement>(null);
	const [deceasedList, setDeceasedList] = useState<Deceased[]>([]);

	async function getDeceased() {
		try {
			const res = await api.get("/deceased?page=0&size=10");
			setDeceasedList(res.data.content);
		} catch (err) {
			console.error(err);
		}
	}

	async function handleCreate() {
		const deceasedId = deceasedIdRef.current?.value;

		if (!deceasedId) return;

		try {
			await api.post("/deceased", { deceasedId });

			await getDeceased();

			if (deceasedIdRef.current) deceasedIdRef.current.value = "";
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		getDeceased();
	}, []);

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
				<button type="button" onClick={handleCreate}>
					{t.deceasedExample.addDeceased}
				</button>
			</div>

			<DeceasedList deceasedList={deceasedList} />
		</>
	);
}
