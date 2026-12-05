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

export default function DeceasedListElement({
	deceased,
}: DeceasedListElementProps) {
	return (
		<div className={styles.container}>
			<p>{deceased.createdAt}</p>
			<p>{deceased.deceasedId}</p>
			<p>{deceased.lastModifiedAt}</p>
			<p>{deceased.deletionRequested}</p>
		</div>
	);
}
