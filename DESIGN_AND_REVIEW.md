# Coder Video Gateway 插件设计与审查记录

## 项目整体分析

本仓库提供 New API Task Plugin v1 插件，面向下游暴露标准视频任务流程。New API 主机负责公开路由；插件仅处理请求校验、任务提交、状态查询、计量事实和视频内容代理。

```text
下游客户端
  POST /v1/videos
        |
        v
New API openai_video 主机协议
        |
        v
本插件 -> 配置的视频服务 /v1/videos
        |
        v
后台轮询 /v1/videos/{task_id}
        |
        v
完成后代理 /v1/videos/{task_id}/content
```

公开端点：

- `POST /v1/videos`
- `GET /v1/videos/{task_id}`
- `GET|HEAD /v1/videos/{task_id}/content`

插件不注册额外客户端路由。渠道凭据由 New API 配置，客户端请求使用 New API 对外签发的访问密钥。

## 公共模型契约

模型 ID 是请求接口的一部分，因此下表保留已开放的 ID 和能力限制。New API 渠道可按部署配置为模型设置客户侧别名。

| 模型 ID | 分辨率 | 时长和输入限制 |
| --- | --- | --- |
| `grok-imagine-video` | 480p、720p | 1–15 秒 |
| `grok-imagine-video-1.5` | 480p、720p、1080p | 1–15 秒；最多 14 张公开参考图，参考图数组限 480p、720p |
| `seedance-2.0` | 480p、720p、1080p、4K | 4–15 秒 |
| `seedance-2.5` | 480p、720p、1080p、4K | 4–30 秒 |
| `seedance-2.5-draft` | 480p | 4–30 秒；最多 30 图/10 视频/10 音频 |
| `seedance-2.5-flash` | 480p、720p | 4–30 秒；最多 10 图/5 视频/5 音频 |
| `seedance-2.0-fast-offical` | 480p、720p | 4–15 秒 |
| `seedance-2.0-mini-offical` | 480p、720p | 4–15 秒 |
| `seedance-2.0-offical` | 480p、720p、1080p | 4–15 秒 |
| `H3` | 720p | 4–15 秒；最多 9 张图片、3 条音频 |
| `wan3.0-official` | 480p、720p、1080p | 2–30 秒；`-1` 自动时长；最多 10 图/5 视频/5 音频 |
| `muse-video-2.0` | 720p | 4–30 秒，最多 20 张参考图（含首尾帧）、5 段参考视频、5 段参考音频 |
| `muse-video-2.0-60s` | 720p | 4–60 秒，素材上限与 30 秒版相同 |
| `doubao-seedance-2-0-260128` | 480p、720p、1080p、4K | 4–15 秒 |
| `doubao-seedance-2-0-fast-260128` | 480p、720p | 4–15 秒 |
| `doubao-seedance-2-0-mini-260615` | 480p、720p | 4–15 秒 |
| `doubao-seedance-2-5-260628` | 480p、720p、1080p | 4–30 秒 |

模型白名单在请求解码阶段校验。价格和倍率由 New API 模型定价配置承担；插件只报告计量事实，不写入价格。

## 请求与任务处理

- `meta.protocols` 声明 `openai_video`，由主机解析 JSON 和 multipart 请求。
- JSON 请求支持文档列出的字段；未知字段、错误的类型、超出模型能力的参数会被拒绝。
- 支持本地文件的模型使用主机管理的 `__fileRef` 占位符；其他模型要求公开可访问的图片地址。
- 全部模型接受统一 JSON 字段；三个 `offical` 模型与四个扩展模型额外支持结构化 `content`。两种格式互斥，顶层 `prompt` 不与 `content` 拼接。
- 提交、查询和内容下载都使用配置服务的标准 `/v1/videos` 路由。
- 任务状态统一映射为 New API 任务状态；客户端只使用 New API 任务 ID 查询和下载。
- 成功任务可提供最终用量；无有效最终用量时保留请求阶段的计量事实。

## 计量与校验

- 常规模型报告 `duration`、`resolution` 和 `image_count`。
- 支持参考视频的模型额外报告 `has_video`；`H3` 额外报告 `audio_count`。
- `wan3.0-official` 额外报告 `input_video_duration`，公开模型映射到上游 `wan3.0-yuanlian`；自动时长按最大 30 秒预留，完成态读取有效实际用量。
- 四个扩展模型报告 `tokens`、`duration`、`resolution` 和 `video_input`；预估 token 数随分辨率像素数缩放，成功任务结果中的有效 token 用量优先于提交阶段估算值。
- 两个 Muse 2.0 模型只报告 `duration`，单位为秒。
- 数值字段拒绝布尔值、数组和非整数文本；`seed`、`n`、`strength`、`grid_strength` 进行范围校验。
- 无效或越界的任务事实不会覆盖已冻结的请求计量事实。

## 文件结构设计

| 路径 | 作用 |
| --- | --- |
| `plugin.js` | 单文件运行时插件：元数据、白名单、能力校验、任务转换、计量和内容代理。 |
| `golden.json` | 确定性回归夹具，覆盖模型限制、JSON/multipart、映射、文件引用、标准端点、状态、artifact 和结算事实。 |
| `README.md` | 管理员安装、渠道配置、公共模型能力、图片输入和本地验证说明。 |
| `docs/downstream-seedance-integration.md` | 下游自研平台的 HTTP 接口、字段、任务轮询和媒体输入指南。 |
| `docs/downstream-new-api-plugin-integration.md` | 自建 New API 管理员的完整安装与使用教程：固定版下载、URL/文件导入、激活、渠道、分组、密钥、定价、视频验收、更新和回退。 |
| `docs/client-skill-usage.md` | 普通用户在 Codex 或 Claude Code 安装并使用媒体生成 Skill 的教程；分组凭据、生图、视频、提示词优化、输出与任务恢复。 |
| `DESIGN_AND_REVIEW.md` | 公共职责边界、文件说明、开发清单及自检记录。 |
| `.github/workflows/validate.yml` | 在 GitHub Actions 执行 JavaScript 语法检查和 fixture JSON 格式检查。 |

## 开发清单

### 阶段一：契约核对

- [x] 确认 New API Task Plugin v1 和 `openai_video` 主机协议边界。
- [x] 确认模型白名单、请求字段、文件占位符、artifact 和完成态计量契约。
- [x] 确认公开任务路由由 New API 主机提供。

### 阶段二：插件实现

- [x] 实现标准视频任务提交、查询和内容下载。
- [x] 实现 JSON/multipart 解码、模型能力校验和公开图片 URL 校验。
- [x] 实现结构化 `content` 子集及模型范围限制。
- [x] 实现 usage profiles、模型映射和完成态实际用量结算。
- [x] 维护 15 个模型白名单及各模型分辨率、时长和输入限制；Wan 与四个扩展 Seedance 模型分别校验分辨率。

### 阶段三：功能回归

- [x] 覆盖 15 个模型、两种请求格式、任务状态和视频 artifact。
- [x] 检查未知模型、未知字段、越界参数和不支持的输入格式会被拒绝。
- [x] 检查客户端响应使用公共任务 ID，渠道凭据不进入响应或任务数据。

### 阶段四：下游发布审查

- [x] 统一下游文档、插件元数据、错误信息和 fixture 名称中的能力描述。
- [x] 整理发布说明，仅保留下游配置和故障排查所需的信息。
- [x] 检查仓库内容格式、凭据样例和公共 API 契约。
- [x] 保留模型白名单、请求字段和计量规则；媒体输入仅接受公开 HTTPS URL。

### 阶段五：最终验证

- [x] 初始验证记录：New API 插件 lint 通过，golden fixture 42/42 通过；本次统一协议的验证结果见下方阶段记录。
- [x] JavaScript 语法、fixture JSON、品牌词/私有路径扫描和差异空白检查通过。

## 阶段自检记录

### 请求与响应

- JSON 请求必须是对象并包含有效模型；必要字段、字段类型和模型能力均在解码阶段检查。
- `duration`/`seconds` 同时提供时必须相同。
- 状态和下载响应使用本服务公开任务 ID，不返回内部任务 ID 或媒体存储地址。

### 凭据与文件

- 插件不读取环境变量、不访问文件系统、不直接发起网络请求；由宿主按 descriptor 执行请求。
- 文件引用只允许宿主提供的 `request_file:*`，伪造的占位符会被拒绝。
- 渠道凭据只用于插件生成的服务请求，不进入渲染结果或任务公开字段。

### 本次下游文档审查

- 修正对象：`README.md`、`docs/downstream-seedance-integration.md`、`plugin.js`、`golden.json` 和本文件。
- 修正内容：统一文档、插件管理器描述、客户端错误信息及 fixture 名称，使其聚焦公开 API 行为。
- 兼容性：保留公开模型 ID、请求字段、结构化输入、任务路径和计量逻辑；媒体资源 ID 不再作为请求输入。
- 配置：New API 渠道可将模型映射到客户侧别名；模型映射变更需要同步渠道配置与接入文档。

### 本次 Seedance 分辨率同步

- 标准 Seedance 2.0 接受 480p、720p、1080p、4K；Fast 和 Mini 接受 480p、720p；Seedance 2.5 接受 480p、720p、1080p。
- 简化 JSON 与结构化 `content` 两种请求格式共用逐模型分辨率白名单；`size` 像素别名也按同一白名单校验。
- usage profile 按模型拆分并公开其可用分辨率、时长和参考视频事实。
- 提交阶段预扣 token 估算按分辨率像素数缩放；成功时仍优先使用有效 `usage.total_tokens`，并保留请求阶段的分辨率、时长和视频输入事实。
- 变更文件：`plugin.js`、`golden.json`、`README.md`、`docs/downstream-seedance-integration.md` 和本文件；未增删目录或职责文件。
- 验证：`go run . plugin lint /opt/qlh-main/new-api相关技能/new-api-video-gateway-plugin/plugin.js` 通过；`go run . plugin test /opt/qlh-main/new-api相关技能/new-api-video-gateway-plugin/plugin.js --fixture /opt/qlh-main/new-api相关技能/new-api-video-gateway-plugin/golden.json` 通过（54/54）；`node --check plugin.js`、fixture JSON 解析和 `git diff --check` 均通过。

### 本次统一请求协议验证

- 源码版本：`coder-video-gateway@1.0.5`，12 个模型保持白名单；统一公共字段并按模型声明时长、分辨率和素材数量。
- 三个 `offical` 模型新增结构化 content 转换，四个扩展模型保留原生 content；两个模式不混用。
- 相同别名归一后只统计一次，冲突别名与未知字段在提交前拒绝；支持的 content 文本顺序和素材角色保持明确。
- 站内离线串联验证覆盖 12 个模型、1286 项断言，确认最终请求与计量事实一致；公开指南中的 7 个请求示例同样通过。
- 当前插件 JavaScript 语法、New API plugin lint、golden fixtures 70/70、JSON 和差异检查通过；未执行付费视频生成。
- 公开指南、README、插件和夹具中的供应商名称与内部接口路径扫描无匹配；模型 ID 作为公共接口保留。
- 本次发布内容为 `coder-video-gateway@1.0.5` 源码与统一接入文档；服务端兼容实现已部署。客户在自己的 New API 实例更新插件后使用新协议；自研平台直接按指南调用。价格、密钥和渠道配置不在修改范围。

### 本次分角色接入教程（2026-10-21）

- 项目整体分析：现有 HTTP 接口指南服务自研平台，缺少自建 New API 管理员与普通客户端用户的操作教程；两类用户所需的安装位置、密钥和验证流程不同。
- 文档方案：保留原视频 API 指南，新增两篇可独立阅读的中文 Markdown；通过 README 汇总三个入口，公共文档只描述客户接入所需信息。
- 文件职责：新增 `docs/downstream-new-api-plugin-integration.md` 和 `docs/client-skill-usage.md`，没有迁移原 API 文档；运行时、模型白名单、计量和参数契约不变。
- [x] 核对插件元数据、固定版本下载文件及哈希，记录 `coder-video-gateway@1.0.5`。
- [x] 核对宿主的超级管理员入口、浏览器 URL 拉取、上传与激活、运行状态、渠道提供商选择和模型自动填充行为。
- [x] 从宿主确认任务插件渠道不支持模型拉取按钮和普通渠道测试，教程改为授权模型核对及标准视频完整流程验证。
- [x] 区分服务分组/密钥与接入方本地分组/令牌；提醒按服务分组限制选择参数，不把插件最大能力误当成所有线路的承诺。
- [x] 依据 Skill 仓库实际入口、Python 脚本、能力目录及官方客户端文档，编写普通用户安装、选组、配钥、生成、恢复、更新与卸载说明。
- [x] 保持教程中的密钥为环境变量或占位描述，不包含真实凭据、内部服务地址或供应来源标记。
- 阶段自检：2 个视频请求示例通过当前插件的离线解码与请求构造校验，7 个 Shell 代码块通过语法检查；模型表与插件的 12 个模型一致。下载地址已核对，Markdown 围栏、公开内容扫描和差异空白检查通过。
- 站内发布：用户指定直接写入文档管理后，通过管理 API 在既有“接入指南 → 视频生成模型接入”目录新增并发布两篇文章；公开地址为 `https://coderapi.vip/docs/new-api-video-plugin` 和 `https://coderapi.vip/docs/media-skill`。
- 备份与回读：发布前保存管理/公开目录快照并使用 SQLite 在线备份 API 备份文档库，备份完整性检查通过；发布后逐字核对公开正文，确认原有文章和目录记录保持不变，公开文章总数从 1 篇变为 3 篇。备份保存在本机受保护目录，不进入公开仓库。
- 发布边界：只新增并发布文档，未替客户安装插件或 Skill，未发起收费生成；本次仓库文档副本尚未提交推送。

### 插件指南增加源码附件（2026-10-21）

- 在 `docs/downstream-new-api-plugin-integration.md` 文末增加第 11 节，完整附上 `coder-video-gateway@1.0.5` 的 `plugin.js`，并将本页复制安装列为第一种安装方式；URL 导入与文件下载方式保留。
- 附件直接取自正式插件文件，54,429 字节，SHA-256 为 `c7dcd461f9ea4b854224453817fa05d2566b704d0c99b4158d5988e753241eb1`；插件源码及运行时没有改动。
- 发布前核对并保留管理员已保存的文章标题及去掉重复正文标题的草稿调整，备份现有文档库和管理数据后，通过文档管理 API 更新并发布原文章，URL 不变。
- 自检：附件与源文件逐字一致，Markdown 渲染及净化后的 JavaScript 文本保持完整，语法与差异检查通过；公开正文回读一致，其他文章和目录记录保持不变。
- 后续更换插件版本时，需要同步正文版本说明、附件源码及其校验值。

### Wan 3.0 模型同步（2026-10-29）

- 新增公开模型 `wan3.0-official`，下游标准请求仍使用该公开 ID；站内 ZeeQi 插件在执行上下文中映射到上游 `wan3.0-yuanlian`。
- 能力：480p/720p/1080p，2–30 秒，显式 `-1` 自动时长，最多 10 张图片、5 条参考视频、5 条参考音频；比例为 `adaptive`、`21:9`、`16:9`、`4:3`、`1:1`、`3:4`、`9:16`。
- 新增 `input_video_duration` usage fact。提交阶段按 30 秒总上限扣除请求输出时长预留参考视频时长；完成阶段从 `usage`、`metadata.usage` 或等价实际字段覆盖，不把缺失实际值伪装为零。
- 站内任务插件发布为 `zhiqi-video@1.1.0`，源码 SHA-256 为 `3afa1aea478a557dd78a642db335611fb36a5062b083aee781a312b49d595492`；线上运行状态为 active/enabled/registered。下游网关插件同步为 `coder-video-gateway@1.1.0`，源码附件与仓库字节一致。
- 定价表达式已通过宿主任务表达式验证器；480p/720p/1080p 销售价分别为 `0.265056`、`0.430113`、`0.759871`，均已包含每秒加价 `0.1`，兜底采用最高档。写入前后定价全量快照显示非目标键未变化，备份分别保存在受保护的插件、元数据和定价备份目录。
- 验证：站内插件 lint 通过，站内 fixture `54/54`；下游插件 lint 通过，fixture `73/73`；媒体 Skill 单元测试 `50` 项通过；表达式验证 `3` 个计费向量通过；未发起付费视频生成。

### 新版 ZeeQi Seedance 渠道同步（2026-12-01）

- 渠道 `117 视频-混合-不卡人脸` 的五项映射已核对：`seedance-2.0 -> seedance-2.0-zq`、`seedance-2.5 -> seedance-2.5-zq`、`seedance-2.5-draft -> seedance-2.5-draft-zq`、`seedance-2.5-flash -> seedance-2.5-flash-zq`、`wan3.0-official -> wan3.0-yuanlian`。
- 新版能力为：2.0 支持 480p/720p/1080p/4K 和 4–15 秒；2.5 支持 480p/720p/1080p/4K 和 4–30 秒；Draft 仅 480p、4–30 秒；Flash 为 480p/720p、4–30 秒。参考媒体上限分别为 9/3/3、30/10/10、30/10/10、10/5/5。
- 站内任务插件 `zhiqi-video@1.1.2` 已通过 lint 和 `61/61` 上游 fixture；下游网关 `coder-video-gateway@1.1.1` 已通过 lint 和 `78/78` fixture，文档内嵌源码与仓库字节一致。
- 四个模型的人民币售价按上游 CNY 成本的 80%（约 20% 毛利率）计算，并区分分辨率与参考视频；宿主表达式验证分别通过 8、2、4、8 个用量向量。

### Muse 2.0 模型契约更新（2026-12-25）

- Canonical model IDs are muse-video-2.0 (4–30 seconds, 4-second default) and muse-video-2.0-60s (4–60 seconds, 4-second default).
- The 60-second profile sends one request. Durations above 30 seconds are split and stitched by the model service.
- Both profiles use 720p video, up to 20 reference images including first/last frames, 5 reference videos, and 5 reference audio tracks.
- The completed source preserves the task's frozen request usage when no declared completion profile matches it. Both active Muse profiles settle by validated requested duration.

### Grok Imagine Video 1.5 多图参考

- `reference_image_urls` 经统一接口转发。参考图数组上限为 14 张，使用 480p 或 720p。单张首帧仍可通过 URL 或 multipart 上传。
- 表达式计量使用 `duration`、`resolution` 和 `image_count`，图片数量包含数组和单张首帧。旧版计费倍率仅使用 `duration`。使用 1.5 时省略 `generate_audio`。
- New API 插件样例覆盖参考图限制、multipart、表达式计量和旧版计费倍率。公开安装指南使用 `1.3.2` 的完整源码附件。

## 最终审查结论

本地源码为 `coder-video-gateway@1.3.2`，支持 17 个公开模型。兼容 Grok 的历史 `size` 像素尺寸输入，同时解析比例和分辨率，并拒绝与显式规范字段冲突的请求。公开安装指南附有本版本源码，可在自己的 New API 上传和激活。

下游文档与插件元数据描述公开端点、模型 ID、字段和逐模型分辨率能力，且与当前实现保持一致。插件仍按现有模型 ID 和字段执行能力校验；不支持本地上传的模型仅接受公开 HTTPS 媒体地址，不接受资源 ID。New API 插件 lint、fixture、语法、JSON、敏感信息和差异检查结果随本次验证记录更新。
