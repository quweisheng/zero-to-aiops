# 第一课、面试题与工作坊复核记录

2026-12-14 · 本表列出 115 门新增讲义的交叉审读要点。组名指本次分工的 AI 审校角色，不代表真人专家认证。每项对应单独文件的正文摘要，改稿后要重新复核。

纸笔推演检查题设、计算和追问；工作坊列注明本地运行范围。横线表示这门课没有新增长篇工作坊。原教材的八项审读见[原教材评测](./teaching-review.md)，网站合并后的[篇幅进度](./teaching-coverage.md)另列。三者均不代表读者通过考试或真实产品验收。

| 课程 | 第一课和模拟面试 | 实战工作坊 |
|---|---|---|
| [系统架构与技术方案设计深讲](./architecture-delivery/architecture-solution-design.md) | 数据组：甲均值 1.4 秒、乙 1.888 秒，达标 90 与 96；失一机房后 2×18<40 的容量边界成立。 | — |
| [IT 项目管理 / PMP 深讲](./architecture-delivery/it-project-management-pmp.md) | 数据组：关键路径 3+4+2=9 天，五天并行工作留两天浮动；区分审批风险与逾期问题。 | — |
| [Ansible](./automation/ansible.md) | 数据组：两遍操作验幂等、同处理器多次通知有集中执行限定，失败主机未执行处理器的分支已解释。 | — |
| [CI/CD](./automation/cicd.md) | 数据组：测试通过与用户读到价格分开取证；同提交不等于同制品，部署互斥外另校验批准目标。 | — |
| [GitHub Actions](./automation/github-actions.md) | 数据组：needs 只定义依赖，制品才负责文件交接；核实部署提交后仍需页面和索引标记。 | — |
| [GitLab 与 GitLab CI/CD 深讲](./automation/gitlab.md) | 数据组：同一 Runner 必须具备全部标签；needs 制品来源和跨项目资源锁边界未混用。 | — |
| [Jenkins 技术栈深讲](./automation/jenkins.md) | 数据组：单签名槽决定 9:20 完成；每小时 12 次各十分钟，目标 70% 占用需至少 3 个位置。 | — |
| [Apache Maven 技术栈深讲](./automation/maven.md) | 数据组：等标识同作用域前提下，二层近于三层；依赖仲裁、打包结果和运行时类来源分开排查。 | Java 课交叉审校：校正票种和口述时限，从原文提取三份项目描述、四份源码，在 Maven 3.9.16 与 JDK 24 上按目标 17 使用现有缓存离线复跑：三模块四测通过，缺库和旧库各报预期错误，漏测拒绝，改票价后四测中两项失败，恢复后票价 300。复核选择模块与上游参数、站点回执 3→0→4。未测联网首次下载、JDK 17 真机和现场发布。 |
| [n8n 技术栈深讲](./automation/n8n.md) | 数据组：三次送达只开一张工单；同事件的恢复不能被去重掉，旧消息不应重新打开。 | 课程编辑交叉审校：核对合并保留侧、空输入、排序后关联与指纹边界，修正临期张数及剩余秒数取整。独立提取两段离线 JavaScript、两段注入合成输入的节点逻辑及三段 JSON；复跑得到草稿 2、人工 1、观察 1，五组坏输入拒收，排序来源 3/0/1/2，翻页九例符合预期。复算六千键分批 120 次、六百误派扣除两条真实缺失剩 598 项。未实际运行 n8n 画布或外发。 |
| [Nexus Repository 深讲](./automation/nexus-repository.md) | 数据组：外网中断按客户端本地、托管、代理缓存区分可用性，回收前核查依赖和恢复。 | — |
| [Runbook Automation](./automation/runbook-automation.md) | 数据组：题干已修为两次提醒与一次审批；执行前已恢复或未知均不得自动写入。 | — |
| [SonarQube 技术栈深讲](./automation/sonarqube.md) | 数据组：上传成功不是质量门通过；9:01 未知，9:05 五个问题超出示例上限两个。 | — |
| [Terraform](./automation/terraform.md) | 数据组：改资源地址与改输入变量名后果分开；moved 声明应经计划确认，状态恢复不等于数据恢复。 | — |
| [Calico 深讲](./cloud-native/calico.md) | 数据组：8080、9090 入出两端取交集，新增标准允许规则按并集合并，已与 Calico 自定义策略区分。 | — |
| [Cilium 深讲](./cloud-native/cilium.md) | 数据组：三张卡按参与身份计算的标签区分两类，不把 Hubble 无记录当成未发包。 | — |
| [Docker Compose 精讲](./cloud-native/docker-compose.md) | 数据组：宿主 15432 与同一默认网络内的 db:5432 区分准确，健康等待不代替重连。 | — |
| [Docker](./cloud-native/docker.md) | 数据组：核对停止、移除容器后可写层和卷的不同生命周期，以及新空卷复制默认行为。 | 容器编排课交叉审校：通读值班牌工作坊，修正独立终端预检、东西副本隔离对照和只做基础实验时的收课版本。修后重验 15 段 Bash 语法、24 条离线判断、14 次本机回环请求和启动坏表拒绝；用内存替身提供表内容，未连 Docker 引擎，未实测镜像构建、挂载与跨容器解析。 |
| [etcd 深讲](./cloud-native/etcd.md) | 数据组：修订号 18 到 21 可由其他键推进；事务比较与写入原子，历史压缩后需重建快照。 | — |
| [Harbor 深讲](./cloud-native/harbor.md) | 数据组：追查 stable 移动与实际运行摘要，区分多平台索引和单平台清单；回收前有回退保护。 | — |
| [Helm](./cloud-native/helm.md) | 数据组：首次安装的命令行覆盖到 2，硬编码模板不引用参数；回滚产生新修订，不假定旧数据库仍兼容。 | — |
| [Istio 深讲](./cloud-native/istio.md) | 数据组：十个样本两次命中新版本，40/1000 与 40/10000 的错误率口径可复算。 | — |
| [Kubeflow 技术栈深讲](./cloud-native/kubeflow.md) | 数据组：四十分钟比两秒为 1200 倍，识别缓存复用不等于训练提速；四卡分散不等于同机两卡。 | — |
| [Kubernetes](./cloud-native/kubernetes.md) | 数据组：标签选中两份、常规可用一份；三份单机 40 笔剩两份仅 80，无法承接 90。 | Linux 课交叉审校：通读三场实验并核对 EndpointSlice 去重、拓扑分布、扩缩容缺样与本地转发条件。修正缺回执时的证据来源，补退出码为零仍未验收的反例。修后提取三段 Node.js，复跑 12 个情境，含两次预期非零、回环拒连、错误价格与 404；未连真实集群。 |
| [KubeSphere 深讲](./cloud-native/kubesphere.md) | 数据组：界面空列表按集群、身份和筛选范围验证；区分缺指标与零错误，未要求借用同事账号。 | — |
| [微服务深讲](./cloud-native/microservices.md) | 数据组：最多 3×3=9 次调用，不能推定九次扣减；2 秒总预算扣除 700 毫秒后剩 1300 毫秒。 | — |
| [NGINX / Ingress / Gateway API](./cloud-native/nginx-ingress.md) | 数据组：限定 location 前缀且无变量/改写，对 proxy_pass 带 URI 与不带 URI 的路径结果复算。 | — |
| [Rancher 深讲](./cloud-native/rancher.md) | 数据组：总调度与下游业务可独立，连接配置可能仍经同一代理，管理备份不代表业务恢复。 | — |
| [TKE on TCE 技术栈深讲](./cloud-native/tke-on-tce.md) | 数据组：物理机共享失效范围明确；每机两份时失一台剩 80，高于示例 60，未外推存储可用。 | — |
| [Traefik 技术栈深讲](./cloud-native/traefik.md) | 数据组：/board 与 /boardroom 前缀反例、去前缀后图片再次发起请求的路径推导自洽。 | — |
| [Apache ActiveMQ 技术栈深讲：Classic 与 Artemis](./data-ai/activemq.md) | 课程编辑：修正投递、建单、确认三列顺序，核对先确认造成丢单与 Classic 重投边界。 | — |
| [Apache Pulsar 技术栈深讲](./data-ai/apache-pulsar.md) | 课程编辑：两订阅欠七次工作而仅五个编号；九万条按净速度每秒一百五十条消化需十分钟。 | — |
| [Dify 技术栈深讲](./data-ai/dify.md) | 课程编辑：区分文件入库、检索命中、绑定模型输入和实际引用四个节点，检查依赖回退。 | — |
| [FastAPI](./data-ai/fastapi.md) | 课程编辑：四组输入仅甲合格；核对非空和非负的额外限制以及固定路径被动态路由先匹配。 | — |
| [Apache Flink 深讲](./data-ai/flink.md) | 课程编辑：按左闭右开窗口排除整点记录，校对迟到后的总值二不能再加初值一。 | — |
| [Apache Hadoop 深讲](./data-ai/hadoop.md) | 课程编辑：复算三块和三百块的三份内容均为九百 MiB，补全 HDFS 原名。 | — |
| [Apache HAWQ 存量运维与迁移深讲](./data-ai/hawq.md) | 课程编辑：七十秒由最慢执行单元决定，均分只作理想假设；核对搬运和老系统迁移边界。 | — |
| [Apache HBase 深讲](./data-ai/hbase.md) | 课程编辑：核对键范围以字节排序、时间定宽的前提，四桶查找成本与同一设备热写的反例成立。 | — |
| [Apache Hive 深讲](./data-ai/hive.md) | 课程编辑：让标题和三十个目录的题面一致，检查按到达日和按发生日筛选的差异。 | — |
| [Kafka](./data-ai/kafka.md) | 课程编辑：核对读取到六、连续落库到四时下一安全位置是五，外部写库不受消息事务自动保护。 | — |
| [LangChain 技术栈深讲](./data-ai/langchain.md) | 课程编辑：对照双候选工单的澄清条件、工具回执配对以及限轮终止，不将工具成功等同于答案有效。 | 基础设施组：通读 7 站，复算 13/1000、20/1000 边界、误送比例 4/40 和 4/60、高峰 600 项积压；从正文提取三段 Python 在独立环境复跑 4 个判定、2 个工具回执及 20 项样例；澄清复制哪行、还原步骤和查询早于数据收齐 55 秒。模拟结果不代表真实模型或生产闭环。 |
| [LangGraph](./data-ai/langgraph.md) | 课程编辑：核实动态中断恢复会重新进入节点，发送和等待分开仍有外部动作与记账间隙。 | — |
| [LLM / OpenAI API](./data-ai/llm-openai.md) | 课程编辑：确认函数调用请求不等于工具执行，按调用标识匹配，检查结构约束和事实验证的差别。 | — |
| [机器学习](./data-ai/machine-learning.md) | 课程编辑：复算百分之四十精确率、百分之八十召回率和二百六十分钟加权成本。 | — |
| [MongoDB 技术栈深讲](./data-ai/mongodb.md) | 课程编辑：复核单文档原子更新与旧值覆盖差别，版本条件应与更新同一次执行。 | — |
| [MySQL / SQL](./data-ai/mysql-sql.md) | 课程编辑：检查服务在前的联合索引适用条件以及时间相同时需稳定次序，计划估计未当实测。 | — |
| [Ollama 技术栈深讲](./data-ai/ollama.md) | 课程编辑：核对三十亿纳秒等于三秒，六十词元两次生成速度相同、总时长差在装载。 | — |
| [Oracle Database 深讲](./data-ai/oracle.md) | 课程编辑：同一语句快照合计一百，跨语句可拼出一百一十；区分撤销与重做记录。 | — |
| [pandas](./data-ai/pandas.md) | 课程编辑：补出缺失标记与完整对照式，复算四行按分组及列计数后为二、已知耗时均值约五点三三。 | — |
| [PostgreSQL 深讲](./data-ai/postgresql.md) | 课程编辑：区分按语句与同事务快照，清理后空间可复用不等于文件立即缩小。 | — |
| [PyTorch 技术栈深讲](./data-ai/pytorch.md) | 课程编辑：明确系数为一的求导点，复算梯度负十六、两种步长损失零点六四和七百八十四。 | — |
| [RabbitMQ 深讲](./data-ai/rabbitmq.md) | 课程编辑：核对不可路由的消息也可能获得发布确认，已投递未确认与待投递分别统计。 | — |
| [RAG](./data-ai/rag.md) | 课程编辑：核对正式环境手册撤销后应拒答，六除以八的前提明确限定命中集合。 | — |
| [Redis](./data-ai/redis.md) | 课程编辑：核对先读库后回填可跨过删键重建旧值，两千次每秒与百毫秒窗口推算两百次。 | — |
| [scikit-learn](./data-ai/scikit-learn.md) | 课程编辑：复算训练均值二十和混入未来后的五十；切分隔离按时间而非固定行数。 | — |
| [Apache Spark 深讲](./data-ai/spark.md) | 课程编辑：复算两张三行表关联产生五行；广播不会消除一对多关系。 | — |
| [Tencent TCE 数据库、缓存、消息与数据平台技术地图](./data-ai/tce-data-middleware.md) | 课程编辑：核对跨库版本乱序下全量快照与增量的处理不同，不假定现场已交付具体产品。 | — |
| [Tencent TDSQL-C MySQL 技术栈深讲](./data-ai/tdsql-mysql.md) | 课程编辑：区分新连接可用、只读重试与提交结果未知，产品切换时间未用普通数据库实验替代。 | — |
| [TensorFlow 深讲](./data-ai/tensorflow.md) | 课程编辑：复核预处理三十变为一，重复处理会变成负一点九，核对推理字段顺序。 | — |
| [Transformer 技术栈深讲](./data-ai/transformer.md) | 课程编辑：加权示例分别得到五和三，区分输入两两匹配规模与端到端耗时。 | — |
| [向量数据库](./data-ai/vector-database.md) | 课程编辑：验证两个点按距离和方向会逆序，四个重合邻居对应前五召回百分之八十。 | — |
| [Apache ZooKeeper 深讲](./data-ai/zookeeper.md) | 课程编辑：区分断线和会话过期，核对新任期生效前的旧请求风险及四票仍只能损失一票。 | — |
| [Git 深讲](./foundation/git.md) | 基础设施组：核对当前提交、暂存区、工作区的 10/30/60 快照与普通提交后 30/30/60；两种 diff 的比较范围一致。 | — |
| [GitHub](./foundation/github.md) | 基础设施组：检查丙虽构建成功但待批准，访客仍见甲的三段推导；回退授权和同环境互斥没有被误当成提交顺序。 | — |
| [Go（Golang）深讲](./foundation/golang.md) | 基础设施组：核查三人只接一份后无缓冲仍两人等待；容量一最多再放一份，取消与发送同时就绪无优先承诺。 | — |
| [Java 技术栈深讲](./foundation/java.md) | 基础设施组：复算 2 个常设线程、3 个队列位和 6 个临时线程，共容纳 11 单，第 12 单拒绝；净积压每分钟 120 单。 | 容器课交叉审校：通读并校正售座题与毕业题的顺序前提。JDK 24 指定目标 21，独立编译原文 10 份源码、运行 17 次，核验抢座成功数 2→1、两种超时后仍发生写入、复用线程串号及清理、关闭异常顺序、录制窗口和新旧库。反汇编核实方法描述不同及旧库异常；非 JDK 21 真机结果，数据库、多实例和容量属推演。 |
| [Linux 深讲](./foundation/linux.md) | 基础设施组：核对文件名、打开引用和链接数三者；df 统计整个文件系统而 du 限定目录，差值不当成泄漏量。 | 容器课交叉审校：通读十二站、九组面试与迁移题，修正日历定时器补触发条件、八点前交易边界和进程启动节拍。11 段 Python 语法通过，Windows 实跑其中 6 段，复核共享偏移、非阻塞管道、控制组计算、缓冲、流式读写与版本拒绝，Git Bash 实跑管道默认退出 0、严格退出 7、补数后输出 12；未实测 Linux 专属替换、权限、进程文件系统及 systemd。 |
| [Markdown](./foundation/markdown.md) | 基础设施组：检查外层四个反引号容纳三个内层反引号、起始围栏缺失影响标题解析，区分正文索引和目录。 | — |
| [网络基础](./foundation/networking.md) | 基础设施组：把含混的首字节描述改成响应开始，明确不代表下载完成；20、60、140、740 相减得到 20、40、80、600。 | — |
| [Python](./foundation/python.md) | 基础设施组：检查字符串“订单中心”会被按四个元素遍历，空列表 all 返回真需另查非空，逐行解析限于整行记录格式。 | 容器编排课交叉审校：通读并复核对账方向、无重发样本和缺卡后恢复；按 15 个 Python 代码块组装临时项目，六项测试通过，改坏重复判断后冲突测试按预期失败。复跑替换前后故障、缺卡拒发、只读查错库不创建、三钟 180/120 秒、连续位置 1/1/1/1/3/5 与重开状态。复算单写 48 秒、材料 44 兆、图书室收七重一。未实测跨机接管、断电和外部通知。 |
| [RESTful API 技术栈深讲](./foundation/restful-api.md) | 基础设施组：确认 PUT 幂等针对预期效果、POST 需业务去重、202 仅说明已受理；重复登记与重复执行分别处置。 | — |
| [Shell / PowerShell](./foundation/shell-powershell.md) | 基础设施组：核查大于十的 9/10/11/100 样本，区分 Bash 管道退出与 PowerShell 外部程序退出码。 | — |
| [systemd](./foundation/systemd.md) | 基础设施组：复核 After 与 Requires 区别、notify 就绪条件，补全 systemctl daemon-reload 和隔离部署前提，区别重读定义与重启应用。 | — |
| [VitePress](./foundation/vitepress.md) | 基础设施组：核对根目录资源与站点前缀，HTTP 200 也可能返回首页而非脚本，实际地址与响应类型须一起核查。 | — |
| [Ajax 技术栈深讲](./frontend/ajax.md) | 基础设施组：复算上海 300 毫秒、北京 900 毫秒，确认完成、错误和加载态都核对当前轮次，204 不强制解码。 | — |
| [CSS 技术栈深讲](./frontend/css.md) | 基础设施组：复算 328 整体宽与 border-box 内容宽 272/292；min-width 处理弹性子项不能代替长文本策略。 | — |
| [HTML 技术栈深讲](./frontend/html.md) | 基础设施组：核查原生表单仅有第一项进入，禁用与只读不同；id 不等于 name，重复键用 getAll。 | — |
| [JavaScript 技术栈深讲](./frontend/javascript.md) | 基础设施组：确认 Promise.all 快速拒绝不自动取消其他任务，补明固定 15 秒耗时与 10 秒轮询最多并行两个，不能据此推出无限积压。 | — |
| [React 技术栈深讲](./frontend/react.md) | 基础设施组：核对 key 在同父级配合同类组件识别状态，真正卸载不保留草稿；修正标题“串行”与草稿错位的歧义。 | — |
| [TypeScript 技术栈深讲](./frontend/typescript.md) | 基础设施组：核查非空字符串“0”为真、as 断言不校验运行时输入；编译穷尽检查不能证明未知服务端状态合法。 | — |
| [Vue 技术栈深讲](./frontend/vue.md) | 基础设施组：复核甲乙甲切换后重复订阅数量为三，区分旧甲与新甲需轮次，异步连接建立之前登记清理。 | — |
| [Apache Tomcat 技术栈深讲](./middleware-application-platform/tomcat.md) | 数据组：一百笔分五批各半秒，末批等待两秒；120 个库连接按四、五实例分成 30、24。 | — |
| [IBM WebSphere 技术栈深讲](./middleware-application-platform/websphere.md) | 数据组：四笔请求版本二一一二，配置同步不能证明运行版本；组成单元冲突未直接建议清理目录。 | 数据组：独立阅读全文并从 Markdown 提取两段 Python，以 Python 3.12.14 实跑四类制品与五组成员检查，逐行输出符合预期；复核 21:10 最迟决策、节点滚动剩余 56 次/秒与预热后 44 次/秒、组合单元关系未知先停写的依据。未操作实际 WebSphere。 |
| [Alertmanager](./observability/alertmanager.md) | 平台组：按服务、服务机房、再加机器名，各得两封、三封、四封，告警身份与通知分组没有混同；抑制考虑了空标签。 | — |
| [Elasticsearch](./observability/elasticsearch.md) | 平台组：逐词核对课堂小写分析器与全文、精确、短语查询差异，默认 match 不保证两词同时满足。 | — |
| [Grafana 精讲](./observability/grafana.md) | 平台组：核对零点八与八十两种百分比显示单位；四点末值八十、均值九十五与按请求量加权不同。 | — |
| [Grafana Loki](./observability/loki.md) | 平台组：核对分流数三、四和一万零四，限定时间选稳定标签再筛正文；历史标签不会随采集配置回退自动改写。 | — |
| [OpenTelemetry](./observability/opentelemetry.md) | 平台组：核对五秒、三秒、一秒嵌套时长不可相加，父子标识传播与导出缺失分层，采样不等于总量。 | — |
| [Prometheus 精讲](./observability/prometheus.md) | 平台组：按指定重启点复算甲十四乙三十共四十四，先逐序列求速率再聚合，可见重置和未采集部分分开。 | — |
| [VictoriaMetrics](./observability/victoriametrics.md) | 平台组：复算断连积压一万两千、净消退三百需四十秒；将上限五百改为稳定实发五百，使精确时长条件成立。 | — |
| [Zabbix 深讲](./observability/zabbix.md) | 平台组：逐个核对七次回差状态，严格小于三百与包含三百相差一次；六千项提频后每秒从一百增至六百。 | — |
| [JumpServer 技术栈深讲](./security-compliance/jumpserver.md) | 平台组：核对十点零八分两会话重叠，不能仅凭共享目标账号归因；权限到期时区分既有连接与新连接。 | — |
| [网络安全等级保护（等保 2.0）深讲](./security-compliance/mlps.md) | 平台组：核对三份凭据中仅一台符合当日条件；明确该内部统计不代表正式测评或法定周期。 | — |
| [AIOps 闭环](./sre-aiops/aiops-loop.md) | 平台组：核对同地区新旧各百笔失败十二、十三不能证明新版独有缺陷，限流后完成量与失败量同时核对。 | — |
| [告警治理](./sre-aiops/alert-governance.md) | 平台组：复算十次减至两次少八成却漏掉丙；把未提供现场凭据的案例明确改成模拟事件。 | — |
| [变更管理](./sre-aiops/change-management.md) | 平台组：重算两版本整体百分之九与百分之一，按大文件分层都为百分之十；核对变式十八除以九十等于百分之二十。 | — |
| [事件响应](./sre-aiops/incident-response.md) | 平台组：验算西区九百容量承接七百加四百会超两百，最初十次抽测不可推到所有用户。 | — |
| [RCA 根因分析](./sre-aiops/rca.md) | 平台组：检查九点五十八分已有异常时十点发布不能作为初始原因；队列未清与独立依赖异常均有区分证据。 | — |
| [Runbook](./sre-aiops/runbook.md) | 平台组：复算下游每分钟七十、流入六十，净消退十，三百件至少三十分钟；下游上限五十时停止扩容分支。 | — |
| [SLI / SLO / SLA](./sre-aiops/sli-slo-sla.md) | 平台组：核对两千笔允许两次失败、预算速率二十倍；补清后续三千笔的两条起算分支，分别剩一笔或零笔。 | — |
| [爱数 AnyStorage 深讲](./storage-data-protection/aishu-anystorage.md) | 平台组：核对仅接入乙阵列不代表数据已迁移，主机路径冗余与后端数据副本分开判定。 | — |
| [Brocade 6510 光纤交换机深讲](./storage-data-protection/brocade-6510.md) | 平台组：复算甲端十分钟新增零、乙端新增十，复位和回绕另起基线；未凭接收错误断定单端口损坏。 | — |
| [Ceph 深讲](./storage-data-protection/ceph.md) | 平台组：核对三十除以三只是理论容量；跨三个主机的放置规则缺一主机时，加现有盘不能补足独立故障域。 | — |
| [Dell EMC VMAX 深讲](./storage-data-protection/dell-emc-vmax.md) | 平台组：复算池余量十格、保留四格、日增两格时三天到预警；检查屏蔽视图及回收不即时的条件。 | — |
| [Dell EMC VPLEX 深讲](./storage-data-protection/dell-emc-vplex.md) | 平台组：复算双侧独立支取合计一百四十，明确见证不等于第三份数据，模拟并非设备实际仲裁。 | — |
| [FastDFS 深讲](./storage-data-protection/fastdfs.md) | 平台组：核对本地只读且无回源假设下第二秒甲有乙无、第五秒乙可读；业务登记与上传确认拆分核验。 | 平台组：独立跑两段 Python 程序及只到甲、来源摘要异常变体，验证事务边界与中止。对照 V6.18.1 源码确认先获取调度连接再选址、同步索引与位移分开；复算每日二百五十二吉字节、追赶六十或九十分钟、缓存省八成请求但只省约二成八字节，澄清九点零四分首次失败时间；未实测真实集群。 |
| [华为 OceanStor 深讲](./storage-data-protection/huawei-oceanstor.md) | 平台组：区分卷标称容量和文件系统可用空间，复算余两格，明确不能将反向缩容视作通用回退。 | — |
| [IBM Storage 深讲](./storage-data-protection/ibm-storage.md) | 平台组：按十进制复算传输两小时、准备及核验五十分钟，预计八点五十分交付；明确产品家族边界。 | — |
| [Tencent TCE 存储与数据保护技术栈深讲](./storage-data-protection/tce-storage.md) | 平台组：检查数据库九点记录与九点十分附件错位，复算十万个对象每秒一百次至少一千秒，未将公有云手册当作私有云实证。 | — |
| [华为 FusionSphere / FusionCompute 技术栈深讲](./virtualization-private-cloud/fusionsphere.md) | 平台组：核对部分预约成功不能证明三主机全正常；按单一宿主容量，六和八不能合并承载需求十的虚拟机。 | — |
| [KVM 虚拟化深讲](./virtualization-private-cloud/kvm.md) | 平台组：核对四核无额外硬件线程时八个并发需求需排队；热迁移的脏页产生速率和有效传输速度比较有条件限定。 | — |
| [OpenStack 深讲](./virtualization-private-cloud/openstack.md) | 平台组：甲缺内存乙缺网络，单节点无法落位；核对调度职责与端口、卷残留先查归属再处理。 | — |
| [Tencent TCE IaaS 技术栈深讲](./virtualization-private-cloud/tce-iaas.md) | 平台组：依交替分发设定六次中三次失败；正常节点每秒五百无法直接承接七百，健康页与真实订单区分明确。 | — |
| [Tencent TCE 运营、运维与安全技术栈深讲](./virtualization-private-cloud/tce-operations-security.md) | 平台组：区分受理、完成和审计事件，补重复记录不能替代丙丁，授权与采集异常均有证据分支。 | — |
| [腾讯专有云 TCE 全栈技术地图](./virtualization-private-cloud/tencent-tce.md) | 平台组：复算单区可用每秒五百而峰值八百缺三百；明确本地备份和异地恢复交付证据不同。 | — |
| [VMware vSphere 深讲](./virtualization-private-cloud/vsphere.md) | 平台组：核对热迁移不等于断电后重启，两台上限二百、维护期再失去一台仅一百，不能承载一百八十。 | — |
