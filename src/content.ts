export interface NavItem {
  text: string
  route: string
}

export interface NavGroup {
  text: string
  items: NavItem[]
}

export interface DocPage {
  path: string
  route: string
  title: string
  section: string
  excerpt: string
}

export interface LoadedDocPage extends DocPage {
  raw: string
}

import { generatedDocs } from './generated/content-index'

const docLoaders = import.meta.glob([
  '../docs/**/*.md', '!../docs/superpowers/**/*.md', '!../docs/clinics/**',
  '!../docs/workshops/**', '!../docs/tech-stack/*/*.md', './generated/lessons/*.md'
], {
  import: 'default',
  query: '?raw'
}) as Record<string, () => Promise<string>>

export const navGroups: NavGroup[] = [
  {
    text: '开始',
    items: [
      { text: '首页', route: '/' },
      { text: '资料清单', route: '/resources' }
    ]
  },
  {
    text: '技术栈',
    items: [
      { text: '总清单', route: '/tech-stack' },
      { text: '精讲写作标准', route: '/tech-stack/writing-standard' },
      { text: '零基础实验准备', route: '/tech-stack/experiment-start' },
      { text: '逐篇评测与返工', route: '/tech-stack/teaching-review' },
      { text: '第一课与面试题复核', route: '/tech-stack/clinic-review' },
      { text: '老师带学复核', route: '/tech-stack/teaching-coverage' },
      { text: '拆分进度', route: '/tech-stack/progress' }
    ]
  },
  {
    text: '基础工具',
    items: [
      { text: 'Linux', route: '/tech-stack/foundation/linux' },
      { text: 'Git', route: '/tech-stack/foundation/git' },
      { text: 'GitHub', route: '/tech-stack/foundation/github' },
      { text: 'Markdown', route: '/tech-stack/foundation/markdown' },
      { text: 'VitePress', route: '/tech-stack/foundation/vitepress' },
      { text: 'Python', route: '/tech-stack/foundation/python' },
      { text: 'Go / Golang', route: '/tech-stack/foundation/golang' },
      { text: 'Java', route: '/tech-stack/foundation/java' },
      { text: 'Shell / PowerShell', route: '/tech-stack/foundation/shell-powershell' },
      { text: 'systemd', route: '/tech-stack/foundation/systemd' },
      { text: '网络基础', route: '/tech-stack/foundation/networking' },
      { text: 'RESTful API', route: '/tech-stack/foundation/restful-api' }
    ]
  },
  {
    text: '前端工程',
    items: [
      { text: 'HTML', route: '/tech-stack/frontend/html' },
      { text: 'CSS', route: '/tech-stack/frontend/css' },
      { text: 'JavaScript', route: '/tech-stack/frontend/javascript' },
      { text: 'Ajax / Fetch', route: '/tech-stack/frontend/ajax' },
      { text: 'TypeScript', route: '/tech-stack/frontend/typescript' },
      { text: 'Vue', route: '/tech-stack/frontend/vue' },
      { text: 'React', route: '/tech-stack/frontend/react' }
    ]
  },
  {
    text: '可观测性',
    items: [
      { text: 'Prometheus', route: '/tech-stack/observability/prometheus' },
      { text: 'Zabbix', route: '/tech-stack/observability/zabbix' },
      { text: 'VictoriaMetrics', route: '/tech-stack/observability/victoriametrics' },
      { text: 'Grafana', route: '/tech-stack/observability/grafana' },
      { text: 'OpenTelemetry', route: '/tech-stack/observability/opentelemetry' },
      { text: 'Alertmanager', route: '/tech-stack/observability/alertmanager' },
      { text: 'Loki', route: '/tech-stack/observability/loki' },
      { text: 'Elasticsearch', route: '/tech-stack/observability/elasticsearch' }
    ]
  },
  {
    text: '云原生',
    items: [
      { text: 'Docker', route: '/tech-stack/cloud-native/docker' },
      { text: 'Docker Compose', route: '/tech-stack/cloud-native/docker-compose' },
      { text: 'Kubernetes', route: '/tech-stack/cloud-native/kubernetes' },
      { text: 'TKE on TCE', route: '/tech-stack/cloud-native/tke-on-tce' },
      { text: 'etcd', route: '/tech-stack/cloud-native/etcd' },
      { text: 'Calico', route: '/tech-stack/cloud-native/calico' },
      { text: 'Cilium', route: '/tech-stack/cloud-native/cilium' },
      { text: 'Helm', route: '/tech-stack/cloud-native/helm' },
      { text: 'NGINX / Ingress / Gateway API', route: '/tech-stack/cloud-native/nginx-ingress' },
      { text: 'Traefik', route: '/tech-stack/cloud-native/traefik' },
      { text: '微服务', route: '/tech-stack/cloud-native/microservices' },
      { text: 'Rancher', route: '/tech-stack/cloud-native/rancher' },
      { text: 'Harbor', route: '/tech-stack/cloud-native/harbor' },
      { text: 'Istio', route: '/tech-stack/cloud-native/istio' },
      { text: 'KubeSphere', route: '/tech-stack/cloud-native/kubesphere' },
      { text: 'Kubeflow', route: '/tech-stack/cloud-native/kubeflow' }
    ]
  },
  {
    text: '虚拟化与私有云',
    items: [
      {
        text: 'KVM 虚拟化',
        route: '/tech-stack/virtualization-private-cloud/kvm'
      },
      {
        text: 'VMware vSphere',
        route: '/tech-stack/virtualization-private-cloud/vsphere'
      },
      {
        text: 'OpenStack',
        route: '/tech-stack/virtualization-private-cloud/openstack'
      },
      {
        text: '华为 FusionSphere',
        route: '/tech-stack/virtualization-private-cloud/fusionsphere'
      },
      {
        text: '腾讯 TCE 全栈地图',
        route: '/tech-stack/virtualization-private-cloud/tencent-tce'
      },
      {
        text: 'TCE IaaS',
        route: '/tech-stack/virtualization-private-cloud/tce-iaas'
      },
      {
        text: 'TCE 运营运维安全',
        route: '/tech-stack/virtualization-private-cloud/tce-operations-security'
      }
    ]
  },
  {
    text: '存储与数据保护',
    items: [
      {
        text: 'IBM Storage',
        route: '/tech-stack/storage-data-protection/ibm-storage'
      },
      {
        text: 'Dell EMC VPLEX',
        route: '/tech-stack/storage-data-protection/dell-emc-vplex'
      },
      {
        text: 'Dell EMC VMAX',
        route: '/tech-stack/storage-data-protection/dell-emc-vmax'
      },
      {
        text: 'Brocade 6510',
        route: '/tech-stack/storage-data-protection/brocade-6510'
      },
      {
        text: 'Ceph',
        route: '/tech-stack/storage-data-protection/ceph'
      },
      {
        text: 'FastDFS',
        route: '/tech-stack/storage-data-protection/fastdfs'
      },
      {
        text: '华为 OceanStor',
        route: '/tech-stack/storage-data-protection/huawei-oceanstor'
      },
      {
        text: '爱数 AnyStorage',
        route: '/tech-stack/storage-data-protection/aishu-anystorage'
      },
      {
        text: 'TCE 存储与数据保护',
        route: '/tech-stack/storage-data-protection/tce-storage'
      }
    ]
  },
  {
    text: '中间件与应用平台',
    items: [
      {
        text: 'IBM WebSphere',
        route: '/tech-stack/middleware-application-platform/websphere'
      },
      {
        text: 'Apache Tomcat',
        route: '/tech-stack/middleware-application-platform/tomcat'
      }
    ]
  },
  {
    text: '自动化',
    items: [
      { text: 'Ansible', route: '/tech-stack/automation/ansible' },
      { text: 'Terraform', route: '/tech-stack/automation/terraform' },
      { text: 'GitHub Actions', route: '/tech-stack/automation/github-actions' },
      { text: 'CI/CD', route: '/tech-stack/automation/cicd' },
      { text: 'Runbook Automation', route: '/tech-stack/automation/runbook-automation' },
      { text: 'n8n', route: '/tech-stack/automation/n8n' },
      { text: 'GitLab', route: '/tech-stack/automation/gitlab' },
      { text: 'Jenkins', route: '/tech-stack/automation/jenkins' },
      { text: 'Apache Maven', route: '/tech-stack/automation/maven' },
      { text: 'Nexus Repository', route: '/tech-stack/automation/nexus-repository' },
      { text: 'SonarQube', route: '/tech-stack/automation/sonarqube' }
    ]
  },
  {
    text: '架构与方案设计',
    items: [
      {
        text: '系统架构与技术方案设计',
        route: '/tech-stack/architecture-delivery/architecture-solution-design'
      },
      {
        text: 'IT 项目管理 / PMP',
        route: '/tech-stack/architecture-delivery/it-project-management-pmp'
      }
    ]
  },
  {
    text: '安全与合规',
    items: [
      {
        text: '网络安全等级保护',
        route: '/tech-stack/security-compliance/mlps'
      },
      {
        text: 'JumpServer',
        route: '/tech-stack/security-compliance/jumpserver'
      }
    ]
  },
  {
    text: '数据与 AI',
    items: [
      { text: 'MySQL / SQL', route: '/tech-stack/data-ai/mysql-sql' },
      { text: 'TDSQL-C MySQL', route: '/tech-stack/data-ai/tdsql-mysql' },
      { text: 'Oracle Database', route: '/tech-stack/data-ai/oracle' },
      { text: 'PostgreSQL', route: '/tech-stack/data-ai/postgresql' },
      { text: 'MongoDB', route: '/tech-stack/data-ai/mongodb' },
      { text: 'Redis', route: '/tech-stack/data-ai/redis' },
      { text: 'Kafka', route: '/tech-stack/data-ai/kafka' },
      { text: 'Apache Pulsar', route: '/tech-stack/data-ai/apache-pulsar' },
      { text: 'TCE 数据与中间件', route: '/tech-stack/data-ai/tce-data-middleware' },
      { text: 'Apache ActiveMQ', route: '/tech-stack/data-ai/activemq' },
      { text: 'RabbitMQ', route: '/tech-stack/data-ai/rabbitmq' },
      { text: 'Apache ZooKeeper', route: '/tech-stack/data-ai/zookeeper' },
      { text: 'Apache Hadoop', route: '/tech-stack/data-ai/hadoop' },
      { text: 'Apache Hive', route: '/tech-stack/data-ai/hive' },
      { text: 'Apache HBase', route: '/tech-stack/data-ai/hbase' },
      { text: 'Apache Spark', route: '/tech-stack/data-ai/spark' },
      { text: 'Apache Flink', route: '/tech-stack/data-ai/flink' },
      { text: 'Apache HAWQ（已退休）', route: '/tech-stack/data-ai/hawq' },
      { text: 'pandas', route: '/tech-stack/data-ai/pandas' },
      { text: '机器学习', route: '/tech-stack/data-ai/machine-learning' },
      { text: 'scikit-learn', route: '/tech-stack/data-ai/scikit-learn' },
      { text: 'TensorFlow', route: '/tech-stack/data-ai/tensorflow' },
      { text: 'PyTorch', route: '/tech-stack/data-ai/pytorch' },
      { text: 'Transformer', route: '/tech-stack/data-ai/transformer' },
      { text: 'Ollama', route: '/tech-stack/data-ai/ollama' },
      { text: 'FastAPI', route: '/tech-stack/data-ai/fastapi' },
      { text: 'LLM / OpenAI API', route: '/tech-stack/data-ai/llm-openai' },
      { text: 'LangChain', route: '/tech-stack/data-ai/langchain' },
      { text: 'LangGraph', route: '/tech-stack/data-ai/langgraph' },
      { text: 'Dify', route: '/tech-stack/data-ai/dify' },
      { text: 'RAG', route: '/tech-stack/data-ai/rag' },
      { text: '向量数据库', route: '/tech-stack/data-ai/vector-database' }
    ]
  },
  {
    text: 'SRE/AIOps 实践',
    items: [
      { text: 'SLI / SLO / SLA', route: '/tech-stack/sre-aiops/sli-slo-sla' },
      { text: '告警治理', route: '/tech-stack/sre-aiops/alert-governance' },
      { text: '事件响应', route: '/tech-stack/sre-aiops/incident-response' },
      { text: 'Runbook', route: '/tech-stack/sre-aiops/runbook' },
      { text: 'RCA 根因分析', route: '/tech-stack/sre-aiops/rca' },
      { text: '变更管理', route: '/tech-stack/sre-aiops/change-management' },
      { text: 'AIOps 闭环', route: '/tech-stack/sre-aiops/aiops-loop' }
    ]
  },
  {
    text: '路线',
    items: [
      { text: '学习路线', route: '/roadmap' },
      { text: '能力地图', route: '/roadmap/00-skill-map' }
    ]
  },
  {
    text: '面试',
    items: [
      { text: '面试准备', route: '/interview' },
      { text: '技术栈模拟面试题与答案', route: '/interview/tech-stack-practice' },
      { text: 'FDE 岗位技术栈', route: '/interview/forward-deployed-engineer-role' },
      { text: 'Kubernetes 平台运维岗位', route: '/interview/kubernetes-platform-operations-role' },
      {
        text: '河北鹰眼智能运维岗',
        route: '/interview/hebei-eagle-eye-operations-engineer-role'
      },
      {
        text: '北京能科瑞元 AI 运维岗',
        route: '/interview/nengke-ai-platform-operations-role'
      }
    ]
  }
]

export function normalizeDocPath(path: string): string {
  const normalized = path.replaceAll('\\', '/')
  const docsIndex = normalized.lastIndexOf('/docs/')
  const withoutPrefix =
    docsIndex >= 0
      ? normalized.slice(docsIndex + '/docs/'.length)
      : normalized.replace(/^(\.\.\/|\.\/)?docs\//, '')

  const withoutMarkdown = withoutPrefix
    .replace(/(^|\/)index\.md$/i, '')
    .replace(/(^|\/)README\.md$/i, '')
    .replace(/\.md$/i, '')

  return normalizeRoute(`/${withoutMarkdown}`)
}

export function normalizeRoute(route: string): string {
  const clean = route
    .replaceAll('\\', '/')
    .replace(/\/+/g, '/')
    .replace(/\/$/, '')

  return clean === '' ? '/' : clean
}

export function markdownLinkToRoute(href: string, currentRoute = '/'): string {
  if (/^(https?:)?\/\//.test(href) || /^[a-z]+:/i.test(href) || href.startsWith('#')) {
    return href
  }

  const [withoutHash, hash = ''] = href.split('#')
  const hashSuffix = hash ? `#${hash}` : ''

  if (!withoutHash.endsWith('.md')) {
    return href
  }

  if (withoutHash.startsWith('/')) {
    return `${normalizeDocPath(`docs${withoutHash}`)}${hashSuffix}`
  }

  // README/index routes omit their filenames; relative links still use the
  // Markdown file's actual directory, not the shortened browser route.
  const sourcePath = getDocByRoute(currentRoute)?.path
  const baseSegments = sourcePath
    ? sourcePath.replaceAll('\\', '/').replace(/^(\.\.\/)?docs\//, '').split('/').slice(0, -1)
    : currentRoute === '/'
      ? []
      : normalizeRoute(currentRoute).split('/').filter(Boolean).slice(0, -1)
  const resolvedSegments = [...baseSegments]

  for (const segment of withoutHash.split('/')) {
    if (segment === '' || segment === '.') {
      continue
    }

    if (segment === '..') {
      resolvedSegments.pop()
      continue
    }

    resolvedSegments.push(segment)
  }

  return `${normalizeDocPath(`docs/${resolvedSegments.join('/')}`)}${hashSuffix}`
}

export const docs: DocPage[] = generatedDocs
  .map((doc) => ({
    ...doc
  }))
  .sort((a, b) => a.route.localeCompare(b.route, 'zh-CN'))

export function getDocByRoute(route: string): DocPage | undefined {
  const normalized = normalizeRoute(route)
  return docs.find((doc) => doc.route === normalized)
}

export async function loadDocByRoute(route: string): Promise<LoadedDocPage | undefined> {
  const doc = getDocByRoute(route)
  if (!doc) {
    return undefined
  }

  const loadRaw = docLoaders[doc.path.replace(/^\.\.\/docs\/tech-stack\/[^/]+\//, './generated/lessons/')]
  if (!loadRaw) {
    return undefined
  }

  return {
    ...doc,
    raw: await loadRaw()
  }
}
