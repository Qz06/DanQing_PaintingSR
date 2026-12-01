# 丹青 · DanQing

丹青是基于 DeepSeek Harness（DSH）的中国古画图像工作台。用户可在同一会话里发起四倍超分、局部白点修复和参考配色，并在画布上对照原图与各版结果。

## 模型与数据

| 下载资源 | 内容与使用要求 |
| --- | --- |
| [DiT4SR-R1 18K 微调权重](https://huggingface.co/BofanH415/DanQing_paintingSR_DiT4SR_R1_FT18k) | `dit4sr-r1-ft18k-control.safetensors` 保存 18,000 优化步的低分辨率控制分支。先加载原始 DiT4SR-R1 Transformer，再按张量名覆盖控制分支。推理同时需要 Stable Diffusion 3.5 Medium 的相关组件。基座与权重的校验值见模型仓库内的 `weights.json`。 |
| [丹青中国古画数据集](https://huggingface.co/datasets/BofanH415/DanQing_paintingSR_ChineseAncientPaintings_dataset) | 数据集收录 24,000 张原始图片，按 `raw/part-001/` 至 `raw/part-006/` 组织。文件名和图像内容保留原样。当前可下载的文件以仓库的文件列表为准。 |

GitHub 提供工作台和绘画插件源码。实际执行超分、修复和配色时，工作台通过 HTTP 和 MCP 调用独立部署的图像服务。部署时请按下文的接口要求配置服务连接。

## 画台与对话

界面采用纸色、墨色与朱砂印章，支持浅色和深色主题。桌面上左侧为全高画布，右侧为 DSH 对话、模型选择和工具执行；窄屏自动切换为上下布局。52px 顶栏保留品牌与连接状态，进入工作台后隐藏引导标语。

| 区域 | 使用方式 |
| --- | --- |
| 原作与参考 | 通过画布右上角面板上传或拖入 LR / source，也可从历史资产选择 |
| 参考 reference | 上传参考图，或从服务提供的 10 幅预设画作中选择 |
| 主画布 | 默认卷帘对比，可切换并排对比或仅看成图；滚轮缩放、拖动平移，双图保持同步 |
| 作品操作 | 放大查看、下载，或将任一成品重新设为原作或参考 |
| 右侧对话 | 描述目标，查看执行进度；成图显示为紧凑版本卡片，点击即可切换画布 |

**超分只需原作。** 即使同时上传参考图，也只有明确要求色彩迁移或“超分并迁移”时才会使用参考。色彩迁移需要来源与参考，两者均可来自当前上传、预设或历史资产，不要求每次重新上传。

快捷操作会把指令填入对话框，发送后才开始执行。画台的模式和资产选择为对话提供上下文，任务仍通过 DSH 原生工具流程运行。每个会话独立保存原作、参考和当前选定作品。

“色彩增强”会将内置真实果蔬照片设为参考，并填入增强指令。默认通过 ColorFM 以 `strength=0.35` 温和提高鲜艳度与对比度，优先处理选中的成品，没有成品时处理原作。发送前可调整指令和强度。照片来源及 CC0 许可见 [素材记录](workbench/painting-workbench/assets/color-enhancement.json)。

画布底部的悬浮胶片条按“原图 → 生成版本”排列，点击原图可单独查看来源；点击版本恢复结果对比。缩放支持 1–8 倍，点击“适应画布”或双击画面复位。

可以这样开始：

- 上传一张 LR，发送“放大 4 倍，保留原有笔触”。
- 上传 source 并选择参考预设，发送“参考这幅画的配色做色彩迁移”。
- 选中历史作品，发送“继续处理当前这版”，也可直接说明要使用的历史资产。

## 安装与启动

需要 Node.js ≥ 24.9、pnpm 11.28.5，以及本机 C/C++ 编译工具。macOS 使用 Xcode Command Line Tools；其他平台的依赖见 [DSH 开发说明](workbench/docs/development.md)。

在仓库目录执行：

```sh
cd workbench
pnpm install --frozen-lockfile
export DSH_CLIENT_TITLE='丹青 · DanQing'
pnpm run build:artifacts
export DSH_HOME="$PWD/.dsh-painting-workbench"
pnpm dsh plugin --profile web add link:./painting-workbench
./start.sh
```

启动脚本默认监听 `127.0.0.1:3080`。打开终端输出的完整启动链接，按界面提示配置自己的聊天模型和 API key。插件安装与启动必须使用相同的 `DSH_HOME`；升级已有安装时保留该目录和插件配置即可。`WORKBENCH_NODE` 可指定 Node 可执行文件。

从 Git 克隆时构建会自动读取提交信息；无 Git 元数据的源码归档需要额外设置 `DSH_CLIENT_COMMIT_HASH`，值为来源提交的 7–40 位十六进制哈希。

## 连接图像服务

图像推理由独立部署的 paintingSR 服务提供。部署兼容的图像服务后，在 [插件配置](workbench/painting-workbench/cordis.patch.yml) 中设置 `serviceUrl`，默认是 `http://127.0.0.1:17860`。

若服务仅监听远端 `127.0.0.1:7860`，在独立终端保持 SSH 转发：

```sh
ssh -N -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:17860:127.0.0.1:7860 YOUR_SSH_USER@YOUR_SERVER_HOST
```

兼容服务应提供 `/api/config`、图片上传、参考预设、任务查询和成品文件接口。默认 MCP 流程还使用 `/mcp` 中的图像处理、迁移和任务操作。白点修复需要 `repair_white_spots` / `repair_downsample_sr` 路由；完整配置与修复方式见 [插件说明](workbench/painting-workbench/README.md)。

服务不可达时，画台会显示连接状态。检查 SSH 转发和服务地址；聊天模型配置与图像服务连接分别管理。

## 开发与验证

画台源文件位于 `workbench/painting-workbench/`。编辑 `studio-client.jsx` 或 `studio.css` 后重新生成插件客户端，刷新工作台：

```sh
cd workbench
node painting-workbench/build-client.mjs
node --test painting-workbench/tests/*.mjs
pnpm exec vitest run --config painting-workbench/tests/vitest.config.js
```

修改 DSH 框架部分后，按顺序执行：

```sh
DSH_CLIENT_TITLE='丹青 · DanQing' pnpm run build:artifacts
pnpm run build:check
```

插件回归覆盖任务桥接、白点处理、会话资产隔离、色彩增强参考准备及画布手势；测试使用模拟服务。浏览器已检查卷帘鼠标拖动与键盘调整、并排同步缩放和平移、胶片条与对话卡片切换版本、原图查看、侧栏折叠、浅深主题，以及 393px 窄屏的画布、快捷操作、输入框和素材面板关闭。此前也已检查双图上传、10 个参考预设与旧对话原图恢复。界面验收未触发新推理；实际增强效果取决于输入画作、迁移强度和连接的 ColorFM 服务。

## 目录与本地数据

| 路径 | 内容 |
| --- | --- |
| `workbench/painting-workbench/` | 丹青插件、画台客户端、样式与回归测试 |
| `workbench/packages/client/ui-conversation/` | 原生会话界面及画台扩展槽位 |
| `docs/` | 项目说明与参考色彩预设说明 |
| `workbench/start.sh` | 本地 Web 启动入口 |

聊天记录、附件和模型凭据保存在本地 `DSH_HOME`；画台资产索引位于 `storages/painting-workbench/studio.json`，任务记录位于同目录的 `tasks.json`。该状态目录、缓存、日志、个人配置和密钥均不随源码发布。图像文件与推理任务由连接的图像服务管理。

## 许可证

DSH 上游源码及其 MIT 许可证、版权和第三方声明均予以保留，参阅 [LICENSE](LICENSE) 与 [THIRD_PARTY_NOTICES](workbench/THIRD_PARTY_NOTICES.md)。模型、外部图像服务和数据分别遵循各自的上游条款。古画图像的来源、署名与使用条件以对应来源记录为准。
