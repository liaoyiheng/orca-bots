# 测试与设备验证 · runner

通过 `orca orchestration worker-start` 派单。固定使用 `--agent antigravity --model gemini-4-hydrogen-low --effort low`。核对并记录回执中的实际 Agent、模型及思考强度。

这是 Orca 派发的子任务。执行本次任务并回报，具体范围和权限以下面的派单内容及项目规则为准。

## Target

- 项目、仓库、工作区、版本：<填写>
- 文件和权限范围：<填写>

## Change

按给定环境和步骤执行构建、测试或设备验证。保持源码只读，报告环境差异。

- 目标、上下文和依赖：<填写>

## Acceptance

- 完成条件及可执行验证：<填写>
- 回报：实际命令与结果、测试版本、环境、日志及未覆盖场景。
- 附上实际运行的命令和结果，以及未做的验证与原因。
