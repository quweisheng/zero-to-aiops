# 技术栈拆分进度

目标：每个技术栈一个阅读入口，以老师带学生完成真实学习任务的方式，讲清概念、机制、实验、排障、生产取舍和面试表达。允许重组文章，不把固定标题或字数当成掌握证明。

## 2026-12-15 第九批：从第一张交班单到自己写盘点程序

第一次接触电脑运维，可以分三段走。每次只带走一个能向同学展示的结果。

1. **写下别人能找到的说明。** 在 [Markdown 借伞处](./foundation/markdown.md#workshop)找回交班单里的“待擦干”，去 [GitHub 自然馆](./foundation/github.md#workshop)合并两个人对同一份通知的修改，再到 [VitePress 小岛观测簿](./foundation/vitepress.md#workshop)让旧书签仍能指向正确的步骤。
2. **看懂机器给出的证据。** 在 [Shell 与 PowerShell 回收站](./foundation/shell-powershell.md#workshop)核算缺少的箱子，去 [systemd 广播站](./foundation/systemd.md#workshop)找出播错节目的原因，最后沿[网络取票路径](./foundation/networking.md#workshop)分清“已经出票”和“手机收到了整张票”。
3. **把你的判断写成程序。** 在 [Go 仓库盘点](./foundation/golang.md#workshop)学会让程序分开记录“确认无货”和“还没有查到”。让多名盘点员同时开工时，试着证明没有漏单。

七门均有独立答辩，均为**作者自评，未交叉审校**。同步修复了部分旧表格中命令被竖线截断的问题。实测环境和未验证范围见[逐门记录](./clinic-review.md)，篇幅见[教学覆盖表](./teaching-coverage.md)。

## 2026-12-15 第八批：第一次接班，从哪里开始

不需要集群或云账号。先打开 [Runbook 图书馆值班卡](./sre-aiops/runbook.md#workshop)，把两处入口的活动时间写在纸上。若能说清“没有去看”和“看见空白”有什么区别，再去做这四道选择：

- [告警治理](./sre-aiops/alert-governance.md#workshop)：六张单子怎么分组，才不会漏掉另一个校区？
- [RCA 根因分析](./sre-aiops/rca.md#workshop)：剧场贴错七张节目单，怎样证明是哪一次查询带来了错误？
- [AIOps 闭环](./sre-aiops/aiops-loop.md#workshop)：字幕延迟，助手报已扩容，什么证据能让值班员相信字幕已经追上？
- [变更管理](./sre-aiops/change-management.md#workshop)：琴房开始接受半小时预约，哪一张新订单会让旧版无法直接接手？

每门都有可独立完成的长答辩。五门均为**作者自评，未交叉审校**。本地实验、刻意改坏的对照与未验证边界见[逐门记录](./clinic-review.md)，篇幅差额另见[教学覆盖表](./teaching-coverage.md)。

## 2026-12-15 第七批：同一份证据能证明什么

第一次值班，建议先去[美术馆](./sre-aiops/incident-response.md#workshop)接一通电话。用手边的纸写下当前影响、下一步和下一次联系时间，再对照现场更新与交班卡。另三门从不同位置追查证据：

- [Elasticsearch 快递柜](./observability/elasticsearch.md#workshop)：四份维修单看似都交出去了，为什么搜索、逐号查询和分页导出不同？按返回项核对，再练跨分片排行和并发改派。
- [Zabbix 打印室](./observability/zabbix.md#workshop)：先在本机开两个窗口，让一个程序问、一个程序答。再分别验证文件有没有变、盘点有没有推进、谁收到了通知。
- [SLI / SLO / SLA 公开课](./sre-aiops/sli-slo-sla.md#workshop)：按七张入场券对账。用不同截止时刻复算、验证告警规则，再亲手做一次播放器发布评审。

四门都有独立的案例答辩，由同一作者撰写、复测与自评，**未交叉审校**。哪些是本机实测、哪些是纸面推演，见[逐篇复核记录](./clinic-review.md)。字数与仍需扩写的文章见[教学覆盖表](./teaching-coverage.md)。

## 2026-12-15 第六批：两次看上去成功的查询

先在 [Loki 旧书修复室](./observability/loki.md#workshop)把同一时刻的四张纸放在一起，试着按两张一页导出。接着到 [VictoriaMetrics 轮渡站](./observability/victoriametrics.md#workshop)给二十四个码头逐个点名。两次都能拿到数字，第一次要证明翻页没跳过谁，第二次要证明少一台存储仍能取回每个码头的材料。两门各有单独的项目答辩，分别是二十问、十二轮，不重复计入模拟面试合辑。

本轮由一位作者独立修订和复测，**未交叉审校**。打开[讲义与勘误复核记录](./clinic-review.md)区分实机、纸笔与未运行项目。原教材的历史记录只对应当时的底稿；网页与搜索使用勘误后的内容。

## 2026-12-14 第五批长项目：一份结论要过哪些检查

第一次接触模型，可以从展厅的三张纸片开始。偏运维的同学可以从公交站牌开始。每个项目只先做一件事：**写出哪条新证据会让你改变判断**。再到[项目清单](./README.md#选一个你能从头做完的项目)右栏练习答辩，请同伴只改变一个条件，看你的解释是否仍然成立。

| 先学哪一门 | 先试着回答 | 最后用什么证明 |
|---|---|---|
| [机器学习](./data-ai/machine-learning.md#workshop) | 十格空间放不下三张图，怎么让观众少等？ | 画出能装下的组合，分开比较点击预测和实际节省时间 |
| [TensorFlow](./data-ai/tensorflow.md#workshop) | 两件包裹经过相同站点，为什么只有一件可疑？ | 在新进程重读模型，再故意错配词表，用相同输入查出八条结果翻转 |
| [Kubeflow](./cloud-native/kubeflow.md#workshop) | 上下游都能跑，谁能发现拿错了月份？ | 对照两份均可编译的图，核对输入来源、跨进程移交和修订记录 |
| [大模型接口](./data-ai/llm-openai.md#workshop) | 一段答复写着“画面已恢复”，可以通知家长吗？ | 复现断流、迟到和撤回，换成天文馆字幕后，先让旧规则判错再修 |
| [Prometheus](./observability/prometheus.md#workshop) | 抓取成功，为什么乘客还在等已经开走的车？ | 对照采集时间和业务回执，区分缺项、整次失败、恢复及误报 |
| [OpenTelemetry](./observability/opentelemetry.md#workshop) | 并发收件时，两条记录为什么都指向同一张单？ | 交换两馆的交接信封，核对父子、链接和业务名单，说明总数为何发现不了它 |
| [Grafana](./observability/grafana.md#workshop) | 开票前的绿色零，是账平了还是显示错了？ | 从六行记录重算，核对选厅、计算方向、显示和数据源绑定 |
| [Alertmanager](./observability/alertmanager.md#workshop) | 一台恢复，另一台还在响，怎么会收到恢复通知？ | 并排读领班和视频组的两份回调，检查截断、抑制、静默和重复投递 |

[复核记录](./clinic-review.md)区分了直接运行与模拟推算。实际做过的是本地计算、编译、开发包和隔离的本机服务实验。大模型回信由程序模拟；集群切换、容量压测、真实值班渠道及线上付费模型没有借用这些结果作验收。

## 2026-12-14 第四批长项目：从模型算出答案，到用户拿到正确结果

如果还没写过代码，可以先看这八道题里的纸笔部分。想准备智能运维面试，可以先在[项目清单](./README.md#选一个你能从头做完的项目)右栏挑一个追问，试着用自己的话作答，再从左栏做一次能推翻自己第一反应的实验。

| 课程 | 第一次容易看漏的条件 | 复盘时请拿出这份证据 |
|---|---|---|
| [scikit-learn](./data-ai/scikit-learn.md#workshop) | 交卷时间不等于知道答案的时间，平均预留正常也会发错单 | 三场练习与封卷成绩分开交，解释为什么倒序回单会让六十单中按时数从五十二降到四十五 |
| [PyTorch](./data-ai/pytorch.md#workshop) | 各本日报的有效项不一样多，不能一律平分权重 | 枚举八种分法，重算梯度，再用恢复后的下一步发现遗漏的训练状态 |
| [FastAPI](./data-ai/fastapi.md#workshop) | 两位编辑都收到了成功答复，可能仍然覆盖了彼此的变更 | 保存两次提交与最终校样，再给旧版一次冲突回执，重新读取并核对新版 |
| [Ollama](./data-ai/ollama.md#workshop) | 收到向量后还得知道用什么方案生成、属于哪张卡 | 复现自助借书机错答，检查异常向量、聊天回包和新旧方案混用 |
| [向量数据库](./data-ai/vector-database.md#workshop) | 返回三项只说明数量够，符合条件的第一名可能没进搜索范围 | 用全量排序点名，比较开箱、过滤、重排和修订单到达顺序 |
| [RAG](./data-ai/rag.md#workshop) | 同一句可能出现两次，原来有效的规定今天也可能已撤回 | 从两条稿件要求追到两份原文的具体位置，改动原文与访问范围后再验一次 |
| [Dify](./data-ai/dify.md#workshop) | 少一个结果会打乱对应关系，检索候选变少也可能让草稿投错馆 | 比较四张求助的处置结果，拆开模型请求错误、南馆抽查和人工积压三个分母 |
| [LangGraph](./data-ai/langgraph.md#workshop) | 程序还在等待确认时，试制室可能已经接件 | 从磁盘找回两份独立校对，再对照普通提交和凭操作编号防重的两本收件簿 |

每份[复核记录](./clinic-review.md)都标出验证范围。比如 PyTorch 的计算在本地处理器上运行，字幕校对用本地进度库；借书机与打印服务台模拟的是接口和流程中的错误。它们不代表真实显卡集群、在线模型、生产权限或峰值负载已经通过验收。

## 2026-12-14 第三批长项目：结果看起来对，拿什么证明

在[项目清单](./README.md#选一个你能从头做完的项目)里，左边跟老师操作，右边进长答辩。下面八门不必按顺序读。只有纸笔也可以先做第一轮预测，第二轮再拿程序输出找第一处差异。

| 课程 | 容易漏掉的前提 | 可以交给同学复核的结果 |
|---|---|---|
| [Git](./foundation/git.md#workshop) | 文字没冲突，场次和音轨也可能配不上 | 用两份稿子做出自动合并失败的业务反例，再从六批稿件里定位第一份坏稿 |
| [Jenkins](./automation/jenkins.md#workshop) | 两位校对员签过字，不等于送出的就是那份稿 | 逐份核对校对证明与交付物，重放九次申请，找出真正生效的两次 |
| [RESTful API](./foundation/restful-api.md#workshop) | 两段都能下载，仍可能混入另一版时刻表 | 在本机拼出错表，再让接收程序对十一份响应作出两次接收、九次拒绝 |
| [MySQL](./data-ai/mysql-sql.md#workshop) | 直接拼接动作和退款会重复计价 | 从九行追到三件包裹，解释十七元为何变成四十七元、按价格去重为何只剩十二元 |
| [PostgreSQL](./data-ai/postgresql.md#workshop) | 一次预约可以对应多张照片，跨月申请也会占同一台设备 | 核对两种统计口径，再拿录音棚清场时间设计可验证的预约限制 |
| [Redis](./data-ai/redis.md#workshop) | 进入超时候选后，设备可能又发来新心跳 | 比对两次点名、调拨与过期证据，判断什么时候应该通知维修人员 |
| [pandas](./data-ai/pandas.md#workshop) | 缺少回执不能当成设备正常 | 归并重叠时间，算全区上下界，再换成三间开放时长不同的教室排课 |
| [Transformer](./data-ai/transformer.md#workshop) | 单个位置读对了，补入多个位置时仍可能偷看后文 | 四张卡画出可见范围，比较两层结果，再用冷库题找到第一处分歧 |

每门课的[复核记录](./clinic-review.md)分别注明实际运行与纸面推演的范围。例如，自提柜部分用 SQLite 练关系查询，不把它的行为当作 MySQL 锁实验；Jenkins 用本地程序复现交接错误，不代表真实控制器已运行过流水线。

## 2026-12-14 第二批长项目：从读懂结果走到独立交接

从[项目清单](./README.md#选一个你能从头做完的项目)任选一道。工作坊先让你把结果写在纸上，再用正常与异常两份输入查证，最后换业务做题。题库的“进入项目答辩”和课程页的“项目答辩”都可以直接定位到长问答。短题的可折叠答案仍在“模拟面试”。

| 课程 | 原来容易卡住的地方 | 本次补练及独立验收 |
|---|---|---|
| [Linux](./foundation/linux.md#workshop) | 文件路径一样，发布者和读者却说着两套数字 | 从打开文件的记录、进程身份和管道退出码追到控制组预算，再给新业务重做交接证明 |
| [Python](./foundation/python.md#workshop) | 第二页超时只做过纸面题 | 实现按页提交与恢复，验明少一张卡也会算出自洽的结果；把同一套思路移到两间图书室 |
| [Docker](./cloud-native/docker.md#workshop) | 容器在运行，不知道哪份值班表真正生效 | 对照两个读表时机、第三方请求和切换门槛，再分析模型路由费用差异 |
| [Kubernetes](./cloud-native/kubernetes.md#workshop) | 健康检查正常，门店偶尔仍查不到正确价格 | 从命名端口到实际监听、业务回执和重试分母，换成图书馆的本地流量继续推演 |
| [Java](./foundation/java.md#workshop) | 写过单线程程序，解释不了重复售座和超时后继续执行 | 从票价到并发登记、线程复用和新旧类库，再从运行记录证明哪一步受影响 |
| [Maven](./automation/maven.md#workshop) | 构建通过，却不能说清交付了什么 | 给车站交付多模块程序，分别验证缺件、错件、测试未执行与票价算错 |
| [n8n](./automation/n8n.md#workshop) | 只跑过单条输入，看不出四行中多一条又漏一条 | 手算证书归属、核验流程节点、做离线反例，再处理查询失败被当成没有负责人的误派 |

每门的运行环境、纠错点和没有实测的部分见[独立复核记录](./clinic-review.md)。真实集群、对外通知、设备断电和多机接管等场景，没有相应环境证据时仅按推演练习。

## 2026-12-14 新手第一课、模拟面试与实战工作坊

查核入口：[逐课新增内容复核](./clinic-review.md)列出每份讲义的具体推理或纠错点。工作坊的本地程序与纸笔题分开记录。

115 门课在网页上按任务重新编排，配套讲义独立保存。先做一道不依赖环境的纸笔题，再读白话解释与小白疑问；前端七课把进阶章节移到基础实操之后。每篇的前三道新增模拟面试题均有主答和带解答的追问，另编为[面试合辑](../interview/tech-stack-practice.md)。保留原教材的实验、学习证据和验证边界。

WebSphere、FastDFS、LangChain 增加完整工作坊。分别从发版结果不确定、附件版本冲突和告警证据不足出发，练习如何验证和停止错误操作。课堂脚本、合成样本和实际产品运行的证据分开标注。原教材评测与新增内容复核分开记录，未达到四万汉字的课程在[篇幅表](./teaching-coverage.md)逐篇列明。

## 2026-11-11 全站复评：115 篇逐篇审读，按问题返工

这轮覆盖全部 115 篇：每篇重新完整审读，并记录前置与路线、机制与状态、基础实验、故障实验、生产取舍、递进面试、独立通关、AIOps 与证据八项判断。107 篇修改正文，8 篇复评后保留已有合格内容，不靠重复文字凑修改量。每篇当前版本均由另一位审校者复核；本轮交叉审校范围按各篇记录公开，主要覆盖完整修改、必要机制、实验与通关上下文，不冒称全部旧文再次全文阅读。

返工重点包括：安装前提和固定版本入口失效、参数或返回类型错误却误判成功、缺数据被当正常、错误退出码被吞掉、重复操作与结果未知、实验清理范围、资源和容量口径，以及历史实测不能追溯证明修改后的代码。发现问题后补反例、修正文，再对最终正文摘要重新审校；任意实质修改都会使旧结论失效。

中文正文仍全部不少于一万字；严格统计排除代码、命令输出、文字图与网址，不把英文术语折算成汉字。最新精确字数见[篇幅复核](./teaching-coverage.md)，每篇初评问题、返工、八维结论和实际验证范围见[逐篇评测](./teaching-review.md)。有些检查实际运行了本地程序或依赖，有些只做语法、合成输入或纸面推演；没有运行的集群、设备、付费接口和生产恢复继续标明未验证，不统一包装成“全部实跑”。

老师建议你这样学习一篇：先画中文全景图，再复述核心概念；先预测结果，再做基础实验；主动制造一处故障，按证据恢复；最后合上正文完成改变条件的独立题，并用三分钟回答机制、取舍和事故追问。哪个环节答不出，就回到对应小节重做并保存失败记录。课程评测通过代表教材达到本轮标准，不代表读者已经完全掌握，更不保证面试录用；编码、基础能力、真实项目与沟通仍要单独训练。

## 历史批次：2026-10-12 逐篇评测，不合格返工

本轮重新覆盖全部 115 篇，按学习结果而非固定标题组织课程。每篇增加技术专属独立通关任务，检查隐藏前置、机制、两级实验、生产取舍、递进面试和 AIOps 证据。具体发现、修订、复评、当前版本交叉审校及未运行的真实平台范围，见[逐篇评测与返工记录](./teaching-review.md)。下方历史“万字完成”只表示当时批次事实，不代替本轮评测，更不代表读者已完全掌握。

本轮全部 115 篇当前正文已完成作者返工与第二位审校者的全文交叉复核，阻断问题返修后重新签署版本摘要。评测分八项，不用总分掩盖错误；每篇提供五项技术专属通关任务及判据。正文通过不代替真实产品安装、集群故障、硬件、付费接口、性能与生产恢复验收，未运行范围在逐篇记录中保留。

## 2026-10-12 新增 FastDFS，累计 115 篇

在 9 月完成 114 篇修订的基础上，本次新增 [FastDFS 技术栈](./storage-data-protection/fastdfs.md)，纳入“存储与数据保护”分类。目前累计 115 篇技术栈，继续按老师带学标准覆盖零基础概念、中文知识地图、内部数据路径、配置与命令、基础与故障实验、生产设计及递进面试回答。最新篇幅以 [逐篇复核表](./teaching-coverage.md) 根据实际正文生成的数值为准，代码、输出和文字图不计入万字目标。

FastDFS 课程把文件上传、文件标识、Tracker 调度、Storage 分组与组内复制串成一条业务链，连接容量评估、备份恢复、迁移验收与 AIOps 证据。课堂预期与读者真实环境记录分开保存；完成文章和站点检查不代替生产集群的可用性、复制、恢复或性能验收。

下方保留历史批次事实，9 月的“全部 114 篇”指当时范围；当前总量以本节及复核表为准。

## 历史批次：2026-09-10 全部 114 篇完成本轮老师带学修订

在前批 34 篇达到万字正文的基础上，本轮继续补强其余 80 篇，并复核已有文章。当时全部 114 篇中文正文均不少于 10,000 字；统计排除代码、命令输出和文字图，保留原有较长的有效解释。最新逐篇数值由 [篇幅复核表](./teaching-coverage.md) 从实际内容生成。

本轮按业务场景补前置概念、术语与中文知识地图、请求和数据路径、配置含义、基础与故障实验、排障证据、架构取舍及递进面试回答。基础工具、前端、云原生、私有云、存储、数据库、AI、自动化、可观测性和 SRE 专题使用各自的技术语境，不用统一套话凑字数。路线、资料导读和项目模板继续衔接独立练习与 GitHub 学习证据。

同时修正实验中发现的输入缺失误判、旧报告覆盖、清理范围、时间戳、查询语义、标签与告警作用域、版本和产品边界等问题。课堂合成模型、语法检查与本地接口契约测试只证明各自检查范围；没有在本轮启动全部真实产品或验证生产高可用、数据恢复和性能。读者仍需按各篇条件在隔离环境实跑，不能把“预期结果”当成自己的项目经历。

后续新产品、版本变化或读者反馈属于持续维护，不再把已经完成的本轮 114 篇目标写成待补齐。下方保留历史批次记录，便于理解知识库的演进，当前状态以上方最新记录及复核表为准。

## 历史批次：2026-09-10 数据、可观测与事故处理

本批补强 [Redis](./data-ai/redis.md)、[ZooKeeper](./data-ai/zookeeper.md)、[Hive](./data-ai/hive.md)、[Spark](./data-ai/spark.md)、[Elasticsearch](./observability/elasticsearch.md)、[VictoriaMetrics](./observability/victoriametrics.md)、[RCA](./sre-aiops/rca.md) 和 [Runbook](./sre-aiops/runbook.md)。八篇均补到不少于一万字严格中文正文，代码、命令输出和图不计入此目标；具体统计由 [篇幅复核表](./teaching-coverage.md) 生成。

新增讲解聚焦缓存与会话一致性、元数据和文件可见性、批流计算与重算副作用、搜索字段与指标语义、影响计数和因果证据、审批绑定与超时后对账。修订实验版本与回环端口、清理边界、配置注释、请求和用户口径，补上可观察结果、停止条件、故障分支和面试递进回答。

[事故证据与运行手册课堂](https://github.com/quweisheng/zero-to-aiops/tree/main/examples/incident-evidence-classroom) 使用合成统计和内存状态模拟，练习流量构成导致的汇总变化、缺失证据保护、丢响应后的结果核对，以及计划和版本漂移拦截。它不连接真实服务、不证明持久性或生产高可用；各组件容器实验仍需读者在隔离环境实跑并提交证据。其他技术栈在该批结束时仍有篇幅差距，后续已在上方全站修订中补齐。

## 2026-09 老师带学全站修订

本轮范围是全部 114 篇技术栈，以及路线、能力地图、面试导读、岗位路线、资料导读和项目/周复盘模板。统一增加中文地图释义、前置概念、课堂推理、正常/故障练习和分层面试表达，并修订发现的技术或示例问题。

历史表中的“第一版/第二版”是当时批次状态，不用于判断当前篇幅是否达标。最新实际字数和复核方向见 [老师带学修订与篇幅复核](./teaching-coverage.md)。自动扫描仅提示结构线索，不能替代内容审校或真实环境实验。

新增 [可靠性与可观测性课堂实验](https://github.com/quweisheng/zero-to-aiops/tree/main/examples/teacher-led-reliability-lab) 使用合成数据，分别练习预算、分组、时间线、因果证据、幂等、数据泄漏、指标类型、单位和链路关联。它验证算术和判断流程；真实平台的安装、连接、高可用与恢复仍按各篇说明独立演练并留下实际记录。

## 历史精讲示范

当前已经按 [技术栈精讲写作标准](./writing-standard.md) 完成第一批示范文章：

| 技术栈 | 文件 | 示范重点 |
|---|---|---|
| Prometheus | [prometheus.md](./observability/prometheus.md) | 指标模型、抓取配置、PromQL、告警、AIOps 数据链路 |
| Grafana | [grafana.md](./observability/grafana.md) | 数据源、dashboard、panel、变量、AIOps 值班视图 |
| Docker Compose | [docker-compose.md](./cloud-native/docker-compose.md) | 多容器实验环境、服务名网络、卷挂载、Prometheus + Grafana 实验 |

## 通俗精讲改造进度

这里跟踪的是“像有人带着学一样讲清楚”的新版表达，不只是结构完整。新版表达至少包含：场景开场、一句话人话版、小白可能会问、关键术语拆解、入门实验、排障回路、面试怎么讲、学习证据。

| 状态 | 技术栈 | 说明 |
|---|---|---|
| 已升级开头和面试表达 | Prometheus、VictoriaMetrics、Grafana、Alertmanager、OpenTelemetry、Loki、Elasticsearch | 可观测性组已补通俗开场、人话版、小白追问和面试表达 |
| 已达到大厂面试级第一版 | Go（Golang） | 已补语言基础、并发、G-M-P、内存模型、GC、HTTP、测试诊断、AIOps 项目、故障实验、连续追问和系统设计 |
| 已达到大厂面试级第一版 | Java | 已补 JDK/JRE/JVM、语言与工具链、字节码/类加载/JIT、内存/GC、JMM/虚拟线程、JFR、容量安全、双层实跑、事故题和系统设计 |
| 已升级开头和面试表达 | Linux、Git、GitHub、Markdown、VitePress、Python、Shell/PowerShell、systemd、网络基础 | 基础工具组已补通俗开场、人话版、小白追问和面试表达 |
| 已达到大厂面试级第一版 | RESTful API | 已补 REST 约束、HTTP 方法与状态、缓存与条件请求、幂等与并发、契约演进、安全、容量、可观测、双层实验、事故题和系统设计 |
| 已达到大厂面试级第二版 | HTML、CSS、JavaScript、Ajax、TypeScript、Vue、React | 在第一版上补齐浏览器解析/渲染树、格式化上下文、执行上下文/原型/事件循环、HTTP/CORS/缓存/幂等、结构类型/控制流/模块解析、Vue/React 编译调度/SSR 水合、容量安全、组合故障实验和连续追问 |
| 已达到大厂面试级第一版 | FusionSphere/FusionCompute、腾讯 TCE、TCE IaaS、TCE 运维安全、TKE on TCE、TCE 存储、TDSQL-C MySQL、Apache Pulsar、TCE 数据中间件 | 新增私有云全链路专题，覆盖产品边界、版本/BOM/License、计算网络存储、容器、数据库、缓存消息、运营安全、只读证据、双层实验、HA/容量/安全/升级回滚、事故题和系统设计 |
| 已达到大厂面试级第一版 | Kubernetes、etcd、Calico、Cilium | 已更新到 Kubernetes 1.36.3、etcd 3.7.1、Calico 3.32.1、Cilium 1.20.0，并补 CRI/containerd、CNI、CSI、CoreDNS、状态一致性、故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Docker、Docker Compose、Helm、NGINX/Ingress/Gateway API、Traefik、微服务、Rancher、Harbor、Istio、KubeSphere、Kubeflow | 已补当前版本与退役边界、内部路径、HA/容量/安全/升级回滚、双层实验、事故题、系统设计和递进追问 |
| 已达到大厂面试级第一版 | KVM 虚拟化 | 已补 KVM/QEMU/libvirt 边界、CPU/内存/网络/存储路径、迁移、HA、安全、双层实验、事故题和系统设计 |
| 已完成深讲第一版 | VMware vSphere | 虚拟化与私有云组已补 ESXi/ESX、vCenter、集群、HA、DRS、vMotion、网络、存储、生命周期、实验和排障 |
| 已完成深讲第一版 | IBM Storage | 存储与数据保护组已补产品地图、块/文件/对象/磁带基础、FlashSystem 数据路径、容量性能、多路径、复制备份、实验、排障和面试表达 |
| 已达到大厂面试级第一版 | Dell EMC VPLEX、Dell EMC VMAX、Brocade 6510 | 已补存储虚拟化与 Metro 仲裁、高端阵列 SRP/Masking/SnapVX/SRDF、FC Fabric/zoning/慢排水/EOS 迁移、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | IBM WebSphere | 已补 traditional ND 与 Liberty 边界、请求与配置同步路径、EAR 更新、BLA/CU 残留、集群、会话、JDBC/JMS/JTA、容量、高可用、安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Tomcat | 已补 11.0.24/10.1.57/9.0.120 版本边界、容器树、请求与部署路径、线程/连接/JDBC、会话、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已完成深讲第一版 | Ceph | 存储与数据保护组已补 RADOS、RBD/CephFS/RGW、MON/MGR/OSD、pool/PG/CRUSH、cephadm 实验、Prometheus、排障和面试表达 |
| 已完成深讲第一版 | 华为 OceanStor | 存储与数据保护组已补产品族、控制器/缓存、存储池/LUN、SAN/NAS、多路径、HyperSnap/HyperReplication/HyperMetro、实验和排障 |
| 已完成深讲第一版 | 爱数 AnyStorage | 存储与数据保护组已补 AnyStorage 7/GX/AnyBackup 边界、SAN/NAS、RAID 2.0、多路径、复制、双活、实验和排障 |
| 已升级开头和面试表达 | Ansible、Terraform、GitHub Actions、CI/CD、Runbook Automation | 自动化组已补通俗开场、人话版、小白追问和面试表达 |
| 已达到大厂面试级第一版 | IT 项目管理 / PMP | 已补 PMBOK 第八版与 2026 PMP 边界、预测/敏捷/混合交付、WBS、关键路径、EVM、RAID、变更、DevOps/SRE 治理、双层实验、事故题和系统设计 |
| 已完成深讲第一版 | 网络安全等级保护（等保 2.0） | 安全与合规组已补法律与标准地图、五级保护、五阶段实施、控制与证据闭环、入门实验、排障和面试表达 |
| 已达到大厂面试级第一版 | Apache Hadoop | 已补 Hadoop 3.5.0、HDFS/YARN/MapReduce 数据路径、QJM/RM HA、容量、安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Hive、Apache HBase、Apache Spark、Apache Flink | 已补 SQL/元数据、随机读写、批处理 DAG、状态流处理的内部路径、一致性、双层实验、容量、安全、事故题和系统设计 |
| 已完成存量迁移专项第一版 | Apache HAWQ | 已明确 2024 年进入 Apache Attic，补 MPP 架构、离线倾斜实验、只读排障、遗留风险和迁移切换回滚 |
| 已达到大厂面试级第一版 | RabbitMQ | 已补 RabbitMQ 4.3.4、Khepri、Classic/Quorum/Stream、端到端可靠性、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Zabbix | 已补 Zabbix 7.4.12/7.0 LTS 边界、采集与事件链路、Proxy、Server/数据库 HA、容量安全、升级回滚、故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | TensorFlow | 已补 TensorFlow 2.21、Tensor/自动微分/Keras、tf.data/tf.function、分布式训练、模型交付、漂移监控、脏数据实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | PyTorch | 已补 PyTorch 2.13、Tensor/Autograd/Module、DataLoader、AMP/compile、DDP/FSDP2、状态恢复、服务观测、安全、CPU 实跑与 NaN 故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | LangChain | 已补 LangChain 1.3.15、v1 create_agent/Tool Loop、Middleware、结构化输出、短期/长期记忆、Checkpoint 一致性、RAG/MCP/LangSmith 边界、容量安全、无 Key 工具循环、HITL 故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Transformer | 已补 Token/Embedding/Position、Q/K/V 与多头注意力、Mask、Encoder/Decoder、训练与 KV Cache 推理、容量安全、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | n8n | 已补 2.33.5 稳定版与许可边界、Workflow/Node/Execution、Webhook 与队列数据路径、任务运行器、状态与幂等、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Ollama | 已补 v0.32.6 与模型许可边界、模型制品与 Modelfile、调度加载、流式 API、上下文与 KV Cache、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | SonarQube | 已补 Community Build 与 Server Edition、Scanner/Web/CE/DB/Search 链路、Quality Profile/Gate、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | MongoDB | 已补 8.2.12、BSON/文档模型、WiredTiger、索引与 Explain、复制集/分片/Change Stream、一致性、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache ActiveMQ | 已补 Classic 6.3.0 与 Artemis 2.55.0 边界、JMS/协议、持久化/Ack/重投/DLQ、HA 迁移、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Jenkins | 已补 Jenkins 2.568.1 LTS/2.575 Weekly、Controller/Agent/Queue/Executor、Pipeline CPS 与持久化、JENKINS_HOME、JCasC/Kubernetes Agent、容量安全、备份升级、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | JumpServer | 已补 v4.10.18 LTS、社区版/X-Pack 边界、身份/资产/账号/授权、Core 与连接组件、状态恢复、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Maven | 已补 Maven 3.9.16 与 Maven 4 RC 边界、Effective POM、生命周期与插件、依赖解析与 Reactor、制品状态、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 已升级开头和面试表达 | MySQL、Oracle、PostgreSQL、Redis、Kafka、ZooKeeper、pandas、机器学习、scikit-learn、FastAPI、LLM、LangGraph、RAG、向量数据库 | 数据与 AI 组已补通俗开场、人话版、小白追问和面试表达 |
| 已升级开头和面试表达 | SLI/SLO/SLA、告警治理、事件响应、Runbook、RCA、变更管理、AIOps 闭环 | SRE/AIOps 实践组已补通俗开场、人话版、小白追问和面试表达 |

## 深讲样板进度

这里跟踪的是更高一级的“真能从 0 学会”的深讲改造。深讲不只是通俗开头，还必须有官方知识地图、核心机制、命令/配置/API 字典、字段解释、输出解释、实验、排障和学习证据。

| 状态 | 技术栈 | 文件 | 深讲重点 |
|---|---|---|---|
| 已完成第一版 | Linux | [linux.md](./foundation/linux.md) | 内核、用户态/内核态、系统调用、启动过程、目录结构、权限、进程、CPU、内存、磁盘、网络、日志、AIOps 必会命令字典 |
| 已完成第一版 | Git | [git.md](./foundation/git.md) | 官方 Git Book 结构、三棵树、文件状态、对象模型、HEAD、分支、合并、远程、撤销、冲突、AIOps 必会 Git 命令字典 |
| 已完成第一版 | Python | [python.md](./foundation/python.md) | 官方 Python 文档结构、解释器、虚拟环境、pip、基础类型、控制流、函数、模块、标准库、AIOps 告警日报实验、命令/API 字典 |
| 已达到大厂面试级第一版 | Go（Golang） | [golang.md](./foundation/golang.md) | Go 1.26、module/package、slice/map/interface/error、goroutine/channel/context、G-M-P、内存模型、GC、HTTP、race/pprof/trace、告警 API 和生产设计 |
| 已达到大厂面试级第一版 | Java | [java.md](./foundation/java.md) | Java 26/25 LTS 边界、JDK 工具链、字节码/类加载/JIT、Heap/native/GC、JMM/虚拟线程、JFR/Thread Dump、告警摘要器与死锁实验、生产设计 |
| 已达到大厂面试级第一版 | Docker | [docker.md](./cloud-native/docker.md) | Engine 29.7.2、CLI→daemon→containerd→shim→runc 路径、镜像/网络/存储、rootless、安全、容量、升级、OOM 故障实验、事故题和系统设计 |
| 已完成第一版 | Prometheus | [prometheus.md](./observability/prometheus.md) | Prometheus 官方结构、数据模型、指标类型、jobs/instances、抓取配置、TSDB、PromQL、recording/alerting rules、HTTP API、promtool、AIOps 指标实验 |
| 已达到大厂面试级第一版 | Zabbix | [zabbix.md](./observability/zabbix.md) | Zabbix 7.4.12/7.0 LTS、Agent/SNMP/HTTP/Proxy 采集、Item/Trigger/Event/Action、history/trends、LLD、NVPS、Server 与数据库 HA、双层实验、事故题和系统设计 |
| 已完成第一版 | Grafana | [grafana.md](./observability/grafana.md) | Grafana 官方结构、数据源、Prometheus 查询、dashboard/panel/field/variable/transformation、provisioning、alerting、HTTP API、AIOps 值班 dashboard 实验 |
| 已达到大厂面试级第一版 | Docker Compose | [docker-compose.md](./cloud-native/docker-compose.md) | Compose 5.4.0、应用模型与调和、project/service/network/volume、health、固定镜像实验、单机 HA 边界、容量安全、故障实验和事故题 |
| 已完成第一版 | GitHub | [github.md](./foundation/github.md) | GitHub 官方结构、repository、README、GitHub Flow、Issues、Pull Requests、Actions、Pages、认证、Secrets、安全、AIOps 作品集实验 |
| 已完成第一版 | Markdown | [markdown.md](./foundation/markdown.md) | CommonMark、GitHub Flavored Markdown、块级/行内语法、表格、任务列表、链接、图片、代码块、Frontmatter、AIOps 文档模板、排障字典 |
| 已完成第一版 | VitePress | [vitepress.md](./foundation/vitepress.md) | VitePress v1 官方结构、source directory、文件路由、config、themeConfig、nav/sidebar、Markdown 扩展、base、构建、GitHub Pages 部署、排障 |
| 已完成第一版 | Shell/PowerShell | [shell-powershell.md](./foundation/shell-powershell.md) | Bash / GNU 工具和 PowerShell 官方结构、命令执行模型、文本管道 vs 对象管道、变量、环境变量、引号、通配符、重定向、退出码、脚本、执行策略、常用命令对照、AIOps 健康检查实验 |
| 已完成第一版 | systemd | [systemd.md](./foundation/systemd.md) | systemd 官方结构、PID 1、unit、service、target、timer、journal、systemctl、journalctl、依赖/排序、重启策略、开机自启、AIOps 健康检查 timer 实验、排障流程 |
| 已完成第一版 | 网络基础 | [networking.md](./foundation/networking.md) | IETF RFC 知识地图、DNS、IP/CIDR、路由、ARP、TCP、UDP、TLS、HTTP、负载均衡、curl/dig/ip/ss/openssl 命令字典、AIOps 分层网络诊断实验 |
| 已达到大厂面试级第一版 | RESTful API | [restful-api.md](./foundation/restful-api.md) | Fielding REST 与 HTTP 规范、资源/表示/统一接口、方法/状态/Header、缓存、ETag、幂等、OpenAPI、安全、容量、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Kubernetes | [kubernetes.md](./cloud-native/kubernetes.md) | 1.36.3、API/SSA/List-Watch/Reconcile、调度、CRI/containerd、CNI/CSI/CoreDNS、Gateway API、etcd HA、安全、容量、升级与故障推演 |
| 已达到大厂面试级第一版 | etcd | [etcd.md](./cloud-native/etcd.md) | 3.7.1 与 kubeadm pin 边界、Raft/MVCC/Watch/Lease/Txn、WAL/snapshot/backend、备份恢复、容量性能、事故与系统设计 |
| 已达到大厂面试级第一版 | Calico | [calico.md](./cloud-native/calico.md) | 3.32.1、CRD→operator 安装顺序、CNI/Felix/IPAM、BGP/IPIP/VXLAN、策略/MTU、故障注入、事故题与生产拓扑 |
| 已达到大厂面试级第一版 | Cilium | [cilium.md](./cloud-native/cilium.md) | 1.20.0、eBPF map/身份策略/Service、kube-proxy replacement、Hubble、升级红线、map pressure、故障实验和网络排障 |
| 已达到大厂面试级第一版 | KVM 虚拟化 | [kvm.md](./virtualization-private-cloud/kvm.md) | KVM/QEMU/libvirt、vCPU/内存、Virtio、虚拟网络与存储、迁移、HA、容量、安全、故障实验、事故复盘和系统设计 |
| 已达到大厂面试级第一版 | Helm | [helm.md](./cloud-native/helm.md) | Helm 4.2.4、Helm 3 EOL、SSA、Chart/Release/Revision、server dry-run、失败回滚、CRD/Hook 边界、故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | NGINX/Ingress/Gateway API | [nginx-ingress.md](./cloud-native/nginx-ingress.md) | NGINX 数据路径、Ingress API 冻结、社区 ingress-nginx 退役、Gateway API 1.6.1、迁移、双层实验、事故题与 4xx/5xx 排障 |
| 已达到大厂面试级第一版 | Traefik | [traefik.md](./cloud-native/traefik.md) | Proxy 3.7.10/Chart 41.2.0、Provider 动态配置、EntryPoint/Router/Middleware/Service、Gateway API、ACME HA、安全容量、502 故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | 微服务 | [microservices.md](./cloud-native/microservices.md) | Boot 4.0.7/Cloud 2025.1.2、Gateway 5 属性、HTTP Client、deadline/幂等/Outbox/Saga、容量安全、熔断实验、事故题与系统设计 |
| 已达到大厂面试级第一版 | Rancher | [rancher.md](./cloud-native/rancher.md) | 2.15.0、RKE1 EOL、管理 CRD/agent 路径、多集群状态、HA/容量/RBAC、备份升级、agent 故障实验、事故题与系统设计 |
| 已达到大厂面试级第一版 | Harbor | [harbor.md](./cloud-native/harbor.md) | 2.15.2、401/Token/Registry/Blob 路径、Digest/GC/复制一致性、PostgreSQL/Valkey/存储 HA、Robot 故障实验与事故题 |
| 已达到大厂面试级第一版 | Istio | [istio.md](./cloud-native/istio.md) | 1.30.3、Sidecar/Ambient/ztunnel/waypoint、xDS/mTLS/策略、容量安全、revision canary、503 故障实验与系统设计 |
| 已达到大厂面试级第一版 | KubeSphere | [kubesphere.md](./cloud-native/kubesphere.md) | 产品 4.2.1/文档 4.2.0/OSS 4.1.3、Edition/License、LuBan 扩展、HA/容量/RBAC、故障实验、事故题与升级边界 |
| 已达到大厂面试级第一版 | Kubeflow | [kubeflow.md](./cloud-native/kubeflow.md) | KCD 26.03.1、Profile/Notebook/KFP/Katib/Trainer/Hub/KServe、状态与多租户、GPU 队列、HA 容量安全、KFP 实跑与类型故障、事故题和系统设计 |
| 已完成第一版 | Alertmanager | [alertmanager.md](./observability/alertmanager.md) | Prometheus Alertmanager 官方结构、alert labels/annotations、route tree、receiver、grouping、deduplication、silence、inhibition、notification template、webhook、API、amtool、AIOps 告警诊断实验 |
| 已完成第一版 | OpenTelemetry | [opentelemetry.md](./observability/opentelemetry.md) | OpenTelemetry 官方结构、traces/metrics/logs、Trace/Span/Context、resource、semantic conventions、instrumentation、API/SDK、OTLP、Collector receiver/processor/exporter/pipeline、AIOps 遥测诊断实验 |
| 已完成第一版 | Loki | [loki.md](./observability/loki.md) | Grafana Loki 官方结构、log stream、labels、cardinality、chunks、index、写入/查询路径、组件、storage schema、Alloy/Promtail EOL、LogQL、日志告警、AIOps 日志诊断实验 |
| 已完成第一版 | Elasticsearch | [elasticsearch.md](./observability/elasticsearch.md) | Elastic 官方结构、cluster/node/index/document、shards/replicas、cluster health、mapping、text vs keyword、analyzer、倒排索引、Query DSL、aggregations、data streams、templates、ingest pipeline、ILM、AIOps 搜索诊断实验 |
| 已完成第一版 | VictoriaMetrics | [victoriametrics.md](./observability/victoriametrics.md) | VictoriaMetrics 官方结构、单机版/集群版、vmagent、vmalert、MetricsQL、remote write、retention、cardinality、Grafana 查询、AIOps 长期指标实验 |
| 已完成第一版 | Ansible | [ansible.md](./automation/ansible.md) | Ansible 官方结构、control/managed node、inventory、patterns、ad hoc、modules、playbook/play/task、幂等性、variables、facts、handlers、templates、roles、collections、Vault、ansible.cfg、命令字典、AIOps 自动化实验 |
| 已完成第一版 | Terraform | [terraform.md](./automation/terraform.md) | Terraform 官方结构、HCL、terraform block、providers、resources、data sources、variables、locals、outputs、state、backend、plan/apply、dependency graph、meta-arguments、lifecycle、modules、workspaces、drift、import、命令字典、AIOps IaC 诊断实验 |
| 已完成第一版 | GitHub Actions | [github-actions.md](./automation/github-actions.md) | GitHub Actions 官方结构、event/workflow/job/runner/step/action、workflow syntax、triggers、contexts、expressions、env/vars/secrets、GITHUB_TOKEN/permissions、artifacts/cache、workflow commands、concurrency、environments、Pages 发布、AIOps runbook、命令字典、排障、安全边界 |
| 已达到大厂面试级第一版 | SonarQube | [sonarqube.md](./automation/sonarqube.md) | Community Build 26.7 与 Server 2026.1 LTA、Scanner/Web/CE/数据库/Search、Profile/Gate/New Code、监控、升级恢复、代码扫描与数据库故障实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Jenkins | [jenkins.md](./automation/jenkins.md) | Jenkins 2.568.1 LTS/2.575 Weekly、Controller/Agent/Queue/Executor、Pipeline CPS 与 durability、JENKINS_HOME、JCasC/Kubernetes 动态 Agent、容量安全、备份升级、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Maven | [maven.md](./automation/maven.md) | Maven 3.9.16/Maven 4 RC、POM/坐标/生命周期/插件、依赖仲裁/BOM、Reactor/仓库/Wrapper/Toolchains、可复现构建、容量安全、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | JumpServer | [jumpserver.md](./security-compliance/jumpserver.md) | JumpServer v4.10.18 LTS、PAM 身份/资产/账号/授权、Core/Koko/Lion/Chen、Redis 与审计状态、HA、容量安全、备份升级、双层实验、事故题和系统设计 |
| 已完成第一版 | CI/CD | [cicd.md](./automation/cicd.md) | GitHub Actions 官方 CI/CD 结构、持续集成/持续交付/持续部署边界、pipeline/stage/job/step/runner/artifact/environment、CI 阶段、CD 阶段、发布策略、回滚策略、质量门禁、DORA 指标、AIOps 变更关联、命令字典和排障 |
| 已完成第一版 | Runbook Automation | [runbook-automation.md](./automation/runbook-automation.md) | AWS/Azure/Google SRE 官方结构、runbook/playbook/automation workflow 边界、触发器、输入参数、上下文补全、runbook 选择、风险分级、L0-L4 自动化、幂等和可重启、权限/审批/审计、安全护栏、LLM 边界、AIOps selector 实验、命令字典和排障 |
| 已达到大厂面试级第一版 | n8n | [n8n.md](./automation/n8n.md) | n8n 2.33.5、Workflow/Node/Connection/Item/Execution、Webhook 测试与生产路径、表达式与凭据、Task Runner、Regular/Queue Mode、PostgreSQL/Redis 状态边界、双层实验、容量安全、事故题和系统设计 |
| 已完成第一版 | MySQL / SQL | [mysql-sql.md](./data-ai/mysql-sql.md) | MySQL 8.4 官方结构、client/server、database/table/row/column、数据类型、DDL/DML/DQL、SELECT/WHERE/GROUP BY/HAVING/JOIN/CTE、索引、EXPLAIN、事务、InnoDB、用户权限、备份、慢查询、AIOps 数据建模、命令字典和排障 |
| 已完成第一版 | Oracle Database | [oracle.md](./data-ai/oracle.md) | Oracle 官方结构、instance/database、CDB/PDB、schema、tablespace、datafile、redo、undo、archive log、optimizer、AWR、RAC、Data Guard、RMAN、慢 SQL 和表空间排障 |
| 已完成第一版 | PostgreSQL | [postgresql.md](./data-ai/postgresql.md) | PostgreSQL 官方结构、database/schema/table、MVCC、WAL、vacuum、autovacuum、EXPLAIN、B-tree/GIN 索引、JSONB、复制、备份、AIOps 事件数据建模和排障 |
| 已达到大厂面试级第一版 | MongoDB | [mongodb.md](./data-ai/mongodb.md) | MongoDB 8.2.12、BSON/文档建模、CRUD/Aggregation/索引/Explain、WiredTiger、复制集、多数派、事务、分片、Change Stream、双层实验、事故题和系统设计 |
| 已完成第一版 | Redis | [redis.md](./data-ai/redis.md) | Redis 官方结构、内存数据结构服务器、key/TTL、String/Hash/List/Set/Sorted Set/Stream、缓存模式、限流、分布式锁边界、RDB/AOF、内存淘汰、复制、Sentinel、Cluster、安全 ACL、INFO/SLOWLOG、AIOps 告警去重和事件流实验 |
| 已完成第一版 | Kafka | [kafka.md](./data-ai/kafka.md) | Apache Kafka 官方结构、event/record/message、topic、partition、offset、broker、producer、consumer、consumer group、replication、leader/replica/ISR、retention、log compaction、delivery semantics、Kafka Connect、Kafka Streams、配置、命令字典、AIOps 告警事件流实验 |
| 已达到大厂面试级第一版 | RabbitMQ | [rabbitmq.md](./data-ai/rabbitmq.md) | RabbitMQ 4.3.4、Khepri 元数据、Exchange/Binding/Queue 数据路径、Confirm/Ack/幂等、Classic/Quorum/Stream、Raft 多数派、容量安全、监控、升级灾备、可靠队列与故障注入实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache ActiveMQ | [activemq.md](./data-ai/activemq.md) | Classic 6.3.0 与 Artemis 2.55.0、JMS/OpenWire/AMQP、Queue/Topic、KahaDB/Journal、Persistent/Ack/重投/DLQ、流控、HA 与迁移、双层实验、事故题和系统设计 |
| 已完成第一版 | Apache ZooKeeper | [zookeeper.md](./data-ai/zookeeper.md) | ZooKeeper 3.9 官方地图、znode、Session、Watch、临时/顺序节点、Leader/Follower/Observer、Quorum、事务日志/快照、ACL、Prometheus、节点与会话实验和端到端排障 |
| 已达到大厂面试级第一版 | Apache Hadoop | [hadoop.md](./data-ai/hadoop.md) | Hadoop 3.5.0、HDFS read/write、YARN application、MapReduce shuffle、QJM/RM HA、Federation、EC、容量、安全、升级、故障实验、事故复盘和系统设计 |
| 已达到大厂面试级第一版 | Apache Hive | [hive.md](./data-ai/hive.md) | Hive 4.2.0、HiveServer2/Metastore、SQL 编译优化、Tez/YARN、分区/分桶、ORC/Parquet、ACID、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache HBase | [hbase.md](./data-ai/hbase.md) | HBase 2.6.6、RowKey/Region、WAL/MemStore/HFile、读写路径、Compaction、热点、复制、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Spark | [spark.md](./data-ai/spark.md) | Spark 4.2.0、Driver/Executor、Catalyst/AQE、DAG/Stage/Task、Shuffle、Structured Streaming、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Flink | [flink.md](./data-ai/flink.md) | Flink 2.3.0、Event Time/Watermark、State、Checkpoint/Savepoint、反压、Exactly-once 边界、双层实验、事故题和系统设计 |
| 已完成存量迁移专项第一版 | Apache HAWQ | [hawq.md](./data-ai/hawq.md) | Apache Attic 退休边界、Master/Segment/HDFS/YARN/Interconnect、分布倾斜离线实验、只读诊断、风险隔离和迁移设计 |
| 已完成第一版 | pandas | [pandas.md](./data-ai/pandas.md) | pandas 官方用户指南结构、Series/DataFrame/Index、dtype、IO、选择过滤、缺失值、时间处理、groupby、merge/merge_asof、pivot_table、resample、rolling、category、性能边界、API 字典、AIOps 告警日报实验 |
| 已完成第一版 | 机器学习 | [machine-learning.md](./data-ai/machine-learning.md) | Google ML Crash Course 与 scikit-learn 官方主线、样本/特征/标签、监督/无监督学习、异常检测、训练/测试拆分、precision/recall、数据泄漏、AIOps 告警分类实验 |
| 已完成第一版 | scikit-learn | [scikit-learn.md](./data-ai/scikit-learn.md) | scikit-learn 官方结构、estimator API、X/y、fit/predict/transform、监督/无监督学习、异常检测、IsolationForest、特征工程、预处理、Pipeline、ColumnTransformer、训练/测试拆分、数据泄漏、模型评估、模型持久化、API 字典、AIOps 指标异常检测实验 |
| 已达到大厂面试级第一版 | TensorFlow | [tensorflow.md](./data-ai/tensorflow.md) | TensorFlow 2.21、Tensor/Variable、GradientTape、Keras、tf.data、tf.function、分布式训练、性能容量、SavedModel/Serving、灰度回滚、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | PyTorch | [pytorch.md](./data-ai/pytorch.md) | PyTorch 2.13、Tensor/Autograd/Module、Dataset/DataLoader、状态与恢复、AMP/compile、DDP/FSDP2、容量安全、服务观测、CPU 基础实验、NaN 故障注入、事故题和系统设计 |
| 已达到大厂面试级第一版 | Transformer | [transformer.md](./data-ai/transformer.md) | Transformer 原始架构、Token/Embedding/Position、Q/K/V、多头注意力、Mask、Encoder/Decoder、FFN/Residual/Norm、Prefill/Decode/KV Cache、分布式与容量、安全升级、纯 Python 基础实验、未来泄漏故障注入、事故题和系统设计 |
| 已达到大厂面试级第一版 | Ollama | [ollama.md](./data-ai/ollama.md) | Ollama v0.32.6、Client/Server/Runner/Scheduler、模型 manifest/blob/tag、Modelfile、Chat/Generate/Embed 与流式 API、上下文/KV Cache、显存容量、鉴权边界、双层实验、事故题和系统设计 |
| 已完成第一版 | FastAPI | [fastapi.md](./data-ai/fastapi.md) | FastAPI 官方教程结构、ASGI、Starlette、Pydantic、Uvicorn、路径操作、参数解析、请求体、响应模型、依赖注入、异常处理、中间件、CORS、OpenAPI、APIRouter、配置、测试、部署、AIOps 告警接收和分析 API 实验 |
| 已完成第一版 | LLM / OpenAI API | [llm-openai.md](./data-ai/llm-openai.md) | OpenAI 官方 API 结构、Responses API、模型选型、instructions/input、提示词合同、结构化输出、function calling、Embeddings、RAG 关系、上下文拼装、安全边界、成本/延迟/降级、评估、AIOps 告警摘要助手实验 |
| 已达到大厂面试级第一版 | LangChain | [langchain.md](./data-ai/langchain.md) | LangChain 1.3.15、v1 create_agent/Tool Loop、结构化输出、Middleware、Thread/Checkpoint/Store、RAG/MCP/LangGraph/LangSmith 边界、HA 容量安全、无 Key 基础实验、HITL 故障注入、事故题和系统设计 |
| 已完成第一版 | LangGraph | [langgraph.md](./data-ai/langgraph.md) | LangGraph 官方结构、StateGraph、state、node、edge、checkpoint、memory、interrupt、human-in-the-loop、streaming、AIOps 排障流程编排实验 |
| 已达到大厂面试级第一版 | Dify | [dify.md](./data-ai/dify.md) | Dify 1.16.1、修改版 Apache 2.0 许可边界、App/Workflow/Chatflow/Agent、Knowledge/RAG、Model/Tool/Plugin、API/Worker/Redis/向量库数据路径、HA、容量安全、备份升级、无模型基础实验、Worker 故障注入、事故题和系统设计 |
| 已完成第一版 | RAG | [rag.md](./data-ai/rag.md) | RAG 官方主线、离线入库、在线检索、chunk、metadata、embedding、向量库、关键词/向量/hybrid search、rerank、上下文拼装、prompt injection 防护、OpenAI File Search、自建 Runbook RAG 实验、检索和回答评估 |
| 已完成第一版 | 向量数据库 | [vector-database.md](./data-ai/vector-database.md) | OpenAI embeddings、Chroma、Milvus、Qdrant 官方结构、embedding、维度、距离、top-k、collection/entity/point、metadata/payload、schema、向量索引、payload index、metadata filter、hybrid search、更新删除、权限、AIOps 相似故障检索实验 |
| 已完成第一版 | SLI / SLO / SLA | [sli-slo-sla.md](./sre-aiops/sli-slo-sla.md) | Google SRE 官方结构、用户旅程、SLI/SLO/SLA 边界、good events / total events、延迟 SLI、错误预算、burn rate、多窗口告警、Prometheus recording/alerting rules、低流量服务、SLO 与 AIOps 告警治理实验 |
| 已完成第一版 | 告警治理 | [alert-governance.md](./sre-aiops/alert-governance.md) | Google SRE 监控与实用告警原则、page/ticket/info 分级、症状 vs 原因、四个黄金信号、Prometheus alerting rules、Alertmanager grouping/routing/inhibition/silence、标签规范、告警体检表、质量指标、AIOps 告警降噪输入 |
| 已完成第一版 | 事件响应 | [incident-response.md](./sre-aiops/incident-response.md) | Google SRE Emergency Response、incident 生命周期、IC/OL/CL/Scribe 角色、SEV 分级、incident 声明、时间线、缓解优先、沟通节奏、升级/交接、resolved 标准、事件数据沉淀到 AIOps |
| 已完成第一版 | Runbook | [runbook.md](./sre-aiops/runbook.md) | AWS Systems Manager Automation runbook、Google SRE 自动化原则、runbook 与 incident/postmortem 闭环、字段模板、runbook_url、检查命令和期望输出、决策树、风险/审批/验证/升级、自动化风险分级、AIOps/RAG 结合 |
| 已完成第一版 | RCA 根因分析 | [rca.md](./sre-aiops/rca.md) | Google SRE 无责复盘文化、postmortem 模板、证据输入、直接原因/促成因素/系统性缺口、5 Whys、鱼骨图文字版、行动项质量、MTTD/MTTA/MTTR、RCA 反哺告警、Runbook 和 AIOps 知识库 |
| 已完成第一版 | 变更管理 | [change-management.md](./sre-aiops/change-management.md) | Google SRE Release Engineering、可复现构建、制品追踪、策略门禁、变更分类、变更单模板、滚动/蓝绿/金丝雀/Feature Flag、错误预算门禁、验证指标、回滚计划、数据库/配置/紧急变更、AIOps 变更关联 |
| 已完成第一版 | AIOps 闭环 | [aiops-loop.md](./sre-aiops/aiops-loop.md) | Microsoft Azure Monitor AIOps / agentic operations、Google SRE 闭环、观测/检测/关联/解释/建议/行动/验证/学习分层、最小作品集架构、incident candidate 数据模型、guardrails、成熟度、效果指标 |
| 已完成第一版 | 网络安全等级保护（等保 2.0） | [mlps.md](./security-compliance/mlps.md) | 现行法律与国家标准、保护对象与五级定级、备案/整改/测评/监督检查、技术与管理控制、云场景、AIOps 持续合规、只读取证实验、证据台账、常见问题和学习证据 |
| 已完成第一版 | IBM Storage | [ibm-storage.md](./storage-data-protection/ibm-storage.md) | IBM 官方产品地图、块/文件/对象/磁带、FlashSystem/Storage Virtualize 架构、卷/池/MDisk/主机映射、双控/SAN/多路径、容量性能、快照复制备份、Storage Insights、离线健康实验和端到端排障 |
| 已完成第一版 | Dell EMC VPLEX | [dell-emc-vplex.md](./storage-data-protection/dell-emc-vplex.md) | Dell 官方 VPLEX/Metro node 边界、Storage Volume/Extent/Device/Virtual Volume、Storage View、Metro、Consistency Group、Detach Rule、Witness、系统卷、双层实验、分区事故和系统设计 |
| 已完成第一版 | Dell EMC VMAX | [dell-emc-vmax.md](./storage-data-protection/dell-emc-vmax.md) | Dell 官方 VMAX/PowerMax 代际、Engine/Director/V-Brick、SRP/TDEV、IG/PG/SG/Masking View、SLO、SnapVX、SRDF、SYMCLI、双层实验、事故题和系统设计 |
| 已完成第一版 | Brocade 6510 | [brocade-6510.md](./storage-data-protection/brocade-6510.md) | Broadcom 官方硬件与 EOS 边界、FC 登录、WWPN/FCID、zoning、FSPF、ISL、BB Credit、慢排水、MAPS、双 Fabric、离线实验、事故题和迁移设计 |
| 已完成第一版 | Ceph | [ceph.md](./storage-data-protection/ceph.md) | Ceph 官方架构、RADOS、RBD/CephFS/RGW、MON/MGR/OSD、pool/PG/CRUSH、复制与纠删码、cephadm 单机实验、Prometheus 指标、常见故障和变更安全 |
| 已完成第一版 | 华为 OceanStor | [huawei-oceanstor.md](./storage-data-protection/huawei-oceanstor.md) | 华为官方产品地图、OceanStor Dorado/混合闪存/Pacific 边界、控制器与缓存、存储池/LUN/文件系统、主机映射、多路径、快照/复制/双活、离线健康实验和 AIOps 排障 |
| 已完成第一版 | 爱数 AnyStorage | [aishu-anystorage.md](./storage-data-protection/aishu-anystorage.md) | 爱数官方产品地图、AnyStorage 7/GX/AnyBackup 边界、控制器/缓存/RAID 2.0、SAN/NAS、卷/映射/多路径、快照/复制/双活/CDP、离线健康实验和 AIOps 排障 |
| 已完成第一版 | VMware vSphere | [vsphere.md](./virtualization-private-cloud/vsphere.md) | Broadcom 官方产品与版本地图、ESXi/ESX、vCenter、清单、HA/DRS/vMotion/EVC、虚拟网络、数据存储、性能、vLCM、API、离线健康实验和 AIOps 排障 |
| 已达到大厂面试级第一版 | IBM WebSphere | [websphere.md](./middleware-application-platform/websphere.md) | IBM 官方产品与生命周期边界、traditional ND 与 Liberty、IHS/Plug-in/JVM/JDBC/JMS/JTA 请求路径、EAR 更新与 BLA/Composition Unit 残留、配置同步、会话与事务状态、PMI、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | Apache Tomcat | [tomcat.md](./middleware-application-platform/tomcat.md) | Tomcat 11.0.24/10.1.57/9.0.120、Coyote/Catalina、容器树、WAR/类加载、线程/连接/JDBC/Session、JMX、双层实验、事故题和系统设计 |
| 已完成第一版 | 岗位缺口技术栈 | [岗位专项路线](../interview/kubernetes-platform-operations-role.md) | 补齐 Rancher、Harbor、Istio、KubeSphere、OpenStack、GitLab、Jenkins、Nexus Repository 与系统架构/技术方案设计，并按 P0/P1/P2 串成岗位项目证据 |
| 已达到岗位实战与面试级第一版 | FDE 岗位技术栈 | [FDE 岗位路线](../interview/forward-deployed-engineer-role.md) | 基于 OpenAI、Anthropic、Palantir 与 Databricks 一手资料，覆盖角色边界、需求发现、全栈/数据/AI、Eval、生产交付、安全、采用、双层实验、事故题和系统设计 |
| 已达到大厂面试级第一版 | HTML | [html.md](./frontend/html.md) | Living Standard、语义/DOM/无障碍树、表单与资源、安全、缓存一致性、键盘基础实验、表单故障实验与生产设计 |
| 已达到大厂面试级第一版 | CSS | [css.md](./frontend/css.md) | CSS 模块地图、层叠/盒模型、Flex/Grid、响应式/主题、堆叠上下文、渲染性能、溢出/覆盖故障与生产设计 |
| 已达到大厂面试级第一版 | JavaScript | [javascript.md](./frontend/javascript.md) | ECMAScript/宿主边界、值/作用域/闭包/原型/模块、事件循环/Promise、取消竞态、内存安全、基础与故障实验 |
| 已达到大厂面试级第一版 | Ajax | [ajax.md](./frontend/ajax.md) | Fetch/XHR、请求响应、CORS/凭据、超时取消、缓存/幂等/退避、Network 证据、错误/慢响应实验与生产设计 |
| 已达到大厂面试级第一版 | TypeScript | [typescript.md](./frontend/typescript.md) | TypeScript 6、推断/联合/收窄/泛型、结构类型、运行时边界、tsconfig/模块/声明、假安全故障实验与契约演进 |
| 已达到大厂面试级第一版 | Vue | [vue.md](./frontend/vue.md) | Vue 3/SFC、ref/reactive/computed/watch、track/trigger、props/events、生命周期清理、SSR、类型门禁、响应丢失与竞态实验 |
| 已达到大厂面试级第一版 | React | [react.md](./frontend/react.md) | React 19.2/JSX、状态快照、render/commit/key、Effect cleanup、reducer/context、错误边界、SSR/RSC、重复副作用与 key 故障实验 |
| 已达到大厂面试级第一版 | 华为 FusionSphere / FusionCompute | [fusionsphere.md](./virtualization-private-cloud/fusionsphere.md) | 产品族边界、VRM/CNA、虚机计算网络存储路径、HA/迁移/容量/安全/升级、合成巡检与事故系统设计 |
| 已达到大厂面试级第一版 | 腾讯专有云 TCE 全栈 | [tencent-tce.md](./virtualization-private-cloud/tencent-tce.md) | TCE/TCS/TStack 边界、平台必修+BOM 选修、region/AZ/租户、CVM/VPC/CBS/TKE/数据/运维、安全、容灾和版本证据 |
| 已达到大厂面试级第一版 | TCE 专题组 | [TCE IaaS](./virtualization-private-cloud/tce-iaas.md)、[运维安全](./virtualization-private-cloud/tce-operations-security.md)、[TKE](./cloud-native/tke-on-tce.md)、[存储](./storage-data-protection/tce-storage.md)、[TDSQL](./data-ai/tdsql-mysql.md)、[Pulsar](./data-ai/apache-pulsar.md)、[数据中间件](./data-ai/tce-data-middleware.md) | 将 TCE 计算网络存储、容器、数据库、缓存消息、搜索与运维安全按独立请求/状态路径展开，含可复现实验、故障注入与生产边界 |

## 精讲批次进度

| 批次 | 范围 | 状态 | 说明 |
|---|---|---|---|
| 0 | Prometheus、Grafana、Docker Compose | 已完成 | 第一批示范级文章 |
| 1 | Linux、Git、GitHub、Markdown、VitePress、Python、Shell/PowerShell、systemd、网络基础 | 深讲第一版已完成 | 已补齐官方知识地图、核心机制、命令/配置/API 字典、实验、排障和学习证据 |
| 2 | Docker、Compose、Kubernetes 全生态、Helm、NGINX/Ingress/Gateway API、微服务、Rancher、Harbor、Istio、KubeSphere、Kubeflow | 大厂面试级第一版已完成 | 已更新当前版本/退役边界，补齐内部链路、状态、生产 HA/容量/安全/升级、双层实验、事故与系统设计 |
| 3 | Alertmanager、OpenTelemetry、Loki、Elasticsearch、VictoriaMetrics | 深讲第一版已完成 | 已补齐官方知识地图、核心机制、命令/配置/API 字典、实验、排障和学习证据 |
| 4 | Ansible、Terraform、GitHub Actions、CI/CD、Runbook Automation、n8n | 深讲第一版已完成 | 已补齐官方知识地图、核心机制、命令/配置/API 字典、实验、排障和学习证据 |
| 5 | MySQL、Oracle、PostgreSQL、Redis、Kafka、RabbitMQ、pandas、机器学习、scikit-learn、TensorFlow、PyTorch、Transformer、Ollama、FastAPI、LLM、LangChain、LangGraph、RAG、向量数据库 | 深讲第一版已完成 | 已补齐官方知识地图、核心机制、命令/配置/API 字典、实验、排障和学习证据 |
| 6 | SLI/SLO/SLA、告警治理、事件响应、Runbook、RCA、变更管理、AIOps 闭环 | 深讲第一版已完成 | 已补齐官方知识地图、机制、命令/API 字典、实验、排障和学习证据 |
| 7 | 网络安全等级保护（等保 2.0） | 深讲第一版已完成 | 新增安全与合规分类，补齐现行依据、实施流程、控制与证据闭环、实验、排障和学习证据 |
| 8 | IBM Storage | 深讲第一版已完成 | 新增存储与数据保护分类，补齐产品边界、核心架构、命令字典、指标、实验、排障和学习证据 |
| 9 | Ceph | 深讲第一版已完成 | 补齐分布式存储数据路径、核心 daemon、PG/CRUSH、部署实验、指标、排障、升级和学习证据 |
| 10 | 华为 OceanStor | 深讲第一版已完成 | 补齐集中式存储产品边界、SAN/NAS 数据路径、池/LUN/映射、多路径、数据保护、双活、指标、实验、排障和学习证据 |
| 11 | 爱数 AnyStorage | 深讲第一版已完成 | 补齐统一存储与 GX 边界、SAN/NAS 数据路径、RAID 2.0、卷/映射/多路径、复制、双活、CDP、指标、实验、排障和学习证据 |
| 12 | VMware vSphere | 深讲第一版已完成 | 新增虚拟化与私有云分类，补齐计算/网络/存储数据路径、HA/DRS/vMotion、性能、生命周期、API、实验、排障和学习证据 |
| 13 | Kubernetes 平台运维岗位缺口 | 深讲第一版已完成 | 新增 8 个岗位点名技术栈、系统架构与技术方案设计教程，以及 30 天岗位专项学习路线 |
| 14 | Apache ZooKeeper | 深讲第一版已完成 | 补齐分布式协调数据模型、会话与 Watch、选主和多数派、存储安全、监控、实验、排障和 Kafka 版本边界 |
| 15 | Kubernetes、etcd、Calico、Cilium | 大厂面试级第一版已完成 | 重构 Kubernetes 原理与生产面试主线，新增 etcd 一致性和两套主流 CNI 的架构、实验、排障与系统设计 |
| 16 | Go（Golang） | 大厂面试级第一版已完成 | 新增 Go 1.26 语言、并发、runtime、内存、HTTP、测试、安全、性能诊断、AIOps 项目、故障实验与面试主线 |
| 17 | Apache Hadoop | 大厂面试级第一版已完成 | 新增 Hadoop 3.5.0、HDFS/YARN/MapReduce 内部链路、HA、容量、安全、升级回滚、故障注入、事故复盘和系统设计 |
| 18 | KVM 虚拟化 | 大厂面试级第一版已完成 | 新增 KVM/QEMU/libvirt、Virtio、网络存储数据路径、迁移、HA、容量、安全、双层实验、事故复盘和系统设计 |
| 19 | Dell EMC VPLEX、Dell EMC VMAX、Brocade 6510 | 大厂面试级第一版已完成 | 新增 VPLEX Metro 仲裁、VMAX 高端阵列与复制、Brocade FC Fabric 与 EOS 迁移，补齐双层实验、事故复盘和生产系统设计 |
| 20 | IBM WebSphere | 大厂面试级第一版已完成 | 新增中间件与应用平台分类，补齐 traditional ND 与 Liberty、请求与管理路径、EAR 更新与 Composition Unit 残留、集群和状态、容量安全、双层实验、事故复盘和生产系统设计 |
| 21 | Apache Hive、Apache HBase、Apache Spark、Apache Flink、Apache HAWQ | 大厂面试级与存量迁移专项第一版已完成 | 补齐 Hadoop 生态 SQL、随机读写、批流计算与遗留 MPP 迁移，覆盖双层实验、生产排障、事故题和系统设计 |
| 22 | IT 项目管理 / PMP | 大厂面试级第一版已完成 | 新增项目交付与 PMP 主线，覆盖 PMBOK 第八版、预测/敏捷/混合交付、关键路径、EVM、风险变更、DevOps/SRE 治理、双层实验、事故题和系统设计 |
| 23 | RabbitMQ | 大厂面试级第一版已完成 | 重构 RabbitMQ 4.3.4 学习主线，补齐 Khepri、三类队列、确认与幂等、Raft 集群、容量安全、升级灾备、双层实验、事故题和系统设计 |
| 24 | Zabbix、TensorFlow | 大厂面试级第一版已完成 | 新增传统基础设施监控与深度学习工程主线，覆盖当前稳定版本、内部数据路径、HA/分布式、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 25 | Apache Tomcat | 大厂面试级第一版已完成 | 新增 Servlet 容器与 Java Web 运行时主线，覆盖版本迁移、请求/部署路径、线程/连接/会话、HA、容量、安全、升级回滚、双层实验、事故题和系统设计 |
| 26 | SonarQube、MongoDB、Apache ActiveMQ | 大厂面试级第一版已完成 | 新增代码质量门禁、文档数据库和 ActiveMQ 消息平台主线，覆盖当前版本边界、内部数据路径、一致性/可靠性、HA、容量、安全、升级回滚、双层实验、事故题和系统设计 |
| 27 | Jenkins | 大厂面试级第一版已完成 | 重构 Jenkins 自动化平台主线，覆盖当前 LTS/Weekly 与 Java 边界、调度和 Pipeline 内部路径、状态与恢复、生产架构、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 28 | JumpServer | 大厂面试级第一版已完成 | 新增 PAM/堡垒机主线，覆盖 v4.10.18、社区版/X-Pack、身份与资产授权、连接和审计链路、状态恢复、HA、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 29 | Apache Maven | 大厂面试级第一版已完成 | 新增 Java 构建与依赖治理主线，覆盖 Maven 3.9.16/Maven 4 RC、模型与执行路径、依赖/插件/仓库、可复现性、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 30 | RESTful API | 大厂面试级第一版已完成 | 新增 REST 与 HTTP API 契约主线，覆盖统一接口、方法/状态/Header、缓存与并发控制、幂等、OpenAPI、兼容演进、安全、容量、双层实验、事故题和系统设计 |
| 31 | Transformer | 大厂面试级第一版已完成 | 新增序列建模与注意力主线，覆盖原始架构、Mask、Encoder/Decoder、训练与 KV Cache 推理、容量、安全、升级回滚、双层实验、事故题和系统设计 |
| 32 | n8n | 大厂面试级第一版已完成 | 新增工作流自动化与 AIOps 编排主线，覆盖稳定版与许可边界、事件数据路径、状态与幂等、队列扩展、任务运行器、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 33 | Ollama | 大厂面试级第一版已完成 | 新增本地模型运行与服务化主线，覆盖版本和模型许可、模型拉取与加载、流式推理、状态与并发、容量安全、升级回滚、双层实验、事故题和系统设计 |
| 34 | PyTorch | 大厂面试级第一版已完成 | 新增动态图训练与扩展主线，覆盖 PyTorch 2.13、张量与自动微分、状态恢复、AMP/compile、DDP/FSDP2、容量安全、服务观测、CPU 实跑、NaN 故障实验、事故题和系统设计 |
| 35 | LangChain | 大厂面试级第一版已完成 | 重构 LangChain v1 Agent 工程主线，覆盖 Tool Loop、Middleware、结构化输出、状态恢复、RAG/MCP/LangSmith、HA 容量安全、无 Key 实跑、HITL 故障实验、事故题和系统设计 |
| 36 | Kubeflow | 大厂面试级第一版已完成 | 新增 Kubernetes 原生 AI 平台主线，覆盖 KCD 26.03.1、版本组合、多租户、KFP/Katib/Trainer/Hub/KServe、GPU 队列、状态恢复、双层实验、事故题和系统设计 |
| 37 | Java | 大厂面试级第一版已完成 | 新增企业 Java 与 JVM 主线，覆盖当前版本/LTS/许可、语言和工具链、类加载/JIT、内存/GC/并发、JFR 诊断、容量安全、真实死锁实验、事故题和系统设计 |
| 38 | FDE 岗位技术栈 | 岗位实战与面试级第一版已完成 | 新增通用 FDE、AI FDE 与 AIOps 边界，串联仓库已有技术，补齐 discovery、scoping、成功指标、Eval、采用和产品反馈，并提供只读事件证据助手与安全故障注入 |
| 39 | HTML、CSS、JavaScript、Ajax、TypeScript、Vue、React | 大厂面试级第一版已完成 | 新增七篇前端工程深讲，串联故障事件看板、浏览器渲染/请求、类型契约、组件状态、性能安全、双层实验和 FDE 全栈路线 |
| 40 | FusionSphere/FusionCompute、腾讯 TCE 全栈专题、前端七篇第二版 | 大厂面试级第一/二版已完成 | 新增 9 篇私有云/TCE 专题和 4 组可复现实验；前端七篇补到浏览器/运行时/框架内部路径、状态一致性、生产 HA/容量/安全/升级、组合故障和连续面试追问 |

## 已完成

| 分类 | 技术栈 | 文件 |
|---|---|---|
| 基础工具 | Linux | [linux.md](./foundation/linux.md) |
| 基础工具 | Git | [git.md](./foundation/git.md) |
| 基础工具 | GitHub | [github.md](./foundation/github.md) |
| 基础工具 | Markdown | [markdown.md](./foundation/markdown.md) |
| 基础工具 | VitePress | [vitepress.md](./foundation/vitepress.md) |
| 基础工具 | Python | [python.md](./foundation/python.md) |
| 基础工具 | Go（Golang） | [golang.md](./foundation/golang.md) |
| 基础工具 | Java | [java.md](./foundation/java.md) |
| 基础工具 | Shell / PowerShell | [shell-powershell.md](./foundation/shell-powershell.md) |
| 基础工具 | systemd | [systemd.md](./foundation/systemd.md) |
| 基础工具 | 网络基础 | [networking.md](./foundation/networking.md) |
| 基础工具 | RESTful API | [restful-api.md](./foundation/restful-api.md) |
| 前端工程 | HTML | [html.md](./frontend/html.md) |
| 前端工程 | CSS | [css.md](./frontend/css.md) |
| 前端工程 | JavaScript | [javascript.md](./frontend/javascript.md) |
| 前端工程 | Ajax / Fetch | [ajax.md](./frontend/ajax.md) |
| 前端工程 | TypeScript | [typescript.md](./frontend/typescript.md) |
| 前端工程 | Vue | [vue.md](./frontend/vue.md) |
| 前端工程 | React | [react.md](./frontend/react.md) |
| 云原生 | TKE on TCE | [tke-on-tce.md](./cloud-native/tke-on-tce.md) |
| 云原生 | Docker | [docker.md](./cloud-native/docker.md) |
| 云原生 | Docker Compose | [docker-compose.md](./cloud-native/docker-compose.md) |
| 云原生 | Kubernetes | [kubernetes.md](./cloud-native/kubernetes.md) |
| 云原生 | etcd | [etcd.md](./cloud-native/etcd.md) |
| 云原生 | Calico | [calico.md](./cloud-native/calico.md) |
| 云原生 | Cilium | [cilium.md](./cloud-native/cilium.md) |
| 云原生 | Helm | [helm.md](./cloud-native/helm.md) |
| 云原生 | NGINX / Ingress / Gateway API | [nginx-ingress.md](./cloud-native/nginx-ingress.md) |
| 云原生 | Traefik | [traefik.md](./cloud-native/traefik.md) |
| 云原生 | 微服务 | [microservices.md](./cloud-native/microservices.md) |
| 云原生 | Rancher | [rancher.md](./cloud-native/rancher.md) |
| 云原生 | Harbor | [harbor.md](./cloud-native/harbor.md) |
| 云原生 | Istio | [istio.md](./cloud-native/istio.md) |
| 云原生 | KubeSphere | [kubesphere.md](./cloud-native/kubesphere.md) |
| 云原生 | Kubeflow | [kubeflow.md](./cloud-native/kubeflow.md) |
| 虚拟化与私有云 | VMware vSphere | [vsphere.md](./virtualization-private-cloud/vsphere.md) |
| 虚拟化与私有云 | OpenStack | [openstack.md](./virtualization-private-cloud/openstack.md) |
| 虚拟化与私有云 | KVM 虚拟化 | [kvm.md](./virtualization-private-cloud/kvm.md) |
| 虚拟化与私有云 | 华为 FusionSphere / FusionCompute | [fusionsphere.md](./virtualization-private-cloud/fusionsphere.md) |
| 虚拟化与私有云 | 腾讯专有云 TCE 全栈地图 | [tencent-tce.md](./virtualization-private-cloud/tencent-tce.md) |
| 虚拟化与私有云 | TCE IaaS | [tce-iaas.md](./virtualization-private-cloud/tce-iaas.md) |
| 虚拟化与私有云 | TCE 运营、运维与安全 | [tce-operations-security.md](./virtualization-private-cloud/tce-operations-security.md) |
| 存储与数据保护 | TCE 存储与数据保护 | [tce-storage.md](./storage-data-protection/tce-storage.md) |
| 数据与 AI | TDSQL-C MySQL | [tdsql-mysql.md](./data-ai/tdsql-mysql.md) |
| 数据与 AI | Apache Pulsar | [apache-pulsar.md](./data-ai/apache-pulsar.md) |
| 数据与 AI | TCE 数据库、缓存、消息与数据平台地图 | [tce-data-middleware.md](./data-ai/tce-data-middleware.md) |
| 存储与数据保护 | IBM Storage | [ibm-storage.md](./storage-data-protection/ibm-storage.md) |
| 存储与数据保护 | Dell EMC VPLEX | [dell-emc-vplex.md](./storage-data-protection/dell-emc-vplex.md) |
| 存储与数据保护 | Dell EMC VMAX | [dell-emc-vmax.md](./storage-data-protection/dell-emc-vmax.md) |
| 存储与数据保护 | Brocade 6510 | [brocade-6510.md](./storage-data-protection/brocade-6510.md) |
| 存储与数据保护 | Ceph | [ceph.md](./storage-data-protection/ceph.md) |
| 存储与数据保护 | 华为 OceanStor | [huawei-oceanstor.md](./storage-data-protection/huawei-oceanstor.md) |
| 存储与数据保护 | 爱数 AnyStorage | [aishu-anystorage.md](./storage-data-protection/aishu-anystorage.md) |
| 中间件与应用平台 | IBM WebSphere | [websphere.md](./middleware-application-platform/websphere.md) |
| 中间件与应用平台 | Apache Tomcat | [tomcat.md](./middleware-application-platform/tomcat.md) |
| 可观测性 | Prometheus | [prometheus.md](./observability/prometheus.md) |
| 可观测性 | Zabbix | [zabbix.md](./observability/zabbix.md) |
| 可观测性 | Grafana | [grafana.md](./observability/grafana.md) |
| 可观测性 | OpenTelemetry | [opentelemetry.md](./observability/opentelemetry.md) |
| 可观测性 | Alertmanager | [alertmanager.md](./observability/alertmanager.md) |
| 可观测性 | Loki | [loki.md](./observability/loki.md) |
| 可观测性 | Elasticsearch | [elasticsearch.md](./observability/elasticsearch.md) |
| 可观测性 | VictoriaMetrics | [victoriametrics.md](./observability/victoriametrics.md) |
| 自动化 | Ansible | [ansible.md](./automation/ansible.md) |
| 自动化 | Terraform | [terraform.md](./automation/terraform.md) |
| 自动化 | GitHub Actions | [github-actions.md](./automation/github-actions.md) |
| 自动化 | CI/CD | [cicd.md](./automation/cicd.md) |
| 自动化 | Runbook Automation | [runbook-automation.md](./automation/runbook-automation.md) |
| 自动化 | n8n | [n8n.md](./automation/n8n.md) |
| 自动化 | GitLab 与 GitLab CI/CD | [gitlab.md](./automation/gitlab.md) |
| 自动化 | Jenkins | [jenkins.md](./automation/jenkins.md) |
| 自动化 | Apache Maven | [maven.md](./automation/maven.md) |
| 自动化 | Nexus Repository | [nexus-repository.md](./automation/nexus-repository.md) |
| 自动化 | SonarQube | [sonarqube.md](./automation/sonarqube.md) |
| 架构与方案设计 | 系统架构与技术方案设计 | [architecture-solution-design.md](./architecture-delivery/architecture-solution-design.md) |
| 架构与方案设计 | IT 项目管理 / PMP | [it-project-management-pmp.md](./architecture-delivery/it-project-management-pmp.md) |
| 架构与方案设计 | FDE 岗位技术栈与实战路线 | [forward-deployed-engineer-role.md](../interview/forward-deployed-engineer-role.md) |
| 安全与合规 | 网络安全等级保护（等保 2.0） | [mlps.md](./security-compliance/mlps.md) |
| 安全与合规 | JumpServer | [jumpserver.md](./security-compliance/jumpserver.md) |
| 数据与 AI | MySQL / SQL | [mysql-sql.md](./data-ai/mysql-sql.md) |
| 数据与 AI | Oracle Database | [oracle.md](./data-ai/oracle.md) |
| 数据与 AI | PostgreSQL | [postgresql.md](./data-ai/postgresql.md) |
| 数据与 AI | MongoDB | [mongodb.md](./data-ai/mongodb.md) |
| 数据与 AI | Redis | [redis.md](./data-ai/redis.md) |
| 数据与 AI | Kafka | [kafka.md](./data-ai/kafka.md) |
| 数据与 AI | Apache ActiveMQ | [activemq.md](./data-ai/activemq.md) |
| 数据与 AI | RabbitMQ | [rabbitmq.md](./data-ai/rabbitmq.md) |
| 数据与 AI | Apache ZooKeeper | [zookeeper.md](./data-ai/zookeeper.md) |
| 数据与 AI | Apache Hadoop | [hadoop.md](./data-ai/hadoop.md) |
| 数据与 AI | Apache Hive | [hive.md](./data-ai/hive.md) |
| 数据与 AI | Apache HBase | [hbase.md](./data-ai/hbase.md) |
| 数据与 AI | Apache Spark | [spark.md](./data-ai/spark.md) |
| 数据与 AI | Apache Flink | [flink.md](./data-ai/flink.md) |
| 数据与 AI | Apache HAWQ（已退休） | [hawq.md](./data-ai/hawq.md) |
| 数据与 AI | pandas | [pandas.md](./data-ai/pandas.md) |
| 数据与 AI | 机器学习 | [machine-learning.md](./data-ai/machine-learning.md) |
| 数据与 AI | scikit-learn | [scikit-learn.md](./data-ai/scikit-learn.md) |
| 数据与 AI | TensorFlow | [tensorflow.md](./data-ai/tensorflow.md) |
| 数据与 AI | PyTorch | [pytorch.md](./data-ai/pytorch.md) |
| 数据与 AI | Transformer | [transformer.md](./data-ai/transformer.md) |
| 数据与 AI | Ollama | [ollama.md](./data-ai/ollama.md) |
| 数据与 AI | FastAPI | [fastapi.md](./data-ai/fastapi.md) |
| 数据与 AI | LLM / OpenAI API | [llm-openai.md](./data-ai/llm-openai.md) |
| 数据与 AI | LangChain | [langchain.md](./data-ai/langchain.md) |
| 数据与 AI | LangGraph | [langgraph.md](./data-ai/langgraph.md) |
| 数据与 AI | Dify | [dify.md](./data-ai/dify.md) |
| 数据与 AI | RAG | [rag.md](./data-ai/rag.md) |
| 数据与 AI | 向量数据库 | [vector-database.md](./data-ai/vector-database.md) |
| SRE/AIOps | SLI / SLO / SLA | [sli-slo-sla.md](./sre-aiops/sli-slo-sla.md) |
| SRE/AIOps | 告警治理 | [alert-governance.md](./sre-aiops/alert-governance.md) |
| SRE/AIOps | 事件响应 | [incident-response.md](./sre-aiops/incident-response.md) |
| SRE/AIOps | Runbook | [runbook.md](./sre-aiops/runbook.md) |
| SRE/AIOps | RCA 根因分析 | [rca.md](./sre-aiops/rca.md) |
| SRE/AIOps | 变更管理 | [change-management.md](./sre-aiops/change-management.md) |
| SRE/AIOps | AIOps 闭环 | [aiops-loop.md](./sre-aiops/aiops-loop.md) |

## 待继续拆分

当前技术栈清单已经全部拆分完成。后续如果学习中新增技术，比如 Thanos、ClickHouse、Airflow、Argo CD，再继续按“一技术一文件”追加。

## 写作规则

- 只引用官方链接和高可信资料，不复制官方全文。
- 每篇都要能让零基础读者照着做第一个实验。
- 每篇都要说明它在 AIOps 链路中的作用。
- 每篇最后必须有“学习证据”，方便持续记录到 GitHub。
