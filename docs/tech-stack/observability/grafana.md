# Grafana 精讲

> 学习目标：能启动 Grafana，连接 Prometheus 数据源，创建 dashboard，理解 data source、query、panel、visualization、field、transformation、variable、dashboard JSON、provisioning、alert rule，并能设计一个适合 AIOps 值班排障的仪表盘。

## 开课准备：先把一个数从来源追到画面

今天先做 Prometheus 自监控看板，只需要理解端口、容器和时间范围。端口是服务入口编号；容器是隔离运行程序的环境；时间范围决定查询哪一段历史。先执行 `docker version` 确认客户端与服务端都能响应，再执行 `docker ps` 查看已有容器。尚未准备 Docker 时，先按 [Docker 安装与运行](../cloud-native/docker.md) 的对应操作系统章节准备运行环境，不需要先学完整套 Kubernetes。

“安装与启动”列出的几种方式是备选路线；首次操作只执行“入门实验：Prometheus 健康 Dashboard”的十个步骤，避免重复创建同名容器。Windows PowerShell 可以直接执行本实验的单行命令；Bash 的反斜杠续行需要合并为一行后再粘贴到 PowerShell。实验中“有曲线”只证明查询链路工作，下一步还要核对原始值、单位和业务口径。

## 官方资料

- [Grafana Get started](https://grafana.com/docs/grafana/latest/getting-started/)
- [Get started with Grafana and Prometheus](https://grafana.com/docs/grafana/latest/fundamentals/getting-started/first-dashboards/get-started-grafana-prometheus/)
- [Data sources](https://grafana.com/docs/grafana/latest/datasources/)
- [Prometheus data source](https://grafana.com/docs/grafana/latest/datasources/prometheus/)
- [Visualizations](https://grafana.com/docs/grafana/latest/panels-visualizations/visualizations/)
- [Dashboards](https://grafana.com/docs/grafana/latest/dashboards/)
- [Variables](https://grafana.com/docs/grafana/latest/dashboards/variables/)
- [Transform data](https://grafana.com/docs/grafana/latest/panels-visualizations/query-transform-data/transform-data/)
- [Configure Grafana](https://grafana.com/docs/grafana/latest/setup-grafana/configure-grafana/)
- [Provision Grafana](https://grafana.com/docs/grafana/latest/administration/provisioning/)
- [Grafana Alerting](https://grafana.com/docs/grafana/latest/alerting/)
- [HTTP API](https://grafana.com/docs/grafana/latest/developers/http_api/)

说明：本文基于 Grafana 官方文档和 AIOps 学习场景整理，保留官方链接，不复制官方全文。官方文档负责定义功能边界，本文负责把这些功能组织成小白能学会的路径。

## 场景开场

“Prometheus 里明明有数据，可值班时谁也不想临时写一堆 PromQL。”

故障现场最怕信息散：CPU 在一个页面，错误率在另一个页面，日志在另一个系统，发布记录在群消息里。Grafana 的价值不是把曲线画得花哨，而是把值班时最需要回答的问题放到同一块板子上：

- 现在有没有用户影响？
- 影响哪个服务、哪个实例、哪个环境？
- 是流量变化、错误率升高、延迟变慢，还是资源瓶颈？
- 问题从什么时候开始？
- 最近有没有发布、扩容、配置变更？

Prometheus 像指标仓库，Grafana 像值班工作台。仓库里有货，但工作台设计不好，故障时还是会乱。

## 一句话人话版

Grafana 是可观测性数据的展示和告警平台：它连接 Prometheus、Loki、Elasticsearch 等数据源，把查询结果组织成 dashboard，让人快速理解系统状态。

## 学习边界

这一篇重点讲 Grafana OSS 基础能力：

- Grafana 架构和数据流。
- data source、query、panel、visualization、dashboard。
- Prometheus 数据源连接和查询编辑。
- variable 变量和 dashboard 复用。
- field option、threshold、unit、legend。
- transformation 数据转换。
- dashboard JSON 导入导出。
- provisioning 文件化配置。
- Grafana Alerting 基础对象。
- 常见排障路径。

不在这一篇深入展开：

- Grafana Enterprise 权限和多租户细节。
- Grafana Cloud 的托管能力。
- Loki、Tempo、Mimir 的完整用法。
- 复杂告警通知路由策略。

这些后面可以单独成文。这里先把“一个小白怎样从 0 做出可解释的 AIOps dashboard”讲清。

## 官方知识地图

Grafana 官方资料可以按这张图理解：

```text
Grafana docs（Grafana官方文档）
  ├── Get started（入门）
  │   ├── install and sign in（安装与登录）
  │   └── first dashboard（第一张仪表盘）
  ├── Data sources（数据源）
  │   ├── Prometheus（时序指标采集与查询系统）
  │   ├── Loki（日志存储与查询系统）
  │   ├── Elasticsearch（全文检索与分析系统）
  │   └── SQL data sources（关系数据库查询数据源）
  ├── Dashboards（仪表盘）
  │   ├── dashboard（仪表盘）
  │   ├── panel（面板）
  │   ├── rows（面板行布局）
  │   ├── links（跳转链接）
  │   └── JSON model（JSON仪表盘模型）
  ├── Panels and visualizations（面板与可视化）
  │   ├── time series（时间序列）
  │   ├── stat（统计数值面板）
  │   ├── gauge（仪表值图形）
  │   ├── table（表格面板）
  │   ├── heatmap（热力图）
  │   └── logs（日志）
  ├── Query and transform data（查询并转换数据）
  │   ├── query editor（查询编辑器）
  │   ├── field options（字段显示选项）
  │   ├── transformations（数据转换）
  │   └── overrides（字段覆盖设置）
  ├── Variables（变量）
  │   ├── query variables（查询变量）
  │   ├── custom variables（自定义变量）
  │   ├── interval variables（时间间隔变量）
  │   └── chained variables（有依赖顺序的变量）
  ├── Alerting（告警处理）
  │   ├── alert rules（告警规则）
  │   ├── contact points（通知联系点）
  │   ├── notification policies（通知策略）
  │   └── silences（静默）
  ├── Administration（系统管理）
  │   ├── configuration（配置）
  │   ├── users and teams（用户与团队）
  │   ├── provisioning（声明式配置供给）
  │   └── plugins（插件）
  └── Developers（开发者接口）
      └── HTTP API（HTTP接口）
```

本篇会覆盖入门阶段最重要的主干：数据源、dashboard、panel、变量、转换、告警、provisioning 和 API。

## 老师带你读懂一张图的来龙去脉

延迟曲线中间空了一段，是延迟为零吗？先看原始响应。零是确实测到零，空白可能是没有采样、条件没匹配或数据源失败。Grafana 把数据经过查询和显示规则呈现出来，不能只看颜色就判断业务状态。

Data source（数据源）决定去哪查，Query（查询）决定拿什么，Panel（面板）负责显示，Dashboard（仪表盘）把问题组织在一起。它通常不是指标和日志的原始存储，删面板不等于删底层数据，改查询却能彻底改变看到的结果。

### 第一课：沿面板回到原始数据

编辑面板时，按数据源、变量、标签、时间范围、时区、步长、单位、转换依次核对。变量多选与“全部”会改变实际表达式；数据转换可能过滤、合并或计算出新的字段。对不同请求量实例的错误比例不要直接平均，应先汇总失败和总量。

[Panel inspector（面板检查器）](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/panel-inspector/) 中，Query 看查询请求与响应，Stats 看耗时和大小；Data 里的数据可能已经应用面板转换，不能一概称为数据源的原始响应。先记录是否应用了 Transform data（数据转换）和 Formatted data（格式化显示），再比较结果；具体开关以所用版本为准。在数据源原生界面执行同样表达式、同一时间范围，帮助区分查询和显示问题。为了让曲线连续而默认补零，可能掩盖采集故障。

### 基础实验与故障实验：空值补零的代价

准备 Node.js，在仓库根目录运行：

```powershell
node examples/teacher-led-reliability-lab/telemetry.mjs grafana
node examples/teacher-led-reliability-lab/telemetry.mjs grafana --fault
```

正常保留 `[0.2, null, 0.8]`，故障模式变为 `[0.2, 0, 0.8]`，`issue: true` 提醒未知被替换成零。单位为秒，0.2 秒是 200 毫秒。先画两条图，再解释第二个点有哪些证据。程序只验证数据语义，不是运行 Grafana；后文安装实验再练真实面板。

失败先检查目录、课程名和 Node 版本；没有外部资源要清理。保留输出和缺失值处理理由。真实操作中还应确认改变显示单位是否符合上游数值，不能把单位文本当数据转换。

### 第二课：让仪表盘引导行动

值班首页先回答用户是否受影响，再定位服务、环境和依赖，最后给资源细节。每个异常面板最好能跳到相同窗口的日志、追踪和手册。少量有因果顺序的面板，往往比一次堆满所有指标更便于排查。

Dashboard JSON 保存布局与查询，Provisioning（声明式配置供给）让部署可重复。使用稳定的数据源标识，明确界面和配置文件哪个负责最终状态，避免重启覆盖未保存改动。版本控制里同时保存查询含义和验证样本，方便回滚。

生产多实例要安排共享元数据存储与一致配置，图表、告警计算和底层数据源分别考虑可用性。保护数据源凭据、组织和文件夹权限；能看面板不应自动拥有底层所有数据访问权。升级前回归插件、查询、告警和历史仪表盘，备份数据库与配置并验证恢复。

### 面试课堂：30 秒与 3 分钟

30 秒：“Grafana 把数据源查询组织成可行动的图表。异常时我先检查请求和原始响应，再检查变量、时间、单位和转换，防止把展示问题误判为业务变化。”

3 分钟沿一个用户延迟面板讲数据到图形的路径，再解释空值、聚合、配置版本和权限。追问：“数据源有数据图却空？”逐层减少筛选并看查询检查器。“面板绿用户仍投诉？”检查统计口径、时间新鲜度和业务定义。

设计题：十个团队共用平台，怎样共享模板又隔离数据。事故题：单位错误造成容量误判，核对原始值、配置差异和阈值再修复。GitHub 保存面板、查询说明、空值反例和恢复过程。

## 看板工作坊：让图表帮助判断，而不是制造错觉

### 先写一个问题，再决定放什么图

同学，我们做值班看板时先写“用户现在能不能完成订单查询”，再选择成功率、请求量和延迟。如果先挑十种漂亮图形，最后很容易得到信息很多却无法指导行动的页面。一个面板最好回答一个明确问题，并给出进入下一层证据的路径。

第一层看用户结果与影响范围，第二层看服务和依赖，第三层看实例资源与详细日志。层次之间用稳定的服务、环境、实例与时间参数关联。不要让用户从总览点到日志后丢失事故窗口，又重新搜索一遍对象。

图表标题写明统计对象和口径，例如“订单查询有效请求错误率”，比“Error”更清楚。说明中补单位、数据源、聚合方式和已知限制。看板也是一种操作界面，新同学应该不用询问作者就能判断数字含义。

### 数据源地址由谁访问，决定 localhost 指向哪里

浏览器打开 Grafana 页面，与 Grafana 服务端连接 Prometheus，是两条不同网络路径。容器里的 `localhost` 指向那个容器自己，不自动指向宿主机或另一容器。数据源测试失败时，先确认发起连接的是哪一侧，再检查服务名、网络、端口、协议和认证。

能访问网页只证明前端入口通了。数据源查询可能在服务端被权限、代理、TLS 或网络策略阻断。浏览器的开发者工具能看到页面请求是否成功，Query inspector（查询检查器）帮助查看查询与响应；具体数据源连接失败还要结合服务端日志与目标端观察。

不要为解决连接问题默认关闭 TLS 校验或开放数据库公网端口。证书信任、地址名称和网络授权应按实际原因修复；实验环境的简化连接也应写明仅用于本地，不把它复制成生产安全方案。

### 单位和聚合会改变你看到的故事

源数据是秒，展示想用毫秒，需要正确的单位配置或明确换算。把 0.6 标成毫秒，会把 600 毫秒看成 0.6 毫秒；重复乘一千又会反向放大。先挑一条已知样本，分别比较原始返回、转换后值和最终显示，逐层确认。

统计面板里的 Last、Mean、Max 分别表示最后值、平均值和最大值，适合回答不同问题。请求累计计数的最后值，不等于最近一分钟请求量；窗口平均错误率可能掩盖短时严重故障。选择计算方式前先说清业务问题，而不是默认使用第一个选项。

时间范围也会改变结果。面板独立时间设置、仪表盘时间、数据源时区和自动步长若不一致，两个看起来相同的图可能并不在比较同一窗口。排障时固定相同时间与步长再对照，避免把展示差异当成数据错误。

### Transformation 只是转换结果，不会修复源头

Transformation（数据转换）可以做字段选择、合并、计算等操作，方便把返回数据整理成视图。它发生在查询后的展示处理链上，不能凭空补回没有采集的数据，也不会修复生产者写错的单位或租户归属。

合并两张表时，先确认连接键是否唯一。若服务名在多个环境重复，只按服务名合并可能产生错配；若一边有多条匹配，行数可能增长。与数据库连接一样，先用小样本手算预期，再观察转换前后行数和字段。

空值处理尤其重要。显示零、连接折线、填充前值，都属于展示或分析策略，不是对真实状态的证明。缺失段应尽量保留可见标记，并提供数据新鲜度与采集状态，防止值班人员在采集失效时误以为系统平稳。

### 变量是筛选工具，不是授权边界

Variable（变量）让用户选择环境、服务或实例，并把选择传入查询。它改善使用体验，但隐藏某个选项不代表阻止用户访问该数据。真正权限应由 Grafana、数据源和后端访问控制共同落实，且要核对所用版本与版本授权是否具备所需能力。

变量的多选、全部选项和正则匹配会影响查询范围与成本。默认选择全部历史租户，可能让每次打开看板都执行昂贵查询。先给出合理默认值，限制不必要的全量视图，并在查询中正确处理变量语义，避免字符串拼接错误。

仪表盘链接也不要携带令牌或敏感查询参数。分享前检查变量值、注释与面板数据，确认接收者权限和公开范围。看板截图同样可能包含内部地址、账号和业务数据，需要脱敏后才能进入公开作品集。

### 看板与告警分别验收，不能互相代替

面板阈值颜色不等于已经建立后台告警规则；后台规则的执行环境也不一定与用户当前变量和面板转换完全一致。要分别验证查询、规则条件、无数据策略、错误状态和通知接收者。浏览器关掉后还能否按预期评估，要用实际告警链路确认。

用唯一标识的合成事件测试专用接收通道，记录开始、触发、通知和恢复时间。不要只触发一次红色状态却不验证恢复消息与抖动行为，也不要未经约定向真实值班组发送课堂事故通知。

### 把看板当代码维护，但别忽略运行状态

JSON 或 Provisioning（声明式预置）便于版本控制与重复交付，但导入成功只说明资源被创建或更新。数据源标识、目录权限、插件、查询字段和环境差异仍要核对。给看板保存业务口径说明、兼容版本、测试样本和责任人。

回退看板时确认旧查询仍适用于当前指标标签和数据源。若数据合同已变，单纯恢复旧 JSON 可能让面板全部为空。发布验收应包括关键面板有数据、样本值正确、空数据显眼、链接保留上下文和权限不扩大。

课堂交付一张四面板的值班看板即可：用户结果、流量、延迟、数据新鲜度。故意注入单位错误、数据缺失或同名跨环境对象，记录发现路径和修订。你能解释这些判断，比堆满几十个面板更能证明理解。

## 查询容量课堂：每个刷新按钮背后都有工作量

假设一张看板二十个面板，每个发两条查询，十位用户同时打开，每五秒刷新一次。忽略缓存和请求合并，平均每秒会产生八十条查询。这只是教学估算，实际取决于插件、查询组合与刷新行为，但足以说明：浏览器多开几页，也能给数据源造成明显压力。

查询成本还取决于扫描时间、匹配序列数量与运算。查一个服务五分钟与查全部租户三十天，即使都只有一条表达式，开销也完全不同。先缩小默认范围、提供分层下钻，再考虑记录规则预计算或其他优化；不要因为看板慢就先给浏览器换机器，也不要一律把数据源超时调到更长。

`$__interval` 是显示分辨率相关的间隔，不等于 Prometheus 实际抓取间隔；`$__rate_interval` 为速率窗口提供建议，需要数据源的抓取配置正确。面板设置的最小步长与数据源抓取间隔也不能随意混淆。窗口太短可能没有足够采样，窗口太长则会平滑短故障。事故分析时固定时间范围和实际展开后的表达式，才能与原始系统公平比较。

先用查询检查器看请求数量、返回点数和耗时，区分等数据、转换计算与浏览器渲染。若原始查询就慢，减少扫描和高基数；若查询很快但渲染卡，检查线条数、表格行数和转换链。扩大 Grafana 副本可能让数据源收到更多并发，因此扩容前必须同时看下游承载力。

## 多实例与恢复：复制容器并不自动复制仪表盘

默认本地 SQLite 数据库适合单实例学习，它保存的是用户、仪表盘、数据源与规则等元数据，不是 Prometheus 的时序数据。生产多实例需按[官方高可用方案](https://grafana.com/docs/grafana/latest/setup-grafana/set-up-for-high-availability/)规划共享元数据数据库、入口和一致配置，并单独处理告警高可用。数据库自身也有备份、恢复与可用性要求，不能仅把单点从容器挪到数据库就宣布全部高可用。

插件版本、加密相关配置和预置文件需要一致。能够读到同一数据库，不代表每个实例都有相同插件或能解密同一凭据。升级前备份元数据与必要配置，在隔离环境演练恢复；升级引起数据库模式迁移时，不能假定直接换回旧镜像就安全。回退方案应按官方支持路径验证，避免旧程序读取不兼容的新结构。

Provisioning 是声明式供给，不是普通文件备份。界面临时编辑与文件中的权威配置可能冲突，后续文件更新会覆盖界面变化。`allowUiUpdates` 是否允许保存，与修改会不会反写源文件是不同问题。需要保存有价值的编辑时，先导出、评审并更新权威文件，再发布，不能靠记忆重做。

数据源的显示名称与 UID 也不同。名称便于人找，UID 是跨仪表盘引用的稳定身份。两个环境名字一样而 UID 不同，导入仍可能失败。反过来把错误环境硬设成相同 UID，会让看板查到不该查的数据。发布核验要包含对象身份、URL、凭据范围和真实样本，而不只对比名称。

## 故障模拟：数值零点二，究竟应该显示多少

前置为一张独立演练看板或纸笔，源数据选本文离线模型的零点二秒，不连接生产。先预测正确展示为零点二秒或二百毫秒。基础步骤是在面板查看原始值，再选与输入匹配的秒单位，让显示规则处理量级；预期显示能表达同一时间长度。

故障注入是把原始零点二直接标为毫秒而不转换。此时看到的零点二毫秒比真实值小一千倍。另一种错误是查询已乘一千，又按秒单位展示，造成反向放大。验证时在原始响应、查询计算、转换后字段和最终展示四层各写一个数，找到首次单位不一致的位置，再只修这一层。

再用比例零点二练百分比：若选择输入范围零到一的百分比单位，表示百分之二十；若选择输入范围零到一百的单位，表示百分之零点二。阈值也应按输入值域设置。标题写“错误率”不能解决值域问题，小数位调多也不能修正单位。让另一人根据说明复算，是简单而有效的验收。

恢复后保留修正前后截图与原始值，确认没有其他字段覆盖规则再次修改显示。结束时删除或重命名自己的错误实验副本，不改共享生产看板；纸面演练无需清理服务。若真实界面与预期不同，检查具体版本的单位选项、字段覆盖及是否启用了计算转换，而不是随意调整数据去迎合图形。

## 告警与权限追问：只读看板为什么仍可能泄露信息

文件夹权限限制的是仪表盘资源，不自动把底层数据源裁成同样范围。变量隐藏、面板隐藏和 SQL 查询里手写筛选都不能当完整授权机制。应按所用 OSS、Enterprise 或 Cloud 能力，在数据源凭据和后端系统限制可读范围，验证未授权用户不能通过另一个查询入口读到其他租户。不同发行版能力不一样，不能只照一个界面截图推断权限模型。

数据链接、注释、查询检查器和导出 JSON 都可能带出内部地址、SQL 或标签。公开作品集使用合成样本，截图前检查变量与注释；服务账号令牌只给必要权限并设置生命周期，不能把个人管理员身份当发布机器人。安装插件同样引入代码与数据访问风险，应核对来源、兼容版本和权限，再在演练环境验证。

面试三分钟回答“看板怎么上线”时，先讲数据口径与样本，接着讲 UID、变量和权限，再讲查询容量、元数据持久化与版本管理，最后讲无数据、错误单位、插件不兼容和回退验收。追问“绿了就不告警吗”，解释颜色只是展示，后台规则有独立查询、评估与无数据策略；追问“恢复旧 JSON 为什么没用”，检查指标合同和数据源身份是否已经改变。

## Grafana 在 AIOps 链路中的位置

```text
Prometheus metrics（Prometheus指标）
Loki logs（Loki日志）
Elasticsearch logs（Elasticsearch日志）
Tempo traces（Tempo链路）
SQL tables（SQL数据表）
        |
        v
Grafana data sources（Grafana数据源）
        |
        v
queries（查询）
        |
        v
panels and dashboards（面板与仪表盘）
        |
        +--> on-call diagnosis（值班诊断）
        +--> SLO review（服务目标复核）
        +--> anomaly validation（异常验证）
        +--> alert tuning（告警调优）
        +--> GitHub learning evidence（GitHub学习证据）
```

Grafana 在 AIOps 中不是“数据生产者”，而是“理解和反馈入口”。

| AIOps 场景 | Grafana 的作用 |
|---|---|
| 值班排障 | 把可用性、错误率、延迟、资源、告警放在一个页面 |
| 告警治理 | 验证告警是否和真实用户影响一致 |
| SLO 复盘 | 展示 SLI、错误预算、趋势 |
| 异常检测 | 对比模型输出和真实指标曲线 |
| 项目展示 | 用 dashboard JSON 和截图证明你搭出了完整观测链路 |

## Grafana 是什么

Grafana 是一个可观测性数据可视化和告警平台。它通常不直接采集指标，而是连接已有数据源并展示查询结果。

一句话公式：

```text
Grafana = data sources + queries + panels + dashboards + alerting + provisioning
```

常见数据源：

| 数据源 | 数据类型 | 常见用途 |
|---|---|---|
| Prometheus | metrics | QPS、错误率、延迟、资源指标 |
| Loki | logs | 日志查询和日志上下文 |
| Elasticsearch / OpenSearch | logs/search | 日志检索、业务事件 |
| Tempo / Jaeger | traces | 链路追踪 |
| MySQL / PostgreSQL | table data | 业务表、发布记录、工单数据 |
| CloudWatch | cloud metrics/logs | 云资源监控 |

Grafana 自己会保存元数据，比如用户、组织、dashboard、数据源配置、告警规则等。它不等于 Prometheus，也不替代日志系统。

## Grafana 解决什么问题

Prometheus 能查指标，但它的 UI 更适合调试。Grafana 解决的是“把数据变成人能快速理解的页面”：

- 把多个查询结果放在同一个 dashboard。
- 用 Time series、Stat、Gauge、Table、Heatmap 等方式展示。
- 给数值设置单位、阈值、颜色和说明。
- 用 variable 让同一个 dashboard 支持选择环境、服务、实例。
- 导出 dashboard JSON，放进 GitHub，形成可复用资产。
- 用 provisioning 把数据源和 dashboard 文件化。
- 在同一平台里管理告警规则和通知。

一个好的 Grafana dashboard 不只是“有图”，而是能让值班人更快做判断。

## 架构和数据流

Grafana 的请求链路可以这样理解：

```text
browser（浏览器）
  |
  v
Grafana frontend（页面前端）
  |
  v
Grafana backend（服务端）
  |
  v
data source plugin（数据源插件）
  |
  v
Prometheus / Loki / Elasticsearch / SQL（指标、日志或数据库查询来源）
  |
  v
query response（查询响应）
  |
  v
data frames（内部数据帧）
  |
  v
transformations（结果转换）
  |
  v
panel visualization（面板可视化）
```

关键点：

| 层 | 作用 |
|---|---|
| Browser | 用户操作 dashboard 和 panel |
| Grafana frontend | 渲染界面、图表、变量选择 |
| Grafana backend | 鉴权、保存配置、代理数据源查询 |
| Data source plugin | 把 Grafana 查询转换为目标系统查询 |
| Data frame | Grafana 内部用于表示查询结果的数据结构 |
| Panel | 把数据 frame 渲染成图表 |

这解释了一个常见现象：Grafana panel 没数据，不一定是 Prometheus 没数据。可能是数据源配置错、查询错、变量错、时间范围错、转换错或 panel 显示设置错。

## 安装与启动

本章固定 [Grafana 12.1.1](https://github.com/grafana/grafana/releases/tag/v12.1.1) 作为隔离课堂版本，便于复现，不表示它是当前最新或适合未经安全评估直接用于生产。本文的多行反斜杠命令按 Bash 编写，Windows PowerShell 可使用下方单行启动命令或按其语法换行。先确认 Docker 可用及示例容器名没有被已有资源占用；各种启动方式择一，不要重复创建同名容器。

### Docker 启动

```bash
docker run --rm --name grafana -p 127.0.0.1:3000:3000 grafana/grafana:12.1.1
```

访问地址写成：

```text
localhost:3000
```

首次登录常见默认账号：

```text
username: admin
password: admin
```

首次登录后 Grafana 会要求修改密码。

### 持久化数据

学习时可以临时启动。想保留 dashboard、数据源和用户配置，就要挂载数据卷：

```bash
docker volume create grafana-data

docker run -d --name grafana \
  -p 127.0.0.1:3000:3000 \
  -v grafana-data:/var/lib/grafana \
  grafana/grafana:12.1.1
```

如果不持久化，容器删除后 Grafana 的本地数据库也会丢。

### 常见目录

容器内常见路径：

| 路径 | 用途 |
|---|---|
| `/var/lib/grafana` | Grafana 数据目录，保存 SQLite 数据库、插件等 |
| `/etc/grafana/grafana.ini` | 主配置文件 |
| `/etc/grafana/provisioning` | provisioning 配置目录 |
| `/var/log/grafana` | 日志目录，容器里通常也输出到 stdout |

## 配置文件和环境变量

Grafana 主配置通常是 `grafana.ini`。Docker 场景也常用环境变量覆盖配置。

常用环境变量：

| 环境变量 | 含义 | 示例 |
|---|---|---|
| `GF_SECURITY_ADMIN_USER` | 初始管理员用户名 | `admin` |
| `GF_SECURITY_ADMIN_PASSWORD` | 初始管理员密码 | `admin123` |
| `GF_SERVER_ROOT_URL` | 外部访问根 URL | `https://grafana.example.com` |
| `GF_AUTH_ANONYMOUS_ENABLED` | 是否允许匿名访问 | `false` |
| `GF_USERS_ALLOW_SIGN_UP` | 是否允许用户注册 | `false` |
| `GF_PLUGINS_PREINSTALL` | 预安装经过批准的插件，课堂无需另外安装 | `grafana-clock-panel` |

读旧文章遇到 `GF_INSTALL_PLUGINS`，先看 [12.1.1 容器入口脚本](https://github.com/grafana/grafana/blob/v12.1.1/packaging/docker/run.sh)，它已经提示该变量弃用。需要插件时再按[容器安装文档](https://grafana.com/docs/grafana/latest/setup-grafana/installation/docker/)核对名称、版本和兼容性。进程启动成功不等于插件已经装好。

示例：

```bash
docker run -d --name grafana \
  -p 127.0.0.1:3000:3000 \
  -e GF_SECURITY_ADMIN_PASSWORD=admin123 \
  -e GF_USERS_ALLOW_SIGN_UP=false \
  grafana/grafana:12.1.1
```

注意：不要把真实生产密码写进公开仓库。学习项目可以用明显的 demo 密码，并在 README 说明仅用于本地实验。

## 核心对象模型

Grafana 初学最重要的是这几个对象：

```text
organization（组织）
  └── folder（文件夹）
      └── dashboard（仪表盘）
          ├── variables（变量）
          ├── panels（面板）
          │   ├── queries（查询）
          │   ├── transformations（数据转换）
          │   ├── field options（字段显示选项）
          │   └── visualization options（可视化选项）
          └── links / annotations（链接与注释）

data source（数据源）
  └── query editor（查询编辑器）

alerting（告警处理）
  ├── alert rule（告警规则）
  ├── contact point（联系点即通知渠道）
  ├── notification policy（通知策略）
  └── silence（静默）
```

下面逐个讲。

## Data Source

Data source 是 Grafana 要查询的数据系统。

连接 Prometheus 时，Grafana 至少需要知道：

- 数据源类型：Prometheus。
- URL：Prometheus 地址。
- 访问方式和认证方式。
- 是否作为默认数据源。

### 容器里的 URL 怎么写

如果 Grafana 和 Prometheus 都在宿主机上，可以填：

```text
http://localhost:9090
```

如果 Grafana 在容器里，Prometheus 在宿主机上，Docker Desktop 常用：

```text
http://host.docker.internal:9090
```

如果 Grafana 和 Prometheus 在同一个 Docker Compose 网络里，Prometheus 服务名叫 `prometheus`，URL 应该填：

```text
http://prometheus:9090
```

重点：Grafana 容器里的 `localhost` 是 Grafana 容器自己，不是 Prometheus 容器，也不是宿主机。

### Save & test 做了什么

点击 Save & test 时，Grafana 会尝试连接数据源并验证基本可用性。

它能证明：

- Grafana 能访问这个 URL。
- 数据源类型基本正确。
- 认证配置基本可用。

它不能证明：

- 你的每条 PromQL 都正确。
- 你的 dashboard 时间范围正确。
- 你的变量查询一定有结果。
- 数据源里一定有你想看的业务指标。

## Prometheus Data Source

Prometheus 数据源的核心是：Grafana 把 panel 里的查询交给 Prometheus HTTP API，再把返回结果画出来。

```text
panel query（面板查询）
  -> Grafana Prometheus data source plugin（Grafana的Prometheus数据源插件）
  -> Prometheus HTTP API（Prometheus的HTTP接口）
  -> time series result（时间序列结果）
  -> Grafana data frame（Grafana内部数据帧）
  -> panel（面板）
```

常用配置项：

| 配置 | 含义 |
|---|---|
| URL | Prometheus 访问地址 |
| Scrape interval | Prometheus 抓取间隔，用于辅助查询步长 |
| Query timeout | 查询超时 |
| HTTP method | GET 或 POST |
| Custom query parameters | 额外查询参数 |
| Exemplars | 是否配置 exemplar 链接 |

Prometheus 查询示例：

```text
up{job="$job"}
```

请求速率：

```text
sum by (job) (rate(http_requests_total{job="$job"}[$__rate_interval]))
```

这里的 `$__rate_interval` 是 Grafana 内置变量，常用于 Prometheus `rate()` 窗口。它会结合 dashboard 时间范围和数据源配置选择合适窗口，比手写固定 `[5m]` 更适合 dashboard。

## Dashboard

Dashboard 是一组 panels 和变量的集合，通常围绕一个系统、服务、业务域或值班场景组织。

好的 dashboard 有明确主题：

- `API 服务健康总览`
- `订单链路 SLO`
- `Kubernetes 节点资源`
- `Prometheus 自监控`
- `告警治理效果`

不好的 dashboard：

- 什么指标都塞进去。
- 没有阅读顺序。
- 面板标题含糊。
- 单位和阈值缺失。
- 没有变量，不能切换环境和服务。
- 只展示资源，不展示用户影响。

## Dashboard JSON

Grafana dashboard 可以导出为 JSON。JSON 是 dashboard as code 的基础。

它通常包含：

| 字段 | 含义 |
|---|---|
| `title` | dashboard 标题 |
| `uid` | dashboard 唯一 ID |
| `panels` | panel 列表 |
| `templating` | variables 配置 |
| `time` | 默认时间范围 |
| `timezone` | 时区 |
| `schemaVersion` | dashboard schema 版本 |
| `version` | dashboard 修改版本 |

学习阶段要做两件事：

1. 在 UI 里创建 dashboard。
2. 导出 JSON，放进 GitHub。

这样别人能看到你不是只截了一张图，而是有可复用的 dashboard 资产。

## Folder

Folder 用来组织 dashboards。

例子：

```text
AIOps Labs（智能运维实验）
  ├── Prometheus Health（指标服务健康视图）
  ├── Demo API Overview（示例接口概览）
  └── Alert Governance（告警治理）
```

生产环境中 folder 还常用于权限管理。学习阶段先用它做分类，避免 dashboard 全堆在根目录。

## Panel

Panel 是 dashboard 中的一个图表或组件。

一个 panel 由几部分组成：

```text
panel（面板）
  ├── data source（数据源）
  ├── query（查询）
  ├── transformations（数据转换）
  ├── visualization type（可视化类型）
  ├── field options（字段显示选项）
  ├── overrides（字段覆盖设置）
  └── thresholds（阈值）
```

常见 panel 类型：

| Panel | 适合展示什么 |
|---|---|
| Time series | 随时间变化的指标，如 QPS、延迟、CPU |
| Stat | 当前单值，如可用实例数、当前错误率 |
| Gauge | 当前值和阈值关系，如 CPU 使用率 |
| Bar gauge | 多实例或多服务横向对比 |
| Table | 多字段明细，如实例状态表 |
| Heatmap | 延迟分布、请求分布密度 |
| Logs | 日志流 |
| Text | 说明、链接、值班提示 |

选择 panel 的原则：

- 看趋势用 Time series。
- 看当前状态用 Stat。
- 看阈值风险用 Gauge。
- 看多对象对比用 Table 或 Bar gauge。
- 看分布用 Heatmap。

## Query

Query 是 panel 背后的查询语句。

Prometheus 数据源使用 PromQL。例子：

```text
up{job="$job"}
```

多查询 panel：

```text
A: sum(rate(http_requests_total{job="$job"}[$__rate_interval]))
B: sum(rate(http_requests_total{job="$job",status=~"5.."}[$__rate_interval]))
```

错误率可以写成：

```text
sum(rate(http_requests_total{job="$job",status=~"5.."}[$__rate_interval]))
/
sum(rate(http_requests_total{job="$job"}[$__rate_interval]))
```

查询写完还要设置：

- Legend。
- Unit。
- Min/max。
- Threshold。
- Display name。

否则数据有了，人也不一定看得懂。

## Field Options

Field options 控制数据如何显示。

常用项：

| 选项 | 作用 | 例子 |
|---|---|---|
| Unit | 单位 | seconds、milliseconds、percent |
| Min / Max | 数值范围 | 0 到 1，0 到 100 |
| Decimals | 小数位 | 错误率保留 2 位 |
| Display name | 字段显示名 | `${__field.labels.instance}`，取该字段的 `instance` 标签值 |
| Color scheme | 颜色规则 | thresholds |
| No value | 无数据时显示 | `No data` |

AIOps dashboard 最常见问题之一是没有单位。比如 `0.23` 到底是秒、毫秒、百分比，还是核心数？如果不设置单位，值班人会误判。

这里的 Display name 和 Prometheus 查询编辑器的 Legend（图例模板）不是同一个输入框：前者使用 `${__field.labels.instance}` 这类字段表达式，后者可用 `{{instance}}`。把一种语法粘到另一种框中，可能只显示原样文字或回退默认名称。先确定字段确实带有 `instance` 标签，再按[官方标准选项的 Display name 说明](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/configure-standard-options/#display-name)填写；重命名不会修改原指标标签或授权范围。

## Thresholds

Thresholds 用颜色表达风险。

例子：错误率 panel。

| 范围 | 颜色 | 含义 |
|---|---|---|
| `< 1%` | green | 正常 |
| `1% ≤ 错误率 < 5%` | yellow | 需要关注 |
| `≥ 5%` | red | 严重 |

[阈值](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/configure-thresholds/)碰到边界就换色。假设原值是零到一的小数，把阈值模式设为 Absolute（按原值比较），底色绿、0.01 黄、0.05 红，显示单位再选零到一的百分比。依次用 0.009、0.01、0.049、0.05 试，应该是绿、黄、黄、红。若查询已乘一百，门槛才用 1 和 5。阈值模式中的百分比与显示单位不是同一个开关。

阈值不是越多越好。阈值要和业务影响或 SLO 对齐，不能只凭感觉写。

## Overrides

Overrides 用来给某些字段单独设置显示规则。

例子：

- 给 `status="500"` 的线设置红色。
- 给某个实例单独显示成虚线。
- 给 P95 和 P99 设置不同 legend。

适合场景：

```text
同一个 panel 里有多条线，但某些线需要特别突出
```

不要滥用 overrides。颜色规则太复杂时，别人很难维护。

## Transformations

Transformation 是 Grafana 对查询结果做二次处理。

数据流：

```text
query result（查询结果）
  -> transformation（数据转换）
  -> panel visualization（面板可视化）
```

常见 transformation：

| Transformation | 用途 |
|---|---|
| Reduce | 把时间序列压缩成最后值、最大值、平均值 |
| Join | 按字段合并多个查询结果 |
| Filter fields | 只保留部分字段 |
| Organize fields | 重命名、排序、隐藏字段 |
| Add field from calculation | 根据字段计算新字段 |
| Labels to fields | 把 labels 转成表格字段 |

AIOps 例子：实例状态表。

查询：

```text
up{job="$job"}
```

用 transformation 把每个 instance 的最后值变成表格：

| instance | status |
|---|---|
| api-1:8000 | 1 |
| api-2:8000 | 0 |

再用 value mapping 把 `1` 显示成 `UP`，`0` 显示成 `DOWN`。

## Variables

Variables 让 dashboard 可以复用。

没有变量时，你可能写死：

```text
up{job="demo-api"}
```

有变量后：

```text
up{job="$job"}
```

用户可以在 dashboard 顶部选择 job。

### Query Variable

Prometheus 常用变量：

```text
label_values(up, job)
```

含义：从 `up` 指标中取所有 `job` label 的值。

`label_values` 是 Grafana 旧版 Classic query（经典查询）的变量语法，新建下拉框优先按后文选择 Label values（标签值），不是能直接贴到 Prometheus 表达式框执行的 PromQL 函数。前文 `{job="$job"}` 按单选编写；开启多选或 All（全部）后，应按数据源插值规则改成 `job=~"${job:regex}"`，并在查询检查器确认展开后的范围，不能把多个值当成一个普通字符串。

实例变量：

```text
label_values(up{job="$job"}, instance)
```

这是 chained variable：`instance` 的候选值依赖当前 `job`。

### Custom Variable

适合固定选项：

```text
dev,staging,prod
```

### Interval Variable

适合选择查询窗口：

```text
1m,5m,15m,1h
```

在 PromQL 中使用：

```text
rate(http_requests_total[$interval])
```

### 内置变量

常用内置变量：

| 变量 | 含义 |
|---|---|
| `$__interval` | Grafana 根据时间范围和图宽计算的分组间隔 |
| `$__rate_interval` | Prometheus rate 推荐窗口 |
| `$__range` | 当前 dashboard 时间范围 |
| `$__from` | 开始时间 |
| `$__to` | 结束时间 |

Prometheus dashboard 里优先使用 `$__rate_interval` 写 `rate()` 窗口。

## Annotations

Annotations 用来在图上标记事件。

例子：

- 发布。
- 配置变更。
- 扩容缩容。
- 故障开始和恢复。
- 告警触发。

排障时，annotation 能回答“指标变化前发生了什么”。

```text
latency spike（延迟突然升高）
    ^
    |
deployment annotation at 10:03（10:03 的发布事件标记）
```

AIOps dashboard 如果能把变更事件叠在指标曲线上，会比单纯曲线有用得多。

## Dashboard Links 和 Panel Links

Links 用来跳转到相关页面。

常见链接：

- 从服务总览跳到实例详情。
- 从错误率 panel 跳到日志查询。
- 从延迟 panel 跳到 tracing 页面。
- 从告警 panel 跳到 runbook 文档。

好的 dashboard 不是信息终点，而是排障入口。

## Provisioning

Provisioning 是用文件自动配置 Grafana。

它解决的问题：

- 手点 UI 难以复现。
- dashboard 改了没人知道。
- 新环境无法快速搭建。
- 配置不能 code review。

常见 provisioning：

| 类型 | 文件内容 |
|---|---|
| data sources | Prometheus、Loki 等数据源 |
| dashboards | dashboard JSON 文件加载路径 |
| alerting | 告警规则、contact point 等 |
| plugins | 给已安装的应用插件提供配置，不负责下载和安装，见[预置配置文档](https://grafana.com/docs/grafana/latest/administration/provisioning/) |

### 数据源 provisioning

`provisioning/datasources/prometheus.yml`：

```yaml
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    uid: lesson-prom
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
```

字段解释：

| 字段 | 含义 |
|---|---|
| `apiVersion` | provisioning 配置版本 |
| `name` | 数据源名称 |
| `uid` | 数据源的稳定标识，供看板和变量引用，和看板自己的编号不是同一个东西 |
| `type` | 数据源类型 |
| `access` | 查询访问方式，常见为 proxy |
| `url` | 数据源地址 |
| `isDefault` | 是否默认数据源 |
| `editable` | UI 中是否可编辑 |

### Dashboard provisioning

`provisioning/dashboards/dashboards.yml`：

```yaml
apiVersion: 1

providers:
  - name: aiops-labs
    type: file
    folder: AIOps Labs
    updateIntervalSeconds: 30
    options:
      path: /var/lib/grafana/dashboards
```

目录：

```text
grafana/
  provisioning/
    datasources/
      prometheus.yml
    dashboards/
      dashboards.yml
  dashboards/
    prometheus-health.json
```

下面是基础实验完成第八步后、停止两只容器前的选修。先确认本轮 `grafana-lesson` 网络和其中名为 `prometheus` 的容器仍在，宿主机 3001 端口与 `grafana-files` 名字未被占用。把刚导出的**副本**放到目录图所示位置，用编辑器检查面板和变量的数据源引用，对应 Prometheus 的数据源 UID 应与上面的 `lesson-prom` 一致。若副本仍要求交互选择数据源，先在实验环境完成绑定，重新导出本地可用版本，不要把未解析的占位符当成真实标识。

站在目录图中 `grafana` 文件夹的上一级，在 Bash 运行这条命令。另开一个临时实例，这样手工创建的原看板仍然可以作对照：

```bash
docker run -d --rm --name grafana-files --network grafana-lesson \
  -p 127.0.0.1:3001:3000 \
  -v "$PWD/grafana/provisioning:/etc/grafana/provisioning:ro" \
  -v "$PWD/grafana/dashboards:/var/lib/grafana/dashboards:ro" \
  grafana/grafana:12.1.1
```

打开 `http://127.0.0.1:3001`，按新实例首次登录步骤进入 AIOps Labs，核对数据源、下拉选项与三块面板。没有文件夹先查挂载目录和读取权限；能看见看板却没数据，查变量与面板各自绑定的标识、网络与查询结果。对照结束，先确认名称和本次启动的容器一致，再用 `docker stop grafana-files` 收掉选修实例。挂载为只读，原始文件仍保留；最后再回基础实验完成清理。

## Grafana Alerting

Grafana Alerting 是 Grafana 的告警管理能力。

核心对象：

| 对象 | 含义 |
|---|---|
| Alert rule | 告警判断规则 |
| Evaluation group | 规则评估分组和频率 |
| Contact point | 通知渠道，如 email、webhook |
| Notification policy | 告警路由策略 |
| Silence | 临时静默 |
| Label | 告警标签，用于路由和分组 |
| Annotation | 给人看的说明 |

告警数据流：

```text
data source query（数据源查询）
  -> alert rule evaluation（告警规则评估）
  -> alert instance（告警实例）
  -> notification policy（通知策略）
  -> contact point（联系点即通知渠道）
```

Grafana 告警和 Prometheus 告警怎么选？

| 场景 | 建议 |
|---|---|
| Prometheus 指标、基础 SRE 告警 | Prometheus alerting rules 或 Grafana Alerting 都可，团队要统一 |
| 多数据源组合告警 | Grafana Alerting 更方便 |
| 已有 Alertmanager 治理链路 | Prometheus + Alertmanager 更常见 |
| 学习 dashboard 告警 | Grafana Alerting 入门直观 |

注意：不要对同一个故障同时配置 Prometheus 告警和 Grafana 告警，除非你明确知道路由和去重方式。否则会制造告警噪音。

## HTTP API

Grafana HTTP API 可以管理 dashboard、data source、folder、user、alerting 等资源。

学习阶段常见用途：

- 导出 dashboard。
- 导入 dashboard。
- 查询数据源。
- 自动化创建 folder。
- CI/CD 发布 dashboard。

示例：查询 health。

```bash
curl localhost:3000/api/health
```

示例：用 API token 查询数据源。

```bash
curl -H "Authorization: Bearer <token>" localhost:3000/api/datasources
```

注意：

- API token 不要提交 Git。
- 对外暴露 Grafana 时要使用 HTTPS 和访问控制。
- 学习项目里可以用本地 API 演示自动化思路。

## 命令 / 配置 / API 字典

### `docker run grafana/grafana`

| 项 | 内容 |
|---|---|
| 作用 | 启动 Grafana 容器 |
| 示例 | `docker run --rm --name grafana -p 127.0.0.1:3000:3000 grafana/grafana:12.1.1` |
| 关键字段 | `-p 127.0.0.1:3000:3000`、镜像名、容器名 |
| AIOps 场景 | 本地启动可视化平台 |
| 常见坑 | 不挂载数据卷时，删除容器会丢 dashboard |

### `GF_SECURITY_ADMIN_PASSWORD`

| 项 | 内容 |
|---|---|
| 作用 | 设置初始管理员密码 |
| 示例 | `-e GF_SECURITY_ADMIN_PASSWORD=admin123` |
| AIOps 场景 | 本地实验环境快速设置登录密码 |
| 常见坑 | 不要把生产密码写进公开配置 |

### Data source URL

| 项 | 内容 |
|---|---|
| 作用 | 告诉 Grafana 去哪里查询数据 |
| 示例 | `http://prometheus:9090`、`http://host.docker.internal:9090` |
| AIOps 场景 | 连接 Prometheus 指标源 |
| 常见坑 | 容器里的 `localhost` 指 Grafana 容器自己 |

### Prometheus query editor

| 项 | 内容 |
|---|---|
| 作用 | 在 panel 中写 PromQL |
| 示例 | `sum(rate(http_requests_total[$__rate_interval]))` |
| AIOps 场景 | 展示 QPS、错误率、延迟 |
| 常见坑 | PromQL 在 Prometheus 里能查到，再搬到 Grafana 中更稳 |

### `$__rate_interval`

| 项 | 内容 |
|---|---|
| 作用 | Grafana 为 Prometheus `rate()` 计算推荐的窗口变量 |
| 示例 | `rate(http_requests_total[$__rate_interval])` |
| AIOps 场景 | 让 dashboard 随时间范围自动调整查询窗口 |
| 常见坑 | 不要在所有 panel 中硬编码 `[1m]`，容易抖或无数据 |

### `label_values`

| 项 | 内容 |
|---|---|
| 作用 | Prometheus 变量查询中获取 label 值 |
| 示例 | Label values，Metric 选 `up`，Label 选 `job`；旧式写法 `label_values(up, job)` |
| AIOps 场景 | 生成 job、instance、service 下拉框 |
| 常见坑 | 变量无值时，检查时间范围和指标是否存在 |

### Dashboard JSON

| 项 | 内容 |
|---|---|
| 作用 | 用 JSON 表示 dashboard |
| 关键字段 | `title`、`uid`、`panels`、`templating`、`time` |
| AIOps 场景 | 把 dashboard 放进 GitHub，复用和审计 |
| 常见坑 | 导入不同环境时 data source UID 可能不匹配 |

### Provisioning data source YAML

| 项 | 内容 |
|---|---|
| 作用 | Grafana 启动时自动加载数据源 |
| 路径 | `/etc/grafana/provisioning/datasources/*.yml` |
| AIOps 场景 | 实验环境一键复现 |
| 常见坑 | YAML 缩进错误或 URL 写错会导致数据源不可用 |

### Provisioning dashboard YAML

| 项 | 内容 |
|---|---|
| 作用 | Grafana 启动时自动从文件加载 dashboard |
| 路径 | `/etc/grafana/provisioning/dashboards/*.yml` |
| AIOps 场景 | dashboard as code |
| 常见坑 | provider path 要和容器内挂载路径一致 |

### `/api/health`

| 项 | 内容 |
|---|---|
| 作用 | 检查 Grafana API 是否可用 |
| 示例 | `curl localhost:3000/api/health` |
| AIOps 场景 | 自动化脚本确认 Grafana 已启动 |
| 常见坑 | Grafana 启动中时可能暂时不可用 |

### `/api/datasources`

| 项 | 内容 |
|---|---|
| 作用 | 查询 Grafana 数据源列表 |
| 示例 | `curl -H "Authorization: Bearer <token>" localhost:3000/api/datasources` |
| AIOps 场景 | 自动化检查数据源是否存在 |
| 常见坑 | 需要认证 token；不要泄露 token |

## AIOps dashboard 设计方法

一个值班 dashboard 应该按排障问题组织，而不是按工具堆图。

推荐四层：

```text
1. user impact（用户影响）
   availability（可用性）, error rate（错误率）, latency（延迟）
2. traffic（流量）
   QPS（每秒请求数）, request distribution（请求分布）, status code（状态码）
3. service internals（服务内部）
   instance up（实例采集状态）, queue（队列）, dependency error（依赖错误）
4. resources and changes（资源与变更）
   CPU（处理器）, memory（内存）, disk（磁盘）, deployment annotation（发布标记）
```

### 第一层：用户影响

优先放：

- 可用性。
- 错误率。
- P95/P99 延迟。
- 成功请求量。

原因：值班第一问不是“CPU 高不高”，而是“用户有没有受影响”。

### 第二层：流量

放：

- QPS。
- 请求状态码分布。
- Top endpoints。
- 入站/出站流量。

流量变化常常解释资源变化。CPU 高如果伴随 QPS 翻倍，含义和 CPU 高但 QPS 不变完全不同。

### 第三层：服务内部

放：

- 实例 UP/DOWN。
- 队列长度。
- 线程池。
- 依赖调用失败率。
- 缓存命中率。

这些指标帮助定位“服务内部哪里出问题”。

### 第四层：资源和变更

放：

- CPU。
- 内存。
- 磁盘。
- 网络。
- 发布 annotation。
- 配置变更 annotation。

资源指标是诊断证据，不应该永远占据 dashboard 最上方。

## 入门实验：Prometheus 健康 Dashboard

### 实验目标

最终你应该能做到：

- 启动 Grafana。
- 连接 Prometheus 数据源。
- 创建 dashboard。
- 添加 `Target Up`、`Scrape Duration`、`Samples Scraped` 三块面板。
- 创建 job 变量。
- 导出 dashboard JSON。
- 可选：用 provisioning 自动加载数据源和 dashboard。

### 第 1 步：启动 Prometheus

这个自监控实验使用 Prometheus 镜像自带配置，无需假装已经挂载自己的 `prometheus.yml`。先创建本轮专用网络，两容器通过服务名通信；浏览器入口只绑定本机。确认 `grafana-lesson`、`prometheus` 与 `grafana` 不属于已有资源，名称冲突应改本节全套名称，不删除未知容器。

```bash
docker network create grafana-lesson
docker run -d --rm --name prometheus --network grafana-lesson -p 127.0.0.1:9090:9090 prom/prometheus:v3.5.0
```

确认：

```text
localhost:9090/targets
```

### 第 2 步：启动 Grafana

```bash
docker run -d --rm --name grafana --network grafana-lesson -p 127.0.0.1:3000:3000 grafana/grafana:12.1.1
```

打开：

```text
localhost:3000
```

### 第 3 步：添加 Prometheus 数据源

进入 Connections 或 Data sources，选择 Prometheus。

按本节专用网络启动时，数据源 URL 使用 `http://prometheus:9090`。不要使用本机地址，也不需要绕到宿主机。如果采用其他章节的宿主机部署，Docker Desktop 常见访问方式如下，但需单独验证宿主机服务的监听范围：

```text
http://host.docker.internal:9090
```

如果 Grafana 和 Prometheus 在同一个 Compose 网络里，URL：

```text
http://prometheus:9090
```

点击 Save & test。

### 第 4 步：创建 job 变量

Dashboard settings 中添加变量：

| 字段 | 值 |
|---|---|
| Name | `job` |
| Type | Query |
| Data source | Prometheus |
| Query type | Label values（列出某个标签的所有可选值） |
| Metric | `up`（只从采集是否成功这项指标取值） |
| Label | `job`（采集任务名） |
| Multi-value | 本实验关闭；进阶启用后改用正则匹配 |
| Include All | 本实验关闭 |

先看变量预览是否出现自监控任务，再保存。变量可用后，dashboard 顶部会出现 job 下拉框。老看板中的 `label_values(up, job)` 是 [Classic query 旧式变量语法](https://grafana.com/docs/grafana/latest/datasources/prometheus/template-variables/)，不要把它直接贴进 Prometheus 查询框。

### 第 5 步：创建 Target Up 面板

Panel 类型：Stat 或 Time series。

Query：

```text
up{job="$job"}
```

设置：

| 项 | 值 |
|---|---|
| Title | `Target Up` |
| Unit | none |
| Threshold | 0 red，1 green |
| Legend | `{{instance}}` |

### 第 6 步：创建 Scrape Duration 面板

Query：

```text
scrape_duration_seconds{job="$job"}
```

设置：

| 项 | 值 |
|---|---|
| Panel | Time series |
| Unit | seconds |
| Legend | `{{instance}}` |

这个面板能看 Prometheus 抓取某 target 花了多久。

### 第 7 步：创建 Samples Scraped 面板

Query：

```text
scrape_samples_scraped{job="$job"}
```

设置：

| 项 | 值 |
|---|---|
| Panel | Time series |
| Unit | short |
| Legend | `{{instance}}` |

如果某个 target 样本数突然暴涨，可能是指标数量变多或高基数风险。

### 第 8 步：保存并导出 JSON

Dashboard 标题：

```text
AIOps Demo - Prometheus Health
```

导出 JSON，保存到：

```text
labs/grafana/dashboards/prometheus-health.json
```

### 第 9 步：写 README

下面是记录结构示意。命令描述本实验的创建步骤，不要在已有同名资源时重复执行；实验时间、实际结果与导出文件位置由你填写。

README 至少记录：

```markdown
# Grafana 与 Prometheus 健康看板

## 创建实验网络并启动 Prometheus

docker network create grafana-lesson
docker run -d --rm --name prometheus --network grafana-lesson -p 127.0.0.1:9090:9090 prom/prometheus:v3.5.0

## 启动 Grafana

docker run -d --rm --name grafana --network grafana-lesson -p 127.0.0.1:3000:3000 grafana/grafana:12.1.1

## 配置数据源

Prometheus URL: http://prometheus:9090

## 导入看板

导入自己上一步导出的 prometheus-health.json，并验证数据源绑定。

## 清理本轮资源

docker stop grafana prometheus
docker network rm grafana-lesson
```

### 第 10 步：基础验收与清理

预期 `up` 自监控样本为一，抓取耗时为非负秒值，抓取样本数随版本不同而不同；这证明 Prometheus 自监控可读，不证明订单业务健康。保存导出 JSON 后，从[导入面板](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/import-dashboards/)上传自己的文件。若在同一实例中演练，先换成未使用的新名称与新看板 UID，出现替换原件提示就取消，确认数据源仍绑定到本课的 Prometheus，再保存。分别打开两个地址，核对原件未被改写、新看板的变量单选和三块面板。无数据先查自监控 Targets、同网络连接、当前时间和变量展开。

确认两容器确实由本轮创建，再执行 `docker stop grafana prometheus`，因为带 `--rm` 会移除停止的临时容器；最后执行 `docker network rm grafana-lesson` 移除已不被使用的本轮网络。停止前未导出的临时仪表盘会丢失，所以先保存学习证据。不要附带删除其他数据卷或使用全局清理命令。

## 常见故障排查

### Save & test 失败

常见原因：

- Prometheus 没启动。
- URL 写错。
- 容器里写了错误的 `localhost`。
- 从宿主机访问容器时，核对端口发布与监听地址；同一专用网络内用服务名访问容器端口，不要求把它发布到宿主机。
- Grafana 和 Prometheus 不在同一个 Docker 网络。
- Prometheus 被认证、代理或防火墙拦住。

检查：

```bash
docker ps
docker logs grafana
docker logs prometheus
```

如果使用 Compose，进入 Grafana 容器测试：

```bash
docker compose exec grafana wget -qO- http://prometheus:9090/-/ready
```

### Panel 没有数据

排查顺序：

1. Prometheus 自己的 UI 里能不能查到同一条 PromQL。
2. Grafana panel 选的数据源是否正确。
3. dashboard 时间范围是不是太短或太靠前。
4. 变量是否过滤掉了数据。
5. label 值是否匹配。
6. transformation 是否把字段过滤掉了。
7. panel 是否设置了错误单位、阈值或 reduce。

### 变量没有值

检查：

- 变量查询语句是否能在数据源中返回结果。
- 时间范围内是否有该指标。
- 变量是否依赖另一个变量，而上游变量为空。
- 是否启用了 Multi-value 或 Include All 后，查询写法没有适配。

### Dashboard 导入后数据源丢失

常见原因：

- dashboard JSON 里引用了旧环境的数据源 UID。
- 新环境数据源名字相同但 UID 不同。
- 导入时没有选择正确数据源。

处理：

- 导入时映射数据源。
- 用 provisioning 固定数据源 UID。
- 在 JSON 中避免绑定不可移植的环境细节。

### 图表能看但不好用

常见问题：

- 没有单位。
- 没有阈值。
- Legend 不清楚。
- 面板太多。
- 第一屏看不到用户影响。
- 查询窗口硬编码导致切换时间范围后失真。
- 颜色太随意，红色不一定代表危险。

改进：

- 给延迟设置 seconds 或 milliseconds。
- 给错误率设置 percent。
- Legend 用 `{{service}}`、`{{instance}}`、`{{status}}`。
- 首页控制在 6 到 10 个关键 panel。
- `rate()` 优先用 `$__rate_interval`。

### Grafana 容器重建后 dashboard 没了

原因：

- 没有挂载 `/var/lib/grafana`。
- 没有导出 dashboard JSON。
- 没有使用 provisioning。

处理：

- 学习环境：导出 JSON。
- 持久环境：挂载 volume。
- 可复现环境：使用 provisioning。

## 典型故障排查表

| 现象 | 常见原因 | 检查入口 | 处理方向 |
|---|---|---|---|
| 访问不了 Grafana | 容器没启动、端口没映射 | `docker ps`、`docker logs grafana` | 启动容器，确认 `-p 127.0.0.1:3000:3000` |
| 登录失败 | 密码改过、数据卷保留旧密码 | Grafana 日志、环境变量 | 使用正确密码，必要时重置 admin 密码 |
| 数据源 Save & test 失败 | URL、网络、认证错误 | Data source 页面、Grafana 日志 | 修 URL、网络、token |
| Panel 无数据 | PromQL、时间范围、变量、数据源错误 | Explore、Panel query inspector | 先在 Prometheus 验证查询 |
| 变量为空 | 指标不存在、label 错、时间范围无数据 | Variables preview | 修变量查询 |
| 导入 dashboard 后报数据源错误 | datasource UID 不匹配 | Dashboard settings、JSON | 重新映射或 provisioning 固定 UID |
| 图表数值看不懂 | 单位和 legend 缺失 | Panel options | 设置 unit、legend、description |
| 告警重复 | Grafana 和 Prometheus 同时告警 | Alerting 页面、Alertmanager | 统一告警来源或去重 |
| dashboard 丢失 | 容器无持久化 | Docker volume、导出文件 | 使用 volume 或 provisioning |

## AIOps dashboard 示例布局

一个 demo API dashboard 可以这样排：

```text
Row 1: User impact（第一行：用户影响）
  [Availability 可用性] [Error Rate 错误率] [P95 Latency 延迟分位] [Request Rate 请求速率]

Row 2: Service health（第二行：服务健康）
  [Instance Up Table 实例采集状态] [Status Code Rate 状态码速率] [Top Slow Endpoints 慢接口]

Row 3: Resources（第三行：资源）
  [CPU 处理器] [Memory 内存] [Network 网络] [Disk 磁盘]

Row 4: Context（第四行：排障上下文）
  [Deploy Annotations 发布标记] [Recent Alerts 近期告警] [Runbook Links 操作手册]
```

每个 panel 都要能回答一个明确问题：

| Panel | 回答的问题 |
|---|---|
| Availability | 服务现在是否可用 |
| Error Rate | 用户请求失败比例是否异常 |
| P95 Latency | 大多数用户是否变慢 |
| Request Rate | 是否流量突增或突降 |
| Instance Up Table | 哪个实例不可抓取 |
| Status Code Rate | 哪类错误在增加 |
| Deploy Annotations | 指标变化前是否有变更 |

## 学习路线

### 第 1 阶段：跑起来

- Docker 启动 Grafana。
- 登录 UI。
- 理解数据目录和持久化。

学习证据：Grafana 登录截图和启动命令。

### 第 2 阶段：连数据源

- 添加 Prometheus data source。
- 理解容器网络 URL。
- Save & test。

学习证据：Prometheus data source 配置截图。

### 第 3 阶段：做 dashboard

- 创建 dashboard。
- 添加 Time series、Stat、Table。
- 设置 unit、legend、threshold。

学习证据：`prometheus-health.json`。

### 第 4 阶段：做变量和转换

- job 变量。
- instance 变量。
- `$__rate_interval`。
- Reduce、Organize fields、Labels to fields。

学习证据：一个支持选择 job/instance 的 dashboard。

### 第 5 阶段：文件化

- 导出 JSON。
- provisioning data source。
- provisioning dashboard。
- README 记录运行方式。

学习证据：`grafana/provisioning` 和 `grafana/dashboards` 目录。

### 第 6 阶段：进入 AIOps

- 设计用户影响优先的值班 dashboard。
- 加 annotation 和 runbook link。
- 验证告警是否有效。
- 用 dashboard 对比异常检测结果。

学习证据：一篇 dashboard 设计说明和排障截图。

## 小白可能会问

### Grafana 自己存不存指标？

通常不存指标。Grafana 保存 dashboard、数据源、用户和告警等元数据。指标一般存在 Prometheus、Mimir、InfluxDB 等系统里。

### 有了 Prometheus 页面，为什么还要 Grafana？

Prometheus UI 适合调试 PromQL 和看 target。Grafana 适合把多个指标组织成值班视图，设置单位、阈值、变量、链接和 annotations。

### Dashboard 是不是越多越好？

不是。太多 dashboard 会让值班人找不到入口。更好的方式是少量核心总览，加按服务、实例、资源、日志的下钻页面。

### 做 AIOps 项目时，什么截图最能证明能力？

不是一堆 CPU 曲线，而是一个能说明排障思路的 dashboard：第一屏有可用性、错误率、延迟、QPS；下方有实例状态、资源、变更 annotation；旁边有 dashboard JSON 和运行说明。

### Grafana Alerting 和 Prometheus Alerting 怎么选？

学习阶段可以都了解。生产中要统一治理链路。如果团队已经用 Prometheus + Alertmanager，就不要在 Grafana 里重复发同类告警。Grafana 更适合跨数据源或和 dashboard 紧密结合的告警管理。

## 面试怎么讲

Grafana 主要负责可观测性数据展示和告警管理。它通常不直接采集指标，而是通过 data source 连接 Prometheus、Loki、Elasticsearch 等系统，把查询结果转成 panel 和 dashboard。设计 AIOps 值班视图时，我会先放用户影响指标，比如可用性、错误率、P95 延迟和 QPS，再放实例状态、资源指标和变更 annotation。排障 Grafana 时，我会按数据源连接、PromQL 查询、时间范围、变量、transformation、panel 显示设置这个顺序检查。为了让 dashboard 可复现，我会导出 JSON，并用 provisioning 文件化配置数据源和 dashboard。

## 面试题

1. Grafana 主要解决什么问题？
2. Grafana 和 Prometheus 的边界是什么？
3. Grafana 自己保存哪些数据？不保存哪些数据？
4. Data source、dashboard、panel、query、variable 分别是什么？
5. Grafana 查询 Prometheus 的数据流是什么？
6. 为什么 Grafana 容器里不能随便写 `localhost:9090`？
7. `Time series`、`Stat`、`Gauge`、`Table` 分别适合什么场景？
8. Field options 里的 unit、legend、threshold 为什么重要？
9. `$__rate_interval` 解决什么问题？
10. Query variable 和 custom variable 有什么区别？
11. Transformation 解决什么问题？
12. Dashboard JSON 为什么要提交到 GitHub？
13. Provisioning 解决什么问题？
14. Grafana Alerting 和 Prometheus Alerting 怎么取舍？
15. Panel 没有数据你会怎么排查？
16. Data source Save & test 失败怎么查？
17. Dashboard 导入后数据源丢失是什么原因？
18. 一个 AIOps 值班 dashboard 第一屏应该放什么？
19. 为什么只展示 CPU 和内存不是好的 dashboard？
20. 如何把 Grafana 用作 AIOps 项目展示证据？

## 学习检查清单

- [ ] 我能解释 Grafana 和 Prometheus 的区别。
- [ ] 我能启动 Grafana 并登录。
- [ ] 我能说明 Grafana 数据目录为什么要持久化。
- [ ] 我能添加 Prometheus data source。
- [ ] 我能解释容器中 `localhost` 的含义。
- [ ] 我能创建 dashboard 和 panel。
- [ ] 我能选择合适的 visualization 类型。
- [ ] 我能写 `up{job="$job"}` 这类变量化查询。
- [ ] 我能使用 `$__rate_interval`。
- [ ] 我能设置 unit、legend、threshold。
- [ ] 我能创建 query variable。
- [ ] 我能使用 transformation 做简单表格整理。
- [ ] 我能导出 dashboard JSON。
- [ ] 我能写 data source provisioning。
- [ ] 我能写 dashboard provisioning。
- [ ] 我能说明 Grafana Alerting 的核心对象。
- [ ] 我能排查 Save & test 失败、panel 无数据、变量为空、dashboard 丢失。
- [ ] 我能设计一个以用户影响为第一层的 AIOps dashboard。

## 老师批改：你拿到的“原始数据”可能已经被加工

同学做单位故障实验时说：“检查器 Data 里是二百，所以 Prometheus 返回的就是二百。”先停一下，这个结论少了一个前提：Data 展示的究竟是哪一层？查询结果可能已经经过 Transformation（转换）和格式化。把加工后的数再当源数据，你会在错误位置修复，甚至把正确数据二次乘一千。

只在自己的实验面板副本上做以下对照，保持原看板不动。用前面已经连通的 Prometheus 数据源，把查询临时改成 `vector(0.2)`，即构造一个值为零点二的教学样本；单位先选秒，不加转换。保存查询响应和最终显示。预期原值是 `0.2`，显示可能自动选择 `200 ms`，但表达的是同一时长，并不是存储的样本被改写。没有真实 Grafana 环境时可画这两层数值，注明纸面推演。

再在副本里增加“Add field from calculation（用字段计算新字段）”转换，选择 Binary operation（二元运算），用数值字段乘以 `1000`，只显示计算后的结果并设置毫秒单位。此时源查询仍是零点二，转换结果是二百，最终仍应表示二百毫秒。操作前先确认选择的是数值字段而不是时间戳。查看检查器的转换和格式化选项，记录自己观察的是变换前还是变换后；若当前版本没有对应开关，暂时禁用本副本的转换，并对照 Query 响应或同一表达式在 Prometheus 的结果，不假定所有版本的按钮完全一样。

故意把已乘一千的二百再标成秒，老师要你说明为什么会放大一千倍、该在哪层修正。合格答案是拿出源值、转换公式、单位设置三项证据后，只修正造成重复换算的设置；不是凭“看起来更合理”把数值改回去。修好后，两个正确面板都表达零点二秒，但它们内部字段的数值可以不同。这个反例能帮助你理解“数值相同”和“物理量相同”不是一回事。

复测时再看 Display name：查询 Legend 填 `{{instance}}` 的技巧，不能不加区分地搬到字段显示名；本题 `vector(0.2)` 没有实例标签，因此即使用正确字段语法也不应凭空生成一个实例。用带标签的真实自监控查询再练命名，保留原标签作为证据。结束后删除自己的演练副本或恢复原查询与转换，不修改共享看板，也不清理底层指标。

老师会把“只交一张正确颜色截图”判为证据不足。应交两种正确换算、一个重复换算反例、三层数值对照及恢复记录。答错时回到“Field Options”“Transformations”和“单位和聚合会改变你看到的故事”，再解释为什么面板导出的 CSV 也需要注明转换状态。这些证据能支持面试中的排障判断，但不能代替真实权限、性能和告警投递验收。

## 独立通关：这张绿色面板有没有说错话

请保留自己的导出 JSON 和原始查询响应，用下面五项检验是否能独立判断，而不是照着界面位置重复点击。

1. **基础复现**：从空白实验看板创建本文三个自监控面板，选择一个 job，导出后再导入另一张看板。判据是数据源 UID 绑定正确，`up` 为 1、耗时为非负秒值、样本数有数据，并能说明这三个值尚未证明业务请求成功。
2. **改变条件**：把 job 变量改成多选与 All，先预测原来的 `job="$job"` 在多值时为何可能无匹配，再改成 `job=~"${job:regex}"`，保存查询检查器中的展开表达式。判据是解释单值等号与正则匹配的差异，并确认实际查询范围没有越过预期环境；只出现更多曲线不算正确。
3. **故障证据**：复制一张自己的面板，把一个已知秒值按毫秒标记，记录原始响应、字段转换和最终展示三个数，再恢复正确单位。判据是定位首次出现一千倍误差的层，修复后同一时间长度一致。另用本文离线缺失值模型解释 `null` 为什么不能直接补成零；实际 Grafana 未运行时要把两类证据分开标注。
4. **设计取舍**：手算 20 面板、每面板 2 查询、10 用户、每 5 秒刷新的无缓存请求率，并给出减少扫描范围与降低刷新频率的不同代价。忽略缓存、合并、隐藏面板和重试的理想基线为每秒 80 次查询，不是实际下界或上界；真实请求数需再由检查器观察。答案还要说明变量筛选为什么不能充当租户授权，以及共享数据库为何不能替代插件和配置一致性。
5. **口述追问**：三分钟解释“Save & test 成功但面板空、面板绿色但业务故障、导入 JSON 成功但数据源错误”三种现象的不同证据路径。判据是按原始响应、时间与变量、转换与显示、数据源身份分层回答，并说出后台告警不能由面板颜色证明。

上述任务没有真实界面记录时标注待验证，不能用一张离线图代替 UID、权限或告警链路的实际验收。结束后仅停止本课两个容器，保留导出文件，再移除本课专用网络。

## 学习证据

学完这篇后，建议提交这些内容到 GitHub：

- `labs/grafana/dashboards/prometheus-health.json`
- `labs/grafana/provisioning/datasources/prometheus.yml`
- `labs/grafana/provisioning/dashboards/dashboards.yml`
- 一张 Grafana dashboard 截图。
- 一张 Prometheus data source Save & test 成功截图。
- 一篇笔记：`一个好的 AIOps dashboard 应该如何分层.md`
- 一篇排障记录：`Grafana 容器里为什么访问不到 localhost:9090.md`
- README：写清 Grafana、Prometheus 启动命令、数据源 URL、dashboard 导入方式。

用独立通关任务留下的预测、查询响应和修复记录评估理解程度；读完文章、点出页面或满足字数目标，都不能单独证明已经掌握生产排障。
