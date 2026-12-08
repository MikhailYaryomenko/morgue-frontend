import { formatDate } from "../../utility/formatDate";
import styles from "./deceasedListElement.module.css";

interface Deceased {
	id: string;
	deceasedId: string;
	deletionRequested: boolean;
	createdAt: string;
	lastModifiedAt: string;
}

interface DeceasedListElementProps {
	deceased: Deceased;
}

// TODO: Improve

export default function DeceasedListElement({
	deceased,
}: DeceasedListElementProps) {
	return (
		<div className={styles.container}>
			<p className={styles.data}>{formatDate(deceased.createdAt)}</p>
			<p className={styles.data}>{deceased.deceasedId}</p>
			<p className={styles.data}>{formatDate(deceased.lastModifiedAt)}</p>
			{/* <p className={styles.data}>{deceased.deletionRequested}</p> */}
		</div>
	);
}
