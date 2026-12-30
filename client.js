/**
 * 虹隽晨昏 · 风堇主题 —— Web 客户端主题模块。
 *
 * 机制：宿主 @deepseek-ai/dsh-client-ui-theme 提供 ctx.theme，本模块把一整套
 * --dsw-* 语义 token 以「覆盖层」叠在当前主题之上。覆盖层只在浅色配色下存在，
 * 用户切到深色时整层摘除，深色仍是 DSH 原生的夜空，不会被浅色污染。
 *
 * 关闭方式（三选一）：
 *   1. 地址栏加 ?hyacine=off
 *   2. 设置 → 插件里停用本插件
 *   3. 从 profile 的 bundles 移除
 */
window.__ModuleLoader__.load({
	id: "dsh-theme-hyacine",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		/** 宿主提供的 React 与图标原语；取不到就只做配色，不动品牌位。 */
		let react = null;
		let primitives = null;
		try {
			react = require("react");
		} catch (error) {
			console.warn("[hyacine] react unavailable, brand slot skipped");
		}
		try {
			primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		} catch (error) {
			/* 品牌位回退需要它；取不到时只渲染主题图标 */
		}


		const VERSION = "0.22.2";
		const SOURCE = "dsh-theme-hyacine";

		/** 《崩坏：星穹铁道》原句及连续节选。标签与句子同序，开屏、首页和设置共用。 */
		const PERIODS = {"morning":"清晨","noon":"午间","afternoon":"午后","evening":"傍晚","night":"深夜"};
		// @hy-boot-begin words
		const VOICES = [
			{"id":"morning-0","part":"morning","index":0,"text":"灰宝，你见过虹色的天空么？","source":"角色语音 · 队伍编成•开拓者","segments":["灰宝，","你见过","虹色的天空么？"],"only":[],"boost":[]},
			{"id":"morning-1","part":"morning","index":1,"text":"前路，已被微光照亮。","source":"角色语音 · 行迹激活","segments":["前路，","已被微光","照亮。"],"only":[],"boost":["morning"]},
			{"id":"morning-2","part":"morning","index":2,"text":"呀，灰宝！好久不见！","source":"活动任务 · 银河信号漫游","segments":["呀，灰宝！","好久不见！"],"only":[],"boost":[]},
			{"id":"noon-0","part":"noon","index":0,"text":"要去我的庭院坐坐吗？","source":"角色语音 · 问候","segments":["要去","我的庭院","坐坐吗？"],"only":[],"boost":[]},
			{"id":"noon-1","part":"noon","index":1,"text":"是得好好晒个太阳~","source":"角色语音 · 战技•一","segments":["是得","好好晒个","太阳~"],"only":["morning","noon","afternoon"],"boost":[]},
			{"id":"noon-2","part":"noon","index":2,"text":"偶尔放空思绪也是缓解疲惫的良药~","source":"角色语音 · 回合待机","segments":["偶尔放空","思绪","也是缓解","疲惫的良药~"],"only":[],"boost":["noon"]},
			{"id":"afternoon-0","part":"afternoon","index":0,"text":"呀，灰宝！你来啦。","source":"冒险任务 · 常有别离时","segments":["呀，灰宝！","你来啦。"],"only":[],"boost":[]},
			{"id":"afternoon-1","part":"afternoon","index":1,"text":"请问有什么可以帮到您？","source":"如我所书 · 英雄篇章","segments":["请问","有什么","可以","帮到您？"],"only":[],"boost":[]},
			{"id":"afternoon-2","part":"afternoon","index":2,"text":"欢迎随时来找我倾诉！","source":"开拓任务 · 谧林啊，寤思者缘何失语","segments":["欢迎","随时来","找我倾诉！"],"only":[],"boost":[]},
			{"id":"evening-0","part":"evening","index":0,"text":"昏光庭院，一直在你身边~","source":"角色故事 · 短信签名","segments":["昏光庭院，","一直在","你身边~"],"only":[],"boost":[]},
			{"id":"evening-1","part":"evening","index":1,"text":"好充实的一天！今夜注定好眠~","source":"角色语音 · 返回城镇","segments":["好充实的","一天！","今夜注定","好眠~"],"only":["evening","night"],"boost":[]},
			{"id":"evening-2","part":"evening","index":2,"text":"天空一无所有，却能予人以安慰。","source":"角色语音 · 星魂激活","segments":["天空","一无所有，","却能","予人以安慰。"],"only":[],"boost":[]},
			{"id":"night-0","part":"night","index":0,"text":"咦，你也打呵欠了？","source":"角色语音 · 闲谈•「话」疗","segments":["咦，你也","打呵欠了？"],"only":[],"boost":["night"]},
			{"id":"night-1","part":"night","index":1,"text":"夜晚天凉，记得补充营养，不要熬夜。","source":"角色语音 · 道别","segments":["夜晚天凉，","记得补充营养，","不要熬夜。"],"only":["evening","night"],"boost":[]},
			{"id":"night-2","part":"night","index":2,"text":"荧荧微光，也将汇成璀璨星河。","source":"角色语音 · 战斗胜利","segments":["荧荧微光，","也将汇成","璀璨星河。"],"only":[],"boost":["evening"]},
			{"id":"morning-3","part":"morning","index":3,"text":"如此和煦的风，让我添上晨曦的微光吧。","source":"开拓任务 · 英雄啊，归以凡身向侵晨","segments":["如此和煦的风，","让我添上","晨曦的微光吧。"],"only":["morning"],"boost":[]},
			{"id":"noon-3","part":"noon","index":3,"text":"只要在庭院里晒晒太阳，烦恼自然就会消失啦。","source":"开拓任务 · 谧林啊，寤思者缘何失语","segments":["只要在","庭院里","晒晒太阳，","烦恼自然","就会消失啦。"],"only":["noon","afternoon"],"boost":[]},
			{"id":"afternoon-3","part":"afternoon","index":3,"text":"想来杯羊奶花茶安安心吗~","source":"角色语音 · 队伍编成•昔涟","segments":["想来杯","羊奶花茶","安安心吗~"],"only":[],"boost":["afternoon"]},
			{"id":"night-3","part":"night","index":3,"text":"喝些安神的羊奶花茶，会做好梦哟~","source":"角色语音 · 道别","segments":["喝些安神的","羊奶花茶，","会做好梦哟~"],"only":["night"],"boost":[]}
		];
		const GREETINGS = Object.fromEntries(["morning","noon","afternoon","evening","night"].map(part =>
			[part, VOICES.filter(q => q.part === part).map(q => q.text)]));
		// @hy-boot-end words
		function greetingVars(index) {
			return Object.entries(GREETINGS).map(([part, lines]) =>
				"  --hy-greet-" + part + ": " + JSON.stringify(lines[index]) + ";").join("\n");
		}

		/** 由 tools/build_client.py 从 tokens.json 注入。 */
		const TOKENS = {
			  "--dsw-alias-bg-base": {
			    "light": "#FFFBFC",
			    "dark": "#FFFBFC"
			  },
			  "--dsw-alias-bg-document-preview": {
			    "light": "#FAF3F6",
			    "dark": "#FAF3F6"
			  },
			  "--dsw-alias-bg-document-selection": {
			    "light": "color-mix(in srgb, #F2749F 26%, transparent)",
			    "dark": "color-mix(in srgb, #F2749F 26%, transparent)"
			  },
			  "--dsw-alias-label-document-preview": {
			    "light": "#64535C",
			    "dark": "#64535C"
			  },
			  "--dsw-alias-bg-layer-1": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-bg-layer-2": {
			    "light": "#FCF6F8",
			    "dark": "#FCF6F8"
			  },
			  "--dsw-alias-bg-layer-3": {
			    "light": "#F7EEF2",
			    "dark": "#F7EEF2"
			  },
			  "--dsw-alias-bg-module-platform": {
			    "light": "#FCF6F8",
			    "dark": "#FCF6F8"
			  },
			  "--dsw-alias-bg-multi-select": {
			    "light": "#FCE6EF",
			    "dark": "#FCE6EF"
			  },
			  "--dsw-alias-bg-overlay": {
			    "light": "#FCF6F8",
			    "dark": "#FCF6F8"
			  },
			  "--dsw-alias-bg-skeleton": {
			    "light": "rgba(43, 32, 40, 0.05)",
			    "dark": "rgba(43, 32, 40, 0.05)"
			  },
			  "--dsw-alias-border-inverted2": {
			    "light": "rgba(43, 32, 40, 0)",
			    "dark": "rgba(43, 32, 40, 0)"
			  },
			  "--dsw-alias-border-inverted": {
			    "light": "rgba(43, 32, 40, 0)",
			    "dark": "rgba(43, 32, 40, 0)"
			  },
			  "--dsw-alias-border-l1": {
			    "light": "rgba(43, 32, 40, 0.05)",
			    "dark": "rgba(43, 32, 40, 0.05)"
			  },
			  "--dsw-alias-border-l2-darkmode-thin": {
			    "light": "rgba(43, 32, 40, 0.09)",
			    "dark": "rgba(43, 32, 40, 0.09)"
			  },
			  "--dsw-alias-border-l2": {
			    "light": "rgba(43, 32, 40, 0.09)",
			    "dark": "rgba(43, 32, 40, 0.09)"
			  },
			  "--dsw-alias-border-l3": {
			    "light": "rgba(43, 32, 40, 0.13)",
			    "dark": "rgba(43, 32, 40, 0.13)"
			  },
			  "--dsw-alias-border-l4": {
			    "light": "rgba(43, 32, 40, 0.18)",
			    "dark": "rgba(43, 32, 40, 0.18)"
			  },
			  "--dsw-alias-brand-primary-invert": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-brand-primary-new-colorprimary-new-color": {
			    "light": "#D1487C",
			    "dark": "#D1487C"
			  },
			  "--dsw-alias-brand-primary": {
			    "light": "#A81B45",
			    "dark": "#A81B45"
			  },
			  "--dsw-alias-brand-text": {
			    "light": "#B8336A",
			    "dark": "#B8336A"
			  },
			  "--dsw-alias-button-contrast-fill": {
			    "light": "#2E2129",
			    "dark": "#2E2129"
			  },
			  "--dsw-alias-button-elevated-fill": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-button-floating-fill": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-button-floating-hover": {
			    "light": "#FAF0F4",
			    "dark": "#FAF0F4"
			  },
			  "--dsw-alias-button-ghost-active-border": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-alias-button-ghost-active-fill": {
			    "light": "#FCE6EF",
			    "dark": "#FCE6EF"
			  },
			  "--dsw-alias-button-ghost-active-hover": {
			    "light": "#F9D8E6",
			    "dark": "#F9D8E6"
			  },
			  "--dsw-alias-button-info-fill": {
			    "light": "#A81B45",
			    "dark": "#A81B45"
			  },
			  "--dsw-alias-button-info-hover": {
			    "light": "#BC1E4D",
			    "dark": "#BC1E4D"
			  },
			  "--dsw-alias-button-primary-dimmed": {
			    "light": "#EFCCD8",
			    "dark": "#EFCCD8"
			  },
			  "--dsw-alias-button-primary-fill": {
			    "light": "#A81B45",
			    "dark": "#A81B45"
			  },
			  "--dsw-alias-button-primary-hover": {
			    "light": "#8C1238",
			    "dark": "#8C1238"
			  },
			  "--dsw-alias-button-tool-bar-fill-invisible": {
			    "light": "transparent",
			    "dark": "transparent"
			  },
			  "--dsw-alias-button-tool-bar-fill": {
			    "light": "#FAF0F4",
			    "dark": "#FAF0F4"
			  },
			  "--dsw-alias-button-tool-bar-hover": {
			    "light": "#F4E5EB",
			    "dark": "#F4E5EB"
			  },
			  "--dsw-alias-illustration-background": {
			    "light": "#FCF2F5",
			    "dark": "#FCF2F5"
			  },
			  "--dsw-alias-illustration-backing": {
			    "light": "#F6E4EB",
			    "dark": "#F6E4EB"
			  },
			  "--dsw-alias-illustration-detail": {
			    "light": "#F2749F",
			    "dark": "#F2749F"
			  },
			  "--dsw-alias-illustration-inset": {
			    "light": "#FFF8FA",
			    "dark": "#FFF8FA"
			  },
			  "--dsw-alias-illustration-shadow": {
			    "light": "rgba(43, 32, 40, 0.08)",
			    "dark": "rgba(43, 32, 40, 0.08)"
			  },
			  "--dsw-alias-illustration-surface": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-interactive-bg-active": {
			    "light": "#F5E6EC",
			    "dark": "#F5E6EC"
			  },
			  "--dsw-alias-interactive-bg-hover-accent": {
			    "light": "rgba(224, 87, 138, 0.08)",
			    "dark": "rgba(224, 87, 138, 0.08)"
			  },
			  "--dsw-alias-interactive-bg-hover-danger": {
			    "light": "rgba(196, 46, 78, 0.08)",
			    "dark": "rgba(196, 46, 78, 0.08)"
			  },
			  "--dsw-alias-interactive-bg-hover-solid": {
			    "light": "#F8EEF2",
			    "dark": "#F8EEF2"
			  },
			  "--dsw-alias-interactive-bg-hover": {
			    "light": "#FAF1F4",
			    "dark": "#FAF1F4"
			  },
			  "--dsw-alias-label-caption": {
			    "light": "#857480",
			    "dark": "#857480"
			  },
			  "--dsw-alias-label-deep-diving": {
			    "light": "#B0305F",
			    "dark": "#B0305F"
			  },
			  "--dsw-alias-label-deep-diving-shimmer": {
			    "light": "rgba(242, 116, 159, 0.6)",
			    "dark": "rgba(242, 116, 159, 0.6)"
			  },
			  "--dsw-alias-label-dimmed": {
			    "light": "#BBADB4",
			    "dark": "#BBADB4"
			  },
			  "--dsw-alias-label-primary-bluish": {
			    "light": "#3A2C34",
			    "dark": "#3A2C34"
			  },
			  "--dsw-alias-label-primary-dimmed": {
			    "light": "#BBADB4",
			    "dark": "#BBADB4"
			  },
			  "--dsw-alias-label-primary-foreground": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-label-primary-inverted": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-label-primary": {
			    "light": "#2B2028",
			    "dark": "#2B2028"
			  },
			  "--dsw-alias-label-secondary": {
			    "light": "#5E4D56",
			    "dark": "#5E4D56"
			  },
			  "--dsw-alias-label-shimmer": {
			    "light": "rgba(43, 32, 40, 0.3)",
			    "dark": "rgba(43, 32, 40, 0.3)"
			  },
			  "--dsw-alias-label-tertiary": {
			    "light": "#776670",
			    "dark": "#776670"
			  },
			  "--dsw-alias-menu-icon": {
			    "light": "#4B4346",
			    "dark": "#4B4346"
			  },
			  "--dsw-alias-link": {
			    "light": "#B0305F",
			    "dark": "#B0305F"
			  },
			  "--dsw-alias-markdown-citation": {
			    "light": "#B0305F",
			    "dark": "#B0305F"
			  },
			  "--dsw-alias-markdown-code-block-banner": {
			    "light": "#F7EDF1",
			    "dark": "#F7EDF1"
			  },
			  "--dsw-alias-markdown-code-block": {
			    "light": "#FCF7F9",
			    "dark": "#FCF7F9"
			  },
			  "--dsw-alias-markdown-code-segment-selected": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-markdown-code-segment-unselected": {
			    "light": "#F7F3F5",
			    "dark": "#F7F3F5"
			  },
			  "--dsw-alias-markdown-inline-code": {
			    "light": "#FBEFF3",
			    "dark": "#FBEFF3"
			  },
			  "--dsw-alias-markdown-placeholder": {
			    "light": "#BBADB4",
			    "dark": "#BBADB4"
			  },
			  "--dsw-alias-markdown-tag": {
			    "light": "#F8E6ED",
			    "dark": "#F8E6ED"
			  },
			  "--dsw-alias-scrollbar-bg-l1": {
			    "light": "#E6DEE1",
			    "dark": "#E6DEE1"
			  },
			  "--dsw-alias-scrollbar-bg-l2": {
			    "light": "#DED6D9",
			    "dark": "#DED6D9"
			  },
			  "--dsw-alias-scrollbar-hover-l1": {
			    "light": "#D5CBCF",
			    "dark": "#D5CBCF"
			  },
			  "--dsw-alias-scrollbar-hover-l2": {
			    "light": "#C8BEC2",
			    "dark": "#C8BEC2"
			  },
			  "--dsw-alias-state-business-primary": {
			    "light": "#C2416F",
			    "dark": "#C2416F"
			  },
			  "--dsw-alias-state-business-tertiary": {
			    "light": "#FBE1EB",
			    "dark": "#FBE1EB"
			  },
			  "--dsw-alias-code-diff-added": {
			    "light": "#F2ECEE",
			    "dark": "#F2ECEE"
			  },
			  "--dsw-alias-code-diff-deleted": {
			    "light": "#ECE5E7",
			    "dark": "#ECE5E7"
			  },
			  "--dsw-alias-file-diff-added-bg": {
			    "light": "#FAF7F8",
			    "dark": "#FAF7F8"
			  },
			  "--dsw-alias-file-diff-added-gutter": {
			    "light": "#F2ECEE",
			    "dark": "#F2ECEE"
			  },
			  "--dsw-alias-file-diff-added-marker": {
			    "light": "#2F9E7F",
			    "dark": "#2F9E7F"
			  },
			  "--dsw-alias-file-diff-deleted-bg": {
			    "light": "#F9F7F8",
			    "dark": "#F9F7F8"
			  },
			  "--dsw-alias-file-diff-deleted-gutter": {
			    "light": "#ECE5E7",
			    "dark": "#ECE5E7"
			  },
			  "--dsw-alias-file-diff-deleted-marker": {
			    "light": "#C42E4E",
			    "dark": "#C42E4E"
			  },
			  "--dsw-alias-state-done-primary": {
			    "light": "#7C5AC4",
			    "dark": "#7C5AC4"
			  },
			  "--dsw-alias-state-error-primary": {
			    "light": "#C42E4E",
			    "dark": "#C42E4E"
			  },
			  "--dsw-alias-state-error-secondary": {
			    "light": "#E56A7E",
			    "dark": "#E56A7E"
			  },
			  "--dsw-alias-state-idle-primary": {
			    "light": "#8C7C85",
			    "dark": "#8C7C85"
			  },
			  "--dsw-alias-state-success-primary": {
			    "light": "#2F9E7F",
			    "dark": "#2F9E7F"
			  },
			  "--dsw-alias-state-success-secondary": {
			    "light": "#57C9A6",
			    "dark": "#57C9A6"
			  },
			  "--dsw-alias-state-success-tertiary": {
			    "light": "#DDF4EC",
			    "dark": "#DDF4EC"
			  },
			  "--dsw-alias-state-warn-label": {
			    "light": "#8A5A12",
			    "dark": "#8A5A12"
			  },
			  "--dsw-alias-state-warn-primary": {
			    "light": "#B8791F",
			    "dark": "#B8791F"
			  },
			  "--dsw-alias-state-warn-secondary": {
			    "light": "#E5A94B",
			    "dark": "#E5A94B"
			  },
			  "--dsw-alias-state-warn-tertiary": {
			    "light": "#FBEBD2",
			    "dark": "#FBEBD2"
			  },
			  "--dsw-alias-switch-thumb": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-toast-bg": {
			    "light": "#2E2129",
			    "dark": "#2E2129"
			  },
			  "--dsw-alias-toast-label": {
			    "light": "#FCF5F8",
			    "dark": "#FCF5F8"
			  },
			  "--dsw-alias-tooltip-bg": {
			    "light": "#2E2129",
			    "dark": "#2E2129"
			  },
			  "--dsw-alias-tooltip-key-bg": {
			    "light": "rgba(255, 255, 255, 0.16)",
			    "dark": "rgba(255, 255, 255, 0.16)"
			  },
			  "--dsw-alias-turn-trigger-bg": {
			    "light": "#F9F6F7",
			    "dark": "#F9F6F7"
			  },
			  "--dsw-alias-turn-trigger-bg-hover": {
			    "light": "#F4EEF0",
			    "dark": "#F4EEF0"
			  },
			  "--dsw-specific-bubble-highlight": {
			    "light": "#F8DCE7",
			    "dark": "#F8DCE7"
			  },
			  "--dsw-specific-bubble": {
			    "light": "#FCE9F0",
			    "dark": "#FCE9F0"
			  },
			  "--dsw-specific-input-major": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-specific-login-input": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-menu-surface-fill": {
			    "light": "rgba(252, 251, 252, 0.88)",
			    "dark": "rgba(252, 251, 252, 0.88)"
			  },
			  "--dsw-alias-menu-group-header-fill": {
			    "light": "rgba(251, 248, 249, 0.94)",
			    "dark": "rgba(251, 248, 249, 0.94)"
			  },
			  "--dsw-specific-menu": {
			    "light": "rgba(252, 251, 252, 0.88)",
			    "dark": "rgba(252, 251, 252, 0.88)"
			  },
			  "--dsw-specific-selector": {
			    "light": "#F8F3F5",
			    "dark": "#F8F3F5"
			  },
			  "--dsw-specific-sidebar-fill": {
			    "light": "#FCF5F8",
			    "dark": "#FCF5F8"
			  },
			  "--dsw-specific-sidebar-nav-item-active-accent": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-specific-sidebar-nav-item-active": {
			    "light": "#FBE4ED",
			    "dark": "#FBE4ED"
			  },
			  "--dsw-specific-tip": {
			    "light": "#FDF3F6",
			    "dark": "#FDF3F6"
			  },
			  "--dsw-focus-ring-color": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-alias-bg-mask-1": {
			    "light": "rgba(26, 18, 22, 0.32)",
			    "dark": "rgba(26, 18, 22, 0.32)"
			  },
			  "--dsw-alias-bg-mask-2": {
			    "light": "rgba(26, 18, 22, 0.16)",
			    "dark": "rgba(26, 18, 22, 0.16)"
			  },
			  "--dsw-alias-bg-mask-3": {
			    "light": "rgba(26, 18, 22, 0.5)",
			    "dark": "rgba(26, 18, 22, 0.5)"
			  },
			  "--dsw-alias-bg-mask-drop": {
			    "light": "rgba(252, 250, 251, 0.74)",
			    "dark": "rgba(252, 250, 251, 0.74)"
			  },
			  "--dsw-alias-bg-mask-photo": {
			    "light": "rgba(16, 14, 20, 0.9)",
			    "dark": "rgba(16, 14, 20, 0.9)"
			  },
			  "--dsw-alias-border-selected": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-alias-card-fill": {
			    "light": "#FAF7F8",
			    "dark": "#FAF7F8"
			  },
			  "--dsw-alias-card-fill-hover": {
			    "light": "#F5F0F2",
			    "dark": "#F5F0F2"
			  },
			  "--dsw-alias-card-tile-fill": {
			    "light": "color-mix(in srgb, #FFFFFF 62%, transparent)",
			    "dark": "color-mix(in srgb, #FFFFFF 62%, transparent)"
			  },
			  "--dsw-alias-label-on-color": {
			    "light": "#FFFFFF",
			    "dark": "#FFFFFF"
			  },
			  "--dsw-alias-chart-messages": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-alias-chart-tools": {
			    "light": "#A81B45",
			    "dark": "#A81B45"
			  },
			  "--dsw-alias-chart-system": {
			    "light": "#BBADB4",
			    "dark": "#BBADB4"
			  },
			  "--dsw-alias-hovercard-bg": {
			    "light": "#2E2129",
			    "dark": "#2E2129"
			  },
			  "--dsw-alias-hovercard-label-primary": {
			    "light": "#FCF5F8",
			    "dark": "#FCF5F8"
			  },
			  "--dsw-alias-hovercard-label-secondary": {
			    "light": "rgba(252, 245, 248, 0.74)",
			    "dark": "rgba(252, 245, 248, 0.74)"
			  },
			  "--dsw-alias-hovercard-label-tertiary": {
			    "light": "rgba(249, 246, 247, 0.56)",
			    "dark": "rgba(249, 246, 247, 0.56)"
			  },
			  "--dsw-alias-hovercard-state-done": {
			    "light": "#8FDCC5",
			    "dark": "#8FDCC5"
			  },
			  "--dsw-alias-hovercard-state-error": {
			    "light": "#FF9DB3",
			    "dark": "#FF9DB3"
			  },
			  "--dsw-alias-tooltip-label": {
			    "light": "#FCF5F8",
			    "dark": "#FCF5F8"
			  },
			  "--dsw-alias-toast-action": {
			    "light": "#FF9DBD",
			    "dark": "#FF9DBD"
			  },
			  "--dsw-alias-json-tree-hover": {
			    "light": "rgba(43, 32, 40, 0.04)",
			    "dark": "rgba(43, 32, 40, 0.04)"
			  },
			  "--dsw-alias-json-tree-icon": {
			    "light": "#8C7C85",
			    "dark": "#8C7C85"
			  },
			  "--dsw-alias-json-tree-keyword": {
			    "light": "#B5245A",
			    "dark": "#B5245A"
			  },
			  "--dsw-alias-json-tree-number": {
			    "light": "#0E7C91",
			    "dark": "#0E7C91"
			  },
			  "--dsw-alias-json-tree-property": {
			    "light": "#8E3466",
			    "dark": "#8E3466"
			  },
			  "--dsw-alias-json-tree-punctuation": {
			    "light": "#4E3F47",
			    "dark": "#4E3F47"
			  },
			  "--dsw-alias-json-tree-string": {
			    "light": "#2F8F7A",
			    "dark": "#2F8F7A"
			  },
			  "--dsw-alias-trajectory-accent": {
			    "light": "#C2416F",
			    "dark": "#C2416F"
			  },
			  "--dsw-specific-file-upload-track": {
			    "light": "rgba(43, 32, 40, 0.08)",
			    "dark": "rgba(43, 32, 40, 0.08)"
			  },
			  "--dsw-specific-guide-hero": {
			    "light": "#FCEFF4",
			    "dark": "#FCEFF4"
			  },
			  "--dsw-specific-sidebar-right-flash": {
			    "light": "#E0578A",
			    "dark": "#E0578A"
			  },
			  "--dsw-specific-sidebar-glass-fill": {
			    "light": "rgba(252, 250, 251, 0.55)",
			    "dark": "rgba(252, 250, 251, 0.55)"
			  },
			  "--dsw-specific-sidebar-glass-hover": {
			    "light": "rgba(255, 255, 255, 0.4)",
			    "dark": "rgba(255, 255, 255, 0.4)"
			  },
			  "--dsw-specific-sidebar-glass-collapsed-fill": {
			    "light": "transparent",
			    "dark": "transparent"
			  },
			  "--dsw-specific-sidebar-glass-collapsed-hover": {
			    "light": "rgba(242, 116, 159, 0.1)",
			    "dark": "rgba(242, 116, 159, 0.1)"
			  },
			  "--dsw-specific-sidebar-tint": {
			    "light": "color-mix(in srgb, #F8F4F6 40%, transparent)",
			    "dark": "color-mix(in srgb, #F8F4F6 40%, transparent)"
			  },
			  "--dsw-specific-sidebar-wash-top": {
			    "light": "rgba(242, 116, 159, 0.10)",
			    "dark": "rgba(242, 116, 159, 0.10)"
			  },
			  "--dsw-specific-sidebar-wash-top-clear": {
			    "light": "rgba(242, 116, 159, 0)",
			    "dark": "rgba(242, 116, 159, 0)"
			  },
			  "--dsw-specific-sidebar-wash-bottom": {
			    "light": "rgba(168, 27, 69, 0.06)",
			    "dark": "rgba(168, 27, 69, 0.06)"
			  },
			  "--dsw-specific-sidebar-wash-bottom-clear": {
			    "light": "rgba(168, 27, 69, 0)",
			    "dark": "rgba(168, 27, 69, 0)"
			  }
			};

		/** 开屏主视觉（data URI，四边已虚化），由 build_client.py 从 assets/splash.webp 注入。 */
		const SPLASH_URI = "data:image/webp;base64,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";

		/** 开屏字标：带翅膀的艺术字（玫瑰油墨版，来自截图重建）。 */
		const WORDMARK_URI = "data:image/webp;base64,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";

		/** 开屏英文手写签名。 */
		const SIGN_URI = "data:image/webp;base64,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";

		/** 品牌标（风铃徽记满墨版，矢量），由 build_client.py 从 assets/crest-mark.svg 注入。侧栏和新对话页共用。 */
		const BRAND_ICON = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii03MCAtNzAgMTQwIDE0MCIgd2lkdGg9IjE0MCIgaGVpZ2h0PSIxNDAiPgogIDx0aXRsZT7po47loIcgwrcg5aSp56m656Wt5Y+4IGJyYW5kIG1hcms8L3RpdGxlPgogIDxnIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICA8cGF0aCBmaWxsPSIjRjdDM0Q2IiBkPSJNLTAuMSAtMzguNjggTDAuMDggLTM4LjcgTDYuNjEgLTMyLjIyIEw0LjggLTI5LjUyIEw0LjMzIC0yNC43MSBMNi42OCAtMjQuMDIgQzcuMzMgLTIzLjggNy42NiAtMjMuNjUgOC4xOSAtMjMuNCBDOC43MSAtMjMuMTQgOS4yOSAtMjIuODMgOS44NCAtMjIuNDggQzEwLjM5IC0yMi4xMyAxMC45NyAtMjEuNzEgMTEuNDkgLTIxLjMgQzEyLjAyIC0yMC44OCAxMi40NCAtMjAuNTIgMTIuOTkgLTE5Ljk4IEMxMy41NSAtMTkuNDUgMTQuMTUgLTE4Ljg3IDE0LjgzIC0xOC4xIEMxNS41MSAtMTcuMzQgMTYuMDkgLTE2LjY1IDE3LjA4IC0xNS40IEMxOC4wNyAtMTQuMTUgMTkuODkgLTExLjY5IDIwLjc3IC0xMC41OSBDMjEuNjQgLTkuNSAyMS44MiAtOS4zNCAyMi4zMSAtOC44MyBDMjIuNzkgLTguMzIgMjMuMTEgLTcuOTkgMjMuNjYgLTcuNTMgQzI0LjIxIC03LjA2IDI0Ljk5IC02LjQ2IDI1LjYxIC02LjA0IEMyNi4yNCAtNS42MSAyNi44NCAtNS4yNyAyNy40MSAtNC45NyBDMjcuOTkgLTQuNjcgMjguMzUgLTQuNDkgMjkuMDcgLTQuMjMgTDMxLjcgLTMuMzggTDMwLjMgLTEuMjggQzI5LjgyIC0wLjYzIDI5LjI4IDAgMjguOCAwLjUzIEMyOC4zMiAxLjA1IDI4IDEuMzkgMjcuNDEgMS45IEMyNi44MyAyLjQgMjYuMDkgMy4wNCAyNS4zMSAzLjU3IEMyNC41NCA0LjEgMjMuNjYgNC42MyAyMi43NiA1LjA5IEMyMS44NiA1LjU0IDIwLjg4IDUuOTUgMTkuOSA2LjMgQzE4LjkzIDYuNjUgMTguMDggNi45IDE2LjkgNy4xOCBDMTUuNzIgNy40NSAxNS42NSA1LjkyIDEyLjg0IDcuOTUgTDAuMDggMTkuMzggTC0wLjA4IDE5LjM4IEwtMTIuODQgNy45NSBDLTE1LjY1IDUuOTIgLTE1LjcyIDcuNDUgLTE2LjkgNy4xOCBDLTE4LjA4IDYuOSAtMTguOTMgNi42NSAtMTkuOSA2LjMgQy0yMC44OCA1Ljk1IC0yMS44NiA1LjU0IC0yMi43NiA1LjA5IEMtMjMuNjYgNC42MyAtMjQuNTQgNC4xIC0yNS4zMSAzLjU3IEMtMjYuMDkgMy4wNCAtMjYuODMgMi40IC0yNy40MSAxLjkgQy0yOCAxLjM5IC0yOC4zMiAxLjA1IC0yOC44IDAuNTMgQy0yOS4yOCAwIC0yOS44MiAtMC42MyAtMzAuMyAtMS4yOCBMLTMxLjcgLTMuMzggTC0yOS4wNyAtNC4yMyBDLTI4LjM1IC00LjQ5IC0yNy45OSAtNC42NyAtMjcuNDEgLTQuOTcgQy0yNi44NCAtNS4yNyAtMjYuMjQgLTUuNjEgLTI1LjYxIC02LjA0IEMtMjQuOTkgLTYuNDYgLTI0LjIxIC03LjA2IC0yMy42NiAtNy41MyBDLTIzLjExIC03Ljk5IC0yMi43OSAtOC4zMiAtMjIuMzEgLTguODMgQy0yMS44MiAtOS4zNCAtMjEuNjQgLTkuNSAtMjAuNzcgLTEwLjU5IEMtMTkuODkgLTExLjY5IC0xOC4wNyAtMTQuMTUgLTE3LjA4IC0xNS40IEMtMTYuMDkgLTE2LjY1IC0xNS41MSAtMTcuMzQgLTE0LjgzIC0xOC4xIEMtMTQuMTUgLTE4Ljg3IC0xMy41NSAtMTkuNDUgLTEyLjk5IC0xOS45OCBDLTEyLjQ0IC0yMC41MiAtMTIuMDIgLTIwLjg4IC0xMS40OSAtMjEuMyBDLTEwLjk3IC0yMS43MSAtMTAuMzkgLTIyLjEzIC05Ljg0IC0yMi40OCBDLTkuMjkgLTIyLjgzIC04LjcxIC0yMy4xNCAtOC4xOSAtMjMuNCBDLTcuNjYgLTIzLjY1IC03LjMzIC0yMy44IC02LjY4IC0yNC4wMiBMLTQuMzMgLTI0LjcxIEwtNC44IC0yOS41MiBMLTYuNjEgLTMyLjIyIEwtMC4xIC0zOC42OFogTTM3Ljc4IC0zMy43MiBDMzguNjMgLTMzLjc4IDM5LjE4IC0zMy44MiA0MC4xOCAtMzMuODMgQzQxLjE4IC0zMy44MyA0Mi42NiAtMzMuODMgNDMuNzkgLTMzLjc3IEM0NC45MSAtMzMuNyA0Ni4yOCAtMzMuNTQgNDYuOTQgLTMzLjQ2IEw0Ny43NSAtMzMuMjcgTDQ4IC0yMy4zNiBDNDcuOTkgLTIxLjIzIDQ3Ljg3IC0yMS40NiA0Ny43MyAtMjAuNSBDNDcuNTkgLTE5LjU1IDQ3LjM5IC0xOC41OCA0Ny4xNCAtMTcuNjUgQzQ2LjkgLTE2LjcyIDQ2LjY1IC0xNS45IDQ2LjI1IC0xNC45NSBDNDUuODUgLTE0IDQ1LjMzIC0xMi45MiA0NC43NCAtMTEuOTQgQzQ0LjE2IC0xMC45NyA0My40NyAtOS45OSA0Mi43NiAtOS4wOSBMNDAuNTIgLTYuNTMgTDQxLjA4IC0zLjUzIEM0MS4zMyAtMi42IDQxLjc0IC0xLjg1IDQyLjAzIC0wLjk4IEM0Mi4zMiAtMC4xIDQyLjYgMC45MyA0Mi44MSAxLjczIEM0My4wMSAyLjUzIDQzLjEyIDMuMDggNDMuMjQgMy44MyBDNDMuMzYgNC41OCA0My40OCA1LjMxIDQzLjU0IDYuMjMgQzQzLjYxIDcuMTYgNDMuNjYgOC4zNiA0My42NCA5LjM5IEM0My42MSAxMC40MiA0My41MSAxMS40NyA0My4zOSAxMi4zOSBDNDMuMjcgMTMuMzIgNDMuMTQgMTQuMDggNDIuOTMgMTQuOTUgTDQyLjE0IDE3LjU5IEw0MC4wMyAxNy42OCBDMzkuMjEgMTcuNjUgMzguMDggMTcuNTQgMzcuMTggMTcuMzkgQzM2LjI4IDE3LjI0IDM1LjUzIDE3LjA3IDM0LjYyIDE2Ljc5IEMzMy43MiAxNi41MiAzMi42IDE2LjA5IDMxLjc3IDE1LjczIEMzMC45NCAxNS4zOCAzMC40NCAxNS4xMiAyOS42NyAxNC42NyBDMjguODkgMTQuMjIgMjcuOTIgMTMuNjEgMjcuMTEgMTMuMDQgQzI2LjMxIDEyLjQ3IDI1LjU2IDExLjg2IDI0Ljg2IDExLjI1IEwyMi45NSA5LjM5IEwyNS42MSA3LjkzIEMyNi40MSA3LjQzIDI3LjA4IDYuOTQgMjcuNzIgNi40MyBDMjguMzUgNS45MiAyOC44OSA1LjQyIDI5LjQgNC44OCBDMjkuOTEgNC4zNSAzMC4zIDMuOTEgMzAuNzggMy4yMyBDMzEuMjYgMi41NSAzMS44NSAxLjY1IDMyLjMgMC44MyBDMzIuNzQgMCAzMy4xNiAtMC43MyAzMy40NiAtMS43MyBMMzQuMDggLTUuMTggTDMzLjg3IC01LjM5IEMzMy4yMSAtNS43NCAzMS4zNSAtNi41NyAzMC4xMiAtNy4yNiBDMjguODkgLTcuOTQgMjcuNTEgLTguODIgMjYuNTEgLTkuNSBDMjUuNTEgLTEwLjE3IDI0Ljk5IC0xMC41NyAyNC4xMSAtMTEuMyBDMjMuMjMgLTEyLjAyIDIyLjExIC0xMy4wMSAyMS4yNiAtMTMuODQgQzIwLjQgLTE0LjY4IDE5LjcxIC0xNS40NCAxOC45NyAtMTYuMyBDMTguMjQgLTE3LjE2IDE3LjU0IC0xOC4wNSAxNi44NiAtMTkgQzE2LjE4IC0xOS45NSAxNS41MyAtMjAuOTMgMTQuOSAtMjIuMDEgTDEzLjA4IC0yNS40NiBMMTYuMyAtMjcuMjYgQzE3LjQxIC0yNy44NSAxOC4zIC0yOC4zMiAxOS43NSAtMjguOTUgQzIxLjIxIC0yOS41OSAyMy41NiAtMzAuNTMgMjUuMDEgLTMxLjA2IEMyNi40NiAtMzEuNTkgMjcuMzYgLTMxLjgzIDI4LjQ3IC0zMi4xMyBDMjkuNTcgLTMyLjQzIDMwLjUyIC0zMi42NiAzMS42MiAtMzIuODggQzMyLjcyIC0zMy4xIDM0LjA1IC0zMy4zMiAzNS4wOCAtMzMuNDYgQzM2LjEgLTMzLjYgMzYuOTMgLTMzLjY2IDM3Ljc4IC0zMy43MlogTS00NC4yOCAtMzMuNzIgQy00My4xNSAtMzMuNzggLTQxLjQ5IC0zMy44NSAtNDAuMTggLTMzLjgzIEMtMzguODcgLTMzLjgxIC0zNy43NSAtMzMuNzUgLTM2LjQzIC0zMy42MiBDLTM1LjEgLTMzLjQ4IC0zMy41NSAtMzMuMjUgLTMyLjIyIC0zMyBDLTMwLjg5IC0zMi43NiAtMjkuNjcgLTMyLjQ1IC0yOC40NyAtMzIuMTMgQy0yNy4yNiAtMzEuODEgLTI2LjI0IC0zMS40OSAtMjUuMDEgLTMxLjA2IEMtMjMuNzggLTMwLjYzIC0yMi41NiAtMzAuMTggLTIxLjExIC0yOS41NSBDLTE5LjY1IC0yOC45MiAtMTcuNjQgLTI3Ljk1IC0xNi4zIC0yNy4yNiBMLTEzLjA4IC0yNS40NiBMLTE0LjkgLTIyLjAxIEMtMTUuNTMgLTIwLjkzIC0xNi4xOCAtMTkuOTUgLTE2Ljg2IC0xOSBDLTE3LjU0IC0xOC4wNSAtMTguMjQgLTE3LjE2IC0xOC45NyAtMTYuMyBDLTE5LjcxIC0xNS40NCAtMjAuNCAtMTQuNjggLTIxLjI2IC0xMy44NCBDLTIyLjExIC0xMy4wMSAtMjMuMjMgLTEyLjAyIC0yNC4xMSAtMTEuMyBDLTI0Ljk5IC0xMC41NyAtMjUuNTEgLTEwLjE3IC0yNi41MSAtOS41IEMtMjcuNTEgLTguODIgLTI4Ljg5IC03Ljk0IC0zMC4xMiAtNy4yNiBDLTMxLjM1IC02LjU3IC0zMy4yMSAtNS43NCAtMzMuODcgLTUuMzkgTC0zNC4wOCAtNS4xOCBMLTMzLjQ2IC0xLjczIEMtMzMuMTYgLTAuNzMgLTMyLjc0IDAgLTMyLjMgMC44MyBDLTMxLjg1IDEuNjUgLTMxLjI2IDIuNTUgLTMwLjc4IDMuMjMgQy0zMC4zIDMuOTEgLTI5LjkxIDQuMzUgLTI5LjQgNC44OCBDLTI4Ljg5IDUuNDIgLTI4LjM1IDUuOTIgLTI3LjcyIDYuNDMgQy0yNy4wOCA2Ljk0IC0yNi40MSA3LjQzIC0yNS42MSA3LjkzIEwtMjIuOTUgOS4zOSBMLTI1LjkxIDEyLjEzIEMtMjYuNzEgMTIuODEgLTI3LjA0IDEzLjAxIC0yNy43MiAxMy40NiBDLTI4LjM5IDEzLjkxIC0yOS4yOSAxNC40NiAtMjkuOTcgMTQuODQgQy0zMC42NCAxNS4yMiAtMzEuMDcgMTUuNDMgLTMxLjc3IDE1LjczIEMtMzIuNDcgMTYuMDMgLTMzLjQgMTYuNCAtMzQuMTcgMTYuNjUgQy0zNC45NSAxNi45IC0zNS43NSAxNy4xIC0zNi40MyAxNy4yNSBDLTM3LjEgMTcuNCAtMzcuNjMgMTcuNDcgLTM4LjIzIDE3LjU0IEMtMzguODMgMTcuNjEgLTM5LjM4IDE3LjY3IC00MC4wMyAxNy42OCBMLTQyLjE0IDE3LjU5IEwtNDIuNzkgMTUuNTUgQy00Mi45NyAxNC44NiAtNDMuMTEgMTQuMjIgLTQzLjI0IDEzLjQ0IEMtNDMuMzYgMTIuNjcgLTQzLjQ5IDExLjc5IC00My41NiAxMC44OSBDLTQzLjYyIDkuOTkgLTQzLjY0IDguODYgLTQzLjY0IDguMDQgQy00My42MyA3LjIxIC00My42NyA3LjAxIC00My41MiA1LjkzIEMtNDMuMzggNC44NiAtNDMuMDIgMi43MyAtNDIuNzcgMS41OCBDLTQyLjUyIDAuNDMgLTQyLjMxIC0wLjEzIC00Mi4wMyAtMC45OCBDLTQxLjc1IC0xLjgzIC00MS4zMyAtMi42IC00MS4wOCAtMy41MyBMLTQwLjUyIC02LjUzIEwtNDIuMDIgLTguMTkgQy00Mi41NCAtOC44MSAtNDMuMDYgLTkuMzkgLTQzLjY3IC0xMC4yOSBDLTQ0LjI3IC0xMS4xOSAtNDUuMDkgLTEyLjQ3IC00NS42NCAtMTMuNTkgQy00Ni4xOSAtMTQuNzIgLTQ2LjY2IC0xNi4wNSAtNDYuOTggLTE3LjA1IEMtNDcuMzEgLTE4LjA1IC00Ny40NCAtMTguODMgLTQ3LjU5IC0xOS42IEMtNDcuNzQgLTIwLjM4IC00Ny44MSAtMjEuMDggLTQ3Ljg4IC0yMS43MSBDLTQ3Ljk1IC0yMi4zMyAtNDguMDIgLTIxLjQzIC00OCAtMjMuMzYgTC00Ny43NSAtMzMuMjcgTC00Ni45NCAtMzMuNDYgQy00Ni4zNiAtMzMuNTQgLTQ1LjQgLTMzLjY2IC00NC4yOCAtMzMuNzJaIE0xNy45NiAxMC44OSBMMTguMSAxMC43OSBMMTguMzIgMTAuODkgTDM5LjQ0IDQ5Ljk1IEwzOS4xMyA1MC4wNyBMMjEuNzEgNDkuNDcgTDExLjY0IDYxLjE4IEwxMS40NiA2MC43NiBMNC4zNCAyMC44MSBMMTcuOTYgMTAuODlaIE0tMTguMzIgMTAuODkgTC0xOC4xIDEwLjc5IEwtMTcuOCAxMSBMLTQuMzQgMjAuODEgTC0xMS40NiA2MC43NiBMLTExLjY0IDYxLjE4IEwtMjEuNzEgNDkuNDcgTC0zOS4xMyA1MC4wNyBMLTM5LjQ0IDQ5Ljk1IEwtMTguMzIgMTAuODlaIE0tMy45MyAtNjEuMDYgQy0zLjQzIC02MS4xNyAtNC4xNyAtNjEuMTQgLTIuOTMgLTYxLjE1IEMtMS42OSAtNjEuMTYgMi4yIC02MS4xOCAzLjUzIC02MS4xMiBDNC44NiAtNjEuMDcgNC40NiAtNjAuOTkgNS4wMyAtNjAuODIgQzUuNjEgLTYwLjY0IDYuMzMgLTYwLjM2IDYuOTkgLTYwLjA1IEM3LjY0IC01OS43NSA4LjE2IC01OS40NyA4Ljk0IC01OC45OSBDOS43MSAtNTguNTIgMTAuOTggLTU3LjY0IDExLjY0IC01Ny4xOSBDMTIuMyAtNTYuNzMgMTIuNTQgLTU2LjU3IDEyLjg5IC01Ni4yNiBDMTMuMjQgLTU1Ljk0IDEyLjggLTU1LjczIDEzLjc0IC01NS4yOCBDMTQuNjkgLTU0Ljg0IDE3LjAyIC01NC4xNyAxOC41NSAtNTMuNTkgQzIwLjA4IC01MyAyMS40MSAtNTIuNDYgMjIuOTEgLTUxLjc5IEMyNC40MSAtNTEuMTEgMjYuMjEgLTUwLjIzIDI3LjU2IC00OS41MyBDMjguOTIgLTQ4LjgyIDI5Ljk3IC00OC4yIDMxLjAyIC00Ny41NyBDMzIuMDcgLTQ2Ljk0IDMyLjg3IC00Ni40MyAzMy44NyAtNDUuNzYgQzM0Ljg4IC00NS4wOSAzNS44OCAtNDQuNCAzNy4wMyAtNDMuNTMgQzM4LjE4IC00Mi42NiAzOS43MSAtNDEuNDMgNDAuNzggLTQwLjUyIEw0My40NiAtMzguMDggTDM2LjU4IC0zOC4wMyBMMzIuMzcgLTQxLjI3IEMzMC44NCAtNDIuMzIgMjguODkgLTQzLjQ2IDI3LjQxIC00NC4yOSBDMjUuOTQgLTQ1LjExIDI0LjY2IC00NS43IDIzLjUxIC00Ni4yNCBDMjIuMzYgLTQ2Ljc5IDIyLjE4IC00Ni45MiAyMC41IC00Ny41OCBDMTguODMgLTQ4LjI0IDE0LjY1IC00OS43OSAxMy40NCAtNTAuMjMgTDEzLjI5IC01MC4yMiBMMTIuNDUgLTQ4LjkgQzEyLjEgLTQ4LjQzIDExLjYzIC00Ny44NiAxMS4xOSAtNDcuNDEgQzEwLjc2IC00Ni45NSAxMC4yNiAtNDYuNSA5Ljg0IC00Ni4xNyBDOS40MSAtNDUuODQgOS4xNCAtNDUuNjYgOC42NCAtNDUuNDEgQzguMTQgLTQ1LjE2IDcuNDEgLTQ0Ljg1IDYuODMgLTQ0LjY1IEM2LjI2IC00NC40NCA1Ljg2IC00NC4zMiA1LjE4IC00NC4xNyBDNC41MSAtNDQuMDIgMy41MyAtNDMuODQgMi43OCAtNDMuNzUgQzIuMDMgLTQzLjY1IDEuMzMgLTQzLjYxIDAuNjggLTQzLjU5IEMwLjAzIC00My41NyAtMC4zOCAtNDMuNTYgLTEuMTMgLTQzLjYxIEMtMS44OCAtNDMuNjYgLTIuOTUgLTQzLjc1IC0zLjgzIC00My44OSBDLTQuNzEgLTQ0LjA0IC01LjYzIC00NC4yNyAtNi4zOCAtNDQuNSBDLTcuMTQgLTQ0LjcyIC03Ljg0IC00NS4wNCAtOC4zNCAtNDUuMjYgQy04Ljg0IC00NS40OCAtOC45OSAtNDUuNTYgLTkuMzkgLTQ1Ljg0IEMtOS43OSAtNDYuMTIgLTEwLjI5IC00Ni41MyAtMTAuNzIgLTQ2Ljk0IEMtMTEuMTYgLTQ3LjM1IC0xMS41NiAtNDcuNzUgLTExLjk5IC00OC4yOSBMLTEzLjI5IC01MC4yMiBMLTEzLjQ0IC01MC4yMyBDLTE0LjY1IC00OS43OSAtMTguODMgLTQ4LjI0IC0yMC41IC00Ny41OCBDLTIyLjE4IC00Ni45MiAtMjIuMzYgLTQ2Ljc5IC0yMy41MSAtNDYuMjQgQy0yNC42NiAtNDUuNyAtMjUuOTQgLTQ1LjExIC0yNy40MSAtNDQuMjkgQy0yOC44OSAtNDMuNDYgLTMwLjg0IC00Mi4zMiAtMzIuMzcgLTQxLjI3IEwtMzYuNTggLTM4LjAzIEwtNDMuMzQgLTM4LjAxIEwtNDMuNDYgLTM4LjA4IEwtNDMuMzUgLTM4LjIzIEMtNDMuMDggLTM4LjQ4IC00Mi43OSAtMzguNzkgLTQxLjg0IC0zOS42IEMtNDAuODggLTQwLjQxIC0zOC45NiAtNDIuMDQgLTM3LjYzIC00My4wNyBDLTM2LjMgLTQ0LjEgLTM1LjEgLTQ0Ljk0IC0zMy44NyAtNDUuNzYgQy0zMi42NSAtNDYuNTggLTMxLjQ3IC00Ny4zMSAtMzAuMjcgLTQ4LjAyIEMtMjkuMDcgLTQ4LjcyIC0yNy44OSAtNDkuMzcgLTI2LjY2IC00OS45OSBDLTI1LjQ0IC01MC42MiAtMjQuMjYgLTUxLjE5IC0yMi45MSAtNTEuNzkgQy0yMS41NiAtNTIuMzggLTIwLjA4IC01MyAtMTguNTUgLTUzLjU5IEMtMTcuMDIgLTU0LjE3IC0xNC43IC01NC44MyAtMTMuNzQgLTU1LjI4IEMtMTIuNzkgLTU1Ljc0IC0xMy42NCAtNTUuNjggLTEyLjg0IC01Ni4zIEMtMTIuMDQgLTU2LjkyIC0xMC4wOSAtNTguMjkgLTguOTQgLTU4Ljk5IEMtNy43OSAtNTkuNyAtNi43NyAtNjAuMTYgLTUuOTMgLTYwLjUxIEMtNS4xIC02MC44NSAtNC40MyAtNjAuOTYgLTMuOTMgLTYxLjA2WiBNNTIgLTIyLjE2IEw1Mi4wNSAtMjIuMjQgTDUyLjI3IC0yMS44NiBDNTIuNiAtMjEuMTcgNTMuNTIgLTE5LjM1IDU0LjA0IC0xOC4xIEM1NC41NiAtMTYuODUgNTUuMSAtMTUuMyA1NS40IC0xNC4zNSBDNTUuNyAtMTMuMzkgNTUuNzMgLTEyLjk5IDU1LjgzIC0xMi4zOSBDNTUuOTIgLTExLjc5IDU1Ljk3IC0xMS4yNCA1NiAtMTAuNzQgQzU2LjAzIC0xMC4yNCA1Ni4wNCAtOS45NCA1NiAtOS4zOSBMNTUuNzUgLTcuNDQgTDU3LjE2IC02LjQ2IEM1Ny42MiAtNi4wNCA1Ny42MiAtNi4yNyA1OC41NCAtNC44OCBDNTkuNDYgLTMuNDkgNjEuNzYgMC40OCA2Mi42OSAxLjg4IEM2My42MSAzLjI4IDYzLjY1IDMuMSA2NC4wOCAzLjUzIEM2NC41MSAzLjk2IDY0Ljg3IDQuMiA2NS4yNyA0LjQ2IEM2NS42NyA0LjcyIDY2LjA1IDQuOSA2Ni40NyA1LjA4IEM2Ni45IDUuMjUgNjcuMzcgNS40IDY3LjgyIDUuNTIgTDY5LjE2IDUuNzggTDY1LjcyIDguMjIgTDYyLjA2IDUuNjMgTDYxLjQgNy44OSBDNjEuMSA4LjU5IDYwLjcgOS4xOSA2MC4yMiA5Ljg0IEM1OS43NCAxMC40OSA1OS40OCAxMC43OCA1OC41MiAxMS43OSBMNTQuNDUgMTUuOTIgTDUxLjQgMTEuMzQgQzUwLjY2IDEwLjEzIDUwLjM0IDkuMzQgNTAuMDQgOC42NCBDNDkuNzQgNy45NCA0OS43NiA4LjA2IDQ5LjYgNy4xNCBDNDkuNDUgNi4yMSA0OS4zNCA0LjUxIDQ5LjA5IDMuMDggQzQ4Ljg0IDEuNjUgNDguMjQgLTAuNCA0OC4xIC0xLjQzIEM0Ny45NiAtMi40NSA0OC4xNyAtMi42NSA0OC4yNSAtMy4wOCBDNDguMzMgLTMuNTEgNDguNDQgLTMuNjggNDguNTkgLTMuOTggQzQ4Ljc0IC00LjI4IDQ4LjgxIC00LjUgNDkuMTQgLTQuODggQzQ5LjQ2IC01LjI2IDQ5LjkyIC01LjggNTAuNTUgLTYuMjUgTDUyLjg4IC03LjU5IEw1Mi4zMSAtOC42NCBDNTIuMTMgLTkuMDEgNTEuOTcgLTkuNDQgNTEuODQgLTkuODQgQzUxLjcyIC0xMC4yNCA1MS42MyAtMTAuNjIgNTEuNTYgLTExLjA0IEM1MS40OSAtMTEuNDcgNTEuNDIgLTExLjc5IDUxLjQyIC0xMi4zOSBDNTEuNDIgLTEyLjk5IDUxLjQ0IC0xMy41OSA1MS41NSAtMTQuNjUgQzUxLjY3IC0xNS43IDUyLjAxIC0xNy43NSA1Mi4xMSAtMTguNyBDNTIuMjEgLTE5LjY1IDUyLjE3IC0xOS43OCA1Mi4xNSAtMjAuMzUgQzUyLjEzIC0yMC45MyA1Mi4wMiAtMjEuODQgNTIgLTIyLjE2WiBNLTUyLjEgLTIyLjE2IEwtNTIuMDUgLTIyLjI0IEwtNTIgLTIyLjAxIEMtNTIuMDIgLTIxLjY5IC01Mi4xMyAtMjAuOTEgLTUyLjE1IC0yMC4zNSBDLTUyLjE3IC0xOS44IC01Mi4yMSAtMTkuNjUgLTUyLjExIC0xOC43IEMtNTIuMDEgLTE3Ljc1IC01MS42NyAtMTUuNyAtNTEuNTUgLTE0LjY1IEMtNTEuNDQgLTEzLjU5IC01MS40MiAtMTIuOTkgLTUxLjQyIC0xMi4zOSBDLTUxLjQyIC0xMS43OSAtNTEuNDkgLTExLjQ3IC01MS41NiAtMTEuMDQgQy01MS42MyAtMTAuNjIgLTUxLjcyIC0xMC4yNCAtNTEuODQgLTkuODQgQy01MS45NyAtOS40NCAtNTIuMTMgLTkuMDEgLTUyLjMxIC04LjY0IEwtNTIuODggLTcuNTkgTC01MC41NSAtNi4yNSBDLTQ5LjkyIC01LjggLTQ5LjQ2IC01LjI2IC00OS4xNCAtNC44OCBDLTQ4LjgxIC00LjUgLTQ4Ljc0IC00LjI4IC00OC41OSAtMy45OCBDLTQ4LjQ0IC0zLjY4IC00OC4zMyAtMy41MSAtNDguMjUgLTMuMDggQy00OC4xNyAtMi42NSAtNDcuOTYgLTIuNDUgLTQ4LjEgLTEuNDMgQy00OC4yNCAtMC40IC00OC44NCAxLjY1IC00OS4wOSAzLjA4IEMtNDkuMzQgNC41MSAtNDkuNDUgNi4yMSAtNDkuNiA3LjE0IEMtNDkuNzYgOC4wNiAtNDkuNzQgNy45NCAtNTAuMDQgOC42NCBDLTUwLjM0IDkuMzQgLTUwLjY2IDEwLjEzIC01MS40IDExLjM0IEwtNTQuNDUgMTUuOTIgTC01OC41MiAxMS43OSBDLTU5LjQ4IDEwLjc4IC01OS43NCAxMC40OSAtNjAuMjIgOS44NCBDLTYwLjcgOS4xOSAtNjEuMSA4LjU5IC02MS40IDcuODkgTC02Mi4wNiA1LjYzIEwtNjUuNzIgOC4yMiBMLTY5LjE2IDUuNzggTC02Ny44MiA1LjUyIEMtNjcuMzcgNS40IC02Ni45IDUuMjUgLTY2LjQ3IDUuMDggQy02Ni4wNSA0LjkgLTY1LjY3IDQuNzIgLTY1LjI3IDQuNDYgQy02NC44NyA0LjIgLTY0LjUxIDMuOTYgLTY0LjA4IDMuNTMgQy02My42NSAzLjEgLTYzLjYxIDMuMjggLTYyLjY5IDEuODggQy02MS43NiAwLjQ4IC01OS40NiAtMy40OSAtNTguNTQgLTQuODggQy01Ny42MiAtNi4yNyAtNTcuNjIgLTYuMDQgLTU3LjE2IC02LjQ2IEwtNTUuNzUgLTcuNDQgTC01NiAtOS4zOSBDLTU2LjA1IC05Ljg5IC01Ni4wNCAtOS45NiAtNTYuMDEgLTEwLjQ0IEMtNTUuOTkgLTEwLjkyIC01NS45MyAtMTEuNjkgLTU1Ljg1IC0xMi4yNCBDLTU1Ljc3IC0xMi43OSAtNTUuOCAtMTIuODkgLTU1LjU1IC0xMy43NCBDLTU1LjMgLTE0LjYgLTU0LjkzIC0xNS45NSAtNTQuMzUgLTE3LjM1IEMtNTMuNzggLTE4Ljc1IC01Mi40OCAtMjEuMzQgLTUyLjEgLTIyLjE2WiBNLTIuMzMgLTIxLjY1IEwtMi41MiAtMjEuNDEgQy0zLjI1IC0xNy4yNiAtNi4wNyAtMSAtNi43NSAzLjIzIEMtNy40MyA3LjQ2IC02LjcgMy42OCAtNi41OSAzLjk4IEMtNi40OCA0LjI4IC02LjI4IDQuNzIgLTYuMDkgNS4wMyBDLTUuOTEgNS4zNSAtNS43MyA1LjU3IC01LjQ4IDUuODYgQy01LjIzIDYuMTQgLTUuMTEgNi4zNSAtNC41OCA2Ljc1IEMtNC4wNiA3LjE1IC0yLjk4IDcuODcgLTIuMzMgOC4yNCBDLTEuNjggOC42MSAtMS4wOCA4LjgzIC0wLjY4IDguOTkgTDAuMDggOS4xOSBMMi42MyA4LjA4IEMzLjQgNy42NSA0LjIyIDcuMDIgNC43MyA2LjYxIEM1LjI0IDYuMiA1LjQyIDUuOTUgNS42NyA1LjYzIEM1LjkzIDUuMzIgNi4xMiA1LjAxIDYuMjcgNC43MyBDNi40MiA0LjQ2IDYuNSA0LjI2IDYuNTkgMy45OCBDNi42NyAzLjcxIDcuNDUgNy4zNCA2Ljc2IDMuMDggTDIuNDcgLTIxLjU2IEwyLjMzIC0yMS42NSBMLTIuMzMgLTIxLjY1WiBNLTYuNjggLTIxLjI3IEMtNy4wNCAtMjEuMTggLTcuNTEgLTIxLjAzIC03Ljg5IC0yMC44NSBDLTguMjYgLTIwLjY4IC04LjU5IC0yMC40NyAtOC45NCAtMjAuMjIgQy05LjI5IC0xOS45NiAtOS42OCAtMTkuNjIgLTkuOTkgLTE5LjMyIEMtMTAuMyAtMTkuMDEgLTEwLjQ1IC0xOC44NSAtMTAuODEgLTE4LjQgQy0xMS4xNyAtMTcuOTUgLTExLjI3IC0xNy45MyAtMTIuMTUgLTE2LjYgQy0xMy4wMyAtMTUuMjcgLTE1LjIgLTExLjgyIC0xNi4xMSAtMTAuNDQgQy0xNy4wMiAtOS4wNiAtMTcuMDMgLTkuMDkgLTE3LjYgLTguMzQgQy0xOC4xOCAtNy41OSAtMTguNjQgLTYuOTYgLTE5LjU2IC01LjkzIEwtMjMuMSAtMi4xOCBMLTIxLjExIC0wLjIxIEMtMjAuNDUgMC4zNSAtMTkuOCAwLjggLTE5LjE1IDEuMTcgQy0xOC41IDEuNTUgLTE3Ljg4IDEuODMgLTE3LjIgMi4wNSBDLTE2LjUyIDIuMjggLTE1Ljg3IDIuNDQgLTE1LjEgMi41MiBDLTE0LjMyIDIuNiAtMTMuMTQgMi41NSAtMTIuNTQgMi41MyBDLTExLjk0IDIuNSAtMTEuNzEgMi40MyAtMTEuNDkgMi4zOCBDLTExLjI4IDIuMzIgLTExLjQ2IDIuNjkgLTExLjI2IDIuMTggQy0xMS4wNSAxLjY3IC0xMC42NSAwLjY1IC0xMC4yNiAtMC42OCBDLTkuODYgLTIgLTkuNjQgLTIuNCAtOC44OSAtNS43OCBDLTguMTMgLTkuMTYgLTYuMjYgLTE4LjM1IC01Ljc0IC0yMC45NiBMLTUuNzggLTIxLjQgTC02LjY4IC0yMS4yN1ogTTUuNzggLTIxLjQgTDUuNzQgLTIwLjk2IEM2LjI0IC0xOC40NSA4LjA1IC05LjU5IDguNzUgLTYuMzggQzkuNDUgLTMuMTggOS41MyAtMy4xNSA5Ljk1IC0xLjczIEMxMC4zNyAtMC4zIDExIDEuNDkgMTEuMjYgMi4xOCBDMTEuNTIgMi44NiAxMS4yOCAyLjMyIDExLjQ5IDIuMzggQzExLjcxIDIuNDMgMTEuOTQgMi41IDEyLjU0IDIuNTMgQzEzLjE0IDIuNTUgMTQuMzIgMi42IDE1LjEgMi41MiBDMTUuODcgMi40NCAxNi41MiAyLjI4IDE3LjIgMi4wNSBDMTcuODggMS44MyAxOC40NSAxLjU5IDE5LjE1IDEuMTcgQzE5Ljg1IDAuNzUgMjAuNzcgMC4wNyAyMS40MSAtMC40NyBDMjIuMDQgLTEgMjIuNjkgLTEuNzMgMjIuOTcgLTIuMDMgTDIzLjA2IC0yLjI1IEwxOS42OSAtNS43OCBDMTguNzggLTYuOCAxOC4yIC03LjU2IDE3LjYgLTguMzQgQzE3LjAxIC05LjExIDE3LjAyIC05LjA2IDE2LjExIC0xMC40NCBDMTUuMiAtMTEuODIgMTMuMTIgLTE1LjE3IDEyLjE1IC0xNi42IEMxMS4xOCAtMTguMDIgMTAuOCAtMTguNCAxMC4yOSAtMTguOTkgQzkuNzggLTE5LjU3IDkuNDQgLTE5LjgyIDkuMDkgLTIwLjExIEM4Ljc0IC0yMC4zOSA4LjUxIC0yMC41MyA4LjE5IC0yMC43IEM3Ljg2IC0yMC44NyA3LjU0IC0yMS4wMyA3LjE0IC0yMS4xNSBMNS43OCAtMjEuNFogTTI0LjI2IDI5LjM0IEwxNy42NSAzNi42MSBMMTAuNzQgMzQuNDIgTDEwLjQ5IDM0LjQ3IEwxMi42OSA0OC41MSBMMTkuOSA0MS4wMiBMMzAuNzIgNDEuNDUgTDMxLjQzIDQxLjM4IEwyNC4yNiAyOS4zNFogTS0yNC4yNiAyOS4zNCBMLTMxLjQzIDQxLjM4IEwtMzAuNzIgNDEuNDUgTC0xOS45IDQxLjAyIEwtMTIuNjkgNDguNTEgTC0xMC40OSAzNC40NyBMLTEwLjc0IDM0LjQyIEwtMTcuNjUgMzYuNjEgTC0yNC4yNiAyOS4zNFogTS01MS40OCAxOC44NSBMLTUxLjI1IDE4Ljg1IEwtNTAuMTUgMjIuMDEgQy00OS43MyAyMy4wNiAtNDkuMTkgMjQuMjYgLTQ4Ljc2IDI1LjE2IEMtNDguMzQgMjYuMDYgLTQ4LjAyIDI2LjY2IC00Ny42IDI3LjQxIEMtNDcuMTggMjguMTcgLTQ2Ljc1IDI4Ljg5IC00Ni4yNSAyOS42NyBDLTQ1Ljc0IDMwLjQ0IC00NS4xNiAzMS4zIC00NC41OCAzMi4wNyBDLTQ0LjAxIDMyLjg1IC00My43NSAzMy4yNSAtNDIuNzkgMzQuMzIgTC0zOC43OCAzOC41MyBMLTQxLjg0IDQzLjAxIEwtNDMuMTkgNDEuODcgQy00My43NiA0MS4zMiAtNDQuNDEgNDAuNzQgLTQ1LjMgMzkuNzMgQy00Ni4xOCAzOC43MyAtNDcuNyAzNi44OCAtNDguNSAzNS44MyBDLTQ5LjMxIDM0Ljc4IC00OS41OCAzNC4zIC01MC4xMyAzMy40MiBDLTUwLjY4IDMyLjU1IC01MS4xNyAzMS44IC01MS43OSAzMC41NyBDLTUyLjQyIDI5LjM0IC01My4zOSAyNy4yMSAtNTMuODkgMjYuMDYgQy01NC4zOCAyNC45MSAtNTQuNTcgMjQuMjYgLTU0Ljc3IDIzLjY2IEwtNTUuMDcgMjIuNDYgTC01MS40OCAxOC44NVogTTUxLjI1IDE4Ljg1IEw1MS40NSAxOC44MyBMNTUuMDcgMjIuNDYgTDU1LjExIDIyLjYxIEw1NC4xOCAyNS4zMSBDNTMuODMgMjYuMjQgNTMuMzggMjcuMjkgNTIuOTggMjguMTcgQzUyLjU4IDI5LjA0IDUyLjE5IDI5LjgyIDUxLjc5IDMwLjU3IEM1MS4zOSAzMS4zMiA1MS4wNyAzMS45IDUwLjU5IDMyLjY3IEM1MC4xMSAzMy40NSA0OS40MiAzNC41IDQ4LjkyIDM1LjIzIEM0OC40MyAzNS45NSA0OC4yIDM2LjI4IDQ3LjYgMzcuMDMgQzQ2Ljk5IDM3Ljc4IDQ2LjAzIDM4LjkzIDQ1LjMgMzkuNzMgQzQ0LjU2IDQwLjU0IDQzLjc2IDQxLjMyIDQzLjE5IDQxLjg3IEw0MS44NCA0My4wMSBMMzguNzggMzguNTMgTDQyLjc5IDM0LjMyIEM0My43NSAzMy4yNSA0NC4wMSAzMi44NSA0NC41OCAzMi4wNyBDNDUuMTYgMzEuMyA0NS43NCAzMC40NCA0Ni4yNSAyOS42NyBDNDYuNzUgMjguODkgNDcuMTIgMjguMjkgNDcuNiAyNy40MSBDNDguMDcgMjYuNTQgNDguNjcgMjUuMzYgNDkuMTEgMjQuNDEgQzQ5LjU2IDIzLjQ2IDQ5LjkxIDIyLjYzIDUwLjI2IDIxLjcxIEw1MS4yNSAxOC44NVoiLz4KICAgIDxwYXRoIGZpbGw9IiNBODFCNDUiIGQ9Ik0tMy45MyAtNjEuMDYgQy0zLjQzIC02MS4xNyAtNC4xNyAtNjEuMTQgLTIuOTMgLTYxLjE1IEMtMS42OSAtNjEuMTYgMi4yIC02MS4xOCAzLjUzIC02MS4xMiBDNC44NiAtNjEuMDcgNC40NiAtNjAuOTkgNS4wMyAtNjAuODIgQzUuNjEgLTYwLjY0IDYuMzMgLTYwLjM2IDYuOTkgLTYwLjA1IEM3LjY0IC01OS43NSA4LjE2IC01OS40NyA4Ljk0IC01OC45OSBDOS43MSAtNTguNTIgMTAuOTggLTU3LjY0IDExLjY0IC01Ny4xOSBDMTIuMyAtNTYuNzMgMTIuNTQgLTU2LjU3IDEyLjg5IC01Ni4yNiBDMTMuMjQgLTU1Ljk0IDEyLjggLTU1LjczIDEzLjc0IC01NS4yOCBDMTQuNjkgLTU0Ljg0IDE3LjAyIC01NC4xNyAxOC41NSAtNTMuNTkgQzIwLjA4IC01MyAyMS40MSAtNTIuNDYgMjIuOTEgLTUxLjc5IEMyNC40MSAtNTEuMTEgMjYuMjEgLTUwLjIzIDI3LjU2IC00OS41MyBDMjguOTIgLTQ4LjgyIDI5Ljk3IC00OC4yIDMxLjAyIC00Ny41NyBDMzIuMDcgLTQ2Ljk0IDMyLjg3IC00Ni40MyAzMy44NyAtNDUuNzYgQzM0Ljg4IC00NS4wOSAzNS44OCAtNDQuNCAzNy4wMyAtNDMuNTMgQzM4LjE4IC00Mi42NiAzOS43MSAtNDEuNDMgNDAuNzggLTQwLjUyIEw0My40NiAtMzguMDggTDM2LjU4IC0zOC4wMyBMMzIuMzcgLTQxLjI3IEMzMC44NCAtNDIuMzIgMjguODkgLTQzLjQ2IDI3LjQxIC00NC4yOSBDMjUuOTQgLTQ1LjExIDI0LjY2IC00NS43IDIzLjUxIC00Ni4yNCBDMjIuMzYgLTQ2Ljc5IDIyLjE4IC00Ni45MiAyMC41IC00Ny41OCBDMTguODMgLTQ4LjI0IDE0LjY1IC00OS43OSAxMy40NCAtNTAuMjMgTDEzLjI5IC01MC4yMiBMMTIuNDUgLTQ4LjkgQzEyLjEgLTQ4LjQzIDExLjYzIC00Ny44NiAxMS4xOSAtNDcuNDEgQzEwLjc2IC00Ni45NSAxMC4yNiAtNDYuNSA5Ljg0IC00Ni4xNyBDOS40MSAtNDUuODQgOS4xNCAtNDUuNjYgOC42NCAtNDUuNDEgQzguMTQgLTQ1LjE2IDcuNDEgLTQ0Ljg1IDYuODMgLTQ0LjY1IEM2LjI2IC00NC40NCA1Ljg2IC00NC4zMiA1LjE4IC00NC4xNyBDNC41MSAtNDQuMDIgMy41MyAtNDMuODQgMi43OCAtNDMuNzUgQzIuMDMgLTQzLjY1IDEuMzMgLTQzLjYxIDAuNjggLTQzLjU5IEMwLjAzIC00My41NyAtMC4zOCAtNDMuNTYgLTEuMTMgLTQzLjYxIEMtMS44OCAtNDMuNjYgLTIuOTUgLTQzLjc1IC0zLjgzIC00My44OSBDLTQuNzEgLTQ0LjA0IC01LjYzIC00NC4yNyAtNi4zOCAtNDQuNSBDLTcuMTQgLTQ0LjcyIC03Ljg0IC00NS4wNCAtOC4zNCAtNDUuMjYgQy04Ljg0IC00NS40OCAtOC45OSAtNDUuNTYgLTkuMzkgLTQ1Ljg0IEMtOS43OSAtNDYuMTIgLTEwLjI5IC00Ni41MyAtMTAuNzIgLTQ2Ljk0IEMtMTEuMTYgLTQ3LjM1IC0xMS41NiAtNDcuNzUgLTExLjk5IC00OC4yOSBMLTEzLjI5IC01MC4yMiBMLTEzLjQ0IC01MC4yMyBDLTE0LjY1IC00OS43OSAtMTguODMgLTQ4LjI0IC0yMC41IC00Ny41OCBDLTIyLjE4IC00Ni45MiAtMjIuMzYgLTQ2Ljc5IC0yMy41MSAtNDYuMjQgQy0yNC42NiAtNDUuNyAtMjUuOTQgLTQ1LjExIC0yNy40MSAtNDQuMjkgQy0yOC44OSAtNDMuNDYgLTMwLjg0IC00Mi4zMiAtMzIuMzcgLTQxLjI3IEwtMzYuNTggLTM4LjAzIEwtNDMuMzQgLTM4LjAxIEwtNDMuNDYgLTM4LjA4IEwtNDMuMzUgLTM4LjIzIEMtNDMuMDggLTM4LjQ4IC00Mi43OSAtMzguNzkgLTQxLjg0IC0zOS42IEMtNDAuODggLTQwLjQxIC0zOC45NiAtNDIuMDQgLTM3LjYzIC00My4wNyBDLTM2LjMgLTQ0LjEgLTM1LjEgLTQ0Ljk0IC0zMy44NyAtNDUuNzYgQy0zMi42NSAtNDYuNTggLTMxLjQ3IC00Ny4zMSAtMzAuMjcgLTQ4LjAyIEMtMjkuMDcgLTQ4LjcyIC0yNy44OSAtNDkuMzcgLTI2LjY2IC00OS45OSBDLTI1LjQ0IC01MC42MiAtMjQuMjYgLTUxLjE5IC0yMi45MSAtNTEuNzkgQy0yMS41NiAtNTIuMzggLTIwLjA4IC01MyAtMTguNTUgLTUzLjU5IEMtMTcuMDIgLTU0LjE3IC0xNC43IC01NC44MyAtMTMuNzQgLTU1LjI4IEMtMTIuNzkgLTU1Ljc0IC0xMy42NCAtNTUuNjggLTEyLjg0IC01Ni4zIEMtMTIuMDQgLTU2LjkyIC0xMC4wOSAtNTguMjkgLTguOTQgLTU4Ljk5IEMtNy43OSAtNTkuNyAtNi43NyAtNjAuMTYgLTUuOTMgLTYwLjUxIEMtNS4xIC02MC44NSAtNC40MyAtNjAuOTYgLTMuOTMgLTYxLjA2WiBNNTIgLTIyLjE2IEw1Mi4wNSAtMjIuMjQgTDUyLjI3IC0yMS44NiBDNTIuNiAtMjEuMTcgNTMuNTIgLTE5LjM1IDU0LjA0IC0xOC4xIEM1NC41NiAtMTYuODUgNTUuMSAtMTUuMyA1NS40IC0xNC4zNSBDNTUuNyAtMTMuMzkgNTUuNzMgLTEyLjk5IDU1LjgzIC0xMi4zOSBDNTUuOTIgLTExLjc5IDU1Ljk3IC0xMS4yNCA1NiAtMTAuNzQgQzU2LjAzIC0xMC4yNCA1Ni4wNCAtOS45NCA1NiAtOS4zOSBMNTUuNzUgLTcuNDQgTDU3LjE2IC02LjQ2IEM1Ny42MiAtNi4wNCA1Ny42MiAtNi4yNyA1OC41NCAtNC44OCBDNTkuNDYgLTMuNDkgNjEuNzYgMC40OCA2Mi42OSAxLjg4IEM2My42MSAzLjI4IDYzLjY1IDMuMSA2NC4wOCAzLjUzIEM2NC41MSAzLjk2IDY0Ljg3IDQuMiA2NS4yNyA0LjQ2IEM2NS42NyA0LjcyIDY2LjA1IDQuOSA2Ni40NyA1LjA4IEM2Ni45IDUuMjUgNjcuMzcgNS40IDY3LjgyIDUuNTIgTDY5LjE2IDUuNzggTDY1LjcyIDguMjIgTDYyLjA2IDUuNjMgTDYxLjQgNy44OSBDNjEuMSA4LjU5IDYwLjcgOS4xOSA2MC4yMiA5Ljg0IEM1OS43NCAxMC40OSA1OS40OCAxMC43OCA1OC41MiAxMS43OSBMNTQuNDUgMTUuOTIgTDUxLjQgMTEuMzQgQzUwLjY2IDEwLjEzIDUwLjM0IDkuMzQgNTAuMDQgOC42NCBDNDkuNzQgNy45NCA0OS43NiA4LjA2IDQ5LjYgNy4xNCBDNDkuNDUgNi4yMSA0OS4zNCA0LjUxIDQ5LjA5IDMuMDggQzQ4Ljg0IDEuNjUgNDguMjQgLTAuNCA0OC4xIC0xLjQzIEM0Ny45NiAtMi40NSA0OC4xNyAtMi42NSA0OC4yNSAtMy4wOCBDNDguMzMgLTMuNTEgNDguNDQgLTMuNjggNDguNTkgLTMuOTggQzQ4Ljc0IC00LjI4IDQ4LjgxIC00LjUgNDkuMTQgLTQuODggQzQ5LjQ2IC01LjI2IDQ5LjkyIC01LjggNTAuNTUgLTYuMjUgTDUyLjg4IC03LjU5IEw1Mi4zMSAtOC42NCBDNTIuMTMgLTkuMDEgNTEuOTcgLTkuNDQgNTEuODQgLTkuODQgQzUxLjcyIC0xMC4yNCA1MS42MyAtMTAuNjIgNTEuNTYgLTExLjA0IEM1MS40OSAtMTEuNDcgNTEuNDIgLTExLjc5IDUxLjQyIC0xMi4zOSBDNTEuNDIgLTEyLjk5IDUxLjQ0IC0xMy41OSA1MS41NSAtMTQuNjUgQzUxLjY3IC0xNS43IDUyLjAxIC0xNy43NSA1Mi4xMSAtMTguNyBDNTIuMjEgLTE5LjY1IDUyLjE3IC0xOS43OCA1Mi4xNSAtMjAuMzUgQzUyLjEzIC0yMC45MyA1Mi4wMiAtMjEuODQgNTIgLTIyLjE2WiBNLTUyLjEgLTIyLjE2IEwtNTIuMDUgLTIyLjI0IEwtNTIgLTIyLjAxIEMtNTIuMDIgLTIxLjY5IC01Mi4xMyAtMjAuOTEgLTUyLjE1IC0yMC4zNSBDLTUyLjE3IC0xOS44IC01Mi4yMSAtMTkuNjUgLTUyLjExIC0xOC43IEMtNTIuMDEgLTE3Ljc1IC01MS42NyAtMTUuNyAtNTEuNTUgLTE0LjY1IEMtNTEuNDQgLTEzLjU5IC01MS40MiAtMTIuOTkgLTUxLjQyIC0xMi4zOSBDLTUxLjQyIC0xMS43OSAtNTEuNDkgLTExLjQ3IC01MS41NiAtMTEuMDQgQy01MS42MyAtMTAuNjIgLTUxLjcyIC0xMC4yNCAtNTEuODQgLTkuODQgQy01MS45NyAtOS40NCAtNTIuMTMgLTkuMDEgLTUyLjMxIC04LjY0IEwtNTIuODggLTcuNTkgTC01MC41NSAtNi4yNSBDLTQ5LjkyIC01LjggLTQ5LjQ2IC01LjI2IC00OS4xNCAtNC44OCBDLTQ4LjgxIC00LjUgLTQ4Ljc0IC00LjI4IC00OC41OSAtMy45OCBDLTQ4LjQ0IC0zLjY4IC00OC4zMyAtMy41MSAtNDguMjUgLTMuMDggQy00OC4xNyAtMi42NSAtNDcuOTYgLTIuNDUgLTQ4LjEgLTEuNDMgQy00OC4yNCAtMC40IC00OC44NCAxLjY1IC00OS4wOSAzLjA4IEMtNDkuMzQgNC41MSAtNDkuNDUgNi4yMSAtNDkuNiA3LjE0IEMtNDkuNzYgOC4wNiAtNDkuNzQgNy45NCAtNTAuMDQgOC42NCBDLTUwLjM0IDkuMzQgLTUwLjY2IDEwLjEzIC01MS40IDExLjM0IEwtNTQuNDUgMTUuOTIgTC01OC41MiAxMS43OSBDLTU5LjQ4IDEwLjc4IC01OS43NCAxMC40OSAtNjAuMjIgOS44NCBDLTYwLjcgOS4xOSAtNjEuMSA4LjU5IC02MS40IDcuODkgTC02Mi4wNiA1LjYzIEwtNjUuNzIgOC4yMiBMLTY5LjE2IDUuNzggTC02Ny44MiA1LjUyIEMtNjcuMzcgNS40IC02Ni45IDUuMjUgLTY2LjQ3IDUuMDggQy02Ni4wNSA0LjkgLTY1LjY3IDQuNzIgLTY1LjI3IDQuNDYgQy02NC44NyA0LjIgLTY0LjUxIDMuOTYgLTY0LjA4IDMuNTMgQy02My42NSAzLjEgLTYzLjYxIDMuMjggLTYyLjY5IDEuODggQy02MS43NiAwLjQ4IC01OS40NiAtMy40OSAtNTguNTQgLTQuODggQy01Ny42MiAtNi4yNyAtNTcuNjIgLTYuMDQgLTU3LjE2IC02LjQ2IEwtNTUuNzUgLTcuNDQgTC01NiAtOS4zOSBDLTU2LjA1IC05Ljg5IC01Ni4wNCAtOS45NiAtNTYuMDEgLTEwLjQ0IEMtNTUuOTkgLTEwLjkyIC01NS45MyAtMTEuNjkgLTU1Ljg1IC0xMi4yNCBDLTU1Ljc3IC0xMi43OSAtNTUuOCAtMTIuODkgLTU1LjU1IC0xMy43NCBDLTU1LjMgLTE0LjYgLTU0LjkzIC0xNS45NSAtNTQuMzUgLTE3LjM1IEMtNTMuNzggLTE4Ljc1IC01Mi40OCAtMjEuMzQgLTUyLjEgLTIyLjE2WiBNLTUxLjQ4IDE4Ljg1IEwtNTEuMjUgMTguODUgTC01MC4xNSAyMi4wMSBDLTQ5LjczIDIzLjA2IC00OS4xOSAyNC4yNiAtNDguNzYgMjUuMTYgQy00OC4zNCAyNi4wNiAtNDguMDIgMjYuNjYgLTQ3LjYgMjcuNDEgQy00Ny4xOCAyOC4xNyAtNDYuNzUgMjguODkgLTQ2LjI1IDI5LjY3IEMtNDUuNzQgMzAuNDQgLTQ1LjE2IDMxLjMgLTQ0LjU4IDMyLjA3IEMtNDQuMDEgMzIuODUgLTQzLjc1IDMzLjI1IC00Mi43OSAzNC4zMiBMLTM4Ljc4IDM4LjUzIEwtNDEuODQgNDMuMDEgTC00My4xOSA0MS44NyBDLTQzLjc2IDQxLjMyIC00NC40MSA0MC43NCAtNDUuMyAzOS43MyBDLTQ2LjE4IDM4LjczIC00Ny43IDM2Ljg4IC00OC41IDM1LjgzIEMtNDkuMzEgMzQuNzggLTQ5LjU4IDM0LjMgLTUwLjEzIDMzLjQyIEMtNTAuNjggMzIuNTUgLTUxLjE3IDMxLjggLTUxLjc5IDMwLjU3IEMtNTIuNDIgMjkuMzQgLTUzLjM5IDI3LjIxIC01My44OSAyNi4wNiBDLTU0LjM4IDI0LjkxIC01NC41NyAyNC4yNiAtNTQuNzcgMjMuNjYgTC01NS4wNyAyMi40NiBMLTUxLjQ4IDE4Ljg1WiBNNTEuMjUgMTguODUgTDUxLjQ1IDE4LjgzIEw1NS4wNyAyMi40NiBMNTUuMTEgMjIuNjEgTDU0LjE4IDI1LjMxIEM1My44MyAyNi4yNCA1My4zOCAyNy4yOSA1Mi45OCAyOC4xNyBDNTIuNTggMjkuMDQgNTIuMTkgMjkuODIgNTEuNzkgMzAuNTcgQzUxLjM5IDMxLjMyIDUxLjA3IDMxLjkgNTAuNTkgMzIuNjcgQzUwLjExIDMzLjQ1IDQ5LjQyIDM0LjUgNDguOTIgMzUuMjMgQzQ4LjQzIDM1Ljk1IDQ4LjIgMzYuMjggNDcuNiAzNy4wMyBDNDYuOTkgMzcuNzggNDYuMDMgMzguOTMgNDUuMyAzOS43MyBDNDQuNTYgNDAuNTQgNDMuNzYgNDEuMzIgNDMuMTkgNDEuODcgTDQxLjg0IDQzLjAxIEwzOC43OCAzOC41MyBMNDIuNzkgMzQuMzIgQzQzLjc1IDMzLjI1IDQ0LjAxIDMyLjg1IDQ0LjU4IDMyLjA3IEM0NS4xNiAzMS4zIDQ1Ljc0IDMwLjQ0IDQ2LjI1IDI5LjY3IEM0Ni43NSAyOC44OSA0Ny4xMiAyOC4yOSA0Ny42IDI3LjQxIEM0OC4wNyAyNi41NCA0OC42NyAyNS4zNiA0OS4xMSAyNC40MSBDNDkuNTYgMjMuNDYgNDkuOTEgMjIuNjMgNTAuMjYgMjEuNzEgTDUxLjI1IDE4Ljg1WiIvPgogIDwvZz4KPC9zdmc+Cg==";

		/** 对话背景立绘（透明底），由 build_client.py 从 assets/backdrop.webp 注入。 */
		const ART_URI = "data:image/webp;base64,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";

		/** 「确认启用完全权限」对话框上趴着的 Q 版风堇，由 build_client.py 从 assets/sticker-perm.webp 注入。 */
		const STICKER_URI = "data:image/webp;base64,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";


		/**
		 * 组件级补丁：这些位置的颜色写死在组件 CSS 里，token 够不着。
		 * 选择器都带 data-* 钩子或稳定的类名后缀，尽量不依赖 CSS Modules 的哈希前缀。
		 */
		const CSS = `
/* ---- 配色变量 ----
   主题自己画的颜色（token 够不着的那部分）全部从这里取。这里写的就是配色「晨樱」。 */
body:not([data-ds-dark-theme]) {
  --hy-ink: #2E2129;
  --hy-ink-strong: #2B2028;
  --hy-ink-soft: #5E4D56;
  --hy-accent-rgb: 242, 116, 159;
  --hy-marker: #E0578A;
  --hy-rose: #B0305F;
  --hy-action: #A81B45;
  --hy-action-hover: #BC1E4D;
  --hy-action-press: #96153C;
  --hy-action-dim: #F2D3DE;
  --hy-caret: #1E9DB5;
  --hy-paper-rgb: 255, 251, 252;
  --hy-glass-rgb: 255, 255, 255;
  --hy-folder: #B57F26;
  --hy-row-bg: linear-gradient(90deg, rgba(242, 116, 159, 0.24), rgba(242, 116, 159, 0.08));
  --hy-row-ink: #A81B45;
  --hy-row-bar: #A81B45;
  --hy-row-time: #8E5A70;
  --hy-brand-name: linear-gradient(100deg, #E0578A 0%, #C2416F 50%, #A81B45 100%);
  --hy-h-rule: linear-gradient(90deg, rgba(242, 116, 159, 0.55), rgba(227, 166, 63, 0.38) 40%, rgba(242, 116, 159, 0) 76%);
  --hy-star: linear-gradient(135deg, #F2749F, #E3A63F);
  --hy-quote-bar: linear-gradient(180deg, #F2749F, #A81B45);
  --hy-quote-bg: #FDF4F7;
  --hy-table-line: #F0E2E8;
  --hy-table-bg: #FFFFFF;
  --hy-table-head: #FBEFF3;
  --hy-table-head-ink: #4A3440;
  --hy-table-zebra: #FFFBFC;
  --hy-table-hover: #FCF1F5;
  --hy-code-ring: 0 0 0 1px rgba(168, 27, 69, 0.07), 0 8px 20px -16px rgba(168, 27, 69, 0.3);
  --hy-bubble-ring: inset 0 0 0 0.5px rgba(224, 87, 138, 0.26);
  --hy-focus-halo: 0 10px 28px -16px rgba(168, 27, 69, 0.22);
  /* 0.16 起，光和彩蛋也跟配色走（默认值是 0.15 的样子）：
     发丝光三段色（分隔线、代码头、对话框 / Toast 顶边、晨光），RGB 三元组，各处自己带透明度 */
  --hy-glint-a: 255, 159, 195;
  --hy-glint-b: 247, 201, 138;
  --hy-glint-c: 224, 87, 138;
  /* 虹彩六色：输入框那圈彩虹（铺两遍 + 首色）、泡泡溅开的水珠、开屏名字上那根线 */
  --hy-iris-1: #FF8FBF;
  --hy-iris-2: #FFC97E;
  --hy-iris-3: #FFE98A;
  --hy-iris-4: #9EE3C4;
  --hy-iris-5: #7CCBF2;
  --hy-iris-6: #B49CF0;
  --hy-bubble-rim: conic-gradient(from 210deg, #5FC1E2, #A493EC, #EF78A6, #EDBE5E, #5FC1E2);
  /* 四芒星（泡泡里那颗、彩虹弧上的）与 5·21 小字 */
  --hy-spark-hi: #FFE9AE;
  --hy-spark-lo: #E3A63F;
  --hy-spark-ink: #B8791F;
  /* 开屏：纸、天、光晕（RGB 三元组）、三颗光尘、副标题；晨光彩蛋的云和字 */
  --hy-splash-paper: #FFFBFC;
  --hy-splash-sky: linear-gradient(180deg, #FFF8FA 0%, #FFFBFC 34%, #FFF3F6 70%, #FFEBEE 100%);
  --hy-glow-pink: 255, 204, 221;
  --hy-glow-warm: 255, 222, 184;
  --hy-glow-cool: 226, 212, 244;
  --hy-glow-soft: 255, 236, 243;
  --hy-glow-peach: 255, 199, 184;
  --hy-glow-blush: 255, 214, 226;
  --hy-mote-1: rgba(255, 208, 148, 0.9);
  --hy-mote-2: rgba(150, 216, 230, 0.9);
  --hy-mote-3: rgba(198, 178, 244, 0.9);
  --hy-tag-ink: rgba(109, 76, 91, 0.8);
  --hy-dawn-card: rgba(255, 249, 251, 0.86);
  --hy-dawn-ink: #8E6C7C;
  /* 背景的取景框：新对话页滚动区的高度（窗口高 - Windows 标题栏 - 40px 标题行）。
     对话页多一排页签、滚动区矮一截，要是按各自的高度算，立绘就会一大一小；两页都按这一个高度摆 */
  --hy-stage-h: calc(100vh - var(--dsh-windows-titlebar-height, 0px) - 40px);
  /* 对话背景立绘：新对话页 / 对话页各压多少纸，图占取景框多高、放哪 */
  --hy-art-wash-hero: 0.3;
  --hy-art-wash-conv: 0.8;
  --hy-art-scale: 0.95;
  --hy-art-pos: 50% calc(100% - 10vh);
  /* 「彩虹印象」：那道彩虹的浓度、对话页留几成（字要压得住），和按时段轮换的问候语 */
  --hy-sky-arc: 26%;
  --hy-sky-conv: 0.6;
${greetingVars(0)}
}
body[data-hy-variant="1"] {
${greetingVars(1)}
}
body[data-hy-variant="2"] {
${greetingVars(2)}
}

/* 方案自带的规则（侧栏整条铺色、浅色徽记……）：tools/gen_palettes.py --apply 写在这两行之间，别手改 */
/* @@hy-palette-rules */
/* @@hy-palette-rules-end */

/* 侧栏品牌：风铃徽记（绯红描框 + 粉色花身，矢量；0.13 是帽徽）+ 她自己的手写签名 */
.hyacine-brand-icon {
  display: block;
  object-fit: contain;
}
/* 名字：开屏那张手写签名当蒙版，底下铺玫瑰 → 绯红的渐变，颜色跟配色走。
   文字「Hyacine」还在节点里（字号 0），读屏照样读得到。签名图 520×219，35px 高时宽 83px。 */
.hyacine-brand-name {
  display: inline-block;
  flex: none;
  width: 83px;
  height: 35px;
  margin: 0 0 -4px -2px;
  overflow: hidden;
  font-size: 0;
  line-height: 0;
  white-space: nowrap;
  color: transparent;
  -webkit-text-fill-color: transparent;
  background-image: linear-gradient(100deg, var(--hy-rose, #B0305F), var(--hy-action, #A81B45));
  -webkit-mask: url("${SIGN_URI}") left center / contain no-repeat;
  mask: url("${SIGN_URI}") left center / contain no-repeat;
}
body[data-ds-dark-theme] .hyacine-brand-name {
  background-image: linear-gradient(100deg, #FFC2D8 0%, #FF9EC2 55%, #FFD3E6 100%);
}

/* 对话背景：风堇的立绘（0.14 起；原来是那枚风铃徽记，徽记挪去做了品牌标）。
   0.15.1 起站在对话栏正中（对比页 backdrop-compare.html 里定下的 A 版：居中、高 95%、上移 10%）。
   居中用的是 background-position 的 50%——相对的是对话滚动区本身，所以窗口拉宽拉窄、
   右侧面板开合，她都跟着对话栏的中线走；栏比图窄时左右对称地裁，不会偏。
   上移用 vh 而不是百分比：图和区域一样高时百分比位移等于零，挪不动。
   背景图吃不到元素透明度、给元素加 opacity 又会把消息一起变淡，所以「淡」靠在它上面铺两层
   和底色同色的纸：上层做顶部羽化，下层整体压淡（--hy-art-wash）。

   背景有两版，在设置里选（body 上的 data-hy-hero），新对话页和对话页一起换：
     art 立绘：   新对话页显出 70%（压 0.3，不显示标题行），对话页显出 20%（压 0.8）；
     sky 彩虹印象：立绘完全盖住（压 1），上面铺几团柔光和一道淡彩虹；对话页收到 --hy-sky-conv。
   两页的滚动区底边齐平、高度不同，所以图和彩虹都按 --hy-stage-h 定大小、从底边往上摆，
   换页时位置分毫不动，只有浓淡在变；两层顶部羽化跟着各自的滚动区走。
   图层固定不变，只动 --hy-sky、--hy-art-wash 和 --hy-reading 三个数——渐变图层本身不能过渡，数可以
   （用 @property 注册过）。--hy-sky 是 0 时彩虹那几层全透明。 */
@property --hy-art-wash { syntax: "<number>"; inherits: true; initial-value: 0.3; }
@property --hy-reading { syntax: "<number>"; inherits: false; initial-value: 0; }
@property --hy-sky { syntax: "<number>"; inherits: true; initial-value: 0; }
/* 彩虹印象的七层：五团柔光、底部一层纸、一道彩虹 */
.hy-look-sky,
body:not([data-ds-dark-theme]) [data-conversation-scroll] {
  --hy-sky-layers:
    radial-gradient(36% 34% at 17% 19%, rgba(var(--hy-glow-cool), calc(0.42 * var(--hy-sky))), rgba(var(--hy-glow-cool), 0)),
    radial-gradient(34% 32% at 83% 14%, rgba(var(--hy-glow-pink), calc(0.44 * var(--hy-sky))), rgba(var(--hy-glow-pink), 0)),
    radial-gradient(30% 22% at 52% 33%, rgba(var(--hy-glow-warm), calc(0.3 * var(--hy-sky))), rgba(var(--hy-glow-warm), 0)),
    radial-gradient(40% 30% at 86% 96%, rgba(var(--hy-glow-soft), calc(0.22 * var(--hy-sky))), rgba(var(--hy-glow-soft), 0)),
    radial-gradient(36% 28% at 10% 94%, rgba(var(--hy-glow-pink), calc(0.16 * var(--hy-sky))), rgba(var(--hy-glow-pink), 0)),
    linear-gradient(180deg, rgba(var(--hy-paper-rgb), 0) 52%, rgba(var(--hy-paper-rgb), calc(0.92 * var(--hy-sky))) 100%),
    radial-gradient(ellipse 80% 92% at 50% 108%, transparent 56%,
      color-mix(in srgb, var(--hy-iris-1) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 65%,
      color-mix(in srgb, var(--hy-iris-2) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 71%,
      color-mix(in srgb, var(--hy-iris-3) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 77%,
      color-mix(in srgb, var(--hy-iris-4) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 83%,
      color-mix(in srgb, var(--hy-iris-5) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 89%,
      color-mix(in srgb, var(--hy-iris-6) calc(var(--hy-sky-arc) * var(--hy-sky)), transparent) 94%,
      transparent 100%);
}
body:not([data-ds-dark-theme]) [data-conversation-scroll],
.hy-look-art {
  --hy-art: url("${ART_URI}");
}
body:not([data-ds-dark-theme]) [data-conversation-scroll] {
  --hy-reading: 0;
  --hy-sky: 0;
  --hy-art-wash: var(--hy-art-wash-hero);
  background-image:
    /* 只压淡对话正文背后的图。两边仍然能看见彩虹或立绘。 */
    linear-gradient(90deg, transparent, rgba(var(--hy-paper-rgb), var(--hy-reading)) 22%, rgba(var(--hy-paper-rgb), var(--hy-reading)) 78%, transparent),
    /* 顶边化进纸里：DSH 的标题行在滚动区外面、是纯纸色，不收一下会切出一道横线 */
    linear-gradient(180deg, rgba(var(--hy-paper-rgb), var(--hy-sky)) 0%, rgba(var(--hy-paper-rgb), 0) 18%),
    var(--hy-sky-layers),
    linear-gradient(180deg, rgb(var(--hy-paper-rgb)) 0%, rgba(var(--hy-paper-rgb), 0) 34%),
    linear-gradient(rgba(var(--hy-paper-rgb), var(--hy-art-wash)), rgba(var(--hy-paper-rgb), var(--hy-art-wash))),
    var(--hy-art);
  background-repeat: no-repeat;
  background-size: 100% 100%, 100% 100%, 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% var(--hy-stage-h), 100% 100%, 100% 100%, auto calc(var(--hy-stage-h) * var(--hy-art-scale));
  background-position: 0 0, 0 0, 0 100%, 0 100%, 0 100%, 0 100%, 0 100%, 0 100%, 0 100%, 0 0, 0 0, var(--hy-art-pos);
  transition: --hy-sky 700ms ease, --hy-art-wash 700ms ease, --hy-reading 700ms ease, --hy-dusk 280ms ease;
}
body:not([data-ds-dark-theme]) [data-phase]:not([data-phase="hero"]) [data-conversation-scroll] {
  --hy-reading: 0.6;
  --hy-art-wash: var(--hy-art-wash-conv);
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase] [data-conversation-scroll] {
  --hy-sky: var(--hy-sky-conv);
  --hy-art-wash: 1;
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [data-conversation-scroll] {
  --hy-sky: 1;
}
@media (prefers-reduced-motion: reduce) {
  body:not([data-ds-dark-theme]) [data-conversation-scroll] { transition: none; }
}

/* 输入卡：只在新对话页（hero）做半透明的纸，让背后的立绘 / 彩虹隐约透出来（0.8，对比页里调定；
   0.13 对着徽记是 0.45，换成立绘后颜色多、透多了字会糊）。
   对话页不透明——那里卡片背后是滚动中的正文，透过去会和输入的字叠在一起。 */
body:not([data-ds-dark-theme]) :is([data-phase="hero"], [data-content-phase="hero"]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]) {
  background-color: rgba(var(--hy-glass-rgb), 0.8);
  transition: background-color 240ms ease, box-shadow 260ms ease;
}
body:not([data-ds-dark-theme]) :is([data-phase="hero"], [data-content-phase="hero"]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]).hy-composer-solid {
  background-color: rgba(var(--hy-glass-rgb), 0.92);
}

/* 输入框：彩虹描边。
   0.22.1：由透明实线边框统一对齐设备像素，避免半像素 padding 在对边分别取整。
   卡片、描边和光晕共用同一个圆弧。22px 的圆角接近原来 28px 超椭圆在对角线处的轮廓。
   描边：一条横向的彩虹渐变铺 200% 宽，挖成一圈，聚焦时把渐变沿边平移过去（background-position 0%→100%）；
   渐变是「色序 ×2 + 首色」，平移一整圈正好接上，没有接缝。
   色序是 --hy-iris-1…6（0.15：樱粉 → 金 → 鹅黄 → 薄荷 → 水青 → 丁香；0.16 的两套换成泡泡的虹彩，没有黄和绿）。
     静置：1.5px、亮度 0.5、没有光晕、不流转；
     聚焦：2.5px、亮度 0.8，6 秒只流转一圈；外面一圈彩虹光晕（强度 0.3、范围 10px）。过渡 200ms。
   光晕层（::before）是同一条渐变的模糊副本：比卡片大出一圈（18px = 范围 × 1.6 + 2），渐变只铺在卡片那块
   （content-box），blur 往外晕，再用蒙版挖掉卡片内部——只留外面那圈，不会染进半透明的输入卡。
   两层同步由聚焦触发，单圈结束后停在完全相同的位置，退出焦点后可重新触发。
   （11 月版在描边层挂 drop-shadow 当光晕，但那层被蒙版挖成了一圈，圈外的投影会被裁掉，实际看不见。）
   0.14 的锥形旋转 + 彩虹模糊光晕（::before）在 0.15.1 撤掉：光晕太厚、颜色也太艳。 */
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]) {
  --hy-iris-radius: 22px;
  border-radius: var(--hy-iris-radius);
  corner-shape: round;
  --hy-iris-ring: linear-gradient(90deg, var(--hy-iris-1), var(--hy-iris-2), var(--hy-iris-3), var(--hy-iris-4), var(--hy-iris-5), var(--hy-iris-6), var(--hy-iris-1), var(--hy-iris-2), var(--hy-iris-3), var(--hy-iris-4), var(--hy-iris-5), var(--hy-iris-6), var(--hy-iris-1));
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"])::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: inherit;
  box-sizing: border-box;
  border: 1.5px solid transparent;
  background-origin: border-box;
  background-image: var(--hy-iris-ring);
  background-size: 200% 100%;
  background-position: 0% 50%;
  background-repeat: no-repeat;
  -webkit-mask: linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
  opacity: 0.5;
  transition: opacity 200ms ease, border-width 200ms ease;
  animation: none;
}
@supports (background-clip: border-area) {
  body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"])::after {
    mask: none;
    background-clip: border-area;
  }
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"])::before {
  content: "";
  position: absolute;
  inset: -18px;
  border-radius: calc(var(--hy-iris-radius) + 18px);
  corner-shape: inherit;
  padding: 18px;
  background-image: var(--hy-iris-ring);
  background-size: 200% 100%;
  background-position: 0% 50%;
  background-repeat: no-repeat;
  background-origin: content-box;
  background-clip: content-box;
  filter: blur(10px);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
  opacity: 0;
  transition: opacity 200ms ease;
  animation: none;
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]) {
  transition: box-shadow 260ms ease, background-color 240ms ease;
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]):focus-within {
  box-shadow: var(--dsw-elevation-soft), var(--hy-focus-halo);
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]):focus-within::after {
  opacity: 0.8;
  border-width: 2.5px;
  animation: hy-flow-x 6s linear 1;
}
body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]):focus-within::before {
  opacity: 0.3;
  animation: hy-flow-x 6s linear 1;
}
@keyframes hy-flow-x {
  from { background-position: 0% 50%; }
  to { background-position: 100% 50%; }
}
@media (prefers-reduced-motion: reduce) {
  body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]):focus-within::after,
  body:not([data-ds-dark-theme]) [data-composer-card]:not([class*="_cardWorkspaceTrigger"]):focus-within::before {
    animation: none;
  }
}

/* 文件树：文件夹打开 / 关闭 —— 帽环的金（0.13 是水青，0.14 起把水青只留给链接与光标） */
body:not([data-ds-dark-theme]) [data-files-entry="directory"] svg[class*="_icon"] {
  color: var(--hy-folder);
}

/* 侧栏会话：选中行和 hover 不再是同一个浅粉——
   左下往右上收的樱粉渐变 + 一根绯红竖线 + 标题转深绯，扫一眼就知道停在哪条。 */
body:not([data-ds-dark-theme]) [data-row-key^="session:"][aria-selected="true"] {
  position: relative;
  background: var(--hy-row-bg) border-box;
  color: var(--hy-row-ink);
}
body:not([data-ds-dark-theme]) [data-row-key^="session:"][aria-selected="true"]::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2.5px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--hy-row-bar);
}
/* 换会话时底色由 prism/rows.js 接管：行自己的底色让开，由列表里的垫底层滑过来 */
body:not([data-ds-dark-theme]) [data-row-key^="session:"][data-hy-sliding] {
  background: none;
}
body:not([data-ds-dark-theme]) [data-row-key^="session:"][data-hy-sliding]::before {
  content: none;
}
[data-hy-row-stage] {
  position: relative;
  isolation: isolate;
}
.hy-row-pill {
  position: absolute;
  z-index: -1;
  box-sizing: border-box;
  border: 0 solid transparent;
  border-radius: 12px;
  background: var(--hy-row-bg) border-box;
  pointer-events: none;
}
.hy-row-pill::before {
  content: "";
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 2.5px;
  border-radius: 999px;
  corner-shape: round;
  background: var(--hy-row-bar);
}
body:not([data-ds-dark-theme]) [data-row-key^="session:"] [class*="_title"] {
  transition: color 160ms ease;
}
/* 新会话的草稿行退场时宿主留一份淡出的副本，底色已经滑走，副本只留文字 */
body:not([data-ds-dark-theme]) [class*="_exits"] > [role="treeitem"][aria-selected="true"] {
  background: none;
}
body:not([data-ds-dark-theme]) [data-row-key^="session:"][aria-selected="true"] [class*="_title"] {
  font-weight: 600;
}
body:not([data-ds-dark-theme]) [data-row-key^="session:"][aria-selected="true"] [class*="_time"],
body:not([data-ds-dark-theme]) [data-row-key^="session:"][aria-selected="true"] [class*="_timestamp"] {
  color: var(--hy-row-time);
}

/* 新会话：云白——回到原生的整宽白按钮（尺寸、布局、快捷键都不动），
   只把图标染成一颗绯红的「＋」。悬停时描边泛起一点樱粉、外面一圈很淡的光，＋ 转 90°。
   0.12 的深红药丸 + 一对白羽太重，而且和下面选中行、发送键的绯红抢在一起。
   折叠成 36px 轨道时只有一个图标，末位的 svg + span 让整组规则都不生效。 */
body:not([data-ds-dark-theme])
  [data-slot="sidebar.session.action"] button:has(> span > span > svg + span) {
  border-color: var(--dsw-alias-border-l2);
  background-color: var(--dsw-alias-bg-layer-1);
  background-image: none;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(43, 32, 40, 0.04);
  transition: border-color 200ms ease, box-shadow 200ms ease, background-color 200ms ease;
}
body:not([data-ds-dark-theme])
  [data-slot="sidebar.session.action"] button:has(> span > span > svg + span) svg {
  color: var(--hy-action);
  transition: rotate 320ms cubic-bezier(0.3, 0.7, 0.3, 1);
}
body:not([data-ds-dark-theme])
  [data-slot="sidebar.session.action"] button:has(> span > span > svg + span):hover {
  border-color: rgba(var(--hy-accent-rgb), 0.5);
  background-color: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 0 0 3px rgba(var(--hy-accent-rgb), 0.08), 0 2px 8px -3px rgba(var(--hy-accent-rgb), 0.35);
}
body:not([data-ds-dark-theme])
  [data-slot="sidebar.session.action"] button:has(> span > span > svg + span):hover svg {
  rotate: 90deg;
}
body:not([data-ds-dark-theme])
  [data-slot="sidebar.session.action"] button:has(> span > span > svg + span):active {
  background-color: var(--dsw-alias-bg-layer-2);
  transform: translateY(0.5px);
}
@media (prefers-reduced-motion: reduce) {
  body:not([data-ds-dark-theme])
    [data-slot="sidebar.session.action"] button:has(> span > span > svg + span),
  body:not([data-ds-dark-theme])
    [data-slot="sidebar.session.action"] button:has(> span > span > svg + span) svg {
    transition: none;
  }
}
/* 发送 / 停止按钮：未就绪时是浅玫瑰底 + 绯红图标，而不是半透明 */
body:not([data-ds-dark-theme]) [data-composer-seat] button[class*="_primary"]:disabled {
  opacity: 1;
  background: var(--hy-action-dim);
  color: var(--hy-action);
}
body:not([data-ds-dark-theme]) [data-composer-seat] button[class*="_primary"]:not(:disabled):hover {
  background: var(--hy-action-hover);
}
/* 按下时轻轻一沉（scale 是独立属性，和组件自己的 transform 叠加，不会互相覆盖） */
body:not([data-ds-dark-theme]) [data-composer-seat] button[class*="_primary"] {
  transition: scale 140ms cubic-bezier(0.3, 0.7, 0.4, 1), background-color 180ms ease;
}
body:not([data-ds-dark-theme]) [data-composer-seat] button[class*="_primary"]:not(:disabled):active {
  scale: 0.92;
}

/* 输入光标：青色发尾 */
body:not([data-ds-dark-theme]) [data-lexical-editor] {
  caret-color: var(--hy-caret);
}

/* 选中文字：一层樱粉薄光，而不是系统蓝 */
body:not([data-ds-dark-theme]) ::selection {
  background-color: rgba(var(--hy-accent-rgb), 0.26);
}

/* ---- 正文排版（助手回答的 markdown）----
   根节点：[class*="_markdown"][data-text-interaction-source]。
   （[data-text-interaction-surface] 是一层 0×0 的空覆盖层，挂在它下面的规则永远不命中。）
   规则：金只做线，彩虹只做光，酒红只给动作——所以粗体用樱粉荧光笔而不是酒红字。 */

/* 标题：深梅色。h1 / h2 下面一根从樱粉过渡到圣金、再淡出的发丝线 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] :is(h1, h2, h3, h4) {
  color: var(--hy-ink);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] :is(h1, h2) {
  padding-bottom: 8px;
  background-image: var(--hy-h-rule);
  background-repeat: no-repeat;
  background-position: left bottom;
  background-size: 100% 1px;
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] h1 {
  background-size: 100% 1.5px;
}
/* h3：前面一颗四芒小星（星芒），樱粉到圣金 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] h3::before {
  content: "";
  display: inline-block;
  width: 0.62em;
  height: 0.62em;
  margin-right: 0.42em;
  vertical-align: 0.04em;
  background: var(--hy-star);
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
}

/* 粗体：樱粉荧光笔，压在字的下半截；跨行时每行各画一段 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] :is(p, li) > strong {
  color: var(--hy-ink-strong);
  background-image: linear-gradient(transparent 62%, rgba(var(--hy-accent-rgb), 0.12) 62%, rgba(var(--hy-accent-rgb), 0.12) 92%, transparent 92%);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  padding: 0 0.08em;
}

/* 列表记号：无序用樱粉，有序用玫瑰色数字 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] ul > li::marker {
  color: var(--hy-marker);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] ol > li::marker {
  color: var(--hy-rose);
  font-weight: 600;
}

/* 引用：左边一根樱粉到深红的光带，底是一张很浅的粉纸 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] blockquote {
  border-left: 0;
  padding: 10px 16px 10px 18px;
  border-radius: 4px 12px 12px 4px;
  background:
    var(--hy-quote-bar) left top / 3px 100% no-repeat,
    var(--hy-quote-bg);
  color: var(--hy-ink-soft);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] blockquote > :first-child {
  margin-top: 0;
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] blockquote > :last-child {
  margin-bottom: 0;
}

/* 分隔线：一根两头淡出的光谱线 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] hr {
  height: 1px;
  border: 0;
  background: linear-gradient(90deg, transparent, rgba(var(--hy-glint-a), 0.5) 18%, rgba(var(--hy-glint-b), 0.55) 50%, rgba(var(--hy-glint-c), 0.42) 82%, transparent);
}

/* 行内代码：玫瑰色字，底沿用 token 的浅粉 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] :not(pre) > code {
  color: var(--hy-rose);
}

/* 表格：圆角卡片 + 粉色表头 + 很淡的斑马纹。
   不动外层 _tableScroll 的 overflow（它靠 hover 才出横向滚动条），只给 table 自己描边。 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--hy-table-line);
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--hy-table-bg);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] th {
  background-color: var(--hy-table-head);
  color: var(--hy-table-head-ink);
  border-bottom-color: var(--hy-table-line);
}
/* 原生单元格是 padding: 10px 16px 10px 0（首列贴左），描了边就得给首列补回左内边距 */
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] :is(th, td):first-child {
  padding-left: 16px;
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] tbody tr:nth-child(even) > td {
  background-color: var(--hy-table-zebra);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] tbody tr:hover > td {
  background-color: var(--hy-table-hover);
}
body:not([data-ds-dark-theme]) [class*="_markdown"][data-text-interaction-source] tbody tr:last-child > td {
  border-bottom: 0;
}

/* 围栏代码块：md-code-block 是全局类，最稳。圆角收一点、外面一圈樱粉细边，
   代码头顶边一根很淡的光谱线；语言标签用玫瑰色。
   实机结构：.md-code-block > _bannerWrap（sticky，底色 bg-base）> [data-code-block-banner]
   （自带底色与 14px 上圆角）> _heading > _language，不是 _banner / _infostring。
   线只能画在代码头上：画在卡片背景上会被这两层底色盖住；代码头随 _bannerWrap 吸顶，线也跟着走。 */
body:not([data-ds-dark-theme]) .md-code-block {
  --dsl-code-block-border-radius: 14px;
  box-shadow: var(--hy-code-ring);
}
body:not([data-ds-dark-theme]) .md-code-block [data-code-block-banner] {
  background-image: linear-gradient(90deg, rgba(var(--hy-glint-a), 0), rgba(var(--hy-glint-a), 0.8) 18%, rgba(var(--hy-glint-b), 0.8) 46%, rgba(var(--hy-glint-c), 0.55) 74%, rgba(var(--hy-glint-c), 0));
  background-repeat: no-repeat;
  background-position: top;
  background-size: 100% 1.5px;
}
body:not([data-ds-dark-theme]) .md-code-block [data-code-block-banner] [class*="_language"],
body:not([data-ds-dark-theme]) .md-code-block [class*="_infostring"] {
  color: var(--hy-rose);
  letter-spacing: 0.04em;
}

/* 代码高亮：shiki 用的是 css-variables 主题，原生浅色是 Open Color 那套亮蓝亮绿。
   换成色板里的颜色——关键字深绯、函数暮紫、常量青碧、字符串薄荷深、参数琥珀、注释梅灰。
   必须写在 body 上（不能写 :root）：原生的值就挂在 body 上，:root 上声明会被它盖住。 */
body:not([data-ds-dark-theme]) {
  --shiki-token-keyword: #B5245A;
  --shiki-token-function: #8A3FA8;
  --shiki-token-constant: #0E7C91;
  --shiki-token-string: #227460;
  --shiki-token-string-expression: #227460;
  --shiki-token-parameter: #925C14;
  --shiki-token-comment: #7D6974;
  --shiki-token-punctuation: #5E4D56;
}

/* 用户气泡：右下角收成小圆角，像一句话从这里说出去；再描一圈很淡的樱粉 */
body:not([data-ds-dark-theme]) [data-message-bubble] {
  border-end-end-radius: 6px;
  box-shadow: var(--hy-bubble-ring);
}

/* ---- 对话框 / 提示 ---- */

/* 模态遮罩：只换 token 里的底色（中性的薄墨），不加毛玻璃、不染粉——
   遮罩的任务是把背景推远，不是再给界面加一层颜色。 */
/* 对话框：从下方 8px、0.965 倍轻轻浮起；顶边一根光谱发丝线。
   用独立的 scale / translate 属性，不碰组件自己的 transform。
   实机有两种，结构一样都是「遮罩与对话框是兄弟」（DOM-HOOKS 里写的 _mask > _dialog 是错的）：
     通用 Modal：body > _root > _mask + _dialog[role=dialog]
     设置面板：  body > _overlay > _mask + _panel[role=dialog][aria-modal=true]
   DSH 0.3 起由插件挂出的弹层（设置面板就是）多包了一层 body > div[data-document-portal][data-plugin]，
   所以每条都写两份：直接挂在 body 上的，和隔一层 portal 的。确认类 Modal 仍直接在 body 下。
   原生都没有入场动画。 */
body:not([data-ds-dark-theme]) > :is([class*="_root"], [class*="_overlay"]) > [role="dialog"]:is([class*="_dialog"], [aria-modal="true"]),
body:not([data-ds-dark-theme]) > [data-document-portal] > :is([class*="_root"], [class*="_overlay"]) > [role="dialog"]:is([class*="_dialog"], [aria-modal="true"]) {
  animation: hy-dialog-in 300ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
  background-image: linear-gradient(90deg, rgba(var(--hy-glint-a), 0), rgba(var(--hy-glint-a), 0.85) 20%, rgba(var(--hy-glint-b), 0.85) 50%, rgba(var(--hy-glint-c), 0.6) 80%, rgba(var(--hy-glint-c), 0));
  background-repeat: no-repeat;
  background-position: top;
  background-size: 100% 2px;
}
@keyframes hy-dialog-in {
  from { opacity: 0; scale: 0.965; translate: 0 8px; }
  to { opacity: 1; scale: 1; translate: 0 0; }
}
/* 遮罩是独立元素，跟着淡入，免得纱比对话框先「啪」地铺满 */
body:not([data-ds-dark-theme]) > :is([class*="_root"], [class*="_overlay"]):has(> [role="dialog"]) > [class*="_mask"],
body:not([data-ds-dark-theme]) > [data-document-portal] > :is([class*="_root"], [class*="_overlay"]):has(> [role="dialog"]) > [class*="_mask"] {
  animation: hy-mask-in 220ms ease-out both;
}
@keyframes hy-mask-in { from { opacity: 0; } to { opacity: 1; } }
/* Toast：暖墨底上一根光谱线，和对话框是同一种光 */
body:not([data-ds-dark-theme]) [class*="_toast"][role="alert"] {
  background-image: linear-gradient(90deg, rgba(var(--hy-glint-a), 0), rgba(var(--hy-glint-a), 0.9) 22%, rgba(var(--hy-glint-b), 0.9) 50%, rgba(var(--hy-glint-a), 0.9) 78%, rgba(var(--hy-glint-a), 0));
  background-repeat: no-repeat;
  background-position: top;
  background-size: 100% 1.5px;
}

/* ---- 新对话页 ---- */

body:not([data-ds-dark-theme]) [data-composer-seat] { --dsw-alias-label-dimmed: #7D6974; }

/* 问候语：深梅色、字重收到 500（展示字不压粗），字距放开一点点。
   这条是底子：两版都不认得时（比如 body 上的标记被宿主清掉）至少还是一行正常的标题。 */
body:not([data-ds-dark-theme]) [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]:not(:has(.hy-prism-host[data-hy-ready])) > span:first-child {
  color: var(--hy-ink);
  font-weight: 500;
  letter-spacing: 0.02em;
}
/* 立绘版：整行标题不显示，把画面让给她 */
body:not([data-ds-dark-theme])[data-hy-hero="art"] [data-phase="hero"] [class*="_headline"] {
  display: none;
}
/* 彩虹印象版：标题换成按时段轮换的问候语（时段由运行时写在 body 的 data-hy-daypart 上）。
   不碰 DSH 的 DOM——原来的字收成 0 号，新句子写在 ::before 里；后面跟手写签名，代替「预览版」徽标。 */
body[data-hy-daypart="morning"] { --hy-greet: var(--hy-greet-morning); }
body[data-hy-daypart="noon"] { --hy-greet: var(--hy-greet-noon); }
body[data-hy-daypart="afternoon"] { --hy-greet: var(--hy-greet-afternoon); }
body[data-hy-daypart="evening"] { --hy-greet: var(--hy-greet-evening); }
body[data-hy-daypart="night"] { --hy-greet: var(--hy-greet-night); }
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [data-conversation-scroll] { container: hy-screen / inline-size; }
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] { max-width: 100%; }
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"] {
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 14px;
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]:not(:has(.hy-prism-host[data-hy-ready])) > span:first-child {
  min-width: 0;
  white-space: normal;
  text-align: center;
  font-size: 0;
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]:not(:has(.hy-prism-host[data-hy-ready])) > span:first-child::before {
  content: var(--hy-current, var(--hy-greet, var(--hy-greet-morning)));
  font-size: clamp(20px, 3.7cqw, 30px);
  line-height: 1.4;
  letter-spacing: 0.04em;
  word-break: normal;
  text-wrap: balance;
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_titleGroup"] > [class*="_previewBadge"] {
  display: none;
}
body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]::after {
  content: "";
  flex: none;
  width: 96px;
  height: 36px;
  translate: 0 4px;
  background: linear-gradient(100deg, var(--hy-rose), var(--hy-action));
  -webkit-mask: url("${SIGN_URI}") center / contain no-repeat;
  mask: url("${SIGN_URI}") center / contain no-repeat;
}
/* 取实际对话栏的宽度，侧栏或右侧文件面板拉开时也能自适应。 */
@container hy-screen (max-width: 620px) {
  body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] { gap: 8px; }
  body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]::after { display: none; }
  body:not([data-ds-dark-theme])[data-hy-hero="sky"] [data-phase="hero"] [class*="_headline"] > [class*="_titleGroup"]:not(:has(.hy-prism-host[data-hy-ready])) > span:first-child::before { font-size: clamp(16px, 4.5cqw, 23px); letter-spacing: 0.015em; }
}
/* 下面那排「工作区 / 模式」压在立绘上：描一圈和底色同色的纸光，不用底板（底板会把她的半身挡成一块方块） */
body:not([data-ds-dark-theme])[data-hy-hero="art"] [data-phase="hero"] :is([class*="_heroWorkspaceRow"], [class*="_heroOptions"]) {
  text-shadow: 0 0 3px rgba(var(--hy-paper-rgb), 0.95), 0 0 10px rgba(var(--hy-paper-rgb), 0.85);
}
/* 徽记在问候语前面慢慢浮着（浮的是外层 hitbox，摆动留给图标本身，两段动画不打架） */
body:not([data-ds-dark-theme]) [data-phase="hero"] [class*="_fishHitbox"] {
  animation: hy-float 6s ease-in-out infinite;
}
@keyframes hy-float {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -3px; }
}

/* 徽记：悬停时像风铃一样摆一下（侧栏与新对话页都生效，深色也保留） */
[class*="_brand"]:hover .hyacine-brand-icon:not(.hy-chime),
[class*="_fishHitbox"]:hover .hyacine-brand-icon:not(.hy-chime) {
  animation: hy-bell-soft 1100ms cubic-bezier(0.3, 0.6, 0.3, 1) both;
}
img.hyacine-brand-icon {
  transform-origin: 50% 10%;
  pointer-events: auto;
}
/* 新对话页的徽记点一下吹泡泡，给个手形光标提示它能点 */
[class*="_fishHitbox"] img.hyacine-brand-icon {
  cursor: pointer;
}
/* 彩蛋：连点三下侧栏徽记（或点一下新对话页的徽记），大幅摆一下。
   新对话页的图标带着宿主的 .fish 类，宿主那条 .fishHitbox:hover .fish 特异度是 (0,3,0)，
   连点时鼠标正悬停着，所以这里要写到 (0,3,2) 才压得住。 */
body img.hyacine-brand-icon.hy-chime[src] {
  animation: hy-bell 1500ms cubic-bezier(0.3, 0.6, 0.3, 1) both;
}
@keyframes hy-bell-soft {
  0% { rotate: 0deg; }
  22% { rotate: 7deg; }
  46% { rotate: -5deg; }
  70% { rotate: 2.5deg; }
  100% { rotate: 0deg; }
}
@keyframes hy-bell {
  0% { rotate: 0deg; }
  12% { rotate: 16deg; }
  28% { rotate: -13deg; }
  44% { rotate: 9deg; }
  60% { rotate: -6deg; }
  76% { rotate: 3deg; }
  100% { rotate: 0deg; }
}

/* ---- 小互动：送出时吹起的肥皂泡 ----
   主视觉里她就在吹泡泡。虹彩边 + 高光；一口气升上去，慢下来的那一刻「啵」地碎掉，
   溅开一圈小水珠，三颗里有一颗还会亮起一颗金色四芒星。
   0.13 那版一卡一卡的：五个关键帧共用一条缓动，而缓动是按段算的——每段都先快后慢，
   泡泡每 30% 的路程就停一下。现在拆成三层、每层一条单段动画：
     i（外层）  只管上升：translate 一段到位，ease-out；
     b（中层）  只管左右晃：正弦样的往返（ease-in-out + alternate），负延迟让它从中线起步；
     span（内层）只管出现与破掉：scale + opacity。
   三层都只动 transform / opacity，全部在合成线程上跑，主线程忙着渲染新消息时也不掉帧。
   挂在 body 上的一次性节点，z-index 950：在对话框（1000）和 Toast（1100）之下，不挡任何操作。
   DSH 0.3 起 ui-theme 给所有元素（含 ::before / ::after）上了 corner-shape: var(--dsw-corner-shape)，
   默认 superellipse(1.5)：border-radius: 50% 会变成圆角方块。宿主自己的圆点、圆钮都单独写回 round，
   主题里该是正圆的东西（泡泡、高光、开屏光晕与光尘、字标下的光、会话选中竖线）也逐条写 corner-shape: round。 */
.hy-burst {
  position: fixed;
  width: 0;
  height: 0;
  z-index: 950;
  pointer-events: none;
}
.hy-burst > i.hy-bubble {
  position: absolute;
  left: 0;
  top: 0;
  animation: hy-rise var(--d) cubic-bezier(0.2, 0.62, 0.32, 1) var(--delay) both;
}
.hy-burst > i.hy-bubble > b {
  position: absolute;
  left: 0;
  top: 0;
  animation: hy-sway var(--p) ease-in-out calc(var(--delay) - var(--p) / 2) infinite alternate;
}
.hy-burst .hy-bb {
  position: absolute;
  left: calc(var(--s) / -2);
  top: calc(var(--s) / -2);
  width: var(--s);
  height: var(--s);
  border-radius: 50%;
  corner-shape: round;
  background: radial-gradient(circle at 62% 70%, rgba(255, 220, 232, 0.5), rgba(255, 255, 255, 0.1) 62%), rgba(255, 255, 255, 0.14);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.75), 0 1px 4px rgba(120, 50, 80, 0.12);
  animation: hy-bubble-life var(--d) linear var(--delay) both;
}
/* 虹彩边：一圈锥形渐变，用 mask 把中间挖空，只留 8% 宽的环 */
.hy-burst .hy-bb::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  corner-shape: round;
  padding: max(1.3px, calc(var(--s) * 0.08));
  background: var(--hy-bubble-rim);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  opacity: 0.85;
}
.hy-burst .hy-bb::after {
  content: "";
  position: absolute;
  left: 19%;
  top: 15%;
  width: 32%;
  height: 20%;
  border-radius: 50%;
  corner-shape: round;
  background: rgba(255, 255, 255, 0.95);
  rotate: -38deg;
}
@keyframes hy-rise {
  from { translate: 0 0; }
  to { translate: var(--x) var(--y); }
}
@keyframes hy-sway {
  from { transform: translateX(calc(var(--w) * -1)); }
  to { transform: translateX(var(--w)); }
}
/* 出现时带一点回弹；88% 之前只是慢慢胀大一点点；最后 12%（约 180ms）一下子胀开、消失 */
@keyframes hy-bubble-life {
  0% { opacity: 0; scale: 0.35; animation-timing-function: cubic-bezier(0.2, 0.8, 0.3, 1.25); }
  9% { opacity: 1; scale: 1; animation-timing-function: linear; }
  88% { opacity: 1; scale: 1.06; animation-timing-function: cubic-bezier(0.2, 0.7, 0.4, 1); }
  100% { opacity: 0; scale: 1.5; }
}
/* 破掉的那一下：一圈六颗小水珠往外溅 */
.hy-burst .hy-drops {
  position: absolute;
  left: calc(var(--s) * -0.9);
  top: calc(var(--s) * -0.9);
  width: calc(var(--s) * 1.8);
  height: calc(var(--s) * 1.8);
  background:
    radial-gradient(circle at 50% 6%, var(--hy-iris-1) 0 1.3px, transparent 1.8px),
    radial-gradient(circle at 89% 28%, var(--hy-iris-2) 0 1.2px, transparent 1.7px),
    radial-gradient(circle at 89% 72%, var(--hy-iris-5) 0 1.3px, transparent 1.8px),
    radial-gradient(circle at 50% 94%, var(--hy-iris-6) 0 1.2px, transparent 1.7px),
    radial-gradient(circle at 11% 72%, var(--hy-iris-1) 0 1.3px, transparent 1.8px),
    radial-gradient(circle at 11% 28%, var(--hy-iris-5) 0 1.2px, transparent 1.7px);
  opacity: 0;
  animation: hy-drops 420ms cubic-bezier(0.15, 0.7, 0.3, 1) calc(var(--delay) + var(--d) * 0.88) both;
}
@keyframes hy-drops {
  0% { opacity: 0; scale: 0.55; }
  25% { opacity: 1; }
  100% { opacity: 0; scale: 1.35; }
}
/* 三颗里有一颗：同一个落点亮起一颗金色四芒星（和 h3 前那颗同形；颜色 --hy-spark-*） */
.hy-burst .hy-spark {
  position: absolute;
  left: -6.5px;
  top: -6.5px;
  width: 13px;
  height: 13px;
  background: linear-gradient(135deg, var(--hy-spark-hi), var(--hy-spark-lo));
  clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
  opacity: 0;
  animation: hy-spark 480ms ease-out calc(var(--delay) + var(--d) * 0.88) both;
}
@keyframes hy-spark {
  0% { opacity: 0; scale: 0.2; rotate: 0deg; }
  35% { opacity: 1; scale: 1; }
  100% { opacity: 0; scale: 0.5; rotate: 60deg; }
}

/* ---- 权限确认：Q 版风堇托着腮趴在对话框上沿 ----
   「确认启用完全权限？」这种要停下来想一想的对话框，她陪你想一下。
   不塞进对话框内部（那里的排版每个版本都可能变）：挂在 body 上、按对话框的位置摆，
   下沿压住对话框顶边 22px，像趴在上面；对话框挪动 / 改变大小时跟着走，关掉就一起拿走。 */
.hy-perm-sticker {
  position: fixed;
  z-index: 1001;
  width: 96px;
  height: auto;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
  filter: drop-shadow(0 3px 6px rgba(90, 40, 70, 0.14));
  transform-origin: 50% 100%;
  animation: hy-sticker-in 560ms cubic-bezier(0.2, 0.9, 0.3, 1.25) 180ms both, hy-sticker-bob 4.6s ease-in-out 900ms infinite;
}
body[data-ds-dark-theme] .hy-perm-sticker { display: none; }
@keyframes hy-sticker-in {
  from { opacity: 0; translate: 0 14px; scale: 0.86; }
  to { opacity: 1; translate: 0 0; scale: 1; }
}
@keyframes hy-sticker-bob {
  0%, 100% { rotate: 0deg; }
  50% { rotate: -2.5deg; }
}
/* 被她趴着的那个对话框：右上角泛起一点晨粉的光，和她连成一片 */
body:not([data-ds-dark-theme]) [role="dialog"].hy-perm.hy-perm {
  background-image:
    linear-gradient(90deg, rgba(var(--hy-glint-a), 0), rgba(var(--hy-glint-a), 0.85) 20%, rgba(var(--hy-glint-b), 0.85) 50%, rgba(var(--hy-glint-c), 0.6) 80%, rgba(var(--hy-glint-c), 0)),
    radial-gradient(120% 90% at 92% -10%, rgba(var(--hy-accent-rgb), 0.12), rgba(var(--hy-accent-rgb), 0) 46%);
  background-repeat: no-repeat;
  background-position: top, 0 0;
  background-size: 100% 2px, 100% 100%;
}

/* ---- 彩蛋：↑↑↓↓←→←→BA，一道晨光扫过 ---- */
.hy-dawn {
  position: fixed;
  inset: 0;
  z-index: 990;
  pointer-events: none;
  overflow: hidden;
  display: grid;
  place-items: center;
  animation: hy-dawn-out 700ms ease-in 3600ms forwards;
}
.hy-dawn::before {
  content: "";
  position: absolute;
  inset: -10% -40%;
  background: linear-gradient(105deg,
    rgba(255, 255, 255, 0) 36%,
    rgba(var(--hy-glint-a), 0.24) 44%,
    rgba(var(--hy-glint-b), 0.28) 50%,
    rgba(var(--hy-glint-a), 0.2) 56%,
    rgba(255, 255, 255, 0) 64%);
  transform: translateX(-60%);
  animation: hy-dawn-sweep 2600ms cubic-bezier(0.3, 0.6, 0.2, 1) forwards;
}
/* 文字底下是一团磨砂的云：毛玻璃 + 径向蒙版羽化掉边，压在什么界面上都读得清 */
.hy-dawn-card {
  position: relative;
  padding: 64px 128px;
  text-align: center;
  background: var(--hy-dawn-card);
  -webkit-backdrop-filter: blur(10px) saturate(120%);
  backdrop-filter: blur(10px) saturate(120%);
  -webkit-mask-image: radial-gradient(closest-side, #000 64%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 64%, transparent 100%);
  opacity: 0;
  animation: hy-dawn-card 900ms cubic-bezier(0.2, 0.7, 0.2, 1) 500ms forwards;
}
.hy-dawn-en {
  margin: 0;
  font: italic 500 30px/1.3 "Cormorant Garamond", "Playfair Display", Georgia, "Times New Roman", serif;
  letter-spacing: 0.01em;
  background-image: var(--hy-brand-name, linear-gradient(100deg, #F2749F 0%, #C9406F 55%, #A81B45 100%));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
.hy-dawn-zh {
  margin: 10px 0 0;
  font-size: 13px;
  letter-spacing: 0.32em;
  color: var(--hy-dawn-ink);
}
@keyframes hy-dawn-sweep { to { transform: translateX(60%); } }
@keyframes hy-dawn-card {
  from { opacity: 0; translate: 0 6px; filter: blur(4px); }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}
@keyframes hy-dawn-out { to { opacity: 0; } }

/* 减动效：浮动、摆动、弹出、飘羽都停下；晨光只留文字淡入淡出 */
@media (prefers-reduced-motion: reduce) {
  body:not([data-ds-dark-theme]) [data-phase="hero"] [class*="_fishHitbox"],
  [class*="_brand"]:hover .hyacine-brand-icon:not(.hy-chime),
  [class*="_fishHitbox"]:hover .hyacine-brand-icon:not(.hy-chime),
  body img.hyacine-brand-icon.hy-chime[src],
  body:not([data-ds-dark-theme]) > :is([class*="_root"], [class*="_overlay"]) > [role="dialog"]:is([class*="_dialog"], [aria-modal="true"]),
  body:not([data-ds-dark-theme]) > [data-document-portal] > :is([class*="_root"], [class*="_overlay"]) > [role="dialog"]:is([class*="_dialog"], [aria-modal="true"]),
  body:not([data-ds-dark-theme]) > :is([class*="_root"], [class*="_overlay"]):has(> [role="dialog"]) > [class*="_mask"],
  body:not([data-ds-dark-theme]) > [data-document-portal] > :is([class*="_root"], [class*="_overlay"]):has(> [role="dialog"]) > [class*="_mask"] {
    animation: none;
  }
  body:not([data-ds-dark-theme]) [data-composer-seat] button[class*="_primary"] {
    transition: none;
  }
  .hy-burst { display: none; }
  .hy-perm-sticker { animation: none; }
  .hy-dawn::before { display: none; }
  .hy-dawn-card { animation: none; opacity: 1; }
}

/* ---- 设置 → 通用设置：风堇 ----
   背景、原句与开屏。背景卡片沿用宿主「外观」的样式，颜色取宿主的 token，
   所以深色外观下也能看（主题本身只在浅色下生效，那时多一句说明）。
   选中态用 :has(input:checked)，不靠组件重渲染。 */
.hy-look {
  display: grid;
  gap: 14px;
  padding: 16px 0;
  font-size: 14px;
  color: var(--dsw-alias-label-primary);
}
.hy-look-head { display: flex; align-items: baseline; gap: 10px; }
.hy-look-note { display: none; font-size: 12.5px; color: var(--dsw-alias-label-caption); }
body[data-ds-dark-theme] .hy-look-note { display: inline; }
.hy-look-group { display: grid; gap: 8px; min-width: 0; }
.hy-look-options { display: flex; gap: 10px; flex-wrap: wrap; align-items: end; container: hy-options / inline-size; min-width: 0; }
.hy-look-options > label:first-child { flex: 2 1 200px; }
.hy-look-options > label:nth-child(2) { flex: 1 0 128px; }
.hy-look-options > label:nth-child(3) { flex: 0 0 90px; }
@container hy-options (max-width: 556px) {
  .hy-look-options > label:first-child { flex-basis: 100%; }
}
@container hy-options (max-width: 340px) {
  .hy-look-options .hy-look-replay { flex: 1 0 100%; }
}
.hy-look-options :is(select, button) {
  font: inherit; font-size: 13px; color: var(--dsw-alias-label-primary);
  padding: 0 10px; min-height: 34px; min-width: 0; max-width: 100%;
  border: 1px solid var(--dsw-alias-border-l2); border-radius: 10px;
  background: transparent; cursor: pointer;
}
.hy-look-options select { width: 100%; text-overflow: ellipsis; }
.hy-look-options :is(option, optgroup) { color: CanvasText; background: Canvas; }
.hy-look-options :is(select, button):hover { background: var(--dsw-alias-interactive-bg-hover); }
.hy-look-options :is(select, button):focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 2px; }
.hy-look-options .hy-look-replay { color: var(--hy-action); background: color-mix(in srgb, var(--hy-action) 6%, transparent); }
body[data-ds-dark-theme] .hy-look-replay { display: none; }
@media (prefers-reduced-motion: reduce) { .hy-look-replay { display: none; } }
.hy-look-label { font-size: 13px; color: var(--dsw-alias-label-secondary); }
.hy-look-pair { container: hy-preview / inline-size; }
.hy-look-toolbar, .hy-look-caption, .hy-look-preview { display: flex; align-items: center; }
.hy-look-toolbar { gap: 6px; justify-content: space-between; }
.hy-look-hint { margin-inline-start: 9px; font-size: 12px; color: var(--dsw-alias-label-caption); }
.hy-look-preview {
  flex: none; padding: 2px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 10px;
}
.hy-look-preview button {
  font: inherit; font-size: 12px; color: var(--dsw-alias-label-secondary);
  min-width: 56px; padding: 3px 9px; line-height: 18px; white-space: nowrap;
  border: 0; border-radius: 7px; cursor: pointer; background: transparent;
  transition: color .16s, background-color .16s;
}
.hy-look-preview button:hover { background: var(--dsw-alias-interactive-bg-hover); }
.hy-look-preview button[aria-pressed="true"] {
  color: var(--hy-action, var(--dsw-alias-label-primary));
  background: color-mix(in srgb, var(--dsw-alias-border-selected) 14%, transparent);
}
.hy-look-preview button:focus-visible { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 1px; }
.hy-look-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.hy-look-card {
  position: relative;
  display: grid;
  gap: 7px;
  padding: 7px 7px 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  min-width: 0;
  text-align: start;
  cursor: pointer;
  transition: border-color 160ms ease, background-color 160ms ease;
}
.hy-look-card:hover { background-color: var(--dsw-alias-interactive-bg-hover); }
.hy-look-card:has(input:checked) {
  border-color: var(--dsw-alias-border-selected);
  background-color: color-mix(in srgb, var(--dsw-alias-border-selected) 9%, transparent);
}
.hy-look-card:has(input:focus-visible) { outline: 2px solid var(--dsw-alias-border-selected); outline-offset: 2px; }
.hy-look-card input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.hy-look-caption { padding: 0 5px; gap: 7px; font-size: 13px; line-height: 20px; }
.hy-look-default {
  padding: 0 5px; font-size: 11px; line-height: 16px; border-radius: 5px;
  background: color-mix(in srgb, currentcolor 6%, transparent);
  color: var(--dsw-alias-label-secondary);
}
.hy-look-tick {
  position: relative; box-sizing: border-box; width: 15px; height: 15px; margin-inline-start: auto;
  border: 1px solid color-mix(in srgb,var(--dsw-alias-label-primary) 28%, transparent);
  border-radius: 50%; corner-shape: round;
}
.hy-look-card:has(input:checked) .hy-look-tick {
  background: var(--hy-action, var(--dsw-alias-border-selected)); border-color: transparent;
}
.hy-look-card:has(input:checked) .hy-look-tick::before {
  content: ""; position: absolute; top: 50%; left: 50%; box-sizing: border-box; width: 4.7px; height: 8.5px;
  border: solid white; border-width: 0 1.6px 1.6px 0; transform: translate(-50%,-61%) rotate(45deg);
}
/* 两张小样取自当前主题。深色模式下仍按它们在浅色页面上的样子预览。 */
body[data-ds-dark-theme] .hy-look-thumb {
  --hy-glow-cool: 226,212,244; --hy-glow-pink: 255,204,221; --hy-glow-warm: 255,222,184;
  --hy-glow-soft: 255,236,243; --hy-paper-rgb: 255,251,252; --hy-sky-arc: 26%;
  --hy-iris-1:#ff8fbf; --hy-iris-2:#ffc97e; --hy-iris-3:#ffe98a;
  --hy-iris-4:#9ee3c4; --hy-iris-5:#7ccbf2; --hy-iris-6:#b49cf0;
}
.hy-look-thumb {
  display:block; width:100%; position:relative; aspect-ratio:2.21; overflow:hidden; isolation:isolate;
  container: hy-thumb / inline-size; border-radius:9px;
  background-color: rgb(var(--hy-paper-rgb)); color:var(--hy-ink,#382933); text-align:left;
  user-select:none; pointer-events:none;
  --mini-spectrum:linear-gradient(92deg,var(--hy-iris-1),var(--hy-iris-2) 31%,var(--hy-iris-4) 61%,var(--hy-iris-5) 78%,var(--hy-iris-6));
}
.hy-look-thumb::after {
  content:""; position:absolute; inset:0; box-shadow:inset 0 0 0 .6px rgba(82,42,64,.13); border-radius:inherit;
}
.hy-look-thumb span { display:block; position:absolute; box-sizing:border-box }
.hy-look-sky { --hy-sky:1; background-image:var(--hy-sky-layers); }
.hy-mini-home,.hy-mini-chat { inset:0; }
.hy-look-art .hy-mini-home {
  background:radial-gradient(ellipse 38% 65% at 72% 42%,rgba(var(--hy-glow-warm),.32),transparent),
    radial-gradient(ellipse 74% 56% at 34% 42%,rgba(var(--hy-glow-cool),.32),rgba(var(--hy-glow-pink),.19) 58%,transparent);
}
.hy-mini-picture { inset:3.5% 3.5% 32.5% 50%; background:var(--hy-art) center / contain no-repeat; }
.hy-look-thumb .hy-mini-heading {
  display:flex; gap:1.7cqw; align-items:center; justify-content:center;
  top:42%; left:8%; width:84%; transform:translateY(-50%);
  color:#80465f; font:400 4.15cqw/1.38 "Hyacine STSong","STSong","华文宋体","Songti SC","SimSun",serif;
}
.hy-look-thumb .hy-mini-heading :is(.hy-mini-badge,.hy-mini-signature,.hy-mini-quote) { position:relative; }
.hy-mini-badge { width:4.7cqw; flex:none; }
.hy-mini-badge img { width:100%; display:block; }
.hy-mini-signature {
  width:13.8cqw; flex:none; aspect-ratio:520/219; background:var(--hy-brand-name, #c43d70);
  mask:url("${SIGN_URI}") center / contain no-repeat;
}
.hy-look-sky .hy-mini-signature { order:1; }
.hy-mini-quote { text-wrap:balance; text-align:center; }
.hy-mini-quote::before { content:var(--hy-current,"要去我的庭院坐坐吗？"); }
.hy-look-art .hy-mini-heading {
  left:7%; width:45%; top:39%; justify-content:start; flex-wrap:wrap; row-gap:1.6cqw; font-size:3.94cqw;
}
.hy-look-art .hy-mini-quote { flex:0 0 100%; text-align:left; }
.hy-mini-heading::after {
  content:""; position:absolute; top:calc(100% + 2cqw); height:max(.6px,.32cqw); width:40%;
  background:var(--mini-spectrum); opacity:.8;
}
.hy-look-art .hy-mini-heading::after { left:0; width:76%; }
.hy-mini-air, .hy-mini-air::before {
  width:5.5cqw; aspect-ratio:1; left:-3%; bottom:90%; border-radius:50%;
  background:radial-gradient(ellipse 21% 12% at 28% 23%,#fff,transparent),
    radial-gradient(closest-side,#fff8 52%,#fffc 86%,transparent),
    conic-gradient(#ffb6d6ab,#c5ebfe,#a3e7e7,#fbecb0,#efb2e0,#c4c4f5,#ffb6d6ab);
}
.hy-mini-air::before { content:""; position:absolute; left:81cqw; bottom:-6cqw; width:3.9cqw; }
.hy-look-art .hy-mini-air { bottom:104%; left:-5%; width:4.45cqw; }
.hy-look-art .hy-mini-air::before { left:36cqw; bottom:0; width:3cqw; }
.hy-mini-air::after { content:"✦"; color:var(--hy-marker,#e0578a); position:absolute; left:8cqw; top:-.7cqw; font:3cqw/1 serif; }
.hy-mini-bar {
  bottom:7%; left:14%; right:14%; height:22%; border:1px solid #fff7; border-radius:3.2cqw;
  background:linear-gradient(#fffdfd,#fffafb) padding-box,var(--mini-spectrum) border-box;
  box-shadow:0 1cqw 3cqw #8f474f12;
}
.hy-mini-bar::before {
  content:""; position:absolute; top:26%; left:4%; width:29%; height:.8cqw; background:#8853633b; border-radius:1cqw;
}
.hy-mini-bar::after { content:"+"; position:absolute; bottom:9%; left:4%; color:#813d57; font:3.8cqw/1 Arial; }
.hy-mini-send {
  width:5cqw; aspect-ratio:1; right:3%; bottom:14%; border-radius:50%; corner-shape:round; background:var(--hy-action-dim,#f2d3de);
}
.hy-mini-send::before { content:"↑"; font:600 3.6cqw/4.5cqw Arial; text-align:center; color:#a91d48; display:block; }
/* 对话预览沿用同一张立绘与同一束虹光，正文下压淡并将输入框收到页底。 */
.hy-mini-chat { opacity:0; transform:translateY(5%); font:400 3.5cqw/1.4 "Microsoft YaHei UI",sans-serif; }
.hy-look-art .hy-mini-chat {
  background:linear-gradient(90deg,transparent,rgba(var(--hy-paper-rgb),.49) 32%,rgba(var(--hy-paper-rgb),.49) 68%,transparent),
    linear-gradient(rgba(var(--hy-paper-rgb),var(--hy-art-wash-conv,.8)),rgba(var(--hy-paper-rgb),var(--hy-art-wash-conv,.8))),
    var(--hy-art) center 45% / auto 102% no-repeat;
}
.hy-mini-request {
  right:13%; top:8%; padding:1.25cqw 2.8cqw; background:#f9e7ed; border-radius:3cqw;
}
.hy-mini-reply { left:13%; top:34%; font-weight:600; }
.hy-look-thumb .hy-mini-thought { display:flex; align-items:center; left:13%; top:51%; gap:1.1cqw; color:var(--hy-action,#a81b45); }
.hy-mini-thought .hy-mini-bell {
  position:relative; width:4.2cqw; aspect-ratio:1;
  background:var(--hy-chime-pin) center / contain no-repeat,var(--hy-chime-body) center / contain no-repeat;
}
.hy-look-pair:has([data-preview="chat"][aria-pressed="true"]) {
  & .hy-mini-chat { opacity:1; transform:none; }
  & .hy-mini-home { opacity:0; transform:translateY(-6%); }
  & .hy-look-sky { --hy-sky: var(--hy-sky-conv,.6); }
  & .hy-mini-bar { transform: translateY(12%) scaleY(.83); }
}
@media(prefers-reduced-motion:no-preference) {
  .hy-mini-home,.hy-mini-chat,.hy-mini-bar { transition:opacity .23s ease,transform .32s cubic-bezier(.2,.78,.2,1); }
  .hy-look-sky { transition:--hy-sky .28s ease; }
}
@container hy-preview (max-width:360px) {
  .hy-look-hint { display:none; }
  .hy-look-cards { gap:7px; }
  .hy-look-card { padding:5px; gap:5px; }
  .hy-look-caption { padding:0 2px; gap:4px; }
}
@container hy-preview (max-width:285px) {
  .hy-look-cards { grid-template-columns:minmax(0,1fr); }
}
@media(forced-colors:active) {
  .hy-look-card input { opacity:1; inset:auto 12px 9px auto; height:16px; width:16px; }
  .hy-look-tick { visibility:hidden; }
  .hy-look-preview [aria-pressed="true"] { outline:1px solid Highlight; }
}

/* 只接管 DSH 提供的独立新会话标题插槽。调暗、停用、嵌入或缺少插槽时保留原布局。 */
.hy-title-slot{display:contents}
.hy-prism-host{display:none}
body:not([data-ds-dark-theme]) [data-phase="hero"] [data-conversation-scroll] [class*="_headline"]:has(.hy-prism-host[data-hy-ready]){
  display:flex;max-width:100%;width:100%;padding:0;gap:0;margin:0;
}
body:not([data-ds-dark-theme]) [data-phase="hero"] [data-conversation-scroll] [class*="_headline"]:has(.hy-prism-host[data-hy-ready]) :is([class*="_fishHitbox"],[class*="_previewBadge"],.hy-inherited-head){
  display:none;
}
body:not([data-ds-dark-theme])[data-hy-hero] [data-phase="hero"] [data-conversation-scroll] [class*="_headline"]>[class*="_titleGroup"]:has(.hy-prism-host[data-hy-ready]){
  flex:none;width:100%;min-width:0;display:block;max-width:100%;padding:0;white-space:normal;text-align:initial;
}
body:not([data-ds-dark-theme])[data-hy-hero] [data-phase="hero"] [data-conversation-scroll] [class*="_headline"]>[class*="_titleGroup"]:has(.hy-prism-host[data-hy-ready])::after,
body:not([data-ds-dark-theme])[data-hy-hero] [data-phase="hero"] [data-conversation-scroll] [class*="_headline"] .hy-title-slot::before{content:none;display:none}
body:not([data-ds-dark-theme]) [data-phase="hero"] [data-conversation-scroll] .hy-prism-host[data-hy-ready]{display:block;width:100%;position:relative}
/* 立绘版的庭院光晕全部乘 --hy-dusk，底下垫着对话页的背景图（平时被 --hy-art-wash:1 盖住）。
   换页时两个数各自过渡，光晕和背景图就能一退一进，不会硬切。 */
@property --hy-dusk{syntax:"<number>";inherits:false;initial-value:0}
body:not([data-ds-dark-theme])[data-hy-hero="art"] [data-phase="hero"] [data-conversation-scroll]:has(.hy-prism-host[data-hy-ready]),
body:not([data-ds-dark-theme])[data-hy-hero="art"] [data-phase="active"] [data-conversation-scroll][data-hy-arriving]{
  --hy-art-wash:1;--hy-dusk:1;
  background-image:
    linear-gradient(0deg,rgba(var(--hy-paper-rgb),var(--hy-dusk)),transparent 29%,transparent 76%,rgba(var(--hy-paper-rgb),var(--hy-dusk))),
    radial-gradient(ellipse 34% 47% at 73% 36%,rgba(var(--hy-glow-warm),calc(.23*var(--hy-dusk))),transparent),
    radial-gradient(ellipse 44% 41% at 66% 38%,rgba(var(--hy-glow-cool),calc(.19*var(--hy-dusk))),transparent),
    radial-gradient(ellipse 55% 43% at 35% 46%,rgba(var(--hy-glow-pink),calc(.12*var(--hy-dusk))),transparent),
    linear-gradient(180deg,rgb(var(--hy-paper-rgb)) 0%,rgba(var(--hy-paper-rgb),0) 34%),
    linear-gradient(rgba(var(--hy-paper-rgb),var(--hy-art-wash)),rgba(var(--hy-paper-rgb),var(--hy-art-wash))),
    var(--hy-art);
  background-size:100% 100%,100% 100%,100% 100%,100% 100%,100% 100%,100% 100%,auto calc(var(--hy-stage-h)*var(--hy-art-scale));
  background-position:0 0,0 0,0 0,0 0,0 0,0 0,var(--hy-art-pos);
}
body:not([data-ds-dark-theme]) [data-phase="hero"] [data-conversation-scroll]:has(.hy-prism-host[data-hy-ready]){
  justify-content:safe center;container-name:hy-screen;container-type:inline-size;
}
body:not([data-ds-dark-theme]) [data-phase="hero"] [data-conversation-scroll]:has(.hy-prism-host[data-hy-ready]) [class*="_heroWorkspaceRow"]{text-shadow:none}
/* 提示文字沿用宿主编辑器的字体。华文宋体只用于问候和标题。 */
.hy-look .hy-look-options+.hy-look-options{margin-top:4px}
.hy-look .hy-extra >label:nth-child(n){flex:1 1 110px}
.hy-look .hy-extra >label:first-child{flex:1.45 1 135px}
.hy-look .hy-extra >label.hy-turn-option{flex:1 0 92px;cursor:pointer}
.hy-look .hy-switch{
  display:flex;gap:8px;align-items:center;justify-content:center;
  min-height:34px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;
  color:var(--dsw-alias-label-primary);font-size:13px;position:relative;
}
.hy-look .hy-switch:hover{background-color:var(--dsw-alias-interactive-bg-hover)}
.hy-look .hy-switch input{
  position:absolute;inset:0;margin:0;opacity:0;width:100%;height:100%;cursor:pointer;
}
.hy-look .hy-switch:has(:focus-visible){outline:2px solid var(--dsw-alias-border-selected);outline-offset:2px}
.hy-look .hy-switch-rail{
  width:30px;height:18px;padding:3px;box-sizing:border-box;flex:none;border-radius:10px;
  background:var(--dsw-alias-label-secondary);pointer-events:none;
}
.hy-look .hy-switch-rail::before{
  content:"";display:block;width:12px;height:12px;border-radius:50%;background:#fff;
  box-shadow:0 1px 2px #54183528;
}
.hy-look .hy-switch input:checked+.hy-switch-rail{background:var(--hy-action,#b41750)}
.hy-look .hy-switch input:checked+.hy-switch-rail::before{transform:translateX(12px)}
.hy-look .hy-switch input:checked~.hy-switch-off,.hy-look .hy-switch input:not(:checked)~.hy-switch-on{display:none}
body[data-ds-dark-theme] .hy-switch input:checked+.hy-switch-rail{background:#bd396b}
@media (forced-colors:active){
  .hy-look .hy-switch-rail{outline:1px solid ButtonText}
  .hy-look .hy-switch-rail::before{background:ButtonText}
}
.hy-look .hy-guide{font-size:12px;color:var(--dsw-alias-label-secondary);margin-top:6px;line-height:1.6}
/* 不启动背景和预览卡片插值。保留输入框获得焦点时的虹光和独立开屏设置。 */
body[data-hy-transitions="off"]:not([data-ds-dark-theme]) [data-conversation-scroll],
body[data-hy-transitions="off"] .hy-look :is(.hy-mini-home,.hy-mini-chat,.hy-mini-bar,.hy-look-sky){
  transition:none;
}
body[data-hy-transitions="off"] .hy-send-scene{display:none}

.hy-look .hy-voices > label:first-child,.hy-look .hy-splash > label:first-child{flex:1 1 132px}
.hy-look .hy-splash > label:nth-child(2){flex:0 0 98px}
.hy-look .hy-voices .hy-choose{flex:none;color:var(--hy-action);white-space:nowrap}
.hy-look .hy-voices-dialog{display:contents}
body[data-ds-dark-theme] .hy-look .hy-choose{color:var(--dsw-alias-label-primary)}
@container hy-options (max-width:340px){
  .hy-look .hy-splash .hy-look-replay{flex:1 0 100%}
  .hy-look .hy-extra >label:first-child{flex-basis:100%}
}

/* 旧标题短暂留在原视口。整个图层不接受鼠标、选区或键盘焦点。 */
.hy-send-scene{position:fixed;z-index:12;overflow:clip;pointer-events:none;user-select:none;contain:strict}
body[data-ds-dark-theme] .hy-send-scene{display:none}
@media(prefers-reduced-motion:reduce){.hy-send-scene{display:none}}
/* 旧标题退场期间保持纸色，光晕同时淡出；标题层退出后背景图再慢慢显出来。 */
body:not([data-ds-dark-theme])[data-hy-hero="art"] [data-phase="active"] [data-conversation-scroll][data-hy-arriving]{
  --hy-dusk:0;
}

/* 风堇的思考短句沿用宿主文字与扫光的颜色、速度和减动效设置。 */
body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) > span:has([data-hy-thought]) {
  max-width:100%;
}
body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) [data-hy-thought] > span {
  display:none !important;
}
body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) [data-hy-thought]::before {
  content:attr(data-hy-thought);
  min-width:0;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) [data-hy-thought][data-hy-elapsed]::after {
  content:attr(data-hy-elapsed);
  margin-inline-start:.85em;
  font-variant-numeric:tabular-nums;
  white-space:nowrap;
  flex:none;
  opacity:.8;
}

/* 樱粉描边。仅接替已换成风堇台词的鲸尾槽，保留原来的文字起点和读屏节点。
   挂扣静止，铃身围绕 (64,32) 摆动。逐秒更新用时不重建图标。 */
@media (forced-colors:none) {
  .hy-mini-bell,
  body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) > span:has([data-hy-thought])
    > span[aria-hidden="true"]:first-child:has(> span + svg[viewBox="0 0 16 16"]) {
    --hy-chime-body:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4IiBmaWxsPSJub25lIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbGluZWNhcD0icm91bmQiPgogIDxwYXRoIGQ9Ik02NCAzM0M0OCAzMyAzOSA0NiAzNCA2NEMzMCA3OSAyNiA4NiAxNyA5MFEyNSAxMDkgNDQgMTAyUTUwIDExMyA2NCAxMjFRNzggMTEzIDg0IDEwMlExMDMgMTA5IDExMSA5MEMxMDIgODYgOTggNzkgOTQgNjRDODkgNDYgODAgMzMgNjQgMzNaIiBmaWxsPSIjZmZmOGY0Ii8+CiAgPHBhdGggZD0iTTY0IDM2QzUyIDUxIDQ4IDc4IDQ0IDEwMlE1MCAxMTMgNjQgMTE5UTc4IDExMyA4NCAxMDJDODAgNzggNzYgNTEgNjQgMzZaIiBmaWxsPSIjZmZlOGYwIi8+CiAgPHBhdGggZD0iTTQ0IDk2UTU0IDEwNiA2NCAxMTBRNzQgMTA2IDg0IDk2TDg0IDEwMlE3OCAxMTMgNjQgMTIxUTUwIDExMyA0NCAxMDJaIiBmaWxsPSIjZjZhNGJhIiBvcGFjaXR5PSIuNzIiLz4KICA8cGF0aCBkPSJNNDQgMTAyQzQ4IDc4IDUyIDUxIDY0IDM2Qzc2IDUxIDgwIDc4IDg0IDEwMiIgc3Ryb2tlPSIjY2MzODY4IiBzdHJva2Utd2lkdGg9IjYiLz4KICA8cGF0aCBkPSJNNjQgMzNDNDggMzMgMzkgNDYgMzQgNjRDMzAgNzkgMjYgODYgMTcgOTBRMjUgMTA5IDQ0IDEwMlE1MCAxMTMgNjQgMTIxUTc4IDExMyA4NCAxMDJRMTAzIDEwOSAxMTEgOTBDMTAyIDg2IDk4IDc5IDk0IDY0Qzg5IDQ2IDgwIDMzIDY0IDMzWiIgc3Ryb2tlPSIjY2MzODY4IiBzdHJva2Utd2lkdGg9IjcuNiIvPgo8L3N2Zz4=");
    --hy-chime-pin:url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij4KICA8cGF0aCBkPSJNNjQgNUw3OCAyMEw2NCAzNUw1MCAyMFoiIGZpbGw9IiNjYzM4NjgiIHN0cm9rZT0iI2NjMzg2OCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CiAgPHBhdGggZD0iTTY0IDhMNzUgMjBINTNaIiBmaWxsPSIjZWE3NDk3Ii8+Cjwvc3ZnPg==");
  }
  body:not([data-ds-dark-theme]) :is([data-chat-running],.hy-status-ghost) > span:has([data-hy-thought])
    > span[aria-hidden="true"]:first-child:has(> span + svg[viewBox="0 0 16 16"]) {
    width:calc(16px + var(--dsh-content-font-delta,0px));
    height:calc(16px + var(--dsh-content-font-delta,0px));
    margin-inline:-1px;
    & > span, & > svg { display:none }
    &::before, &::after {
      content:"";position:absolute;inset:0;pointer-events:none;
      background:var(--hy-chime-pin) center / contain no-repeat;
    }
    &::before {
      background-image:var(--hy-chime-body);
      transform-origin:50% 25%;
      transform:var(--hy-chime-exit,none);
    }
    @media (prefers-reduced-motion:no-preference) {
      [data-chat-running] &::before { animation:hy-chime-sway 4.2s ease-in-out .53s infinite }
    }
  }
}
@keyframes hy-chime-sway {
  0%,27.62%,100% { transform:rotate(0deg) }
  3.1% { transform:rotate(13deg) }
  10.4% { transform:rotate(-6.12deg) }
  17.7% { transform:rotate(2.88deg) }
  24.1% { transform:rotate(-.56deg) }
}

/* 状态行收尾时的残影，只负责淡出。 */
body>.hy-status-ghost{position:fixed;z-index:12;margin:0;pointer-events:none;user-select:none}
body[data-ds-dark-theme] .hy-status-ghost{display:none}
@media(prefers-reduced-motion:reduce){.hy-status-ghost{display:none}}

/* 输入框长高的 150 毫秒里不闪滚动条。 */
[data-input-scroll][data-hy-growing]{overflow:hidden}

/* ---- 开屏：一张晨空的纸 ----
   结构：纸 → 樱粉光晕 → 主视觉 → 掠光 → 彩色光尘 → 名字。
   纸是带一丝粉的白，往下落到粉色的地平线（0.15 起撤掉了顶上那点晴空的凉）。
   配色纪律：除了纸的冷暖，整屏只有「粉与白」，氛围是三件小首饰——
     1. 主视觉背后一团樱粉光晕，右下角藏一点暖橘、左上角藏一点丁香（晨光的色温差，不成形）；
     2. 名字上方一根七色光谱发丝线（彩虹压成 1.5px）；
     3. 三颗 3–4px 的彩色光尘。
   0.19.1：从实际可见的首帧开始，默认播放约 3 秒，其中 720ms 用于渐隐。 */
.hy-intro {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: clamp(24px, 5vw, 110px);
  padding: 4vh 7vw;
  overflow: hidden;
  pointer-events: none;
  background: var(--hy-splash-paper);
  box-sizing: border-box;
  isolation: isolate;
  color-scheme: light;
  font-family: "Microsoft YaHei", system-ui, sans-serif;
  font-weight: 400;
  line-height: 1.4;
  opacity: 1;
  --hy-out: 720ms;
  --hy-ease: cubic-bezier(0.48, 0, 0.35, 1);
}
/* 外层只调透明度。人物和字共用一个原点，不受底层界面布局或缩放影响。 */
.hy-intro-scene {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  padding: inherit;
  display: flex;
  flex-direction: inherit;
  align-items: center;
  justify-content: center;
  gap: inherit;
  z-index: 5;
  transform: scale(1);
  transform-origin: 50% 48%;
}
.hy-intro img { box-sizing: border-box; margin: 0; padding: 0; border: 0; flex: none; }
.hy-intro[data-replay] { animation: hy-intro-in 260ms ease-out both; pointer-events: auto; }
@keyframes hy-intro-in { from { opacity: 0; } to { opacity: 1; } }
/* 重播尚在淡入时也可以平滑地跳过，透明度从当前帧开始。 */
.hy-intro[data-leaving] {
  animation: hy-intro-out var(--hy-out) var(--hy-ease) both;
}
.hy-intro[data-leaving] .hy-intro-scene {
  transform: scale(0.976);
  opacity: 0;
  animation: hy-scene-out var(--hy-out) var(--hy-ease) both, hy-scene-fade calc(var(--hy-out) * 0.78) cubic-bezier(0.4, 0, 0.36, 1) both;
}
/* 先让标题和签名隐去。下层首页开始清晰时，只留下柔光，不会叠着读到两行问候。 */
.hy-intro[data-leaving] .hy-intro-wordmark {
  opacity: 0;
  animation: hy-scene-fade calc(var(--hy-out) * 0.46) cubic-bezier(0.37, 0, 0.28, 1) both;
}
@keyframes hy-scene-out { from { transform: scale(1); } to { transform: scale(0.976); } }
@keyframes hy-scene-fade { from { opacity:1; } to { opacity:0; } }
@keyframes hy-intro-out {
  from { opacity: var(--hy-from, 1); }
  to { opacity: 0; }
}
/* 只遮住原生加载中的一帧。错误态会用错误说明替换 spinner，立即展示。 */
html:has(body > .hy-intro) [data-dsh-boot]:has([data-dsh-boot-spinner]) { visibility: hidden; }
html:has([data-dsh-boot]):not(:has([data-dsh-boot-spinner])) .hy-intro { display: none; }
/* 非自动播放、减少动效或深色时仅保留一枚静止签名，没有额外停留。 */
.hy-intro[data-quiet] { background: var(--hy-splash-paper); }
.hy-intro[data-quiet] .hy-intro-sign {
  opacity: 0.64;
  height: clamp(28px, 4vh, 42px);
  animation: none;
}
.hy-intro[data-quiet="dark"], body[data-ds-dark-theme] .hy-intro { background: var(--dsh-boot-bg, #141318); color-scheme: dark; }
body[data-ds-dark-theme] .hy-intro:not([data-quiet]) > * { visibility: hidden; }
.hy-intro[data-quiet]::after { display: none; }

/* 窄窗口（竖屏 / 窄窗）改回上下排，否则两边都挤 */
@media (max-aspect-ratio: 5/4) {
  .hy-intro {
    flex-direction: column;
    gap: clamp(10px, 2.2vh, 26px);
    padding: 3vh 4vw;
  }
}

/* 舞台：竖构图，只给高度，宽度由 aspect-ratio 推出来。
   比例跟主视觉的像素比例一致（874 / 1100），图刚好铺满舞台。 */
.hy-intro-stage {
  position: relative;
  height: min(80vh, 50vw);
  aspect-ratio: 874 / 1100;
  flex: 0 0 auto;
}
@media (max-aspect-ratio: 5/4) {
  .hy-intro-stage { height: min(62vh, 78vw) }
}

/* 主视觉本体。四边羽化已经烘进 webp 的 alpha 里，这里不再叠蒙版。
   入场放慢半拍：柔和地「对焦」浮现，落定之后才开始极慢地呼吸 */
.hy-intro-art {
  position: relative;
  z-index: 4;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  animation:
    hy-intro-art-in 780ms cubic-bezier(0.23, 0.66, 0.22, 1) 0ms both,
    hy-intro-breathe 5.8s ease-in-out 780ms infinite alternate;
  will-change: transform, opacity, filter;
}
@keyframes hy-intro-art-in {
  0% { opacity: 0; filter: blur(12px) saturate(1.04); transform: scale(1.027) }
  42% { opacity: 1 }
  100% { opacity: 1; filter: blur(0) saturate(1); transform: scale(1) }
}
@keyframes hy-intro-breathe {
  from { transform: scale(1) }
  to { transform: scale(1.014) }
}

/* 背后的樱粉光晕：把主视觉从纸上托起来的一团暖光。
   首饰一：光晕里藏了晨光的色温差——右下一抹暖橘、左上一抹丁香，
   浓度不到一半、没有形状，读出来还是「一团粉色的光」 */
.hy-intro-glow {
  position: absolute;
  z-index: 2;
  inset: -7% -13%;
  /* 用蒙版收边，不用圆角裁：圆角会把左下那团暖光切出一道弧线 */
  -webkit-mask-image: radial-gradient(closest-side, #000 50%, transparent 100%);
  mask-image: radial-gradient(closest-side, #000 50%, transparent 100%);
  background:
    radial-gradient(44% 36% at 70% 22%, rgba(var(--hy-glow-cool), 0.38), rgba(var(--hy-glow-cool), 0) 72%),
    radial-gradient(50% 40% at 30% 80%, rgba(var(--hy-glow-warm), 0.42), rgba(var(--hy-glow-warm), 0) 74%),
    radial-gradient(closest-side,
      rgba(255, 255, 255, 0.9) 0%, rgba(var(--hy-glow-soft), 0.58) 44%, rgba(var(--hy-glow-soft), 0) 80%);
  opacity: 0;
  transform: scale(0.86);
  animation: hy-intro-glow 700ms cubic-bezier(0.22, 0.68, 0.24, 1) 0ms both;
}
@keyframes hy-intro-glow {
  0% { opacity: 0; transform: scale(0.86) }
  55% { opacity: 0.85 }
  100% { opacity: 0.62; transform: scale(1) }
}

/* 掠光：主视觉落定、名字开始登场后，一道很软的斜光慢慢掠过一次。
   峰值压到 0.3、走 0.78 秒——是「拂过」，不是「闪一下」 */
.hy-intro-sheen {
  position: absolute;
  z-index: 5;
  inset: -6%;
  clip-path: ellipse(48% 50% at 50% 50%);
  -webkit-mask-image: radial-gradient(closest-side, #000 46%, rgba(0, 0, 0, 0) 76%);
  mask-image: radial-gradient(closest-side, #000 46%, rgba(0, 0, 0, 0) 76%);
  background: linear-gradient(104deg,
    rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.65) 50%, rgba(255, 255, 255, 0) 70%);
  mix-blend-mode: screen;
  opacity: 0;
  transform: translateX(-36%);
  animation: hy-intro-sheen 780ms cubic-bezier(0.42, 0.2, 0.24, 1) 620ms both;
}
@keyframes hy-intro-sheen {
  0% { opacity: 0; transform: translateX(-36%) }
  22% { opacity: 0.3 }
  62% { opacity: 0.3 }
  100% { opacity: 0; transform: translateX(36%) }
}

/* 底色：带一丝粉的白纸，左下一点桃、右上一点粉，中间一团粉托住主视觉。两种背景共用这一张，不铺彩虹 */
.hy-intro-bg {
  position: absolute;
  inset: -12%;
  z-index: 0;
  background:
    radial-gradient(60% 24% at 22% 102%, rgba(var(--hy-glow-peach), 0.26), rgba(var(--hy-glow-peach), 0) 66%),
    radial-gradient(70% 30% at 80% -4%, rgba(var(--hy-glow-blush), 0.4), rgba(var(--hy-glow-blush), 0) 72%),
    radial-gradient(58% 46% at 46% 42%, rgba(var(--hy-glow-pink), 0.5), rgba(var(--hy-glow-pink), 0) 74%),
    var(--hy-splash-sky);
  opacity: 0;
  animation: hy-intro-wash-in 530ms ease-out both, hy-intro-drift 24s ease-in-out infinite alternate;
  will-change: transform, opacity;
}
@keyframes hy-intro-wash-in { from { opacity: 0 } to { opacity: 1 } }
@keyframes hy-intro-drift {
  from { transform: translate3d(-0.6%, -0.4%, 0) scale(1.02) }
  to { transform: translate3d(0.6%, 0.5%, 0) scale(1.05) }
}

/* 四角压一点点暗（不到 6%）：中间那团才会亮起来，光才有「从画里出来」的感觉 */
.hy-intro::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 7;
  pointer-events: none;
  background: radial-gradient(118% 96% at 46% 44%,
    rgba(255, 255, 255, 0) 54%, rgba(140, 90, 110, 0.06) 100%);
  mix-blend-mode: multiply;
}

/* 首饰三：三颗很小的彩色光尘（桃金 / 水青 / 丁香），位置手写——
   运行时随机的话抽帧就和真机对不上。z 比舞台低，落在脸上的会被主视觉盖住，
   只在羽化边和空白处轻轻发亮 */
.hy-intro-motes {
  position: absolute;
  inset: 0;
  z-index: 4;
  overflow: hidden;
}
.hy-intro-motes i {
  position: absolute;
  left: var(--x);
  top: var(--y);
  width: var(--s);
  height: var(--s);
  margin: calc(var(--s) / -2);
  border-radius: 50%;
  corner-shape: round;
  background: radial-gradient(circle,
    rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.9) 40%, var(--c) 78%);
  box-shadow: 0 0 10px 3px var(--c);
  opacity: 0;
  animation:
    hy-intro-mote-in 680ms ease-out var(--d) both,
    hy-intro-mote-float var(--t) ease-in-out var(--d) infinite alternate,
    hy-intro-mote-glow var(--t) ease-in-out var(--d) infinite alternate;
}
@keyframes hy-intro-mote-in { from { opacity: 0 } to { opacity: var(--o) } }
@keyframes hy-intro-mote-float {
  from { transform: translate3d(0, 4px, 0) }
  to { transform: translate3d(var(--dx), -14px, 0) }
}
@keyframes hy-intro-mote-glow {
  from { filter: brightness(0.85) }
  to { filter: brightness(1.2) }
}
.hy-intro-motes i:nth-child(1) {
  --x: 15%; --y: 66%; --s: 4px; --o: 0.62; --d: 120ms; --t: 15s; --dx: 12px;
  --c: var(--hy-mote-1);
}
.hy-intro-motes i:nth-child(2) {
  --x: 86%; --y: 76%; --s: 4px; --o: 0.55; --d: 270ms; --t: 17s; --dx: -10px;
  --c: var(--hy-mote-2);
}
.hy-intro-motes i:nth-child(3) {
  --x: 64%; --y: 16%; --s: 3px; --o: 0.5; --d: 210ms; --t: 16s; --dx: 9px;
  --c: var(--hy-mote-3);
}

/* 名字：主视觉落定后逐件登场。容器本身不动，每件东西有自己的呼吸 */
.hy-intro-wordmark {
  position: relative;
  z-index: 6;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: clamp(8px, 1.1vh, 14px);
}
@media (max-aspect-ratio: 5/4) {
  .hy-intro-wordmark { align-items: center }
}

/* 首饰二：名字上方的光谱发丝线。彩虹压成 1.5px、64px 宽的一根线，
   樱粉从左进来、金在中间、天青丁香收尾——晨光的色序，落笔最轻的一件 */
.hy-intro-wordmark::before {
  content: "";
  width: 64px;
  height: 1.5px;
  border-radius: 999px;
  corner-shape: round;
  background: linear-gradient(90deg,
    transparent 0%,
    color-mix(in srgb, var(--hy-iris-1) 90%, transparent) 16%,
    color-mix(in srgb, var(--hy-iris-2) 95%, transparent) 38%,
    color-mix(in srgb, var(--hy-iris-4) 85%, transparent) 60%,
    color-mix(in srgb, var(--hy-iris-5) 80%, transparent) 78%,
    transparent 100%);
  transform: scaleX(0);
  animation: hy-intro-rule 390ms cubic-bezier(0.22, 0.68, 0.2, 1) 75ms both;
}
@keyframes hy-intro-rule { to { transform: scaleX(1) } }

/* 艺术字：从轻微的虚浮里落定，带一点向上浮起的动势 */
.hy-intro-logo {
  display: block;
  height: clamp(122px, 21vh, 228px);
  width: auto;
  opacity: 0;
  transform: translateY(11px) scale(0.994);
  filter: drop-shadow(0 10px 22px rgba(150, 40, 90, 0.14)) blur(7px);
  animation: hy-intro-logo 565ms cubic-bezier(0.2, 0.72, 0.22, 1) 108ms both;
}
@keyframes hy-intro-logo {
  0% { opacity: 0; transform: translateY(11px) scale(0.994); filter: drop-shadow(0 10px 22px rgba(150, 40, 90, 0.14)) blur(7px) }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: drop-shadow(0 10px 22px rgba(150, 40, 90, 0.14)) blur(0) }
}

/* 英文签名：等艺术字落定大半再进场，从虚到实，像墨迹显影 */
.hy-intro-sign {
  display: block;
  height: clamp(32px, 5vh, 62px);
  width: auto;
  opacity: 0;
  animation: hy-intro-sign 480ms cubic-bezier(0.22, 0.7, 0.24, 1) 214ms both;
}
@keyframes hy-intro-sign {
  0% { opacity: 0; transform: translateY(10px); filter: blur(5px) }
  100% { opacity: 1; transform: translateY(0); filter: blur(0) }
}

/* 问候只淡入，不改变字距，避免窄窗刚好在换行时跳字。 */
.hy-intro-tag {
  display: block;
  margin-top: clamp(2px, 0.6vh, 8px);
  font-family: "STZhongsong", "Songti SC", "STSong", "Microsoft YaHei", system-ui, sans-serif;
  font-size: clamp(16px, min(1.5vw, 2.5vh), 23px);
  line-height: 1.6;
  letter-spacing: 0.045em;
  color: var(--hy-ink-strong);
  text-wrap: balance;
  max-width: 100%;
  opacity: 0;
  animation: hy-intro-tag 410ms cubic-bezier(0.24, 0.68, 0.24, 1) 302ms both;
}
@keyframes hy-intro-tag {
  0% { opacity: 0; transform: translateY(4px) }
  100% { opacity: 1; transform: translateY(0) }
}

/* 彩蛋：5 月 21 日（风堇登场的日子）副标题下面多一行小字，金色只做字不做底 */
.hy-intro-anniv {
  display: block;
  margin-top: clamp(4px, 0.8vh, 10px);
  font-size: clamp(11px, 1.3vh, 14px);
  letter-spacing: 0.24em;
  color: var(--hy-spark-ink);
  opacity: 0;
  animation: hy-intro-tag 410ms cubic-bezier(0.24, 0.68, 0.24, 1) 388ms both;
}

/* 控制字标占位，宽度不随问候语长短漂移，保证竖屏和矮窗中的底行完整。 */
.hy-intro-wordmark { flex: 0 1 clamp(282px, 31vw, 500px); min-width: 0; }
.hy-intro-logo, .hy-intro-sign { max-width: 100%; object-fit: contain; object-position: left center; }
.hy-intro-anniv { max-width: 100%; }
@media (max-aspect-ratio: 5/4) {
  .hy-intro-stage { height: min(53vh, 78vw); }
  .hy-intro-wordmark { flex: 0 0 auto; max-width: 92vw; text-align: center; gap: min(8px, 1vh); }
  .hy-intro-logo { height: min(16vh, 36vw, 200px); object-position: center; }
  .hy-intro-sign { height: min(4.5vh, 10vw, 54px); object-position: center; }
  .hy-intro-tag { font-size: clamp(15px, 4vw, 22px); }
  .hy-intro-anniv { letter-spacing: 0.08em; }
}
@media (max-height: 520px) {
  .hy-intro-stage { height: min(69vh, 40vw); }
  .hy-intro-wordmark { gap: 4px; }
  .hy-intro-logo { height: min(22vh, 31vw); }
  .hy-intro-sign { height: 6vh; }
  .hy-intro-tag { font-size: 14px; margin-top: 2px; line-height: 1.35; }
  .hy-intro-anniv { margin-top: 0; font-size: 10px; letter-spacing: 0.04em; }
}
@media (max-height: 520px) and (max-aspect-ratio: 5/4) {
  .hy-intro-stage { height: 37vh; }
  .hy-intro-logo { height: 15vh; }
}

/* 开屏只是装饰：系统要求减动效时整层不出现 */
@media (prefers-reduced-motion: reduce) {
  .hy-intro:not([data-quiet]) { display: none }
  .hy-intro[data-quiet] { animation: none; }
}
@font-face{font-family:"Hyacine STSong";src:local("STSong"),local("华文宋体"),local("Songti SC"),local("SimSun");font-weight:400;font-style:normal;font-display:block}
.hy-intro{--pv-avatar:url("data:image/webp;base64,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");--voice:#80465f}
.hy-voice-seat{display:grid;grid-template-columns:minmax(0,1fr);width:100%;align-items:center}
.hy-voice-seat>*{grid-area:1/1}
.hy-voice-copy{opacity:1;transition:opacity .21s ease,translate .27s ease}
.hy-pv-mail{
  --edge:#fa8aaa;
  display:none;justify-self:start;width:min(100%,clamp(279px,26vw,342px));
  margin-top:clamp(5px,1.25vh,16px);
  border:1px solid var(--edge);border-radius:13px;color:var(--voice);
  box-shadow:0 3px 0 #ed789826,0 9px 35px #c83a7a0b;
  background:linear-gradient(140deg,#fffffffa,#fffafcfa);overflow:hidden;
  opacity:0;visibility:hidden;transform:translateY(6px) scale(.987);transform-origin:50% 30%;
  transition:opacity .28s,transform .38s,visibility .28s;
}
.hy-intro[data-wait] .hy-pv-mail{display:block}
.hy-intro[data-wait] :is(.hy-voice-copy){align-self:start}
.hy-intro:is([data-wait="waiting"],[data-wait="ready"]) .hy-voice-copy{opacity:0;translate:0 -4px}
.hy-intro:is([data-wait="waiting"],[data-wait="ready"]) .hy-pv-mail{opacity:1;visibility:visible;transform:none;transition-delay:.1s;transition-timing-function:cubic-bezier(.22,.62,.28,1)}
.hy-pv-mail-head{display:flex;align-items:center;padding:5px 12px 5px 9px;gap:8px;background:#ffdee9;border-bottom:1px solid #fc94b3}
.hy-pv-wink{display:block;width:30px;aspect-ratio:1;border-radius:50%;background:var(--pv-avatar) 0% 0%/300% 100% no-repeat,#ffe9f0;box-shadow:0 0 0 1.5px white;filter:saturate(1.05) contrast(1.1) brightness(.946);image-rendering:auto}
.hy-intro[data-wait="ready"] .hy-pv-wink{background-position:100% 0%;animation:hy-pv-greet .16s steps(2,end) both}
@keyframes hy-pv-greet{from{background-position:0 0}to{background-position:100% 0}}
/* 未显示时底色先盖住宿主，所有入场、退场及伪元素的动画从真正可见时才走。 */
.hy-intro[data-paused],.hy-intro[data-paused] *,.hy-intro[data-paused] *::before,
.hy-intro[data-paused] *::after,.hy-intro[data-paused]::before,.hy-intro[data-paused]::after{animation-play-state:paused!important}
.hy-pv-mail-id{font:600 11px/1.15 "Segoe UI",sans-serif;letter-spacing:.12em;color:#b8315c}
.hy-pv-shapes{margin-left:auto;display:flex;gap:7px;align-items:center}
.hy-pv-shapes i{display:block;width:9px;height:9px}
.hy-pv-shapes i:first-child{border-radius:50%;background:#f3c357}
.hy-pv-shapes i:nth-child(2){border-radius:1px;background:#77c9a3}
.hy-pv-shapes i:last-child{width:11px;height:10px;clip-path:polygon(50% 0,100% 100%,0 100%);background:#44c1d1}
.hy-pv-mail-body{display:grid;gap:12px;padding:12px 9% 18px}
.hy-pv-message{font:400 clamp(20px,1.7vw,24px)/1.45 var(--voice-font);letter-spacing:.05em;height:1.45em;text-align:center;padding-left:1em}
.hy-pv-progress{display:block;height:11px;position:relative;border-radius:30px;box-shadow:0 0 0 1px #fbb4c8;overflow:hidden;padding:1px;background:#fff9fc}
.hy-pv-progress>*{position:absolute;border-radius:inherit;inset:1px;display:block}
.hy-pv-progress i{background:repeating-linear-gradient(53deg,#f499b5 0 10px,#fff0f6 10px 16px);animation:hy-iridescent-stripes 1s linear infinite;animation-play-state:paused}
.hy-intro[data-wait="waiting"] .hy-pv-progress i{animation-play-state:running}
.hy-pv-progress b{background:linear-gradient(90deg,#f693b7,#ffc5a1,#fae196,#8ce0cc,#87d2ef,#c7b0ec);opacity:0;transition:opacity .24s}
.hy-intro[data-wait="ready"] .hy-pv-progress b{opacity:1}
@keyframes hy-iridescent-stripes{to{background-position:40.067px 0}}
@media(max-aspect-ratio:5/4){
  .hy-intro[data-wait] .hy-intro-stage{height:min(37vh,78vw)}
  .hy-intro[data-wait] .hy-intro-logo{width:min(48vw,20vh,295px)}
  .hy-intro[data-wait] .hy-intro-sign{height:clamp(24px,3.2vh,42px)}
  .hy-pv-mail{justify-self:center;width:min(82vw,293px)}
  .hy-intro[data-wait] .hy-voice-copy{align-self:center}
}
@media (max-height:700px) and (max-aspect-ratio:5/4){
  .hy-intro[data-wait] .hy-intro-stage{height:32vh}
  .hy-intro[data-wait] .hy-intro-logo{width:min(42vw,18vh)}
  .hy-intro[data-wait] .hy-intro-sign{height:21px}
}
@media (max-height:680px){
  .hy-pv-mail{margin-top:4px;border-radius:10px}
  .hy-pv-mail-head{padding:4px 10px;gap:7px}
  .hy-pv-mail-id{font-size:10px}.hy-pv-wink{width:24px}
  .hy-pv-mail-body{padding:7px 10% 11px;gap:6px}
  .hy-pv-message{font-size:18px}
  .hy-pv-progress{height:9px}
}
@media (max-height:495px) and (min-aspect-ratio:5/4){
  .hy-intro[data-wait] .hy-intro-logo{width:min(21vw,36vh)}
  .hy-intro[data-wait] .hy-intro-sign{height:19px}
  .hy-intro[data-wait] .hy-pv-mail{width:min(38vw,244px)}
}
@media (max-height:510px) and (max-aspect-ratio:5/4){
  .hy-intro[data-wait] .hy-intro-stage{height:26vh}
  .hy-intro[data-wait] .hy-intro-logo{width:15vh}
  .hy-intro[data-wait] .hy-intro-sign{display:none}
}
.hy-intro{--voice-font:"Hyacine STSong","STSong","华文宋体","Songti SC","SimSun",serif}
.hy-intro .hy-intro-tag{font-family:var(--voice-font);font-weight:400;font-synthesis:none;color:var(--voice);font-size:clamp(17px,min(1.6vw,2.75vh),24px);line-height:1.72;letter-spacing:.05em}
.hy-intro .hy-pv-mail,.hy-intro .hy-pv-mail *{box-sizing:border-box}
.hy-intro .hy-pv-mail{align-self:start}
@media(max-width:700px){.hy-intro .hy-intro-tag{font-size:clamp(15px,3.8vw,21px);letter-spacing:.035em}}
@media(max-height:500px){.hy-intro .hy-intro-tag{font-size:14px;line-height:1.45}}
`;
		const STYLE_ATTR = "data-hyacine-style";
		const BOOK_CSS = ":host{--accent:#ac1e50;--voice:#80465f;--voice-font:\"Hyacine STSong\",\"STSong\",\"华文宋体\",\"Songti SC\",serif;--spectrum:linear-gradient(90deg,#ffa1c6,#ffdf97,#86dbcd,#b3aff9);color-scheme:light}\n*,*::before,*::after{box-sizing:border-box}\nbutton{font:inherit;color:inherit;letter-spacing:inherit;background:none;cursor:pointer;border:0;margin:0}\nbutton:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\n.book{pointer-events:auto;color:#482b3a;border:1px solid #fffbfd;border-radius:20px;box-shadow:0 22px 80px #44243c22;background:#fffcfd;\n  padding:20px 24px 15px;max-width:min(96vw,540px);width:calc(100vw - 32px);max-height:min(90vh,680px);overflow:auto;overscroll-behavior:contain;\n  text-align:left;white-space:normal;letter-spacing:0;font:400 14px/1.5 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif}\n.book[open]{display:flex;flex-direction:column;gap:12px}\n.book::before{position:absolute;content:\"\";inset:0 0 auto;height:2px;background:var(--spectrum)}\n.book::backdrop{background:#42233740;backdrop-filter:blur(7px)}\n.book :is(header,.pin-row,.tabs){display:flex;align-items:center;gap:6px}\n.book header{justify-content:space-between}\n.book :is(h2,p){margin:0}\n.book h2{font-weight:600;font-size:18px}\n.book .readout{font-size:13px;color:#754b60;margin-top:-10px}\n.book button{border-radius:10px;padding:7px 11px;line-height:1.5;flex:none}\n.book .dismiss{display:grid;place-content:center;width:29px;height:29px;font-family:Arial,sans-serif;font-size:20px}\n.book button:hover{background:#f9e8ef;color:#a11b4e}\n.book .tabs{background:#f7eef2;border-radius:12px;padding:4px;gap:0}\n.book .tabs button{flex:1;min-width:0;padding:6px 0;white-space:nowrap;font-size:13px}\n.book .tabs button[aria-pressed=true]{color:var(--accent);background:white;box-shadow:0 1px 5px #78375410}\n.book .options{min-height:85px;max-height:min(42vh,320px);overflow:auto;overscroll-behavior:contain;padding:3px;scrollbar-width:thin;scrollbar-color:#dabecb transparent}\n.book .options button{display:block;width:100%;text-align:left;margin-bottom:5px;border:1px solid transparent;position:relative;padding:9px 30px 9px 12px}\n.book .options button[aria-pressed=true]{border-color:#ef9fbc;background:#fff1f6}\n.book .options button[aria-pressed=true]::after{position:absolute;content:'✓';top:10px;right:12px;color:var(--accent)}\n.book .options strong{display:block;color:var(--voice);font:400 18px/1.5 var(--voice-font)}\n.book .options small{font-size:12px;display:block;color:#826275;line-height:1.6;margin-top:3px}\n.book .pin-row{justify-content:flex-end;gap:12px}\n.book [data-menu-act=\"fixed\"]{background:var(--accent);color:#fff;padding-inline:18px}\n@media(max-width:440px),(max-height:540px){\n  .book{padding:13px 14px;max-height:95vh;width:calc(100vw - 20px)}\n  .book[open]{gap:8px}\n  .book .readout{font-size:12px;margin-top:-3px}\n  .book .options strong{font-size:16px}\n  .book .tabs button{font-size:12px}\n}\n\n.book [data-menu-act=\"fixed\"]:hover{background:#8d133f;color:white}\n.book [data-menu-act=\"fixed\"]:focus-visible{outline-color:white;outline-offset:-4px}";
		const BOOK_HTML = "<dialog class=\"book\" aria-label=\"风堇的时段问候\">\n  <header><h2>选择问候语</h2><button type=\"button\" data-menu-act=\"close\" class=\"dismiss\" aria-label=\"关闭\" autofocus>×</button></header>\n  <p class=\"readout\"></p>\n  <nav class=\"tabs\" aria-label=\"问候时段\"></nav>\n  <div class=\"options\" aria-label=\"问候语和出处\"></div>\n  <div class=\"pin-row\"><button type=\"button\" data-menu-act=\"auto\">随机换一句</button><button type=\"button\" data-menu-act=\"fixed\">固定这句</button></div>\n</dialog>";
		const GARDEN_CSS = "/* 仅用于 theme-hyacine 的标题插槽。窗口取景框和输入栏各自有独立的实测高度。 */\n:host{--voice:#80465f;--voice-font:\"Hyacine STSong\",\"STSong\",\"华文宋体\",\"Songti SC\",\"SimSun\",serif;\n --spectrum:linear-gradient(90deg,transparent,#f087ac 22%,#f8ce65 43%,#71dace 62%,#a6b8fa 78%,transparent);\n --accent:var(--hy-action,#ad214e);--rose:var(--hy-rose,#df457a);--paper:var(--hy-paper,#fffbfc);\n position:relative;box-sizing:border-box;line-height:1.4;font:400 14px/1.5 \"Segoe UI\",\"Microsoft YaHei UI\",sans-serif;\n min-width:0;isolation:isolate;pointer-events:none;color:#472c3a}\n*,*::before,*::after{box-sizing:border-box}\n[hidden]{display:none!important}\nbutton{margin:0;padding:0;background:none;border:none;color:inherit;font:inherit;letter-spacing:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:4px}\n.skin{position:absolute;top:calc(0px - var(--above,0px));left:var(--xshift,0px);width:var(--panel-w,100%);height:var(--panel-h,80vh);isolation:isolate;overflow:clip;pointer-events:none}\n.stage{position:absolute;inset:0;container:stage / size;overflow:clip}\n.scene{position:absolute;inset:0;display:block}\n.welcome{width:100%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:9px;margin-inline:auto;z-index:1}\n.skin .stage .scene .welcome{position:absolute;top:var(--above,0px);left:0;right:0}\n.greeting{display:flex;align-items:center;justify-content:center;max-width:100%}\nh1{margin:0;padding:0}\n.welcome button:not(:disabled){pointer-events:auto}\n.emblem{display:grid;place-items:center;flex:none;border-radius:50%;user-select:none}\n.crest{width:100%;height:100%;display:block;transform-origin:50% 16%;user-select:none}\n.emblem:hover .crest{animation:tinkle .75s ease-in-out}\n@keyframes tinkle{25%{rotate:13deg}60%{rotate:-8deg}85%{rotate:3deg}}\n.signature{flex:none;background:linear-gradient(110deg,var(--rose),var(--accent));mask:var(--hy-sign) center/contain no-repeat}\n.skin[data-reduce] *,.skin[data-reduce] *::before,.skin[data-reduce] *::after{animation:none!important;transition:none!important}\n.skin:is([data-reduce],[data-bubbles=\"still\"]) .prism-air .dew,.skin .greeting.is-speaking .prism-air .dew-b{pointer-events:none}\n.welcome{padding:14px clamp(16px,4cqw,50px) clamp(35px,5.7cqh,54px)}\n.skin[data-mode=\"proposed\"] .greeting{\n  position:relative;isolation:isolate;max-width:100%;gap:clamp(8px,1.3cqw,15px);\n  --bubble:clamp(27px,4cqw,43px)\n}\n.skin[data-mode=\"proposed\"] .greeting h1{\n  min-width:0;color:var(--voice);font:400 clamp(21px,2.95cqw,29px)/1.48 var(--voice-font);\n  letter-spacing:.05em;text-align:center;text-shadow:0 1px 7px #fff4;\n}\n.skin[data-mode=\"proposed\"] .greeting.long-voice h1{font-size:clamp(20px,2.8cqw,28px)}\n.skin[data-palette=\"dusk\"][data-mode=\"proposed\"] .greeting h1{text-shadow:0 0 16px #e477ae35}\n#greeting{display:block;margin-inline:auto;max-width:100%;padding:1px 0;line-height:inherit;letter-spacing:inherit;color:inherit;font:inherit;text-align:center;text-wrap:balance;border-radius:6px}\n#greeting span,#greeting .voice-segment{display:inline-block;white-space:nowrap;color:inherit}\n#sideText{max-width:100%;text-wrap:balance}\n#greeting:hover{color:color-mix(in srgb,var(--voice) 75%,var(--rose))}\n.emblem{width:clamp(27px,3.55cqw,35px);height:auto;aspect-ratio:1}\n.skin[data-mode=\"proposed\"] .greeting .signature{display:inline-block;width:clamp(72px,9.6cqw,96px);height:clamp(31px,4.3cqw,40px);margin-left:1px;translate:0 3px;transition:scale .25s}\n.hero-sign:hover{scale:1.055}\n.hero-sign:focus-visible{scale:1.12;filter:saturate(2)}\n.greeting:has(.hero-sign:focus-visible)::after{content:\"\";position:absolute;inset:-3px -8px -8px auto;width:calc(clamp(72px,9.6cqw,96px) + 12px);border:2px solid var(--accent);border-radius:8px;pointer-events:none}\n.prism-air{position:absolute;pointer-events:none;inset:0;z-index:-1}\n.prism-air i,.prism-glint{display:block;position:absolute;pointer-events:none}\n.dew{\n  aspect-ratio:1;border-radius:50%;width:var(--bubble);rotate:-20deg;\n  background:\n    radial-gradient(ellipse 22% 10% at 29% 17%,#fffffffc,transparent),\n    radial-gradient(ellipse 36% 13% at 67% 85%,#fffdfde6,transparent),\n    radial-gradient(closest-side,transparent 60%,#ffffff38 84%,#fdfbffad 100%),\n    conic-gradient(from -30deg,#ffb6d681,#cce9ff55,#7ce9f577,#f2ebaa75,#f6b9e790,#d5a8ff4d,#ffb6d681);\n  box-shadow:0 0 0 1px #fffefbc9,inset 1px -1px 4px #ffe1f2c9;\n}\n.dew-a{left:-9%;bottom:77%}\n.dew-b{right:-6%;top:80%;width:calc(var(--bubble) * .72)}\n.dew-c{right:21%;bottom:134%;width:calc(var(--bubble) * .42)}\n.skin[data-palette=\"dusk\"] .dew{opacity:.78;box-shadow:0 0 0 1px #fffefb77,inset 1px -1px 4px #ffe1f251,0 0 18px #573a852b}\n.spark{width:clamp(10px,1.6cqw,17px);aspect-ratio:.76;clip-path:polygon(50% 0,59% 32%,68% 42%,100% 50%,68% 57%,59% 68%,50% 100%,41% 68%,32% 57%,0 50%,32% 42%,41% 32%)}\n.spark-a{left:4%;bottom:111%;background:#f277a1}\n.spark-b{right:3%;bottom:115%;background:#3abdd1;scale:.8}\n.spark-c{left:14%;top:114%;background:#e9ad2f;scale:.62}\n.arc-rule{left:21%;right:21%;top:calc(100% + 14px);height:1.5px;background:var(--spectrum);opacity:.78}\n@container stage (max-width:820px){\n  .dew-a{left:-5%;bottom:91%}.dew-b{right:-4%;top:84%}\n  .skin[data-mode=\"proposed\"] .greeting.long-voice h1{font-size:clamp(18px,3cqw,23px)}\n}\n@container stage (max-width:620px){\n  .welcome{padding:16px clamp(15px,5cqw,28px) clamp(31px,5.4cqh,42px)}\n  .skin[data-mode=\"proposed\"] .greeting{gap:clamp(5px,1.5cqw,8px);--bubble:clamp(20px,5.2cqw,29px)}\n  .skin[data-mode=\"proposed\"] .greeting h1,.skin[data-mode=\"proposed\"] .greeting.long-voice h1{font-size:clamp(16px,4.25cqw,22px);letter-spacing:.035em;line-height:1.55}\n  .emblem{width:clamp(21px,6cqw,28px)}\n  .skin[data-mode=\"proposed\"] .greeting .signature{width:clamp(46px,13.6cqw,69px);height:30px;translate:0 1px;margin:0}\n  .greeting:has(.hero-sign:focus-visible)::after{width:calc(clamp(46px,13.6cqw,69px) + 12px)}\n  .arc-rule{top:calc(100% + 10px);left:19%;right:19%}\n  .dew-a{left:-3%;bottom:97%}.dew-b{right:-2%;top:94%}.dew-c{bottom:119%}\n  .spark-a{left:10%}.spark-b{right:5%;bottom:108%}.spark-c{left:12%;top:109%}\n}\n@container stage (max-width:359px){\n  .skin[data-mode=\"proposed\"] .greeting h1,.skin[data-mode=\"proposed\"] .greeting.long-voice h1{font-size:clamp(15px,4.6cqw,16px);letter-spacing:.025em}\n  .welcome{padding-inline:14px}\n}\n@container stage (max-height:480px){\n  .welcome{padding-block:14px 24px}\n  .arc-rule{top:calc(100% + 7px)}\n  .dew-a{bottom:80%}.dew-c{bottom:110%}\n  .spark-a,.spark-b{bottom:96%}.spark-c{top:103%}\n  .skin[data-mode=\"proposed\"] .greeting{--bubble:23px}\n  .skin[data-mode=\"proposed\"] .greeting h1,.skin[data-mode=\"proposed\"] .greeting.long-voice h1{font-size:clamp(15px,3.5cqw,21px)}\n}\n@container stage (max-height:320px){.welcome{padding-block:8px 13px}.arc-rule{top:calc(100% + 4px)}.spark-c,.dew-b{display:none!important}}\n.skin[data-mode] #greeting,.skin[data-mode] #greeting .voice-segment{letter-spacing:inherit;color:inherit}\n.skin[data-mode] #greeting{font-size:inherit;line-height:inherit}\n.skin[data-mode] .greeting h1{font-size:clamp(21px,3.01cqw,30px)}\n.skin[data-mode] .greeting.long-voice h1{font-size:clamp(20px,2.78cqw,27px)}\n.garden-picture{display:none}\n.skin[data-garden] .welcome{\n  position:relative;display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);grid-template-rows:auto;\n  width:min(90cqw,960px);padding:0 0 0 3.8%;gap:0;align-items:center;\n}\n.skin[data-garden] .garden-picture{\n  display:block;isolation:isolate;position:relative;aspect-ratio:1144/1000;\n  width:min(100%,59cqh,528px);justify-self:center;align-self:center;\n}\n.garden-art{position:absolute;inset:0;background:var(--hy-art) center/contain no-repeat;pointer-events:none;filter:drop-shadow(0 12px 18px #9659810b)}\n.garden-picture::before{\n  content:\"\";position:absolute;inset:5% -4% 1%;z-index:-1;\n  background:radial-gradient(ellipse,rgba(var(--hy-glow-warm),.26),rgba(var(--hy-glow-pink),.10) 48%,transparent 70%);\n}\n.garden-picture{pointer-events:none;user-select:none}\n.skin[data-garden][data-mode] .greeting{\n  display:grid;grid-template-columns:auto auto 1fr;grid-template-areas:\"mark sign .\" \"quote quote quote\";\n  align-content:center;justify-content:start;align-items:center;justify-items:start;\n  column-gap:7px;row-gap:clamp(13px,2cqh,20px);width:100%;padding:0;\n  transform:translateY(-2%);--bubble:clamp(21px,3.3cqw,34px);\n}\n.skin[data-garden][data-mode] .greeting .emblem{grid-area:mark;align-self:center;width:clamp(25px,3cqw,32px);height:auto}\n.skin[data-garden][data-mode] .greeting .signature{\n  grid-area:sign;align-self:center;width:clamp(75px,9cqw,93px);height:clamp(30px,4cqw,39px);\n  margin:0;translate:0 1px;background:linear-gradient(98deg,#dd5b87,var(--rose))\n}\n.skin[data-garden][data-mode] .greeting:has(.hero-sign:focus-visible)::after{\n  inset:-6px auto auto calc(clamp(25px,3cqw,32px) + 3px);height:calc(clamp(30px,4cqw,39px) + 10px);width:calc(clamp(75px,9cqw,93px) + 6px);\n}\n.skin[data-garden][data-mode] .greeting h1,.skin[data-garden][data-mode] .greeting.long-voice h1{\n  grid-area:quote;max-width:100%;min-width:0;justify-self:start;letter-spacing:.055em;line-height:1.51;\n  text-align:left;font-size:clamp(22px,2.86cqw,31px);\n}\n.skin[data-garden][data-mode] .greeting.long-voice h1{font-size:clamp(21px,2.54cqw,28px)}\n.skin[data-garden] #greeting{text-align:left;margin:0;text-wrap:balance}\n.skin[data-garden] .prism-air .arc-rule{left:0;right:auto;width:min(78%,243px);top:calc(100% + 22px);opacity:.82;background:linear-gradient(90deg,#f29ab8 0%,#f9d672 30%,#8bded0 58%,#afbef5 80%,transparent)}\n.skin[data-garden] .prism-air .spark-c{top:calc(100% + 12px);left:min(76%,228px);width:15px}\n.skin[data-garden] .prism-air .spark-a{left:-10%;bottom:99%;width:12px}\n.skin[data-garden] .prism-air .spark-b{right:17%;bottom:112%;width:13px}\n.skin[data-garden] .prism-air .dew-a{left:-12%;bottom:136%}\n.skin[data-garden] .prism-air .dew-b{right:8%;top:-28%}\n.skin[data-garden] .prism-air .dew-c{right:42%;bottom:-69%}\n@container stage (max-width:900px){\n  .skin[data-garden] .welcome{width:91cqw;padding-left:2.4%}\n  .skin[data-garden][data-mode] .greeting h1,.skin[data-garden][data-mode] .greeting.long-voice h1{font-size:clamp(20px,2.9cqw,25px)}\n}\n@container stage (max-width:660px) and (min-height:461px){\n  .skin[data-garden] .scene{padding-bottom:2cqh}\n  .skin[data-garden] .welcome{\n    width:100%;display:flex;flex-direction:column-reverse;padding:0 0 clamp(21px,4cqh,40px);gap:clamp(1px,1.4cqh,14px)\n  }\n  .skin[data-garden] .garden-picture{width:min(86cqw,45cqh,max(145px,(100cqh - 339px)*1.144));flex:none}\n  .skin[data-garden][data-mode] .greeting{\n    display:flex;gap:clamp(5px,1.45cqw,9px);width:max-content;max-width:calc(100% - 29px);\n    justify-content:center;--bubble:21px;transform:none\n  }\n  .skin[data-garden][data-mode] .greeting h1,.skin[data-garden][data-mode] .greeting.long-voice h1{\n    font-size:clamp(16px,4.58cqw,23px);letter-spacing:.035em;text-align:center\n  }\n  .skin[data-garden] #greeting{margin:auto;text-align:center}\n  .skin[data-garden][data-mode] .greeting .emblem{width:clamp(21px,6cqw,27px)}\n  .skin[data-garden][data-mode] .greeting .signature{width:clamp(46px,13.6cqw,76px);height:30px}\n  .skin[data-garden] .prism-air .arc-rule{width:60%;left:20%;top:calc(100% + 9px);background:var(--spectrum)}\n  .skin[data-garden] .prism-air .spark-c{left:15%;top:100%}\n  .skin[data-garden] .prism-air .dew-a{left:1%;bottom:127%}\n  .skin[data-garden] .prism-air .dew-b{right:0;top:95%}\n  .skin[data-garden] .prism-air .dew-c{display:none}\n  .skin[data-garden] .prism-air .spark-a{left:11%;bottom:111%}\n  .skin[data-garden] .prism-air .spark-b{right:3%;bottom:131%}\n  .skin[data-garden][data-mode] .greeting:has(.hero-sign:focus-visible)::after{\n    inset:-2px -4px 0 auto;height:100%;width:calc(clamp(46px,13.6cqw,76px) + 6px)\n  }\n}\n@container stage (max-height:560px) and (min-width:661px){\n  .skin[data-garden] .garden-picture{width:min(100%,49cqh)}\n  .skin[data-garden] .scene{padding-bottom:1cqh}\n  .skin[data-garden][data-mode] .greeting h1,.skin[data-garden][data-mode] .greeting.long-voice h1{font-size:clamp(18px,2.6cqw,23px)}\n}\n@container stage (max-height:460px){\n  .skin[data-garden] .scene{padding:0}\n  .skin[data-garden] .welcome{width:min(94cqw,740px);padding:2px 0 7px 2%;grid-template-columns:55% 45%}\n  .skin[data-garden] .garden-picture{width:min(100%,46cqh)}\n  .skin[data-garden][data-mode] .greeting{row-gap:4px}\n  .skin[data-garden][data-mode] .greeting .emblem{width:19px}\n  .skin[data-garden][data-mode] .greeting .signature{width:56px;height:21px}\n  .skin[data-garden][data-mode] .greeting h1,.skin[data-garden][data-mode] .greeting.long-voice h1{font-size:clamp(15px,2.6cqw,19px);letter-spacing:.012em;line-height:1.37}\n  .skin[data-garden] .prism-air .arc-rule{top:calc(100% + 7px);width:52%}\n  .skin[data-garden] .prism-air :is(.spark,.dew){display:none}\n}\n@container stage (max-height:460px) and (max-width:420px){\n  .skin[data-garden] .welcome{grid-template-columns:64% 36%}\n}\n/* 玻璃泡：底色透明，内缘有彩色折射，白色高光浮在表面。 */\n.greeting .prism-air .dew,.loose-drop{\n  --distance:clamp(6px,min(1.75cqw,2.4cqh),18px);\n  --radius:50%;\n  aspect-ratio:1;border-radius:var(--radius);\n  background:\n    radial-gradient(ellipse 52% 33% at 51% 70%,#fff2,transparent 85%),\n    radial-gradient(circle at 50% 51%,#ffffff20 0 35%,#fff2 62%,#fffbfc51 76%,#ffffffe8 96%),\n    radial-gradient(ellipse 58% 43% at 29% 18%,#ffd4e647,transparent 100%);\n  border:.8px solid #fffaffdb;\n  box-shadow:inset 1px 1px 1.5px #fffe, inset -1px -1.5px 2.2px #f3e1ffba,0 2px 8px #e893c020,0 0 1px #fff;\n  isolation:isolate;\n}\n:is(.prism-air .dew,.loose-drop)::before,:is(.prism-air .dew,.loose-drop)::after{\n  content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none\n}\n:is(.prism-air .dew,.loose-drop)::before{\n  background:conic-gradient(from 12deg,#ffb5daaa,#ffc3d1b9 9%,#fff7cbb3 18%,#85e9e9cf 29%,#97d5ffcf 35%,#afa7f598 47%,#ffc6edd1 55%,#ffc1bfcc 65%,#f8e7ad8c 78%,#b8eaffb1 88%,#ffb5daaa);\n  -webkit-mask-image:radial-gradient(closest-side,#0000 19%,#0003 48%,#0009 74%,#000 91%,#0003 100%);\n  mask-image:radial-gradient(closest-side,#0000 19%,#0003 48%,#0009 74%,#000 91%,#0003 100%);\n}\n:is(.prism-air .dew,.loose-drop)::after{\n  background:\n   radial-gradient(ellipse 19% 8% at 36% 13%,#fff 17%,#fffffff2 51%,transparent 96%),\n   radial-gradient(circle closest-side at 18% 22%,white 0 17%,transparent 34%),\n   radial-gradient(ellipse 25% 6% at 57% 90%,#fffd 10%,transparent 88%),\n   radial-gradient(ellipse 4% 17% at 89% 62%,#fffffff0 9%,transparent 93%),\n   radial-gradient(ellipse 45% 14% at 41% 30%,#fff6,transparent 96%);\n}\n.skin[data-palette=\"dusk\"] :is(.prism-air .dew,.loose-drop){border-color:#fff7fb80;opacity:.77;\n  box-shadow:0 0 0 .6px #fffbfc2e,inset 1px 1px 2px #ffffffe6,inset -1.5px -1px 2px #e9bde9a1,0 0 13px #e0c2f124}\n.skin[data-palette=\"dusk\"] .prism-air .dew::before{opacity:.78}\n.dew-a{--pace:6.8s;--delay:-1.7s;--sign-x:1}\n.dew-b{--pace:5.45s;--delay:-1.3s;--sign-x:-1}\n.dew-c{--pace:4.85s;--delay:-3.9s;--sign-x:-1}\n.dew-d{--pace:7.1s;--delay:-3.35s;left:-13%;bottom:83%;width:calc(var(--bubble)*.39)}\n.dew-e{--pace:8.25s;--delay:-.9s;right:-11%;bottom:16%;width:calc(var(--bubble)*.32)}\n.dew-d,.dew-e{display:none!important}\n.skin[data-bubbles=\"lively\"]:not([data-reduce]) :is(.dew-d,.dew-e){display:block!important}\n.skin[data-garden] .dew-d{left:1%;bottom:103%}\n.skin[data-garden] .dew-e{right:0;bottom:57%}\n.skin[data-bubbles=\"calm\"] .greeting .prism-air .dew{--distance:clamp(3px,.65cqw,7px)}\n.skin[data-bubbles=\"calm\"] .prism-air .dew-a{--pace:9.4s}\n.skin[data-bubbles=\"calm\"] .prism-air .dew-b{--pace:8.1s}\n.skin[data-bubbles=\"calm\"] .prism-air .dew-c{--pace:7.6s}\n.skin:not([data-bubbles=\"still\"]) .prism-air .dew{animation:float-dew var(--pace) cubic-bezier(.43,0,.53,1) var(--delay) infinite}\n.skin:not([data-bubbles=\"still\"]) .prism-air .dew::before{animation:shift-iris calc(var(--pace)*2.3) linear var(--delay) infinite}\n.skin:not([data-bubbles=\"still\"]) .prism-air .dew::after{animation:glance calc(var(--pace)*.97) ease-in-out var(--delay) infinite}\n.skin[data-bubbles=\"lively\"] .prism-air :is(.dew-d,.dew-e){animation-name:satellite;animation-timing-function:linear}\n.skin[data-bubbles=\"lively\"] .prism-air .spark{animation:faint-star 4.7s ease-in-out infinite}\n.skin[data-bubbles=\"lively\"] .prism-air .spark-b{animation-delay:-2.2s;animation-duration:3.7s}\n.skin[data-bubbles=\"lively\"] .prism-air .spark-c{animation-delay:-1s;animation-duration:5.3s}\n.skin .prism-air .dew{transition:opacity .23s ease}\n.skin .prism-air :is(.dew-a,.dew-b,.dew-c){pointer-events:auto;cursor:pointer}\n.skin .greeting.is-speaking .prism-air :is(.dew-b,.dew-e,.spark-b){opacity:.08!important}\n.skin[data-garden] .greeting.is-speaking .prism-air :is(.dew-a,.dew-d,.spark-a){opacity:.05!important}\n.skin:is([data-asleep],[data-typing]) .prism-air :is(.dew,.spark),\n.skin:is([data-asleep],[data-typing]) .prism-air .dew::before,\n.skin:is([data-asleep],[data-typing]) .prism-air .dew::after{animation-play-state:paused}\n@keyframes float-dew{\n  0%,100%{transform:translate3d(0,0,0) scale(.96)}\n  23%{transform:translate3d(calc(var(--distance)*-.52*var(--sign-x)),calc(-.80*var(--distance)),0) scale(1.035)}\n  53%{transform:translate3d(calc(var(--distance)*.27*var(--sign-x)),calc(-1.14*var(--distance)),0) scale(1.075)}\n  79%{transform:translate3d(calc(var(--distance)*.40*var(--sign-x)),calc(-.30*var(--distance)),0) scale(1)}\n}\n@keyframes shift-iris{to{transform:rotate(1turn)}}\n@keyframes glance{0%,100%{transform:rotate(-7deg);opacity:.83}45%{transform:rotate(17deg);opacity:1}70%{transform:rotate(9deg);opacity:.9}}\n@keyframes faint-star{0%,100%{opacity:.94}17%{opacity:.56}31%{opacity:1}60%{opacity:.84}73%{opacity:.54}83%{opacity:1}}\n@keyframes satellite{\n  0%,10%{opacity:0;transform:translate3d(-4px,10px,0) scale(.48)}\n  27%{opacity:.88;transform:translate3d(4px,-3px,0) scale(.89)}\n  49%{opacity:.67;transform:translate3d(0,-27px,0) scale(1.08)}\n  70%{opacity:.9;transform:translate3d(7px,-45px,0) scale(.94)}\n  84%,100%{opacity:0;transform:translate3d(1px,-64px,0) scale(.48)}\n}\n.air-burst{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:5;contain:layout paint}\n.air-burst i{position:absolute;pointer-events:none;display:block;border-radius:50%;left:0;top:0}\n.air-burst .loose-drop{rotate:-18deg}\n.air-burst .glassy-star{border-radius:0}\n.air-burst .pearl{box-shadow:0 0 4px #fff9}\n.ripple{border:1px solid #ffffffe1;box-shadow:0 0 7px #fca6d166,inset 0 0 6px #fec2cd94}\n@container stage (max-width:850px){\n  .dew-d{left:-1%;bottom:147%}.dew-e{right:1%;bottom:93%}\n}\n@container stage (max-width:660px){\n  .greeting .prism-air .dew{--distance:8px}\n  .dew-d,.skin[data-garden] .dew-d{left:16%;bottom:94%}\n  .dew-e,.skin[data-garden] .dew-e{right:12%;bottom:86%}\n  .prism-air .dew-a{left:-1.5%;bottom:99%}\n  .prism-air .dew-b{right:-1.35%;top:99%}\n}\n@container stage (max-height:460px){\n  .skin[data-bubbles=\"lively\"]:not([data-reduce]) .prism-air :is(.dew-d,.dew-e){display:none!important}\n  .greeting .prism-air .dew{--distance:6px}\n}\n@media(forced-colors:active){.face-card{forced-color-adjust:none}}\n\n@container stage (min-width:851px){\n  .skin[data-hy-hero=\"sky\"] .dew-b{right:min(-8%,calc(-1 * var(--bubble) - 12px));top:85%}\n  .skin[data-hy-hero=\"sky\"] .dew-a{left:min(-9%,calc(-1 * var(--bubble) - 10px))}\n  .skin[data-hy-hero=\"sky\"] .dew-e{right:min(-13%,calc(-1.5 * var(--bubble) - 13px));bottom:46%}\n}\n@container stage (max-width:850px){\n  .skin[data-hy-hero=\"sky\"] .prism-air .dew-b{top:calc(100% + 12px);right:0}\n}\n@container stage (max-width:660px) and (min-height:461px){\n  .skin[data-garden] .prism-air .dew-b{top:calc(100% + 9px);right:1%}\n  .skin[data-garden] .prism-air .dew-d{display:none!important}\n}\n.voice-only{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden;pointer-events:none}\n.face-card{\n  --edge:#f48eae;--ink:#c9527a;--pink:#fc86aa;--gold:#eaa53d;--base:#fffafd;\n  position:absolute;z-index:7;pointer-events:none;isolation:isolate;\n  border-radius:14px;background:\n    radial-gradient(ellipse at 100% 110%,#f0eafe9a,transparent 60%),\n    linear-gradient(130deg,#fffffffb,#fff6faed 60%,#fffaf8f5);\n  border:1.5px solid var(--edge);\n  box-shadow:inset 0 0 0 2px #fffc,0 3px #e7548724,0 10px 35px #c34d7921;\n  transform-origin:var(--tip) 100%;\n}\n.face-card::after{\n  content:'';position:absolute;bottom:-6px;left:var(--tip);width:10px;height:10px;\n  translate:-50% 0;rotate:45deg;background:var(--base);border:solid var(--edge);\n  border-width:0 1.5px 1.5px 0;border-radius:0 0 2px 0;z-index:-1\n}\n.face-toolbar{height:25px;display:flex;align-items:center;justify-content:space-between;padding:2px 11px 0}\n.face-toolbar span{\n  color:var(--ink);font:600 9px/1.39 \"Segoe UI\",sans-serif;letter-spacing:.125em;\n  padding:0 6px 1px;border-radius:12px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--edge) 72%,transparent);\n}\n.status-hearts{width:35px;height:9px;fill:var(--pink)}\n.status-hearts use:nth-of-type(1){opacity:.4}.status-hearts use:nth-of-type(2){opacity:.69}\n.status-hearts use{animation:heart-on 1.8s ease-in-out infinite}\n.status-hearts use:nth-of-type(2){animation-delay:.17s}\n.status-hearts use:nth-of-type(3){animation-delay:.34s}\n@keyframes heart-on{0%,50%,100%{translate:0 0}17%{opacity:1;translate:0 -1.6px}}\n#pixelPortrait{position:absolute;inset:24px 8% 14px;display:grid;place-items:center}\n.face-pixels{width:100%;max-height:100%;display:block;filter:drop-shadow(0 1px .15px var(--base))}\n.pix-ink{fill:var(--ink)}.pix-pink{fill:var(--pink)}.pix-light{fill:var(--base)}.pix-gold{fill:var(--gold)}\n.gingham{position:absolute;bottom:0;left:0;right:0;height:9px;overflow:hidden;border-radius:0 0 12px 12px;\n background:repeating-linear-gradient(45deg,#fff4 0 5px,transparent 5px 10px),\n  repeating-linear-gradient(-45deg,#fffa 0 5px,transparent 5px 10px),var(--edge);\n clip-path:polygon(0% 0%,100% 0%,100% 55%,98% 100%,2% 100%,0% 55%)}\n.face-card.tiny{border-radius:10px}\n.face-card.tiny :is(.face-toolbar,.gingham){display:none}\n.face-card.tiny #pixelPortrait{inset:3px 7%}\n.skin[data-palette=\"dusk\"] .face-card{--edge:#c86c91;--ink:#ffd8e6;--pink:#fd92b9;--gold:#ffd587;--base:#483042;\n  background:linear-gradient(133deg,#493446fa,#382937fa 55%,#45304bfa);\n  box-shadow:0 8px 27px #1308183b,0 3px #953e7540,inset 0 0 0 2px #ffeff608}\n@media(forced-colors:active){.face-card{background:Canvas;border-color:CanvasText}.face-pixels path{fill:CanvasText}}";
		const GARDEN_HTML = "<div class=\"skin\" data-mode=\"proposed\" data-palette=\"blossom\">\n  <div class=\"stage\">\n    <div class=\"scene\">\n          <div class=\"welcome\">\n            <div class=\"greeting\">\n  <div class=\"prism-air\" aria-hidden=\"true\">\n    <i class=\"dew dew-a\"></i><i class=\"dew dew-b\"></i><i class=\"dew dew-c\"></i><i class=\"dew dew-d\"></i><i class=\"dew dew-e\"></i>\n    <i class=\"spark spark-a\"></i><i class=\"spark spark-b\"></i><i class=\"spark spark-c\"></i>\n    <i class=\"arc-rule\"></i>\n  </div>\n  <button type=\"button\" class=\"emblem\" data-act=\"bubbles\" aria-label=\"风铃徽记，吹一串虹光泡泡\" title=\"吹泡泡\"><img class=\"crest\" alt=\"\" ></button>\n  <h1 aria-live=\"polite\"><button id=\"greeting\" type=\"button\" data-act=\"next\" aria-label=\"换一句问候\"></button></h1>\n  <button type=\"button\" class=\"signature hero-sign\" data-act=\"face\" aria-label=\"Hyacine 签名，点一下看像素颜文字，再点换表情\" title=\"点一下打招呼，再点换表情\"></button>\n</div>\n<div class=\"garden-picture\" role=\"img\" aria-label=\"昏光庭院里的风堇和小伊卡\">\n  <div class=\"garden-art\" aria-hidden=\"true\"></div>\n</div>\n      </div>\n    </div>\n<div class=\"face-card\" id=\"faceCard\" hidden aria-hidden=\"true\">\n  <div class=\"face-toolbar\">\n    <span>HYACINE</span>\n    <svg viewBox=\"0 0 29 7\" class=\"status-hearts\" shape-rendering=\"crispEdges\">\n      <defs><path id=\"face-heart\" d=\"M1 0h2v1h1V0h2v1h1v3H6v1H5v1H4v1H3V6H2V5H1V4H0V1h1Z\"/></defs>\n      <use href=\"#face-heart\"/><use href=\"#face-heart\" x=\"11\"/><use href=\"#face-heart\" x=\"22\"/>\n    </svg>\n  </div>\n  <div id=\"pixelPortrait\"></div><i class=\"gingham\"></i>\n</div>\n<div id=\"eggAnnounce\" class=\"voice-only\" role=\"status\" aria-atomic=\"true\"></div>\n  </div>\n</div>";
		/* conversation.hero.headline 只负责空白新会话的标题。保留宿主的输入区与原始标题。
 * 此文件与 prism/ 内的布局、动效合并到同一个客户端模块。 */
const gardens = new Map();
const FLOATS = {lively:"活泼",calm:"轻柔",still:"静止"};
function notifyGardens() {
	for (const garden of gardens.values()) garden.update();
}
function bindHeadline(el) {
	// React 在更换页面和严格模式重挂载时会先把 ref 置空。
	if (!el) {
		queueMicrotask(() => {
			for (const [host, item] of gardens) if (!host.isConnected) item.dispose();
		});
		return;
	}
	if (gardens.has(el)) return;
	try {
		const garden = mountGarden(el);
		if (garden) gardens.set(el,garden);
	} catch (error) {
		el.removeAttribute("data-hy-ready");
		console.warn("[hyacine] 使用原生标题",error);
	}
}
function HyacineHeadline(props) {
	if (isDisabled() || !react) return props?.children ?? null;
	const h = react.createElement;
	return h("span",{className:"hy-title-slot"},
		h("span",{className:"hy-inherited-head"},props?.children),
		h("span",{className:"hy-prism-host",ref:bindHeadline}));
}
function mountGarden(host) {
	const port=host.closest("[data-conversation-scroll]");
	const seat=host.closest("[data-composer-seat]");
	if (!port || !seat || !host.attachShadow || !window.ResizeObserver) return;
	const shadow=host.shadowRoot || host.attachShadow({mode:"open"});
	const abort=new AbortController(), signal=abort.signal;
	const watch=(node,name,listener,options={})=>node?.addEventListener(name,listener,{...options,signal});
	const sheet=document.createElement("style");
	sheet.textContent=GARDEN_CSS;
	const view=document.createElement("template");
	view.innerHTML=GARDEN_HTML;
	shadow.replaceChildren(sheet,view.content.cloneNode(true));
	const $=(q,scope=shadow)=>scope.querySelector(q);
	const $$=(q,scope=shadow)=>Array.from(scope.querySelectorAll(q));
	const body=$(".skin"),stageEl=$(".stage"),mark=$(".emblem"),welcome=$(".welcome");
	const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
	const reduced=()=>motion.matches;
	const prefs={bg:"sky",bubbles:"lively"};
	$(".crest",mark).src=BRAND_ICON;
	host.style.setProperty("--hy-sign",'url("'+SIGN_URI+'")');
	// ART_URI 在背景规则中已定义，沿用宿主滚动区上的 --hy-art。
	// 防止其它组件把包含图片的数据地址改成 none 时立绘消失。
	if (!getComputedStyle(port).getPropertyValue("--hy-art").trim()) host.style.setProperty("--hy-art",'url("'+ART_URI+'")');
	let dead=false,active=false,initial=true,lastScene="",lastSize="";
	// 折成两行时文字按句意均分，但标题框仍占满整行，徽记和签名会被推得很远。按实际行宽收回来。
	function fitLine() {
		const line=$(".greeting h1");
		line.style.maxWidth="";
		if(getComputedStyle(line.parentElement).display!=="flex")return;
		const parts=$$("#greeting .voice-segment").map(n=>n.getBoundingClientRect());
		if(parts.length<2 || parts.every(r=>Math.abs(r.top-parts[0].top)<4))return;
		const wide=Math.max(...parts.map(r=>r.right))-Math.min(...parts.map(r=>r.left));
		line.style.maxWidth=Math.ceil(wide+8)+"px";
	}
	function place() {
		if (dead || !active || !host.isConnected) return;
		const portBox=port.getBoundingClientRect();
		const width=Math.max(1,port.clientWidth-2),height=Math.max(1,port.clientHeight-2);
		if(width<60 || height<80)return;
		const prop=(name,val)=>{
			const str=val+"px";
			if(body.style.getPropertyValue(name)!==str)body.style.setProperty(name,str);
		};
		prop("--panel-w",width);
		prop("--panel-h",height);
		fitLine();
		const contentH=Math.ceil(welcome.getBoundingClientRect().height);
		if(contentH>0&&host.style.height!==contentH+"px")host.style.height=contentH+"px";
		const rect=host.getBoundingClientRect();
		const top=Math.floor(rect.top-portBox.top-port.clientTop+port.scrollTop);
		const shift=Math.round(portBox.left+port.clientLeft-rect.left+1-port.scrollLeft);
		prop("--xshift",shift);
		prop("--above",Math.max(0,top));
		const size=width+"/"+height+"/"+top;
		if(lastSize && lastSize!==size){
			if(faceTarget)positionReply();
			if(burstLayer)clearDrops();
		}
		lastSize=size;
	}
// 签名只负责像素表情，风铃只负责泡泡。两个按钮共用标题空间，后触发的会收起前一个。
const bound=(x,a,b)=>Math.max(a,Math.min(x,b)), pi=Math.PI
// 手绘像素字模。每个字符代表一个实心格，眼神、嘴角和小手分别逐帧改变。
const pixelInk={
  left:['...##','..##.','.##..','.##..','##...','##...','##...','##...','##...','##...','.##..','.##..','..##.','...##'],
  loop:['.####.','##..##','##..##','##..##','##..##','.####.'],
  glossy:['.####.','#..###','#..###','######','######','.####.'],
  cheerful:['..##..','.####.','##..##','#....#'],
  blank:['######','######'],
  arc:['##....','.##...','..##..','...##.','..##..','.##...','##....'],
  blink:['#....#','##..##','.####.','..##..'],
  lip:['##..#..##','##..#..##','.##.#.##.','..##.##..'],
  smile:['##.....##','.##...##.','..#####..'],
  joy:['#########','##.....##','.##...##.','..##.##..','...###...'],
  o:['.###.','##.##','##.##','.###.'],
  pollen:['###','###','###'],
  dash:['######'],
  cheek:['.#..#','#..#.'],
  hand:['.....##','....###','....##.','...###.','...##..','..###..','.###...','###....','##.....'],
  handUp:['...##','...##','...##','...##','..###','..##.','.###.','###..','##...'],
  handOut:['.......##','......###','.....###.','....###..','...###...','..###....','.###.....','###......','##.......'],
  heart:['.##...##.','####.####','#########','#########','.#######.','..#####..','...###...','....#....'],
  sparkle:['...#...','...#...','..###..','#######','..###..','...#...','...#...'],
  sleep:['#####','...##','..##.','.##..','#####'],
  smallZ:['####','..#.','.#..','####'],
  shine:['.#','#.'],
  flower:['..###..','..###..','###.###','##...##','###.###','..###..','..###..'],
  stem:['...#....','...#..##','##.#.###','#######.','.####...','...#....','...#....']
}
const reactions=[
  {name:'挥挥手',left:'loop',right:'loop',mouth:'lip',mark:'hand',alt:'(｡o ω o｡)ﾉ'},
  {name:'眨眨眼',left:'glossy',right:'arc',mouth:'smile',mark:'heart',alt:'(｡• ᴗ <｡)♡'},
  {name:'好开心',left:'arc',right:'arc',mouth:'joy',mark:'sparkle',alt:'(≧▽≦)✧'},
  {name:'给你一朵花',left:'cheerful',right:'cheerful',mouth:'lip',mark:'flower',alt:'(＾ω＾)っ✿'},
  {name:'打个盹',left:'blink',right:'blink',mouth:'o',mark:'sleep',alt:'(－ω－) zZ'}
]
const flipbook=new Map()
function makeFace(index,frame){
  const key=index+'-'+frame
  if(flipbook.has(key))return flipbook.get(key)
  const f=reactions[index],d={ink:'',pink:'',light:'',gold:''}
  function stamp(glyph,x,y,tone='ink',reflect=false){
    const cells=pixelInk[glyph]
    for(let r=0;r<cells.length;r++){
      const l=reflect?[...cells[r]].reverse().join(''):cells[r]
      for(const band of l.matchAll(/#+/g)){
        const n=band[0].length
        d[tone]+='M'+(x+band.index)+' '+(y+r)+'h'+n+'v1h-'+n+'z'
      }
    }
  }
  const blink=frame===3
  const up=[1,2,4,5,6].includes(frame)
  const lift=frame===1||frame===5?1:0
  const oy=3-lift
  stamp('left',4,oy);stamp('left',48,oy,'ink',true)
  stamp('cheek',10,oy+9,'pink');stamp('cheek',42,oy+9,'pink')
  let l=f.left,r=f.right
  if(index===1&&[0,6].includes(frame))r=l
  if(index===4&&frame===0)r=l='loop'
  if(blink&&index!==4)l=r='blank'
  if(index===4&&frame!==0)l=r=frame===1||frame===7?'blink':'blank'
  stamp(l,15,oy+Math.floor((14-pixelInk[l].length)/2)-1)
  stamp(r,36,oy+Math.floor((14-pixelInk[r].length)/2)-1,'ink',true)
  const lip=(index===4&&frame>3)?'dash':f.mouth
  stamp(lip,Math.floor(28.5-pixelInk[lip][0].length/2),oy+7)
  if(f.mark==='hand'){
    stamp(['hand','handUp','handOut','handUp','handOut','hand','handUp','hand'][frame],54,oy+1)
    if(frame===2||frame===5)stamp('sparkle',61,0,'gold')
  }else if(f.mark==='heart'){
    stamp('heart',56,up?2:5,'pink')
    if(frame===2||frame===5)stamp('shine',57,up?3:6,'light')
  }else if(f.mark==='sparkle'){
    stamp('sparkle',55,up?3:6,'gold')
    if(up)stamp('sparkle',61,10,'pink')
  }else if(f.mark==='flower'){
    stamp('flower',56,up?2:4,'pink')
    stamp('stem',56,up?9:11,'gold')
    stamp('pollen',58,up?4:6,'gold')
  }else{
    stamp('smallZ',54,up?8:10)
    stamp('sleep',59,up?1:4,'pink')
  }
  const html='<svg class="face-pixels" viewBox="0 0 68 20" shape-rendering="crispEdges" aria-hidden="true">'+Object.keys(d).map(t=>'<path class="pix-'+t+'" d="'+d[t]+'"/>').join('')+'</svg>'
  flipbook.set(key,html)
  return html
}
const faceCard=$('#faceCard'), facePic=$('#pixelPortrait')
let reactionIndex=-1,faceTimer=0,faceTarget=null
function positionReply(){
  if(!faceTarget||faceCard.hidden)return
  const frame=$('.stage').getBoundingClientRect(),origin=faceTarget.getBoundingClientRect()
  if(!origin.width||!origin.height||!frame.width){hideReaction();return}
  const cx=origin.left-frame.left+origin.width/2
  const top=Math.min(origin.top,$('.greeting').getBoundingClientRect().top)-frame.top
  const picture=$('.garden-picture').getBoundingClientRect()
  const stacked=picture.width>0&&picture.bottom<=origin.top+2
  const tight=top<122||stacked
  faceCard.classList.toggle('tiny',tight)
  const height=tight?bound(Math.min(top-16,stacked?picture.height*.23:49),24,49):91
  const width=Math.min(frame.width-16,tight?Math.max(95,Math.round(height*3.35)):frame.width<500?166:196)
  const x=bound(cx-width*(prefs.bg==="sky"||stacked ? .65 : .48),9,frame.width-width-9)
  const y=Math.max(4,top-height-(tight?11:17))
  faceCard.style.cssText='width:'+width+'px;height:'+height+'px;left:'+Math.round(x)+'px;top:'+Math.round(y)+'px;--tip:'+Math.round(bound(cx-x,14,width-14))+'px'
}
function hideReaction(){
  clearTimeout(faceTimer);faceTarget=null
  if(!faceCard.hidden){
    faceCard.hidden=true
    for(const anim of faceCard.getAnimations())anim.cancel()
  }
  $('.greeting').classList.remove('is-speaking')
}
function pixelHello(from){
  const next=(reactionIndex+1)%reactions.length
  const wasShown=!faceCard.hidden
  clearTimeout(faceTimer)
  faceTarget=from;reactionIndex=next
  faceCard.hidden=false;faceCard.dataset.mood=reactions[next].name
  positionReply()
  if(faceCard.hidden)return
  $('.greeting').classList.add('is-speaking')
  const line=reactions[next]
  $('#eggAnnounce').textContent='风堇'+line.name+' '+line.alt
  for(const a of faceCard.getAnimations())a.cancel()
  facePic.innerHTML=makeFace(next,reduced()?4:0)
  if(reduced()){faceTimer=setTimeout(hideReaction,3000);return}
  const start=performance.now()
  const beats=[0,230,470,690,815,1070,1350,1600,1900,2080,2340]
  const poses=[0,1,2,3,4,5,6,7,1,2,7]
  const easing='cubic-bezier(.18,.74,.26,1)'
  faceCard.animate(wasShown?[{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'none'}]:
    [{opacity:0,transform:'translateY(9px) scale(.85)'},{opacity:1,transform:'translateY(-3px) scale(1.025)',offset:.64},{opacity:1,transform:'none'}],
    {duration:wasShown?250:360,easing})
  let n=1
  function pose(){
    if(n===beats.length){
      faceCard.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-7px) scale(.975)'}],{duration:340,easing:'ease-in',fill:'forwards'})
      faceTimer=setTimeout(hideReaction,350)
      return
    }
    const elapsed=performance.now()-start
    while(n<beats.length&&elapsed>=beats[n]-5){facePic.innerHTML=makeFace(next,poses[n]);n++}
    const when=beats[n]??2600
    faceTimer=setTimeout(pose,Math.max(8,when-elapsed))
  }
  faceTimer=setTimeout(pose,beats[1])
}
let burstLayer=null,burstTimer=0
function clearDrops(){
  clearTimeout(burstTimer)
  if(burstLayer)burstLayer.remove()
  burstLayer=null
}
function clearEffects(){
  stopLineMotions()
  hideReaction()
  clearDrops()
  for(const a of $('.crest',mark).getAnimations())if(a.id==='chime')a.cancel()
}
function chime(){
  if(reduced())return
  const crest=$('.crest',mark)
  for(const a of crest.getAnimations())if(a.id==='chime')a.cancel()
  const angles=[0,-16,12,-7,4,-1,0]
  crest.animate(angles.map(a=>({rotate:a+'deg',easing:'ease-in-out'})),{duration:740,id:'chime'})
}
function greetBySignature(button){
  place()
  clearDrops()
  pixelHello(button)
}
function createAirLayer(){
  clearDrops()
  const layer=burstLayer=document.createElement('div')
  layer.className='air-burst'
  layer.setAttribute('aria-hidden','true')
  stageEl.append(layer)
  return layer
}
function pearl(layer,type,x,y,size){
  const el=document.createElement('i')
  el.className=type
  el.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(x-size/2)+'px;top:'+(y-size/2)+'px'
  layer.append(el)
  return el
}
function scatter(layer,x,y,r,delay=0,tiny=false){
  const ring=pearl(layer,'ripple',x,y,r*1.5)
  const at={duration:430,delay,fill:'both',easing:'cubic-bezier(.12,.55,.35,1)'}
  ring.animate([{transform:'scale(.46)',opacity:0},{opacity:.92,offset:.2},{transform:'scale(1.26)',opacity:0}],at)
  const n=tiny?3:8
  for(let k=0;k<n;k++){
    const a=k*pi*2/n-.34,distance=r*(.97+.23*Math.cos(k*3.65))
    const sx=Math.cos(a),sy=Math.sin(a)
    const node=pearl(layer,k%3?'pearl':'glassy-star spark',x+sx*r*.2,y+sy*r*.2,k%3?3:tiny?7:10)
    node.style.background=['#ffafcd','#fffdf2','#a0e5fa','#f6cf87','#cfb0ef'][k%5]
    const pos=(t,z)=>'translate('+(sx*distance*t)+'px,'+((sy*distance-9)*t)+'px) rotate('+(t*94)+'deg) scale('+z+')'
    node.animate([{transform:pos(0,.4),opacity:0},{transform:pos(.47,1),opacity:1,offset:.36},{transform:pos(1,.4),opacity:0}],{...at,duration:550+k*11})
  }
}
function bubbleBurst(){
  if(!mark.offsetWidth)return
  place()
  chime()
  hideReaction()
  const layer=createAirLayer(),a=mark.getBoundingClientRect(),stage=stageEl.getBoundingClientRect()
  const x=a.left-stage.left+a.width*.5
  const y=a.top-stage.top+a.height*.19
  const headroom=Math.max(22,y-11),rise=Math.min(234,headroom*.97),size=bound(Math.min(stage.width/620,headroom/156),.56,1.18)
  const width=Math.min(209,stage.width*.38),low=y<85
  const shapes=[[-.57,.86,23],[.18,.93,36],[.59,.81,18],[-.83,.53,34],[-.26,.67,13],[.88,.44,26],[.3,.53,23],[-.35,.31,30],[.99,.84,14],[-.04,.81,12]]
  $('#eggAnnounce').textContent='风铃吹出一串虹光泡泡。'
  const still=reduced()
  shapes.slice(0,still||low?6:10).forEach(([dir,lift,diameter],i)=>{
    const r=diameter*size,bend=(i%2?1:-1)*(9+(i*7)%18)*size
    const fx=bound(x+dir*width,r*.7,stage.width-r*.7)
    const fy=bound(y-lift*rise,Math.min(r*.62,y),y)
    const delay=i*76,duration=1150+Math.round(690*lift)
    const node=pearl(layer,'loose-drop',still?fx:x,still?fy:y,r)
    if(still)return
    const steps=[0,.13,.33,.55,.73,.93,1].map((t,j)=>{
      const dx=(fx-x)*(1-(1-t)**1.6)+bend*Math.sin(2*pi*t)
      const dy=(fy-y)*t**.75-Math.sin(pi*t)*Math.min(15,y*.08)
      return {offset:t,opacity:[0,.88,1,1,1,.93,0][j],transform:'translate('+dx+'px,'+dy+'px) rotate('+(dir*t*67)+'deg) scale('+[.1,.58,.85,1,.97,1.11,.87][j]+')'}
    })
    node.animate(steps,{duration,delay,fill:'both'})
    if(i%2===1)scatter(layer,fx,fy,r*.72,delay+duration-104,true)
  })
  burstTimer=setTimeout(clearDrops,still?1850:3200)
}
$('.prism-air').addEventListener('click',e=>{
  const bead=e.target.closest('.dew-a,.dew-b,.dew-c')
  if(!bead||reduced()||prefs.bubbles==='still')return
  e.stopPropagation()
  const a=bead.getBoundingClientRect(),stage=stageEl.getBoundingClientRect()
  const layer=createAirLayer()
  scatter(layer,a.left-stage.left+a.width/2,a.top-stage.top+a.height/2,Math.max(22,a.width))
  for(const anim of bead.getAnimations())if(anim.id==='pop')anim.cancel()
  bead.animate([{scale:1,opacity:.96},{scale:1.17,opacity:0,offset:.08},{scale:.15,opacity:0,offset:.51},{scale:1.03,opacity:1,offset:.84},{scale:1,opacity:1}],{id:'pop',duration:1160,easing:'ease-in-out'})
  burstTimer=setTimeout(clearDrops,800)
})

// 问候只用一个按钮。同步替换文字，任何一帧都不叠放上一句，也不等待动画回调再换字。
const LINE_MS=180
const lineMotions=new Set()
function stopLineMotions(){
  for(const motion of lineMotions)motion.cancel()
  lineMotions.clear()
}
function playLine(node,keys,timing){
  if(!node?.animate)return
  const motion=node.animate(keys,timing)
  lineMotions.add(motion)
  motion.onfinish=motion.oncancel=()=>lineMotions.delete(motion)
}
function renderGreeting(text,immediate=false){
  const el=$('#greeting')
  if(el.textContent===text)return
  const group=$('.greeting')
  const ease=look.transitions&&!immediate&&!!el.textContent&&!reduced()&&active&&!document.hidden&&host.isConnected&&group.offsetWidth>0
  const ornaments=[$('.emblem',group),$('.hero-sign',group)]
  const air=$('.prism-air')
  // 快速连点时先量此刻的图标和输入栏，再停掉上一轮位移。不能把新标题的上级当成输入栏移动。
  const card=seat.querySelector('[data-composer-card]')
  const below=ease?[seat.querySelector('[class*="_heroWorkspaceRow"]'),card?.parentElement].filter(n=>n&&!n.contains(host)):[]
  const tops=below.map(n=>n.getBoundingClientRect().top)
  const before=ease?ornaments.map(n=>n.getBoundingClientRect()):null
  const oldAir=ease?air.getBoundingClientRect():null
  clearEffects()
  el.replaceChildren(...phraseFragments(text))
  group.classList.toggle('long-voice',text.length>14)
  place()
  if(!ease)return
  const timing={id:'prism-shift',duration:LINE_MS,easing:'cubic-bezier(.22,.66,.25,1)'}
  below.forEach((n,i)=>{
    const dy=tops[i]-n.getBoundingClientRect().top
    if(Math.abs(dy)>.5)playLine(n,[{translate:'0px '+dy+'px'},{translate:'0px 0px'}],{...timing,id:'hy-lines',composite:'add'})
  })
  const nowAir=air.getBoundingClientRect()
  const after=ornaments.map(n=>n.getBoundingClientRect())
  ornaments.forEach((n,i)=>{
    // 新句更长时，徽记和签名不能从文字内部穿过。
    const dx=bound(before[i].left-after[i].left,i===0?-20:-3,i===0?3:20)
    const dy=bound(before[i].top-after[i].top,-8,8)
    if(Math.abs(dx)+Math.abs(dy)>.5)playLine(n,[{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],timing)
  })
  const x=oldAir.left-nowAir.left,y=oldAir.top-nowAir.top
  if(Math.abs(x)+Math.abs(y)>.5){
    playLine(air,[{inset:y+'px '+(nowAir.right-oldAir.right)+'px '+(nowAir.bottom-oldAir.bottom)+'px '+x+'px'},{inset:'0px'}],timing)
  }
  // 第一帧就能读到新句。字先落定，饰物随后回到原位。
  playLine(el,[{opacity:.46,translate:'0 2px'},{opacity:1,translate:'0 0'}],
    {id:'hy-greeting',duration:135,easing:'cubic-bezier(.18,.68,.28,1)'})
  illuminate()
}
function illuminate(){
  if(reduced()||prefs.bg!=='sky'||document.hidden)return
  const air=$('.prism-air')
  const easing='cubic-bezier(.25,.65,.35,1)'
  $$('.spark',air).forEach((s,i)=>{
    playLine(s,[{opacity:1,transform:'rotate(0deg) scale(1)'},{opacity:1,transform:'rotate(65deg) scale(1.23)',offset:.37},{opacity:1,transform:'rotate(180deg) scale(1)'}],{id:'hy-glint',duration:620,delay:i*40,easing})
  })
  if(prefs.bubbles!=='still')$$('.dew',air).forEach((s,i)=>{
    playLine(s,[{translate:'0 0',scale:1},{translate:(i%2===0?4:-4)+'px -6px',scale:1.05,offset:.46},{translate:'0 0',scale:1}],{id:'hy-dew',duration:660,delay:i*35,easing})
  })
  playLine($('.arc-rule',air),[{opacity:.78,scale:'1 1'},{opacity:1,scale:'1.08 1',offset:.4},{opacity:.78,scale:'1 1'}],{id:'hy-arc',duration:520,easing})
}
function phraseFragments(text) {
		const pieces=VOICES.find(q=>q.text===text)?.segments || [text];
		return pieces.map(t=>{
			const span=document.createElement("span");
			span.className="voice-segment";
			span.textContent=t;
			return span;
		});
	}
	watch(shadow,"click",event=>{
		const btn=event.target.closest("[data-act]");
		if(!btn)return;
		switch(btn.dataset.act){
			case "next": shuffle();break;
			case "bubbles": bubbleBurst();break;
			case "face": greetBySignature(btn);break;
		}
	});
	watch(window,"keydown",event=>{if(event.key==="Escape")clearEffects()});
	let observedEditor=null;
	const draftObserver=new MutationObserver(refreshFocus);
	function refreshFocus() {
		// Harness 进新会话会自动聚焦。空白编辑器仍保留泡泡，写入草稿时才暂停。
		const editor=seat.querySelector('[data-lexical-editor]:focus-within,textarea:focus');
		if(observedEditor!==editor){
			draftObserver.disconnect();observedEditor=editor;
			if(editor)draftObserver.observe(editor,{subtree:true,childList:true,characterData:true});
		}
		const words=editor?.value ?? editor?.textContent ?? '';
		body.toggleAttribute("data-typing",!!words.replace(/[\s\u200b-\u200d\ufeff]/g,''));
	}
	watch(seat,"focusin",refreshFocus);
	watch(seat,"input",()=>queueMicrotask(()=>{if(!dead)refreshFocus()}),{capture:true});
	watch(seat,"compositionstart",()=>body.setAttribute("data-typing",""));
	watch(seat,"compositionend",refreshFocus);
	watch(seat,"focusout",()=>queueMicrotask(()=>{if(!dead)refreshFocus()}));
	watch(document,"visibilitychange",()=>{
		body.toggleAttribute("data-asleep",document.hidden);
		if(document.hidden)clearEffects();
		else place();
	});
	function update() {
		if(dead)return;
		active=!document.body.hasAttribute("data-ds-dark-theme")&&!isDisabled();
		if(!active){
			clearEffects();
			host.removeAttribute("data-hy-ready");
			initial=true;
			return;
		}
		const swapped=lastScene!==look.hero;
		if(swapped||prefs.bubbles!==look.bubbles)clearEffects();
		if(!look.transitions)stopLineMotions();
		lastScene=look.hero;
		prefs.bg=look.hero;prefs.bubbles=look.bubbles;
		body.dataset.hyHero=look.hero;
		body.dataset.bubbles=look.bubbles;
		body.toggleAttribute("data-garden",look.hero==="art");
		body.toggleAttribute("data-reduce",reduced());
		body.toggleAttribute("data-asleep",document.hidden);
		const row=greetingAt(new Date(),look.greeting,look.weight);
		if(initial){
			if(look.transitions&&!reduced())settleTones(port,()=>host.toggleAttribute("data-hy-ready",true));
			else host.toggleAttribute("data-hy-ready",true);
		}
		renderGreeting(row.text,initial||swapped);
		$("#greeting").setAttribute("aria-label",row.text+(look.greeting==="auto"?" 换一句问候":" 取消固定并随机换一句"));
		refreshFocus();
		place();
		if(look.transitions&&!reduced()&&!document.hidden) {
			if(initial)illuminate();
			else if(swapped)playLine(welcome,[{opacity:.55,translate:"0 3px"},{opacity:1,translate:"0 0"}],
				{id:"hy-garden-swap",duration:195,easing:"ease-out"});
		}
		initial=false;
	}
	const ro=new ResizeObserver(place);
	const scheme=new MutationObserver(update);
	function dispose(){
		if(dead)return;
		dead=true;
		gardens.delete(host);
		abort.abort();
		scheme.disconnect();ro.disconnect();draftObserver.disconnect();clearEffects();
		shadow.replaceChildren();
		host.removeAttribute("data-hy-ready");
		host.style.removeProperty("height");
	}
	try{
		watch(motion,"change",()=>{clearEffects();update()});
		scheme.observe(document.body,{attributes:true,attributeFilter:["data-ds-dark-theme"]});
		update();
		// 宿主稍后才定下输入栏的宽度，标题跟着变宽时当帧重新对齐，不留一帧偏移。
		ro.observe(port);ro.observe(seat);ro.observe(welcome);ro.observe(host);
		// 从任务页回来时由换页过渡调用。首次打开和重绘不走这里。
		const enter=play=>{
			stopLineMotions();
			play($(".greeting"),"title",[{opacity:.28,translate:"0 5px"},{opacity:1,translate:"0 0"}],215,0);
			if(prefs.bg==="art")play($(".garden-picture"),"garden",[{opacity:0,translate:"0 9px"},{opacity:1,translate:"0 0"}],420,110);
		};
		return {update,dispose,enter};
	} catch(error) {dispose();throw error}
}
function shuffle() {
	if (look.greeting !== "auto") {
		setLook({ greeting: "auto" });
		syncLookInputs();
	} else paintGreeting(new Date(), true);
}

let closeVoices = null;
function browseVoices(event) {
	const owner = event.currentTarget.closest(".hy-look");
	if (!owner || closeVoices) return;
	const host = document.createElement("span");
	host.className = "hy-voices-dialog";
	const shadow = host.attachShadow({ mode:"open" });
	const style = document.createElement("style");
	style.textContent = BOOK_CSS;
	const template = document.createElement("template");
	template.innerHTML = BOOK_HTML;
	shadow.append(style, template.content.cloneNode(true));
	const $ = q => shadow.querySelector(q);
	const $$ = q => shadow.querySelectorAll(q);
	const book = $(".book");
	let chosen, sectionId;
	function dispose() {
		if (book.open) book.close();
		host.remove();
		if (closeVoices === dispose) closeVoices = null;
	}
	// 设置窗口本身有按键处理。只关闭内层，不让 Escape 连带退出设置。
	book.addEventListener("keydown", e => {
		if (e.key === "Escape") e.stopPropagation();
	});
	function drawBook() {
		const list=$(".options"), tabs=$(".tabs");
		const now=daypartOf(new Date().getHours());
		$(".readout").textContent="现在是"+PERIODS[now]+"，"+(look.greeting!=="auto"?"已固定一句。":look.weight?"随机时有 "+look.weight+"% 的机会抽中应景句。":"每句可用问候的机会相同。");
		const trigger=$('[data-menu-act="fixed"]');
		trigger.textContent=chosen===look.greeting?"取消固定":"固定这句";
		const children=[];
		for(const [id,name] of Object.entries({any:"通用",...PERIODS})){
			const btn=document.createElement("button");
			btn.type="button";
			btn.textContent=name;
			btn.setAttribute("aria-pressed",String(id===sectionId));
			btn.dataset.period=id;
			children.push(btn);
		}
		tabs.replaceChildren(...children);
		const pool=VOICES.filter(row=>sectionId==="any"?!row.only.length:voiceFits(row,sectionId));
		list.replaceChildren(...pool.map(row=>{
			const btn=document.createElement("button");
			btn.type="button";btn.dataset.voice=row.id;
			btn.setAttribute("aria-pressed",String(chosen===row.id));
			const label=document.createElement("strong"),small=document.createElement("small");
			label.textContent=row.text;
			small.textContent=row.source+"  ·  "+(!row.only.length?"通用":row.only.map(k=>PERIODS[k]).join("、"));
			btn.append(label,small);
			return btn;
		}));
	}
	function openBook() {
		const now=new Date(),part=daypartOf(now.getHours()),q=greetingAt(now,look.greeting,look.weight);
		chosen=q.id;
		sectionId=voiceFits(q,part)?part:(q.only[0] || "any");
		drawBook();
		book.showModal();
		const list=$(".options"), selected=$(".options [aria-pressed=true]");
		if(selected)list.scrollTop+=selected.getBoundingClientRect().top-list.getBoundingClientRect().top-3;
	}
	book.addEventListener("close",dispose,{once:true});
	book.addEventListener("click",e=>{
		const btn=e.target.closest("button");
		if(!btn){
			const r=book.getBoundingClientRect();
			if(e.target===book&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))book.close();
			return;
		}
		const {menuAct,voice,period}=btn.dataset;
		if(period) {
			sectionId=period;
			const first=VOICES.find(row=>period==="any"?!row.only.length:voiceFits(row,period));
			const current=greetingAt(new Date(),look.greeting,look.weight);
			chosen=(period==="any"?!current.only.length:voiceFits(current,period))?current.id:first.id;
			drawBook();
			$(".options").scrollTop=0;
			$(".tabs [aria-pressed=true]").focus({preventScroll:true});
			return;
		}
		if(voice && has(QUOTE_IDS,voice)) {
			chosen=voice;
			for(const item of $$("[data-voice]"))item.setAttribute("aria-pressed",String(item===btn));
			$('[data-menu-act="fixed"]').textContent=chosen===look.greeting?"取消固定":"固定这句";
			return;
		}
		book.close();
		if(menuAct==="auto"||(menuAct==="fixed"&&look.greeting===chosen))shuffle();
		else if(menuAct==="fixed"){setLook({greeting:chosen});syncLookInputs()}
	});

	owner.append(host);
	closeVoices = dispose;
	try {
		openBook();
	} catch (error) {
		dispose();
		console.warn("[hyacine] 无法打开问候语列表",error);
	}
}
// 由设置页的 ref 负责非正常卸载时的清理，例如整个通用设置被关闭。
function watchVoiceOwner(el) {
	if (!el) closeVoices?.();
}
// 换页过渡：新对话与任务之间、任务与任务之间。
// Harness 换页时会换掉整个会话节点，CSS transition 没有起点，所以原先是硬切。
// 这里只在用户操作的一刻记下旧页的位置和底色，新页提交后让新节点从那里接着走。
// 不留住旧页，不碰滚动位置、焦点和草稿；没有用户操作的换页不播放。
let cancelTurn = null;
const STAGE = '[data-conversation-content][data-content-phase]:not([data-conversation-variant="embedded"])';
const TONES = ["--hy-sky","--hy-art-wash","--hy-reading","--hy-dusk"];
const GLIDE = "cubic-bezier(.32,.36,.21,1)";
const midX = el => {const r=el.getBoundingClientRect();return r.left+r.width/2};

// 右侧的环境面板比页面晚一拍占位，正文和输入栏会随之横移。座位本身不带动画，用它量真实布局。
// ResizeObserver 在绘制前回调，当帧就能补上；侧栏自己的拉伸动画每帧只挪一点，不算在内。
function watchReserve(seat, moved) {
	let x = midX(seat);
	const observer = new ResizeObserver(()=>{
		if (!seat.isConnected) return;
		const now = midX(seat), dx = x-now;
		x = now;
		if (Math.abs(dx)>=24) moved(dx);
	});
	observer.observe(seat);
	return observer;
}
// 叠加一段位移抵掉横跳，正在走的动画不必重来。
function absorb(el, dx) {
	if (!el) return null;
	return el.animate([{translate:dx+"px 0px"},{translate:"0px 0px"}],
		{id:"hy-reserve",duration:300,easing:"cubic-bezier(.3,.5,.2,1)",composite:"add"});
}
function readPage(scope) {
	const content = scope?.querySelector?.(STAGE);
	const root = content?.closest("[data-phase]");
	const port = content?.querySelector("[data-conversation-scroll]");
	const seat = port?.querySelector("[data-composer-seat]");
	const card = seat?.querySelector("[data-composer-card]");
	return root && card ? {root,content,port,seat,card,phase:content.dataset.contentPhase} : null;
}
const readTones = port => {
	const style = getComputedStyle(port);
	return Object.fromEntries(TONES.map(name=>[name,style.getPropertyValue(name).trim()]));
};

// 节点刚挂上时宿主可能已经排过一次版，底色会从半成品的值开始过渡。先关掉过渡，直接定到终值。
function settleTones(port, change) {
	const inline = port.style.transition;
	port.style.transition = "none";
	change?.();
	const tones = readTones(port);
	port.style.transition = inline;
	return tones;
}

function playTurn(page, from) {
	const {root,content,port,seat,card} = page;
	const toHero = page.phase==="hero", fromHero = from.phase==="hero";
	cancelDeparture?.();
	cancelTurn?.();
	if (toHero && fromHero) return;
	const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const abort = new AbortController(), signal = abort.signal;
	const animations = [], held = [];
	let begun = false, ended = false, frame = 0, timer = 0, reserve = null;
	const scene = fromHero ? from.scene : null;

	function dispose() {
		if (ended) return;
		ended = true;
		clearTimeout(timer);
		if (frame) cancelAnimationFrame(frame);
		abort.abort();
		reserve?.disconnect();
		for (const a of animations) a.cancel();
		scene?.remove();
		port.removeAttribute("data-hy-arriving");
		if (cancelTurn===dispose) cancelTurn = null;
	}
	cancelTurn = dispose;
	// wait 为真时先停在起点，等布局稳定（begin）再一起出发。
	function play(el, id, keys, duration, {delay=0, easing="cubic-bezier(.22,.68,.26,1)", wait=false, fill="backwards"}={}) {
		if (!el) return null;
		const a = el.animate(keys,{id:"hy-turn-"+id,duration,delay,easing,fill});
		animations.push(a);
		if (wait) {a.pause();a.currentTime=0;held.push(a)}
		return a;
	}

	// 立绘版先把庭院的光晕留住，等旧标题退场再露出对话背景。
	const veiled = scene && look.hero==="art";
	const tones = settleTones(port,()=>{if(veiled)port.setAttribute("data-hy-arriving","")});
	const changed = TONES.filter(name=>from.tones[name]!=="" && from.tones[name]!==tones[name]);
	if (changed.length) {
		const pick = source => Object.fromEntries(changed.map(name=>[name,source[name]]));
		// 立绘版两幅图位置不同，旧的要赶在新的显出来之前退掉。
		const fade = veiled ? 210 : look.hero==="art" ? 320 : toHero ? 560 : 460;
		play(port,"tone",[pick(from.tones),pick(tones)],fade,{easing:"ease"});
	}

	const after = card.getBoundingClientRect();
	const seatX = midX(seat);
	let dx = from.box.left+from.box.width/2-after.left-after.width/2;
	const dy = from.box.top-after.top+Math.max(-10,Math.min(12,(from.box.height-after.height)/2));
	const mover = toHero ? card.parentElement : card.closest('[class*="_composerStack"]') || card;
	const flow = port.querySelector("[data-chat-flow]");
	const view = port.querySelector('[class*="_viewArea"]');
	const span = Math.round(Math.min(480,330+Math.abs(dy)*.42));
	const path = () => [{translate:dx+"px "+dy+"px"},{translate:"0px 0px"}];
	const dock = play(mover,"dock",path(),span,{wait:true,easing:GLIDE});
	let drift = null;

	if (toHero) {
		const host = seat.querySelector(".hy-prism-host[data-hy-ready]");
		const garden = host && gardens.get(host);
		if (garden) garden.enter((el,id,keys,duration,delay)=>play(el,id,keys,duration,{delay,wait:true}));
		else play(seat.querySelector('[class*="_headline"]'),"title",[{opacity:0},{opacity:1}],320,{delay:60,wait:true});
		play(seat.querySelector('[class*="_heroWorkspaceRow"]'),"row",[{opacity:0,translate:"0 8px"},{opacity:1,translate:"0 0"}],300,{delay:130,wait:true});
	} else if (fromHero) {
		play(view || flow,"view",[{opacity:0,translate:"0 12px"},{opacity:1,translate:"0 0"}],280,{delay:105,wait:true});
		play(card.parentElement?.querySelector('[class*="_dock"]'),"status",[{opacity:0},{opacity:1}],200,{delay:span-200,wait:true});
		const header = root.querySelector('[data-slot="conversation.header"] > :first-child');
		if (header && !header.contains(port)) play(header,"header",[{opacity:0},{opacity:1}],240);
		if (scene) {
			document.body.append(scene);
			const out = play(scene,"leave",[{opacity:1,translate:"0 0"},{opacity:0,translate:"0 -12px"}],210,{fill:"both",easing:"cubic-bezier(.3,.2,.3,1)"});
			out.onfinish = () => {scene.remove();port.removeAttribute("data-hy-arriving")};
		}
	} else {
		// 任务之间只换正文：立刻淡入，输入栏和正文先守在旧的中线上，等面板落位。
		play(flow || view,"view",[{opacity:0},{opacity:1}],210,{easing:"ease-out"});
		if (flow && Math.abs(dx)>=1) drift = play(flow,"drift",[{translate:dx+"px 0px"},{translate:"0px 0px"}],span,{wait:true,easing:GLIDE});
	}

	function begin() {
		if (begun || ended) return;
		begun = true;
		clearTimeout(timer);
		if (document.hidden || !card.isConnected) {dispose();return;}
		dx += seatX-midX(seat);
		if (Math.abs(dx)+Math.abs(dy)<1) dock?.cancel();
		else dock?.effect.setKeyframes(path());
		if (Math.abs(dx)<1) drift?.cancel();
		else drift?.effect.setKeyframes([{translate:dx+"px 0px"},{translate:"0px 0px"}]);
		for (const a of held) if (a.playState==="paused") a.play();
		timer = setTimeout(dispose,1100);
	}
	reserve = watchReserve(seat,shift=>{
		if (!begun) {begin();return;}
		for (const el of [mover,flow]) {const a=absorb(el,shift);if(a)animations.push(a)}
	});
	motion.addEventListener?.("change",dispose,{signal});
	document.addEventListener("visibilitychange",dispose,{signal});
	window.addEventListener("resize",dispose,{signal});
	// 新页的首帧要排版和上色。起点先画出来再走，位移才不会被首帧吃掉。
	// 任务页再等一等环境面板：它落位的当帧就出发，没有面板则到时自己走。
	timer = setTimeout(begin,toHero?400:150);
	if (toHero) frame = requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{frame=0;begin()})});
}

function watchPageTurns() {
	if (!window.MutationObserver || !window.ResizeObserver || !window.Element?.prototype?.animate) return () => {};
	const abort = new AbortController(), signal = abort.signal;
	let last = null, rail = null, tracking = 0, settling = null;
	const fresh = () => !!last && performance.now()-last.at<3000;

	function measure() {
		last.box = last.card.getBoundingClientRect();
		last.tones = readTones(last.port);
	}
	// 上一段过渡还没走完又换页时，逐帧更新起点，从看到的位置接着走。
	function track() {
		tracking = 0;
		if (!fresh() || !(cancelTurn || cancelDeparture) || !last.root.isConnected) return;
		measure();
		tracking = requestAnimationFrame(track);
	}
	function remember(event) {
		if (event.type==="keydown") {
			const editable = event.target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target?.tagName || "");
			if (event.isComposing || !(event.key==="Enter" || event.ctrlKey || event.metaKey || event.altKey || (event.key===" " && !editable))) return;
		}
		if (document.hidden || darkNow() || prefersReducedMotion()) {last=null;return;}
		const page = readPage(document);
		if (!page) {last=null;return;}
		if (rail!==page.root.parentElement) {
			rail = page.root.parentElement;
			rails.disconnect();
			rails.observe(rail,{childList:true});
		}
		// 按下和点击是同一次操作，标题只留一份；隔了一次操作就重新取，问候语可能已经换过。
		const scene = event.type==="click" && last?.root===page.root && fresh() ? last.scene : null;
		last = {...page,at:performance.now(),width:window.innerWidth,scene};
		measure();
		if (!last.scene && page.phase==="hero" && !page.seat.contains(event.target)) last.scene = freezeTitle(page.seat);
		if (!tracking) tracking = requestAnimationFrame(track);
	}
	function swap() {
		const from = last;
		if (!from || from.root.isConnected) return;
		const page = readPage(rail);
		if (!page) return;
		last = null;
		settling?.disconnect();
		if (performance.now()-from.at>3000 || from.width!==window.innerWidth || !from.box.width ||
			document.hidden || darkNow() || prefersReducedMotion()) return;
		const start = () => {
			page.phase = page.content.dataset.contentPhase;
			if (page.phase!=="hero" && page.phase!=="active") return false;
			playTurn(page,from);
			return true;
		};
		if (start()) return;
		// 会话还在载入，等它定下是哪一页。
		const waiting = settling = new MutationObserver(()=>{
			try {
				if (!page.content.isConnected || performance.now()-from.at>3000 || start()) waiting.disconnect();
			} catch (error) {waiting.disconnect();cancelTurn?.()}
		});
		waiting.observe(page.content,{attributes:true,attributeFilter:["data-content-phase"]});
	}
	const rails = new MutationObserver(()=>{
		try {swap()} catch (error) {
			last = null;
			cancelTurn?.();
			console.warn("[hyacine] 已跳过换页过渡",error);
		}
	});
	const listen = event => {
		try {remember(event)} catch (error) {last=null}
	};
	for (const name of ["pointerdown","click","keydown"]) window.addEventListener(name,listen,{capture:true,passive:true,signal});
	return () => {
		abort.abort();
		rails.disconnect();
		settling?.disconnect();
		if (tracking) cancelAnimationFrame(tracking);
		last = null;
		cancelTurn?.();
	};
}
// 首条任务的过渡只跟随 Harness 已提交的 hero → active，不截获或重发用户的操作。
// 不读写会话内容，不复制输入框。旧标题是临时的无交互装饰，活动中的输入框始终是原件。
let cancelDeparture = null;
function freezeTitle(seat) {
	const src = seat.querySelector(".hy-prism-host[data-hy-ready]");
	const skin = src?.shadowRoot?.querySelector(".skin");
	const scene = skin?.querySelector(".scene");
	if (!scene) return null;
	const r = skin.getBoundingClientRect();
	if (!r.width || !r.height) return null;
	const layer = document.createElement("div");
	layer.className = "hy-send-scene";
	const crop = seat.closest("[data-conversation-scroll]").getBoundingClientRect();
	layer.style.clipPath = "inset("+Math.max(0,crop.top-r.top)+"px 0 "+Math.max(0,r.bottom-crop.bottom)+"px 0)";
	layer.inert = true;
	layer.setAttribute("aria-hidden","true");
	Object.assign(layer.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});
	const title = document.createElement("div");
	title.style.setProperty("--hy-sign",src.style.getPropertyValue("--hy-sign"));
	if (skin.hasAttribute("data-garden")) title.style.setProperty("--hy-art",'url("'+ART_URI+'")');
	const shadow = title.attachShadow({mode:"open"});
	const style = document.createElement("style");
	style.textContent = GARDEN_CSS +
		"\n:host{display:block;height:100%}.skin{inset:0}.skin *{animation:none!important;transition:none!important;pointer-events:none!important}";
	const copy = skin.cloneNode(false);
	const stage = skin.querySelector(".stage").cloneNode(false);
	const view = scene.cloneNode(true);
	// 不带走彩蛋或按钮焦点。冻结气泡的当帧位置，避免从新一轮的起点闪回。
	const quote = view.querySelector(".greeting");
	quote?.classList.remove("is-speaking");
	// 标题可能还在入场途中，照当帧的浓淡接着退。
	if (quote) quote.style.opacity = getComputedStyle(scene.querySelector(".greeting")).opacity;
	// 换句过程中立刻发送，临时退场层也沿用此刻唯一一句的亮度和位移。
	for (const selector of [".welcome","#greeting",".emblem",".hero-sign"]) {
		const before = scene.querySelector(selector), after = view.querySelector(selector);
		if (!before || !after) continue;
		const style = getComputedStyle(before);
		for (const prop of ["opacity","translate","transform"]) after.style[prop] = style[prop];
	}
	const moving = scene.querySelectorAll(".dew,.spark");
	view.querySelectorAll(".dew,.spark").forEach((el,i)=>{
		const frame = getComputedStyle(moving[i]);
		for (const name of ["translate","rotate","scale","transform","opacity"]) el.style[name]=frame[name];
	});
	stage.append(view);
	copy.append(stage);
	shadow.append(style,copy);
	layer.append(title);
	return layer;
}

function watchFirstSend(editor) {
	if (!look.transitions || !editor?.closest || document.hidden || darkNow() || prefersReducedMotion() ||
		!window.MutationObserver || !window.ResizeObserver || !window.Element?.prototype?.animate) return false;
	const seat = editor.closest("[data-composer-seat]");
	const content = seat?.closest('[data-conversation-content][data-content-phase="hero"]');
	const port = seat?.closest("[data-conversation-scroll]");
	const card = editor.closest("[data-composer-card]");
	if (!content || !port || !card || content.dataset.conversationVariant==="embedded") return false;
	const before = card.getBoundingClientRect();
	if (!before.width || !before.height) return false;
	const session = content.dataset.conversationSession;
	const scene = freezeTitle(seat);
	const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const abort = new AbortController();
	const signal = abort.signal;
	const animations = [];
	let active = false, ended = false, timeout, frame=0, started=false, reserve=null, rows=null;
	cancelDeparture?.();

	function dispose() {
		if (ended) return;
		ended = true;
		clearTimeout(timeout);
		observer.disconnect();
		reserve?.disconnect();
		rows?.disconnect();
		if (frame) cancelAnimationFrame(frame);
		abort.abort();
		for (const a of animations) a.cancel();
		scene?.remove();
		port.removeAttribute("data-hy-arriving");
		if (cancelDeparture===dispose) cancelDeparture=null;
	}
	function play(el, id, keys, duration, delay=0, easing="cubic-bezier(.22,.68,.26,1)") {
		if (!el) return;
		const a = el.animate(keys,{id:"hy-send-"+id,duration,delay,easing,fill:id==="title"?"both":"backwards"});
		// React 提交后可能仍要布局首条消息。先锁定起点一帧，避免首轮绘制吃掉位移。
		a.pause();
		a.currentTime=0;
		animations.push(a);
		return a;
	}
	// 首条消息从输入栏后面升到它的位置，其余内容随后淡入。
	// Harness 会先放一条占位消息再换成正式的，换节点时按已走过的时间接上，不重播。
	function followMessage(flow, dx, dock) {
		const seen = new Set();
		const enter = (el, ...how) => {
			if (!el || seen.has(el)) return;
			seen.add(el);
			// 以输入栏的动画为时钟。首屏繁忙时它不会往前跳，后补的节点仍然同步。
			if (started && dock.playState==="finished") return;
			const at = started ? dock.currentTime || 0 : 0;
			const [, , duration, delay=0] = how;
			if (at>=duration+delay) return;
			const a = play(el,...how);
			if (started) {a.currentTime=at;a.play()}
		};
		const fade = (el, delay=170) => enter(el,"row",[{opacity:0,translate:"0 8px"},{opacity:1,translate:"0 0"}],270,delay);
		const scan = () => {
			if (ended) return;
			const bubble = flow.querySelector("[data-message-bubble]");
			const row = bubble?.closest('[data-submission-echo],[data-chat-flow-kind="user"]');
			if (row && !seen.has(bubble)) {
				const r = bubble.getBoundingClientRect();
				const rise = before.top+8-r.top;
				if (rise>40 && r.height<Math.min(260,port.clientHeight*.4)) enter(bubble,"message",[
					{opacity:0,translate:dx+"px "+rise+"px",scale:.97},
					{opacity:1,offset:.26},
					{opacity:1,translate:"0px 0px",scale:1}
				],470,0,"cubic-bezier(.24,.62,.2,1)");
				else fade(bubble,120);
				// 时间和复制按钮等气泡落定再出现。
				for (let node=bubble; node!==row; node=node.parentElement)
					for (const item of node.parentElement.children) if (item!==node) enter(item,"meta",[{opacity:0},{opacity:1}],190,330);
			}
			// 思考状态会被随后插入的上下文往下推，晚一点再显出来。
			for (const item of (flow.querySelector(':scope > [data-slot="conversation.chat.flow"]') || flow).children)
				if (!row || !item.contains(row)) fade(item,item.hasAttribute("data-chat-running")?250:170);
			fade(port.querySelector("[data-session-panel]"));
		};
		scan();
		rows = new MutationObserver(()=>{
			try {scan()} catch (error) {rows.disconnect()}
		});
		rows.observe(flow.closest('[class*="_viewArea"]') || flow,{childList:true,subtree:true});
	}
	function arrive() {
		cancelTurn?.();
		const next = port.querySelector("[data-composer-seat] [data-composer-card]");
		if (!next || !next.isConnected || darkNow() || motion.matches || document.hidden) {dispose();return;}
		if (scene && look.hero==="art") port.setAttribute("data-hy-arriving","");
		const after = next.getBoundingClientRect();
		if (!after.width || !after.height) {dispose();return;}
		active = true;
		clearTimeout(timeout);
		const dx = before.left+before.width/2-after.left-after.width/2;
		const dy = before.top-after.top+Math.max(-10,Math.min(12,(before.height-after.height)/2));
		const stack = next.closest('[class*="_composerStack"]') || next;
		const duration = Math.round(Math.min(485,380+Math.abs(dy)*.37));
		// 只动画输入栏的位移。滚动座位、光标和宿主粘底算法始终使用最终布局。
		const dock = play(stack,"dock",[{translate:dx+"px "+dy+"px"},{translate:"0px 0px"}],duration,0,"cubic-bezier(.32,.36,.21,1)");
		play(next.parentElement?.querySelector('[class*="_dock"]'),"status",[{opacity:0},{opacity:1}],215,duration-221);
		if (scene) {
			document.body.append(scene);
			const out = play(scene,"title",[
				{opacity:1,translate:"0 0"},
				{opacity:.56,translate:"0 -6px",offset:.49},
				{opacity:0,translate:"0 -16px"}
			],270,0,"cubic-bezier(.36,.06,.27,1)");
			out.onfinish=()=>{scene.remove();port.removeAttribute("data-hy-arriving")};
		}
		const flow = port.querySelector("[data-chat-flow]");
		if (flow) followMessage(flow,dx,dock);
		else play(port.querySelector('[class*="_viewArea"]'),"message",[{opacity:0,translate:"0 13px"},{opacity:1,translate:"0 0"}],284,162);
		reserve = watchReserve(seat,shift=>{
			for (const el of [stack,flow]) {const a=absorb(el,shift);if(a)animations.push(a)}
		});
		const header = content.closest('[data-phase="active"]')?.querySelector('[data-slot="conversation.header"] > :first-child');
		if (header && !header.contains(port)) play(header,"header",[{opacity:0},{opacity:1}],245,58);
		timeout = setTimeout(dispose, 1100);
		frame=requestAnimationFrame(()=>{
			frame=requestAnimationFrame(()=>{
				frame=0;
				if (ended) return;
				if (document.hidden || !content.isConnected || !next.isConnected) {dispose();return;}
				started = true;
				for (const a of animations) if (a.playState==="paused") a.play();
			});
		});
	}
	// 只在一个很短的发送窗口内观察所属会话。切换历史页和失败的发送均不触发。
	const observer = new MutationObserver(()=>{
		try {
			if (ended) return;
			if (!content.isConnected || !port.isConnected || document.hidden || darkNow() ||
				(session && content.dataset.conversationSession!==session)) {dispose();return;}
			const phase = content.dataset.contentPhase;
			if (active) { if (phase!=="active") dispose();return; }
			if (phase==="active") arrive();
			else if (phase!=="hero") dispose();
		} catch (error) {
			dispose();
			console.warn("[hyacine] 已结束首页过渡",error);
		}
	});
	cancelDeparture=dispose;
	observer.observe(content,{attributes:true,attributeFilter:["data-content-phase","data-conversation-session"]});
	motion.addEventListener?.("change",dispose,{signal});
	document.addEventListener("visibilitychange",dispose,{signal});
	window.addEventListener("resize",dispose,{signal});
	window.addEventListener("pointerdown",e=>{if(!active || !seat.contains(e.target))dispose()},{capture:true,signal});
	window.addEventListener("keydown",e=>{if(e.key==="Escape"||active)dispose()},{capture:true,signal});
	timeout=setTimeout(dispose,4000);
	return true;
}
// 侧栏选中条：换会话时，选中的底色从旧的一行滑到新的一行。
// 滑动的 260 毫秒里，底色交给列表里一块临时的垫底层；它不在行里，宿主挪动、淡入行时都带不走它。
const calm = () => document.hidden || darkNow() || prefersReducedMotion();

function watchRows() {
	if (typeof MutationObserver !== "function" || !window.Element?.prototype?.animate || !document.body) return () => {};
	const ROW = '[data-row-key^="session:"]', ON = ROW+'[aria-selected="true"]';
	const abort = new AbortController(), signal = abort.signal;
	let last = null, moving = null;

	// 位置都相对会话列表来记，滚动列表不影响。正在滑时取垫底层当前的位置，连续点击能接着走。
	function locate(row) {
		const tree = row?.closest('[role="tree"]');
		const box = (moving?.row===row ? moving.pill : row)?.getBoundingClientRect();
		if (!tree || !box.height) return null;
		const base = tree.getBoundingClientRect().top;
		return {row,tree,top:box.top-base};
	}
	// 宿主重排列表时行还在滑，终点要按排版位置算。
	function rest(row, tree) {
		let top = 0, el = row;
		while (el && el!==tree) {
			top += el.offsetTop;
			const parent = el.offsetParent;
			if (parent && !tree.contains(parent)) return top-tree.offsetTop;
			el = parent;
		}
		return top;
	}
	function slide(row, tree, from, end) {
		const far = end-from.top;
		// 隔得很远时只走最后一段，免得拖成一道长影。
		const start = Math.abs(far)>420 ? end-Math.sign(far)*420 : from.top;
		const pill = document.createElement("div");
		pill.className = "hy-row-pill";
		pill.setAttribute("aria-hidden","true");
		Object.assign(pill.style,{left:row.getBoundingClientRect().left-tree.getBoundingClientRect().left+"px",width:row.offsetWidth+"px",top:end+"px",height:row.offsetHeight+"px",borderWidth:`0 ${row.clientLeft}px`});
		tree.append(pill);
		tree.setAttribute("data-hy-row-stage","");
		row.setAttribute("data-hy-sliding","");
		// 高度始终是一行，只平移；曲线和换页时输入框的一致。
		// 不用 transform：那样会单独合成一层，滑动时整列文字的抗锯齿会变，看着像闪一下。
		const run = pill.animate([{top:start+"px"},{top:end+"px"}],{id:"hy-row-slide",duration:260,easing:"cubic-bezier(.32,.36,.21,1)"});
		// 换会话时宿主要渲染整页，会顿一两下。时间按帧累加，一帧最多算 20 毫秒：顿住时停在原地，之后接着走，不会一步跳到头。
		// 画面一直很慢时，最多占 0.9 秒就收尾。
		run.pause();
		let begin, seen, spent = 0;
		const step = now => {
			spent += Math.min(now-(seen ?? now),20)*run.playbackRate;
			seen = now;
			begin ??= now;
			if (spent>=260 || (now-begin)*run.playbackRate>900) return move.stop();
			run.currentTime = spent;
			frame = requestAnimationFrame(step);
		};
		let frame = requestAnimationFrame(step);
		const move = {row,pill,stop(){
			cancelAnimationFrame(frame);
			run.cancel();
			pill.remove();
			tree.removeAttribute("data-hy-row-stage");
			row.removeAttribute("data-hy-sliding");
			if (moving===move) moving = null;
		}};
		moving = move;
	}
	function shift() {
		const row = document.querySelector(ON);
		if (!row || row===last?.row) return;
		// 新会话的草稿行离开时会直接消失，用操作那一刻记下的位置。
		const from = last?.row.isConnected ? locate(last.row) : last;
		moving?.stop();
		last = locate(row);
		if (!from || !last || from.tree!==last.tree || calm()) return;
		const end = rest(row,last.tree);
		// 行正被宿主挪动时，终点没变也由垫底层先占住。
		if (Math.abs(end-from.top)>=4 || Math.abs(end-last.top)>=4) slide(row,last.tree,from,end);
	}
	const guard = run => () => {
		try {run()} catch (error) {last=null;moving?.stop()}
	};
	const observer = new MutationObserver(records=>{
		if (records.some(record=>record.target.matches?.(ROW))) guard(shift)();
	});
	observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:["aria-selected"]});
	const note = guard(()=>{last=locate(document.querySelector(ON))});
	for (const name of ["pointerdown","keydown"]) window.addEventListener(name,note,{capture:true,passive:true,signal});
	return () => {
		abort.abort();
		observer.disconnect();
		moving?.stop();
		last = null;
	};
}
// 回复过程的衔接：正文一段段浮入，状态行顺着往下滑，结束时淡出，换成操作行。
// 由 thinking.js 在状态行出现和离开时调用。不改内容，不碰滚动位置；停在底部时宿主自己跟随，状态行本来就不动。
const REPLY_MS = 220;
const REPLY_EASE = "cubic-bezier(.3,.6,.2,1)";

function followReply(row) {
	const flow = row.closest?.("[data-chat-flow]");
	const port = row.closest?.("[data-conversation-scroll]");
	if (!flow || !port || !row.animate || !window.ResizeObserver) return null;
	const floats = new WeakMap();
	let fresh = false, held = false, ended = false, last = measure();
	// 换页和首条消息有自己的过渡；宿主自带的折叠动画开着时也让给它。
	const busy = () => calm() || cancelTurn || cancelDeparture || flow.hasAttribute("data-chat-motion");

	function measure() {
		const top = port.scrollTop;
		return {y:row.offsetTop,top,tail:port.scrollHeight-port.clientHeight-top<3};
	}
	function float(el, prior) {
		const a = el.animate([{opacity:0,translate:"0px 6px"},{opacity:1,translate:"0px 0px"}],
			{id:"hy-reply-in",duration:REPLY_MS*1.2,delay:REPLY_MS*.25,easing:REPLY_EASE,fill:"backwards"});
		if (prior) a.currentTime = prior.currentTime;
		floats.set(el,a);
	}
	function take(records) {
		const changes = new Map();
		for (const {target,addedNodes,removedNodes} of records) {
			const change = changes.get(target) || {added:[],removed:[]};
			for (const n of addedNodes) if (n.nodeType===1) change.added.push(n);
			for (const n of removedNodes) if (n.nodeType===1) change.removed.push(n);
			changes.set(target,change);
		}
		const quiet = busy();
		for (const [target,{added,removed}] of changes) for (const el of added) {
			if (!el.isConnected || quiet) continue;
			const kind = el.dataset?.chatFlowKind;
			if (kind==="turn-tail") {
				el.animate([{opacity:0},{opacity:1}],{id:"hy-reply-tail",duration:REPLY_MS,delay:held?120:0,easing:"ease",fill:"backwards"});
			} else if (kind==="assistant-step") {
				fresh = true;
				float(el);
			} else if (!kind && el===target.lastElementChild && target.matches('[class*="_markdown"],ul,ol,tbody') &&
				target.closest('[data-chat-flow-kind="assistant-step"] [class*="_markdown"]')) {
				// 流式解析会把一段换成表格或代码块。换节点时接着原来的进度走，已经走完的不再重来。
				const prior = removed.map(n=>floats.get(n)).find(a=>a?.playState==="running");
				if (removed.length && !prior) continue;
				fresh = true;
				if (floats.get(target)?.playState!=="running") float(el,prior);
			}
		}
	}
	const inserted = new MutationObserver(records=>{
		try {take(records)} catch (error) {inserted.disconnect()}
	});
	// 在绘制前回调，当帧补上位移。用排版位置算，不受自己的动画影响。
	const grown = new ResizeObserver(()=>{
		if (!row.isConnected) return;
		const now = measure();
		const dy = now.y-last.y-(now.tail && last.tail ? now.top-last.top : 0);
		// 同一段里换行只轻轻让一下，不然状态行会压住刚写出来的那一行。
		const lift = fresh ? dy : Math.min(dy,10);
		last = now;
		fresh = false;
		if (dy<3 || dy>320 || busy()) return;
		row.animate([{translate:"0px "+-lift+"px"},{translate:"0px 0px"}],
			{id:"hy-reply-slide",duration:REPLY_MS,easing:REPLY_EASE,composite:"add"});
	});
	inserted.observe(flow,{childList:true,subtree:true});
	grown.observe(flow);

	// 宿主收尾时先把状态行藏起来，约两帧后换成操作行。留一份当帧的样子淡出。
	function finish() {
		if (held || ended || busy()) return;
		const box = row.getBoundingClientRect(), view = port.getBoundingClientRect();
		if (!box.height || box.bottom<=view.top || box.bottom>=view.bottom) return;
		held = true;
		const style = getComputedStyle(row), ghost = row.cloneNode(true);
		// 让淡出副本停在当前摆角，避免回复恰好结束时风铃突然回正。
		const icon = row.querySelector(':scope > span:has([data-hy-thought]) > span[aria-hidden="true"]:first-child');
		if (icon) ghost.style.setProperty("--hy-chime-exit",getComputedStyle(icon,"::before").transform);
		ghost.removeAttribute("data-chat-running");
		ghost.removeAttribute("data-holding");
		ghost.classList.add("hy-status-ghost");
		ghost.inert = true;
		ghost.setAttribute("aria-hidden","true");
		Object.assign(ghost.style,{left:box.left+"px",top:box.top+"px",width:box.width+"px",height:box.height+"px",
			fontSize:style.fontSize,lineHeight:style.lineHeight,color:style.color});
		document.body.append(ghost);
		const out = ghost.animate([{opacity:1},{opacity:0}],{id:"hy-reply-out",duration:REPLY_MS*.7,easing:"ease",fill:"forwards"});
		out.onfinish = out.oncancel = () => ghost.remove();
	}
	function stop() {
		if (ended) return;
		// 状态行离开和操作行进来在同一次提交里，先把没读的记录处理完。
		const rest = inserted.takeRecords();
		inserted.disconnect();
		grown.disconnect();
		if (flow.isConnected) take(rest);
		ended = true;
	}
	return {finish,stop};
}
// 输入框换行、粘贴和清空时，高度平滑变化。只动画滚动容器的高度，文字、光标和输入法不受影响。
function followInput(card) {
	const box = card.querySelector?.("[data-input-scroll]"), draft = box?.firstElementChild;
	if (!draft || !box.animate || !window.ResizeObserver) return null;
	let run = null, last = 0, width = 0;
	function settle() {
		const a = run;
		run = null;
		if (a) {a.onfinish=null;a.cancel()}
		box.removeAttribute("data-hy-growing");
	}
	const observer = new ResizeObserver(()=>{
		const shown = run ? box.getBoundingClientRect().height : last;
		settle();
		const next = box.offsetHeight, wide = box.offsetWidth, resized = wide!==width;
		last = next;
		width = wide;
		// 首次测量、窗口变宽变窄、换页和发送首条任务时直接到位。
		if (!shown || !next || resized || Math.abs(next-shown)<2 || cancelTurn || cancelDeparture || calm()) return;
		box.setAttribute("data-hy-growing","");
		run = box.animate([{height:shown+"px"},{height:next+"px"}],{id:"hy-grow",duration:150,easing:"cubic-bezier(.3,.6,.2,1)"});
		run.onfinish = settle;
	});
	observer.observe(draft);
	return () => {observer.disconnect();settle()};
}
// 《星铁全文本》里的风堇原句或连续节选，篇目与行号见 独立预览/风堇问候语.md。
const THINKING_LINES = [
	"会不会还有其他解法呢……",
	"让我先试试…",
	"请稍等我片刻吧。",
	"没准会有新的发现。",
	"先观察再行动吧。",
	"交给我吧！"
];

// 只识别 RunningStatus 的中文模板。计时来自宿主，不在主题里再开一个计时器。
function thinkingClock(text) {
	const match = /^深度求索中(?:，用时 ((?:\d+小时)?(?:\d+分)?\d+秒)(?:\s*···)?)?$/u.exec(text);
	return match ? (match[1] ? "用时 " + match[1] : "") : null;
}

function watchThinking() {
	if (typeof document === "undefined" || !document.body?.querySelectorAll ||
		typeof MutationObserver !== "function") return () => {};

	const selector = "[data-chat-running]";
	const active = new Map();
	const recent = new Map();
	let pool = [];
	let last = "";

	function draw() {
		if (!pool.length) pool = THINKING_LINES.slice();
		const from = pool.length > 1 ? pool.filter(line => line !== last) : pool;
		last = from[Math.floor(Math.random() * from.length)];
		pool.splice(pool.indexOf(last), 1);
		return last;
	}

	function clear(entry) {
		for (const layer of entry.layers) {
			layer.removeAttribute("data-hy-thought");
			layer.removeAttribute("data-hy-elapsed");
		}
		entry.layers = [];
	}

	function paint(row, entry) {
		// 先留下收尾的样子，再把字还给宿主。
		if (row.hasAttribute("data-holding")) entry.follow?.finish();
		const label = row.querySelector("[data-shimmer]");
		const base = label?.firstElementChild;
		const shine = label?.querySelector('[aria-hidden="true"][inert] [data-shimmer-text]')?.parentElement;
		const time = base && thinkingClock(base.textContent);
		if (row.hasAttribute("data-holding") || row.getAttribute("aria-hidden") === "true" ||
			row.querySelector('[role="status"]')?.textContent !== "深度求索中" ||
			!base || !shine || time == null) {
			clear(entry);
			return;
		}

		// 会话切换或流式渲染可能重建同一轮的状态行。只在内存中记住最近的轮次。
		const session = row.closest("[data-conversation-session]")?.dataset.conversationSession;
		const turn = row.previousElementSibling?.dataset.chatTurn;
		const key = session && turn ? session + "/" + turn : "";
		if (!entry.line || (key && entry.key && key !== entry.key)) {
			entry.line = recent.get(key) || draw();
		}
		if (key && key !== entry.key) {
			entry.key = key;
			recent.set(key, entry.line);
			if (recent.size > 48) recent.delete(recent.keys().next().value);
		}

		// 保留原始文字和读屏状态。原字层、扫光层必须同时换字，否则会出现重影。
		if (base !== entry.layers[0] || shine !== entry.layers[1]) {
			clear(entry);
			entry.layers = [base, shine];
		}
		for (const layer of entry.layers) {
			if (layer.dataset.hyThought !== entry.line) layer.dataset.hyThought = entry.line;
			if (!time) layer.removeAttribute("data-hy-elapsed");
			else if (layer.dataset.hyElapsed !== time) layer.dataset.hyElapsed = time;
		}
	}

	function attach(row) {
		if (!row.isConnected || active.has(row)) return;
		const entry = { layers: [], line: "", key: "" };
		entry.observer = new MutationObserver(() => paint(row, entry));
		entry.observer.observe(row, {
			childList: true, characterData: true, subtree: true,
			attributeFilter: ["data-shimmer", "data-shimmer-text", "data-holding", "aria-hidden"],
		});
		active.set(row, entry);
		try { entry.follow = followReply(row); } catch (error) { entry.follow = null; }
		paint(row, entry);
	}

	function drop(row, entry) {
		entry.observer.disconnect();
		try { entry.follow?.stop(); } catch (error) { /* 过渡失败不影响状态行 */ }
		clear(entry);
		active.delete(row);
	}

	// 页级只查新增的节点。逐秒的文字更新只在运行行内监听。
	const observer = new MutationObserver(records => {
		for (const [row, entry] of active) if (!row.isConnected) drop(row, entry);
		for (const record of records) for (const node of record.addedNodes) {
			if (node.nodeType !== 1) continue;
			if (node.matches(selector)) attach(node);
			else if (node.childElementCount) node.querySelectorAll(selector).forEach(attach);
		}
	});
	observer.observe(document.body, { childList: true, subtree: true });
	document.body.querySelectorAll(selector).forEach(attach);
	return () => {
		observer.disconnect();
		for (const [row, entry] of active) drop(row, entry);
		recent.clear();
	};
}

		/** 依赖：theme 服务（ui-theme 提供）。 */
		const inject = ["theme"];

		/* ---- 开屏 ---- */

		let currentIntro = null;
		let introPlayed = false;

		// @hy-boot-begin markup
		const INTRO_MS = 3000;
		const INTRO_CHOICES = [2000, 2500, INTRO_MS, 3500, 4000, 5000];
		// 下拉框提交字符串，本地偏好保存毫秒数。旧版无时长或偏好损坏时使用 3 秒。
		function introDurationMs(value) {
			const ms = typeof value === "string" ? Number(value) : value;
			return INTRO_CHOICES.includes(ms) ? ms : INTRO_MS;
		}
		const EXIT_MS = 720;
		const MAX_BOOT_MS = 15000;
		const LAST_INTRO = SOURCE + "/last-intro";
		const LAST_SCHEME = SOURCE + "/boot-scheme";
		const EARLY = "__hyacineBootV1";

		/** 5 月 21 日：风堇登场的日子。可用 ?hyacine=anniv 预览。 */
		function isAnniversary(now) {
			try {
				if (new URLSearchParams(window.location.search).get("hyacine") === "anniv") return true;
			} catch (error) {
				/* ignore */
			}
			const date = now instanceof Date ? now : new Date();
			return date.getMonth() === 4 && date.getDate() === 21;
		}

		/**
		 * 开屏的结构：底色 → 樱粉光晕 → 主视觉 → 掠光 → 彩色光尘 → 名字。
		 * 主视觉的四边羽化与渐进虚化已经烘进 webp 的 alpha 里（tools/gen_splash.py），
		 * 所以这里只是一张会「对焦」的图，不需要再叠蒙版。
		 * 氛围是三件小首饰：光晕里的色温差、名字上方的光谱发丝线、三颗彩色光尘；
		 * 除此之外整屏只有粉与白。
		 * 光尘位置写在 CSS 的 nth-child 里，不用运行时随机——否则抽帧截图就和真机对不上。
		 */
		function introMarkup(activeGreeting, now) {
			const parts = [];
			parts.push('<div class="hy-intro-bg"></div>');
			// 光尘放在舞台之前：舞台不是层叠上下文（为了混合），这里靠 DOM 先后
			// 让立绘盖住光尘——它们只从羽化边和空白处露出来
			parts.push('<div class="hy-intro-motes">' + "<i></i>".repeat(3) + "</div>");
			parts.push('<div class="hy-intro-scene"><div class="hy-intro-stage">');
			parts.push('<i class="hy-intro-glow"></i>');
			parts.push(
				`<img class="hy-intro-art" src="${SPLASH_URI}" alt="" draggable="false">`,
			);
			parts.push('<i class="hy-intro-sheen"></i>');
			parts.push("</div>");

			parts.push('<div class="hy-intro-wordmark">');
			parts.push(`<img class="hy-intro-logo" src="${WORDMARK_URI}" alt="" draggable="false">`);
			parts.push(`<img class="hy-intro-sign" src="${SIGN_URI}" alt="" draggable="false">`);
			// 只取内置台词，localStorage 仅保存经过校验的索引。
			parts.push('<div class="hy-voice-seat"><div class="hy-voice-copy"><span class="hy-intro-tag">' + activeGreeting + '</span></div>' + "<div class=\"hy-pv-mail\"> <div class=\"hy-pv-mail-head\" aria-hidden=\"true\"> <span class=\"hy-pv-wink\"></span> <span class=\"hy-pv-mail-id\">HYACINE</span> <span class=\"hy-pv-shapes\"><i></i><i></i><i></i></span> </div> <div class=\"hy-pv-mail-body\"> <div class=\"hy-pv-message\" role=\"status\" aria-atomic=\"true\"></div> <div class=\"hy-pv-progress\" aria-hidden=\"true\"><i></i><b></b></div> </div> </div>" + '</div>');
			if (isAnniversary(now)) {
				parts.push('<span class="hy-intro-anniv">05 · 21　天空祭司初次降临的日子</span>');
			}
			parts.push("</div></div>");
			return parts.join("");
		}
		// @hy-boot-end markup

		/**
		 * Windows 的那三个窗口按钮是原生绘制的：preload 把 body 上一颗探针 span 的
		 * background/color（取自 --dsw-specific-sidebar-fill / --dsw-alias-label-primary）
		 * 通过 IPC 交给主窗口。它永远压在页面之上，开屏时就是一块跟画面无关的色块。
		 * 这里把探针的底色改成透明，再碰一下 body 的 style 触发它的 MutationObserver，
		 * 让原生层跟着变透明——按钮就只剩字形浮在画面上。
		 */
		function clearWindowCaption() {
			const root = document.documentElement;
			if (!root || typeof root.hasAttribute !== "function") return true;
			if (!root.hasAttribute("data-windows-titlebar")) return true;
			let probe = null;
			try {
				probe =
					document.querySelector('body > span[style*="--dsw-specific-sidebar-fill"]') ||
					document.querySelector('body > span[style*="--dsw-alias-label-primary"]');
			} catch (error) {
				return true;
			}
			if (!probe) return false;
			try {
				probe.style.backgroundColor = "transparent";
				document.body.style.setProperty("--hyacine-caption", "1");
			} catch (error) {
				return true;
			}
			console.info("[hyacine] window caption background cleared");
			return true;
		}

		/** 探针可能比插件晚挂到 body 上，找不到就重试几秒。 */
		function clearWindowCaptionWhenReady() {
			let left = 12;
			const attempt = () => {
				if (clearWindowCaption()) return;
				left -= 1;
				if (left > 0) setTimeout(attempt, 400);
			};
			attempt();
		}

		// @hy-boot-begin player
		function introOff() {
			try {
				const flag = new URLSearchParams(window.location.search).get("hyacine");
				return flag === "off" || flag === "nointro";
			} catch { return false; }
		}

		function dayKey(now) {
			return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join("-");
		}
		function readIntroKey(key) {
			try { return window.localStorage.getItem(key); } catch { return null; }
		}
		function writeIntroKey(key, value) {
			try { window.localStorage.setItem(key, value); } catch { /* 存储不可用时仍能正常开屏。 */ }
		}
		function reducedIntro() {
			try { return !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches; }
			catch { return false; }
		}
		function wantsIntro(settings, now) {
			return settings.intro !== "never" &&
				(settings.intro !== "daily" || readIntroKey(LAST_INTRO) !== dayKey(now));
		}

		/**
		 * 桌面首帧、Host 注入、插件独立播放共用。只挂在 body，不碰 React 的 #root。
		 * 先盖住插件加载页。桌面后台预载、首帧解码和窗口最小化都不计入播放时长。
		 * 可见时共用同一条时间线，默认 2280 + 720 ms，加载慢时不提前揭幕。
		 */
		function startIntro({ now, greeting, weight, introMs, replay = false, early = false, quiet = "", onFinish }) {
			const totalMs = introDurationMs(introMs);
			const body = document.body;
			if (!body) return null;
			const node = document.createElement("div");
			node.className = "hy-intro";
			node.setAttribute("aria-hidden", "true");
			if (replay) node.setAttribute("data-replay", "");
			if (quiet) {
				node.setAttribute("data-quiet", quiet);
				node.innerHTML = '<img class="hy-intro-sign" alt="" draggable="false" src="' + SIGN_URI + '">';
			} else {
				node.innerHTML = introMarkup(greetingAt(now, greeting, weight).text, now);
			}
			if (!quiet) node.setAttribute("data-paused", "");
			body.appendChild(node);
			const time = () => window.performance?.now?.() ?? Date.now();

			// Electron 先用 show:false 的窗口预热页面，此时 visibilityState 可能已为 visible。
			// 首次显示还需桌面窗口激活或从隐藏状态恢复。失焦不等于隐藏，之后只看可见性。
			const desktop = !replay && !!window.dshDesktopBoot;
			const hidden = () => document.hidden === true || document.visibilityState === "hidden";
			let shown = !desktop || typeof document.hasFocus !== "function" || document.hasFocus();
			let decoding = false, decodeTimer = 0, paintFrame = 0;
			let since = null, played = 0, presented = false;
			const elapsed = () => played + (since === null ? 0 : Math.max(0, time() - since));
			let exitAt = 0;
			let skipped = false, leaving = false, done = false, claimed = !early;
			let timer = 0, cutoff = 0, frame = 0;
			let waiting = false, readyAt = 0;
			function signalStage(phase, msg) {
				const title=phase==="waiting" && node.querySelector?.(".hy-intro-wordmark");
				const y=title && title.getBoundingClientRect().top;
				node.setAttribute("data-wait",phase);
				if (title && !reducedIntro()) {
					const dy=y-title.getBoundingClientRect().top;
					if (Math.abs(dy)>1) title.animate?.([{translate:"0 "+dy+"px"},{translate:"0 0"}],{duration:360,easing:"cubic-bezier(.22,.7,.28,1)"});
				}
				const label=node.querySelector?.(".hy-pv-message");
				if(label)label.textContent=msg;
			}
			const state = {
				quiet, day: dayKey(now),
				claim() { claimed = true; notePlayback(); check(); },
				cancel: finish,
			};

			function notePlayback() {
				if (presented && claimed && !replay && !quiet && readIntroKey(LAST_INTRO) !== state.day) {
					writeIntroKey(LAST_INTRO, state.day);
				}
			}
			function cancelPaint() {
				if (paintFrame) window.cancelAnimationFrame?.(paintFrame);
				paintFrame = 0;
			}
			function beginVisible() {
				paintFrame = 0;
				if (done || since !== null || hidden() || !shown || decoding) return;
				if (!node.parentNode) { finish(); return; }
				since = time();
				presented = true;
				node.removeAttribute?.("data-paused");
				notePlayback();
				if (leaving) {
					timer = setTimeout(finish, Math.max(0, exitAt - elapsed()) + 220);
					return;
				}
				clearTimeout(cutoff);
				cutoff = setTimeout(finish, Math.max(0, MAX_BOOT_MS - played));
				check();
			}
			function afterPaint() {
				if (done || quiet || since !== null || paintFrame || hidden() || !shown || decoding) return;
				if (!window.requestAnimationFrame) { beginVisible(); return; }
				// 让底纸先经过一次合成，再把 CSS 动效与停留计时一起放开。
				paintFrame = window.requestAnimationFrame(() => {
					paintFrame = window.requestAnimationFrame(beginVisible);
				});
			}
			function onFocus() {
				shown = true;
				afterPaint();
			}
			function onVisibility() {
				if (done || quiet) return;
				if (!hidden()) { onFocus(); return; }
				cancelPaint();
				if (since !== null) {
					played = elapsed();
					since = null;
				}
				node.setAttribute("data-paused", "");
				unschedule();
				clearTimeout(cutoff);
			}
			function prepareVisible() {
				window.addEventListener?.("focus", onFocus);
				document.addEventListener?.("visibilitychange", onVisibility);
				const images = Array.from(node.querySelectorAll?.("img") || []).filter(img => typeof img.decode === "function");
				if (!images.length) { afterPaint(); return; }
				decoding = true;
				const decoded = () => {
					if (!decoding || done) return;
					decoding = false;
					clearTimeout(decodeTimer);
					afterPaint();
				};
				// 内置素材解码失败也不阻塞会话。
				decodeTimer = setTimeout(decoded, 520);
				Promise.allSettled(images.map(img => img.decode())).then(decoded);
			}

			function stopListening() {
				window.removeEventListener?.("pointerdown", skip, true);
				window.removeEventListener?.("keydown", skip, true);
			}
			function unschedule() {
				clearTimeout(timer);
				if (frame) window.cancelAnimationFrame?.(frame);
				frame = 0;
			}
			function finish() {
				if (done) return;
				done = true;
				cancelPaint();
				clearTimeout(decodeTimer);
				window.removeEventListener?.("focus", onFocus);
				document.removeEventListener?.("visibilitychange", onVisibility);
				unschedule();
				clearTimeout(cutoff);
				stopListening();
				node.removeEventListener?.("animationend", ended);
				if (node.parentNode) node.parentNode.removeChild(node);
				onFinish?.(state);
			}
			function ended(event) {
				if (event.target === node && event.animationName === "hy-intro-out") finish();
			}
			function leave() {
				if (done || leaving) return;
				if (quiet || reducedIntro() || !node.addEventListener || (skipped && since === null)) { finish(); return; }
				leaving = true;
				unschedule();
				stopListening();
				clearTimeout(cutoff);
				const duration = skipped ? 210 : EXIT_MS;
				exitAt = elapsed() + duration;
				if (replay && skipped) node.style.setProperty("--hy-from", window.getComputedStyle(node).opacity);
				node.style.setProperty("--hy-out", duration + "ms");
				node.addEventListener("animationend", ended);
				node.setAttribute("data-leaving", "");
				// 主线程忙时，优先让动画真正跑完。未产生 animationend 时也能卸载。
				timer = setTimeout(finish, duration + 220);
			}
			function skip(event) {
				if (done || leaving) return;
				// 重播时跳过开屏应留在通用设置。
				if (replay && event?.key === "Escape") {event.preventDefault?.();event.stopPropagation?.();}
				// 普通跳过只缩短停留，不让未装完的转圈穿帮。Esc 始终可以直接回到宿主。
				if (event?.key === "Escape" && document.querySelector?.("[data-dsh-boot]")) { finish(); return; }
				skipped = true;
				check();
			}
			function readiness() {
				if (replay) return "ready";
				const boot = document.querySelector?.("[data-dsh-boot]");
				// DSH 0.4 在错误态会把 spinner 整块替换为失败列表。
				if (boot) return boot.querySelector?.("[data-dsh-boot-spinner]") ? "pending" : "error";
				const root = document.getElementById?.("root");
				if (root && !root.firstElementChild) return "pending";
				if (!claimed && !root) return "pending";
				return "ready";
			}
			function check() {
				if (done || leaving) return;
				unschedule();
				const phase = readiness();
				if (phase === "error" || !node.parentNode) { finish(); return; }
				if (!quiet && !skipped && since === null) {
					// 交接可以早于窗口显示；只处理错误，不消耗用户的时间。
					if (phase === "pending" && !hidden()) timer = setTimeout(check, 120);
					return;
				}
				if (phase === "pending") {
					if (!quiet && !skipped && !waiting && elapsed() >= totalMs + 160) {
						waiting = true;
						signalStage("waiting","等我几秒钟！！");
					}
					timer = setTimeout(check, 65);
					return;
				}
				if (waiting && !skipped && !readyAt) {
					readyAt = elapsed() + 235;
					signalStage("ready","来了来了！！");
				}
				const left = quiet || skipped ? 0 : Math.max(readyAt, totalMs - EXIT_MS) - elapsed();
				if (left > 0) {
					timer = setTimeout(check, Math.ceil(left));
					return;
				}
				// 首页先合成一帧再透出来，不能在移除加载卡片的同一任务里揭幕。
				if (replay || !window.requestAnimationFrame) { leave(); return; }
				frame = window.requestAnimationFrame(() => {
					frame = window.requestAnimationFrame(() => {
						frame = 0;
						if (readiness() === "ready") leave();
						else check();
					});
				});
			}
			if (quiet) cutoff = setTimeout(finish, MAX_BOOT_MS);
			window.addEventListener?.("pointerdown", skip, true);
			window.addEventListener?.("keydown", skip, true);
			if (early) timer = setTimeout(check, 32);
			if (!quiet) prepareVisible();
			else if (!early) check();
			return state;
		}
		// @hy-boot-end player

		function stopIntro() {
			currentIntro?.cancel();
			currentIntro = null;
		}
		function mountIntro(replay = false) {
			if (introOff() || (!replay && introPlayed)) return;
			const now = new Date();
			const prior = window[EARLY];
			if (!replay && prior) {
				// 早期画面已结束（例如用户跳过或启动超时）也不再来一次。
				introPlayed = true;
				currentIntro = prior.scene;
				if (prior.host && currentIntro && document.getElementById?.("hyacine-first-frame")) prior.joined = true;
				if (currentIntro) prior.release = () => { if (currentIntro === prior.scene) currentIntro = null; };
				currentIntro?.claim();
				return;
			}
			if (reducedIntro() || (!replay && !wantsIntro(look, now))) return;
			stopIntro();
			paintGreeting(now);
			try {
				currentIntro = startIntro({
					now, greeting: look.greeting, weight: look.weight, introMs: look.introMs, replay,
					onFinish(scene) { if (currentIntro === scene) currentIntro = null; },
				});
				if (currentIntro) {
					introPlayed = true;
				}
			} catch (error) {
				console.warn("[hyacine] intro mount failed", error);
			}
		}

		/** ?hyacine=off 时完全不碰主题。 */
		function isDisabled() {
			try {
				return new URLSearchParams(window.location.search).get("hyacine") === "off";
			} catch (error) {
				return false;
			}
		}

		function mountStyle() {
			try {
				if (document.querySelector(`style[${STYLE_ATTR}]`)) return;
				const style = document.createElement("style");
				style.setAttribute(STYLE_ATTR, "");
				style.setAttribute("data-plugin", "dsh-theme-hyacine");
				style.textContent = CSS;
				document.head.appendChild(style);
			} catch (error) {
				console.warn("[hyacine] style mount failed", error);
			}
		}

		function unmountStyle() {
			try {
				const style = document.querySelector(`style[${STYLE_ATTR}]`);
				if (style && style.parentNode) style.parentNode.removeChild(style);
			} catch (error) {
				/* ignore */
			}
		}

		/* ---- 外观偏好：背景用哪一版 ---- */

		const LOOK_KEY = SOURCE + "/look";
		const INTRO_MODES = { always: "每次打开", daily: "每天首次", never: "不自动播放" };
		const LOOK_DEFAULT = { hero: "art", intro: "always", greeting: "auto", introMs: INTRO_MS, weight: 60, bubbles:"lively", transitions:true };
		// ID 由时段和下标组成，存储只接受这里列出的值。
		// @hy-boot-begin ids
		const QUOTE_IDS = Object.fromEntries(VOICES.map(q=>[q.id,q]));
		// @hy-boot-end ids
		let replayIntro = null;
		/** 背景的两版，新对话页和对话页一起换：sky 彩虹印象，art 立绘。 */
		const HEROES = { art: "立绘", sky: "虹光" };
		let look = LOOK_DEFAULT;
		/** apply() 装好之后指向「按当前偏好重画」；没装主题时是 null，偏好照样能读写。 */
		let repaintLook = null;

		const has = (object, key) => typeof key === "string" && Object.prototype.hasOwnProperty.call(object, key);

		/** 不认识的值（旧版本留下的、手改坏的）退回默认；0.16.0 存过的 palette 直接忽略。 */
		function normalizeLook(raw) {
			const value = raw && typeof raw === "object" ? raw : {};
			return {
				hero: has(HEROES, value.hero) ? value.hero : LOOK_DEFAULT.hero,
				intro: has(INTRO_MODES, value.intro) ? value.intro : LOOK_DEFAULT.intro,
				greeting: has(QUOTE_IDS, value.greeting) ? value.greeting : LOOK_DEFAULT.greeting,
				introMs: introDurationMs(value.introMs),
				weight: voiceWeight(value.weight),
				bubbles: has(FLOATS,value.bubbles) ? value.bubbles : LOOK_DEFAULT.bubbles,
				transitions: typeof value.transitions === "boolean" ? value.transitions : LOOK_DEFAULT.transitions,
			};
		}
		function loadLook() {
			try {
				return normalizeLook(JSON.parse(window.localStorage.getItem(LOOK_KEY)));
			} catch (error) {
				return normalizeLook(null);
			}
		}
		function setLook(patch) {
			look = normalizeLook(Object.assign({}, look, patch));
			try {
				window.localStorage.setItem(LOOK_KEY, JSON.stringify(look));
			} catch (error) {
				/* 存不下就只在这次运行里有效 */
			}
			if (repaintLook) repaintLook();
		}

		/** value 为 null 时移除。 */
		function markBody(name, value) {
			try {
				if (value == null) document.body.removeAttribute(name);
				else document.body.setAttribute(name, value);
			} catch (error) {
				/* ignore */
			}
		}
		/** 另一个窗口改了偏好、而这边的设置正开着：把单选框拨到新的那一项。 */
		function syncLookInputs() {
			try {
				for (const input of document.querySelectorAll(".hy-look input[data-look]")) {
					const current = look[input.getAttribute("data-look")];
						input.checked = input.type === "checkbox" ? current === true : current === input.value;
				}
				for (const select of document.querySelectorAll(".hy-look select[data-look]")) {
					select.value = look[select.getAttribute("data-look")];
				}
			} catch (error) {
				/* ignore */
			}
		}
		function watchLookStorage() {
			const onStorage = (event) => {
				if (event && event.key !== null && event.key !== LOOK_KEY) return;
				look = loadLook();
				if (repaintLook) repaintLook();
				syncLookInputs();
			};
			try {
				window.addEventListener("storage", onStorage);
			} catch (error) {
				return () => {};
			}
			return () => {
				try {
					window.removeEventListener("storage", onStorage);
				} catch (error) {
					/* ignore */
				}
			};
		}

		/** 开屏和首页使用同一条台词。新启动和切换时段才自动抽取，深夜跨过零点时保持同一句。 */
		const DAYPART_MS = 60 * 1000;
		// @hy-boot-begin clock
		function daypartOf(hour) {
			if (hour < 5 || hour >= 22) return "night";
			if (hour < 11) return "morning";
			if (hour < 14) return "noon";
			if (hour < 18) return "afternoon";
			return "evening";
		}
		// 仅按本地时钟选池。旧版的 15 个「时段-编号」继续用作固定句的稳定 ID。
		const PRIOR_KEY = SOURCE + "/last-voice";
		let selectedVoice = null;
		function voiceWeight(value) {
			if (typeof value === "string" && /^(0|60|75)$/.test(value)) value = Number(value);
			return [0, 60, 75].includes(value) ? value : 60;
		}
		function voiceFits(row, part) {
			return row.only.includes(part) || row.boost.includes(part);
		}
		function chooseVoice(part, previous, weight, random = Math.random) {
			const other = Object.values(QUOTE_IDS).filter(q => q.id !== previous);
			const priority = other.filter(q => voiceFits(q, part));
			const general = other.filter(q => !q.only.length && !voiceFits(q, part));
			const pool = !weight ? priority.concat(general) :
				!general.length ? priority : !priority.length ? general :
				random() * 100 < weight ? priority : general;
			return pool[Math.floor(random() * pool.length)];
		}
		function greetingAt(now, id, weight = 60, redraw = false) {
			const part = daypartOf(now.getHours());
			const fixed = typeof id === "string" && Object.hasOwn(QUOTE_IDS, id) ? QUOTE_IDS[id] : null;
			const key = fixed?.id || "auto";
			if (!redraw && selectedVoice?.part === part && selectedVoice.setting === key) {
				return selectedVoice.row;
			}
			// 桌面首帧和客户端分别编译。仅接手这一次启动里已经合法抽中的句子。
			const early = window[EARLY];
			const prior = early?.voice;
			const joined = !selectedVoice && !redraw && prior?.part === part && prior?.setting === key &&
				Object.hasOwn(QUOTE_IDS, prior.id) ? QUOTE_IDS[prior.id] : null;
			const previous = selectedVoice?.row?.id || readIntroKey(PRIOR_KEY);
			const row = fixed || (joined && (!joined.only.length || joined.only.includes(part)) ? joined : null)
				|| chooseVoice(part, previous, voiceWeight(weight));
			selectedVoice = {part, setting: key, row};
			if (early) early.voice = {part, setting: key, id: row.id};
			if (!joined && row.id !== previous) writeIntroKey(PRIOR_KEY, row.id);
			return row;
		}
		// @hy-boot-end clock
		function paintGreeting(now = new Date(), redraw = false) {
			const row = greetingAt(now, look.greeting, look.weight, redraw);
			const part = look.greeting === "auto" ? daypartOf(now.getHours()) : row.part;
			const index = row.index;
			markBody("data-hy-daypart", part);
			markBody("data-hy-variant", String(index));
			document.body.style?.setProperty?.("--hy-current", JSON.stringify(row.text));
			notifyGardens();
		}
		function watchDaypart() {
			const paint = () => paintGreeting();
			// 窗口放在后台时定时器会被节流，切回来补一次
			const onVisible = () => {
				if (!document.hidden) paint();
			};
			paint();
			const timer = setInterval(paint, DAYPART_MS);
			try {
				document.addEventListener("visibilitychange", onVisible);
			} catch (error) {
				/* ignore */
			}
			return () => {
				clearInterval(timer);
				try {
					document.removeEventListener("visibilitychange", onVisible);
				} catch (error) {
					/* ignore */
				}
				markBody("data-hy-daypart", null);
				markBody("data-hy-variant", null);
				document.body.style?.removeProperty?.("--hy-current");
			};
		}

		/**
		 * 设置 → 通用设置里的一行。用原生单选框 + defaultChecked（不依赖 hooks）：
		 * 选中的样子由 CSS 的 :has(input:checked) 画，点了立刻生效并记住。
		 */
		function LookOptions() {
			if (!react) return null;
			const h = react.createElement;
			// 只切换本次设置面板里的示意图，不动页面、问候语抽样或用户偏好。
			const preview = (value, title) => h("button", {
				key: value, type: "button", "data-preview": value, "aria-pressed": value === "home",
				onClick: ({currentTarget}) => {
					for (const button of currentTarget.parentElement.querySelectorAll("button[data-preview]"))
						button.setAttribute("aria-pressed", String(button === currentTarget));
				},
			}, title);
			const mini = (name, ...children) => h("span", {className: "hy-mini-" + name}, ...children);
			const heroThumb = (id) =>
				h("span", {className: "hy-look-thumb hy-look-" + id, "aria-hidden": "true"},
					mini("home",
						id === "art" ? mini("picture") : null,
						mini("heading",
							mini("air"), mini("badge", h("img", {src:BRAND_ICON, alt:""})),
							mini("signature"), mini("quote"),
						),
					),
					// 只用固定示例。无须读取会话内容，也不提交任务。
					mini("chat",
						mini("request", "给明天的我写张明信片。"),
						mini("reply", "明天的我，见字如面。"),
						mini("thought", mini("bell"), THINKING_LINES[5]),
					),
					mini("bar", mini("send")),
				);
			const card = (id) => h("label", {key:id, className:"hy-look-card"},
				h("input", {
					type:"radio", name:"hyacine-hero", value:id, "data-look":"hero",
					"aria-label":HEROES[id], "aria-description":id===LOOK_DEFAULT.hero ? "默认背景" : undefined,
					defaultChecked:look.hero===id, onChange:()=>setLook({hero:id}),
				}),
				heroThumb(id),
				h("span", {className:"hy-look-caption"}, HEROES[id],
					id === LOOK_DEFAULT.hero ? h("span", {className:"hy-look-default"}, "默认") : null,
					h("span", {className:"hy-look-tick", "aria-hidden":"true"}),
				),
			);
			const option = (id, text) => h("option", { key: id, value: id }, text);
			const select = (name, label, options) => h("select", {
				"data-look": name, "aria-label": label, defaultValue: look[name],
				onChange: (event) => setLook({ [name]: event.target.value }),
			}, options);
			return h(
				"div",
				{ className: "hy-look", ref:watchVoiceOwner },
				h(
					"div",
					{ className: "hy-look-head" },
					h("span", { title: "虹隽晨昏 · 风堇主题 v" + VERSION }, "虹隽晨昏 · 风堇主题"),
					h("span", { className: "hy-look-note" }, "浅色外观下生效"),
				),
				h("div", {className:"hy-look-group hy-look-pair"},
					h("div", {className:"hy-look-toolbar"},
						h("span", {className:"hy-look-label"}, "背景",
							h("span", {className:"hy-look-hint"}, "新对话和对话页共用")),
						h("div", {className:"hy-look-preview", role:"group", "aria-label":"预览页面"},
							preview("home","新对话"), preview("chat","对话中")),
					),
					h("div", {className:"hy-look-cards", role:"radiogroup", "aria-label":"背景（新对话和对话页共用）"},
						Object.keys(HEROES).map(card)),
				),
				h("div", { className: "hy-look-options hy-voices" },
					h("label", { className: "hy-look-group" },
						h("span", { className: "hy-look-label" }, "问候语"),
						select("greeting", "问候语", [option("auto", "随机问候"),
							...Object.entries({any:"通用",...PERIODS}).map(([part,label])=>
								h("optgroup",{key:part,label}, VOICES.filter(q=>(q.only[0]||"any")===part).map(q=>option(q.id,q.text)))),
						])),
					h("button", {type:"button", className:"hy-choose", "aria-haspopup":"dialog", onClick:browseVoices,
						title:"按时段查看 19 句问候的出处，选择并固定问候语"}, "按时段选句"),
				),
				h("div", {className:"hy-look-options hy-splash"},
					h("label", { className:"hy-look-group" },
						h("span", { className: "hy-look-label" }, "开屏动画"),
						select("intro", "开屏动画", Object.entries(INTRO_MODES).map(([id, label]) => option(id, label)))),
					h("label", { className: "hy-look-group" },
						h("span", { className: "hy-look-label" }, "开屏时长"),
						select("introMs", "开屏时长", INTRO_CHOICES.map(ms => option(ms, ms / 1000 + " 秒")))),
					!introOff() && h("button", {
						type: "button", className: "hy-look-replay",
						title: "按所选时长重播，从画面可见时计时，含渐隐。点击或按键可跳过" + (window[EARLY]?.joined ? " · 已从桌面启动页接续" : ""),
						onClick: () => { if (replayIntro) replayIntro(); },
					}, "重播开屏"),
				),
				h("div", { className: "hy-look-options hy-extra" },
					h("label", { className: "hy-look-group" },
						h("span", { className:"hy-look-label" }, "应景句优先概率"),
						select("weight","应景句优先概率",[option(60,"60% · 默认"),option(75,"75% · 更常遇到"),option(0,"每句等概率")])),
					h("label", { className: "hy-look-group" },
						h("span", { className:"hy-look-label" }, "标题气泡"),
						select("bubbles","标题气泡",Object.entries(FLOATS).map(([id,name])=>option(id,name)))),
					h("label",{className:"hy-look-group hy-turn-option",
						title:"控制会话切换、首次发送、背景和问候语的过渡。关闭后直接切换，可减少卡顿。"},
						h("span",{className:"hy-look-label"},"切换动画"),
						h("span",{className:"hy-switch"},
							h("input",{type:"checkbox",role:"switch","data-look":"transitions",
								"aria-label":"切换动画","aria-description":"关闭后会话、首条消息、背景和问候语直接切换。开屏动画单独设置。",
								defaultChecked:look.transitions,
								onChange:event=>setLook({transitions:event.target.checked})}),
							h("span",{className:"hy-switch-rail","aria-hidden":"true"}),
							h("span",{className:"hy-switch-on","aria-hidden":"true"},"开启"),
							h("span",{className:"hy-switch-off","aria-hidden":"true"},"关闭")))),
				h("div", {className:"hy-guide"}, "点签名看像素颜文字，点风铃吹泡泡，点问候语换一句。"),
			);
		}

		/** settings.general.item 是 list 插槽；10.5 排在宿主的「外观」（10）后面、「字号大小」前面。 */
		function registerLook(ctx) {
			if (!react) return;
			try {
				ctx.inject(["slots"], (scope) => {
					try {
						if (!scope.slots || typeof scope.slots.inject !== "function") return;
						scope.slots.inject("settings.general.item", () =>
							scope.slots.register({ name: "settings.general.item", id: "hyacine-look", order: 10.5 }, LookOptions),
						);
					} catch (error) {
						console.warn("[hyacine] settings row registration failed", error);
					}
				});
			} catch (error) {
				console.warn("[hyacine] settings row registration failed", error);
			}
		}

		/* ---- 输入卡：长文本时提高不透明度 ---- */

		/** 超过这个字数（不含空白）算「长段」。 */
		const COMPOSER_LONG_CHARS = 96;
		/** 或者编辑区高过 3 行，同样算长段（代码那种短行多的情况）。 */
		const COMPOSER_LONG_ROWS = 3;
		const COMPOSER_LONG_CLASS = "hy-composer-solid";

		/** 编辑区里是否有「长文本」：字数够多，或者已经写到三行以上。 */
		function composerIsLong(card) {
			try {
				const editor =
					card.querySelector('[data-lexical-editor="true"]') ||
					card.querySelector("[data-lexical-editor]");
				if (!editor) return false;

				const text = (editor.textContent || "").replace(/[\u200B\uFEFF]/g, "");
				if (text.trim().length >= COMPOSER_LONG_CHARS) return true;

				if (typeof editor.getBoundingClientRect !== "function") return false;
				const rect = editor.getBoundingClientRect();
				if (!rect || !rect.height) return false;
				const computed =
					typeof window.getComputedStyle === "function" ? window.getComputedStyle(editor) : null;
				const lineHeight = parseFloat(computed && computed.lineHeight) || 24;
				return rect.height >= lineHeight * COMPOSER_LONG_ROWS - 4;
			} catch (error) {
				return false;
			}
		}

		/**
		 * 输入卡是 React 每次切会话都可能重建的节点，这里不猜渲染时机：
		 * 先扫一遍，之后靠 focusin / input / pointerdown 补挂；
		 * 每张卡挂一个 MutationObserver，负责粘贴、发送清空这些不发 input 的变化。
		 */
		function watchComposer() {
			if (typeof document === "undefined" || typeof MutationObserver !== "function") return () => {};
			if (typeof document.querySelectorAll !== "function") return () => {};

			const entries = new Map();
			let stopped = false;
			let timer = 0;

			const update = (card) => {
				if (stopped) return;
				const entry = entries.get(card);
				if (!entry) return;
				const next = composerIsLong(card);
				if (next === entry.last) return;
				entry.last = next;
				try {
					card.classList.toggle(COMPOSER_LONG_CLASS, next);
				} catch (error) {
					/* ignore */
				}
			};

			const attach = (card) => {
				if (stopped || !card || entries.has(card)) return;
				const entry = { last: null, observer: null };
				entries.set(card, entry);
				try {
					entry.observer = new MutationObserver(() => update(card));
					entry.observer.observe(card, { childList: true, characterData: true, subtree: true });
				} catch (error) {
					/* 没有 MutationObserver 也不影响初始状态 */
				}
				try { entry.follow = followInput(card); } catch (error) { entry.follow = null; }
				update(card);
			};

			const scan = () => {
				if (stopped) return;
				let found = [];
				try {
					found = Array.from(document.querySelectorAll("[data-composer-card]"));
				} catch (error) {
					return;
				}
				for (const card of found) attach(card);
				for (const [card, entry] of entries) {
					const gone = typeof card.isConnected === "boolean" ? !card.isConnected : !card.parentNode;
					if (!gone) continue;
					try {
						if (entry.observer) entry.observer.disconnect();
						entry.follow?.();
					} catch (error) {
						/* ignore */
					}
					entries.delete(card);
				}
			};

			scan();
			// 插件可能比输入卡先挂上，补扫一次；之后由交互事件驱动
			try {
				timer = setTimeout(scan, 800);
			} catch (error) {
				timer = 0;
			}
			const onEvent = () => scan();
			try {
				document.addEventListener("focusin", onEvent, true);
				document.addEventListener("input", onEvent, true);
				document.addEventListener("pointerdown", onEvent, true);
			} catch (error) {
				/* ignore */
			}

			return () => {
				stopped = true;
				if (timer) {
					clearTimeout(timer);
					timer = 0;
				}
				try {
					document.removeEventListener("focusin", onEvent, true);
					document.removeEventListener("input", onEvent, true);
					document.removeEventListener("pointerdown", onEvent, true);
				} catch (error) {
					/* ignore */
				}
				for (const [, entry] of entries) {
					try {
						if (entry.observer) entry.observer.disconnect();
						entry.follow?.();
					} catch (error) {
						/* ignore */
					}
				}
				entries.clear();
			};
		}

		/* ---- 小互动与彩蛋 ---- */

		function prefersReducedMotion() {
			try {
				return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
			} catch (error) {
				return false;
			}
		}

		/** v1 只给浅色上妆：深色下不放泡泡、不放晨光，保持 DSH 原生的夜空。 */
		function darkNow() {
			try {
				const body = document.body;
				return !!(body && typeof body.hasAttribute === "function" && body.hasAttribute("data-ds-dark-theme"));
			} catch (error) {
				return false;
			}
		}

		/**
		 * 在 (x, y) 吹起一簇肥皂泡：每颗一口气升上去，慢下来时破掉。
		 * opts.big（点新对话页的徽记）时更多、更大、散得更开。
		 * 上升高度不超过离窗口顶边的距离——侧栏徽记就在最上面，泡泡不该全飞出窗外。
		 * 一次性节点，BURST_MS 后自己移除。
		 */
		const BURST_MS = 2600;
		function bubbleParts(count, room, big) {
			const parts = [];
			for (let i = 0; i < count; i += 1) {
				const s = big ? 10 + Math.random() * 14 : 8 + Math.random() * 10;
				const x = (Math.random() - 0.5) * (big ? 180 : 100);
				const y = -Math.min((big ? 90 : 70) + Math.random() * (big ? 120 : 80), room);
				const w = 3 + Math.random() * 6;
				const p = 760 + Math.random() * 520;
				const d = 1250 + Math.random() * 600;
				const delay = i * (big ? 55 : 42) + Math.random() * 60;
				const spark = i % 3 === 1;
				const vars =
					`--x:${x.toFixed(1)}px;--y:${y.toFixed(1)}px;--w:${w.toFixed(1)}px;--p:${p.toFixed(0)}ms;` +
					`--s:${s.toFixed(1)}px;--d:${d.toFixed(0)}ms;--delay:${delay.toFixed(0)}ms`;
				parts.push(
					`<i class="hy-bubble" style="${vars}"><b><span class="hy-bb"></span><span class="hy-drops"></span>` +
						(spark ? '<span class="hy-spark"></span>' : "") +
						"</b></i>",
				);
			}
			return parts.join("");
		}
		function spawnBurst(x, y, count, big) {
			if (prefersReducedMotion() || darkNow()) return null;
			const body = document.body;
			if (!body) return null;
			let node = null;
			try {
				node = document.createElement("div");
				node.className = "hy-burst";
				node.setAttribute("aria-hidden", "true");
				node.setAttribute("style", `left:${Math.round(x)}px;top:${Math.round(y)}px`);
				node.innerHTML = bubbleParts(count, Math.max(40, y - 12), !!big);
				body.appendChild(node);
			} catch (error) {
				return null;
			}
			setTimeout(() => removeNode(node), BURST_MS);
			return node;
		}
		function removeNode(node) {
			try {
				if (node && node.parentNode) node.parentNode.removeChild(node);
			} catch (error) {
				/* ignore */
			}
		}

		/**
		 * 风铃：从 C 大调五声音阶的高八度里随机挑五个音，每个音是一只正弦
		 * 加两层不协和泛音（2.76 / 5.4 倍，铃铛的金属感），指数衰减。
		 * 总音量压到 0.045，只在用户自己点徽记、或触发晨光彩蛋时响。
		 * 传 seq（音的下标数组）就按顺序弹，不传就随机挑五个。
		 */
		const CHIME_NOTES = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
		const CHIME_PARTIALS = [
			[1, 1, 2.2],
			[2.76, 0.22, 0.6],
			[5.4, 0.08, 0.3],
		];
		let chimeAudio = null;
		function playChime(seq) {
			try {
				const Ctor = window.AudioContext || window.webkitAudioContext;
				if (typeof Ctor !== "function") return false;
				if (!chimeAudio) chimeAudio = new Ctor();
				const ac = chimeAudio;
				// resume / close 都返回 Promise，被拒（没有用户手势、已关闭）时不能让它变成未处理的 rejection
				if (ac.state === "suspended" && typeof ac.resume === "function") {
					const resumed = ac.resume();
					if (resumed && typeof resumed.catch === "function") resumed.catch(() => {});
				}
				const master = ac.createGain();
				master.gain.value = 0.045;
				master.connect(ac.destination);
				const start = ac.currentTime + 0.02;
				let prev = -1;
				const count = Array.isArray(seq) ? seq.length : 5;
				for (let i = 0; i < count; i += 1) {
					let n = Array.isArray(seq) ? seq[i] : Math.floor(Math.random() * CHIME_NOTES.length);
					if (!Array.isArray(seq) && n === prev) n = (n + 2) % CHIME_NOTES.length;
					prev = n;
					const t = start + i * 0.12 + Math.random() * 0.04;
					for (const [ratio, peak, decay] of CHIME_PARTIALS) {
						const osc = ac.createOscillator();
						const gain = ac.createGain();
						osc.type = "sine";
						osc.frequency.value = CHIME_NOTES[n] * ratio;
						gain.gain.setValueAtTime(0.0001, t);
						gain.gain.exponentialRampToValueAtTime(peak, t + 0.006);
						gain.gain.exponentialRampToValueAtTime(0.0001, t + decay);
						osc.connect(gain);
						gain.connect(master);
						osc.start(t);
						osc.stop(t + decay + 0.05);
					}
				}
				return true;
			} catch (error) {
				return false;
			}
		}

		/** 让徽记大幅摆一下（重新触发 .hy-chime 动画）。 */
		function swingIcon(el) {
			if (!el || !el.classList) return;
			try {
				el.classList.remove("hy-chime");
				void el.offsetWidth; // 重新触发动画
				el.classList.add("hy-chime");
				setTimeout(() => {
					try {
						el.classList.remove("hy-chime");
					} catch (error) {
						/* ignore */
					}
				}, 1600);
			} catch (error) {
				/* ignore */
			}
		}

		/** 彩蛋一：900ms 内连点三下侧栏的徽记，风铃响一串，徽记大幅摆动，飘起一簇泡泡。 */
		const CHIME_CLICKS = 3;
		const CHIME_WINDOW_MS = 900;
		let chimeHits = [];
		function ringChime(el) {
			playChime();
			swingIcon(el);
			try {
				const rect = el.getBoundingClientRect();
				spawnBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.4, 9, false);
			} catch (error) {
				/* ignore */
			}
		}

		// 旧版宿主无自定义标题插槽时，同一枚风铃仍只吹泡泡。
		function inHero(el) {
			try {
				return !!(el && el.closest && el.closest('[class*="_fishHitbox"], [data-phase="hero"], [data-content-phase="hero"]'));
			} catch (error) {
				return false;
			}
		}
		function onBrandClick(event) {
			const el = event && event.currentTarget;
			if (inHero(el)) {
				if (darkNow() || prefersReducedMotion()) return;
				const rect = el?.getBoundingClientRect?.();
				if (rect) {
					swingIcon(el);
					spawnBurst(rect.left + rect.width / 2, rect.top + rect.height * .24, 10, true);
				}
				return;
			}
			const now = Date.now();
			chimeHits = chimeHits.filter((t) => now - t < CHIME_WINDOW_MS);
			chimeHits.push(now);
			if (chimeHits.length < CHIME_CLICKS) return;
			chimeHits = [];
			ringChime(el);
		}

		/** 彩蛋二：焦点不在输入框时按 ↑↑↓↓←→←→BA，一道晨光扫过，中间浮出一句话。 */
		const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
		const DAWN_MS = 4400;
		let dawnNode = null;
		let dawnTimer = 0;
		function stopDawn() {
			const node = dawnNode;
			dawnNode = null;
			if (dawnTimer) {
				clearTimeout(dawnTimer);
				dawnTimer = 0;
			}
			try {
				if (node && node.parentNode) node.parentNode.removeChild(node);
			} catch (error) {
				/* ignore */
			}
		}
		function showDawn() {
			if (dawnNode || darkNow()) return null;
			const body = document.body;
			if (!body) return null;
			let node = null;
			try {
				node = document.createElement("div");
				node.className = "hy-dawn";
				node.setAttribute("aria-hidden", "true");
				node.innerHTML =
					'<div class="hy-dawn-card"><p class="hy-dawn-en">It’s you who healed the sky.</p>' +
					'<p class="hy-dawn-zh">是你，治愈了这片天空。</p></div>';
				body.appendChild(node);
			} catch (error) {
				return null;
			}
			dawnNode = node;
			playChime();
			dawnTimer = setTimeout(stopDawn, DAWN_MS);
			return node;
		}

		/**
		 * 送出时的泡泡：不去猜按钮的状态（同一颗按钮复用发送 / 停止 / 继续），
		 * 只认「按下 Enter 或点了发送键之前编辑区有字，片刻之后编辑区空了」——
		 * 这就是真的发出去了。斜杠命令（/ 开头）不算。
		 * 监听全挂在 window 的捕获阶段：先于 Lexical 和 React 看到事件，那时字还在。
		 */
		function watchInteractions() {
			if (typeof window === "undefined" || typeof window.addEventListener !== "function") return () => {};
			let stopped = false;
			let konamiAt = 0;
			const timers = new Set();

			const later = (fn, ms) => {
				const id = setTimeout(() => {
					timers.delete(id);
					if (!stopped) fn();
				}, ms);
				timers.add(id);
			};
			const readText = (editor) =>
				((editor && editor.textContent) || "").replace(/[​﻿]/g, "").trim();
			const currentEditor = () => {
				try {
					return (
						document.querySelector("[data-composer-seat] [data-lexical-editor]") ||
						document.querySelector("[data-lexical-editor]")
					);
				} catch (error) {
					return null;
				}
			};
			const centerOf = (el, dy) => {
				try {
					const rect = el.getBoundingClientRect();
					return { x: rect.left + rect.width / 2, y: rect.top + rect.height * (dy == null ? 0.5 : dy) };
				} catch (error) {
					return null;
				}
			};
			const originFor = (editor) => {
				try {
					const seat = editor.closest("[data-composer-seat]");
					const button = seat && seat.querySelector('button[class*="_primary"]');
					if (button) return centerOf(button, 0.3);
					const rect = editor.getBoundingClientRect();
					return { x: rect.right - 24, y: rect.top };
				} catch (error) {
					return null;
				}
			};
			const armSend = (editor, origin) => {
				const before = readText(editor);
				if (!before || before.charAt(0) === "/" || !origin) return;
				try {
					if (watchFirstSend(editor)) return;
				} catch (error) {
					cancelDeparture?.();
					console.warn("[hyacine] 已跳过首页过渡",error);
				}
				const check = (left) => {
					if (!look.transitions) return;
					const now = currentEditor();
					if (!readText(now)) {
						spawnBurst(origin.x, origin.y, 8, false);
						return;
					}
					if (left > 0) later(() => check(left - 1), 160);
				};
				later(() => check(2), 140);
			};

			const onKeyDown = (event) => {
				const target = event.target;
				const editable =
					!!target &&
					(target.isContentEditable === true || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName || ""));
				if (!editable) {
					const key = typeof event.key === "string" && event.key.length === 1 ? event.key.toLowerCase() : event.key;
					if (key === KONAMI[konamiAt]) {
						konamiAt += 1;
						if (konamiAt === KONAMI.length) {
							konamiAt = 0;
							showDawn();
						}
					} else if (key === "ArrowUp") {
						konamiAt = konamiAt >= 2 ? 2 : 1;
					} else {
						konamiAt = 0;
					}
					return;
				}
				if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
				const editor = target.closest ? target.closest("[data-lexical-editor]") : null;
				if (editor && look.transitions && !prefersReducedMotion() && !darkNow()) armSend(editor, originFor(editor));
			};

			const onClick = (event) => {
				const target = event.target;
				const button =
					target && target.closest ? target.closest('[data-composer-seat] button[class*="_primary"]') : null;
				if (!button || button.disabled) return;
				const seat = button.closest("[data-composer-seat]");
				const editor = seat && seat.querySelector("[data-lexical-editor]");
				if (editor && look.transitions && !prefersReducedMotion() && !darkNow()) armSend(editor, centerOf(button, 0.3));
			};

			try {
				window.addEventListener("keydown", onKeyDown, true);
				window.addEventListener("click", onClick, true);
			} catch (error) {
				return () => {};
			}

			return () => {
				stopped = true;
				for (const id of timers) clearTimeout(id);
				timers.clear();
				cancelDeparture?.();
				stopDawn();
				try {
					window.removeEventListener("keydown", onKeyDown, true);
					window.removeEventListener("click", onClick, true);
				} catch (error) {
					/* ignore */
				}
				if (chimeAudio && typeof chimeAudio.close === "function") {
					try {
						const closed = chimeAudio.close();
						if (closed && typeof closed.catch === "function") closed.catch(() => {});
					} catch (error) {
						/* ignore */
					}
				}
				chimeAudio = null;
			};
		}

		/**
		 * 权限确认：Q 版风堇托着腮趴在对话框上沿。
		 * 认对话框靠文字（「启用完全权限」/ Enable full access），不靠类名——类名带构建哈希、
		 * 结构每个版本都可能变，文字最稳；再加一道尺寸门槛（设置面板里也可能出现这几个字，
		 * 但面板比确认框大得多），免得趴到设置面板上去。
		 * 贴纸挂在 body 上、position: fixed，按对话框的 getBoundingClientRect 摆：对话框入场动画、
		 * 改变大小、窗口缩放时重新摆；对话框离开文档（或切到深色）就一起拿走。
		 */
		const PERM_TEXT = /启用完全权限|完全权限\s*[?？]|enable\s+full[\s-]*(access|permission)/i;
		const STICKER_W = 96;
		const STICKER_H = 90; // 240×226 的图按 96px 宽
		const STICKER_OVERLAP = 22; // 下沿压进对话框顶边的距离
		const STICKER_INSET = 52; // 离对话框右边的距离，让开右上角的关闭键
		function watchPermissionDialogs() {
			if (typeof document === "undefined" || typeof MutationObserver !== "function" || !STICKER_URI) return () => {};
			let stopped = false;
			let pending = 0;
			let observer = null;
			const live = new Map();

			const place = (dialog, img) => {
				let r = null;
				try {
					r = dialog.getBoundingClientRect();
				} catch (error) {
					return;
				}
				const vw = window.innerWidth || 0;
				const ok =
					r.width > 220 && r.height > 90 && r.width <= Math.min(780, vw * 0.94) && r.height <= 600 &&
					r.top >= STICKER_H - STICKER_OVERLAP + 4;
				img.style.display = ok ? "" : "none";
				if (!ok) return;
				img.style.left = `${Math.round(r.right - STICKER_INSET - STICKER_W)}px`;
				img.style.top = `${Math.round(r.top + STICKER_OVERLAP - STICKER_H)}px`;
				try {
					if (!dialog.classList.contains("hy-perm")) dialog.classList.add("hy-perm");
				} catch (error) {
					/* React 重渲染可能把类名冲掉，下次摆位时补回来 */
				}
			};
			const drop = (dialog, entry) => {
				live.delete(dialog);
				entry.timers.forEach((id) => clearTimeout(id));
				try {
					if (entry.ro) entry.ro.disconnect();
				} catch (error) {
					/* ignore */
				}
				removeNode(entry.img);
				try {
					dialog.classList.remove("hy-perm");
				} catch (error) {
					/* ignore */
				}
			};
			const attach = (dialog) => {
				let img = null;
				try {
					img = document.createElement("img");
					img.className = "hy-perm-sticker";
					img.src = STICKER_URI;
					img.alt = "";
					img.draggable = false;
					img.setAttribute("aria-hidden", "true");
					img.style.display = "none";
					document.body.appendChild(img);
				} catch (error) {
					return;
				}
				// 层级跟着对话框走：取它祖先里最高的 z-index 再加一（宿主的对话框层级各版本可能不同）
				let z = 1000;
				try {
					for (let n = dialog; n && n !== document.body; n = n.parentElement) {
						const v = parseInt(getComputedStyle(n).zIndex, 10);
						if (!Number.isNaN(v)) z = Math.max(z, v);
					}
				} catch (error) {
					/* 取不到就用 1001 */
				}
				img.style.zIndex = String(z + 1);
				const entry = { img, ro: null, timers: [] };
				live.set(dialog, entry);
				const again = () => {
					if (!stopped && live.has(dialog)) place(dialog, img);
				};
				again();
				entry.timers = [80, 200, 360, 720].map((ms) => setTimeout(again, ms));
				try {
					entry.ro = new ResizeObserver(again);
					entry.ro.observe(dialog);
				} catch (error) {
					/* 没有 ResizeObserver 就只靠上面几次补摆 */
				}
			};
			const scan = () => {
				pending = 0;
				if (stopped) return;
				const dark = darkNow();
				for (const [dialog, entry] of Array.from(live)) {
					if (dark || !dialog.isConnected) drop(dialog, entry);
				}
				if (dark) return;
				let dialogs = [];
				try {
					dialogs = document.querySelectorAll('[role="dialog"], [role="alertdialog"]');
				} catch (error) {
					return;
				}
				for (const dialog of dialogs) {
					if (live.has(dialog)) continue;
					if (PERM_TEXT.test((dialog.textContent || "").slice(0, 800))) attach(dialog);
				}
			};
			const schedule = () => {
				if (!pending && !stopped) pending = setTimeout(scan, 90);
			};
			const onResize = () => {
				for (const [dialog, entry] of live) place(dialog, entry.img);
			};
			try {
				observer = new MutationObserver(schedule);
				observer.observe(document.body, { childList: true, subtree: true });
				window.addEventListener("resize", onResize);
			} catch (error) {
				return () => {};
			}
			scan();
			return () => {
				stopped = true;
				if (pending) clearTimeout(pending);
				try {
					observer.disconnect();
					window.removeEventListener("resize", onResize);
				} catch (error) {
					/* ignore */
				}
				for (const [dialog, entry] of Array.from(live)) drop(dialog, entry);
			};
		}

		/** 侧栏品牌：图标是风铃徽记，名字是手写签名（CSS 蒙版）。 */
		function HyacineBrandMark(props) {
			const size = props && typeof props.size === "number" ? props.size : 24;
			if (!react) return null;
			if (isDisabled() && primitives && primitives.FishLogo) {
				return react.createElement(primitives.FishLogo, { size });
			}
			// 宿主传来的 className（新对话页是 .fish）一起带上，布局与原来的鲸鱼一致
			const extra = props && typeof props.className === "string" && props.className ? " " + props.className : "";
			return react.createElement("img", {
				src: BRAND_ICON,
				width: size,
				height: size,
				alt: "",
				draggable: false,
				className: "hyacine-brand-icon" + extra,
				style: { width: size, height: size },
				onClick: onBrandClick,
			});
		}

		function HyacineBrandName() {
			if (!react) return null;
			if (isDisabled()) {
				return primitives && primitives.BrandWordmark
					? react.createElement(primitives.BrandWordmark, { includeMark: false })
					: null;
			}
			return react.createElement("span", { className: "hyacine-brand-name", title: "Hyacine" }, "Hyacine");
		}

		/**
		 * 品牌位是 single 插槽：官方品牌包在 cordis.patch.yml 里被关掉，
		 * 这里补上自己的 occupant；?hyacine=off 时退回官方图形。
		 */
		function registerBrand(ctx) {
			if (!react) return;
			try {
				ctx.inject(["slots"], (scope) => {
					try {
						if (!scope.slots || typeof scope.slots.inject !== "function") return;
						/** single 插槽只有一个 occupant；order 靠前可以先站住，失败再退回普通注册。 */
						const occupy = (name, component) => {
							try {
								return scope.slots.register({ name, order: -1000 }, component);
							} catch (error) {
								return scope.slots.register({ name }, component);
							}
						};
						scope.slots.inject("sidebar.brand.mark", () =>
							scope.slots.inject("sidebar.brand.name", function* () {
								try {
									yield occupy("sidebar.brand.mark", HyacineBrandMark);
								} catch (error) {
									console.warn("[hyacine] brand mark registration failed", error);
								}
								try {
									yield occupy("sidebar.brand.name", HyacineBrandName);
								} catch (error) {
									console.warn("[hyacine] brand name registration failed", error);
								}
							}),
						);
						// 旧版新对话页的独立徽标插槽也用同一枚风铃
						try {
							scope.slots.inject("conversation.hero.brand.mark", () =>
								occupy("conversation.hero.brand.mark", HyacineBrandMark),
							);
						} catch (error) {
							console.warn("[hyacine] hero brand registration failed", error);
						}
						try {
							scope.slots.inject("conversation.hero.headline", () =>
								scope.slots.register({name:"conversation.hero.headline",id:"hyacine-prism",order:-1000},HyacineHeadline));
						} catch (error) { console.warn("[hyacine] headline registration failed",error); }
					} catch (error) {
						console.warn("[hyacine] brand slot mount failed", error);
					}
				});
			} catch (error) {
				console.warn("[hyacine] brand registration failed", error);
			}
		}

		function apply(ctx) {
			try {
				registerBrand(ctx);
				if (isDisabled()) {
					console.info(`[hyacine] v${VERSION} disabled by ?hyacine=off`);
					return;
				}
				const theme = ctx.theme;
				if (!theme || typeof theme.overrideTokens !== "function" || typeof theme.getTheme !== "function") {
					console.warn("[hyacine] theme service unavailable, skin skipped");
					return;
				}

				look = loadLook();
				mountStyle();
				registerLook(ctx);

				let disposer = null;
				let busy = false;
				let lightNow = false;
				// 关闭后把换页和侧栏的监听器一起卸下，不测量布局，也不复制标题。
				let stopMoves = null;
				const refreshMoves = () => {
					const enabled = lightNow && look.transitions && !prefersReducedMotion();
					markBody("data-hy-transitions", enabled ? null : "off");
					if (!enabled) {
						stopMoves?.();
						stopMoves = null;
						cancelDeparture?.();
						cancelTurn?.();
					} else if (!stopMoves) {
						const stopTurns = watchPageTurns();
						const stopRows = watchRows();
						stopMoves = () => { stopTurns(); stopRows(); };
					}
				};

				const retract = () => {
					const release = disposer;
					disposer = null;
					if (release !== null) release();
				};

				const sync = () => {
					if (busy) return;
					busy = true;
					try {
						const snapshot = theme.getTheme();
						const isLight = !!(snapshot && snapshot.active && snapshot.active.colorScheme === "light");
						lightNow = isLight;
						refreshMoves();
						if (!introOff()) {
							const mode = isLight ? "light" : "dark";
							if (readIntroKey(LAST_SCHEME) !== mode) writeIntroKey(LAST_SCHEME, mode);
						}
						if (!isLight) {
							closeVoices?.();
							stopIntro();
							const scene = window[EARLY]?.scene;
							if (scene?.quiet) scene.claim();
							else scene?.cancel();
						}
						if (isLight === (disposer !== null)) return;
						if (isLight) {
							disposer = theme.overrideTokens(SOURCE, TOKENS);
							console.info(`[hyacine] v${VERSION} light skin applied`);
						} else {
							retract();
							console.info("[hyacine] dark scheme, skin retracted");
						}
					} catch (error) {
						console.warn("[hyacine] token sync failed", error);
					} finally {
						busy = false;
					}
				};

				ctx.effect(() => {
					repaintLook = () => {
						refreshMoves();
						markBody("data-hy-hero", look.hero);
						paintGreeting();
					};
					replayIntro = () => { if (lightNow) mountIntro(true); };
					repaintLook();
					sync();
					const stopStorage = watchLookStorage();
					const stopDaypart = watchDaypart();
					const off = ctx.on("theme/change", sync);
					clearWindowCaptionWhenReady();
					if (lightNow) mountIntro();
					const stopComposer = watchComposer();
					const stopInteractions = watchInteractions();
					const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
					motion?.addEventListener?.("change", refreshMoves);
					const stopThinking = watchThinking();
					const stopPermission = watchPermissionDialogs();
					return () => {
						repaintLook = null;
						replayIntro = null;
						stopStorage();
						stopDaypart();
						stopComposer();
						stopInteractions();
						motion?.removeEventListener?.("change", refreshMoves);
						stopMoves?.();
						stopMoves = null;
						cancelDeparture?.();
						cancelTurn?.();
						stopThinking();
						stopPermission();
						for (const garden of gardens.values()) garden.dispose();
						closeVoices?.();
						markBody("data-hy-transitions",null);
						stopIntro();
						try {
							if (typeof off === "function") off();
						} catch (error) {
							/* ignore */
						}
						markBody("data-hy-hero", null);
						unmountStyle();
						try {
							retract();
						} catch (error) {
							/* ignore */
						}
					};
				}, "hyacine: theme token layer");
			} catch (error) {
				console.warn("[hyacine] apply failed", error);
			}
		}

		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
