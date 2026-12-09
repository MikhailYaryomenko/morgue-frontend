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
		<tr>
			<td>{formatDate(deceased.createdAt)}</td>
			<td>{deceased.deceasedId}</td>
			<td>{formatDate(deceased.lastModifiedAt)}</td>
		</tr>
	);
}
