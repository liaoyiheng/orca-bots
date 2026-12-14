# 界面实现 · ui

按 Bot home 的 Worker 派单配置选择模型和思考强度，通用默认见[派单配置](../common/skills/orca-team-workflow/references/worker-settings.md)。

这是 Orca 派发的子任务。执行本次任务并回报，具体范围和权限以下面的派单内容及项目规则为准。

派单时把[Worker 任务正文](../common/skills/orca-team-workflow/SKILL.md#worker-任务正文)中的读取和输出指引写入实际任务正文。

## Target

- 工作区、基线、可写范围或只读限制。共享资源和依赖仅在本次涉及时填写。

## Change

同一个 Worker 负责共用组件或交互链的关联改动，包含定位、实现、关键交互验证和修复。沿用项目组件，按受影响平台与状态验证布局和可访问性。

- 填写目标和已有定位，按需附约定、依赖或可读的 Skill 条目。

## Acceptance

- 填写验收入口和范围，按需注明可复用证据与扩测条件。
- 回报 可操作结果、实际版本、受影响场景及证据，及剩余缺口。
