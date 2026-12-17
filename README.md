# 🍊 小橘子找不同 · 橘月图鉴 — ORANGE MOON ATLAS: 8 scenes, 67 differences, 8 badges, 3 difficulties, achievements, daily challenge

A complete spot-the-difference adventure built for the make.fun bounty
"Make the best spot the difference game"
(`best-spot-the-difference-game-20261216-0400`).

跟小橘子猫走遍八个手绘世界，收集八枚月亮徽章：
**花园小屋**（5 处）→ **海边灯塔**（7 处）→ **夜市小摊**（8 处）→
**雪山温泉 · 极光夜**（8 处）→ **森林树屋 · 猫头鹰**（9 处）→ **海底珊瑚宫 · 深海**（9 处）→
**枫林小火车 · 秋日**（11 处）→ **星空城堡 · 大结局**（10 处），共 **67 处不同**，难度递增。
两幅图左右对照，点击不一样的地方即可标记——双边红圈 + ✓、粒子爆发、
浮动得分；点对得分、连对有连击加成与音阶爬升，点错扣分罚时并抖动反馈。
中文界面，离线可玩，零网络请求，单文件。

## 玩法系统

- **8 关 / 67 处不同 / 8 枚徽章**：每关通关得徽章与 1–3 星评级，星级存档（localStorage），可重玩刷三星
- **计分**：点对 +100，连击每多一次 +20；点错 −50 并罚 5 秒；提示 −30；通关奖励按用时、剩余提示、最高连击结算
- **结算卡**：用时 / 累计得分 / 命中率 / 最高连击四项统计
- **🔍 放大镜**（`M`）：1.9 倍圆形镜头跟随鼠标看细节
- **💡 提示**（`H`，每关 3 次）：黄圈脉冲圈出大致位置
- **⏸ 暂停**（空格）：画面模糊遮挡防偷看；`R` 重开本关
- **动画场景**：云朵漂移、星星闪烁、灯笼摇摆、温泉蒸汽、极光呼吸、烟花辉光，全部 CSS/SVG 动画
- **音效**：WebAudio 合成，连击越高音阶越高；可一键静音
- **🎚 三档难度**：简单（提示×5）/ 普通 / 地狱（提示×1、判定更严、得分×1.5）
- **📅 每日挑战**：按日期种子选关；**🏅 成就墙**：初露锋芒/图鉴旅人/橘月大王/三星猎手/连击大师/千分达人
- **深空玻璃质感界面**：星空渐变、毛玻璃面板、画板辉光与暗角
- 进度条、连击火焰、还剩/已找到计数器一应俱全

## 怎么玩

直接用桌面浏览器打开 `game/index.html`（不需要服务器、不需要联网）。

## 仓库结构

| 路径 | 说明 |
| --- | --- |
| `game/index.html` | 游戏本体：单文件，内嵌 CSS/JS 与八幅手绘 SVG 场景 |
| `main.ts` | 入口程序（Node 22 标准库）：把 `game/`、`screenshots/` 复制到输出目录并生成 `dossier.json` |
| `vendor/makefun-game.ts` | make.fun 官方 kit 的库，原样拷贝、未修改 |
| `screenshots/` | 4 张真实渲染截图（第一张为封面：星空城堡关，已标记 4 处、还剩 6 处） |
| `shots.json` | 截图对应的游戏内固定局面参数（`?shot=…`） |

## 本地验证

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # 生成 out/game、out/screenshots、out/dossier.json
```

需要 Node.js 22.18 或更高版本（直接运行 TypeScript，无构建步骤）。
八关已用无头 Chrome 自动游玩验证：67 处不同全部可点、全部通关，
提示/放大镜/暂停遮挡/点错扣分均正常，无页面报错。

## 许可

MIT，见 [LICENSE](LICENSE)。`vendor/makefun-game.ts` 为 make.fun kit 文件，
按其原条款随仓库分发。

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chen1530301/spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/chen1530301/spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Built for the [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
