# zero-to-aiops

> 成为一名更好的 AIOps 工程师：从运维经验出发，用可观测性、自动化、数据分析和 AI 能力解决真实生产问题。

[![Learning](https://img.shields.io/badge/learning-AIOps-2457a6?style=for-the-badge)](./docs/roadmap/)
[![Tech Stack](https://img.shields.io/badge/tech-stack-1f7a5a?style=for-the-badge)](./docs/tech-stack/README.md)
[![Interview](https://img.shields.io/badge/interview-ready-a64242?style=for-the-badge)](./docs/interview/README.md)

115 门课都有纸笔第一课和模拟面试。[打开题库](./docs/interview/tech-stack-practice.md)可按技术练习 435 道主问题与对应追问，答案可折叠。想从项目入手，可以[直接选一项实验和答辩](./docs/tech-stack/README.md#选一个你能从头做完的项目)。[逐篇篇幅](./docs/tech-stack/teaching-coverage.md)按四万中文正文目标显示差额。

网页把 [第一课和答辩](./docs/clinics/)、原教材与 [实战工作坊](./docs/workshops/) 按同名文件组合。直接读仓库时可按这三份材料学习。维护者修改源稿后运行 `npm run generate:content` 更新题库、统计和搜索。合并页面由构建生成，不在生成目录手改正文。

## 为什么会有这个开源知识库

我是一名 37 岁的运维工程师，想从传统运维走向 AIOps / SRE / DevOps / 智能运维方向，并争取在天津找到相关工作。

这个仓库记录我的学习路线、技术栈精讲、面试准备和公开学习沉淀。它借鉴了 [itwanger/toBeBetterJavaer](https://github.com/itwanger/toBeBetterJavaer) 的知识库组织方式：先讲清目标，再持续沉淀路线、文章和工程化证据。

中文目标名：To Be Better AIOps Engineer。

## 本地运行

2026 年 9 月完成 114 篇技术栈的 [老师带学精讲标准](./docs/tech-stack/writing-standard.md) 修订，2026-10-12 新增 [FastDFS](./docs/tech-stack/storage-data-protection/fastdfs.md)，目前累计 115 篇：补零基础概念、英文地图中文注释、机制推理、两级实验与连续面试追问。每篇中文正文均不少于一万字，较长的有用内容完整保留；代码、命令输出和文字图不用于补足篇幅。实际统计与复核方向公开在 [逐篇修订与篇幅复核](./docs/tech-stack/teaching-coverage.md)。

运行 `npm run audit:teaching` 可从文章重新生成复核表；统计排除代码和终端输出，篇幅达标不代替技术审校。新手可以先做 [可靠性与可观测性课堂实验](./examples/teacher-led-reliability-lab/README.md)，用本地合成数据练习判断。

2026-11-11 再次逐篇完整审读全部 115 篇，107 篇修订、8 篇复评后保留已有合格深度，并完成最终版本独立交叉审校。允许打破原结构，重点检查隐藏前置、机制与状态、基础实验、故障恢复、生产取舍、连续面试追问、五项独立通关与 AIOps 证据。具体问题、返工、审校范围与验证边界公开在 [逐篇评测与返工记录](./docs/tech-stack/teaching-review.md)。文章修改后旧审校自动失效；正文审校通过不等于所有真实产品实验已运行，也不等于读者已经掌握。新手先看 [零基础实验准备](./docs/tech-stack/experiment-start.md)。

运行 `npm run check:teaching-reviews` 检查评测记录与当前正文是否一致；测试与正式构建都会执行这道门禁。未评测、需返工、缺少独立审校或正文修改后摘要失效时，不能直接发布。日常内容生成仍可展示待处理条目，便于持续返工，不将机械校验当作自动技术审校。

这个网站现在使用 React、TypeScript 和 Vite 构建，Markdown 内容仍然保留在 `docs/` 目录。

```bash
npm install
npm run dev
npm run build
```

## 知识库地图

- [学习路线](./docs/roadmap/README.md)：从运维经验切入 AIOps 的长期路线。
- [能力地图](./docs/roadmap/00-skill-map.md)：AIOps 工程师需要掌握什么。
- [技术栈总清单](./docs/tech-stack/README.md)：学习过程中涉及的技术栈、原理、架构、配置和练习。
- [面试准备](./docs/interview/README.md)：把运维经验讲成 AIOps 工程故事。
- [资料清单](./docs/resources.md)：优先官方文档和高可信资源。
- [技术栈精讲写作标准](./docs/tech-stack/writing-standard.md)：每篇技术文章的统一写法。
- [逐篇评测与返工记录](./docs/tech-stack/teaching-review.md)：逐篇问题、修订、八项证据、独立审校及实跑边界。
- [零基础实验准备](./docs/tech-stack/experiment-start.md)：下载、目录、终端、运行工具、记录与安全清理。
- [Kubernetes 平台运维岗位专项路线](./docs/interview/kubernetes-platform-operations-role.md)：按招聘要求补技术、项目和面试证据。
- [河北鹰眼智能运维工程师岗位专项面试路线](./docs/interview/hebei-eagle-eye-operations-engineer-role.md)：按岗位原文准备网络、Linux、中间件、数据库、CI/CD、Kubernetes、应急与备份，并安排两天冲刺。
- [北京能科瑞元 AI 运维工程师岗位专项面试路线](./docs/interview/nengke-ai-platform-operations-role.md)：针对乐搭 AI Agent 平台的存量运维，训练模型与智能体长任务、SSE（服务端发送事件）流式响应、RAG（检索增强生成）、Kubernetes 存量治理和可观测性，不以新服务部署上线为主线。
- [FDE 岗位技术栈与实战路线](./docs/interview/forward-deployed-engineer-role.md)：串联需求发现、全栈、数据、AI 评测、生产交付、安全、采用和产品反馈，并明确 AIOps 只是可选应用方向。
- [前端事件看板实验](./examples/frontend-incident-lab/README.md)：用同一套合成 API 对照原生页面、Vue 和 React，并复现空结果、503、慢响应、取消和契约错误。

## 技术栈入口

### 基础工具

- [Linux](./docs/tech-stack/foundation/linux.md)
- [Git](./docs/tech-stack/foundation/git.md)
- [GitHub](./docs/tech-stack/foundation/github.md)
- [Markdown](./docs/tech-stack/foundation/markdown.md)
- [VitePress](./docs/tech-stack/foundation/vitepress.md)
- [Python](./docs/tech-stack/foundation/python.md)
- [Go / Golang](./docs/tech-stack/foundation/golang.md)
- [Java](./docs/tech-stack/foundation/java.md)
- [Shell / PowerShell](./docs/tech-stack/foundation/shell-powershell.md)
- [systemd](./docs/tech-stack/foundation/systemd.md)
- [网络基础](./docs/tech-stack/foundation/networking.md)
- [RESTful API](./docs/tech-stack/foundation/restful-api.md)

### 前端工程

- [HTML](./docs/tech-stack/frontend/html.md)
- [CSS](./docs/tech-stack/frontend/css.md)
- [JavaScript](./docs/tech-stack/frontend/javascript.md)
- [Ajax / Fetch](./docs/tech-stack/frontend/ajax.md)
- [TypeScript](./docs/tech-stack/frontend/typescript.md)
- [Vue](./docs/tech-stack/frontend/vue.md)
- [React](./docs/tech-stack/frontend/react.md)

七篇前端教程已升级到与 Kubernetes 主线相同的机制深度：补浏览器解析/渲染、事件循环、请求一致性、类型系统、Vue/React 调度与水合，以及生产容量、安全、升级、故障注入和连续面试追问。

### 可观测性

- [Prometheus](./docs/tech-stack/observability/prometheus.md)
- [Zabbix](./docs/tech-stack/observability/zabbix.md)
- [VictoriaMetrics](./docs/tech-stack/observability/victoriametrics.md)
- [Grafana](./docs/tech-stack/observability/grafana.md)
- [OpenTelemetry](./docs/tech-stack/observability/opentelemetry.md)
- [Alertmanager](./docs/tech-stack/observability/alertmanager.md)
- [Loki](./docs/tech-stack/observability/loki.md)
- [Elasticsearch](./docs/tech-stack/observability/elasticsearch.md)

### 云原生

- [Docker](./docs/tech-stack/cloud-native/docker.md)
- [Docker Compose](./docs/tech-stack/cloud-native/docker-compose.md)
- [Kubernetes](./docs/tech-stack/cloud-native/kubernetes.md)
- [TKE on TCE](./docs/tech-stack/cloud-native/tke-on-tce.md)
- [etcd](./docs/tech-stack/cloud-native/etcd.md)
- [Calico](./docs/tech-stack/cloud-native/calico.md)
- [Cilium](./docs/tech-stack/cloud-native/cilium.md)
- [Helm](./docs/tech-stack/cloud-native/helm.md)
- [NGINX / Ingress / Gateway API](./docs/tech-stack/cloud-native/nginx-ingress.md)
- [Traefik](./docs/tech-stack/cloud-native/traefik.md)
- [微服务](./docs/tech-stack/cloud-native/microservices.md)
- [Rancher](./docs/tech-stack/cloud-native/rancher.md)
- [Harbor](./docs/tech-stack/cloud-native/harbor.md)
- [Istio](./docs/tech-stack/cloud-native/istio.md)
- [KubeSphere](./docs/tech-stack/cloud-native/kubesphere.md)
- [Kubeflow](./docs/tech-stack/cloud-native/kubeflow.md)

### 虚拟化与私有云

- [KVM 虚拟化](./docs/tech-stack/virtualization-private-cloud/kvm.md)
- [VMware vSphere](./docs/tech-stack/virtualization-private-cloud/vsphere.md)
- [OpenStack](./docs/tech-stack/virtualization-private-cloud/openstack.md)
- [华为 FusionSphere / FusionCompute](./docs/tech-stack/virtualization-private-cloud/fusionsphere.md)
- [腾讯专有云 TCE 全栈地图](./docs/tech-stack/virtualization-private-cloud/tencent-tce.md)
- [TCE IaaS](./docs/tech-stack/virtualization-private-cloud/tce-iaas.md)
- [TCE 运营、运维与安全](./docs/tech-stack/virtualization-private-cloud/tce-operations-security.md)

### 存储与数据保护

- [IBM Storage](./docs/tech-stack/storage-data-protection/ibm-storage.md)
- [Dell EMC VPLEX](./docs/tech-stack/storage-data-protection/dell-emc-vplex.md)
- [Dell EMC VMAX](./docs/tech-stack/storage-data-protection/dell-emc-vmax.md)
- [Brocade 6510 光纤交换机](./docs/tech-stack/storage-data-protection/brocade-6510.md)
- [Ceph](./docs/tech-stack/storage-data-protection/ceph.md)
- [FastDFS](./docs/tech-stack/storage-data-protection/fastdfs.md)
- [华为 OceanStor](./docs/tech-stack/storage-data-protection/huawei-oceanstor.md)
- [爱数 AnyStorage](./docs/tech-stack/storage-data-protection/aishu-anystorage.md)
- [TCE 存储与数据保护](./docs/tech-stack/storage-data-protection/tce-storage.md)

### 中间件与应用平台

- [IBM WebSphere](./docs/tech-stack/middleware-application-platform/websphere.md)
- [Apache Tomcat](./docs/tech-stack/middleware-application-platform/tomcat.md)

### 自动化与 CI/CD

- [Ansible](./docs/tech-stack/automation/ansible.md)
- [Terraform](./docs/tech-stack/automation/terraform.md)
- [GitHub Actions](./docs/tech-stack/automation/github-actions.md)
- [CI/CD](./docs/tech-stack/automation/cicd.md)
- [Runbook Automation](./docs/tech-stack/automation/runbook-automation.md)
- [n8n](./docs/tech-stack/automation/n8n.md)
- [GitLab 与 GitLab CI/CD](./docs/tech-stack/automation/gitlab.md)
- [Jenkins](./docs/tech-stack/automation/jenkins.md)
- [Apache Maven](./docs/tech-stack/automation/maven.md)
- [Nexus Repository](./docs/tech-stack/automation/nexus-repository.md)
- [SonarQube](./docs/tech-stack/automation/sonarqube.md)

### 架构与方案设计

- [系统架构与技术方案设计](./docs/tech-stack/architecture-delivery/architecture-solution-design.md)
- [IT 项目管理 / PMP](./docs/tech-stack/architecture-delivery/it-project-management-pmp.md)
- [FDE 岗位技术栈与实战路线](./docs/interview/forward-deployed-engineer-role.md)

### 安全与合规

- [网络安全等级保护（等保 2.0）](./docs/tech-stack/security-compliance/mlps.md)
- [JumpServer](./docs/tech-stack/security-compliance/jumpserver.md)

### 数据与 AI

- [MySQL / SQL](./docs/tech-stack/data-ai/mysql-sql.md)
- [TDSQL-C MySQL](./docs/tech-stack/data-ai/tdsql-mysql.md)
- [Oracle Database](./docs/tech-stack/data-ai/oracle.md)
- [PostgreSQL](./docs/tech-stack/data-ai/postgresql.md)
- [MongoDB](./docs/tech-stack/data-ai/mongodb.md)
- [Redis](./docs/tech-stack/data-ai/redis.md)
- [Kafka](./docs/tech-stack/data-ai/kafka.md)
- [Apache Pulsar](./docs/tech-stack/data-ai/apache-pulsar.md)
- [TCE 数据库、缓存、消息与数据平台地图](./docs/tech-stack/data-ai/tce-data-middleware.md)
- [Apache ActiveMQ](./docs/tech-stack/data-ai/activemq.md)
- [RabbitMQ](./docs/tech-stack/data-ai/rabbitmq.md)
- [Apache ZooKeeper](./docs/tech-stack/data-ai/zookeeper.md)
- [Apache Hadoop](./docs/tech-stack/data-ai/hadoop.md)
- [Apache Hive](./docs/tech-stack/data-ai/hive.md)
- [Apache HBase](./docs/tech-stack/data-ai/hbase.md)
- [Apache Spark](./docs/tech-stack/data-ai/spark.md)
- [Apache Flink](./docs/tech-stack/data-ai/flink.md)
- [Apache HAWQ（已退休）](./docs/tech-stack/data-ai/hawq.md)
- [pandas](./docs/tech-stack/data-ai/pandas.md)
- [机器学习](./docs/tech-stack/data-ai/machine-learning.md)
- [scikit-learn](./docs/tech-stack/data-ai/scikit-learn.md)
- [TensorFlow](./docs/tech-stack/data-ai/tensorflow.md)
- [PyTorch](./docs/tech-stack/data-ai/pytorch.md)
- [Transformer](./docs/tech-stack/data-ai/transformer.md)
- [Ollama](./docs/tech-stack/data-ai/ollama.md)
- [FastAPI](./docs/tech-stack/data-ai/fastapi.md)
- [LLM / OpenAI API](./docs/tech-stack/data-ai/llm-openai.md)
- [LangChain](./docs/tech-stack/data-ai/langchain.md)
- [LangGraph](./docs/tech-stack/data-ai/langgraph.md)
- [Dify](./docs/tech-stack/data-ai/dify.md)
- [RAG](./docs/tech-stack/data-ai/rag.md)
- [向量数据库](./docs/tech-stack/data-ai/vector-database.md)

### SRE/AIOps 实践

- [SLI / SLO / SLA](./docs/tech-stack/sre-aiops/sli-slo-sla.md)
- [告警治理](./docs/tech-stack/sre-aiops/alert-governance.md)
- [事件响应](./docs/tech-stack/sre-aiops/incident-response.md)
- [Runbook](./docs/tech-stack/sre-aiops/runbook.md)
- [RCA 根因分析](./docs/tech-stack/sre-aiops/rca.md)
- [变更管理](./docs/tech-stack/sre-aiops/change-management.md)
- [AIOps 闭环](./docs/tech-stack/sre-aiops/aiops-loop.md)

## 学习主线

第一阶段先补基础工具和 SRE/AIOps 实践，保证能记录、复盘、提交和表达稳定性问题。

第二阶段打通可观测性、云原生和企业存储，把指标、日志、链路、容器、Kubernetes 与数据持久化的基本链路跑起来。

第三阶段学习自动化、安全与合规、数据与 AI，把人工排障经验沉淀成脚本、流水线、持续合规检查、异常检测和智能助手。


## 从这里开始

先读 [学习路线](./docs/roadmap/README.md) 和 [技术栈总清单](./docs/tech-stack/README.md)。准备容器平台岗位时，直接打开 [Kubernetes 平台运维岗位专项路线](./docs/interview/kubernetes-platform-operations-role.md)；准备客户现场工程交付或 AI FDE 时，打开 [FDE 岗位技术栈与实战路线](./docs/interview/forward-deployed-engineer-role.md)，按岗位原文选择技术并完成项目证据。
