import DeceasedListElement from "./DeceasedListElement";

import t from "../locales/dictionary";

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
		<div className="container-fluid">
			<div className="row rw-bold border-bottom py-3">
				<div className="col">{t.deceasedColumns.createdAt}</div>
				<div className="col">{t.deceasedColumns.deceasedId}</div>
				<div className="col">{t.deceasedColumns.lastModifiedAt}</div>
			</div>
			<div className="list-group list-group-flush">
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
