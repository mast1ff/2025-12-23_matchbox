import { initializeDB } from "../includes/db";

export default async () => {
	const db = await initializeDB();
	const exportData = await db.execute({
		sql: "SELECT id, name, date FROM reservations ORDER BY date ASC;",
	});

	const csvRows = [
		["ID", "お名前", "予約日"],
		...exportData.rows.map((row) => [row[0], row[1], row[2]]),
	]
		.map((row) => row.map((item) => `"${item}"`).join(","))
		.join("\n");

	return new Response(csvRows, {
		headers: {
			"Content-Type": "text/csv; charset=utf-8",
			"Content-Disposition": 'attachment; filename="reservations.csv"',
		},
	});
};
