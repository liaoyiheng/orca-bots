# Orca Worker 派单配置

| 角色 | `--agent` | `--model` | `--effort` |
| --- | --- | --- | --- |
| `coder` | `pi` | `magpie/group/code` | 常规 `medium`，复杂 `high` |
| `scout`、`runner` | `antigravity` | `gemini-4-hydrogen-low` | `low` |
| `ui`（常规） | `antigravity` | `gemini-4-hydrogen-high` | `high` |
| `ui`（复杂） | `antigravity` | `gemini-4-neon-medium` | `medium` |
| `investigator`、`reviewer` | `antigravity` | `gemini-4-hydrogen-high` | `high` |

`coder` 的 `high` 用于需要推理多重依赖、复杂状态或兼容边界的实现。核对本机 Orca 版本匹配的 `orchestration` 指南与执行主机的模型支持。不可用时报告请求组合和实际错误，等用户明确指定替代方案。

`ui` 的常规任务包括按明确设计稿实现、复用现有组件和局部样式调整。遇到新视觉方向、跨页面交互或复杂的多状态布局，选能力更强的 Neon Medium。

示例中的任务说明文件按[Worker 任务正文](../SKILL.md#worker-任务正文)填写，包含读取和输出指引。

已有项目工作区的常规 UI 任务示例：

```sh
orca orchestration worker-start --worktree '<项目工作区选择器>' --agent antigravity --model gemini-4-hydrogen-high --effort high --spec-file '<任务说明文件>'
```

获准新建工作树的示例：

```sh
orca orchestration worker-start --worktree new-child --repo '<仓库选择器>' --base-branch '<基线分支>' --agent pi --model magpie/group/code --effort high --spec-file '<任务说明文件>'
```

派单后核对回执中的工作区、Agent、模型和思考强度。需要交接时引用回执。
