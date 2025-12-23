import type { CgiContext } from "@tknf/matchbox";
import { initializeDB } from "./includes/db";

export default async ({ $_POST }: CgiContext) => {
	const name = $_POST.name;
	const date = $_POST.date;

	// 入力値の簡単なバリデーション
	if (!name || typeof name !== "string") {
		return <p>お名前を入力してください。</p>;
	}
	if (!date || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
		return <p>有効な予約日を入力してください。</p>;
	}

	// ここでデータベースに予約情報を保存する処理を行います。
	const db = await initializeDB();
	await db.execute({
		sql: "INSERT INTO reservations (name, date) VALUES (?, ?);",
		args: [name, date],
	});

	return (
		<p>
			予約が完了しました。お名前: {name}, 予約日: {date}
		</p>
	);
};
