# 追问 · dsh-selection-followup

[![npm version](https://img.shields.io/npm/v/@nmai_ch/dsh-selection-followup-bundle?label=npm)](https://www.npmjs.com/package/@nmai_ch/dsh-selection-followup-bundle)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Miao-kristoff/dsh-selection-followup?style=flat)](https://github.com/Miao-kristoff/dsh-selection-followup/stargazers)

![追问](nma-project-banner.svg)

在 DSH 回答中选中一段文字，把它变成一条带定位与引用的追问。适合需要在长回答里追问细节、核对依据、让模型逐条回答的场景。

## 安装

在 DSH 插件管理器里安装组合包（推荐）：

```text
@nmai_ch/dsh-selection-followup-bundle@1.0.3
```

或者通过「发现」页：添加市场索引

```text
https://cdn.jsdelivr.net/gh/Miao-kristoff/dsh-selection-followup@market-2026-12-22/market-index.json
```

然后搜索「追问」。安装后需完全退出并重开 DSH。

适用 DSH：`>=0.2.0 <0.3.0`（已在 `0.2.2-rc.1` 验证）。

## 文档

- [设计约定与取舍](DESIGN.md)
- [内部测试指南](TESTING.md)
- [发布步骤](RELEASE.md)
- [变更记录](CHANGELOG.md)

在 DSH 回答中选中文字后，选区工具条出现「追问」→ 选意图或自己写问题 → 生成带定位与引用的追问条目，按编号追加到输入框，最后一次性发给 Agent。

## 功能

- 选中回答文字后，DSH 原生选区工具条出现「追问」（与内置「引用文本」并列）
- 4 个内置意图：详细解释 / 通俗解释 / 我有疑问 / 与需求不符
- 设置 →「追问」里可以增删按钮、拖动排序，保存在浏览器本地
- 徽标支持键盘操作（↑↓ 选择、Enter 跳转、Esc 关闭）与「返回」上一次位置
- 同一页展示本地使用统计（选区出现 / 打开 / 插入 / 放弃 / 跳转 / 编辑），可重置；只记数字，不上传
- 追问面板打开时，被引用的原文会保持高亮（CSS Highlight API 叠加，不依赖选区）
- 也可以直接在面板里自己写一个问题，回车或点「添加」
- 所有条目共用一个开场白，自动编号，多次使用按条累积，不覆盖已有内容
- 定位按「第几条回答」区分（识别 `assistant-step` 与 `assistant` 两种行类型）：你上一条回答 / 你上上一条回答 / 你倒数第 N 条回答
- 定位再叠加「标题 → 列表序号 → 代码块 / 表格」，最后回退到「你上面的回答」
- 面板会自动避让输入框：下方放不下时改到选区上方展开
- 视觉全部使用 DSH 设计 token（颜色/字体/圆角/阴影），跟随深色模式
- 面板只保留动作 chips + 输入框，不重复展示选中内容和定位，也没有页脚
- 引文在原文中唯一时，定位自动省略小节/列表路径，避免提示词变长
- 条目始终追加到草稿末尾（而不是光标处），保证编号连续；草稿含引用 chip 时退回光标插入
- 每次插入前按顺序重排编号，删掉中间某条后不会出现 1、3、3
- 条目之间只留单换行，紧凑排布；只有用户自己写的正文与追问列表之间保留空行

## 定位的识别方式

选中文字后，插件从 DOM 读取两件事：

1. 这段文字属于哪个消息节点：`[data-chat-flow-kind]` + `[data-chat-turn]`，据此算出后面还有几条回答，得到「上一条 / 上上一条 / 倒数第 N 条」；
2. 在消息内部的位置：最近的 `h1-h6` 标题、`li` 序号、`pre`、`table`。

两者拼成一句人话，例如：

- `你上一条回答中提到`
- `你上上一条回答，第 2 点提到`
- `你上一条回答，「6.2 精确锚点…」下的第 1 项提到`
- `我之前的消息中提到`
- `你倒数第 3 条回答中关于「会话寿命」的部分，代码块里提到`

## 生成的格式

```text
关于你上面的回答：

1. 你上一条回答中提到：“下单会话大约只有 30 分钟寿命”。请用更通俗的语言解释，并给一个具体例子。

2. 你上上一条回答，第 2 点提到：“被限流时不要连点”。这里的“冷却”一般多久？
```

## 使用

1. 完全退出并重新打开 DSH，或在「设置 → 插件」里把本插件关掉再开启
2. 在回答中选中一段文字
3. 选区工具条点「追问」
4. 选意图或自己写问题，条目会追加到输入框；可继续编辑后再发送

## 当前限制

- 仅桌面端；移动端长按选择未适配
- 条目是输入框里的普通文本，编号不会随手动删除自动重排
- 只区分「第几条回答」，不区分同一条回答里被折叠/分页前的更早消息
- 暂未接 AI 候选问法（「AI 帮我问」）

## 安装位置

- 插件源码：`/Users/wuxinwei/Documents/deepseek-harness/default-workspace/dsh-selection-followup`
- 已安装到：`~/.dsh/profiles/desktop`（profile patch `selection-followup`）

## 隐私

- 意图配置、锚点、使用统计都只存在浏览器 `localStorage`；
- 插件不发起任何网络请求，也不会把选中的文字、输入的问题或消息内容写进统计；
- 统计只记数字（打开次数、按钮使用次数等），可在设置页「重置统计」清零；
- 卸载插件不会自动删除这些本地数据，需要时可手动清理浏览器存储。

## 兼容性

插件依赖 DSH 客户端的内部 DOM 标记：

- `[data-text-interaction-source]`：可交互的消息文本
- `[data-chat-flow-kind]` / `[data-chat-turn]` / `[data-chat-anchor-key]`：消息行与轮次
- `[data-conversation-session]`：当前会话
- `[data-conversation-scroll]` / `[data-composer-seat]`：滚动容器与输入框

DSH 升级后如果这些属性改名或结构变化，定位、跳转、高亮可能退化。每升一版 DSH，
建议按 `test/manual-checklist.md` 跑一遍。

## 开发

```sh
sh scripts/test.sh          # 逻辑回归（纯 Node，无需启动 DSH）
sh scripts/sync.sh          # 同步到已安装的 profile
sh scripts/sync.sh desktop  # 只同步某个 profile
```

改完客户端代码后，需要在「设置 → 插件」里把本插件关掉再打开（或重启 DSH）才会生效。

## 市场索引

L4 索引地址（GitHub raw 可能较慢，推荐 jsDelivr）：

```text
https://cdn.jsdelivr.net/gh/Miao-kristoff/dsh-selection-followup@market-2026-12-22/market-index.json
```
