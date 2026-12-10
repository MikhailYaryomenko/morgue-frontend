import api from "../../api/api";
import { useEffect, useRef, useState } from "react";

import t from "../../locales/dictionary";

import DeceasedList from "../../components/DeceasedList/DeceasedList";
import "./deceasedExamplePage.css";

import { Plus } from "lucide-react";

interface Deceased {
	id: string;
	deceasedId: string;
	deletionRequested: boolean;
	createdAt: string;
	lastModifiedAt: string;
}

export default function DeceasedExamplePage() {
	const deceasedIdRef = useRef<HTMLInputElement>(null);
	const [deceasedList, setDeceasedList] = useState<Deceased[]>([]);

	async function getDeceased() {
		try {
			const res = await api.get("/deceased?page=0&size=10");
			setDeceasedList(res.data.content);
		} catch (err) {
			console.error(err);
		}
	}

	async function handleCreate() {
		const deceasedId = deceasedIdRef.current?.value;

		if (!deceasedId) return;

		try {
			await api.post("/deceased", { deceasedId });

			await getDeceased();

			if (deceasedIdRef.current) deceasedIdRef.current.value = "";
		} catch (err) {
			console.error(err);
		}
	}

	useEffect(() => {
		getDeceased();
	}, []);

	// TODO: Add search

	return (
		<>
			<div className="card d-flex flex-row align-items-center gap-2 p-3d">
				<label htmlFor="name" className="h6">
					{t.deceasedExample.enterDeceasedNumber}
				</label>
				<input
					ref={deceasedIdRef}
					className="form-control"
					type="text"
					id="name"
					name="name"
					required
				/>
				<button
					type="button"
					onClick={handleCreate}
					className="btn btn-primary d-inline-flex align-items-center gap-2"
				>
					<Plus size={18} />
					{t.deceasedExample.addDeceased}
				</button>
			</div>

			<DeceasedList deceasedList={deceasedList} />
		</>
	);
}
