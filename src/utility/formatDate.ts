export function formatDate(date: string): string {
	return new Date(date).toLocaleString("ru-RU", {
		hour: "2-digit",
		minute: "2-digit",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
	});
}
