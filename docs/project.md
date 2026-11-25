## 基于生成式超分与多模态 Agent 的古画智能增强系统

**项目周期：** 21 天
**团队规模：** 3 人
**项目类型：** 生成式视觉模型 + 多模态 Agent + 图像个性化
**核心技术：** DiT4SR、Prompt Refinement、MLLM、Harness Plugin、Flow Matching Color Transfer

## 1. 项目背景与目标

传统图像超分辨率方法主要关注图像分辨率和局部细节的恢复，但对于中国古画而言，除了清晰度之外，笔触、线条、墨色、材质、色彩风格等艺术特征同样重要。

生成式超分模型具有较强的细节生成能力，但其生成结果受到 Prompt 的显著影响。固定 Prompt 难以适应不同画作和不同区域的恢复需求，生成结果也可能出现细节不足、风格偏移和内容幻觉等问题。

本项目拟构建一个基于生成式超分模型和多模态 Agent 的古画智能增强系统，通过 MLLM 对生成结果进行视觉检查，自动改进 Prompt，并驱动超分模型进行多轮迭代生成。同时，系统支持用户自定义 Prompt，以及基于参考画作的颜色迁移，实现古画的个性化增强。

### 项目目标

1. 基于 DiT4SR-Q 和古画数据，构建古画领域适配的生成式超分模型。
2. 实现 MLLM 驱动的多轮 Prompt Refinement，改善超分生成结果。
3. 将迭代超分流程封装为 Harness Plugin，支持用户自然语言交互和自定义 Prompt。
4. 集成基于 Flow Matching 的颜色迁移模型，支持参考图像驱动的颜色风格迁移。
5. 实现完整的 Web Demo，展示从古画输入到高清增强、迭代优化和个性化颜色迁移的全过程。

## 2. 系统总体架构

系统采用模块化设计，分为三个核心模块。

### Module A：古画生成式超分（Artistic SR）

**Backbone：DiT4SR-Q**

基于预训练 DiT4SR-Q，利用古画数据进行领域微调，使模型更好地理解和恢复传统绘画中的艺术细节。

主要工作：

- 收集和整理古画高清图像。
- 构建 HR-LR 配对数据集，模拟真实退化。
- 为古画生成艺术语义描述和风格 Prompt。
- 基于 DiT4SR-Q 进行领域微调。
- 对比微调前后的超分效果。

重点优化：

- 古画线条和笔触。
- 人物、衣饰和建筑等细节。
- 水墨、山水、工笔等艺术风格。
- 纸张、绢本等材质表现。
- 原始构图和语义保真度。

主要交付：古画 SR 模型权重、推理接口和实验结果。

### Module B：Agentic Iterative Refinement

**核心思想：SR Generation → MLLM Critic → Prompt Refinement → SR Generation**

将多轮 Prompt 优化过程封装为一个 Harness Plugin，供用户通过自然语言调用。

#### B1. 初始生成

输入：

- 原始低分辨率古画。
- 用户自定义 Prompt（可选）。
- 超分参数。

由 DiT4SR-Q 生成第一轮结果。

#### B2. MLLM 视觉检查

将原始 LR 图像、当前 SR 结果和用户目标共同输入 MLLM。

检查维度：

- 细节完整性：是否存在模糊、纹理缺失。
- 结构保真度：人物、线条、构图是否发生偏移。
- 艺术风格：是否保留原有笔触、墨色和绘画技法。
- 生成质量：是否存在幻觉、过度锐化和不自然纹理。
- 用户目标：是否满足用户指定的增强要求。

#### B3. Prompt Refinement

根据 MLLM 的检查结果生成改进后的 Prompt。

Prompt 分为四个部分：

- Content：画作内容和主体描述。
- Style：绘画风格、笔触、材质和色彩特征。
- Enhancement：当前需要重点改善的细节。
- Preservation：需要保留、不应修改的内容。

每轮主要更新 Enhancement，尽量保持 Content 和 Style 稳定，避免多轮迭代出现语义漂移。

同时支持用户直接编辑 Prompt、接受或拒绝 Agent 的修改建议。

#### B4. 再次生成与迭代

将改进后的 Prompt 和原始 LR 图像重新输入 DiT4SR-Q，生成下一轮结果。

默认最多进行 2–3 轮迭代，并提供：

- 每轮生成结果。
- 每轮 Prompt。
- MLLM 检查报告。
- 迭代前后对比。
- 用户手动选择最终结果。

停止条件：

- 用户主动确认。
- 达到最大迭代次数。
- MLLM 判断主要问题已解决。

#### B5. Harness Plugin 封装

将迭代超分流程封装成独立插件，提供以下能力：

- `restore_image`：执行一次古画超分。
- `inspect_result`：分析当前超分结果。
- `refine_prompt`：根据检查结果改进 Prompt。
- `iterative_restore`：执行多轮迭代优化。
- `get_history`：查看每轮 Prompt 和生成结果。

用户可以通过自然语言提出需求，例如：

「帮我把这幅《洛神赋图》放大四倍，尽量保留原始线条和笔触，重点增强人物衣饰和水纹的细节。」

Agent 自动完成初始生成、结果检查和 Prompt 优化，用户也可以随时介入修改。

主要交付：Agent 工作流、Harness Plugin、Prompt Refinement 模块。

### Module C：Reference-guided Color Transfer

**参考论文：**

- ColorFM: An Optimization-to-Learning Framework for Color Transfer via Flow Matching（ECCV 2026）
- Color Transfer with Modulated Flows（AAAI 2025）

在 SR 完成后，增加独立的颜色迁移模块。

#### C1. 基本功能

用户提供两幅图像：

- Content Image A：完成超分的古画。
- Reference Image B：用户选择的颜色风格参考画作。

系统将 B 的颜色分布迁移至 A，同时尽量保持 A 原有的结构、内容和纹理。

#### C2. 主要应用场景

1. 艺术个性化：让不同古画采用用户指定的色彩风格。
2. 色彩增强：改善褪色、低对比度和色彩表现不足的问题。
3. 风格统一：使多幅古画具有相近的视觉色调。
4. 艺术再创作：在保持原有构图的基础上生成不同色彩表现。

#### C3. 技术方案

优先使用已有预训练模型，不在课程项目中重新训练大型颜色迁移网络。

- ColorFM-L：作为默认快速推理方案。
- ColorFM-O：作为高质量的实例级优化方案，必要时用于离线结果。
- ModFlows：作为对照方案和备用实现。

提供颜色迁移强度控制，并支持迁移前后对比。

主要交付：颜色迁移推理模块、参考图像输入接口和效果展示。

## 3. 数据集与训练方案

### 3.1 古画数据收集

收集具有代表性的中国传统绘画高清图像，包括：

- 山水画。
- 人物画。
- 工笔画。
- 水墨画。
- 花鸟画。

优先选择具有较高分辨率、画面完整、来源可靠的数字化图像。

建议初期收集约 100–300 幅，实际规模根据数据获取和训练成本调整。

### 3.2 数据预处理

从高清原图构建 LR-HR 配对数据：

- Bicubic Downsampling。
- Gaussian Blur。
- Gaussian Noise。
- JPEG Compression。
- Color Fading。
- Yellowing / Aging。
- 组合退化。

保留原始 HR 图像，同时生成不同退化程度的 LR 图像。

按照原始画作划分训练集、验证集和测试集，避免同一幅画的不同 Patch 泄漏到不同数据集。

### 3.3 Prompt 数据

使用 VLM 为高清古画生成 Art-aware Caption。

重点描述：

- 绘画主体。
- 艺术流派与绘画技法。
- 笔触、线条和纹理。
- 色彩和材质。
- 构图与空间关系。

同时构造少量人工整理的艺术风格 Prompt，用于模型训练和推理测试。

训练时保持文本条件与推理时的 VLM Prompt 尽可能一致，并加入适当的空 Prompt 或文本条件 Dropout，避免模型过度依赖 Caption。

### 3.4 模型微调

以 DiT4SR-Q 为初始化模型。

初步采用冻结 SD3.5 主干和文本编码器、训练 DiT4SR 的 Control 模块或适配参数的方案。

具体训练策略：

- 优先复用官方训练代码。
- 使用古画 HR-LR 配对数据。
- 预计算 Latent 和 Text Embeddings。
- 采用较小学习率进行领域适配。
- 保存多个 Checkpoint，选择视觉效果较好的版本。

第一阶段以跑通微调和获得可用结果为目标，不追求大规模训练和 SOTA。

## 4. 三人团队分工

### 成员 A：视觉模型负责人

负责：

- DiT4SR-Q 模型研究和推理。
- 古画 SR 领域适配方案设计。
- 模型微调策略和实验分析。
- Prompt 对生成结果的影响分析。
- ColorFM / ModFlows 颜色迁移方案验证。
- SR 与颜色迁移模块的统一接口。

主要交付：

- 古画 SR 模型。
- SR 推理接口。
- 模型评估报告。
- 颜色迁移功能集成。

### 成员 B：Agent 负责人

负责：

- MLLM 模型接入。
- 初始 Prompt 生成。
- SR 结果视觉检查。
- Prompt Refinement 逻辑。
- 多轮迭代控制与停止策略。
- 用户自定义 Prompt。
- Harness Plugin 封装与工具调用。

主要交付：

- Agent Controller。
- Critic 与 Prompt Refiner。
- Harness Plugin。
- 多轮迭代 Demo。

### 成员 C：Infra / Data / Training 负责人

负责：

- 古画数据集收集和管理。
- 数据清洗、裁剪和退化生成。
- DiT4SR 训练数据预处理。
- 训练环境与训练脚本配置。
- GPU 资源管理和训练任务运行。
- Color Transfer 模型部署支持。
- 服务端接口、模型加载和整体部署。
- Web Demo 基础设施支持。

主要交付：

- 古画数据集。
- 数据预处理 Pipeline。
- 模型训练与部署环境。
- 统一推理服务。

### 协作原则

三人分别负责视觉模型、Agent 和 Infra，但需要提前约定统一的输入输出协议。

特别是 SR 推理接口、Prompt 数据结构、图片存储方式和迭代历史格式，避免后期模块无法集成。

## 5. 21 天项目进度安排

### Phase 1：基础搭建与 Baseline（Day 1–4）

目标：确保核心技术路线可行。

- 下载并运行 DiT4SR-Q。
- 检查文本 Prompt 对生成结果的控制效果。
- 收集第一批古画数据。
- 跑通古画 LR-HR 数据预处理。
- 完成 MLLM API 接入。
- 跑通 ColorFM-L / ModFlows 的预训练推理。
- 确定各模块的统一接口。

里程碑 M1：
获得一张可用的古画 SR 结果，并成功完成一次颜色迁移。

### Phase 2：模型适配与 Agent 开发（Day 5–10）

目标：形成两个核心模块。

视觉模型：

- 完成古画数据整理。
- 生成 Prompt 数据。
- 预计算 Latent 和 Text Embedding。
- 启动 DiT4SR-Q 微调。
- 完成初步效果验证。

Agent：

- 实现 SR Tool 调用。
- 实现 MLLM Critic。
- 实现 Prompt Refiner。
- 实现单轮 SR → Critic → Refinement → SR。
- 支持用户手动编辑 Prompt。

Infra：

- 建立统一推理服务。
- 完成模型加载与数据管理。
- 支持训练 Checkpoint 管理。

里程碑 M2：
完成一次完整的自动 Prompt Refinement 闭环。

### Phase 3：多轮迭代与颜色迁移（Day 11–15）

目标：形成完整的系统功能。

- 完成 DiT4SR-Q 古画微调。
- 比较微调前后效果。
- 实现 2–3 轮 Prompt 迭代。
- 支持用户自定义 Prompt。
- 实现迭代历史记录。
- 集成 ColorFM-L / ModFlows。
- 支持参考画作上传和颜色迁移。
- 完成模块间接口联调。

里程碑 M3：
完成从 LR 古画输入、智能超分、迭代优化到颜色迁移的完整流程。

### Phase 4：系统优化与最终交付（Day 16–21）

目标：确保系统稳定、展示效果突出。

- 优化模型推理和显存占用。
- 完善 Agent 的 Prompt 修改逻辑。
- 完成用户交互界面。
- 完成 SR、Agent、Color Transfer 对比实验。
- 准备代表性古画案例。
- 生成最终高清画作。
- 撰写技术报告。
- 制作 PPT 和演示视频。

里程碑 M4：
完成可运行 Demo、实验报告、最终画作和项目汇报。

## 6. 实验设计与评价

### 6.1 古画 SR

对比：

- DiT4SR-Q 原始模型。
- DiT4SR-Q 古画微调模型。
- 不同 Prompt 设置下的微调模型。

指标：

- PSNR / SSIM。
- LPIPS / DISTS。
- MUSIQ / MANIQA / CLIPIQA。
- 人工视觉评价。

### 6.2 Agent 迭代优化

对比：

- Baseline：固定 Prompt，单轮 SR。
- VLM Caption：自动生成初始 Prompt，单轮 SR。
- Agent Iteration：MLLM 检查并优化 Prompt，进行多轮 SR。
- Human Prompt：用户手动修改 Prompt。

关注：

- 多轮迭代是否改善视觉质量。
- 是否减少结构偏移和幻觉。
- Prompt 修改是否符合 MLLM 的视觉诊断。
- 用户是否更容易获得期望结果。

### 6.3 颜色迁移

对比：

- 原始超分结果。
- ColorFM-L。
- ColorFM-O。
- ModFlows。

关注：

- 颜色风格相似性。
- 内容和结构保持程度。
- 色彩分布变化。
- 局部颜色溢出。
- 人工主观评价。

### 6.4 代表性展示

选择 3–5 幅古画作为重点案例，展示：

1. 原始低分辨率图像。
2. 原始 DiT4SR-Q 超分结果。
3. 古画微调后的结果。
4. 多轮 Prompt Refinement 的逐轮变化。
5. 不同参考图像带来的颜色迁移效果。

## 7. 最终交付成果

1. **古画数据集**：包含原始高清图、LR-HR 配对数据和 Prompt。
2. **古画 SR 模型**：基于 DiT4SR-Q 微调的模型权重及推理代码。
3. **Agent Harness Plugin**：支持 MLLM 视觉检查、Prompt Refinement 和多轮超分。
4. **Color Transfer 模块**：支持参考图像驱动的颜色迁移。
5. **交互式 Web Demo**：完整展示三个模块。
6. **最终修复作品**：若干高清古画及其颜色个性化版本。
7. **技术报告、汇报 PPT 和演示视频**。

## 8. 项目范围控制与风险管理

### 必须完成（MVP）

- DiT4SR-Q 推理与古画领域微调。
- 单轮 SR → MLLM Critic → Prompt Refinement → SR。
- 用户自定义 Prompt。
- Color Transfer 预训练模型接入。
- 基础 Web Demo。

### 尽量完成（目标）

- 2–3 轮自动迭代。
- Harness Plugin 完整封装。
- 多种参考画作颜色迁移。
- 迭代历史与前后对比。
- 完整实验和评价。

### 可选扩展

- Agent 自动选择不同增强策略。
- 多候选生成和 MLLM 排序。
- Color Transfer 强度控制。
- 局部区域 Prompt Refinement。
- 古画区域级颜色迁移。

### 主要风险

1. **DiT4SR-Q 微调兼容性**：先验证 Q 权重与官方训练代码的匹配情况，避免训练流程实际使用了不同的 R1 版本。
2. **Prompt 控制效果不稳定**：先测试不同 Prompt 的实际影响，再开展微调。
3. **多轮迭代效果退化**：设置最大轮数，固定原始 LR 输入，并避免无意义的 Prompt 累积。
4. **古画数据质量不足**：优先使用可靠的高清数字化数据，保证训练和验证数据独立。
5. **颜色迁移破坏原画**：颜色迁移作为独立可选后处理，不覆盖原始 SR 结果，并保留强度控制和原图回退。

项目总体原则：优先复用成熟模型，将有限开发时间集中在古画领域适配、多模态 Agent 迭代优化和完整交互体验上，不进行不必要的大规模模型训练。