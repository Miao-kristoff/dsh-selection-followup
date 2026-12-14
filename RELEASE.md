# 发布步骤（L3：npm 包）

两个包，**先插件、后组合包**。下面命令都在本目录执行。

## 0. 账号准备

1. 登录 npmjs.com，确认账号（`nmai_wu`）并已加入组织 `nmai_ch`。
2. 包名使用个人 scope：`@nmai_ch/dsh-selection-followup` 与
   `@nmai_ch/dsh-selection-followup-bundle`。个人 scope 随账号自带，**不需要创建组织**。
3. 生成发布令牌：头像 → Access Tokens → Generate New Token → **Automation** → 复制。
4. 写入本机 `~/.npmrc`（不要用账号密码）：

   ```sh
   echo '//registry.npmjs.org/:_authToken=粘贴你的令牌' >> ~/.npmrc
   chmod 600 ~/.npmrc
   ```

## 1. 自检

```sh
sh scripts/test.sh
```

## 2. 打包预检

```sh
NODE="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/node/bin/node"
PNPM="/Applications/DeepSeek Harness.app/Contents/Resources/runtime/primary-runtime/dependencies/pnpm/bin/pnpm.mjs"

"$NODE" "$PNPM" pack --pack-destination /tmp/l3-pack
tar -tzf /tmp/l3-pack/nmai-dsh-selection-followup-1.0.0.tgz
```

确认 `lib/client.js`、`lib/index.js`、`package.json` 在包里，且没有 `test/`、`scripts/`。

## 3. 发布

```sh
sh scripts/publish.sh all
```

脚本等价于在两个目录各跑一次：

```sh
pnpm publish --access public --no-git-checks
```

如果账号开了 2FA，终端会提示输入一次性验证码。

## 4. 验证

```sh
dsh plugin --profile test-l3 add @nmai_ch/dsh-selection-followup-bundle@1.0.0
```

或在 DSH 插件管理器里安装同一个 spec，确认：安装成功、bundle 被选中、插件出现在
设置 → 插件、启用后选区工具条出现「追问」。

## 4.1 新包的分阶段占位

npm 对新包启用 staged publishing：首次发布会先出现一个公开的 `0.0.0-stage` 占位版本，
真正的 `1.0.0` 随后写入。`npm view` 短暂显示 `0.0.0-stage` 属正常，不需要处理。

## 5. 回滚

```sh
npm deprecate @nmai_ch/dsh-selection-followup-bundle@1.0.0 "use 1.0.1"
```

npm 不允许删除后复用版本号，修问题请发新版本。

## 常见错误

| 现象 | 原因 | 处理 |
|---|---|---|
| `E404` / `scope not found` | 令牌不属于该 scope | 确认包名是 `@nmai_ch/...`，且账号已是 `nmai_ch` 组织成员 |
| `E403` | 令牌没有 publish 权限 / 不是包所有者 | 重新生成 Automation 令牌 |
| `EOTP` | 账号开了 2FA | 按提示输入验证码 |
| git 相关报错 | 目录不是干净的 git 仓库 | 用脚本里的 `--no-git-checks` |
| `EPUBLISHCONFLICT` | 版本已存在 | 升版本号 |
