# DSH 绘画插件

[English](README.md) | 中文

在 DSH 的普通聊天中上传图片，使用自然语言请求去白点、超分或参考图色彩迁移。本包适用于已安装 DSH 的使用者。请沿用自己的 DSH 配置和模型 API key，并准备一个已启用 `repair_white_spots` 路由的 paintingSR 服务。

## 安装或升级

1. 解压后将 `painting-workbench` 文件夹放在长期保留的位置。升级时，请保留原插件 `cordis.patch.yml` 里的服务地址和个性设置。
2. 在解压后的 `painting-workbench/cordis.patch.yml` 中把 `serviceUrl` 改为维护者提供的地址。若使用 SSH 转发，可保留默认值 `http://127.0.0.1:17860`，在单独终端运行下列命令并保持连接。将 `YOUR_SSH_HOST_ALIAS` 替换为维护者提供的 SSH 连接别名。
3. 停止运行中的 DSH Web。若现有 Web profile 已链接到插件目录，可用新版文件替换链接目标中的旧文件，保留配置后直接重启。首次安装或改用新目录时，在 DSH 源码根目录安装新版，再重启。请使用平时启动 DSH 时的同一个 `DSH_HOME`。

```sh
ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:17860:127.0.0.1:7860 YOUR_SSH_HOST_ALIAS
```

```sh
pnpm dsh plugin --profile web add 'link:/absolute/path/to/painting-workbench'
pnpm dsh web
```

## 在聊天中使用

- 上传 **1024 × 1024** 图片，发送「帮我去掉这张古画的白点」。整图默认优先 Bicubic 下采样到 256，再由 DiT4SR 恢复到 1024。指定区域、其他尺寸或明确要求 OpenCV 时使用 OpenCV。
- 发送「先标记左侧脸颊的疑似白点，我看过再修」可以先获取遮罩预览。
- 发送「去完白点后再放大 4 倍」可以让插件在修复成品上继续超分。
- 按原图、参考图的顺序上传两张图，发送「第一张是原图，请按第二张的色调做色彩迁移」。

成品和下载链接会回到原聊天。要继续修复上一版，请留在同一聊天。若新路由不可用，请让服务维护者检查 `/api/config` 的 `pipeline.routes` 是否包含 `repair_white_spots`。

## 本机运行

本地启动入口为 `workbench/start.sh`，服务地址和角色配置沿用 `cordis.patch.yml`。SSH转发将远端7860端口接到本地17860端口。

整图模型修复会重建整个画面，不保证未遮罩像素逐点不变。需要严格保留未遮罩像素时，请明确要求OpenCV或先预览指定区域。

## 回归验证

在插件目录使用 Node.js 24 运行 `node --test tests/*.mjs`。white-spots.mjs以本地模拟MCP记录并核对无密钥工作流快照，覆盖自动去白点、显式OpenCV/模型路由、结果尺寸说明，以及同一聊天中沿用修复成品继续超分。测试不执行真实图像推理。

## 丹青画台

桌面画台采用左侧全高画布、右侧原生对话，52px 顶栏替代大标题和标语。默认卷帘对比，可切换并排或仅看成图；滚轮缩放与拖动平移在双图间同步。悬浮胶片条以原图为首，之后按顺序排列生成版本。“原作与参考”面板提供上传及预设。本服务的对话成图显示为紧凑版本卡片，点击切换对应画布结果；其他附件保留原生图库。窄屏自动上下排列画布与对话。

通过胶片条切换版本、查看大图和下载，也可在素材面板将成品重新设为原作或参考。旧对话从已记录任务恢复对应原图。工作区选择按会话隔离并保存至`DSH_HOME/storages/painting-workbench/studio.json`，任务历史继续保存于`tasks.json`。

快捷操作只填写指令，由用户通过原生输入框发送。上传过程中阻止图像任务使用之前的旧输入。当前资产角色和选择在请求组装时进入模型上下文，随原生system/message记录，不通过修改DOM或绕过对话执行任务。

“色彩增强”会将内置真实果蔬照片上传至图像服务并设为参考，默认通过ColorFM以`strength=0.35`温和提高鲜艳度与对比度。优先处理当前选定成品，没有成品时处理原作；仍需发送填入的指令才会开始推理。准备失败时保留原有参考与对话草稿，重试即可。照片来源及CC0许可见[素材记录](assets/color-enhancement.json)。

编辑`studio-client.jsx`或`studio.css`后，在workbench目录运行 `node painting-workbench/build-client.mjs`。插件构建复用工作台现有tsx依赖中的esbuild，无需单独安装或启动第二个应用。重载工作台后生效。
