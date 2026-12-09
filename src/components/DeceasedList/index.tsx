import DeceasedListElement from "../DeceasedListElement";

import t from "../../locales/dictionary";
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

export default function DeceasedList({ deceasedList }: DeceasedListProps) {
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
