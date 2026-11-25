# 丹青 · PaintingSR

基于DSH聊天工作台的古画图像处理插件，支持DiT4SR四倍超分、去白点、ColorFM参考色彩迁移，以及在同一聊天中沿用上一版结果继续处理。

## 仓库内容

- workbench/：DSH源码及绘画插件。插件入口为workbench/painting-workbench/。
- docs/：脱敏后的项目与色彩预设说明。
- samples/：数据使用说明；样本图片不随代码发布。

仅发布本地源码和文档，不包含远端服务器文件、模型权重、训练数据、个人会话、附件、API key或课程资料。图像推理由单独部署的paintingSR服务提供。

## 安装与启动

需要Node.js 24（至少24.9）、pnpm 11.28.5及本机编译工具。DSH构建说明见[工作台说明](workbench/README.md)。在workbench目录执行：

    pnpm install --frozen-lockfile
    pnpm run build:artifacts
    export DSH_HOME="$PWD/.dsh-painting-workbench"
    pnpm dsh plugin --profile web add link:./painting-workbench
    ./start.sh

在模型设置中配置自己的聊天模型API key。不要把凭据写入代码或提交到Git。

## 连接图像服务

插件服务地址配置在workbench/painting-workbench/cordis.patch.yml，默认http://127.0.0.1:17860。直连时改为自己的服务地址；使用SSH转发时，在独立终端执行：

    ssh -N -o ExitOnForwardFailure=yes -L 127.0.0.1:17860:127.0.0.1:7860 YOUR_SSH_USER@YOUR_SERVER_HOST

服务需支持repair_white_spots和repair_downsample_sr路由。默认去白点对1024×1024整图先Bicubic下采样至256，再由模型恢复至1024；其他尺寸、指定区域或明确要求OpenCV时使用OpenCV。模型修复可能重建未遮罩区域的细节。

完整用法见[绘画插件说明](workbench/painting-workbench/README.md)。

## 验证

插件回归测试不需要真实推理服务或API key：

    cd workbench
    node --test painting-workbench/tests/*.mjs

## 许可证与上游

内含DSH及其依赖的上游源码，保留原MIT许可证和第三方声明。参阅[LICENSE](LICENSE)及[第三方声明](workbench/THIRD_PARTY_NOTICES.md)。模型及外部服务遵循各自的许可证。
