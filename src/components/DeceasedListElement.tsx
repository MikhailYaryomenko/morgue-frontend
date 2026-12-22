import { formatDate } from "../utility/formatDate";

import type { Deceased } from "../types/deceased";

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
