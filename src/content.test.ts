import { describe, expect, it } from 'vitest'
import { extractTitle } from '../scripts/content-utils.mjs'

import {
  docs,
  getDocByRoute,
  loadDocByRoute,
  markdownLinkToRoute,
  navGroups,
  normalizeDocPath
} from './content'

describe('normalizeDocPath', () => {
  it('maps the docs index to the app root', () => {
    expect(normalizeDocPath('../docs/index.md')).toBe('/')
  })

  it('removes docs prefix, README filenames, and markdown extensions', () => {
    expect(normalizeDocPath('../docs/interview/README.md')).toBe('/interview')
    expect(normalizeDocPath('../docs/tech-stack/foundation/linux.md')).toBe(
      '/tech-stack/foundation/linux'
    )
  })
})

describe('markdownLinkToRoute', () => {
  it('leaves absolute, mail, and anchor links untouched', () => {
    expect(markdownLinkToRoute('https://example.com', '/')).toBe(
      'https://example.com'
    )
    expect(markdownLinkToRoute('mailto:test@example.com', '/')).toBe(
      'mailto:test@example.com'
    )
    expect(markdownLinkToRoute('#current', '/')).toBe('#current')
  })

  it('converts same-directory markdown links into routes', () => {
    expect(markdownLinkToRoute('./tech-stack/writing-standard.md', '/')).toBe(
      '/tech-stack/writing-standard'
    )
  })

  it('converts parent-directory README links relative to the current route', () => {
    expect(
      markdownLinkToRoute('../README.md', '/tech-stack/foundation/linux')
    ).toBe('/tech-stack')
  })

  it('keeps anchors after conversion', () => {
    expect(
      markdownLinkToRoute('./roadmap/README.md#学习主线', '/')
    ).toBe('/roadmap#学习主线')
  })

  it('resolves interview README sibling links from the source directory', () => {
    expect(markdownLinkToRoute('./nengke-ai-platform-operations-role.md', '/interview'))
      .toBe('/interview/nengke-ai-platform-operations-role')
    expect(markdownLinkToRoute('../tech-stack/foundation/python.md', '/interview'))
      .toBe('/tech-stack/foundation/python')
  })

  it('preserves source-relative index links, trailing routes and anchors', () => {
    expect(markdownLinkToRoute('./00-skill-map.md#先认路', '/roadmap/'))
      .toBe('/roadmap/00-skill-map#先认路')
    expect(markdownLinkToRoute('./interview/README.md', '/')).toBe('/interview')
    expect(markdownLinkToRoute('./foundation/python.md', '/tech-stack'))
      .toBe('/tech-stack/foundation/python')
  })

  it('keeps file-route behavior for unknown document routes', () => {
    expect(markdownLinkToRoute('./next.md', '/unlisted/topic')).toBe('/unlisted/next')
  })
})

describe('getDocByRoute', () => {
  it.each([
    ['/tech-stack/teaching-review', '技术栈逐篇评测与返工记录', '文章内容变化后旧审校自动失效'],
    ['/tech-stack/experiment-start', '零基础实验开课准备', '怎样记录，才不把预期当实测'],
  ])('loads the new learning page %s from navigation through its actual Markdown loader', async (route, title, evidence) => {
    expect(navGroups.flatMap(group => group.items).some(item => item.route === route)).toBe(true)
    const doc = await loadDocByRoute(route)
    expect(doc?.title).toBe(title)
    expect(doc?.raw).toContain(`# ${title}`)
    expect(doc?.raw).toContain(evidence)
  })

  it('exports at least one document to check', () => {
    expect(docs.length).toBeGreaterThan(0)
  })

  // Keep the normal timeout and report the exact route if a lazy import stalls.
  it.each(docs.map(({ route }) => route))('loads %s with its current Markdown title', async route => {
    const doc = await loadDocByRoute(route)
    expect(doc, route).toBeDefined()
    expect(doc?.raw.trim().length, route).toBeGreaterThan(0)
    expect(doc?.title, route).toBe(extractTitle(doc?.raw ?? ''))
  })

  it('loads the Nengke AI platform operations interview route from the interview navigation', async () => {
    const route = '/interview/nengke-ai-platform-operations-role'
    const title = '北京能科瑞元 AI 运维工程师岗位专项面试路线'
    const interviewNavigation = navGroups.find(group => group.text === '面试')

    expect(interviewNavigation?.items).toContainEqual({
      text: '北京能科瑞元 AI 运维岗',
      route
    })
    expect(getDocByRoute(route)?.title).toBe(title)

    const doc = await loadDocByRoute(route)
    expect(doc?.title).toBe(title)
    expect(doc?.raw).toContain(`# ${title}`)
    for (const evidence of ['存量服务稳定性', '流式响应', '独立通关']) {
      expect(doc?.raw, evidence).toContain(evidence)
    }
    expect(doc?.raw).toContain('https://github.com/quweisheng/zero-to-aiops/tree/main/examples/ai-platform-operations-lab')
    expect(doc?.raw).not.toContain('(../../examples/ai-platform-operations-lab/README.md)')
  })

  it('exposes the teacher-led coverage report in navigation and content', async () => {
    const route = '/tech-stack/teaching-coverage'
    expect(navGroups.flatMap(group => group.items).some(item => item.route === route)).toBe(true)
    const doc = await loadDocByRoute(route)
    expect(doc?.raw).toContain('正文汉字数排除代码')
    expect(doc?.raw).toMatch(/当前纳入 \d+ 篇技术栈/)
  })

  it('returns existing markdown documents by normalized route', () => {
    expect(getDocByRoute('/tech-stack/foundation/linux')?.title).toBe('Linux 深讲')
  })

  it('keeps document metadata lightweight until a page is opened', () => {
    expect(getDocByRoute('/tech-stack/foundation/linux')).not.toHaveProperty('raw')
  })

  it('loads markdown content only for the requested route', async () => {
    const doc = await loadDocByRoute('/tech-stack/foundation/linux')

    expect(doc?.title).toBe('Linux 深讲')
    expect(doc?.raw).toContain('学习目标')
  })

  it('accepts trailing slashes', () => {
    expect(getDocByRoute('/interview/')?.title).toBe('AIOps 面试准备')
  })

  it('reads titles from files that start with a UTF-8 BOM', () => {
    expect(getDocByRoute('/tech-stack/observability/prometheus')?.title).toBe(
      'Prometheus 精讲'
    )
  })

  it('includes the Go large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/foundation/golang')?.title).toBe('Go（Golang）深讲')
  })

  it('includes the Java large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/foundation/java')?.title).toBe('Java 技术栈深讲')
  })

  it('includes the new Microservices and RabbitMQ tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/cloud-native/microservices')?.title).toBe(
      '微服务深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/rabbitmq')?.title).toBe(
      'RabbitMQ 深讲'
    )
  })

  it('includes the RESTful API large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/foundation/restful-api')?.title).toBe(
      'RESTful API 技术栈深讲'
    )
  })

  it('includes the frontend engineering deep-dive documents', async () => {
    const expectedTitles = new Map([
      ['/tech-stack/frontend/html', 'HTML 技术栈深讲'],
      ['/tech-stack/frontend/css', 'CSS 技术栈深讲'],
      ['/tech-stack/frontend/javascript', 'JavaScript 技术栈深讲'],
      ['/tech-stack/frontend/ajax', 'Ajax 技术栈深讲'],
      ['/tech-stack/frontend/typescript', 'TypeScript 技术栈深讲'],
      ['/tech-stack/frontend/vue', 'Vue 技术栈深讲'],
      ['/tech-stack/frontend/react', 'React 技术栈深讲']
    ])

    for (const [route, title] of expectedTitles) {
      expect(getDocByRoute(route)?.title).toBe(title)
      const loaded = await loadDocByRoute(route)
      expect(loaded?.raw).toContain('故障实验')
      expect(loaded?.raw).toContain('GitHub 学习证据')
    }

    const frontendNav = navGroups.find((group) => group.text === '前端工程')
    expect(frontendNav?.items.map((item) => item.route)).toEqual([...expectedTitles.keys()])
  })

  it('includes the Apache ZooKeeper tech-stack document', () => {
    expect(getDocByRoute('/tech-stack/data-ai/zookeeper')?.title).toBe(
      'Apache ZooKeeper 深讲'
    )
  })

  it('includes the Apache Hadoop large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/data-ai/hadoop')?.title).toBe(
      'Apache Hadoop 深讲'
    )
  })

  it('includes the big-data SQL, store, compute, and migration documents', () => {
    expect(getDocByRoute('/tech-stack/data-ai/hive')?.title).toBe('Apache Hive 深讲')
    expect(getDocByRoute('/tech-stack/data-ai/hbase')?.title).toBe('Apache HBase 深讲')
    expect(getDocByRoute('/tech-stack/data-ai/spark')?.title).toBe('Apache Spark 深讲')
    expect(getDocByRoute('/tech-stack/data-ai/flink')?.title).toBe('Apache Flink 深讲')
    expect(getDocByRoute('/tech-stack/data-ai/hawq')?.title).toBe(
      'Apache HAWQ 存量运维与迁移深讲'
    )
  })

  it('includes the Kubernetes control-plane and CNI deep-dive documents', () => {
    expect(getDocByRoute('/tech-stack/cloud-native/etcd')?.title).toBe('etcd 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/calico')?.title).toBe('Calico 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/cilium')?.title).toBe('Cilium 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/traefik')?.title).toBe(
      'Traefik 技术栈深讲'
    )
  })

  it('includes Oracle and PostgreSQL tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/data-ai/oracle')?.title).toBe(
      'Oracle Database 深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/postgresql')?.title).toBe(
      'PostgreSQL 深讲'
    )
  })

  it('includes the SonarQube, MongoDB, and ActiveMQ deep-dive documents', () => {
    expect(getDocByRoute('/tech-stack/automation/sonarqube')?.title).toBe(
      'SonarQube 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/mongodb')?.title).toBe(
      'MongoDB 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/activemq')?.title).toBe(
      'Apache ActiveMQ 技术栈深讲：Classic 与 Artemis'
    )
  })

  it('includes the n8n large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/automation/n8n')?.title).toBe('n8n 技术栈深讲')
  })

  it('includes Machine Learning and LangChain tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/data-ai/machine-learning')?.title).toBe(
      '机器学习'
    )
    expect(getDocByRoute('/tech-stack/data-ai/langchain')?.title).toBe(
      'LangChain 技术栈深讲'
    )
  })

  it('includes the Dify large-company interview deep-dive document', () => {
    expect(getDocByRoute('/tech-stack/data-ai/dify')?.title).toBe(
      'Dify 技术栈深讲'
    )
  })

  it('includes VictoriaMetrics and LangGraph tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/observability/victoriametrics')?.title).toBe(
      'VictoriaMetrics'
    )
    expect(getDocByRoute('/tech-stack/data-ai/langgraph')?.title).toBe('LangGraph')
  })

  it('includes the Zabbix, TensorFlow, PyTorch and Transformer large-company interview deep dives', () => {
    expect(getDocByRoute('/tech-stack/observability/zabbix')?.title).toBe(
      'Zabbix 深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/tensorflow')?.title).toBe(
      'TensorFlow 深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/pytorch')?.title).toBe(
      'PyTorch 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/transformer')?.title).toBe(
      'Transformer 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/data-ai/ollama')?.title).toBe(
      'Ollama 技术栈深讲'
    )
  })

  it('includes the security and compliance documents', () => {
    expect(getDocByRoute('/tech-stack/security-compliance/mlps')?.title).toBe(
      '网络安全等级保护（等保 2.0）深讲'
    )
    expect(getDocByRoute('/tech-stack/security-compliance/jumpserver')?.title).toBe(
      'JumpServer 技术栈深讲'
    )
  })

  it('includes the virtualization and private cloud tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/virtualization-private-cloud/kvm')?.title).toBe(
      'KVM 虚拟化深讲'
    )
    expect(getDocByRoute('/tech-stack/virtualization-private-cloud/vsphere')?.title).toBe(
      'VMware vSphere 深讲'
    )
    expect(getDocByRoute('/tech-stack/virtualization-private-cloud/openstack')?.title).toBe(
      'OpenStack 深讲'
    )
  })

  it('includes the FusionSphere and TCE full-stack deep dives with production evidence', async () => {
    const expectedTitles = new Map([
      ['/tech-stack/virtualization-private-cloud/fusionsphere', '华为 FusionSphere / FusionCompute 技术栈深讲'],
      ['/tech-stack/virtualization-private-cloud/tencent-tce', '腾讯专有云 TCE 全栈技术地图'],
      ['/tech-stack/virtualization-private-cloud/tce-iaas', 'Tencent TCE IaaS 技术栈深讲'],
      ['/tech-stack/virtualization-private-cloud/tce-operations-security', 'Tencent TCE 运营、运维与安全技术栈深讲'],
      ['/tech-stack/cloud-native/tke-on-tce', 'TKE on TCE 技术栈深讲'],
      ['/tech-stack/storage-data-protection/tce-storage', 'Tencent TCE 存储与数据保护技术栈深讲'],
      ['/tech-stack/data-ai/tdsql-mysql', 'Tencent TDSQL-C MySQL 技术栈深讲'],
      ['/tech-stack/data-ai/apache-pulsar', 'Apache Pulsar 技术栈深讲'],
      ['/tech-stack/data-ai/tce-data-middleware', 'Tencent TCE 数据库、缓存、消息与数据平台技术地图']
    ])

    for (const [route, title] of expectedTitles) {
      expect(getDocByRoute(route)?.title).toBe(title)
      const loaded = await loadDocByRoute(route)
      expect(loaded?.raw).toContain('官方')
      expect(loaded?.raw).toContain('故障')
      expect(loaded?.raw).toContain('升级')
      expect(loaded?.raw).toContain('GitHub 学习证据')
    }

    const privateCloudNav = navGroups.find((group) => group.text === '虚拟化与私有云')
    expect(privateCloudNav?.items.map((item) => item.route)).toEqual(
      expect.arrayContaining([
        '/tech-stack/virtualization-private-cloud/fusionsphere',
        '/tech-stack/virtualization-private-cloud/tencent-tce',
        '/tech-stack/virtualization-private-cloud/tce-iaas',
        '/tech-stack/virtualization-private-cloud/tce-operations-security'
      ])
    )
  })

  it('includes the Kubernetes platform operations role gap documents', () => {
    expect(getDocByRoute('/tech-stack/cloud-native/rancher')?.title).toBe('Rancher 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/harbor')?.title).toBe('Harbor 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/istio')?.title).toBe('Istio 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/kubesphere')?.title).toBe('KubeSphere 深讲')
    expect(getDocByRoute('/tech-stack/cloud-native/kubeflow')?.title).toBe(
      'Kubeflow 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/automation/gitlab')?.title).toBe(
      'GitLab 与 GitLab CI/CD 深讲'
    )
    expect(getDocByRoute('/tech-stack/automation/jenkins')?.title).toBe('Jenkins 技术栈深讲')
    expect(getDocByRoute('/tech-stack/automation/maven')?.title).toBe(
      'Apache Maven 技术栈深讲'
    )
    expect(getDocByRoute('/tech-stack/automation/nexus-repository')?.title).toBe(
      'Nexus Repository 深讲'
    )
    expect(
      getDocByRoute('/tech-stack/architecture-delivery/architecture-solution-design')?.title
    ).toBe('系统架构与技术方案设计深讲')
    expect(
      getDocByRoute('/tech-stack/architecture-delivery/it-project-management-pmp')?.title
    ).toBe('IT 项目管理 / PMP 深讲')
    expect(getDocByRoute('/interview/kubernetes-platform-operations-role')?.title).toBe(
      'Kubernetes 平台运维岗位专项路线'
    )
    expect(getDocByRoute('/interview/hebei-eagle-eye-operations-engineer-role')?.title).toBe(
      '河北鹰眼智能运维工程师岗位专项面试路线'
    )
    expect(getDocByRoute('/interview/forward-deployed-engineer-role')?.title).toBe(
      'FDE（Forward Deployed Engineer）岗位技术栈与实战路线'
    )
  })

  it('includes the storage and data protection tech-stack documents', () => {
    expect(getDocByRoute('/tech-stack/storage-data-protection/ibm-storage')?.title).toBe(
      'IBM Storage 深讲'
    )
    expect(getDocByRoute('/tech-stack/storage-data-protection/dell-emc-vplex')?.title).toBe(
      'Dell EMC VPLEX 深讲'
    )
    expect(getDocByRoute('/tech-stack/storage-data-protection/dell-emc-vmax')?.title).toBe(
      'Dell EMC VMAX 深讲'
    )
    expect(getDocByRoute('/tech-stack/storage-data-protection/brocade-6510')?.title).toBe(
      'Brocade 6510 光纤交换机深讲'
    )
    expect(getDocByRoute('/tech-stack/storage-data-protection/ceph')?.title).toBe('Ceph 深讲')
    expect(getDocByRoute('/tech-stack/storage-data-protection/huawei-oceanstor')?.title).toBe(
      '华为 OceanStor 深讲'
    )
    expect(getDocByRoute('/tech-stack/storage-data-protection/aishu-anystorage')?.title).toBe(
      '爱数 AnyStorage 深讲'
    )
  })

  it('includes the middleware and application platform documents', () => {
    expect(
      getDocByRoute('/tech-stack/middleware-application-platform/websphere')?.title
    ).toBe('IBM WebSphere 技术栈深讲')
    expect(
      getDocByRoute('/tech-stack/middleware-application-platform/tomcat')?.title
    ).toBe('Apache Tomcat 技术栈深讲')
  })
})
