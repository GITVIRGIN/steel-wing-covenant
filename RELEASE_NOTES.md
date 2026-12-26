# 钢翼盟约 v1.1.0

基于原发布分支 `main` 的 V10 全量升级版，运行文件仍位于 `GITVIRGIN/steel-wing-covenant` 根目录。

## 本次更新

- **剧情数据层扁平化重构**：把原先运行时叠加的 `revisions-v6`、`revisions-v7`、`revisions-v8`、`revision-runtime.mjs` 与 `scene-cuts-v7.mjs` 全部合并进 `story/chapters/ch01.mjs`–`ch09.mjs`、`story/knowledge-reveals.mjs` 与 `story/presentation-data.mjs`，移除冗余补丁加载，261 条无条件镜头绑定直接提升至 `node.scene`（保留 `presentationScene` 兼容立绘构图），历史存档与节点拓扑 100% 兼容。
- **全 9 章 V10 高张力硬核小说化重制**：覆盖 3,528 个节点、4,522 个文本槽位、39 项章末与终局结算文案及档案面板可见文案。拉开 `combat` / `duty` / `off_duty` 三档语气差，强化硬参数压迫感与活人烟火气；统一中文弯引号 `“”`，清除 AI 禁用词、无意义否定强调、冗余破折号（116 → 5）及超 220 字节点（4 → 0），严格守恒 `{callsign}`（19）、`{bridge_status}`（6）及全部正史门控。
- **图文核对与 18 张新增美术**：补齐 3 张独立核心场景图（`bg-hold.webp`、`bg-workshop.webp`、`bg-shore_receiver.webp`），并新增 15 张连续性分镜 `assets/story-v9/*.webp` 绑定全 9 章共 54 个节点；登记场景由 155 增至 170，全部完成目视核验。
- **前端 UI 修复**：将 `#dossier`、`#backlog`、`#saves`、`#confirm` 移至 `<body>` 顶层，修复标题页点击「读取存档」弹窗不可见的问题；为场景重试加载增加 `?retry=<ts>` 防缓存并在 `renderScene` 中复用已加载 URL。

## 验证范围

- `validateStory` 通过（`buildIssues: 0`、`3528/3528` 节点可达、`170/170` 场景实存且已核验、缺图 `0`）。
- 引擎实跑覆盖 `10/10` 终局（8 普通 + 1 隐藏 + 1 服从）、`32/32` 章末结果、`90/90` 选择点，真实历史存档 `legacy-ch8-real-pre-v7-save.json` 反序列化与推进正常。
- 文本终审：`cliches: 0`、`notBut: 0`、`endFinally: 0`、`over220: 0`、`straightQuotes: 0`、`cornerQuotes: 0`、`unbalancedCurly: 0`。
- 本地真实浏览器 E2E 实测通过（零 console error、零失败请求、18/18 新增图片 `1672×941` HTTP 200、标题页存读档弹窗正常、立绘与 V10 对白同屏正常）。

## 游玩提示

GitHub Pages 与原私密站点、本地预览的存档互不通用。下载离线包后须按 README 启动本机 HTTP 服务运行。
