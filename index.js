/**
 * 桌面端 index.html 在 Host ready 之前就执行，网页端从这里开始。
 * 两端共用 boot.js。已挂载时这里只确认主题仍处于启用状态。
 */
import { readFileSync } from "node:fs";

export const name = "theme-hyacine";

export function apply(ctx) {
	let source;
	try {
		source = readFileSync(new URL("./boot.js", import.meta.url), "utf8");
	} catch (error) {
		ctx.logger?.warn?.("[hyacine] 开屏资源不可用，保留客户端开屏", error.message);
		return;
	}
	ctx.on("webserver/index-inject", (table) => {
		table.push({ kind: "script", placement: "body", text: source });
	});
}
