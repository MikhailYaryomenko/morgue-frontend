import DeceasedListElement from "../DeceasedListElement";

import en from "../../locales/en.json";
import ru from "../../locales/ru.json";
const translations = { en, ru };

import styles from "./deceasedList.module.css";

interface Deceased {
	id: string;
	deceasedId: string;
	deletionRequested: boolean;
	createdAt: string;
	lastModifiedAt: string;
}

interface DeceasedListProps {
	deceasedList: Deceased[];
}

// TODO: extract dictionaries to single file

export default function DeceasedList({ deceasedList }: DeceasedListProps) {
	const language = "en";
	const t = translations[language];

	return (
		<div className={styles.mainContainer}>
			<div className={styles.columns}>
				<p>{t.deceasedColumns.createdAt}</p>
				<p>{t.deceasedColumns.deceasedId}</p>
				<p>{t.deceasedColumns.lastModifiedAt}</p>
			</div>
			<div className={styles.list}>
				{deceasedList.map((deceased) => (
					<DeceasedListElement
						key={deceased.id}
						deceased={deceased}
					/>
				))}
			</div>
		</div>
	);
}
