# Orca 开发岗位 Bot 模板库

选一组岗位即可为项目组队。项目经理可以跨项目共用，负责统一对接用户。每个项目岗位配置自己的项目、职责与 Skill。初期可以让一个 Bot 兼任多个职责，将有独立待办和持续交付的岗位拆开。

## 按项目选岗位

| 项目 | 常用职责 | 按需增配 |
| --- | --- | --- |
| 交互原型、设计验证 | [项目经理](roles/project-manager/SOUL.md)、[产品与体验设计](roles/product-design/SOUL.md)、[原型实现](roles/client-experience/SOUL.md)、[质量验证](roles/qa/SOUL.md) | [核心业务](roles/core-domain/SOUL.md)、[数据接入](roles/data-integration/SOUL.md) |
| 桌面、移动端应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[核心业务](roles/core-domain/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [数据接入](roles/data-integration/SOUL.md)、[产品与体验设计](roles/product-design/SOUL.md) |
| Web、后端、SaaS | [项目技术负责人](roles/technical-lead/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[后端与 API](roles/backend-api/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [存储与数据迁移](roles/storage-data/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[产品与体验设计](roles/product-design/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| SDK、开发工具、CLI | [项目技术负责人](roles/technical-lead/SOUL.md)、[SDK 与公共接口](roles/sdk-maintainer/SOUL.md)、[文档与示例](roles/docs-examples/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [核心业务](roles/core-domain/SOUL.md)、[独立代码审查](roles/independent-review/SOUL.md) |
| 数据平台 | [项目技术负责人](roles/technical-lead/SOUL.md)、[数据工程](roles/data-engineering/SOUL.md)、[存储与数据迁移](roles/storage-data/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [后端与 API](roles/backend-api/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| AI 应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[模型与评测](roles/model-evaluation/SOUL.md)、[数据工程](roles/data-engineering/SOUL.md)、[质量验证](roles/qa/SOUL.md) | [客户端体验](roles/client-experience/SOUL.md)、[后端与 API](roles/backend-api/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| 嵌入式、IoT | [项目技术负责人](roles/technical-lead/SOUL.md)、[固件与设备联调](roles/firmware/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [后端与 API](roles/backend-api/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[平台与运行维护](roles/platform-operations/SOUL.md)、[安全与隐私审查](roles/security-assurance/SOUL.md) |
| 游戏、交互应用 | [项目技术负责人](roles/technical-lead/SOUL.md)、[核心业务](roles/core-domain/SOUL.md)、[客户端体验](roles/client-experience/SOUL.md)、[质量验证](roles/qa/SOUL.md)、[构建与发布](roles/build-release/SOUL.md) | [产品与体验设计](roles/product-design/SOUL.md)、[数据接入](roles/data-integration/SOUL.md) |
| 跨项目入口 | [开发项目经理](roles/project-manager/SOUL.md) | [独立代码审查](roles/independent-review/SOUL.md) |

[岗位总览](#全部岗位) · [按岗位和 Worker 选 Skill](common/skills/orca-team-workflow/references/role-skills.md) · [团队协作 Skill](common/skills/orca-team-workflow/SKILL.md) · [子代理](#按任务调用子代理) · [创建和分享](#在-orca-中使用)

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

Bot 按[团队协作 Skill](common/skills/orca-team-workflow/SKILL.md)派单，按[Worker 派单配置](common/skills/orca-team-workflow/references/worker-settings.md)选择工作区、Agent、模型和思考强度。使用下方角色示例时，将[读取和输出指引](common/skills/orca-team-workflow/SKILL.md#worker-任务正文)放进任务正文。

- [只读调研 · scout](workers/scout.md)
- [根因排查 · investigator](workers/investigator.md)
- [限定范围实现 · coder](workers/coder.md)
- [界面实现 · ui](workers/ui.md)
- [测试与设备验证 · runner](workers/runner.md)
- [独立审查 · reviewer](workers/reviewer.md)

常用审查可在 reviewer 的 Acceptance 里指定风险面，例如旧客户端兼容、状态与并发、关键交互或发布产物。给出当前版本、改动范围和契约后，让审查者独立判断。

## 在 Orca 中使用

### 安装一个岗位

先在 Orca 新建空白 Bot 或选择已有 Bot，设置项目、主机、对话 Agent 和模型。脚本只给已有的 **Bot home 实体目录** 安装模板，不创建或注册 Bot。请停下该 Bot 的写入，确认目录是放 `SOUL.md` 的位置，避开项目仓库、用户主目录和全局 Skill 目录。

准备 Git 和 Node.js 22+，无需 npm 安装依赖。在 PowerShell 中运行，按提示粘贴目录路径。已有本仓库时直接进入仓库根目录。下面以质量验证为例，其他岗位使用 [roles](roles) 下的目录名。一个 home 绑定一个模板岗位。

```powershell
git clone https://github.com/liaoyiheng/orca-bots.git
Set-Location orca-bots
$bot = Read-Host 'Bot home 完整路径'
node bot.mjs install "$bot" qa
# 核对预览；已有定制或旧版时先看下方迁移说明
node bot.mjs install "$bot" qa --apply
```

所有命令默认只预览，加 `--diff` 可看正文差异（可能含私人信息）。仅当新建 Bot 自带的 `SOUL.md` 确认是可替换的初始文案时，给上述两条安装命令都加 `--init-soul`。这会备份并替换该文件。已安装后不再传此选项。

安装完成后只需核对项目特有信息：

- 在 `SOUL.md` 的项目范围中写明职责、汇报对象和权限。保留通用流程的引用，避免重复粘贴派单规则。
- 在 `skills/orca-team-workflow/references/` 下按需调整 [worker-settings.md](common/skills/orca-team-workflow/references/worker-settings.md) 中的可用模型和思考强度。验收可直接引用已有项目说明，或在 [project-profile.md](common/skills/orca-team-workflow/references/project-profile.md) 中补一条验证入口和预期结果。
- 岗位 Skill、团队协作 Skill（含全部引用）及 `workers/` 下六份派单示例随模板安装。第三方 Skill 只按[项目匹配项](common/skills/orca-team-workflow/references/role-skills.md)从[固定来源](common/skills/orca-team-workflow/references/skill-sources.md)另选，脚本不联网下载。修改后执行下面的更新命令同步副本，再开新对话核对岗位、Skill 和派单配置。

### 更新与回退

在模板仓库中执行。只改过 Bot 自身配置时可跳过拉取。换了终端请重新设置 `$bot`。

```powershell
git pull --ff-only
node bot.mjs update "$bot" --diff
# 确认预览后应用，并记下输出的备份 ID
node bot.mjs update "$bot" --apply
node bot.mjs update "$bot"  # 预期“无变化”
```

- 更新以旧模板、本地文本和新模板做三方合并，保留互不重叠的定制。冲突会列出路径、以非零状态退出且不写入。记忆、无关 Skill、Orca 清单、生成的 Agent 指令和宿主设置不在写入范围。不会自动清理额外文件或切换岗位。
- 只编辑 home 下的 `skills/` 源文件。工具同时检查 `.claude/skills/` 与 `.agents/skills/`，仅沿用直接指向对应源目录的链接，缺失时补实体副本，已有实体按文件核对，即使 Orca 未登记也会检查。其他链接、硬链接或类型异常会阻止写入。不要依赖重启自动刷新。
- `.orca-bots/state.json` 记录模板基线与内容指纹。`.orca-bots/backups/` 仅在有变化时保存本次涉及文件的原文和写后指纹。请将整个 `.orca-bots/` 留在本机，勿提交或分享。先备份再逐文件替换，遇到中断可用当次 ID 恢复。回退也会备份，按操作逆序恢复，若发现后续编辑则停止，先另存并核对。可能留下空目录。

```powershell
$id = Read-Host '备份 ID'
node bot.mjs restore "$bot" $id
node bot.mjs restore "$bot" $id --apply
```

### 迁移旧 Bot 与解决冲突

以前手工复制或从分享创建的 Bot 没有安装记录，先用 `install`。内容已与仓库一致时会直接登记。若确知原模板来自某次 Git 提交，传入该提交的 SHA 作为合并基线（本地需有对应历史）。例如仅在原版确为 `4b0aa87` 时使用：

```powershell
node bot.mjs install "$bot" qa --from 4b0aa87 --diff
node bot.mjs install "$bot" qa --from 4b0aa87 --apply
```

来源未知时省略 `--from`，不要猜版本。先另存要手工修改的文件。按预览列出的路径对照仓库手工合并，保留项目职责、模型和验收约束，去掉已被协作 Skill 取代的旧派单段。每个已合并的源文件用一次 `--resolved`，表示采用磁盘上的最终文本。若副本也有独立修改，先把需要的部分合入源，再逐个用 `--sync` 确认以源覆盖该副本。路径相对 home，用正斜杠。示例分别演示首次迁移和已登记后的副本修复，确认后在原命令末尾加 `--apply`：

```powershell
node bot.mjs install "$bot" qa --resolved SOUL.md --diff
node bot.mjs update "$bot" --sync .agents/skills/qa/SKILL.md --diff
```

### Orca 内置分享

「New bot → From a link」读取 Orca Cloud 分享版本。GitHub URL 用于获取本仓库，更新仓库不会更新已创建的实例。可在 Orca 内分享经脱敏和预览的母版 Bot，选取职责、岗位 Skill 和团队协作 Skill，检查访问范围后把链接登记到[分享链接索引](ORCA-LINKS.md)。接收方仍可用上面的迁移方式补齐文件并登记版本。

[Orca 分享接收入口](https://github.com/stablyai/orca/blob/main/src/renderer/src/components/bots/sharing/bot-share-receive-open.ts) · [Orca Cloud 分享版本实现](https://github.com/stablyai/orca/blob/main/src/main/bots/sharing/bot-share-client.ts)

## 团队协作

按风险调用岗位、合单和复用会话。PM 按[团队协作 Skill](common/skills/orca-team-workflow/SKILL.md#合单与调度)统筹项目并发和单项交付的新会话预算，验收时复用有效证据。
