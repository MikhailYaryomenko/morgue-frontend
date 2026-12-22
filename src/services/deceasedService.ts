import type { AxiosInstance } from "axios";
import type { Deceased } from "../types/deceased";

export async function listDeceased(api: AxiosInstance) {
	const { data } = await api.get<{ content: Deceased[] }>("/deceased", {
		params: { page: 0, size: 10 },
	});
	return data.content;
}

export async function createDeceased(api: AxiosInstance, deceasedId: string) {
	await api.post("/deceased", { deceasedId });
}
