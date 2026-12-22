import type { AxiosInstance } from "axios";
import { errorMessage } from "../../api/api";
import { createDeceased, listDeceased } from "../../services/deceasedService";
import { useEffect, useRef, useState } from "react";

import t from "../../locales/dictionary";

import DeceasedList from "../../components/DeceasedList/DeceasedList";
import "./deceasedExamplePage.css";

import { Plus } from "lucide-react";

import type { Deceased } from "../../types/deceased";

export default function DeceasedExamplePage({ api }: { api: AxiosInstance }) {
	const deceasedIdRef = useRef<HTMLInputElement>(null);
	const [deceasedList, setDeceasedList] = useState<Deceased[]>([]);

	const [error, setError] = useState("");
	const [saving, setSaving] = useState(false);
	const [revision, setRevision] = useState(0);

	useEffect(() => {
		let active = true;
		listDeceased(api)
			.then(rows => { if (active) setDeceasedList(rows); })
			.catch(err => { if (active) setError(errorMessage(err)); });
		return () => { active = false; };
	}, [api, revision]);

	async function handleCreate() {
		const input = deceasedIdRef.current;
		if (!input?.value.trim() || saving) return;
		setSaving(true);
		setError("");
		try {
			await createDeceased(api, input.value.trim());
			input.value = "";
			setRevision(value => value + 1);
		} catch (err) {
			setError(errorMessage(err));
		} finally {
			setSaving(false);
		}
	}

	return (
		<>
			<div className="card d-flex flex-row align-items-center gap-2 p-3">
				<label htmlFor="name" className="h6">
					{t.deceasedExample.enterDeceasedNumber}
				</label>
				<input
					disabled={saving}
					ref={deceasedIdRef}
					className="form-control"
					type="text"
					id="name"
					name="name"
					required
				/>
				<button
					disabled={saving}
					type="button"
					onClick={handleCreate}
					className="btn btn-primary d-inline-flex align-items-center gap-2"
				>
					<Plus size={18} />
					{t.deceasedExample.addDeceased}
				</button>
			</div>

			{error && <p className="text-danger" role="alert">{error}</p>}
			<DeceasedList deceasedList={deceasedList} />
		</>
	);
}
