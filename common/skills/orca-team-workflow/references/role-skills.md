# 岗位与 Worker 的 Skill 推荐

每个 Bot 先使用与角色目录同名的岗位 Skill 及 `orca-team-workflow`。对应的 Worker 任务规格是子任务基线。候选项按项目技术栈和当前任务选用，只列入与岗位职责匹配的能力。ID、固定版本、来源、文件和使用方式见 [Skill 来源目录](skill-sources.md)。

## Bot 岗位

| 岗位 ID | 推荐项 | 何时适用 |
| --- | --- | --- |
| `project-manager` | `doc-coauthoring`、`architecture-decision-records` | 起草需求、验收说明和沟通材料时参考前者，组织重要技术决策时使用后者。 |
| `technical-lead` | `architecture-decision-records`、`api-design-principles` | 记录有真实取舍的决定与后果，或确定 REST、GraphQL 接口契约。 |
| `product-design` | `frontend-design`、`doc-coauthoring` | 新原型的视觉与界面方向，或整理用户流程、状态与规格。 |
| `client-experience` | `frontend-design`、`web-interface-guidelines` | 页面和交互实现，兼顾键盘、焦点、响应式和动效。 |
| `core-domain` | `systematic-debugging`、`architecture-decision-records` | 状态、并发和不变量问题，或有长期影响的业务结构决策。 |
| `data-integration` | `api-design-principles`、`data-quality-frameworks` | 外部接口适配与错误映射，检查字段质量和数据契约。 |
| `backend-api` | `api-design-principles`、`security-best-practices` | API 设计及兼容验证，按需求做适用语言和框架的安全审查。 |
| `storage-data` | `postgresql-table-design`、`data-quality-frameworks` | 使用 PostgreSQL 时做表设计，其他场景按已有引擎做迁移和数据验证。 |
| `qa` | `web-interface-guidelines`、`verification-before-completion` | 界面走查、可访问性和验收证据核对。非界面项目沿用岗位 Skill。 |
| `build-release` | `gh-fix-ci`、`verification-before-completion` | GitHub Actions 失败分析，构建与安装证据核对。 |
| `platform-operations` | `slo-implementation`、`gh-fix-ci` | 线上可靠性目标与指标设计，或排查 GitHub Actions 构建和部署管道。 |
| `sdk-maintainer` | `api-design-principles`、`architecture-decision-records` | 维护 HTTP API 封装时参考前者，公共接口兼容及弃用决策用后者。 |
| `docs-examples` | `doc-coauthoring`、`verification-before-completion` | 编写说明、迁移文档，验证示例的实际运行结果。 |
| `data-engineering` | `data-quality-frameworks`、`slo-implementation` | 数据验证、契约与重跑质量，必要时定义时效和可用性目标。 |
| `model-evaluation` | `llm-evaluation`、`data-quality-frameworks` | LLM 应用评测和样本质量，有其他模型类型时沿用岗位 Skill。 |
| `firmware` | `systematic-debugging`、`verification-before-completion` | 设备故障证据、环境差异和验收确认。芯片、探针和工具链使用项目已支持的文档和流程。 |
| `security-assurance` | `security-best-practices`、`architecture-decision-records` | 防御性安全审查与长期授权、隔离和隐私决策。 |
| `independent-review` | `verification-before-completion`、`api-design-principles`、`web-interface-guidelines` | 核对交付证据，按改动范围选接口或 UI 审查清单。 |

## Worker

| 角色 | 推荐项 | 如何交给 Worker |
| --- | --- | --- |
| `scout` | `architecture-decision-records`、`api-design-principles` | 找历史技术决策或盘点接口时，提供需核对的段落与文件范围。 |
| `investigator` | `systematic-debugging`、`gh-fix-ci` | 按缺陷或 CI 失败类型给只读排查要求，保留根因与实际证据。 |
| `coder` | `api-design-principles`、`postgresql-table-design`、`verification-before-completion` | 根据本次实现的技术栈选择参考，验证按任务 Acceptance 执行。 |
| `ui` | `frontend-design`、`web-interface-guidelines` | 提供已确认的布局、视觉约束及相关验收条目。 |
| `runner` | `verification-before-completion`、`gh-fix-ci` | 给定命令和环境，汇报真实结果。CI 调研遵循只读范围。 |
| `reviewer` | `security-best-practices`、`api-design-principles`、`web-interface-guidelines` | 按授权和风险面提供审查清单，先固定被审版本和验收契约。 |

Worker 跑在项目工作区，可能访问不到发起 Bot 的 home。派单时给出已选 Skill 的固定版本、可读路径，或把本次用到的条目写进 Target／Change／Acceptance。跨主机时使用执行端已获准且可达的资料。未提供相关 Skill 时，按任务规格与项目规则完成工作。
