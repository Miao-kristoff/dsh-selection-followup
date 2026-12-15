# 追问（选中文字引用）

在 DSH 的回答中选中一段文字，把它变成一条带定位和引用的追问，追加到输入框里。

## 能做什么

- 选中回答文字后，选区工具条出现「追问」，可一键打开追问面板；
- 面板提供可配置的意图按钮（详细解释 / 通俗解释 / 我有疑问 / 与需求不符），也可以自己写问题；
- 自动生成自然语言定位：上一条 / 上上一条 / 倒数第 N 条回答，以及标题、列表项、代码块、表格；
- 多条追问按编号累积，插入时自动重排，删除中间一条后编号仍然连续；
- 输入框上沿的圆形徽标可跳回引用原文，支持「返回上一次位置」和键盘操作；
- 设置页可增删按钮、拖动排序，并查看本地使用统计（只记数字，不上传）。

## 安装

在 DSH 的插件管理器中选择「通过名称安装」，输入：

```text
@nmai_ch/dsh-selection-followup-bundle@1.0.3
```

安装后**完全退出并重新打开 DSH**。

## 适用版本

DSH `>=0.2.0 <0.3.0`（已在 `0.2.2-rc.1` 验证）。

## 链接

- 源码与文档：https://github.com/Miao-kristoff/dsh-selection-followup
- 问题反馈：https://github.com/Miao-kristoff/dsh-selection-followup/issues
- 完整测试指南：https://github.com/Miao-kristoff/dsh-selection-followup/blob/main/TESTING.md

## 已知限制

- 仅桌面端，移动端不支持；
- 草稿里混用原生「引用文本」或 `@` 文件引用时，插入位置会退回光标处；
- 依赖 DSH 的内部 DOM 标记，DSH 升级后可能需要适配。
