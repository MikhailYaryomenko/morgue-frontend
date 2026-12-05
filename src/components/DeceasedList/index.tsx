import { useEffect, useState } from "react";

import api from "../../api/api";
import DeceasedListElement from "../DeceasedListElement";

import styles from "./deceasedList.module.css";

interface Deceased {
	id: string;
	deceasedId: string;
	deletionRequested: boolean;
	createdAt: string;
	lastModifiedAt: string;
}

export default function DeceasedList() {
	const [deceasedList, setDeceasedList] = useState<Deceased[]>([]);

	useEffect(() => {
		async function getDeceased() {
			try {
				const res = await api.get("/deceased?page=1&size=4");
				setDeceasedList(res.data.content);
				console.log(res.data);
			} catch (err) {
				console.error(err);
			}
		}

		getDeceased();
	}, []);

	return (
		<div className={styles.list}>
			{deceasedList.map((deceased) => (
				<DeceasedListElement key={deceased.id} deceased={deceased} />
			))}
		</div>
	);
}
