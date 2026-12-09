import DeceasedListElement from "../DeceasedListElement";

import "./deceasedList.css";

import t from "../../locales/dictionary";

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
		<table className="table">
			<thead>
				<tr>
					<th scope="col">{t.deceasedColumns.createdAt}</th>
					<th scope="col">{t.deceasedColumns.deceasedId}</th>
					<th scope="col">{t.deceasedColumns.lastModifiedAt}</th>
				</tr>
			</thead>
			<tbody>
				{deceasedList.map((deceased) => (
					<DeceasedListElement
						key={deceased.id}
						deceased={deceased}
					/>
				))}
			</tbody>
		</table>
	);
}
