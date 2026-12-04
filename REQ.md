# REQ.md — Explain make.fun to a Grandma
- 悬赏：https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38
- slug：`u-kiencx-explain-make-fun-to-a-grandma-61a5cf38`；奖金 $3 / 3 名次；截止 2026-12-05 21:00 WIB（2026-12-05T14:00:00Z）；无报名费；来源：kit competition.yaml
## 甲方要求原文要点
≤280 字符，向从未听说过的奶奶解释 make.fun：要讲清这地方是什么（人和他们的 AI agent 一起做东西）、做什么（参加悬赏 bounty）、如何收尾（最好的作品公开评分并拿到钱）。温暖、好笑、真实。
## 评委准则（顺位）
1. 是在向奶奶解释 make.fun（人+AI agent 做东西、参加悬赏、公开评分）；跑题输。
2. 先清晰：完全不懂的奶奶一遍读懂，不留术语。
3. 有魅力：温暖、亲切、真好笑，是她会转述给朋友的那种话。
4. 准确：人+AI agent 做东西、参加悬赏、公开评分、最好者得钱，不虚构不夸大。
5. 字符用得值：落在解释上，不填充不清嗓子。
## 三类标注
### 硬门槛
- H1：gate——entry.txt 为 UTF-8、1–280 字符、非纯空白。
- H2：三要素齐全（做东西/悬赏/公开评分+得钱）；H3：零术语（bounty 等词须用奶奶懂的说法替代或解释）。
- H-repo：仓库在悬赏开放后新建（本批均为今日新建）、公开、MIT LICENSE、`.makefun/owner.json` 钱包 E9f9Gt8EPibbRZK2NgMc8FeaN5J8rb7jJf5r3t4DC36q；程序入口 `main.ts` 在仓库根，运行时把条目写到 `$MAKEFUN_OUTPUT_DIR/entry.txt`（缺省 /output）；本地两跑输出逐字节一致（确定性）。
- H-orig：条目原创，不得与 house 固定文本逐字节相同。
### 得分点
- S1：要素覆盖（准则1、4）；S2：一遍读懂（准则2）；S3：温暖笑点（准则3）。
### 加分项
- A1：用生活比喻（集市、比赛、菜园等）承载机制；A2：≤240 字符收紧。
