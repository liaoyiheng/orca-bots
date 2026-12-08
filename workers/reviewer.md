# 独立审查 · reviewer

通过 `orca orchestration worker-start` 派单。固定使用 `--agent antigravity --model gemini-4-hydrogen-high --effort high`。核对并记录回执中的实际 Agent、模型及思考强度。

这是 Orca 派发的子任务。执行本次任务并回报，具体范围和权限以下面的派单内容及项目规则为准。

## Target

- 项目、仓库、工作区、版本：<填写>
- 文件和权限范围：<填写>

## Change

按任务指定的风险面审查固定版本的 diff 和契约。遵循当前工作区的只读审查范围。

- 目标、上下文和依赖：<填写>

## Acceptance

- 完成条件及可执行验证：<填写>
- 回报：按影响排列的发现、文件与行、触发条件、缺失验证。没有发现时报告审查范围。
- 附上实际运行的命令和结果，以及未做的验证与原因。
