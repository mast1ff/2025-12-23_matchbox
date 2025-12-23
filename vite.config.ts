import build from "@hono/vite-build/cloudflare-workers";
import devServer from "@hono/vite-dev-server";
import { MatchboxPlugin } from "@tknf/matchbox/plugin";
import { defineConfig } from "vite";

export default defineConfig({
	clearScreen: false,
	plugins: [
		MatchboxPlugin(),
		devServer({
			entry: "server.ts",
		}),
		build({
			entry: "server.ts",
		}),
	],
	ssr: {
		external: ["ws", "@libsql/client"],
	},
});
