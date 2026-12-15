# AIOps 技术栈总清单

这个目录记录我从 0 学 AIOps 过程中会接触到的技术栈。它不是一次性背诵清单，而是一个长期学习地图：每学一项，就补充理解、配置、实验和踩坑记录。

## 第一天，拿一支笔就能开始

挑一门课，从页面最上面的“第一课”开始。比如在 [Linux](./foundation/linux.md) 里，先画出文件名指向哪份内容、程序还拿着哪份文件，再猜删掉文件名以后空间会不会回来。能讲清楚你的预测，再打开[实验准备](./experiment-start.md)，跟着做一次，记下预期和实际不同的地方。

第二遍读时，可以直接从目录跳到“模拟面试”。先口述，展开答案后用另一种颜色补上遗漏的条件。最后拿“独立通关”的新输入重做，不照着示例抄。跨课程复习用[模拟面试合辑](../interview/tech-stack-practice.md)。

### 选一个你能从头做完的项目

第一次做项目，挑下面一行就好。先点左边做一次实验，把自己的输出存好，再点右边练答辩。回答时尽量指着自己的记录讲：“这里我本来以为……改了这一个条件，结果却是……所以还要检查……”。

| 你想动手解决的问题 | 做完后，请同学接着问 |
|---|---|
| [Linux：进程为什么仍读昨天的报表？](./foundation/linux.md#workshop) | [名字没变，怎样证明读的是哪份内容？](./foundation/linux.md#workshop-interview) |
| [Python：第二页抓取中断，还能接着做交接吗？](./foundation/python.md#workshop) | [各页都取完，为什么还会漏单？](./foundation/python.md#workshop-interview) |
| [Java：剧场最后一个座位卖给了两个人](./foundation/java.md#workshop) | [等待超时后能再卖一次吗？](./foundation/java.md#workshop-interview) |
| [Maven：售票台测试通过，到了车站却不能出票](./automation/maven.md#workshop) | [怎样证明实际交付的程序包含所需组件？](./automation/maven.md#workshop-interview) |
| [n8n：四张证书的巡检提醒为什么只发出三份？](./automation/n8n.md#workshop) | [总条数对得上，就能说明每份都发对了吗？](./automation/n8n.md#workshop-interview) |
| [Docker：容器健康，电话却转给昨天的值班人](./cloud-native/docker.md#workshop) | [同一份镜像为什么读出了不同的值班表？](./cloud-native/docker.md#workshop-interview) |
| [Kubernetes：门店里部分顾客查不到价格](./cloud-native/kubernetes.md#workshop) | [探针通过了，还要看哪些业务回执？](./cloud-native/kubernetes.md#workshop-interview) |
| [Git：两位编辑的稿子合起来怎么就不能播放了？](./foundation/git.md#workshop) | [没有文字冲突，还需要检查什么？](./foundation/git.md#workshop-interview) |
| [Jenkins：两位校对员都签了字，为什么还是发错版？](./automation/jenkins.md#workshop) | [怎样证明发布的是刚才校对的那一份？](./automation/jenkins.md#workshop-interview) |
| [RESTful API：站牌拼出了一张没发布过的时刻表](./foundation/restful-api.md#workshop) | [怎样确认下载的两段属于同一版？](./foundation/restful-api.md#workshop-interview) |
| [MySQL：自提柜的 17 元怎么被算成了 47 元？](./data-ai/mysql-sql.md#workshop) | [按金额去重为什么又少算了？](./data-ai/mysql-sql.md#workshop-interview) |
| [PostgreSQL：天文台只借了两小时，报表怎么多了一小时？](./data-ai/postgresql.md#workshop) | [跨月的预约还能防止重复占用吗？](./data-ai/postgresql.md#workshop-interview) |
| [Redis：还书机还在工作，值班台为什么标红？](./data-ai/redis.md#workshop) | [查到超时的下一刻收到心跳，还要派单吗？](./data-ai/redis.md#workshop-interview) |
| [pandas：两次十分钟的故障，为什么只算十四分钟？](./data-ai/pandas.md#workshop) | [少一站回执，能说全区可用率提高了吗？](./data-ai/pandas.md#workshop-interview) |
| [Transformer：接着听和从头听，为什么得到两种结论？](./data-ai/transformer.md#workshop) | [只对比最后一个位置，能发现偷看后文吗？](./data-ai/transformer.md#workshop-interview) |
| [scikit-learn：夜间转码该预留多少分钟？](./data-ai/scikit-learn.md#workshop) | [平均时间没变，为什么多了七次迟交？](./data-ai/scikit-learn.md#workshop-interview) |
| [PyTorch：泵站的两本日报分开算，为什么学反了？](./data-ai/pytorch.md#workshop) | [恢复训练后，如何判断下一步走得对不对？](./data-ai/pytorch.md#workshop-interview) |
| [FastAPI：地图校样只改一行，为什么整册被退回？](./data-ai/fastapi.md#workshop) | [两次修改都收到了成功回执，怎么还会少改一次？](./data-ai/fastapi.md#workshop-interview) |
| [Ollama：借书机没吐小票，助手却让读者去查账](./data-ai/ollama.md#workshop) | [两批向量维度一样，能否直接混用？](./data-ai/ollama.md#workshop-interview) |
| [向量数据库：机房回放台给足三张图，最近的那张去哪了？](./data-ai/vector-database.md#workshop) | [已经找来的卡片重新排序，能救回漏掉的第一名吗？](./data-ai/vector-database.md#workshop-interview) |
| [RAG：一段迟交的雨声，为什么需要两份出处？](./data-ai/rag.md#workshop) | [原文里能找到这句话，就可以引用了吗？](./data-ai/rag.md#workshop-interview) |
| [Dify：收到四张咨询单，第三人的答复到了第二人手里](./data-ai/dify.md#workshop) | [模型错误率下降，为什么南馆接到更多打错的电话？](./data-ai/dify.md#workshop-interview) |
| [LangGraph：字幕校对到一半，换班后能接着做吗？](./data-ai/langgraph.md#workshop) | [试制室已经收件，回单没到，再交会不会交两次？](./data-ai/langgraph.md#workshop-interview) |
| [机器学习：展厅只有十格，先存哪几张高清图？](./data-ai/machine-learning.md#workshop) | [点击概率最高，为什么还要让位？](./data-ai/machine-learning.md#workshop-interview) |
| [TensorFlow：两件包裹经过同样四站，哪一件要复核？](./data-ai/tensorflow.md#workshop) | [新进程能加载模型，就能认对站点吗？](./data-ai/tensorflow.md#workshop-interview) |
| [Kubeflow：夜里两点该给日志归档留多少空位？](./cloud-native/kubeflow.md#workshop) | [流水线编译成功，怎样发现上游交错了试卷？](./cloud-native/kubeflow.md#workshop-interview) |
| [大模型接口：海马直播究竟在哪一分钟恢复？](./data-ai/llm-openai.md#workshop) | [十二题答对十一题，为什么还不能上线？](./data-ai/llm-openai.md#workshop-interview) |
| [Prometheus：早班车开走了，站牌怎么还写着马上到？](./observability/prometheus.md#workshop) | [采集成功能证明站牌数据新鲜吗？](./observability/prometheus.md#workshop-interview) |
| [OpenTelemetry：收了两份稿，为什么有三次处理？](./observability/opentelemetry.md#workshop) | [全站总数都对，怎样查出两馆串单？](./observability/opentelemetry.md#workshop-interview) |
| [Grafana：开票前，剧场看板上绿色的零能信吗？](./observability/grafana.md#workshop) | [两张看板截图一样，故障也一样吗？](./observability/grafana.md#workshop-interview) |
| [Alertmanager：芦苇塘两台摄像头，领班怎么只看见一台？](./observability/alertmanager.md#workshop) | [领班收到恢复通知，另一台为什么还在告警？](./observability/alertmanager.md#workshop-interview) |
| [Loki：旧书修复室交来十一张记录，为什么只查回八张？](./observability/loki.md#workshop) | [怎样证明没漏掉同一时刻的日志？](./observability/loki.md#workshop-interview) |
| [VictoriaMetrics：渡口的闸机到底通过了几人？](./observability/victoriametrics.md#workshop) | [严格查询也成功，为什么仍可能漏掉一半码头？](./observability/victoriametrics.md#workshop-interview) |
| [Elasticsearch：西门的柜门真的卡住了吗？](./observability/elasticsearch.md#workshop) | [分片各报第一名，怎么会漏掉全校最常见的故障？](./observability/elasticsearch.md#workshop-interview) |
| [Zabbix：打印室的数字每分钟都在更新，为什么还是旧的？](./observability/zabbix.md#workshop) | [盘点号没动、告警消失、手机没响，分别该查哪一本账？](./observability/zabbix.md#workshop-interview) |
| [SLI / SLO / SLA：七次入场收到十一条回执，究竟几次按时进了课堂？](./sre-aiops/sli-slo-sla.md#workshop) | [只剩八十次余量，明天早八能换新播放器吗？](./sre-aiops/sli-slo-sla.md#workshop-interview) |
| [事件响应：开馆前，语音导览把游客带到了另一幅画前](./sre-aiops/incident-response.md#workshop) | [指挥交接时，技术人员说已经修好，为什么还不能解除？](./sre-aiops/incident-response.md#workshop-interview) |
| [告警治理：六张入场异常单，第一轮该打几通电话？](./sre-aiops/alert-governance.md#workshop) | [北区的不可用已经解除，为什么南区的工单才到？](./sre-aiops/alert-governance.md#workshop-interview) |
| [根因分析：剧场十二次查询，为什么有七次拿错节目单？](./sre-aiops/rca.md#workshop) | [回退后碰巧只剩一个厅访问，这能证明故障原因吗？](./sre-aiops/rca.md#workshop-interview) |
| [AIOps 闭环：字幕落后半分钟，申请的处理位究竟加上了吗？](./sre-aiops/aiops-loop.md#workshop) | [两项申请都写着结果未知，为什么一项已生效、一项没发生？](./sre-aiops/aiops-loop.md#workshop-interview) |
| [变更管理：琴房改约半小时，哪一张单让旧版回不去了？](./sre-aiops/change-management.md#workshop) | [两份确认、一次超时、后台说零行，谁能拿到琴房？](./sre-aiops/change-management.md#workshop-interview) |
| [Runbook：图书馆西门的活动时间为何对调？](./sre-aiops/runbook.md#workshop) | [收件号查不到，能否补发？](./sre-aiops/runbook.md#workshop-interview) |
| [Markdown：借伞处的“待擦干”怎么丢了？](./foundation/markdown.md#workshop) | [六项检查全过，为什么还不能交班？](./foundation/markdown.md#workshop-interview) |
| [GitHub：两份通过的改动合在一起，为什么只剩十五分钟参观？](./foundation/github.md#workshop) | [两份申请都通过了，怎么证明合并后还能用，而且真的已经发布？](./foundation/github.md#workshop-interview) |
| [VitePress：小岛观测簿有正文，为什么交班书签失灵了？](./foundation/vitepress.md#workshop) | [为什么能看到构建成功的提示，网页里却只剩标题？](./foundation/vitepress.md#workshop-interview) |
| [Shell / PowerShell：少了三只周转箱，为什么脚本说已经收齐？](./foundation/shell-powershell.md#workshop) | [明明少了三只，为什么直接运行返回十，换一个启动方式却只剩一？](./foundation/shell-powershell.md#workshop-interview) |
| [systemd：广播站为什么又念了昨天的稿子？](./foundation/systemd.md#workshop) | [启动请求返回零，谁能证明今天这版已经播出？](./foundation/systemd.md#workshop-interview) |
| [网络基础：票亭已出票，为什么只收到半张？](./foundation/networking.md#workshop) | [同样等了一秒半，慢在第一次回话前还是回话后？](./foundation/networking.md#workshop-interview) |
| [Go：别把没查到的货架填成零库存](./foundation/golang.md#workshop) | [两个人并发盘点，怎样保证每一张单都有去向？](./foundation/golang.md#workshop-interview) |
| [WebSphere：发版结果不明确](./middleware-application-platform/websphere.md#workshop) | [凭什么决定可以继续？](./middleware-application-platform/websphere.md#workshop-interview) |
| [FastDFS：报修附件版本冲突](./storage-data-protection/fastdfs.md#workshop) | [怎样避免旧照片抢回展示位？](./storage-data-protection/fastdfs.md#workshop-interview) |
| [LangChain：值班助手复核告警](./data-ai/langchain.md#workshop) | [缺少证据时，助手该如何回答？](./data-ai/langchain.md#workshop-interview) |

四万汉字是本阶段逐篇扩写目标，实际进展见[篇幅表](./teaching-coverage.md)。是否学会，用能否独立做出新例子检验。

## 精讲写作标准

2026-11-11 再次完整审读全部 115 篇，107 篇按问题修改，8 篇复评后保留已有合格深度，并完成最终版本的独立交叉审校。不把万字篇幅当作质量结论：每篇公开具体缺口、返工、八项教学证据、第二位审校者范围与未实跑项目，文章修改后旧结论失效。详见[逐篇评测与返工记录](./teaching-review.md)和[本轮更新说明](./progress.md)。新手先完成[实验开课准备](./experiment-start.md)，不必为了读第一篇课就装齐所有平台。

2026 年 9 月的全站老师带学修订已覆盖当时全部 114 篇技术栈，2026-10-12 新增 [FastDFS](./storage-data-protection/fastdfs.md)，目前累计 115 篇：用零基础能理解的前置概念、中文注释知识地图、机制推理、两级实验和连续面试追问组织课程。每篇均达到不少于一万字中文正文，较长文章保留完整内容；代码、输出和文字图不计入这一目标。逐篇实际篇幅与复核方向见 [老师带学修订与篇幅复核](./teaching-coverage.md)。

第一次学习，请从 [零基础路线](../roadmap/README.md) 选一条业务链，跟做后合上文章独立复现，再用 [面试训练](../interview/README.md) 检验能否解释。每篇的“预期结果”是练习判断标准，自己的实际运行记录要单独保存。

每篇按 [技术栈精讲写作标准](./writing-standard.md) 组织官方资料、场景开场、是什么、原理、架构、配置、实验、排障、面试题和学习证据，后续维护继续沿用。课程同时覆盖零基础练习和进阶面试：内部链路、生产高可用、容量、安全、升级、故障场景和连续追问。达到篇幅目标不是录用保证；编码、基础知识、真实项目和沟通仍需独立练习。

写作目标不是“资料越全越好”，而是像有人带着学一样，把一个新手最容易卡住的地方提前讲出来：为什么要学、术语怎么理解、第一步怎么跑、坏了先查哪里、最后怎么变成 AIOps 项目证据。

第一批示范级文章：

- [Prometheus 精讲](./observability/prometheus.md)
- [Grafana 精讲](./observability/grafana.md)
- [Docker Compose 精讲](./cloud-native/docker-compose.md)
- [Kubernetes 大厂面试级精讲](./cloud-native/kubernetes.md)
- [etcd 深讲](./cloud-native/etcd.md)
- [Calico 深讲](./cloud-native/calico.md)
- [Cilium 深讲](./cloud-native/cilium.md)
- [Traefik 技术栈深讲](./cloud-native/traefik.md)
- [Kubeflow 技术栈深讲](./cloud-native/kubeflow.md)
- [Go（Golang）大厂面试级深讲](./foundation/golang.md)
- [Java 技术栈深讲](./foundation/java.md)
- [HTML 技术栈深讲](./frontend/html.md)
- [TypeScript 技术栈深讲](./frontend/typescript.md)
- [React 技术栈深讲](./frontend/react.md)
- [华为 FusionSphere / FusionCompute 技术栈深讲](./virtualization-private-cloud/fusionsphere.md)
- [腾讯专有云 TCE 全栈技术地图](./virtualization-private-cloud/tencent-tce.md)
- [Apache Hadoop 大厂面试级深讲](./data-ai/hadoop.md)
- [KVM 虚拟化大厂面试级深讲](./virtualization-private-cloud/kvm.md)

## 学习优先级

- P0：必须先学。没有它，后面的项目做不起来。
- P1：求职核心。AIOps / SRE / DevOps 岗位经常出现。
- P2：项目进阶。能让作品集更像真实生产系统。
- P3：扩展方向。等 P0-P2 有项目后再深入。

## FDE 岗位技术栈入口

[FDE（Forward Deployed Engineer）岗位技术栈与实战路线](../interview/forward-deployed-engineer-role.md) 会先区分通用 FDE、AI FDE 和 AIOps，再把本仓库已有的编程、前端、API、数据、部署、可观测性、安全与项目交付教程串成一条完整路线。前端主线已补齐 HTML、CSS、JavaScript、Ajax、TypeScript、Vue 和 React，可直接完成带失败状态、权限边界和可观测证据的客户界面。FDE 路线还包含一个零外部依赖的事件证据助手、确定性评测和故障注入，避免把工具清单误当成端到端交付能力。

## 技术栈地图

| 类别 | 技术 | 优先级 | 学到什么程度 |
|---|---|---:|---|
| 基础工具 | Linux、systemd、网络、RESTful API、Git、GitHub、Markdown、VitePress、Python、Go、Java、Shell/PowerShell | P0-P1 | 能排障、提交代码、编写脚本，设计可演进、可重试、可观测的 HTTP API，并用 Go 或 Java 构建并发、可诊断的云原生与 AIOps 服务 |
| 前端工程 | HTML、CSS、JavaScript、Ajax/Fetch、TypeScript、Vue、React | P0-P2 | 能从浏览器解析/渲染、层叠布局、作用域/原型/事件循环走到请求一致性、类型系统、框架调度与 SSR 水合；能完成容量、安全、升级、故障注入和系统设计 |
| 可观测性 | Prometheus、Zabbix、VictoriaMetrics、Alertmanager、Grafana、OpenTelemetry、Loki、Elasticsearch | P1 | 能采集指标、日志、链路，能覆盖主机、网络设备和混合基础设施，能做仪表盘和告警 |
| 云原生 | Docker、Compose、Kubernetes、TKE on TCE、containerd/CRI、etcd、CNI、Calico、Cilium、CSI、CoreDNS、Helm、NGINX/Ingress/Gateway API、Traefik、微服务、Rancher、Harbor、Istio、KubeSphere、Kubeflow | P1 | 能解释容器交付、控制面一致性、Pod/Service 网络、TCE 云资源集成、存储/DNS/入口、动态路由、策略、平台治理、机器学习流水线与分布式训练、高可用、升级和端到端排障 |
| 虚拟化与私有云 | KVM、VMware vSphere、OpenStack、FusionSphere/FusionCompute、腾讯 TCE/IaaS/运维安全 | P1-P2 | 能从虚拟机控制与数据路径走到私有云区域/AZ/租户、CVM/VPC/CBS、BOM/License、容量、升级、容灾和跨产品证据排障 |
| 存储与数据保护 | IBM Storage、Dell EMC VPLEX、Dell EMC VMAX、Brocade 6510、华为 OceanStor、爱数 AnyStorage、Ceph、FastDFS、TCE 存储 | P1-P2 | 能理解集中式与分布式存储、块/文件/对象、FC SAN、存储虚拟化、高端阵列、存储池、LUN、多路径、双活、复制、备份、应用文件上传下载与存储 AIOps 排障 |
| 中间件与应用平台 | IBM WebSphere、Apache Tomcat | P1-P2 | 能解释企业 Java 与 Servlet 容器的请求路径、部署、类加载、线程/连接/JDBC、会话、集群、容量、高可用、升级回滚和 AIOps 排障 |
| 自动化与 CI/CD | Ansible、Terraform、GitHub Actions、GitLab、Jenkins、Apache Maven、Nexus、SonarQube、CI/CD、Runbook Automation、n8n | P1-P2 | 能把提交、依赖解析、编译测试、代码质量与安全门禁、事件集成、审批、受控执行和回滚连成可审计流程 |
| 架构与方案设计 | FDE、系统架构、可行性报告、IT 项目管理、PMP、敏捷、范围、进度、风险与变更 | P0-P1 | 能把客户问题从需求发现、范围和成功指标串到生产实现、采用、交接与产品反馈 |
| 安全与合规 | 网络安全等级保护（等保 2.0）、JumpServer | P1-P2 | 能理解定级、备案与持续合规，并能设计 PAM/堡垒机的身份、资产、账号、授权、会话代理和审计闭环 |
| 数据与 AI | MySQL/SQL、Oracle、PostgreSQL、MongoDB、Redis、Kafka、ActiveMQ、RabbitMQ、ZooKeeper、Hadoop、Hive、HBase、Spark、Flink、HAWQ 存量迁移、pandas、机器学习、scikit-learn、TensorFlow、PyTorch、Transformer、Ollama、FastAPI、LLM/OpenAI API、LangChain、LangGraph、Dify、RAG、向量数据库 | P1-P3 | 能处理关系与文档数据、消息队列、事件流、分布式协调、湖仓 SQL、随机读写、批流计算、遗留平台迁移、本地模型推理和 AI 应用，做异常检测、告警降噪与智能运维助手 |
| SRE/AIOps 实践 | SLI/SLO、告警治理、事件响应、Runbook、RCA、变更管理、AIOps 闭环 | P0-P1 | 能把工具能力转成稳定性结果和面试故事 |

## 推荐学习顺序

1. [Linux](./foundation/linux.md)：先会记录、提交、跑命令、读系统状态。
2. [SLI / SLO / SLA](./sre-aiops/sli-slo-sla.md)：先知道为什么学这些工具。
3. [Prometheus](./observability/prometheus.md)：先把云原生指标采集跑通。
4. [Zabbix](./observability/zabbix.md)：补齐主机、网络设备、传统中间件、分布式采集和事件动作。
5. [Docker](./cloud-native/docker.md)：把服务放进容器。
6. [Go（Golang）](./foundation/golang.md)：从语言基础深入并发、runtime、网络服务、性能诊断和 AIOps 工程实践。
7. [Java](./foundation/java.md)：从语言与 JDK 工具链深入字节码、类加载、JIT、GC、并发、JFR 和企业生产排障。
8. [RESTful API](./foundation/restful-api.md)：理解资源、HTTP 语义、契约、幂等、并发控制、安全和可观测性。
9. [Kubernetes](./cloud-native/kubernetes.md)：从对象操作深入 API、控制器、调度、网络、存储、高可用和生产排障。
10. [etcd](./cloud-native/etcd.md)：理解 Kubernetes 状态存储、Raft 多数派、MVCC、Watch、备份和恢复。
11. [Calico](./cloud-native/calico.md)：理解 CNI、IPAM、BGP/封装、NetworkPolicy 和网络故障链路。
12. [Cilium](./cloud-native/cilium.md)：理解 eBPF 数据面、身份策略、Service 负载均衡和 Hubble 可观测性。
13. [Traefik](./cloud-native/traefik.md)：理解动态 Provider、入口路由、Gateway API、TLS、可观测性和 4xx/5xx 证据链。
14. [KVM 虚拟化](./virtualization-private-cloud/kvm.md)：理解 KVM、QEMU、libvirt、Virtio、虚拟网络与存储、迁移、高可用和平台排障。
15. [VMware vSphere](./virtualization-private-cloud/vsphere.md)：理解虚拟机如何共享物理资源，以及集群、迁移、网络、存储和平台排障。
16. [IBM Storage](./storage-data-protection/ibm-storage.md)：理解业务数据最终如何落盘、保护、监控和恢复。
17. [Dell EMC VPLEX](./storage-data-protection/dell-emc-vplex.md)：理解异构块存储虚拟化、Metro 同步双活、Consistency Group、Detach Rule 和 Witness 仲裁。
18. [Dell EMC VMAX](./storage-data-protection/dell-emc-vmax.md)：理解高端阵列 Engine/Director、SRP/TDEV、Masking View、SnapVX、SRDF 和容量性能排障。
19. [Brocade 6510 光纤交换机](./storage-data-protection/brocade-6510.md)：理解 FC 登录、zoning、FSPF、BB Credit、慢排水、双 Fabric 和 EOS 迁移。
20. [华为 OceanStor](./storage-data-protection/huawei-oceanstor.md)：理解企业阵列的数据路径、LUN 映射、多路径、双活、复制和存储排障。
21. [爱数 AnyStorage](./storage-data-protection/aishu-anystorage.md)：理解统一 SAN/NAS、RAID 2.0、GX 虚拟化、双活、复制和存储 AIOps 排障。
22. [Ceph](./storage-data-protection/ceph.md)：理解对象如何经过 pool、PG 和 CRUSH 分布到 OSD，并学会判断集群健康。
23. [IBM WebSphere](./middleware-application-platform/websphere.md)：理解 traditional ND 与 Liberty 边界、企业 Java 请求路径、EAR 更新、BLA/Composition Unit、集群、会话、JDBC/JMS/JTA 和生产排障。
24. [Apache Tomcat](./middleware-application-platform/tomcat.md)：理解 Servlet 容器、请求与部署路径、线程/连接/JDBC、会话、可观测性和生产升级回滚。
25. [GitHub Actions](./automation/github-actions.md)：把重复动作变成流程。
26. [Apache Maven](./automation/maven.md)：理解 POM、生命周期、依赖解析、插件、多模块、企业制品库和可复现构建。
27. [SonarQube](./automation/sonarqube.md)：把静态分析、质量规则和 Quality Gate 接入 CI/CD 与变更风险闭环。
28. [MongoDB](./data-ai/mongodb.md)：理解文档模型、索引、WiredTiger、复制集、分片和 Change Stream。
29. [Apache ActiveMQ](./data-ai/activemq.md)：理解 Classic 与 Artemis、JMS、持久化、确认、死信和高可用边界。
30. [pandas](./data-ai/pandas.md)：用数据做异常检测、告警降噪、智能助手。
31. [机器学习](./data-ai/machine-learning.md)：理解样本、特征、标签、评估和异常检测边界。
32. [TensorFlow](./data-ai/tensorflow.md)：把机器学习主线落到张量计算、模型训练、分布式性能和线上交付。
33. [PyTorch](./data-ai/pytorch.md)：理解 Tensor、Autograd、训练状态、性能、分布式扩展、模型交付和 AIOps 故障排查。
34. [Kubeflow](./cloud-native/kubeflow.md)：把 Kubernetes、流水线、超参数搜索、分布式训练、模型元数据和推理交付连成可治理的机器学习平台。
35. [Transformer](./data-ai/transformer.md)：理解 Token、Q/K/V、自注意力、Encoder/Decoder、KV Cache、长上下文容量和模型生产故障。
36. [Ollama](./data-ai/ollama.md)：理解本地模型拉取、加载、推理、流式 API、显存容量、安全边界和 AIOps 服务化。
37. [LangChain](./data-ai/langchain.md)：理解 v1 Agent Harness、Tool Loop、Middleware、状态恢复、RAG/MCP、生产安全与 AIOps 证据助手。
38. [Dify](./data-ai/dify.md)：把模型、知识、工具和工作流组装成可发布、可观察、受控的 AIOps 应用。
39. [网络安全等级保护（等保 2.0）](./security-compliance/mlps.md)：把资产、控制、证据、整改和持续监控连成闭环。
40. [JumpServer](./security-compliance/jumpserver.md)：把自然人、资产账号、最小授权、连接代理、录像与命令审计连成 PAM 闭环。
41. [IT 项目管理 / PMP](./architecture-delivery/it-project-management-pmp.md)：学习立项、WBS、关键路径、EVM、风险、变更、敏捷与 DevOps/SRE 项目治理。
42. [Kubernetes 平台运维岗位专项路线](../interview/kubernetes-platform-operations-role.md)：按招聘要求串联平台、交付、IaaS 和方案证据。
43. [Apache ZooKeeper](./data-ai/zookeeper.md)：理解分布式协调、会话、Watch、选主、多数派和上层依赖故障。
44. [Apache Hadoop](./data-ai/hadoop.md)：理解 HDFS、YARN、MapReduce、HA、容量、安全、升级和数据平台排障。
45. [Apache Hive](./data-ai/hive.md)：理解 HiveServer2、Metastore、SQL 编译执行、分区、文件格式、ACID 和数据仓库排障。
46. [Apache HBase](./data-ai/hbase.md)：理解 RowKey、Region、WAL、MemStore、HFile、Compaction、热点和低延迟随机读写。
47. [Apache Spark](./data-ai/spark.md)：理解 Driver/Executor、DAG、Stage/Task、Shuffle、SQL、Streaming 和性能排障。
48. [Apache Flink](./data-ai/flink.md)：理解 Event Time、Watermark、State、Checkpoint、反压和端到端一致性。
49. [Apache HAWQ 存量运维与迁移](./data-ai/hawq.md)：识别已退休项目的 MPP 架构、遗留风险、只读排障和迁移方法。
50. [n8n](./automation/n8n.md)：把告警、工单、审批、API 与受控 Runbook 编排成可观察的 AIOps 工作流。
51. [FDE 岗位技术栈与实战路线](../interview/forward-deployed-engineer-role.md)：把通用工程、AI 增量能力、客户交付、评测、安全和生产闭环串成可验证作品集。
52. [HTML](./frontend/html.md)：理解语义、DOM、表单、无障碍树、资源和缓存一致性。
53. [CSS](./frontend/css.md)：理解层叠、盒模型、Flex/Grid、响应式、主题和渲染性能。
54. [JavaScript](./frontend/javascript.md)：理解类型、作用域、原型、模块、事件循环、异步竞态和内存。
55. [Ajax / Fetch](./frontend/ajax.md)：理解浏览器请求链、CORS、超时取消、缓存、重试和幂等。
56. [TypeScript](./frontend/typescript.md)：用严格类型、联合状态和运行时边界构建可演进契约。
57. [Vue](./frontend/vue.md)：用 Vue 3 响应式、组件和生命周期完成事件看板。
58. [React](./frontend/react.md)：用 React 19.2 状态快照、render/commit、Effect 和错误边界完成事件看板。

## 一技术一文件

当前已经拆分为独立教程的技术：

### 基础工具

- [Linux](./foundation/linux.md)
- [Git](./foundation/git.md)
- [GitHub](./foundation/github.md)
- [Markdown](./foundation/markdown.md)
- [VitePress](./foundation/vitepress.md)
- [Python](./foundation/python.md)
- [Go / Golang](./foundation/golang.md)
- [Java](./foundation/java.md)
- [Shell / PowerShell](./foundation/shell-powershell.md)
- [systemd](./foundation/systemd.md)
- [网络基础](./foundation/networking.md)
- [RESTful API](./foundation/restful-api.md)

### 前端工程

- [HTML](./frontend/html.md)
- [CSS](./frontend/css.md)
- [JavaScript](./frontend/javascript.md)
- [Ajax / Fetch](./frontend/ajax.md)
- [TypeScript](./frontend/typescript.md)
- [Vue](./frontend/vue.md)
- [React](./frontend/react.md)

### 云原生

- [Docker](./cloud-native/docker.md)
- [Docker Compose](./cloud-native/docker-compose.md)
- [Kubernetes](./cloud-native/kubernetes.md)
- [TKE on TCE](./cloud-native/tke-on-tce.md)
- [etcd](./cloud-native/etcd.md)
- [Calico](./cloud-native/calico.md)
- [Cilium](./cloud-native/cilium.md)
- [Helm](./cloud-native/helm.md)
- [NGINX / Ingress / Gateway API](./cloud-native/nginx-ingress.md)
- [Traefik](./cloud-native/traefik.md)
- [微服务](./cloud-native/microservices.md)
- [Rancher](./cloud-native/rancher.md)
- [Harbor](./cloud-native/harbor.md)
- [Istio](./cloud-native/istio.md)
- [KubeSphere](./cloud-native/kubesphere.md)
- [Kubeflow](./cloud-native/kubeflow.md)

### 虚拟化与私有云

- [KVM 虚拟化](./virtualization-private-cloud/kvm.md)
- [VMware vSphere](./virtualization-private-cloud/vsphere.md)
- [OpenStack](./virtualization-private-cloud/openstack.md)
- [华为 FusionSphere / FusionCompute](./virtualization-private-cloud/fusionsphere.md)
- [腾讯专有云 TCE 全栈地图](./virtualization-private-cloud/tencent-tce.md)
- [TCE IaaS](./virtualization-private-cloud/tce-iaas.md)
- [TCE 运营、运维与安全](./virtualization-private-cloud/tce-operations-security.md)

### 存储与数据保护

- [IBM Storage](./storage-data-protection/ibm-storage.md)
- [Dell EMC VPLEX](./storage-data-protection/dell-emc-vplex.md)
- [Dell EMC VMAX](./storage-data-protection/dell-emc-vmax.md)
- [Brocade 6510 光纤交换机](./storage-data-protection/brocade-6510.md)
- [Ceph](./storage-data-protection/ceph.md)
- [FastDFS](./storage-data-protection/fastdfs.md)
- [华为 OceanStor](./storage-data-protection/huawei-oceanstor.md)
- [爱数 AnyStorage](./storage-data-protection/aishu-anystorage.md)
- [TCE 存储与数据保护](./storage-data-protection/tce-storage.md)

### 中间件与应用平台

- [IBM WebSphere](./middleware-application-platform/websphere.md)
- [Apache Tomcat](./middleware-application-platform/tomcat.md)

### 可观测性

- [Prometheus](./observability/prometheus.md)
- [Zabbix](./observability/zabbix.md)
- [VictoriaMetrics](./observability/victoriametrics.md)
- [Grafana](./observability/grafana.md)
- [OpenTelemetry](./observability/opentelemetry.md)
- [Alertmanager](./observability/alertmanager.md)
- [Loki](./observability/loki.md)
- [Elasticsearch](./observability/elasticsearch.md)

### 自动化

- [Ansible](./automation/ansible.md)
- [Terraform](./automation/terraform.md)
- [GitHub Actions](./automation/github-actions.md)
- [CI/CD](./automation/cicd.md)
- [Runbook Automation](./automation/runbook-automation.md)
- [n8n](./automation/n8n.md)
- [GitLab 与 GitLab CI/CD](./automation/gitlab.md)
- [Jenkins](./automation/jenkins.md)
- [Apache Maven](./automation/maven.md)
- [Nexus Repository](./automation/nexus-repository.md)
- [SonarQube](./automation/sonarqube.md)

### 架构与方案设计

- [系统架构与技术方案设计](./architecture-delivery/architecture-solution-design.md)
- [IT 项目管理 / PMP](./architecture-delivery/it-project-management-pmp.md)
- [FDE 岗位技术栈与实战路线](../interview/forward-deployed-engineer-role.md)

### 安全与合规

- [网络安全等级保护（等保 2.0）](./security-compliance/mlps.md)
- [JumpServer](./security-compliance/jumpserver.md)

### 数据与 AI

- [MySQL / SQL](./data-ai/mysql-sql.md)
- [TDSQL-C MySQL](./data-ai/tdsql-mysql.md)
- [Oracle Database](./data-ai/oracle.md)
- [PostgreSQL](./data-ai/postgresql.md)
- [MongoDB](./data-ai/mongodb.md)
- [Redis](./data-ai/redis.md)
- [Kafka](./data-ai/kafka.md)
- [Apache Pulsar](./data-ai/apache-pulsar.md)
- [TCE 数据库、缓存、消息与数据平台地图](./data-ai/tce-data-middleware.md)
- [Apache ActiveMQ](./data-ai/activemq.md)
- [RabbitMQ](./data-ai/rabbitmq.md)
- [Apache ZooKeeper](./data-ai/zookeeper.md)
- [Apache Hadoop](./data-ai/hadoop.md)
- [Apache Hive](./data-ai/hive.md)
- [Apache HBase](./data-ai/hbase.md)
- [Apache Spark](./data-ai/spark.md)
- [Apache Flink](./data-ai/flink.md)
- [Apache HAWQ（已退休）](./data-ai/hawq.md)
- [pandas](./data-ai/pandas.md)
- [机器学习](./data-ai/machine-learning.md)
- [scikit-learn](./data-ai/scikit-learn.md)
- [TensorFlow](./data-ai/tensorflow.md)
- [PyTorch](./data-ai/pytorch.md)
- [Transformer](./data-ai/transformer.md)
- [Ollama](./data-ai/ollama.md)
- [FastAPI](./data-ai/fastapi.md)
- [LLM / OpenAI API](./data-ai/llm-openai.md)
- [LangChain](./data-ai/langchain.md)
- [LangGraph](./data-ai/langgraph.md)
- [Dify](./data-ai/dify.md)
- [RAG](./data-ai/rag.md)
- [向量数据库](./data-ai/vector-database.md)

### SRE/AIOps 实践

- [SLI / SLO / SLA](./sre-aiops/sli-slo-sla.md)
- [告警治理](./sre-aiops/alert-governance.md)
- [事件响应](./sre-aiops/incident-response.md)
- [Runbook](./sre-aiops/runbook.md)
- [RCA 根因分析](./sre-aiops/rca.md)
- [变更管理](./sre-aiops/change-management.md)
- [AIOps 闭环](./sre-aiops/aiops-loop.md)

完整拆分进度见：[技术栈拆分进度](./progress.md)。

## 每个技术栈都按这个模板记录

```md
## 技术名

### 场景开场
用真实运维场景引入，不直接背定义。

### 一句话人话版
先用一句白话讲清楚它接收什么、处理什么、输出什么。

### 小白可能会问
把读者可能卡住的 2 到 4 个问题先抛出来。

### 官方资料
列出官网教程和参考文档。

### 是什么
一句话定义它。

### 原理
它底层靠什么机制工作。

### 架构
它有哪些核心组件，数据怎么流动。

### 在 AIOps 中的作用
它解决 AIOps 链路里的哪一段问题。

### 配置重点
必须知道哪些配置文件、端口、命令、参数。

### 入门练习
做一个能提交到 GitHub 的小实验。

### 学习证据
学完后在 GitHub 留下什么。
```

## 不要平均用力

AIOps 的第一阶段不是“所有技术都懂一点”，而是先打通一条小闭环：

```text
Linux 服务
  -> Prometheus / Zabbix 指标与事件
  -> VictoriaMetrics 长期指标
  -> Grafana 仪表盘
  -> Alertmanager 告警
  -> Python / pandas 分析
  -> 机器学习建模
  -> scikit-learn 异常检测
  -> TensorFlow 训练与交付
  -> PyTorch 动态训练、扩展与排障
  -> Transformer 上下文建模与生成
  -> FastAPI 暴露接口
  -> LangChain / LangGraph / LLM / RAG 生成排障建议
  -> n8n 编排告警、审批与受控执行
  -> GitHub 记录过程
```

这条链路打通后，再补 Kubernetes、OpenTelemetry、Loki、Ansible、Kafka、向量数据库和更完整的 SRE 流程。

## 官方资料入口

- [Git](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)
- [GitHub README](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [VitePress](https://vitepress.dev/)
- [Python venv](https://docs.python.org/3/library/venv.html)
- [Go](https://go.dev/doc/)
- [Docker](https://docs.docker.com/get-started/docker-overview/)
- [Kubernetes](https://kubernetes.io/docs/concepts/overview/)
- [etcd](https://etcd.io/docs/)
- [Calico](https://docs.tigera.io/calico/latest/about/)
- [Cilium](https://docs.cilium.io/en/stable/)
- [Traefik Proxy](https://doc.traefik.io/traefik/)
- [Rancher](https://ranchermanager.docs.rancher.com/)
- [Harbor](https://goharbor.io/docs/)
- [Istio](https://istio.io/latest/docs/)
- [KubeSphere](https://docs.kubesphere.co/v4.2.0/)
- [Kubeflow](https://www.kubeflow.org/docs/)
- [Java](https://dev.java/learn/)
- [OpenStack](https://docs.openstack.org/)
- [KVM](https://www.kernel.org/doc/html/latest/virt/kvm/index.html)
- [QEMU](https://www.qemu.org/docs/master/)
- [libvirt](https://libvirt.org/docs.html)
- [GitLab CI/CD](https://docs.gitlab.com/ci/)
- [Jenkins](https://www.jenkins.io/doc/)
- [Apache Maven](https://maven.apache.org/guides/)
- [Nexus Repository](https://help.sonatype.com/en/sonatype-nexus-repository.html)
- [SonarQube Community Build](https://docs.sonarsource.com/sonarqube-community-build)
- [Spring Boot](https://docs.spring.io/spring-boot/index.html)
- [IBM WebSphere Application Server 9.0.5](https://www.ibm.com/docs/en/was/9.0.5)
- [WebSphere Liberty](https://www.ibm.com/docs/en/was-liberty/base?topic=liberty-overview)
- [Apache Tomcat](https://tomcat.apache.org/tomcat-11.0-doc/index.html)
- [Spring Cloud](https://docs.spring.io/spring-cloud/docs/current/reference/html/)
- [Prometheus](https://prometheus.io/docs/introduction/overview/)
- [Zabbix](https://www.zabbix.com/documentation/current/en/manual)
- [VictoriaMetrics](https://docs.victoriametrics.com/victoriametrics/quick-start/)
- [Grafana](https://grafana.com/docs/)
- [OpenTelemetry](https://opentelemetry.io/docs/)
- [VMware vSphere](https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0.html)
- [IBM Storage](https://www.ibm.com/solutions/storage)
- [Dell VPLEX](https://www.dell.com/support/product-details/en-us/product/vplex-vs6/resources/manuals)
- [Dell VMAX All Flash](https://www.dell.com/support/product-details/en-us/product/vmax-all-flash/resources/manuals)
- [Broadcom Brocade 6510 Data Sheet](https://docs.broadcom.com/doc/12379855)
- [Ceph](https://docs.ceph.com/en/latest/)
- [华为 OceanStor](https://e.huawei.com/cn/products/storage)
- [爱数 AnyStorage](https://www.aishu.cn/cn/anystorage)
- [Ansible](https://docs.ansible.com/projects/ansible/latest/index.html)
- [Terraform](https://developer.hashicorp.com/terraform/docs)
- [GitHub Actions](https://docs.github.com/actions)
- [中华人民共和国网络安全法](https://www.cac.gov.cn/2025-12/29/c_1768735112911946.htm)
- [国家标准全文公开系统：网络安全等级保护](https://openstd.samr.gov.cn/bzgk/std/std_list?p.p1=0&p.p2=%E7%BD%91%E7%BB%9C%E5%AE%89%E5%85%A8%E7%AD%89%E7%BA%A7%E4%BF%9D%E6%8A%A4&p.p90=circulation_date&p.p91=desc)
- [JumpServer 官方文档](https://docs.jumpserver.org/zh/v4/)
- [MySQL](https://dev.mysql.com/doc/refman/8.4/en/tutorial.html)
- [Oracle Database](https://docs.oracle.com/en/database/)
- [PostgreSQL](https://www.postgresql.org/docs/current/)
- [MongoDB](https://www.mongodb.com/docs/manual/)
- [Redis](https://redis.io/docs/latest/)
- [Apache Kafka](https://kafka.apache.org/documentation/)
- [Apache ActiveMQ](https://activemq.apache.org/)
- [RabbitMQ](https://www.rabbitmq.com/docs)
- [Apache ZooKeeper](https://zookeeper.apache.org/doc/current/)
- [Apache Hadoop](https://hadoop.apache.org/docs/current/)
- [Apache Hive](https://hive.apache.org/docs/latest/)
- [Apache HBase](https://hbase.apache.org/book.html)
- [Apache Spark](https://spark.apache.org/docs/4.2.0/)
- [Apache Flink](https://nightlies.apache.org/flink/flink-docs-stable/)
- [Apache Attic：HAWQ](https://attic.apache.org/projects/hawq.html)
- [Microservices.io](https://microservices.io/patterns/microservices.html)
- [pandas](https://pandas.pydata.org/docs/)
- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course)
- [scikit-learn](https://scikit-learn.org/stable/user_guide.html)
- [TensorFlow](https://www.tensorflow.org/guide)
- [PyTorch](https://docs.pytorch.org/docs/stable/)
- [Transformer 原始论文](https://arxiv.org/abs/1706.03762)
- [FastAPI](https://fastapi.tiangolo.com/)
- [OpenAI API](https://developers.openai.com/api/docs/quickstart)
- [LangChain](https://docs.langchain.com/oss/python/langchain/overview)
- [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview)
- [Dify](https://docs.dify.ai/)
- [n8n](https://docs.n8n.io/)
- [LangChain RAG](https://docs.langchain.com/oss/python/langchain/rag)
- [Milvus](https://milvus.io/docs)
- [Chroma](https://docs.trychroma.com/docs/overview/introduction)
- [Google SRE Books](https://sre.google/books/)
- [Microsoft Learn - AIOps and agentic operations](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/aiops-and-agentic-operations)
