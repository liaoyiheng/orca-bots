# Skill 来源目录

来源按版本固定。**安装**项包含可复制的 Markdown 与许可。**参考**项适合阅读或提取检查点，通常含工具、脚本或与团队流程不同的指令。Bot 按岗位和任务挑选，优先使用本地岗位 Skill 及项目约定。

| ID | 方式 | 版本与来源 | 安装文件或参考范围 |
| --- | --- | --- | --- |
| `frontend-design` | 安装 | [Anthropic](https://github.com/anthropics/skills/tree/41bbe19d1a1a7eaab5e7bb9050a417e5c6cffc8f/skills/frontend-design) | `SKILL.md`、同目录 `LICENSE.txt`（Apache 2.0）。 |
| `web-interface-guidelines` | 安装指南与本地入口 | [Vercel Labs](https://github.com/vercel-labs/web-interface-guidelines/tree/434b7f91364665f2f733b310ec54809bf8f37937) | 根目录 `command.md` 放入 `references/command.md`，同时保留根目录 `LICENSE`（MIT）。入口使用下方定义，避免运行时更新来源。 |
| `doc-coauthoring` | 参考 | [Anthropic](https://github.com/anthropics/skills/blob/00756142ab04c82a447693cf373c4e0c554d1005/skills/doc-coauthoring/SKILL.md) | 参考 `SKILL.md` 的文档结构、反馈与阅读测试。使用当前岗位的沟通渠道。 |
| `architecture-decision-records` | 安装 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/documentation-generation/skills/architecture-decision-records) | `SKILL.md`、`references/decision-templates.md`、`references/deprecation-rfc-templates.md`、同提交仓库根 `LICENSE`（MIT）。ADR CLI 示例按文档阅读。 |
| `api-design-principles` | 参考 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/backend-development/skills/api-design-principles) | 按 API 类型阅读 `SKILL.md`、`references/` 和 `assets/api-design-checklist.md`。 |
| `postgresql-table-design` | 参考 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/database-design/skills/postgresql-table-design) | 读 `SKILL.md` 和 `references/details.md`，按项目版本核对 SQL。 |
| `data-quality-frameworks` | 参考 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/data-engineering/skills/data-quality-frameworks) | 读 `SKILL.md` 和 `references/details.md` 的数据契约和检查方法。使用项目已有验证工具。 |
| `llm-evaluation` | 参考 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/llm-application-dev/skills/llm-evaluation) | 读 `SKILL.md` 和 `references/details.md`，选择与任务匹配的评测维度。 |
| `slo-implementation` | 参考 | [wshobson/agents](https://github.com/wshobson/agents/tree/31c8c6b062bfdd68486c5af0792d050ea0157213/plugins/observability-monitoring/skills/slo-implementation) | `SKILL.md`、`references/details.md` 和 `references/acceptance-examples.md`，按项目指标和环境调整。 |
| `systematic-debugging` | 参考 | [Superpowers](https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/systematic-debugging) | 读 `SKILL.md`、`root-cause-tracing.md` 等 Markdown，复现与验证按任务授权范围执行。 |
| `verification-before-completion` | 参考 | [Superpowers](https://github.com/obra/superpowers/blob/3be5aad3dd2400ef23b15680969f4bcd3b6d7b8b/skills/verification-before-completion/SKILL.md) | 使用证据优先原则。测试次数、验证入口和权限按项目约定。 |
| `security-best-practices` | 参考 | [OpenAI](https://github.com/openai/skills/tree/5c8f1e26803bcfaffeceef1e7accbcf7e388417a/skills/.curated/security-best-practices) | 仅用于获准的防御性审查。读 `SKILL.md`、适用语言或框架的 `references/`。 |
| `gh-fix-ci` | 参考 | [OpenAI](https://github.com/openai/skills/tree/77963424cd7687fd52e5fcfdd3f08d826ab9b1ab/skills/.curated/gh-fix-ci) | 参考 `SKILL.md` 的 GitHub Actions 只读诊断步骤。使用已授权的 `gh` 获取日志。 |

## Vercel 指南入口

在 Bot home 创建 `skills/web-interface-guidelines/SKILL.md` 并使用以下入口。`references/command.md` 的 SHA-256 应为 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`。

```markdown
---
name: web-interface-guidelines
description: 用于项目的界面、可访问性、响应式布局和交互走查。
---

# 界面走查

根据当前项目的设计契约和验收范围，读取随 Skill 安装的 [Vercel 指南](references/command.md)，挑选适用条目。记录复现路径、实际与期望行为、影响、文件位置或截图，以及未覆盖项。需要浏览器或命令时沿用项目验证入口，缺执行环境时再按需派单。走查使用本地固定版本。
```

已有基于同一 Vercel 指南的项目专用 Skill 时，沿用该版本并核对来源，避免重复安装同一指南。
