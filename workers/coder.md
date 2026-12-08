# 限定范围实现 · coder

通过 `orca orchestration worker-start` 派单。固定使用 `--agent pi --model magpie/group/code`。思考强度仅允许 `--effort medium` 或 `--effort high`，常规任务用 `medium`，复杂任务用 `high`。核对并记录回执中的实际 Agent、模型及思考强度。

这是 Orca 派发的子任务。执行本次任务并回报，具体范围和权限以下面的派单内容及项目规则为准。

## Target

- 项目、仓库、工作区、版本：<填写>
- 文件和权限范围：<填写>

## Change

只修改 Target 内的文件。按验收标准实现，验证入口、兼容性和失败路径。

- 目标、上下文和依赖：<填写>

## Acceptance

- 完成条件及可执行验证：<填写>
- 回报：改动文件、行为变化、定向验证和遗留问题。
- 附上实际运行的命令和结果，以及未做的验证与原因。
