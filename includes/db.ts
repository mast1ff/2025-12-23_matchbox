import { createClient } from "@libsql/client";

export const initializeDB = async () => {
	const db = createClient({
		url: "file:local.db",
	});

	await db.execute({
		sql: "CREATE TABLE IF NOT EXISTS reservations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, date TEXT);",
	});
	return db;
};
