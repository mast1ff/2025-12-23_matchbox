// 予約フォーム画面
import type { CgiContext } from "@tknf/matchbox";

export default ({ $_GET }: CgiContext) => {
	return (
		<>
			<h1>予約フォーム</h1>
			<form method="post" action="/reserve.cgi">
				<label for="name">
					お名前:
					<input type="text" id="name" name="name" value={$_GET.name ?? ""} />
				</label>
				<br />
				<label for="date">
					予約日:
					<input type="date" id="date" name="date" value={$_GET.date ?? ""} />
				</label>
				<br />
				<input type="submit" value="予約する" />
			</form>
		</>
	);
};
