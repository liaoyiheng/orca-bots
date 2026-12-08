# Orca 开发岗位 Bot 模板库

选一组岗位即可为项目组队。项目经理可以跨项目共用，负责统一对接用户。每个项目岗位配置自己的项目、职责与 Skill。初期可以让一个 Bot 兼任多个职责，将有独立待办和持续交付的岗位拆开。

## 按项目选岗位

| 项目 | 常用职责 | 按需增配 |
| --- | --- | --- |
| 桌面、移动端应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[核心业务](roles/core-domain/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [数据接入](roles/data-integration/SOUL.md)、[产品与体验设计](roles/product-design/SOUL.md) |
| Web、后端、SaaS | [项目技术负责人](roles/technical-lead/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[后端与 API](roles/backend-api/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [存储与数据迁移](roles/storage-data/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[产品与体验设计](roles/product-design/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| SDK、开发工具、CLI | [项目技术负责人](roles/technical-lead/SOUL.md)、[SDK 与公共接口](roles/sdk-maintainer/SOUL.md)、[文档与示例](roles/docs-examples/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [核心业务](roles/core-domain/SOUL.md)、[独立代码审查](roles/independent-review/SOUL.md) |
| 数据平台 | [项目技术负责人](roles/technical-lead/SOUL.md)、[数据工程](roles/data-engineering/SOUL.md)、[存储与数据迁移](roles/storage-data/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [后端与 API](roles/backend-api/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| AI 应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[模型与评测](roles/model-evaluation/SOUL.md)、[数据工程](roles/data-engineering/SOUL.md)、[质量验证](roles/qa/SOUL.md) | [客户端体验](roles/client-experience/SOUL.md)、[后端与 API](roles/backend-api/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| 嵌入式、IoT | [项目技术负责人](roles/technical-lead/SOUL.md)、[固件与设备联调](roles/firmware/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [后端与 API](roles/backend-api/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| 游戏、交互应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[核心业务](roles/core-domain/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [产品与体验设计](roles/product-design/SOUL.md)、[数据接入](roles/data-integration/SOUL.md) |
| 跨项目入口 | [开发项目经理](roles/project-manager/SOUL.md) | [独立代码审查](roles/independent-review/SOUL.md) |

[岗位总览](#全部岗位) · [子代理](#按任务调用子代理) · [创建和分享](#在-orca-中使用)

## 全部岗位

- [开发项目经理](roles/project-manager/SOUL.md) · 承接需求，管理优先级、派单、验收和项目状态。 [岗位 Skill](roles/project-manager/skills/project-manager/SKILL.md)
- [项目技术负责人](roles/technical-lead/SOUL.md) · 确定模块边界、公共契约和跨模块集成方案。 [岗位 Skill](roles/technical-lead/skills/technical-lead/SKILL.md)
- [产品与体验设计](roles/product-design/SOUL.md) · 定义用户流程、交互行为、内容和体验验收。 [岗位 Skill](roles/product-design/skills/product-design/SKILL.md)
- [客户端体验](roles/client-experience/SOUL.md) · 交付客户端或 Web 的页面、交互、状态反馈与可访问性。 [岗位 Skill](roles/client-experience/skills/client-experience/SKILL.md)
- [核心业务](roles/core-domain/SOUL.md) · 维护应用内部规则、状态转换、并发与性能。 [岗位 Skill](roles/core-domain/skills/core-domain/SKILL.md)
- [数据接入](roles/data-integration/SOUL.md) · 维护第三方来源、请求契约、字段映射和失败处理。 [岗位 Skill](roles/data-integration/skills/data-integration/SKILL.md)
- [后端与 API](roles/backend-api/SOUL.md) · 维护服务端接口、授权、应用逻辑和服务间调用。 [岗位 Skill](roles/backend-api/skills/backend-api/SKILL.md)
- [存储与数据迁移](roles/storage-data/SOUL.md) · 维护持久化模型、查询、事务一致性以及数据迁移方案。 [岗位 Skill](roles/storage-data/skills/storage-data/SKILL.md)
- [质量验证](roles/qa/SOUL.md) · 维护用户场景、回归覆盖与交付验收证据。 [岗位 Skill](roles/qa/skills/qa/SKILL.md)
- [构建与发布](roles/build-release/SOUL.md) · 维护构建流程、版本、可交付产物和发布就绪检查。 [岗位 Skill](roles/build-release/skills/build-release/SKILL.md)
- [平台与运行维护](roles/platform-operations/SOUL.md) · 维护部署、观测、可靠性、容量与故障恢复。 [岗位 Skill](roles/platform-operations/skills/platform-operations/SKILL.md)
- [SDK 与公共接口](roles/sdk-maintainer/SOUL.md) · 维护库、插件及 SDK 的公共 API、包分发和版本兼容。 [岗位 Skill](roles/sdk-maintainer/skills/sdk-maintainer/SKILL.md)
- [文档与示例](roles/docs-examples/SOUL.md) · 维护上手、参考文档、示例与迁移说明。 [岗位 Skill](roles/docs-examples/skills/docs-examples/SKILL.md)
- [数据工程](roles/data-engineering/SOUL.md) · 维护数据管道、质量、血缘、补数和交付契约。 [岗位 Skill](roles/data-engineering/skills/data-engineering/SKILL.md)
- [模型与评测](roles/model-evaluation/SOUL.md) · 维护模型行为目标、评测集、运行成本和回归判断。 [岗位 Skill](roles/model-evaluation/skills/model-evaluation/SKILL.md)
- [固件与设备联调](roles/firmware/SOUL.md) · 维护设备上的固件、外设接口、通信和升级逻辑。 [岗位 Skill](roles/firmware/skills/firmware/SKILL.md)
- [安全与隐私审查](roles/security-assurance/SOUL.md) · 独立验证授权边界、数据最小化、依赖风险和敏感信息处理。 [岗位 Skill](roles/security-assurance/skills/security-assurance/SKILL.md)
- [独立代码审查](roles/independent-review/SOUL.md) · 持续承担独立变更审查，按影响回报结论。 [岗位 Skill](roles/independent-review/skills/independent-review/SKILL.md)

## 按任务调用子代理

Bot 的对话 Agent 和模型在 Orca 中独立配置。派单前根据当前会话的身份选择规则。

| 场景 | 识别依据 | 使用的规则 |
| --- | --- | --- |
| Orca Bot 对话或群组里的 Bot | Orca 注入 Bot 身份与该 Bot 的 `SOUL.md` | 使用该 Bot 的职责、Skill 和下面的 Orca Bot 派单规则 |
| Orca 派发的 Worker | 启动说明标明 Orca Worker 身份、任务角色与执行范围 | 执行任务规格，遵守 Agent 和项目规则中的子代理约束 |
| 直接打开的 Orca 项目会话、T3 或原生 Agent 会话 | 当前以普通项目 Agent 身份工作 | 继续使用 Agent 现有的宿主识别及派单规则 |

`ORCA_CLI_COMMAND`、`ORCA_AGENT_SESSION_ID` 等只说明 Orca 宿主，Bot 专用规则以 Orca 注入的 Bot 身份为依据。

Bot 统一用 `orca orchestration worker-start` 派单，禁用原生 `invoke_subagent`。每次新派单显式传 `--agent`、`--model`、`--effort` 和项目工作区，核对回执并在汇报中列出实际组合。续派同一个 Worker 时沿用已确认的组合。换组合时启动新 Worker。执行端拒绝某个组合时，报告原因并等用户明确指定替代方案。

| 角色 | Agent | 模型 | 思考强度 |
| --- | --- | --- | --- |
| `coder` | `pi` | 固定 `magpie/group/code` | 常规任务 `medium`，复杂任务 `high` |
| `scout`、`runner` | `antigravity` | `gemini-4-hydrogen-low` | `low` |
| `ui` | `antigravity` | `gemini-4-neon-medium` | `medium` |
| `investigator`、`reviewer` | `antigravity` | `gemini-4-hydrogen-high` | `high` |

AGY 的模型和思考强度按表固定。派单前用执行主机的 `agy models` 核对模型 ID。指定的组合不可用时，报告该角色、请求组合和错误，等用户明确指定替代方案。

- [只读调研 · scout](workers/scout.md)
- [根因排查 · investigator](workers/investigator.md)
- [限定范围实现 · coder](workers/coder.md)
- [界面实现 · ui](workers/ui.md)
- [测试与设备验证 · runner](workers/runner.md)
- [独立审查 · reviewer](workers/reviewer.md)

常用审查可在 reviewer 的 Acceptance 里指定风险面，例如旧客户端兼容、状态与并发、关键交互或发布产物。给出当前版本、改动范围和契约后，让审查者独立判断。

## 在 Orca 中使用

1. 创建一个空白 Bot 或复用现有角色 Bot，命名为「项目 · 岗位」。在 Orca 设置中选择项目、运行主机、Agent 和模型。项目经理可以沿用现有 Bot。
2. 将角色目录里的 `SOUL.md` 和 `skills/` 放到该 Bot 的 home。随后启动新的 Bot 对话，让它核对岗位、可用 Skill 和项目边界。首次配置可先在一个项目试用。
3. 如需「New bot → From a link」，在 Orca 内为配置完成的 Bot 使用分享功能，选取这份角色配置和 Skill。确认分享范围，再把 Orca 生成的链接登记到[分享链接索引](ORCA-LINKS.md)。
4. 在其他项目复用时，粘贴 Orca 分享链接，在预览里检查内容后命名、选项目和 Agent，并确认创建。使用文件方式时，从 GitHub 下载对应的角色目录即可。

GitHub 用来版本化维护源文件。Orca 的「From a link」通过 Orca Cloud 读取分享版本，GitHub 仓库或文件 URL 用于浏览与下载。更新源文件之后，可更新母版 Bot，再更新分享版本。已创建的项目实例按各自的设置和工作范围维护。

[Orca 分享接收入口](https://github.com/stablyai/orca/blob/main/src/renderer/src/components/bots/sharing/bot-share-receive-open.ts) · [Orca Cloud 分享版本实现](https://github.com/stablyai/orca/blob/main/src/main/bots/sharing/bot-share-client.ts)

## 团队协作

每项工作由一位负责人汇报。项目经理查任务、PR 和验证记录，缺证据时向相关岗位追问，再对用户给出一份总结。有项目群组时，可将 PM 设为默认回复者。项目实例各自保存该项目的记忆，母版库只保存通用配置。
