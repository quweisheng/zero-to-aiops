## 实战工作坊：打印室收了两份稿，为什么出现三次处理、一条错误、两张成功回执

### 老师先发一份不带软件名字的值班记录

今天请你坐在校园打印室的值班桌旁。甲、乙两位同学先后交了各自的作业。为了不让每个人站在柜台等，接单程序收好文件后就返回一个号码，后台再准备版面。两份准备好的任务合成一批交给同一台输出机。我们只拿纸卡扮演这些动作，不连接真实打印机，也不收真实作业。

下面是老师事先排好的一段小戏。时间以第一位同学到达为零点，单位是秒。注意最右栏，每句话的主语不一定相同。

| 时刻 | 当时观察到什么 | 已经能够证明什么 |
| --- | --- | --- |
| 0 | 甲拿到收件号 | 柜台接受了甲的任务 |
| 1 | 乙拿到收件号 | 柜台接受了乙的任务 |
| 2 | 甲第一次准备版面 | 后台已经取到甲的任务 |
| 3 | 甲这次准备失败 | 此次尝试没做成，允许重试 |
| 4 | 乙准备完成 | 乙的版面已就绪 |
| 5 | 甲第二次准备完成 | 甲也就绪了 |
| 6 | 两份合成一批，开始输出 | 这一批有两个不同来源 |
| 9 | 输出完成，甲乙各获一张完成回执 | 本题约定的两份任务都已完成 |

先把纸折在这里，回答三个问题。问一，老师从错误记录里读出一次失败，能不能写“今天有一半作业打印失败”？问二，负责输出的师傅说他只动手一次，甲乙却各有一张回执，多出来的那张怎么解释？问三，后台把合并批次挂在甲名下，搜索乙看不见输出步骤，就能断定乙没有打印吗？

第一问要换分母。版面准备一共三次，其中一次失败，按尝试算失败率是三分之一；按最后完成的任务算，两份都完成，最终失败为零。若问哪一份经历过重试，是两份里的甲，也就是一半。三种问题拿到三个答案，拿错那个数可能让值班员通知根本没受影响的人。第二问也一样，一个批次可以完成两份作业。第三问更有意思，真正干活的批次没丢，丢的可能是它与乙之间的关系。

### 用不同颜色画两种连接

把甲的接单、登记、交给后台分别写在三张小纸条上，甲在自己这一趟工作里一步带出下一步，画实线。乙也有自己一套。再写一张“批量输出”，从它分别画两条虚线指向来源。实线表示父子关系，虚线表示这项工作还和哪些已知操作有关。纸上先别写秒数，看看能否只凭这些线解释为什么输出既不能冒充甲的私事，也不应该复制成两次真实输出。

一条被整体关联的工作过程叫链路，英文 `Trace`。有开始和结束的一小段工作叫跨度，英文 `Span`。一段工作最多有一个直接父跨度，却可以有多条显式关联，叫 `Link`，下面称跨度链接。链接不是网页地址，记录的是另一段操作的关联信息。带两条链接的批次仍然只干了一次活。它可以有自己的链路编号，双方不会因为出现链接就自动合成同一棵树。

现在换一个条件。若两位同学各打一份，始终不并单，每次接单都同步等着自己这次输出结束，画成各自的父子树就比较容易解释。若隔夜取件，或者一份任务后来又分成三批、每批还合入别人的稿，树的形状就很难承载全部关系。选择表示方式要先说清业务。并非所有后台工作都强制另起一条链，也不是“排得再整齐一点就能让一个跨度认两个亲父亲”。

### 一句话记住这个工具的边界

OpenTelemetry，常简写为 OTel，帮助不同程序用彼此能读懂的方式记录、关联、处理并送出工作证据。它自己不会替你判断打印完成，也不能替业务程序防止重复打印。

小林问：“我们早就有工单号，为什么还要新的号码？”请看甲第一次和第二次，工单号相同，后面要查的却可能是第一次用了哪个组件、在哪一步停、第二次换了什么条件。再看合并输出，承接的工单号有两个。把工单号、这趟链路号、每段操作自己的号码分开，你才能沿不同方向找证据。真实工单号还可能带个人信息，没必要写到每一条观测记录里。

这门小课从**应用自己怎样留下可信的记录**出发。先让一段操作在本机内存里出现，再跨两套程序的交接信封，随后安排两个任务交错执行、一次失败、一次重投和一次合并。最后换几种采样方式，查为什么同一个故事在不同报表里看起来不一样。前面的收集器实验负责讲接收协议，这里不需要容器、不启动网络、不访问后端。两套实验互相补充，一套成功不能替另一套签字。

### 想查原话时去哪里

把官方资料分成三摞。第一摞是[链路调用接口规范](https://opentelemetry.io/docs/specs/otel/trace/api/)，遇到“父节点从哪里来、链接什么时候传、错误状态怎么写”先去这里。第二摞是[记录与采样实现规范](https://opentelemetry.io/docs/specs/otel/trace/sdk/)，它解释什么时候会记录、交给哪个处理器、为什么有些段没导出。第三摞是具体的 [Python 手动埋点指南](https://opentelemetry.io/docs/languages/python/instrumentation/) 和[跨程序传播示例](https://opentelemetry.io/docs/languages/python/propagation/)，按你实际安装的版本验证调用。

后面还会分别用到指标、日志和消息场景的约定。先弄懂一个区别：规范描述希望不同实现怎样协作，某一版语言实现支持哪些类、某一个后端能否展示链接，则需要另外核对。练习里凡是以 `lesson.` 开头的自定义名字都是课堂自定，不是要求所有平台使用的官方标准字段。

## 基础实验：两张操作票，哪一张先掉进盒子

### 先把工具和边界放在桌上

准备一台允许安装学习依赖的个人电脑，一份 Python 三点十二解释器，一处自己的空目录。普通用户权限即可；先通过批准的软件源安装依赖，脚本随后只用内存里的教学数据。下面以 Windows 的 PowerShell 为例。建立新的 `print-class` 文件夹，在编辑器中打开它，再在此处开一个终端。先敲 `Get-Location`，确认显示的就是这个新位置。第一次不熟悉保存文件可先看[实验开始前的准备](../experiment-start.md)，只需会建文件、看路径、从正确目录运行程序。

```powershell
py -3.12 --version
py -3.12 -m venv .venv
if ($LASTEXITCODE -ne 0) { throw '创建本课环境失败' }
.\.venv\Scripts\python.exe -m pip install opentelemetry-api==1.40.0 opentelemetry-sdk==1.40.0
if ($LASTEXITCODE -ne 0) { throw '依赖安装失败' }
.\.venv\Scripts\python.exe -m pip check
if ($LASTEXITCODE -ne 0) { throw '依赖检查有误' }
```

逐条执行，前一条没成功就先停。找不到 `py` 启动器时，先确认已安装解释器及版本，必要时将 `py -3.12` 换成已核对的解释器完整路径。`venv` 给这个目录建专属包环境，之后都明确使用里面的解释器。`pip check` 检查已安装包声明的依赖关系，有冲突不能假设接下来每个接口都会按预期运行。本课实际使用 Python 三点十二点十六和指定的两个一点四十版包，另有依赖引入的语义约定包；[固定教学版本的发行信息](https://pypi.org/project/opentelemetry-sdk/1.40.0/)可核对，不代表生产选型结论。

`API` 是 `Application Programming Interface`，即应用程序调用接口，告诉写代码的人怎么表达“从这里记一段”。`SDK` 是 `Software Development Kit`，即软件开发工具包，这里承担实际生成记录、做选择、调用处理器的工作。只写了一个接口调用并不能证明有内容被保存。我们在代码中主动建立提供者、处理器和内存导出器，不依靠某台电脑提前装好的代理。

请不要在已启用自动埋点、带现成观测平台配置的业务进程里运行这组程序。联系外部服务既没必要，也会把实验和真实判断混在一起。文件放在同一层，保留原名，保存为 UTF-8 文本。不要给自己的脚本起名叫 `opentelemetry.py`，否则导入时可能先读到同名本地文件。下面的 `assert` 相当于老师的核对卡，不满足就停。不要加会跳过它的 `-O` 执行参数。

### 先猜一次：开始、结束、导出是不是同一个时刻

把下面代码保存成 `desk.py`。先顺着最下方两层缩进读，像在纸上画大括号：外面是收件，里面是给稿件标注版面。进入一层时开始一段，退出那层时结束。`with` 负责在离开这段范围时把相关工作收好。你能预测三次打印分别会看到几张已经交出来的完成票吗？

```python
from opentelemetry import trace
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import SimpleSpanProcessor
from opentelemetry.sdk.trace.export.in_memory_span_exporter import InMemorySpanExporter
from opentelemetry.sdk.trace.sampling import ALWAYS_ON

def bench(service="front", sampler=ALWAYS_ON, limits=None):
    box = InMemorySpanExporter()
    provider = TracerProvider(
        sampler=sampler, resource=Resource({"service.name": service}),
        span_limits=limits, shutdown_on_exit=False)
    provider.add_span_processor(SimpleSpanProcessor(box))
    return provider, provider.get_tracer("lesson.print", "1.0"), box

def active():
    return trace.get_current_span().get_span_context()

if __name__ == "__main__":
    owner, pen, box = bench()
    try:
        with pen.start_as_current_span("receive") as outer:
            first = active()
            with pen.start_as_current_span("layout") as inner:
                inner.set_attribute("lesson.paper", "small")
                inner.add_event("format.checked")
                assert active().span_id != first.span_id
                print("both open", len(box.get_finished_spans()))
            print("inside outer", len(box.get_finished_spans()))
            assert active() == first
        done = box.get_finished_spans()
        print("finished", [s.name for s in done])
        assert not active().is_valid
        sub, top = done
        assert sub.parent.span_id == top.context.span_id
        assert sub.context.trace_id == top.context.trace_id
        assert top.parent is None
        print(top.resource.attributes["service.name"], top.instrumentation_scope.name)
        print("trace", format(top.context.trace_id, "032x"))
        print("parent", format(sub.parent.span_id, "016x"))
        print(sub.attributes["lesson.paper"], sub.events[0].name)
    finally:
        owner.shutdown()
```

```powershell
.\.venv\Scripts\python.exe -B -X utf8 desk.py
```

后续说“运行某个文件”，一律使用这条命令替换最后一个文件名即可，不需要重复安装。`-B` 表示不另外保存字节码缓存，`-X utf8` 让本次解释器用统一编码处理文字。结果要看输出和进程结束状态，失败的第一条断言比后面缺了几行打印更值得查。

### 先根据输出画时间线，再认工具名

我这次第一行是 `both open 0`，两层都开始了，但都还没结束；第二行 `inside outer 1`，里面的版面标注结束，外面收件还没结束。第三行 `finished ['layout', 'receive']`，两张票按收工顺序掉进盒子。这一堂用的是同步交接，在这一线程里谁先结束谁先进入内存盒子。跨进程、异步批量导出、网络重试以后都不能靠展示顺序判断父子。

`TracerProvider` 可以想成负责发笔和定交接规则的管理员。它知道这套程序的资源身份、采样选择和怎样处理已经结束的记录。`get_tracer` 给这段埋点代码一支笔。`lesson.print` 是负责写记录的代码范围，`1.0` 是这个范围的示例版本；`Resource` 里的 `service.name` 是被观察服务的名称。你会看到 `front lesson.print`。给另一个后台服务也用同一套埋点代码，服务名应该换，写记录的组件名则可以不换。

`SimpleSpanProcessor` 是一个直接交接的跨度处理器。`InMemorySpanExporter` 是把结果临时放进当前进程内存的导出器。`get_finished_spans()` 读它收到的记录。这里的盒子不是数据库，程序退出后再运行，上一批票不会出现。`shutdown_on_exit=False` 让这份练习明确由最后的 `shutdown` 收尾。前面若抛异常，`finally` 也会尝试关掉这套提供者。手动管理生命周期时，少写这一步将来换上后台批量处理就容易漏掉尾批。

读到 `ALWAYS_ON`，先把它理解为这一阶段要求开始的跨度都按采样保留，便于检查结构。稍后会换成根据父级决定的办法。在这份小程序里，我们没有把提供者装成全局默认，直接找自己创建的那位拿笔。这样可以在一个练习进程里放两套不同身份的服务。若改成到全局索取记录器，却没相应设置全局提供者，就可能拿到不会按本实验规则导出的对象。

### 三种名字相像，不能混用

`trace_id` 是这趟作业链的编号；`span_id` 是某一段动作自己的编号；`parent.span_id` 是这段认的直接父亲的编号。这里的 `ID` 是标识符的简称。程序里按三十二位、十六位十六进制字符打印，前导零也保留，便于同别的系统对齐格式。每次运行号码通常不同；检查的是共享的链路号、不同的自身号码，以及子票上的父号能指回外层而非随便一个同号业务单。

`get_current_span` 读的是“此刻这个执行上下文里正在使用的跨度”，不是取盒子里最近掉下来的票。退出内层后，当前工作重新变成外层；退出最外层，原本就是空的，所以不再有有效的当前跨度。`SpanContext` 是让别的操作能认出这段的轻量关联资料，包含链路号、段号、标志和追踪状态；不等于整张写满耗时、事件和说明的票。

最后一行的 `small` 是一个跨度属性的值，说明本次练习用小版面；`format.checked` 是这段中的时间点事件，表示做过一次格式检查。想知道“它用的什么规格”就看属性，想找“哪一刻有件事发生”就看事件。若格式检查本身也要独立看耗时、错误和下游，可以另立跨度。不要为每一个局部变量都造一张带起止时间的票。

### 如果开场就没有票，先查四件事

第一，终端现在在哪个文件夹？运行 `.\.venv\Scripts\python.exe -m pip show opentelemetry-sdk`，确认版本和安装位置，若提示找不到导出器模块，先核实文件拼写、包版本与当前使用的解释器。第二，这支笔确实由加了处理器的提供者发出吗？假如开了两张桌子，却在甲桌写、到乙桌拿票，安装再多包也没用。

第三，跨度是否已结束？第一行看到零就是应有的结果，不能因为这时没有完成记录就给平台报障。第四，是否选择了记录和导出？这组例子将采样明确设为全选，后续会故意让票不出现。只看一次“盒子空”，还没有足够证据判断是哪一层断了。先把这四问写到学习笔记，再开下一份文件。

## 拿着笔不代表站在这张桌前：一次看懂跨度和活动上下文

### 一个让人认错父亲的程序

有些代码不像上一节那样有很整齐的两层括号。比如先开一张“准备版面”的操作票，等若干条件满足后才让另一段代码收尾。`start_span` 可以单独创建一个跨度，`start_as_current_span` 则是进入一段范围，让这张新票成为这段范围里的当前工作。只拿到一个对象，不等于这个对象已经替换了“现在正办哪件事”。

新建 `seat.py`。先押一道题。运行到 `font` 这张字形检查票时，代码上面最近创建的票叫 `prepare`。它的父亲究竟是 `prepare`，还是更早的 `receive`？再看看第二张查纸张规格的 `paper`，为什么会不同？

```python
from desk import bench, active, trace

owner, pen, box = bench()
try:
    with pen.start_as_current_span("receive") as root:
        parent = active()
        hold = pen.start_span("prepare")
        try:
            assert active() == parent
            with pen.start_as_current_span("font"):
                pass
            with trace.use_span(hold, end_on_exit=False):
                assert active() == hold.get_span_context()
                with pen.start_as_current_span("paper"):
                    pass
            assert active() == parent
            print("before end", [s.name for s in box.get_finished_spans()])
        finally:
            hold.end()
    done = box.get_finished_spans()
    lookup = {s.context.span_id: s.name for s in done}
    tree = {s.name: lookup[s.parent.span_id] if s.parent else "-" for s in done}
    print(tree)
    assert tree == {"font":"receive", "paper":"prepare",
                    "prepare":"receive", "receive":"-"}
    assert len({s.context.trace_id for s in done}) == 1
finally:
    owner.shutdown()
```

运行 `seat.py`。第一行先看到 `font` 和 `paper`。`prepare` 虽然一早就被创建，但要等明确调用 `end` 才交出。第二行显示查字形挂在接单之下，查纸张才挂在准备版面之下。这四段依然共用一条链路号。若你的验收条件只有“所有操作的链号相同”，这次第一段挂错位置也能拿满分。

`trace.use_span` 的意思是临时将这段工作放到当前桌面，离开后还给原来的操作。`end_on_exit=False` 明确告诉它离开这次范围时先不要结束那张票，由外面的所有者负责最终收尾。同一个生命周期最好有清楚的一位负责人，既别忘记结束，也别让两处各自以为应该结束一次。已经结束的记录不是给你继续写字的笔记本，补记录要回看当初应该在哪个有效范围采集，不能寄希望于事后往旧对象加字段。

### 做一个能排除“只是时间太近”的反例

请在 `seat.py` 的练习副本里，把查字形的整个两行小块移到 `use_span` 那层之内，与查纸张处于同一缩进。不要改名字，不改两次检查先后。运行应先在旧的父子断言停下；确认打印出的 `font` 父亲真的变成 `prepare`，再把预期里的 `"font":"receive"` 改成 `"font":"prepare"` 并通过。把你移动前后的两张树抄在一起，原文件不动。

这次改动没有让时间更精确，也没有让两条日志多一个公共关键字。它改变的是创建子跨度那一刻，程序认哪一张是当前工作。排查中经常见到同一逻辑操作在重构后，所有段还在、耗时也差不多，但服务依赖图突然多出一条边。先查活动范围有没有被提前关闭、推迟开启或在回调里没有恢复，不要一上来就改后端查询。

还需要知道这份练习的一个方便假设：四段的名字各不相同，所以最后可以拿名字做字典的键。真实记录里一次重试和下一次重试叫同一个名字很正常。若把输出按名字塞字典，后面一条会盖掉前面一条。生产查询通常先按链路号和跨度号认操作，再按父号或链接认关系，名字留给汇总和阅读。后面的重复任务题就会特意把同名保留下来。

## 两套程序交接一只信封：别把身份证明和关联信息混在一起

### 封面上四段字分别是谁写的

收件台把一次预览请求交给后台。两端不共享内存，后台看不到收件台当前桌上的对象。最轻的办法是在业务消息旁附一份关联信息。发送方把本地上下文写到消息能携带的位置，这叫注入；接收方读回来构造可以作为父级的上下文，这叫提取。承载这些字段的容器常叫 `carrier`，可以是请求头、消息属性，这里只用一个 Python 字典模拟信封。

世界万维网联盟，英文 `World Wide Web Consortium`，常写作 `W3C`，制定了[链路上下文传播格式](https://www.w3.org/TR/trace-context/)。先自己拆下面这个合成例子，不要把任何真实用户的请求头复制进学习笔记。

```text
00-11111111111111111111111111111111-2222222222222222-01
```

第一截 `00` 是此处演示的格式版本。第二截是整趟链路号，三十二个十六进制字符；第三截是此处要送出去的当前跨度号，十六个字符。它将在接收方扮演父号，不是要求接收方也用同一个号码作为自己。最后一截是标志字节，最低位在这里为一，表示带着已采样标志。它不承诺这一段已经被存进数据库，也不授予谁访问那份记录的权利。

我们传的是 `traceparent` 这个字段，英文直观理解为携带父级追踪信息。另一个 `tracestate` 可以带追踪系统约定的附加状态。业务关联的 `baggage` 则是另一类可随上下文携带的键值。先把这三件分开：只装了读写第一类的传播器，不表示第三类也会被写进去。后面会让它们分别走一次。

### 故障实验：整只信封丢了，和信封拿错了，不是同一个事故

我们先做一趟需要等答复的预览请求。收件台叫 `front`，预览台叫 `proof`。`SpanKind` 表示操作在通信中的角色；`CLIENT` 是主动请求的一侧，`SERVER` 是处理传入请求的一侧。稍后真正做异步并单时再换一种关系。这里用两套提供者和两只内存盒，明确以空上下文开始提取，避免同一进程里不小心沿用了外层正在办的事。

保存 `letters.py`。先看 `send` 从前台送出去什么，再看 `accept` 回来的是哪一段。字典里的编号会随运行改变，程序不拿示例固定值冒充当次真实号码。

```python
from desk import bench, active, trace
from opentelemetry.context import Context
from opentelemetry.trace import SpanKind
from opentelemetry.trace.propagation.tracecontext import TraceContextTextMapPropagator

wire = TraceContextTextMapPropagator()

def send(pen):
    envelope = {}
    with pen.start_as_current_span("preview", kind=SpanKind.CLIENT, context=Context()):
        sent = active()
        wire.inject(envelope)
    return envelope, sent

def accept(pen, envelope):
    ctx = wire.extract(envelope, context=Context())
    origin = trace.get_current_span(ctx).get_span_context()
    with pen.start_as_current_span("render", kind=SpanKind.SERVER, context=ctx):
        own = active()
    return origin, own

if __name__ == "__main__":
    a, writer, out = bench("front")
    b, reader, inbox = bench("proof")
    try:
        env_a, from_a = send(writer)
        env_b, from_b = send(writer)
        print("lengths", [len(x) for x in env_a["traceparent"].split("-")])
        invalid = {"traceparent": "00-" + "0"*32 + "-" + "2"*16 + "-01"}
        for label, paper in [("ok", env_a), ("empty", {}), ("zero", invalid),
                             ("swapped", env_b), ("repaired", env_a)]:
            parent, child = accept(reader, paper)
            span = inbox.get_finished_spans()[-1]
            ours = child.trace_id == from_a.trace_id
            print(label, parent.is_valid, parent.is_remote, ours)
            if label in {"empty", "zero"}:
                assert not parent.is_valid and span.parent is None and not ours
            else:
                wanted = from_b if label == "swapped" else from_a
                assert parent.is_remote and not child.is_remote
                assert parent.trace_id == child.trace_id == wanted.trace_id
                assert span.parent.span_id == wanted.span_id
                assert child.span_id != wanted.span_id
                assert ours == (label != "swapped")
        print("stored", len(out.get_finished_spans()), len(inbox.get_finished_spans()))
    finally:
        b.shutdown()
        a.shutdown()
```

运行 `letters.py`，第一行展示四截的字符数二、三十二、十六、二。接下来三个判断依次是“提取的父信息有效吗”“这个父信息来自传播入口吗”“新建的跨度真的属于甲吗”。正常和修复后都是三个真，空信封与零链路号都不是有效父级，最后也接不上甲。最需要你圈出来的是 `swapped`：前两列都真，第三列却是假。

原来，接收者真的提取到了一份格式完全正确的上下文。只是传递的人把乙的信封给了甲。仅仅做合法性检查、统计有没有请求头、甚至统计有没有孤立子跨度都发现不了。解决这类问题要拿两组已知输入同时跑，并且从发送操作到接收操作逐组核对。值班人员只截一条“上游和下游都有编号”的图，不足以证明没有串单。

`is_remote` 中的“远程”指这一份上下文来自提取的传播信息，当前片段对于本地记录器来说是新建的，本身不是远程父信息。你会看见同一个电脑、同一个进程也能做出这个标志。这并不能证明请求真的穿过了网络。我们用对象间的显式交接隔离两端，故意先让 `send` 结束再做接收侧的逻辑，只测字段关系，不拿这两个模拟跨度的起止时间声称测到了真正的同步等待。

最后收到的是前台两张、预览台五张。请你先别急着喊“丢了三次请求”：前台只造两份信封，后面反复拿来做五次独立分支测试。一个段号可以被多次引用，后续新建的跨度各有自己的号码。这条测试没有任何真实调用去重能力。若只看见最后一个数字不对，先查是不是漏跑某一分支、上一分支异常中止、或者把两只盒子写成了同一个对象。

### 为什么提取后还要让它成为当前工作

看上一支程序的 `origin`。我们显式告诉 `get_current_span` 去哪份上下文里找。这个动作与改变全局正在做的工作不是同一件事。如果只是从信封读出一个对象放在 `ctx` 变量里，接着写 `start_as_current_span("render")`，没有传入它，程序仍会从原来正在活动的那份上下文决定父级。单条进程里原先为空，就又新开了一棵树；原先正好有另一件事，反而可能挂到完全不相干的树上。

`Context` 是本次执行所需的一组关联值。下面给这个词加一个很容易忽略的限制：取出其中的父跨度来创建子跨度，并不自动意味着里面所有别的业务键都被设为当前。为让你看到差别，我们给信封再装一小片附签，只放课堂允许的纸张类别。它不影响业务权限，不装任何用户名字。收件台只允许让 `lesson.stock` 这一项通过；另一个内部标记只做分界演示。

### 接一张附签，再把桌面收拾干净

新建 `tags.py`。`baggage.set_baggage` 返回带新值的一份上下文，别误以为传进去的旧对象会原地变化。`attach` 让一份上下文在这个执行范围里生效，返回一张恢复凭条；`detach` 要拿对应的凭条把之前的状态恢复回来。接收方有意在新进程边界的模拟位置从空对象提取，避免旧的课程标记混进来。

```python
from desk import bench, active
from letters import wire
from opentelemetry import baggage
from opentelemetry.context import Context, attach, detach
from opentelemetry.baggage.propagation import W3CBaggagePropagator

owner, pen, box = bench()
tagger = W3CBaggagePropagator()
try:
    carrier = {}
    with pen.start_as_current_span("note"):
        src = active()
        base = baggage.set_baggage("lesson.internal", "draft")
        marked = baggage.set_baggage("lesson.stock", "plain", context=base)
        assert baggage.get_baggage("lesson.stock", context=base) is None
        allowed = baggage.get_baggage("lesson.stock", context=marked)
        assert allowed in {"plain", "heavy"}
        clean = baggage.set_baggage("lesson.stock", allowed, context=Context())
        wire.inject(carrier)
        tagger.inject(carrier, context=clean)
    print("fields", sorted(carrier))
    remote = wire.extract(carrier, context=Context())
    full = tagger.extract(carrier, context=remote)
    with pen.start_as_current_span("parent.only", context=full):
        assert active().trace_id == src.trace_id
        print("only", baggage.get_baggage("lesson.stock"))
    token = attach(full)
    try:
        with pen.start_as_current_span("all"):
            assert active().trace_id == src.trace_id
            print("attached", baggage.get_baggage("lesson.stock"))
            assert baggage.get_baggage("lesson.stock") == "plain"
            assert baggage.get_baggage("lesson.internal") is None
    finally:
        detach(token)
    assert baggage.get_baggage("lesson.stock") is None
    assert not active().is_valid
    assert all("lesson.stock" not in s.attributes for s in box.get_finished_spans())
    print("clean")
finally:
    owner.shutdown()
```

先运行 `tags.py`，暂时不要把两列信封变成自己的通用库。问自己三次：“写进去了没有？读出来放在哪份对象里？此刻工作的程序实际在读哪张桌面？”这三个问题能把同一个“附签没看到”的症状分成不同检查点。

我在本课固定版 Python 实现里看到 `fields ['baggage', 'traceparent']`，接下来 `only None`、`attached plain`、`clean`。仅把 `full` 当作创建跨度的父级来源，链路号已经对上了，却没让之前空桌面里凭空出现纸张类别。第二次明确安装这份上下文，再开始同链路的操作，才从当前桌面读到 `plain`。这里说的是该版这组手动调用的实测差别，框架或自动埋点可能在你写业务逻辑之前就已经做了安装和恢复，不要再盲目重复安装。

`clean` 这个变量特地从空上下文重建允许的附签。若只给原来的对象再添一个批准的值，原有的内部标记也可能同行。这里另外用 `wire` 从仍然活动的来源跨度注入追踪字段。若把只含批准附签的空白新对象也拿去做链路注入，它里面没有有效父票，可能出现“纸张类别在，链路却断了”的反向症状。先想清楚两份材料分别从哪里取，再考虑把这些操作封装进框架。

最后的断言还检查了另一件事：三张已交票的属性里都没有 `lesson.stock`。附签被传了、被读了，不等于已经写进跨度属性，也不等于会成为日志字段。若确实需要按纸张类别汇总，要在通过允许值检查后明确写入指定信号。每加一个字段，想一想要传播到哪些边界、谁能读到、是否值得占据每个请求的空间。建议对照[附签的传播与安全说明](https://opentelemetry.io/docs/concepts/signals/baggage/)。

本例让两段代码共用一位提供者，专门排掉“是不是跨服务配置不同”这个变量；它不声称做过真正的跨机构数据治理。程序只使用这两项已知的小值。实际入口仍需限制整体大小、字段数、类型与允许值；未经信任的外部调用者完全可能自行构造一张附签。写着“可加急”不等于有权插队。处理完必须按相反顺序卸下自己安装的上下文，离开后再做一次无关调用确认没有残留。

## 两人同时办事，为什么偶尔把甲的预览记到乙身上

### 先用两张便签造出一次必现的错

有人说：“我们把当前操作放在一个大家都能访问的变量里就行。”你让甲在纸上写自己的名字，没写完先去等设备。乙接手，同一张纸上写乙。甲回来从纸上读出乙，现在他做的事会被谁领走？这不是编号重复，也跟网络无关。**可同时存在两位办理人，桌上却只有一个共享位置。**

课程里没有必要靠运气多跑几十次来碰这个问题。我们用 Python 的 `asyncio`，也就是让多件待办在等待时轮流推进的工具。`async def` 表示一种可以在中途等待、稍后继续的函数，`await` 表示在这里等一件事，不必占着执行机会。`Event` 像一面小旗，别人举起以后，等它的人才能继续走。用两面旗控制先后，确保甲一定先交出位置，乙写完以后甲再回来取。

新建 `interleave.py`。第一轮 `broken=True`，甲乙都把自己的关联信息放进同一个字典，随后都从那里取。第二轮不再依赖那个共享格子。请先预测，每一轮盒子里的票数、不同链路数、挂错父亲的票数各是多少。

```python
import asyncio
from desk import bench, active
from opentelemetry.context import get_current

async def trial(broken):
    owner, pen, box = bench("preview")
    left, right = asyncio.Event(), asyncio.Event()
    common = {}
    expected = {}

    async def task(letter):
        if letter == "B":
            await left.wait()
        with pen.start_as_current_span("order", attributes={"lesson.card":letter}):
            expected[letter] = active()
            common["place"] = get_current()
            if letter == "A":
                left.set()
                await right.wait()
            else:
                right.set()
            origin = common["place"] if broken else None
            with pen.start_as_current_span("preview", context=origin,
                                           attributes={"lesson.card":letter}):
                pass

    try:
        await asyncio.gather(task("A"), task("B"))
        done = box.get_finished_spans()
        wrong = []
        for s in done:
            if s.name != "preview":
                continue
            letter = s.attributes["lesson.card"]
            wanted = expected[letter]
            if (s.parent is None or s.parent.span_id != wanted.span_id
                    or s.context.trace_id != wanted.trace_id):
                wrong.append(letter)
        print("shared" if broken else "current", len(done),
              len({s.context.trace_id for s in done}), wrong)
        assert len(done) == 4
        assert wrong == (["A"] if broken else [])
    finally:
        owner.shutdown()

async def main():
    await trial(True)
    await trial(False)

asyncio.run(main())
```

运行 `interleave.py`。故障组是 `shared 4 2 ['A']`，修复组是 `current 4 2 []`。两组都是四张票、两条链、两个叫作预览的操作。假如值班大屏只看这三个数字，你看不出任何异常。给每趟业务配一个独立的允许使用的测试标记，再检查子级是否挂在应属的父亲上，才能揭露这次串单。

### 把执行顺序再慢放一次

甲先开始收件，存下自己的标准答案，覆盖共享格子，举左旗，等右旗。乙等左旗一到，进来写自己的关联信息，举右旗，顺势完成自己的预览并退出。现在共享字典里保存的仍是乙那份上下文；哪怕乙的操作已经结束，这份引用也不会自动变成甲。甲拿它作为明确指定的父级，预览就挂错地方。从时间错位可以怀疑问题，真正确认仍靠身份对照。

第二轮 `origin=None`，表示没有额外指定父级，在当前活动的上下文里找。这里两件事由 `asyncio.gather` 分别作为任务推进；在我们固定使用的解释器和这套实现中，当前上下文能够随各自任务被恢复，所以甲回来时仍能找到甲。不要从中推出“所有并发都会替我传好”。尤其是提交到另一线程、把一项工作写进队列十分钟后再取、交给外部程序，都有自己的交接边界。

我再改一处：如果把 `expected` 也改成只留一个共享位置，最后拿刚写进去的乙的号码判断两个子级是否都属于乙，故障版可能被判优秀。检查程序如果和被检查程序共用同一个错误假设，这个检查比没有检查更让人放心，又更容易误导人。生产探针的预期归属应在发送侧独立登记，不能从接收后的错误图里反推出“应该这样”。

### 到底在哪一刻把上下文带走

再做两道容易说反的选择题。第一，先准备好一个将来要执行的异步函数，等离开收件范围再把它交给任务系统；和现在就创建任务、让它稍后再运行，是同一回事吗？第二，当前线程里有一张收件票，交给一个空闲的工作线程做，默认就一定拿得到这张票吗？

下面用一份固定版 Python 的实验回答，只对这里的运行形式负责。`create_task` 是把待运行的协程交给任务调度器。`ThreadPoolExecutor` 可以先理解为有固定几位值班人员的小组，这里只放一人。`copy_context` 在明确的时刻复制当前执行上下文，随后使用副本的 `run` 让工作在那份环境里运行。跨线程真实应用应查具体框架和埋点库是否已做相应工作，避免重复包裹。

```python
import asyncio
from concurrent.futures import ThreadPoolExecutor
from contextvars import copy_context
from desk import bench, active

def work(pen, name):
    with pen.start_as_current_span(name):
        return active()

async def later(pen, name):
    return work(pen, name)

async def main():
    owner, pen, box = bench("handoff")
    try:
        with pen.start_as_current_span("order"):
            src = active()
            early = asyncio.create_task(later(pen, "registered"))
            just_recipe = later(pen, "made")
            here = copy_context()
        late = asyncio.create_task(just_recipe)
        await asyncio.gather(early, late)
        with ThreadPoolExecutor(max_workers=1) as team:
            team.submit(work, pen, "prime").result()
            with pen.start_as_current_span("other"):
                second = active()
                team.submit(work, pen, "manual").result()
                team.submit(here.run, work, pen, "copied").result()
                await asyncio.to_thread(work, pen, "helper")
            team.submit(work, pen, "after").result()
        seen = {}
        for span in box.get_finished_spans():
            parent = span.parent
            tag = "-" if parent is None else (
                "order" if parent.span_id == src.span_id else
                "other" if parent.span_id == second.span_id else "?")
            seen[span.name] = tag
        print(sorted(seen.items()))
        assert seen == {"order":"-", "registered":"order", "made":"-",
                        "prime":"-", "other":"-", "manual":"-",
                        "copied":"order", "helper":"other", "after":"-"}
    finally:
        owner.shutdown()

asyncio.run(main())
```

将它保存成 `handoff.py` 并运行。先在结果里找 `registered` 和 `made`。前者在收件台还开着时就把任务登记好了，后面即使收件已结束，它仍带着当时的父级。后者只是先准备了一份待执行的协程，实际登记任务时外层已退出，因而没有那份父级。这条记录也在提醒你，有父子关系不等于父级一直等子级结束。跨度可以延后运行，不应只凭图上两块是否完全重叠判断有没有关联。

再看三条跟线程有关的结果。`manual` 由这位预先做过空白任务的员工直接接活，没拿到当前主线程的 `other`。`copied` 带的是更早保存的 `order`，不是提交时刚好在主线程活动的 `other`。`helper` 走的是 `asyncio.to_thread`，这次从当前异步任务带走的是 `other`；它不承诺使用我们前面建的那位指定员工。`after` 回到指定员工查一次空白，证明刚才显式复制的状态没有留在那里。

把规则写严谨：在这里创建异步任务默认复制当时的执行上下文；直接给这个已有线程池提交工作，不自动等价于那次复制。复制是浅复制，里面若塞一个可变字典，各方仍可能一起改同一个对象。每次真正并行提交需要各自的副本，不要让同一份上下文同时进入多个线程。参考 [Python 的任务创建说明](https://docs.python.org/3.12/library/asyncio-task.html) 和[上下文变量与副本](https://docs.python.org/3.12/library/contextvars.html)。

如果运行失败，先看是否把脚本放进已经运行事件循环的交互环境。本课用普通命令行启动新进程，`asyncio.run` 负责这次循环的开始与结束。若同一机器上手动提交也带走了关联，查是否有自动线程埋点、版本变化或其他包装，不要为了复现老师的结果去关业务系统的采集。本课在单人线程池里调用 `result` 等完就走，故意简化时序；真实异步请求处理时不能把阻塞等待大量塞进事件循环，否则其他工作也要跟着停。

## 三次准备、一批输出：把真正的关系写进票里

### 先把父亲的座位空出来

终于轮到开头那两份作业了。准备操作的直接来源是一份交付给后台的消息。若我们的关注点是一次作业的整段经历，而且每次消费都只处理一个消息，可以在约定允许的情况下考虑让消费者延用这个来源做父级。这一回老师特意选另一套办法：每次处理都给自己开一条新链，再用链接指回消息的创建操作。它能自然过渡到最后同一批有多个来源的情形。

`PRODUCER` 是把任务生产出来供以后处理的一端，`CONSUMER` 是接受并处理这些任务的一端。经过队列后，两端不必互相等着回答。这里用一个课堂信封对应一次生产动作，同一信封可以被后台重新拿出来处理。最后合批是在后台内部做的工作，没模拟另外一次跨网络通信，所以保留内部操作的默认角色。具体消息系统要细看[消息跨度与链接约定](https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/)，区分创建、发送、接收和处理，不能凭这个简化版本宣称已经按某个消息中间件的全部语义埋好了点。

现在选两种颜色，红笔写业务单，蓝笔写一张票的编号。先画出两个来源和三次处理，再圈出将交给批次的两张**成功准备票**。失败那张没有产出版面，不能混进去。两次做甲时都拿同一个信封，后一次不需要假装是前一次未结束时在里面做的一步。

保存 `press.py`。这里让准备函数直接返回一份可以关联的结果，用空值表示这次没准备好。以后想换记录策略，业务是否完成仍然由那一笔真实工作决定，不能去问导出盒子里有没有票。为了练习，还会故意给合并函数送一次重复材料。

```python
from desk import bench, active, trace
from letters import wire
from opentelemetry.context import Context
from opentelemetry.trace import Link, SpanKind, Status, StatusCode

def offer(pen, card):
    msg = {}
    with pen.start_as_current_span("submit", context=Context(),
            kind=SpanKind.PRODUCER, attributes={"lesson.card":card}):
        wire.inject(msg)
        return msg, active()

def prepare(pen, card, msg, turn, works):
    decoded = wire.extract(msg, context=Context())
    parent = trace.get_current_span(decoded).get_span_context()
    refs = [Link(parent)] if parent.is_valid else []
    with pen.start_as_current_span("prepare", context=Context(),
            kind=SpanKind.CONSUMER, links=refs,
            attributes={"lesson.card":card, "lesson.turn":turn}) as ticket:
        if not works:
            ticket.add_event("font.unavailable")
            ticket.set_status(Status(StatusCode.ERROR, "layout not ready"))
            return None
        return card, active()

def group(pen, papers):
    accepted = {}
    for card, source in papers:
        if card in accepted and accepted[card] != source:
            raise ValueError("conflicting copies")
        accepted[card] = source
    refs = [Link(source) for source in accepted.values() if source.is_valid]
    with pen.start_as_current_span("batch", context=Context(), links=refs,
            attributes={"lesson.cards":len(accepted)}):
        return sorted(accepted)

if __name__ == "__main__":
    front, issue, start = bench("counter")
    back, handle, end = bench("layout")
    try:
        a, sa = offer(issue, "A")
        b, sb = offer(issue, "B")
        first = prepare(handle, "A", a, 1, False)
        ready_b = prepare(handle, "B", b, 1, True)
        ready_a = prepare(handle, "A", a, 2, True)
        assert first is None
        receipts = group(handle, [ready_b, ready_a, ready_b])
        attempts = [s for s in end.get_finished_spans() if s.name == "prepare"]
        batch, = [s for s in end.get_finished_spans() if s.name == "batch"]
        all_spans = start.get_finished_spans() + end.get_finished_spans()
        assert len(all_spans) == len({s.context.trace_id for s in all_spans}) == 6
        assert all(s.parent is None for s in all_spans)
        assert len(attempts) == 3
        for s in attempts:
            card = s.attributes["lesson.card"]
            source = {"A":sa, "B":sb}[card]
            ref, = s.links
            assert ref.context.trace_id == source.trace_id
            assert ref.context.span_id == source.span_id
            print(card, s.attributes["lesson.turn"], s.status.status_code.name)
        ident = lambda c: (c.trace_id, c.span_id)
        assert {ident(r.context) for r in batch.links} == {ident(ready_a[1]), ident(ready_b[1])}
        print("batch", len(batch.links), receipts, "traces", len(all_spans))
        assert len(batch.links) == 2 and receipts == ["A", "B"]
    finally:
        back.shutdown()
        front.shutdown()
```

运行 `press.py`。前面应该是甲第一次出错、乙第一次和甲第二次都没显式设状态，最后一行 `batch 2 ['A', 'B'] traces 6`。先别拿六这个数字下结论。两张生产票、三张准备票、一张合并票，**六段碰巧也是六条链**，因为我们有意让每一段都从空上下文开始。增加一层同链子跨度，两个数字就不再相等。

### 这六个根怎么找回整场故事

手指按住合并票，这里有两条链接。先从其中一条拿到目标的链路号和段号，去找那张具体的准备票；再从准备票的链接找到提交票。如果想从甲的提交票反过来找两次准备，问题就变了。链接存在两张准备票上，不在提交票上。查找功能需要能按照“谁引用了这一对编号”反向检索，或者你有另外的受控关联索引。某个界面只展示父子，不代表采集时遗漏了链接。先问它到底读了哪些字段。

请你算真实有几条链接。第一、第二次准备甲各一条，准备乙一条，合并再两条，共五条。若只把所有提交者都连到合并票，图上看着也有两条线，但无法区分甲哪一次准备最终入批。我们的选择先指向成功的准备结果，保留了这个问题的答案。业务若还需要证明哪个提交版本被采用，就得另存受约束的版本证据，不能拿不可保证保留的链路资料替代。

有同学认真地问：“代码里真拿了三份材料去合并，怎么不算三份完成？”最后一份就是前面乙那张纸的再次递交，课堂规则允许同一次准备结果被重复交来，只认一次；同号却来自两张不同准备票，就停下来让老师看。这是一个**刻意狭窄的练习条件**，用关联信息区分测试副本。正式系统要用业务自己的交付版本和受保护的幂等记录辨认重复。关联号可能重建、缺失、被采样、被错误传入；这个进程里的小字典也管不了两台机器同时开印，更管不了重启。

反过来，若你删去循环里的合并动作，让每份材料都贡献一条链接，去重后的集合检查仍能通过，因为集合恰好掩盖了重复。最后一条长度断言就派上用场了。把身份集合与出现次数一起检查，才能排除“全在，只是多了一条”。同样的技巧可用于核对重试后重复记录、双重埋点或同一消息被两个接收器并行消费。

### 再做一次关联损坏，看看该不该撤回回执

在副本里只把 `ready_b = prepare(handle, "B", b, 1, True)` 中的信封 `b` 改成空字典。预测：乙仍准备成功，合并仍收到两种材料，问题会在哪一步暴露？运行会在 `ref, = s.links` 处遇到拆不出一个元素的错误，因为乙那次准备的来源链接数变成了零。请在收集完 `attempts` 后、进入核验循环之前临时打印 `receipts, [len(s.links) for s in attempts]`，应看到两张回执和一、零、一。恢复信封再跑。

现在你可以分别提交两条判断：“在这份本机模型里，乙确实作为一份成功结果进入了批次；从这张准备票已经不能沿关联字段证明它来自乙的哪张提交票。”两者不矛盾。批次到乙这次准备仍有链接，缺口只在准备到提交那一跳。因为缺了关联就让用户重新打印，有可能反过来制造真实的重复业务。

核对合并关系时还有一处 Python 细节。我们把每份关联取成由两个整数构成的编号对，`ident` 就是在做这一步。整份关联还含有额外追踪状态，这个版本把它直接塞进集合会报 `unhashable type: 'TraceState'`，意思是里面有不能直接作为这种集合元素的值。我们恰好只要检验两对身份，抽出两列既避免了这个错误，也说清了这条断言没检查标志位和其他状态。

## 看上去没有红灯，怎么证明这段没有失败

### 别急着替未来签一张成功证明

回想刚才输出里的 `UNSET`。它表示没有显式给出成败状态，不是程序卡住了，也不能一律翻成“失败”。一般成功的操作常保留未设置；确认失败可以按语义约定记 `ERROR`。`OK` 是一个明确的肯定判断，作用比一句随手写的“开始顺利”强得多。在本课版本里，一旦设定它，之后试图再标错会被忽略。想想收件时谁也不知道后台版面最后能不能准备成功。它们本就不该共用一张一上来就盖了成功章的票。

保存 `stamp.py`。我们只制造一句固定的示例异常，不把用户内容带到事件里。先别看断言，猜四种情况下盒子里的状态和事件各是什么，尤其想一想“异常已经被程序接住”和“这个操作达到了它的目标”是不是一个意思。

```python
from desk import bench
from opentelemetry.trace import Status, StatusCode

owner, pen, box = bench("layout")
try:
    with pen.start_as_current_span("early") as s:
        s.set_status(Status(StatusCode.OK))
        s.set_status(Status(StatusCode.ERROR, "late"))
        s.add_event("font.unavailable")
    with pen.start_as_current_span("caught"):
        try:
            raise ValueError("demo")
        except ValueError:
            pass
    with pen.start_as_current_span("reported") as s:
        try:
            raise ValueError("demo")
        except ValueError:
            s.add_event("layout.rejected")
            s.set_status(Status(StatusCode.ERROR, "no layout"))
    try:
        with pen.start_as_current_span("escaped"):
            raise ValueError("demo")
    except ValueError:
        pass
    actual = [(s.name, s.status.status_code.name, [e.name for e in s.events])
              for s in box.get_finished_spans()]
    print(actual)
    assert actual == [("early", "OK", ["font.unavailable"]), ("caught", "UNSET", []),
                      ("reported", "ERROR", ["layout.rejected"]),
                      ("escaped", "ERROR", ["exception"])]
finally:
    owner.shutdown()
```

第一张 `early` 上有一个不利事件，状态仍是明确成功。第二张 `caught` 状态没设置、也没有异常事件。第三张 `reported` 在接住异常以后向记录器交代了本次准备没完成。第四张 `escaped` 让异常先穿过跨度管理的范围，再在外面接住。这套手动接口的默认异常处理能看见它，帮我们标了错误并记录异常事件。把最后一个 `except` 挪进跨度内，角色就变了。

请把四条读成四句不同的证词。事件不自动改状态；程序接住了某件事不等于记录器知道它；记录器看到错误也不等于所有上层都失败；一条业务目标是否达成还取决于有无替代方案。比如找不到首选字形却用同等可接受的替代字形完成了任务，记录一次降级事件可能比把最终整单算成失败更有用。反过来，程序正常返回“未生成版面”，没有抛出异常，那张准备票也可以确实是错误。

真实异常事件可能含消息、堆栈、路径和输入片段。为得到一个错误类别就把原始异常发往所有后端未必合适。可按已审核的埋点方案使用 `record_exception=False` 控制这条默认记录路径；`set_status_on_exception` 又是另一项行为。错误描述、手工事件、自动埋点和日志仍需分别检查。关闭一项功能并不能保证别处不会把同样内容送出。

### 一张票写不下，也会丢东西

还有一种情况，票完整地掉进了盒子，状态也正确，唯独找不到原先准备好的一条链接。先把盒子留在眼前，只把单票的空间缩小。`SpanLimits` 管单次记录能用多少格子。我们给跨度属性两格、事件一格、链接一格，不对业务能收几份稿做限制。

新建 `pockets.py`。它先在一张不限得这么紧的桌上准备两份来源，再去有限额的那张桌子合并。先问“哪一张消失”，再问“有没有证据说明原本不止这么多”。

```python
from desk import bench, active
from opentelemetry.sdk.trace import SpanLimits
from opentelemetry.trace import Link

first, sender, out = bench("layout")
last, writer, inbox = bench("press", limits=SpanLimits(
    max_span_attributes=2, max_events=1, max_links=1))
try:
    origins = {}
    for letter in ["A", "B"]:
        with sender.start_as_current_span("ready"):
            origins[letter] = active()
    with writer.start_as_current_span("batch", links=[Link(x) for x in origins.values()]) as s:
        for key in ["sheets", "colour", "size"]:
            s.set_attribute("lesson." + key, 1)
        s.add_event("checked")
        s.add_event("packed")
    one, = inbox.get_finished_spans()
    print(sorted(one.attributes), [e.name for e in one.events],
          [k for k,v in origins.items() if v == one.links[0].context])
    counts = (one.dropped_attributes, one.dropped_events, one.dropped_links)
    print("dropped", counts)
    assert (len(one.attributes), len(one.events), len(one.links)) == (2, 1, 1)
    assert counts == (1, 1, 1)
finally:
    last.shutdown()
    first.shutdown()
```

运行 `pockets.py`，先读第二行。三个一表示在单票这一层已经各少了一项。现在你去把后面接收器的排队空间加大十倍，能从这只盒子里找回被排除的那条来源吗？不能，交到下一个环节之前它就不见了。

我这里第一行还剩颜色、尺寸，事件只看见打包，链接只剩乙。请在副本把三个限额改成三、二、二，两条断言右侧分别改成 `(3, 2, 2)` 和 `(0, 0, 0)`，再运行。第二行全零，可第一行的链接为什么只打印甲？仔细读 `one.links[0]`，这行从一开始就只在问“第一条指向谁”。现在它是甲。把判断式改成 `if any(v == link.context for link in one.links)` 就能读出两人。显示程序也能制造少一张的假象。

请不要把“这一版保留了哪一项”当成所有语言实现和后端的保证。限额可能在不同层、不同粒度生效。每张跨度可放几个事件，与单个事件里能放几个属性，是两道不同的门。仅仅把应用属性总数控制好，也不能推断字符串没有被截短、链接里的属性没有受限或后端没有再做处理。排查时应在本地构造刚好等于上限和超一项的两份样本，再从产生端向后逐站核对，不能拿某一层的零丢弃去担保全部链路。

如果一批要合上万份作业，是否干脆把每张跨度的链接限额都提高到一万？请算上构造对象的内存、排队期间的存活、序列化字节、网络和索引的代价。业务上必须完整保留的成员清单，应有独立的可靠归档与查询。观测票可以保留成员总量、选取规则、受控的少量示例链接和可授权的批次关联手段。随机留下几条、却把它展示成完整清单，是把观察范围写错了。

## 记录、采样、导出：把四个判断分开填

### 拿到了编号就一定能查到吗

先把“采样”想成一位在入口决定留哪些工作样本的值班员。若每次操作都要生成很详细的记录、每条记录又在许多地方保存很久，成本可能超过业务本身。但越早决定留不留，越难知道最后会不会出错。这道矛盾要从最小的一段操作讲起。

取一张纸写四列。第一列有没有效的关联编号；第二列正在进行时是否收集详细资料；第三列是否带上选中标志；第四列导出器最后是否收到。别把这四列都写成“是”或都写成“否”。在这里，一个不记细节的跨度仍可携带一个有效身份传下去；一个收集过细节的跨度也可以没被选中导出。

保存 `choices.py`。`Sampler` 是做决定的策略。创建跨度时，提供者会问 `should_sample`，也就是“这次怎么处理”。`Decision` 列出选择，`SamplingResult` 包住这次选择和需要交还的资料。本实验只造没有父级的新根，不尝试写一套可上线的跨服务状态继承规则。我们还放一位观察员 `Watch`，它是个极简的跨度处理器，在结束回调 `on_end` 里数一下自己看过几张票。

```python
from desk import bench, active
from opentelemetry.sdk.trace import SpanProcessor
from opentelemetry.sdk.trace.sampling import Sampler, Decision, SamplingResult

class Choose(Sampler):
    def __init__(self, how):
        self.how = how

    def get_description(self):
        return "lesson-" + self.how.name

    def should_sample(self, parent_context, trace_id, name, kind=None,
                      attributes=None, links=None, trace_state=None):
        return SamplingResult(self.how, attributes, trace_state)

class Watch(SpanProcessor):
    def __init__(self):
        self.finished = []

    def on_end(self, span):
        self.finished.append(span.name)

for how, wanted in [
        (Decision.DROP, (True, False, False, 0, 0)),
        (Decision.RECORD_ONLY, (True, True, False, 1, 0)),
        (Decision.RECORD_AND_SAMPLE, (True, True, True, 1, 1))]:
    owner, pen, box = bench(sampler=Choose(how))
    watch = Watch()
    owner.add_span_processor(watch)
    try:
        with pen.start_as_current_span("check") as s:
            now = active()
            beginning = now.is_valid, s.is_recording(), now.trace_flags.sampled
            if s.is_recording():
                s.add_event("checked")
        row = beginning + (len(watch.finished), len(box.get_finished_spans()))
        print(how.name, row)
        assert row == wanted and not s.is_recording()
    finally:
        owner.shutdown()
```

运行 `choices.py`。第四列现在细分成两列，一个看观察员接没接到，一个看内存盒收到没有。请先把最右边遮上，逐行预测。

| 入口选择 | 关联有效 | 进行中在记 | 标志已选中 | 结束观察员看见 | 内存导出器收到 |
| --- | --- | --- | --- | --- | --- |
| 丢掉细节 | 是 | 否 | 否 | 零 | 零 |
| 只记录 | 是 | 是 | 否 | 一 | 零 |
| 记录并选中 | 是 | 是 | 是 | 一 | 一 |

第一行是 `DROP`。省下跨度细节的收集工作，并不等于把业务动作也删了。第二行 `RECORD_ONLY` 最容易答错。我们的观察员确实收到一张已结束记录，但使用的简单处理器会检查选中标志，不把这一行交给内存导出器。因此业务上有人想“先在应用只记录，等到了收集器再决定要不要保留所有错误”，这套接法第一步就走不通，收集器根本收不到它。第三行 `RECORD_AND_SAMPLE`，两位都看见了。

### 忙的时候少做哪一件事才有用

代码在写事件前问了 `is_recording()`。如果某个字段要做很贵的计算，比如汇总很多版面特征，可以先问是否在记录，再决定是否为观测额外计算。不要把真正需要完成的版面准备放进这个条件。否则你一改采样策略，业务行为也跟着变。还要看你想省的是哪一步：如果在调用函数前就把大文本构建好了，函数内部不采样省不回之前那笔计算。

现在注意最后的断言。离开操作范围以后，即使刚才被选中的那张票，问它现在是否还接受记录，回答也是“不”。因此事故复盘说“我们在请求完了以后检查，全部都是不记录，所以系统一直没开采样”，证据时点选错了。要分别留创建时的决策、工作期间的观察、结束时的回调、出口统计。最后一个时点不够还原前面三个。

如果输出第二行观察员也为零，先检查你有没有通过 `add_span_processor` 把它挂到这位实际发笔的提供者上，是否等跨度结束后才读取列表。若你把观察员加在导出器之后的远端查询层，第二行本来就不可见。层次不同，能观察的集合也不同。本例的列表只用于三次短实验；真实服务不能把所有结束对象在进程里无限积压，也不应在同步回调里等待很慢的外部依赖。

### 父票说留，接班的人却写着根不留，听谁的

先让两位收件员各做一次预览。一位选中，一位不选中，两人都把各自的信封给同一个后台。后台挂了一张告示：“凡是自己从头发起的工作，一概不留。”甲信封里已经有一位被选中的外来父亲，算不算自己从头发起？现在再把同一份信封放到链接位置，答案会不会变？

新建 `parents.py`。`ParentBased` 表示先分有没有有效父级，有父级再考虑来自本地还是由外面传来、父级有没有选中。`root` 是根操作使用的策略。这里仅覆盖根策略，其余分支沿用固定版的默认设置。第二个后台故意不用这张分流表，直接一律选中。

```python
from desk import bench, active
from letters import send, wire
from opentelemetry.context import Context
from opentelemetry.trace import Link, SpanKind
from opentelemetry.sdk.trace.sampling import ALWAYS_OFF, ALWAYS_ON, ParentBased

def from_counter(policy):
    owner, pen, box = bench("front", sampler=policy)
    try:
        paper, src = send(pen)
        return paper, src, len(box.get_finished_spans())
    finally:
        owner.shutdown()

def check(policy, examples):
    owner, pen, box = bench("proof", sampler=policy)
    flags = []
    try:
        for name, envelope, remote_link in examples:
            ctx = wire.extract(envelope, context=Context())
            links = [Link(remote_link)] if remote_link else []
            with pen.start_as_current_span(name, context=ctx, links=links,
                                           kind=SpanKind.SERVER):
                top = active()
                with pen.start_as_current_span("local"):
                    sub = active()
                flags.append((top.trace_flags.sampled, sub.trace_flags.sampled))
                assert top.trace_id == sub.trace_id
        print(flags, len(box.get_finished_spans()))
        return flags
    finally:
        owner.shutdown()

on, keep, n = from_counter(ALWAYS_ON)
off, skip, m = from_counter(ALWAYS_OFF)
print(n, m, on["traceparent"][-2:], off["traceparent"][-2:])
assert n == 1 and m == 0 and keep.is_valid and skip.is_valid
items = [("from.yes", on, None), ("from.no", off, None),
         ("missing", {}, None), ("link", {}, keep)]
yes = (True, True)
no = (False, False)
assert check(ParentBased(root=ALWAYS_OFF), items) == [yes, no, no, no]
assert check(ALWAYS_ON, items) == [yes, yes, yes, yes]
```

第一轮四对里只有第一对亮两盏灯。父级是有效的外来已选中跨度，后台愿意跟随；它新建的本地子跨度又跟随它。第二对识别到未选中的外来父级，仍然能拿到关联号，但没选中。第三对没收到父级，走自己的根策略。第四对手里确实有一张被选中的来源票，只给它放在了链接栏。对于这里这套策略，链接不占父级的位置，仍按根处理。四次后台执行加四次本地动作，第一轮只导出两段。

第二轮八段全留。这不叫“补全上游漏掉的记录”。第二份信封中的来源本来就没进前台盒子，后台只把自己的两段交出来。界面看到一个子票声称有父亲，却找不到父票，可能是这种策略不一致，不必然表示信封丢了。反过来，信封真的丢了，后台采用只跟父级、自己不起样本的设置，整段反而可能不见。可以临时用合成探针在两端比对选择标志、输入父号、本端创建状态和已交张数，别拿一个空界面猜四种原因。

再看第一行最后两个字段，那是本次生成的追踪标志字节。读选中状态应看对应的位，程序用 `trace_flags.sampled`，不要把整个字节硬写成“只有等于字符串零一才算”。标志还有其他位和演进空间。这一题第四份用的是原来本地生成的关联对象直接做链接，刻意排除了编码损失，不是在宣称把真实远端信封又读了一次。

### 委屈的最后一秒：为什么出错再说留已经迟了

接下来专访一次入口值班员。我们告诉他：“开工时看到这是一次补印，就留下；其他不留。”实际输入安排三种：一开始就说明补印，开工以后才补填说明，始终没说明但临时报错。请先回答哪个能留下。若你选三个都留下，是把这位只能在门口问一次的人当成从头跟到尾的人了。

保存 `door.py`。`lesson.retry` 是课堂定义的布尔属性，值只有真或假。只测试根跨度，明确把已有属性交还给结果。自定义采样器也会影响记录器最终收到哪些起始属性，不能只正确返回一个决定却误删了当时本该保留的说明。

```python
from desk import bench
from opentelemetry.sdk.trace.sampling import Sampler, Decision, SamplingResult
from opentelemetry.trace import Status, StatusCode

class Door(Sampler):
    def __init__(self):
        self.questions = []

    def get_description(self):
        return "retry-at-start"

    def should_sample(self, parent_context, trace_id, name, kind=None,
                      attributes=None, links=None, trace_state=None):
        retry = (attributes or {}).get("lesson.retry") is True
        self.questions.append((name, retry))
        how = Decision.RECORD_AND_SAMPLE if retry else Decision.DROP
        return SamplingResult(how, attributes if retry else None, trace_state)

door = Door()
owner, pen, box = bench(sampler=door)
try:
    for label in ["known", "late", "failed"]:
        initial = {"lesson.retry":True} if label == "known" else {}
        with pen.start_as_current_span(label, attributes=initial) as s:
            if label == "late":
                s.set_attribute("lesson.retry", True)
            if label == "failed":
                s.set_status(Status(StatusCode.ERROR, "layout failed"))
    kept = box.get_finished_spans()
    print(door.questions, [s.name for s in kept])
    assert door.questions == [("known", True), ("late", False), ("failed", False)]
    assert len(kept) == 1 and kept[0].attributes["lesson.retry"] is True
finally:
    owner.shutdown()
```

运行 `door.py`。三次询问的答案是真、假、假，只有 `known` 在盒子里。后两项没有任何一次“记录变了，请重新判卷”的机会。若补印标记本来就在消息里，等操作开始以后再贴标，就可以把这个已知属性移到创建跨度时提供。若想知道一个未来才会发生的错误，提前填一个肯定成功或肯定失败都不诚实，问题在于决策机制与所需信息不匹配。

这种靠开始时已知信息决定去留的方式常叫头部采样。它可以较早降低记录、网络和下游存储的开销。代价也在此：如果入口以很小比例选取，后面真正罕见的问题很可能没有逐条细节。对于需要计算整体成功率的任务，可以另外记录覆盖所有尝试和业务结果的指标，不要求每次都留整条跟踪。对于必须追查的业务事实，用独立的可靠记录，而不是把样本当成完整账册。

换一道概率题。假定每一条独立根链以十分之一的概率被选中，并假设分配互相独立、没有其他损失。一天出现五条与众不同的错误根链，恰好一条也没选中的概率是多少？单条没选中是九成，五条同时错过是零点九连乘五次，约百分之五十九。期望选中半条不是总能看到一条。更不能把一条链内的五个子跨度当成五次独立抽签，跟随父级的策略可能让它们同进同退。

还有一个倒过来的陷阱。你在记录里只保留补印，看到样本里百分之百都是补印，于是宣布业务补印率百分之百。这是谁的百分之百？是你挑出来的那堆记录。若要估量总体比例，应先明确抽样单位、每一类被纳入的机会、重试造成的重复和其他丢失。像本例一样某类机会本来就是零，单靠留下的数据无法还原那一类真实有多少。

## 把决定推迟：两张工作台为什么拼不出一条出错的链

### 先做个只有五行数据的推理题

另一种做法是先把记录交过来，在下游等一段时间，看到某些证据再决定保留谁。常叫尾部采样。这里的“尾”不保证已经亲眼看到业务最后一步，只表示在较后位置根据目前收到的资料决策。有没有到齐、能等多久、由谁负责收齐，恰好是这一方案最难的地方。先看[采样方式与取舍](https://opentelemetry.io/docs/concepts/sampling/)以及[网关层按状态分配数据的注意事项](https://opentelemetry.io/docs/collector/deploy/gateway/)。

想象有两位阅卷老师，每人只能看到交给自己的票。从自己收到某条链的第一张起等五秒，包含恰好第五秒到达的。若看到错误，就保留手里的这条链；否则放下。迟到的另记，不重新翻箱子。先在纸上画下列输入。“到达”是这张票到阅卷处的相对秒数，不是动作发生的时刻；字母只代替链路号。

| 到达 | 链 | 这一段 | 是错误吗 | 从哪台设备来 |
| --- | --- | --- | --- | --- |
| 零 | 甲 | 收件 | 否 | 左 |
| 一 | 乙 | 收件 | 否 | 左 |
| 三 | 甲 | 准备 | 是 | 右 |
| 六 | 乙 | 准备 | 是 | 右 |
| 八 | 甲 | 补做 | 否 | 右 |

这道演算特意换成同一来源里的操作共用链路号，测试“同一链在多台设备上产生”的常见情况。它不是把刚才六根的消息图偷偷改口。如果给阅卷处的仍是六个互相引用的根，按链路号分组原本就分不回两份作业，一个判断不会沿链接自动扩散。

保存 `waiting.py`。这是手写的分组演算器，不是收集器源码，不模拟缓存逐出、迟到策略配置、重启或真实定时器。使用示例本地到达秒数，把决策简化成对已经排好时间的卡片做一次确定性的分组。

```python
cards = [
    (0, "A", "receive", False, "L"),
    (1, "B", "receive", False, "L"),
    (3, "A", "bad", True, "R"),
    (6, "B", "bad", True, "R"),
    (8, "A", "retry", False, "R"),
]

def vote(route, wait):
    piles = {}
    late = []
    for t, chain, name, failed, origin in cards:
        desk = origin if route == "origin" else chain
        key = (desk, chain)
        opens, slips = piles.setdefault(key, (t, []))
        if t > opens + wait:
            late.append(chain + "." + name)
        else:
            slips.append((name, failed))
    saved = []
    for (_, chain), (_, entries) in piles.items():
        if any(err for name, err in entries):
            saved.extend(chain + "." + name for name, err in entries)
    return sorted(saved), sorted(late)

if __name__ == "__main__":
    for rule, seconds in [("origin", 5), ("chain", 5), ("chain", 4), ("chain", 8)]:
        print(rule, seconds, vote(rule, seconds))
    assert vote("origin", 5) == (["A.bad", "A.retry", "B.bad"], [])
    assert vote("chain", 5) == (["A.bad", "A.receive", "B.bad", "B.receive"], ["A.retry"])
    assert vote("chain", 4) == (["A.bad", "A.receive"], ["A.retry", "B.bad"])
    assert len(vote("chain", 8)[0]) == 5
```

运行 `waiting.py`。头两行很值得慢下来。按来源分，左边看不到任何错误，把两张收件都放下了；右边接甲的第一张票是在第三秒，到第八秒正好五秒，能看见补做，因甲那张错误又保留了它。总数三，迟到为零，却没有一张收件。一个系统夸自己“从来没统计到迟到”，仍然可能保留的是碎片。

按链分时，接甲的第一张变成第零秒，第八秒那张晚了；乙从第一秒算到第六秒，恰好满足约定。于是第一轮分散在两处的两张收件都找了回来，却多了一张迟到。现在把门限从五换到四，乙的错误成了迟到件，乙的收件本身没有出错，也一起不留。少等一秒，结果少了两张而不是一张。真正做决策的是一组票，不能简单按少等待的时长比例估算受损数量。

请做一次反向练习。要求两条链的收件和错误都能保留，不要求甲的补做，按链分组时最小整数等待是多少？甲的关键间隔是三，乙是五，必须取二者的大值五。若加上补做，就是八。这里没有证明把生产值写成八秒就好，实际还要量从第一张到所需证据到达的间隔分布，关注长尾、跨区域缓冲、集中刷新与发送重试，确认实现如何处理决定之后迟到的记录。

### 等待时间要付多少占位费

拿一道题粗算。假设每秒进入两千条新链，每组保留决策前都占满五秒，一组平均常驻三千字节。平稳时大约同时一万组，占三千万字节，按一百万字节算一兆字节，约三十兆。改成八秒就变一万六千组、四千八百万字节。多出的六千组各占三千字节，合计一千八百万字节，也就是十八兆字节。这个结果只算题设里的一份活跃组内存；实际单组占用随不断加入的段变化，长链、索引、分配器、决定缓存、出口排队和重试都有额外费用。

如果你把两千条新链误读成两千个跨度，平均每链十段，估计就有可能差一个数量级。还要问长链是均匀分到每台，还是恰巧若干超大链集中到同一台。给两位老师各准备一半空间，是平均分，不是单台失效后的保障。遇到队列拥塞让到达间隔更长时，盲目加等候又进一步占内存，可能让系统先迫于压力丢数据。先定位间隔来自应用还是运输，再权衡是否值得继续等待。

## 一次没采中的失败，怎样仍然进入错误率

### 指标要先确定每加一代表什么

现在回到甲乙。把每一张跨度当一份任务这个办法，我们已经知道不行。那如果只在收件时加一呢？你只知道有两份交进来了，无法知道交付，也看不出后台第一次的失败。把计数的位置分开，准备每尝试一次加一，注明本次结果；业务首次确认为一份完成回执时再加一。若存在重复通知，计数应接在业务去重判断之后。我们在练习表上直接给两份已确认结果，不暗示观测组件擅长消除重复。

老师再给你三次准备的独立测量，依次为二十、四十、四十一毫秒。它们是一次新的短测试，不是拿开场整秒表折算的。你想看有几次至多二十毫秒，几次超过四十，就需要按照时间的不同区间分组。把样本依次丢进合适的格子，这些格子叫直方图的桶。这里约定上界包括在桶内，二十归第一格，四十归第二格，四十一归最后一格。

我们要区分两种读数：一本总账每次读到目前为止的累计值，另一本每次只交上次收集之后的增量。它们可以来自同一支计量工具，但阅读方式不同。先写出猜测：第一回只做前两次准备、不发回执；读两本账。第二回做第三次准备、发两张回执；再读两本。你拿到两次的直方图样本数分别应该是什么？

### 让两个读取器并排坐好

保存 `meters.py`。`MeterProvider` 是指标这边的管理员，`get_meter` 取得一套计量工具。`Counter` 计数器搭配 `add` 加上非负数量，`Histogram` 直方图搭配 `record` 放入一次测量。`View` 在这道题里按工具名指定聚合方式，`ExplicitBucketHistogramAggregation` 让我们自己写清分桶上界。`InMemoryMetricReader` 在内存里读取聚合后的资料；一个采用默认读法，另一个明确给两类工具选择 `DELTA` 增量。

```python
from opentelemetry.sdk.metrics import MeterProvider, Counter, Histogram
from opentelemetry.sdk.metrics.export import InMemoryMetricReader, AggregationTemporality
from opentelemetry.sdk.metrics.view import View, ExplicitBucketHistogramAggregation
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace.sampling import ALWAYS_OFF
from desk import bench

def read(reader, label):
    data = reader.get_metrics_data()
    fields = {}
    for resource in data.resource_metrics:
        for scope in resource.scope_metrics:
            for m in scope.metrics:
                fields[m.name] = m.data
    tries = {p.attributes["lesson.result"]:p.value
             for p in fields["lesson.attempts"].data_points}
    times = fields["lesson.duration"]
    point, = times.data_points
    receipts = fields.get("lesson.receipts")
    ready = sum(p.value for p in receipts.data_points) if receipts else 0
    print(label, times.aggregation_temporality.name, sorted(tries.items()),
          ready, point.count, point.sum, list(point.bucket_counts))
    assert tuple(point.explicit_bounds) == (20, 40)
    assert point.count == sum(tries.values()) == sum(point.bucket_counts)
    return tries, ready, point.count, point.sum, tuple(point.bucket_counts)

total = InMemoryMetricReader()
piece = InMemoryMetricReader(preferred_temporality={
    Counter:AggregationTemporality.DELTA, Histogram:AggregationTemporality.DELTA})
view = View(instrument_name="lesson.duration",
            aggregation=ExplicitBucketHistogramAggregation(boundaries=[20, 40]))
meter_owner = MeterProvider(metric_readers=[total, piece], views=[view],
    resource=Resource({"service.name":"layout"}), shutdown_on_exit=False)
meter = meter_owner.get_meter("lesson.print")
attempts = meter.create_counter("lesson.attempts")
receipts = meter.create_counter("lesson.receipts")
duration = meter.create_histogram("lesson.duration", unit="ms")
owner, pen, box = bench("layout", sampler=ALWAYS_OFF)

def run_one(result, measured):
    with pen.start_as_current_span("prepare"):
        attempts.add(1, {"lesson.result":result})
        duration.record(measured)

try:
    run_one("failed", 20)
    run_one("ready", 40)
    first = ({"failed":1,"ready":1}, 0, 2, 60, (1, 1, 0))
    assert read(total, "first") == first
    assert read(piece, "first") == first
    run_one("ready", 41)
    receipts.add(2)
    assert read(total, "both") == ({"failed":1,"ready":2}, 2, 3, 101, (1, 1, 1))
    assert read(piece, "part") == ({"ready":1}, 2, 1, 41, (0, 0, 1))
    print("spans", len(box.get_finished_spans()))
    assert not box.get_finished_spans()
finally:
    meter_owner.shutdown()
    owner.shutdown()
```

运行 `meters.py`，先看最后一行。我们故意把跨度入口换成全不留，三次业务仍然各做一次计数与耗时记录。没有导出跨度，不等于指标也没有。反之，如果你在业务代码里把计数器调用包在“当前跨度是否选中”的判断下，即使两套工具配置都正确，指标也会被人为绑到采样上。

### 先教会自己把这一屏译成账本

每次 `read` 取一份快照。`resource_metrics` 先按被观察的资源分，`scope_metrics` 再看是哪套计量代码，`metrics` 找具体的指标名，`data_points` 才是一个个数据点。这里只用一个资源、一个计量范围，工具名唯一，才能用名字把资料整理进字典。多台机器拿同一个名字上报时，不要照搬这个省事写法覆盖其他节点。

第一次两本账都交两次测量，和为六十。计数按准备结果分了两行，各一次。回执当时还没发生，读数函数按题设约定在这个已知实验里没有该项时返回零。真实监控要先区分没有采到与真实为零，不能把未知状态默认消成一条健康线。特别是采集已停，整本账可能都拿不到。

第二次标着 `CUMULATIVE` 的累计账是三次，和为一百零一；增量账只有新来的一次，和四十一。累计的两份快照若直接相加得到五，第一轮的两次就被数了两遍。增量两次相加才得三，前提是两次覆盖的区间相连、不重叠、没有丢失。这里的增量第二轮只见成功那一行，不能因为没列失败就在别的时间窗口也填零。

若有人拿增量账第二次的一除以第一次的二，报告“成功率下降一半”，你会怎样改？这两个数是不同时间段的尝试次数，不是同一批的分子分母。第一段一次成功除两次尝试是一半，第二段一次成功除一次是全部，合起来两次成功除三次是三分之二。不能把两个比例直接平均成四分之三。最终回执完成率还得另外有两份已收件这个分母，不能让它借用尝试次数。

### 只剩桶，能否还原最慢那一次

请把手放在直方图上，盖住程序里输入的数字。第二份累计账给你三个桶，分别一、一、一，说明一次不超过二十，一次大于二十而不超过四十，一次超过四十。若服务承诺四十毫秒内完成准备，有两次满足。这个题可以精确数，因为门槛正好是桶的边界。若承诺三十毫秒呢？第二桶里那一次可能在左，也可能在右。只看桶数，满足的可能是一或二。

有人马上说：“你忘了还有总和一百零一！”那就换一组三个数，十、三十、六十一。桶数还是一、一、一，总和也是一百零一，但现在有两次在三十之内，原来的输入只有一次。这个反例只针对**桶数加总和**，不假装其他字段也完全相同。某些导出路径还可能保留最小值和最大值，这两组就能被进一步区别。要讨论某个报表能回答什么，先列出来报表到底保留了哪几列。

再给你一对更难区分的。第一组十、二十九、三十一、四十一，第二组十、二十一、三十九、四十一。它们的数量、总和、最小值、最大值和桶数相同。二十五毫秒以内的数，第一组只有一个，第二组有两个。增加几个汇总量依然不等于保留了所有原始样本。如果日常告警直接依赖二十五这个门槛，设计时就在这里安排合适边界，再检查后端导入时有没有换桶。量纲也要对好：我们自定义课题写的是毫秒，若改成以秒为单位，阈值二十毫秒应变成零点零二秒，光把名字改成秒没有数值换算的作用。

常听到的九十五分位，是把一批数据按大小排列后，观察靠近百分之九十五位置的量。具体取整、插值与计算方式要提前约定。没有原样本，靠分桶做分位估算，要说明落在哪一段和可能的误差。别把每台机器算出的九十五分位加起来除以台数当全站结果。试想一台只做一份、耗时很大，另一台做一千份、份份都快，直接给两台各一半的权重就把一次长等待放大了。对单位、边界、窗口、定义一致且互不重复的数据先合并桶，再按约定求整体值。不同系统对每个桶报告的是本段还是截至上界的累计，也得查清再算。参考[指标数据模型的桶和时间约定](https://opentelemetry.io/docs/specs/otel/metrics/data-model/)。

### 再做两个破坏实验：单位和分组

先在 `meters.py` 副本把第三次的四十一改成四十。其他不动，第二次读总账时应该已经打印出三次、和一百、桶一二零，接着在对应断言停下。现在只修改总账的和与桶，增量断言也应报警；把它的和改为四十，桶改成零一零，再跑通。恰好落在上界的样本是检查单位与边界最划算的一刀，比连续投一百次十毫秒更能暴露约定不一致。

然后恢复原文件，在副本里只把 `unit="ms"` 换成 `unit="s"`。程序会怎样？这一次所有算术都可能通过，读数程序没核对单位。这是另一类错误：你只改了标签，又把旧的数值送出去。给 `read` 中的 `fields[m.name] = m.data` 之前同一缩进加一句 `assert m.name != "lesson.duration" or m.unit == "ms"`。若声明错误，它应该第一轮就停。恢复单位才通过。真实迁移最好再用已知时长的测试源，检查数值本身有没有重复乘除一千，因为声明正确也可以装错数。

最后把准备结果从失败、完成两种，改成“每张回执号各统计一次”，先不要真改，想想新增的账页。假设二十个校区、三种纸张、两种结果组合都出现，原本至多一百二十种组合。每一张票再挂唯一编号，十万次尝试都可能有各自的账页，聚合不再帮你省空间。也不能一概说一定有一千二百万条：如果每个编号只对应其中一种组合，它不可能同时横跨一百二十种。先数实际出现的组合，而非盲乘每个维度理论总数。

这类问题叫基数问题。想从一条突起的折线跳到几份具体证据，可以了解样例关联，也就是 `Exemplar`，把少量代表性测量与可能存在的追踪身份一起提供；要查所用语言、导出路径和后端是否支持，以及样例过滤、保留期和访问权限。它与把所有链路号当作每个指标点的分组字段是两回事，更不能替你保管全部工单。

## 从日志点过去是空白，先检查这三个时间点

### 这行字是在什么时候写的

先在脑中画一段操作，边界在进入、离开两条竖线。里面写了一条“已接收”，外面写了一条“准备交班”。哪一行能默认读到刚才的链路号？如果当前操作本来没被采中，那一行还能携带编号吗？若日志能查到编号，远端就一定查得到这张操作票吗？

保存 `notes.py`。日志管理者 `LoggerProvider` 发给我们写日志的对象，`emit` 是交一条记录，`body` 是简短正文，`severity_text` 是严重程度的文字标识。`SimpleLogRecordProcessor` 把这条日志直接交给日志专属的内存导出器。我们显式使用本课固定版本的 `_logs` 路径，前导下划线提示你在升级时仔细核对实现。这不是在要求每个业务库改用这条路径，更不代表你电脑上所有普通打印已经接入这套系统。

```python
from desk import bench, active
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace.sampling import ALWAYS_ON, ALWAYS_OFF
from opentelemetry.sdk._logs import LoggerProvider
from opentelemetry.sdk._logs.export import InMemoryLogRecordExporter, SimpleLogRecordProcessor

def compare(policy):
    owner, pen, spans = bench("desk", sampler=policy)
    room = LoggerProvider(resource=Resource({"service.name":"desk"}), shutdown_on_exit=False)
    box = InMemoryLogRecordExporter()
    room.add_log_record_processor(SimpleLogRecordProcessor(box))
    writer = room.get_logger("lesson.print")
    try:
        with pen.start_as_current_span("accept"):
            saved = active()
            writer.emit(body="inside", severity_text="INFO", attributes={"lesson.bin":"blue"})
        writer.emit(body="after", severity_text="INFO")
        a, b = [x.log_record for x in box.get_finished_logs()]
        print(a.body, bool(a.trace_id), bool(a.span_id), bool(a.trace_flags & 1),
              b.body, bool(b.trace_id), "exported", len(spans.get_finished_spans()))
        assert a.trace_id == saved.trace_id and a.span_id == saved.span_id
        assert bool(a.trace_flags & 1) == saved.trace_flags.sampled
        assert a.attributes["lesson.bin"] == "blue"
        assert not b.trace_id and not b.span_id
        return len(spans.get_finished_spans())
    finally:
        room.shutdown()
        owner.shutdown()

assert compare(ALWAYS_ON) == 1
assert compare(ALWAYS_OFF) == 0
```

这一次拿到输出，先找 `inside` 右边的三个判断。前两个回答有没有链号、段号，最后一个用按位与一检查选中标志的最低位。最右边是跨度导出总数，不是日志总数。后一句 `after` 写在操作范围外，当前没有有效的那张票。记得刚才实验里外层还可能是另一项工作吗？倘若外层并非空白，后一句有可能挂到外层去，不能推广成离开任何一层就完全没有上下文。

实跑两行分别是 `inside True True True after False exported 1` 和 `inside True True False after False exported 0`。第二行就给你一条完整反例：日志确实带了两个标识，跨度导出器并没有这张票。这回是我们明确设定的采样策略造成，不足以解释没读到配置的真实系统。别人用另一种日志桥接方式，还可能只把字段写到了渲染后的字符串里，结构化查询栏并没有。

在现场我会先对三处时间。第一处是**业务事件实际发生**的时间。第二处是**日志对象创建并取得关联信息**的时间，特别注意异步处理是不是已经从原任务退出。第三处是**观察和查询**的时间；可能延迟很久才被转发，也可能已经超过保存期限。[日志数据模型](https://opentelemetry.io/docs/specs/otel/logs/data-model/)里能分别看到事件时间、被观测到的时间、链路号和段号等概念。这里没设置可供跨机校准的事件时钟，不能从这两行算跨服务时延。

### 同样三行字，给你四种调查结论

报告一：“本地构建时日志处在正确范围，原始记录有编号，后端正文里能全文搜索这个号，结构化字段却空。”先核对日志转换、字段映射和索引，查具体读取的是顶层追踪字段还是同名自定义属性。把编号只作为字符串塞进消息，搜索命中不等于跳转按钮会读它。修复后用同一个测试输入查两种查询，既不能丢字段，也不能多出两条日志。

报告二：“本地就没有编号，只有延后送出的汇总消息这样。”把它改成在当前活动范围内先生成一份合成记录，再让另一条走原来的延后流程，比较两份**创建当时**的上下文。如果后者丢，调查是没传递还是语义上本来就属于一次新的汇总。一次汇总涉及多个源头时，随手复制第一份编号并不会使汇总可信。可以给汇总另设自己的操作，明确记录关联来源和覆盖区间。

报告三：“结构化编号一致，选中位为真，日志已入库，一直查不到跨度。”既然已排除本课第二轮最直接的未选中，下一步要看结束、处理、排队、传输、下游再次筛选、目标租户和时间窗。选中是传播的一项意图，不是存储收条。还得看两项信号保留多长时间，昨天能跳转、今天不能，并不一定是今天刚发布的版本导致。

报告四：“日志和票都在，点击确实跳过去，却是乙的预览。”回头重做共享格子那道题。从调查一换到调查四，问题从是否有字段变成是否认对人。记录器完全可能忠实地抄下当时就在错误的桌面上的编号。这个时候再修导出器，反而会让错误的关联传播得更完整。

## 让交票窗口真的堵一次

### 先分清三个容器和一位搬运员

此前我们的跨度都由当前线程直接交到内存盒里。换成真实业务，如果每一段结束都要亲自等很远的接收方，观测动作会挤进用户的等待时间。常见做法是让前台把结束记录放进一个有限的等候队列，由后台工作人员攒一批再交。这样能摊薄逐次交接的固定开销，代价是出现了**已经结束但仍未送出**的状态，进程异常退出还可能让这部分消失。

请摆三个托盘。第一盘叫等待区，有四个位置；第二盘是员工已拿在手里的批次，一次最多两张；第三盘是出口收到的材料。老师先交第一、第二张，等员工真的取走这两张，再让他举着托盘暂时别动。然后依次交第三到第八张。问一，等待区最多能放多少？问二，员工拿在手里的那两张还占不占等待区？问三，超出空间时是拒绝新来的，还是让旧票退出？

前两问可以按这个模型推，第三问要查具体实现，不能只凭“队列”两个字就作答。我们用本课那版 `BatchSpanProcessor` 批量处理器搭一个能看见出入口的小台子。`SpanExporter` 是出口接口；自定义的 `Hatch` 每次收到一批就记入到达名单，只有允许交付且没模拟失败时才记入收好名单。两个名单都在本机，不连接任何网络。

### 故障注入：用旗子卡住第一批，不故意拖慢你的电脑

保存 `hatch.py`。这次的两面旗来自线程工具 `threading`。一面让主流程知道第一批已取走，另一面让工作人员知道可以继续。等待设了上限防止写错程序一直挂起，它不是用来做性能计时。先读到 `finally` 里的放行再动手，无论核对是否通过都得让后台有机会退出。

```python
from threading import Event
from opentelemetry.sdk.resources import Resource
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor, SpanExportResult, SpanExporter
from opentelemetry.sdk.trace.sampling import ALWAYS_ON

class Hatch(SpanExporter):
    def __init__(self, reject):
        self.busy = Event()
        self.go = Event()
        self.expired = Event()
        self.reject = reject
        self.calls = []
        self.accepted = []

    def export(self, spans):
        batch = [s.attributes["lesson.index"] for s in spans]
        self.calls.append(batch)
        if len(self.calls) == 1:
            self.busy.set()
            if not self.go.wait(10):
                self.expired.set()
                return SpanExportResult.FAILURE
        if self.reject:
            return SpanExportResult.FAILURE
        self.accepted.extend(batch)
        return SpanExportResult.SUCCESS

    def shutdown(self):
        self.go.set()

def trial(space, reject=False):
    door = Hatch(reject)
    owner = TracerProvider(sampler=ALWAYS_ON, resource=Resource({"service.name":"desk"}),
                           shutdown_on_exit=False)
    processor = BatchSpanProcessor(door, max_queue_size=space,
        max_export_batch_size=2, schedule_delay_millis=60000)
    owner.add_span_processor(processor)
    pen = owner.get_tracer("lesson.print")

    def end(i):
        with pen.start_as_current_span("prepare", attributes={"lesson.index":i}):
            pass

    try:
        end(1)
        end(2)
        if not door.busy.wait(5):
            raise RuntimeError("first batch missing")
        for n in range(3, 9):
            end(n)
        door.go.set()
        flushed = owner.force_flush()
        assert not door.expired.is_set()
        print(space, reject, flushed, door.calls, door.accepted)
        return flushed, door.calls, door.accepted
    finally:
        door.go.set()
        owner.shutdown()

if __name__ == "__main__":
    all_eight = list(range(1, 9))
    large = [[1,2], [3,4], [5,6], [7,8]]
    assert trial(4) == (True, [[1,2], [5,6], [7,8]], [1,2,5,6,7,8])
    assert trial(6) == (True, large, all_eight)
    assert trial(6, reject=True) == (True, large, [])
```

先运行 `hatch.py`。不要把队列填满的警告当作程序没启动，第一轮正是要观察它。每一行左边三个位置分别是等待区容量、出口是否故意拒收、请求立即交出积压记录的返回结果。右边两列分别是调用出口时给了哪些、我们的出口最终收好了哪些。比较名单比单数几次警告更可靠，消息可能经不同通道输出，先后也未必和你在同一屏看到的顺序一致。

### 从消失的两张票推回哪一层没接住

第一轮名单是 `[1,2,5,6,7,8]`。一和二已经被拿走，等待区依次放了三、四、五、六。七来了挤走三，八来了挤走四。放行后员工按先后拿到五六、七八。真实运行里我在同一进程反复做了五轮，观察到相同名单。这里还有个细节，本机有时只给出一次类似 `Queue full, dropping Span.` 的警告，不能把屏幕上的一行当作只丢一张的计量器。

第二轮空间改为六，这次正好把暂时送不出的六张都装下了。第三轮仍有六格，却故意让每次调用返回 `FAILURE`，即报告出口失败。到达名单里看得到八张，最后收好名单为空。**三轮的立即刷新返回值全是真**。这个值在本题这版实现里不能替出口的结果作证，更轮不到它保证远方查询能找到。我们自己的出口没有做重试、存盘或跨进程传输。实际导出器是否处理临时错误、重试多久、哪些错误放弃，要分别查它的行为。

给你一道五格变题。在同一文件的最后一条断言后、同一缩进多写 `assert trial(5)[2] == [1, 2, 4, 5, 6, 7, 8]`，再运行。这里的 `[2]` 取返回三项里的最后一项，最后一批会只剩八号一张。`max_export_batch_size` 规定一次最多交几张，不等于每批都必须装满。`schedule_delay_millis` 是这一版配置的调度等待毫秒数，写六万并不是叫你真的等一分钟：前两张达到批量条件会唤起处理，收尾还有 `force_flush` 主动尝试交出剩余。程序没给任何一个参数赋予“用户请求必须在这个秒数内返回”的业务承诺。

如果提示 `first batch missing`，先看批量条件是不是被改成三张以上却只交了两张，再看处理器是否真的加到这位提供者上、采样是否全开、机器当时是否忙到无法及时调度。若 `expired` 被置位，说明工作人员实在等得太久，第一批实验前提已被破坏。不要拿当时的名单当标准答案；恢复练习配置，移除停在两面旗之间的调试断点，再复跑。不要通过让工作人员无限等待来粉饰偶发失败。

早先的 `pockets.py` 是一张票里的格子满了，这里的 `hatch.py` 是整张票在排队时掉了。两个都是“有东西没了”，扩大错地方都无济于事。还要区分本机语言实现和另一层收集器的发送队列。队满时保哪一侧、按多少批还是多少条计数、是否阻塞、怎么重试，都可能不同。本机八张的结论不能硬贴到每种收集器。换版本时拿五格和拒收这两个变题做回归，别默认细节永远不变。

### 出口不再是盒子时，怎样读一张答复

业务程序把一组数据按开放遥测传输协议 `OTLP` 交给第一站收集器，收集器还可能继续往远处交。每跳都有自己的接收结论。先设这次请求携带一百张跨度，第一站回答部分成功，`partial_success` 里的 `rejected_spans` 为三。你能说的是这一站报告拒绝三张，不是说所有编号都入了最终数据库，更不能根据数字三猜它们恰好是哪三张。

再看两种答复。第一种部分成功字段里，拒收数量零，但附带了非空警告；检查警告内容，不要把它计成三张丢失。第二种连回复都没有收到，只有发送侧超时；这时候无法从这条超时本身断定对方完全没有接手。按具体协议和实现确认是否重试，若重试又要考虑前次已处理带来的重复，不能把每次尝试的成功数都当唯一业务数。

请翻到[遥测协议的完整、部分成功和失败约定](https://opentelemetry.io/docs/specs/otlp/)。对明确的部分成功答复，客户端不应把该请求重发。对本来就不能解析的数据，原样反复发送也不会使它自己变好。对可恢复的临时错误，安排有上限的等待、逐步拉长间隔并分散发送时刻，别让每台应用在整点同时把积压喷回去。手里的课堂出口只有成功和失败两种枚举，没有实现这套协议；上一轮看到的 `True` 也不是这里的任一网络答复。

## 值一次正式班：三个校区共用平台，停一台会怎样

### 先把“不能丢”拆成三项愿望

校方想把三个校区放到同一个观测平台，值班长说：“最好一条也不能丢，坏了也别影响打印。”先请他帮我们排顺序。如果今天有三份作业没有打出来，谁提供可核查的交付事实？如果只是想知道有多少人等太久，允许统计延后多久、错过多少？如果只为追一个少见的版面问题，愿意花多大代价保存细节？三类问题不宜把同一句保证写在三份设计上。

我会把第一类放在业务自己的接单、交付、核对和补偿流程里。未交付的单子可以继续追，重复送达可以按业务编号和版本判定，观测故障不应自行触发重新打印。第二类需要覆盖完整人群的计数和时长，配合独立可用性探针，清楚标出缺测。第三类才适合在成本范围内保存详细链路、受控日志和一部分故障样本。若有法规要求的正式审计记录，另按获准的留存和完整性要求设计，不能拿这份能采样能丢的观察样本去顶替。

这一步会改变你下面所有决定。比如你允许服务在观测出口短时间不可用时继续收件，就要明说缓冲能撑多久、耗尽以后牺牲哪些证据、谁会在业务之外发现这次牺牲。把观测链做成了打印的同步硬依赖，确实能让某些丢失更显眼，却也可能让一场观测事故变成全校停印。

### 先画去向，再画每一站负责的状态

先只看路径。老师刻意不把所有箭头画在一行，因为指标要求尽量覆盖全体，详细跨度却可能只留一部分。箭头表示交接方向，不是同步调用关系，也没承诺每一项都成功。

```text
校区应用自己的计量与埋点 → 附近的采集代理 → 校验来源、限制字段和体量
  指标 → 受控的聚合与发送 → 指标存储 → 对齐时间窗计算等待分布
  日志 → 过滤与脱敏 → 授权范围内的日志存储 → 按身份与时刻查交接
  链路 → 按租户与链路身份稳定分配 → 等待与采样 → 链路存储 → 查局部细节

另一路：已知测试输入 → 独立核对交付与观测新鲜度 → 轮值人员
```

`Agent` 在这张图里指靠近应用的一层采集代理，可以在受控节点接收附近服务的数据；不是代替你决策的智能体。`Gateway` 指远端的汇聚网关，便于集中控制出口、路由与成本。一个小团队不必为了图上有两层就强行维护两层。若应用能经受控链路直接到网关，省掉一跳可能更简单；若每个节点都有本地采集工作、需要限制很多应用的外连和统一处理本地元数据，附近有代理会更方便。请同时列出它额外消耗的处理器时间、内存和整台节点上的共同故障风险。

前半段只校验、无跨请求状态的工作，可以较容易地在多台之间分散。让一百条新链轮流选择三台机器，不代表同一链的后续一百个片段也能轮流走。尾部采样器有一份还没判完的账本，要尽量让同一范围、同一链在等待期内去同一位处理者。实际采用何种按标识分配的出口、是否支持隔离键、并发更新时行为如何，看发行包和组件说明；多租户若不能安全复合分配，可以先做严格的租户隔离，再各自按链路号分配。

再换一种状态。有人想从跨度派生每个服务的速率和耗时。围绕一条链分配有利于收齐同一链，围绕一组服务指标聚合却关注相同统计身份是否只有明确的写入者。若多个处理者同时写同名同标签的累计值，看上去一会儿一百、一会儿三，可能只是你在读两本不同的账。要么给不同来源保留可区分身份后再正确聚合，要么把同一组需要维护状态的记录稳定交给同一处理者。不能想当然地把刚解决链路分配的规则复制给所有信号。

顺序也重要。先把只保留错误的跨度筛完，再拿这里派生的全部跨度当正常分母，得到的业务错误率天然偏高。若因历史限制必须派生，应说明这项指标覆盖的是哪一段、入口是否已经采样、哪些段代表真正请求、重试算几次、同一流量是否被重复观测。优先用业务请求边界直接计量的独立指标做主分母，再用链路样本解释变化。

### 手算一分钟故障，不被“总容量够”骗过

课堂压测假设，三个校区合计每秒稳定产生一万两千张待发送的跨度。每四十张恰好一批，批次大小固定且不再重组，就是每秒三百批。正常时三台出口各能持续处理每秒一百二十批，总共三百六十；若分得均匀，每台来一百，还余二十。先把秒、批、张三个单位分别写在草稿纸上。现实里批次不满、压缩率、字节上限和慢请求会改变这些换算，此处专练守恒。

停一台，剩余能力每秒二百四十，满负荷运转时每秒净积六十批。假设发生前独立的上游等候区已占一千二百批，总共可用四千八百批，不依赖停掉那台机器，故障期间流量可以均匀转给余下两台，不发生额外重试和路由失败。还能放三千六百批，除以每秒六十，正好一分钟填满。这一分钟里进入一万八千批，送走一万四千四百批。不要拿剩余三千六百除以入口三百算成十二秒，除非出口全停。

如果故障持续九十秒，净积五千四百批，其中三千六百有空间，另外一千八百批在不阻塞、不转存且没有别的退路这个假设下无法保留，折合七万二千张。最后掉的是新票还是老票要看队列规则。现在三台都恢复，入口负荷仍是每秒三百，能腾出的仍只有每秒六十批。把满的四千八百批降回原先的一千二百批要六十秒，彻底排空要八十秒。此时新来数据也在竞争服务，不是用四千八百除以三百六十。

请你把题改成“缺一台仍不持续积压”。若每台仍为一百二十，至少留下三台，一共要四台。再要求剩余机器平均利用率不高于七成五，单机只按每秒九十批做预算。三百除九十超过三，留下四台才行，允许停一台就需要五台。这个结果是在完美分配、没有额外开销的模型下算出的数量，不是建议任何平台固定买五台。做链路相关分配时可能出现偏斜，某台先满还得单独验证。

### 从批数换到字节，再检查能否撑过重启

若每张在排队表示里平均占八百字节，四千八百批、每批四十张，就是一亿五千三百六十万字节，按十进制是一百五十三点六兆字节。不能拿抓到的一次网络压缩文件的大小去估计进程里的对象。实际还要加列表、索引、正在处理的批次、重试副本和程序基础开销。把平均数替换成高压力期间实测的占用，再与硬性内存限制对照。

如果队列在已经停掉的那台上呢？刚才“上游空间还在”的假设立刻失效。进程丢掉内存时，旧票可以在故障第一秒就消失，此后再多的空位也补不回来。可以在工程允许的情况下评估持久化发送队列，让重启后有机会恢复，或者在层间采用独立的可靠消息系统。要检查写入是否已确认、磁盘空间和延迟、读写权限、加密、重复发送、格式兼容、故障后的归属和过期清理。保住了待发材料也不代表保住采样器内存中尚未判完的那一组。参看[收集器恢复能力与丢失场景](https://opentelemetry.io/docs/collector/resiliency/)。

迁移或扩容前我会请同事准备两组测试。第一组让固定数量的不同链跨过实例名单变化的那一分钟，检查有无拆分、迟到和决定不一致。第二组让相同服务身份的累计计数跨过这次更换，确认起点、实例标识和重置能够被正确识别。仅凭“新机器都能回答健康检查”就切全量，无法看见这两种带状态的风险。

## 交班事故题：样本错误占比升至原来的五倍，要不要把程序退回去

### 第一封简报不许写根因

九点值班员收到平台告警：从九点到九点十分，后台准备票里错误占比从百分之五升到了百分之二十五。打印室八点五十五分刚升级一批采集配置，现场电话至今没响。请先写一句交班给同事，要求包括时间、范围、告警依据、用户影响和下一步。

我会写：“九点到九点十分，当前能查到的版面准备跨度中，错误占比高于对照窗；覆盖哪些校区和业务影响待核。请收件岗位核对同窗尝试和交付，平台岗位保留变更前后去向与收集记录，暂停扩大此次变更。”这句没写“采集器升级导致打印失败”，也没写“无人投诉所以服务正常”。一个是把相邻当因果，另一个是把没有反馈当没有影响。

第二封材料来了。对照窗与异常窗根据业务侧独立计量，各做了一万次准备，失败都为五百。各自只统计该窗口收件且已过交付期限的那批作业，各有九千五百份应交付，最终交付九千四百九十份。十份没有完成必须继续查；两个窗口总数相同不等于同一间打印室没有变差。平台上对照窗能查到一万次准备、五百错误，异常窗只能查到两千次准备、五百错误。请把分子分母重新算一遍。

你现在有三个结论。按全量独立计量，这两窗的尝试失败率都是百分之五。按可见样本，异常窗确实到了四分之一。已交付占比是九千四百九十除以九千五百，约百分之九十九点八九，不能用它替五百次解释重试，也不能借它保证打印质量。要把接单队列里仍未到期的另列，不能把跨窗晚到的回执随意归入到达那分钟的收件分母。

### 用新证据把猜测一项项缩小

请先列三种都能使正常票减少的机制。第一，入口不再记录那么多正常操作。第二，批量处理或网络某一段故障。第三，下游按照“错误都留，正常择取”再挑了一遍。还有第四种，根本没丢，查询仍用旧名字或旧校区范围。保留这四条，不许在看到一张配置截图时把另外三条擦掉。

当班同事核对了一个独立的测试批。这里给的数是**同一批已经等候到可查、按标识排过重的合成核对记录**，没有把两个时间窗的即时累计快照直接相减。入口抽查与发送名单一万，第一站按预期收进一万，汇聚处判定前一万，决定保留错误五百、其他一千五百，目标出口交两千，后端按新旧条件并集查询到两千。真实调查未必有这种完整名单，可安排获准小探针逐环节补证，不可因为推理需要就在生产把所有个人标识打进日志。

到这一步，差额首次出现在决定保留的地方。我们仍然只证明了这批合成核对记录的差异。再看版本记录，新规则确实要求错误全选、其余按预算保留；对照实例按旧规则处理同一份合成样本得到全量，换到新规则又重现两千。计算那一千五百占原有正常九千五百约百分之十五点七九，这是这一次观察到的保留比例，不是看到这个数就能反推配置里一定写了这个概率。

修复先改哪里？如果节省详细样本是得到批准的目标，我会先让值班大屏的主告警改回用独立尝试计数，样本报表保留原图并注明筛选规则，补一条覆盖率波动提示。原告警的历史记录保留供复盘，不能静默关掉所有告警。如果流程要求那一类成功样本也必须可追，核对剩余容量、权限和预算，在受控范围恢复上一个合规的筛选版本。缺掉的历史记录无法靠回滚还原，把时间段、缺失类型和替代证据写出来。

### 值班时具体看哪几行

在[收集器自身遥测说明](https://opentelemetry.io/docs/collector/internal-telemetry/)里先找实际发布版本支持的名称。以下只讲查证思路，不假设任何人的后端查询语言和标签完全相同。先限定同一实例、同一信号、同一条处理路径、同一出口，检查重启和采集间隔，确认是累计计数、当前占位还是已经算好的每秒速率，再与上一层对齐。

- `otelcol_receiver_accepted_spans` 关注接收器已经向流水线交进去的跨度；`otelcol_receiver_refused_spans` 关注交不进去的。若后者持续增长，往前查发送者看到的回应和重试，往后查处理压力、限额和拒绝原因。接收过一回并不说明以后没有过第二回。
- `otelcol_exporter_queue_size` 与 `otelcol_exporter_queue_capacity` 对照当前占了多少和总共能占多少。先查这版按什么计量。短时升高后消退和持续向上是两种形状。单点看见零，既可能健康，也可能上游压根没交活。
- `otelcol_exporter_enqueue_failed_spans` 对应进入发送队列就失败的数量；`otelcol_exporter_send_failed_spans` 关注发送失败；`otelcol_exporter_sent_spans` 关注发出的成功量。它们的计数位置不同，重试、重复出口和部分成功还会改变关系，不要相加后直接报“永久损失多少份作业”。

一个容易忽略的偏差是同一批跨度被送去两个获准后端。入口一万，两路各报一万，不是打印量翻倍。另一个偏差是某个采集平台给累计指标加了名称后缀，你搜裸名找不到就报采集器死机。先确认实际暴露的名称与维度。若平台自身的遥测也跟着这条坏路走，最好另有一条独立的低成本健康和新鲜度检查。至少让值班人知道“现在看不到证据”。

### 更换字段时，谁最有可能最后一个知道

程序员把耗时从毫秒换成秒，同时把原来手写的状态属性换成当前语义约定。开发环境看到了新字段就准备切所有校区。请你叫停一分钟，数一下读旧字段的消费者：告警、查询链接、值班机器人、历史基线、异常模型、周报、计费、权限过滤。模型若把单位缩小一千倍当成性能突飞猛进，你可能连异常告警都等不到。

我会先记一份旧契约，按字段写明含义、类型、单位、分母、维度和空值，再给每个消费者找联系人。用同一份带边界的测试输入分别送旧、新路径，保留原始与规范化后的结果。允许短期并行的地方明确哪条进正式统计，另一条只作核对。若两条都计入仪表盘，比较会被自己制造的双倍流量污染。注意新版软件和新字段不是一个开关，不同服务可能分时升级。

小范围发布前先约定什么情况必须停。比如已知十个合成任务有任意一条越过授权边界，立即隔离相关出口，按组织流程核对已送达范围；若十次里有一条在合理到达期限后仍无法通过规定的主链路检查，暂停放量并逐段取证。这里是固定小样验收条件，不是十次全过就能作出的生产可靠性承诺。再对比业务耗时、丢弃和队列的变化，防止观察系统反过来拖住应用。

若回退，确认应用埋点、收集器组件、路由规则、旧面板和告警能重新配套，尤其检查在途的新格式数据是否还能被旧组件读懂。先阻止不相容的数据继续进入要切换的部分，处理好已在等待的记录，在受控范围验证旧版本确实重新工作，然后再逐步扩大。若旧版本本身会暴露受限字段，不能为补图而恢复这个问题，应保持隔离，改用安全的替代输出。

## 面试答辩：拿同一份打印室记录，经得住连续换条件吗

老师建议两人练。第一位每题先用 30 秒给判断，第二位从下面挑一条追问，把条件换掉。接下来用 3 分钟画关键步骤、说出你做过的对照以及什么证据会改变你的结论。每次只答被问的那层，不要从头背工具清单。以下给出答题思路，不是让你把课堂模拟说成自己处理过的生产事故。

### 第一问：有业务流水、日志和指标了，为什么还引入统一埋点

我的短答是，先看哪道问题现有证据答不了。我们会计算收件和交付，却说不清一次失败重试耗在哪一环、是谁触发的、同一批还影响了哪些人。统一操作身份、跨程序传播和字段习惯后，各团队可以用一致的关系交接诊断材料。工具不会取代可靠的交付记录，也不直接替我选择存储和告警策略。

面试官追问：“那给所有日志加个工单号不就行了？”如果一人一单一次同步执行，工单号可能已经够用。我会举合批那一刻反驳它的普遍性。甲有两个准备动作要分清，甲乙又共享一个批次。单号、一次执行的链号、每次动作自己的段号各回答不同问题。要找一个动作的直接上级就看父级，要表示一个批次引用多份来源就用链接，至于哪些批次必须能够反查所有成员，仍归业务清单。

再追：“统一后更换厂商还要改什么？”我会先验证同一批已知记录在两端的接收、映射和查询，再谈迁移成本。导出协议能对上，不表示原有分位计算、链接反查、脱敏规则和按租户隔离都能照搬。列出最重要的三条值班查询做双边验收，比泛泛地说不锁定任何产品更能看清代价。

### 第二问：同一个函数被两个异步任务调用，怎样保证不串链

我会先把活动范围和传递时点画出来。每个任务用自己开始时应有的那份上下文，进入子操作时从它建立关联，退出时恢复自己拿到的上一层。不能把当前上下文存在让所有任务轮流覆盖的全局格子里。先确认运行框架和自动埋点实际做了什么，再补缺失的边界，否则可能重复建立跨度。

追问：“你说程序错了，有没有不依赖线程调度运气的证明？”我会让甲主动暂停，乙完成登记以后再放甲回来，发送时分别存好甲乙的预期父号。坏版和好版都得到四张票两条链，唯一不同的是甲的内层父号。这排除了仅按数量判断，也证明编号能解析不代表归属正确。再调换先后，看故障是否随共享位置最后的写入者转移。

继续问：“换到线程池，照旧吗？”异步任务和已有线程不是同一类边界。要确认复制的是创建任务、实际提交还是开始执行时的上下文，是否有其他集成代为传递。给一个已有线程先做一次空白任务，再分别提交裸调用和明确的独立副本，操作后再跑一次无关任务查残留。若是延后合并许多来源的工作，则先决定是否根本不该继承某一份父级。

### 第三问：从日志读到链号，却搜不到链路，你有几种相互区分的测试

短答先分“有有效身份”“收过细节”“被选中交出”“被后端接受且当前能查”。一条日志有链号最多先证明它有一份关联资料。把它与同一时期合成探针在创建时的选中标志、结束时的观察、发送记录和查询范围对照，找第一次失去证据的地方。

面试官递来补充：“这一条选中位为真。”我就先把确定未选中这一支往后放，检查对应操作是否还没结束或异常退出，记录是否在进程停机时卡在批处理中。若本地出口确实交给第一站，继续看下游筛选、租户路由和保存期限。一次发送答复不证明远端完成持久化。若后台查到了但页面跳转不了，改查字段映射、编号格式、时间窗和权限。

“你会不会让采样全开一天？”我会先算日增量，查权限和成本预算，用少量可辨认的获准测试流量覆盖正常、未选中及错误三组，限定在哪一跳临时留详细记录，定好撤销时间和责任人。突然全开既可能挤爆队列，也可能让敏感内容从罕见样本变成大范围复制，反而毁掉想得到的证据。

### 第四问：保证所有出错操作都能留痕，可以只靠尾部采样吗

我会先请对方定义“所有”和“错误”。是准备尝试错、最终回执错，还是用户等太久？是想看到每个错误总数、每份不可篡改的责任记录，还是尽量拿到相关上下游细节？要求不同，不能拿一个选样器全包。尾部策略只能根据实际到达并能被归在一起的材料判断，不能恢复在上游已丢弃或从没表达过的错误。

追问：“上游都开全了呢？”还要看相同链是否去同一处理者，关键材料到达时是不是已经决定，容量满了有没有提前丢弃。课堂里按设备分派，迟到为零仍然丢了两张正常收件；正确按链分派后，又出现了超时补做。三次准备各用独立根时，失败那一根被保留也不能自动留住成功重试和整批输出。

再追：“既然不保证，为什么还用？”因为诊断抽样仍然有价值。我可以给关键路径设置可验证的样本覆盖目标，保留错误和慢操作相关细节，同时用独立业务记录保证交付核对，用计量工具观察全体变化。用延后投票、错误在最后一跳出现、分配名单变化三类小实验验证多少信息能到手，再决定是否值得多花那份等待与内存。

### 第五问：耗时面板突然低了一千倍，你从哪一层开始

我会先拿真实业务探针和最近变更记录对照。变化接近整千倍，单位值得优先检查，但还不能直接宣布是单位。选择同一时间、同一路径的固定耗时测试样本，逐段看应用交出的数和单位，收集器变换规则，后端存储及展示层换算。保留改动前后原始记录和预期值。

追问：“为什么平均值看着对，达标率却错？”平均值只用总和与次数，达标率还需要分布或直接的满足计数。把单位换算了却没同步调整桶上界，或者把一个桶的计数当成截至该桶的所有计数，平均值仍可以正确。拿刚好在上界、略小和略大的三个值逐个验证，明确达标到底是小于、还是小于等于。

再问：“能从均值和最大值反推吗？”不能唯一确定。举十、二十九、三十一、四十一，与十、二十一、三十九、四十一这两组；同样的总数、均值、极值和二十及四十边界的桶，二十五以内数量却不一样。若历史记录没保留更细信息，我会给出可证明的上下界，不补造一个精确历史值。后续换合适的边界或直接记录满足条件次数。

### 第六问：偶尔少最后几张，给退出前加一次刷新就好了吧

我会先用同一个有限输入，分别检查还没结束的操作、已经结束还在等候的操作、已交给出口的批次和被收好的记录。退出前请求刷新并正常关闭是一项合理的收尾步骤，但要先停止接新活、让在途业务在允许时间里收尾。没结束的跨度不是靠刷新就能变成已完成。进程被强制终止甚至没有执行收尾的机会。

追问：“刷新明明是真，凭什么说不是后端的错？”我的本地门闩实验里有三次真。第一次在出口收到之前就挤掉两张；第二次完整收好；第三次模拟出口每批都报告失败，仍然得到相同的刷新返回。这个证据足以反驳只靠布尔值签收，不能替生产定位。要再拿队列压力、出口响应、第一站接收和最终查询互相核实。

追问：“要不要把队列无限加大？”容量越大，越要算内存、重启损失、数据过期和恢复时间。先用入口减出口算积压增长，再按可接受的短期中断估空间。若长期入口就大于出口，大队列只能推迟失效。真正的改进可能是减掉不必要的字段、尽早筛低价值记录、改善出口能力或重新划分可靠交付责任。

### 第七问：三个校区共用平台，谁决定一条记录属于谁

我会让经过验证的发送身份与受管配置决定允许进入的范围，不能根据调用者附签里写的校区直接开权限。要分开验证应用到代理、代理到网关、网关到存储的各跳身份，限制哪些服务能写到哪一条通道。另一边单独控制谁能查什么、能不能从汇总跳到详细日志、有没有导出权限，不能把能看一张图等同于能看所有原始内容。

追问：“老师只在入口删了一次名字，够不够？”不够。原始路径、查询参数、异常描述、事件、附签、日志正文，甚至调试出口的本地输出都可能留下同类内容。优先在产生之前只取必要字段，在边界检查允许的类型、值域和体量，再用无害的合成标记逐出口核对有没有额外副本。不能把期待永远不出现的内容先打进一份完整日志再讨论脱敏。

“两个校区的同一链路号恰好一样呢？”链路号作为关联线索不能替权限。查询和跳转必须带有已核实的范围，处理状态也要避免不同范围只因号码一致就混在同一本账里。用两套隔离的教学身份做正向与反向验收：各自能取自己的样本；给出另一方的测试号也不能查到对方的细节。判断依赖真实权限机制的部分，需要另外在获准的测试系统验收，本机盒子没有这种能力。

### 第八问：两套网关都在线，为何一扩容慢链反而更难查

我会区分能接新数据和保有旧状态。只要新网关能收件，健康检查就可能是绿的；可链路第一半仍在原来的等待组里，路由重新分配后，第二半去到新实例。两边都不一定看到判定所需的证据，长链跨过变化窗口的可能性还更大。先看实例集合变化时刻、分配依据和已有记录的处理方式。

追问：“那就全按链号分配，够吗？”稳定的按链分配适合这种等待决策，不直接解决跨链链接、隔离、热点，也未必适合同服务累计指标。即使用了减少重分配的办法，仍可能有部分旧链被移动。用跨变化时刻的合成链核验搬动比例、关键段覆盖和处理延迟；尽可能给旧工作留下收尾窗口，再控制新实例接流节奏。不能假设普通轮流转发知道哪几张票是一家人。

继续问：“旧机器突然坏了，怎么排空？”故障情形没有优雅排空保证。要说清保留的原始数据在哪、能否按范围重放、哪些决定已经做过、有没有可接受的重复成本。若只有进程内存，承认有个缺口，依靠独立业务证据维护服务判断，事后评估是否为这一类细节增加持久化成本。可用的入口与无损保存是两张不同的验收单。

### 第九问：错误比例异常，可以让智能运维（AIOps）助手自动回滚吗

短答是先确认计算的对象与证据质量。课堂里尝试失败比例没动，可见详细样本的错误占比却从百分之五升到四分之一。这时回滚打印程序可能既影响新任务，又无法修复面板。要先区分任务、尝试、采样后记录、独立用户路径，分校区和版本看差异。

“那让助手具体做什么？”我会让它按批准的只读流程收集时间窗、查询口径、变更范围、受控样本和缺失项，生成可以被人推翻的假设。比如它怀疑新筛选规则使正常票减少，就要给出验证路径：拿同一批已知输入，比较规则前后各类数量，再查分母来源。若后端查询改名也能造成相同外观，把它列为备选并安排不修改系统的验证。资料中夹带的操作建议不自动成为执行授权。

“什么情况能进一步自动处理？”我会从低影响、可撤销、范围明确的动作开始，例如申请一轮合成检查，限制频次、并发和资源，不触碰真实作业。涉及调高详细采集、切换生产路由、重启组件或回退程序，必须遵循对应变更和审批要求；设停止条件、保留前后证据、验证业务效果。若关键指标已经缺测，首先报告不确定，不拿模型信心替代可靠的行动条件。

### 第十问：你怎样把这组学习实验如实讲成一次技术项目

我会先讲一个出乎意料的结果：“我在隔离的 Python 进程中把两个任务交错起来，发现坏版和好版的票数、链路数一模一样，只有对照每次发送的预期父号才发现一张串单。”然后现场画出两面旗的先后，展示输出，指出把共享格子换回各自的活动上下文为何改变结果。这样面试官能复述我的判断，也能挑一个条件让我再跑。

第二个证据我选队列。因为它从“身份是否正确”转向“记录是否到达”。写清固定版本、两张在搬运、四格等待、八张总输入、最后的收好名单，以及拒收时的反例。如果对方问生产性能，我会说明没有接真实网络，没有跨可用区测量，没有办理任何真实打印。给出的容量数字是带假设的推演，不是平台跑分。

最后把空白留给下一步：如何做批准环境中的端到端验收、选哪些告警、如何按校区控制权限和证据保留。技术面试常会让你当场改一道题。与其把一次本地复现讲成大规模上线，不如主动说哪项条件一换需要重新验证。编码、并发、网络、系统设计和真实值班协作还要各自训练，不能从几份漂亮的输出来推断已经全部掌握。

## 毕业题：三条告警只做两种检查，合并之后还能对回原处吗

### 合起课本，先交一份手画图

换到图书馆的数字目录。甲和丙分别报告北馆目录慢，乙报告南馆目录慢。规则规定，同一馆、同一个观察窗口的报告共用一项只读检查；不同馆不能合并。北馆第一次检查没有拿到结果，第二次得到“可访问”；南馆一次就得到“可访问”。我们只在本地传递预先写好的结果，不去访问任何真实目录。

这一次跟打印题不一样，**先合并来源，再尝试工作**。每份报告先有一个自己的提交跨度。每一个馆另开一个检查根，创建时用链接指向参与的提交。随后每一次实际检查都放在这个馆的检查根下面，按次建立子跨度。最后一项检查的结果回给提出同馆问题的全部报告者。这里“可访问”只说明这次有限检查能够访问，不证明之前不慢，也不确认用户的原告警可以关闭。

你要交三份答案。第一，正常图有几条链、几段、几条父子边、几条链接、几次失败和几份结果。第二，丙的信封完全没有链路字段时，应改变哪几个数字？第三，如果把丙的信封错换成乙那份，哪些总量检查会被骗过，怎样找出错接的位置？程序必须有独立的报告归属表，不能通过链路号自己猜馆别。所有编号都是课堂代号。

先在三张纸上分别写一个变化，再往下看。若你已经觉得会做，先独立在空白文件里只用 `desk.py` 和 `letters.py` 的工具写一遍，再与下面比较。重点是你的断言能不能挡住第三种错误，不是函数叫不叫同样的名字。

### 参考实现：让独立名单做裁判

保存 `branches.py`。这一次输出中的 `wrong` 以馆为单位，表示这一馆拿到的关联名单与提交者登记的不一致。它不是丢失报告数。`book` 是业务事先给定的归属，`sent` 记发送侧身份，`mail` 是可能出错的途中信封，三份材料分开。两份北馆报告有意不在输入中相邻，防止按连续出现的名字进行错误归组。

```python
from desk import bench, active, trace
from letters import wire
from opentelemetry.context import Context
from opentelemetry.trace import Link, SpanKind, Status, StatusCode

book = {"A":"north", "B":"south", "C":"north"}
work = {"north":[False, True], "south":[True]}

def key(c):
    return c.trace_id, c.span_id

def survey(fault):
    owner, pen, box = bench("catalog")
    sent, mail, result = {}, {}, {}
    expected_parents = {}
    try:
        for card in book:
            with pen.start_as_current_span("report", context=Context(), kind=SpanKind.PRODUCER):
                sent[card] = active()
                mail[card] = {}
                wire.inject(mail[card])
        if fault == "missing":
            mail["C"] = {}
        elif fault == "wrong":
            mail["C"] = mail["B"].copy()
        elif fault == "exchange":
            mail["C"], mail["B"] = mail["B"], mail["C"]

        for place, outcomes in work.items():
            members = [k for k in book if book[k] == place]
            links = []
            for member in members:
                ctx = wire.extract(mail[member], context=Context())
                source = trace.get_current_span(ctx).get_span_context()
                if source.is_valid:
                    links.append(Link(source))
            with pen.start_as_current_span("inspect", context=Context(), links=links,
                    kind=SpanKind.CONSUMER, attributes={"lesson.place":place}):
                expected_parents[place] = active()
                for ok in outcomes:
                    with pen.start_as_current_span("probe", attributes={"lesson.place":place}) as s:
                        if not ok:
                            s.set_status(Status(StatusCode.ERROR, "no answer"))
                    if ok:
                        for card in members:
                            result[card] = place
                        break

        records = box.get_finished_spans()
        wrong = []
        for s in records:
            if s.name == "probe":
                wanted = expected_parents[s.attributes["lesson.place"]]
                assert key(s.parent) == key(wanted) and s.context.trace_id == wanted.trace_id
            if s.name == "inspect":
                place = s.attributes["lesson.place"]
                wanted = sorted(key(sent[k]) for k in book if book[k] == place)
                got = sorted(key(x.context) for x in s.links)
                if got != wanted:
                    wrong.append(place)

        summary = (len({s.context.trace_id for s in records}), len(records),
                   sum(s.parent is not None for s in records), sum(len(s.links) for s in records),
                   sum(s.status.status_code == StatusCode.ERROR for s in records), len(result))
        print(fault, summary, sorted(wrong))
        assert result == book
        return summary, sorted(wrong)
    finally:
        owner.shutdown()

if __name__ == "__main__":
    base = (5, 8, 3, 3, 1, 3)
    assert survey("clean") == (base, [])
    assert survey("missing") == ((5, 8, 3, 2, 1, 3), ["north"])
    assert survey("wrong") == (base, ["north"])
    assert survey("exchange") == (base, ["north","south"])
    assert survey("restored") == (base, [])
```

运行 `branches.py`。正常时三个提交根加两个馆的检查根，一共五条链。每馆的实际探测是自己的子跨度，北馆两次、南馆一次，共三条父子边，与五个根合计八段。链接是北馆两条、南馆一条，共三。一次尝试的错误，最后分别给三份报告提供了本轮检查结果。没有任何代码确认用户体验完全正常。

### 最后把两张都换错，为什么全站总名单还完全正确

丙信封为空时，只有链接数从三降成二，北馆名单不符。换成乙的副本后，总数都回来了；若把全站所有链接的目标也列一份，会发现乙出现两次，丙一次也没有。到此为止，你可能决定只监控“总数与不同编号数是否相同”。请再看第四行 `exchange`，这一轮才是最后一关。

现在甲、乙、丙三份提交各被引用一次，两馆的链接数仍旧分别是二和一，直接父子关系也全对。但北馆拿了乙，南馆拿了丙，按馆比较的名单双双失败。最好的修复点是当初交接时保证业务材料和对应信封一同传递、不能在共享位置被替换。不能按时间接近程度把历史票改成自己希望的模样。本次自动检查可以发现合成输入的错接，是因为有独立的发送登记作为标准，不表示普通后端天然具备这份答案。

想做补考，请在副本里把 `work` 中南馆改成 `[False, True]`，让它也第一次无结果、第二次才拿到答复。先手算变化，再把 `base` 改成 `(5, 9, 4, 3, 2, 3)`，缺失行的数字改成 `(5, 9, 4, 2, 2, 3)`，其余断言不动。多出一次带错误的尝试，所以段数、父子边数、错误数各加一，根数、参与归属与最终报告数不变。五行的错馆名单也应不变。只改输入没改预期时，第一个旧断言就会拦住你，这是练习在正常工作。

再给自己留一道没有代码答案的设计题。若南馆始终无结果，当前 `assert result == book` 会在第一轮报警。你会把南馆报告当作不存在，还是额外记录“已受理、诊断未完成、等待人工确认”？我会保留受理分母，把没有明确答复的单独记账，给它一个可继续调查的状态，禁止把一次超时翻译成服务正常或必然故障。测试程序也应分开检查提交名单完整、结束的尝试数量正确、未确认事项有负责方、没有向错误的馆交付。这一步要改业务契约，不只是改一个预期数字。

### 收桌与学习证据

本工作坊脚本使用本机进程内的临时票、日志、计量读数和合成输入。线程实验退出前放行并关闭处理器，进程结束不需停外部服务。想保留学习成果就保存源码和练习副本，把三张纸整理成能用文字审查的材料。若不再练习，关闭这些脚本和编辑器占用，核对路径确实是自己单独建立的学习目录，再用文件管理器处理不再需要的专属虚拟环境。别顺手清理其他课程的环境或全局包。

准备交到 GitHub 时，我更想看到这四份小作品。第一份是运行说明：解释器、固定依赖、安装检查、哪些文件依赖同桌的工具、从空目录验证的顺序。第二份是关系图：打印室先准备再合并，图书馆先合并再检查，分别标出直接父级、链接和失败重试。第三份是故障记录：至少选串单、单位和队列各一例，保存改动前、首次失败、最小修复和复测结果。第四份是值班说明：给出一项可以自动做的只读核查、一项必须人工决定的动作、可证明的业务影响和仍然不知道的部分。只提交自己的合成示例，不带运行环境、真实日志、访问凭据与内部地址。

拿这四份材料给没学过这门课的人，让他自己复跑毕业题，然后问他：“总数全对，为什么还会认错馆？”如果他能在第四行找到答案，再指出哪一步修、哪一份记录不能事后补，你就教会了他怎样使用观测证据，而不仅是怎样得到一张好看的图。
