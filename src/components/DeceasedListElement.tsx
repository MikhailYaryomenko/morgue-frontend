import { formatDate } from "../utility/formatDate";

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
		<div className="card-body d-flex justify-content-between align-items-center">
			<p className="card-text">{formatDate(deceased.createdAt)}</p>
			<p className="card-text text-muted">{deceased.deceasedId}</p>
			<p className="card-text">{formatDate(deceased.lastModifiedAt)}</p>
			{/* <p className={styles.data}>{deceased.deletionRequested}</p> */}
		</div>
	);
}
