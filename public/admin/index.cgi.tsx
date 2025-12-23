import type { CgiContext } from "@tknf/matchbox";
import { initializeDB } from "../includes/db";

export default async ({ $_GET }: CgiContext) => {
	const db = await initializeDB();
	const order = $_GET.order === "desc" ? "DESC" : "ASC";

	const reservations = await db.execute({
		sql: `SELECT id, name, date FROM reservations ORDER BY date ${order};`,
	});

	return (
		<div>
			<h1>予約管理画面</h1>
			<a href="/admin/export.cgi">CSVエクスポート</a>
			<table border={1}>
				<thead>
					<tr>
						<th>ID</th>
						<th>お名前</th>
						<th>
							予約日
							<a href="/admin/index.cgi?order=asc">昇順</a>|
							<a href="/admin/index.cgi?order=desc">降順</a>
						</th>
					</tr>
				</thead>
				<tbody>
					{reservations.rows.map((row) => (
						<tr>
							<td>{row[0]}</td>
							<td>{row[1]}</td>
							<td>{row[2]}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
