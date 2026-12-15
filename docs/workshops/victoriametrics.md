## 实战工作坊：轮渡开走以后，究竟有几个人上了船

### 七、五、七点五，先让三位同学坐回原位

月牙渡口准备换一套保存监控数字的系统。上线前，业务老师交给我一张纸，说：“就这艘渡轮，最后半分钟到底上来几个人？新系统说七个，另一个函数说五个，旧系统说七个半。人还有半个的吗？”你是刚接班的同学，先别把三张答案里看着最怪的那张扔掉。我们今天的任务，是把三种算法分别算一遍，再决定值班员应该看哪一个。

先把情境约束说明白。课堂里只有一台检票闸机，每次成功通过一人，内部一个数字就增加一。从观察开始到结束，没有重启、补记、冲销、二次进站、逆行或同行免票。监控程序每隔十秒去看它一眼。看到的东西叫读数，不是“刚才十秒有几人进来”，而是“从这台机器开始计数到现在，累计已经过了多少人”。这类平常只往上、重新开始时可能归零的量叫计数器。

| 相对这次观察开始，已经过了几秒 | 零 | 十 | 二十 | 三十 | 四十 | 五十 | 六十 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 累计成功通过的人次 | 8 | 9 | 10 | 11 | 13 | 16 | 18 |

拿一张纸盖住右边三列。三十秒这一次抄完，已经有十一人次。拿开纸，到六十秒这一次抄完，已经有十八人次。若老师问的是“第三十秒抄完以后到第六十秒这次抄完为止”，且两次抄表与边界刚好对齐，把十八减去十一，得到七。这是**在本题合同成立时**能用两个边界读数直接求出来的量。若没有第三十秒这一次，你不能再把同一结论当精确事实。

现在用铅笔把第三十秒这个点画成空心圈，把第六十秒画成实心圈。在数学里，前一个点不包括，后一个点包括，我们常写成 `(30,60]`。说人话就是“过了三十秒以后，直到六十秒为止”。如果只准把这个区间里的采样纸条摊在桌面上，哪几张算数？四十秒十三、五十秒十六、六十秒十八，一共三张。仅拿桌上第一张和最后一张相减，十八减十三就是五。它少看了三十秒到四十秒这一小截发生的两次变化。

还有一位同学说：“既然桌上的三个点跨了二十秒，看到五次增长，我可不可以估计整整三十秒发生了多少？”把五除以二十，得到平均每秒零点二五；再乘三十，得到七点五。它没有把人劈开，而是用一段能看见的增长率去估另一段。按样本所处的位置和算法条件向边界作这种估计，叫外推。后面你会实际运行两种程序，分清这张纸上**确切的计数器边界差、窗口内首尾差、按已见速率算的估计量**分别对应谁。

先考你一个改条件的问题。如果站在第三十秒的同事抄的不是十一而是十三，第四十秒以后的三张完全不动，哪份答案会变？七变为五，桌上的五还是五，按这段已见速率估计仍然是七点五。接下来看到某些表达式对这次改动有反应、另一些毫无反应，你就能说明它们有没有用到那张桌面之外的纸，而不是仅凭函数的英文名字猜功能。

### 同一座渡口，还有另一种数字

再画一个候船大厅。有人进来，人数增加；有人登船离开，人数减少。摄像计数装置在一个时刻给的是“此刻候船人数”，它能上下变化，叫瞬时值。别急着把刚才那套增长量公式搬过来。九十个人等船，船来了只剩七个人，八十三人的差额能证明有八十三人登船吗？还要看有没有新进来、从其他门离开、转去另一个厅的人。快照之间的差只能说明净变化，不能还原每一个人去了哪里。

给前一个量命名 `sail_boarded_total`，最后一个词表示累计；给第二个量命名 `sail_waiting`，不带累计后缀。给它们各贴一个标签 `pier="moon"`，`pier` 是码头，`moon` 是月牙的课堂代号。机器收到的是指标名、标签集合、时间和数值。指标名和完整标签集合相同，才能串在一条时间线上；某次记录的时刻和数值合成一个样本。这里只用合成数字，不采集任何乘客资料，没有真实渡运业务。

今天把两种数字送进 VictoriaMetrics，一套可以按时间保存和查询数值的数据库。它能回答某段时间的计数变化、候船峰值、哪几个地点的数据没跟上。它不知道你的闸机有没有重复放人，也不会因为名字以 `_total` 结尾就给你补上一张漏掉的验票凭据。要核对真实发票和乘船名单，仍要找交易记录和业务方。时序库尤其适合帮我们发现应当回头检查哪段时间。

### 这次要收集的不是一张曲线

今天有三条上机路线，按你手边的条件选。第一条只读七张纸，加上后面的手算和练习题，先把为什么同一段数据能有三个答案讲清。第二条在个人电脑里开一个只活十几秒的单机库，逐个拿到原始时间点、窗口计算、范围计算和导出记录，故意写错一行输入，再亲眼看去重如何消掉一个峰。第三条只给有条件的同学，在同一台练习机启动独立的写入、查询和两个存储进程，停掉其中一间临时仓，比较“仍然有数”和“还剩多少可信的数据”。

这里没有用新实验取代前面那套容器教学。容器线适合练镜像、端口映射和持久卷，本节选择直接运行 Windows 官方程序包，目的是不要求你已经装好容器引擎，还能把每次操作限制在新建的临时目录里。两边的版本不同，不在一条运行链上来回跳。读者没有获准运行程序的独立环境，就交纸面和静态审阅结果，不要在公共服务器上尝试制造故障。

请先记住三处资料的用途。[关键概念](https://docs.victoriametrics.com/victoriametrics/keyconcepts/)解释即时查询、范围查询和原始样本的差别；看[接口示例](https://docs.victoriametrics.com/victoriametrics/url-examples/)时，先比 `import` 导入与 `export` 导出，再对照 `query` 在一个时刻计算和 `query_range` 在一连串时刻计算；看 [MetricsQL 函数](https://docs.victoriametrics.com/victoriametrics/metricsql/)时，搜索 `increase` 增长量和 `rate` 每秒速率。读者有时第一天就在函数索引里迷路，今天只查自己纸上有数字可以复核的那几项。

## 基础实验：在一台电脑上重建这一分钟

### 先确认教学版本和能做的事

准备一台有权限创建自己文件、运行官方程序和使用本机回环通信的六十四位 Windows 个人练习机，下面使用 PowerShell。不要用单位服务所在的机器、已有监控程序目录、多人共享的临时路径或业务同步盘。课堂建议单机练习预留至少两吉字节可用内存和两吉字节可用磁盘，选做多进程线再多留一倍，不满足就先做手算。这里没有做内存上限压测，下载、解压、运行时缓存与临时文件都要占地方，这个起步预算不代表硬性最小值或生产容量。

在文件管理器里新建此前不存在的文件夹 `ferry-room`，显示完整文件扩展名，进入这个空文件夹，在空白处右击打开终端。先逐行执行：

```powershell
Get-Location
Get-ChildItem -Force
py -3.12 --version
```

第一行回显的位置要是刚建的目录，第二行不该列出已有的课堂材料，第三行要能看到 `Python 3.12` 开头的版本号。`py` 是选择解释器的启动器，后面的版本说明使用哪套语言工具。我们让它自动生成时间戳、投递和回收，避免初学者把某个十年前的固定时间直接复制进只保留一周的库。只使用这个版本随附的标准库。如果没有可用版本，先在 [Python 基础课](../foundation/python.md)完成安装、保存文件和执行第一段脚本即可，不必先学完所有语法。若你已经用 `python --version` 核对到同样的版本，后面可以用 `python` 代替 `py -3.12`。

有时电脑能运行这个版本，启动器却找不到。假如你安装在 `D:\课堂\Python312`，就在 PowerShell 输入 `& 'D:\课堂\Python312\python.exe' --version`。这里的 `&` 运行后面指定的程序，路径要换成你核实过的安装位置。看到正确的版本号，再用这一整段带引号的调用代替后面的 `py -3.12`，其余脚本名和参数保留。不要把程序复制到实验目录，也不用为了这节课改全机默认版本。

在[单机正式发行页](https://github.com/VictoriaMetrics/VictoriaMetrics/releases/tag/v1.158.0)找到 `victoria-metrics-windows-amd64-v1.158.0.zip` 及相同前缀的 `_checksums.txt` 校验清单，下载到练习目录。平台名 `amd64` 是处理器架构，不限某个商标。先不用带 `cluster` 或 `enterprise` 的选项，它们有不同的用途。此处固定版本为了让结果能复核，升级时另看[变更记录](https://docs.victoriametrics.com/victoriametrics/changelog/)，不把课堂版本当生产采购建议。

先对压缩包核对指纹，第一行把这次下载的全部字节按 `SHA256` 算成一段固定长度的数字和字母，第二行只读打印官方清单。若名字不对、校验值不相同或文件来源不明，停下来重新核对，不能靠跳过校验来“排除故障”。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0.zip | Format-List
Get-Content -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0_checksums.txt
```

清单里有两行对应两个不同文件，先比第一行压缩包，再比解压后的程序。下面是本课实际用到的两个指纹，比较时字母大小写可以忽略，但其余位置必须相同。`Format-List` 是为了让终端把值完整展示出来。

```text
fd14a41ace1c2dfb3df0e670484ff64ef3891a19ac31f601df19499d5f2035f4  victoria-metrics-windows-amd64-v1.158.0.zip
d0ea53380b7e2f698f6c00d9b212dea739e2f047dd45bc2cdb7fa66572026ac7  victoria-metrics-windows-amd64-prod.exe
```

```powershell
Expand-Archive -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0.zip -DestinationPath single
Get-FileHash -Algorithm SHA256 -LiteralPath .\single\victoria-metrics-windows-amd64-prod.exe | Format-List
```

目标 `single` 是这个练习下此前不存在的目录。核对第二个指纹后才继续下面一行，只看版本，不常驻运行。程序名里面的 `prod` 是发行件命名的一部分，不表示我们连接了生产实例。

```powershell
.\single\victoria-metrics-windows-amd64-prod.exe -version
```

预期输出中含 `v1.158.0`。如果提示找不到该命令，再做一次 `Get-Location` 看自己是否仍站在包含 `single` 文件夹的上一层，别把脚本放进程序包里，也不要在系统已安装的服务目录执行。若练习机政策限制该程序，保留提示找环境负责人，不要为了课堂关闭保护。其他系统的同学应选择自己平台的包及其校验值，修改后面用到的程序路径。本次验证是这里写出的 Windows 组合，并未替其他平台完成兼容测试。

### 先读实验约定：不会向现有数据库里加一条样本

本次让一个小程序协助你搭建实验桌。它会为本次课堂申请独立目录，启动自己选定的可执行程序，使用本机回环地址和临时端口，把预计结果和实际结果并排打印。在这台临时数据库里，只保存你亲手写在脚本里的课堂输入。步骤结束会收掉本次子程序和临时目录，不保留运行数据。下一次再做时两边相互独立，所以你可以放心改一个输入重新观察，而无须清空任何现有库。

先认识两类本机地址。`127.0.0.1` 是当前这台电脑自己的回环地址，在本机开一个接收请求的窗口，就要配上一个端口号码。后面还有类似 `/api/v1/query` 的路径，它告诉程序要办理什么事情。整个过程走 HTTP，即超文本传输协议，这里用它让查询方和接收程序约定如何提交以及怎样回复。`api` 表示给程序调用的接口，`v1` 表示这一套接口的第一版。能打开窗口，只能证明有人接待，不能证明他有我们在找的读数。

下面三段依次存进**同一份** `wharf.py`，英文名是码头。每段和下一段之间留一行空白，保持行首空格，用支持中英文字的 `UTF-8` 编码。不要起名为 `socket.py`、`time.py` 或 `json.py`，否则可能和 Python 需要的同名工具冲突。不在终端手工一行一行执行这些定义，也不直接双击程序，更不要把当前目录改到存放正式数据的地方。

### 第一段：窗口开在哪里，要等多久

```python
from contextlib import contextmanager
import json
from pathlib import Path
import secrets
import socket
import subprocess
from tempfile import TemporaryDirectory
from time import sleep, monotonic, time
from urllib.parse import urlencode
from urllib.request import build_opener, HTTPRedirectHandler, ProxyHandler, Request

class LocalOnly(HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("unexpected redirection")

client = build_opener(ProxyHandler({}), LocalOnly())

def ask(addr, path, args=None, body=None):
    if not addr.startswith("http://127.0.0.1:"):
        raise ValueError("local only")
    url = addr + path + ("?" + urlencode(args) if args else "")
    raw = body.encode() if body is not None else None
    req = Request(url, data=raw, headers={"Content-Type":"text/plain"})
    with client.open(req, timeout=6) as resp:
        return resp.status, resp.read()

def retry(step, seconds=18):
    deadline = monotonic() + seconds
    while monotonic() < deadline:
        result = step()
        if result:
            return result
        sleep(0.25)
    raise TimeoutError("check stage and query")

def check(ok, what):
    if not ok:
        raise ValueError(what)

def spot():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return "127.0.0.1:" + str(sock.getsockname()[1])
```

第一次学编程，先看每行以 `def` 开头的名字，它定义了一个可以反复调用的动作。`ask` 发一次提问，参数 `addr` 代表本次临时地址，`path` 是要办的事情，`args` 装查询条件，`body` 装要交去的原始文字。`urlencode` 把查询语言里的双引号、花括号、空格等写成网址能安全传送的形式。提供正文时发提交请求，不提供时发读取请求。返回两样东西：状态数字和原始答复字节。请求失败会抛出错误，不被程序悄悄改造成“查到了零”。

`LocalOnly` 拒绝换地址跳转，`ProxyHandler({})` 让这台课堂客户端不通过代理去访问回环地址。`timeout=6` 限制一次底层网络操作等待时间。地址限定、端口和后面的随机路径只用于减少串到其他课堂进程的机会，不能代替访问控制。本机多用户、受限运行策略或不可信的同机程序仍是应该停下换环境的理由。

`retry` 让一个检查动作先做一次，结果没达到预期就稍后再查。`monotonic` 是只用于比较间隔的时钟，不会因为人把墙上时间改了一下就把等待期缩短。`sleep(0.25)` 表示等四分之一秒再问，避免每秒拼命发请求。别看见这个函数名就把原始写入也放进去重试。若你不确定第一次有没有收好，贸然把同一批再写一遍，可能会给下一节的故障题提供活教材。

`check` 把“某条件必须为真”变成程序可以执行的检查，错了就停在这一项。`spot` 用临时套接字，也就是操作系统提供的一个网络通信端点，向系统借一个当前空闲的端口号。填零是请系统挑选，不是实际去访问零号。函数返回前会释放这个号码，所以系统不能担保下一瞬间没有别人抢占。启动若提示冲突，不去关别人的进程，结束本次再试即可。

### 第二段：开一家只保存课堂样本的小库

```python
@contextmanager
def start(filename, flags, slot):
    path = Path(filename).resolve(strict=True)
    url = spot()
    prefix = "/try-" + secrets.token_hex(10)
    base = "http://" + url + prefix
    cmd = [str(path), "-httpListenAddr=" + url, "-http.pathPrefix=" + prefix,
           "-memory.allowedBytes=64MiB", "-loggerLevel=ERROR", *flags]
    proc = subprocess.Popen(cmd, cwd=slot,
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
    try:
        def ready():
            check(proc.poll() is None, "check startup")
            try:
                return ask(base, "/health")[0] == 200
            except OSError:
                return False
        retry(ready)
        yield base
    finally:
        if proc.poll() is None:
            proc.terminate()
            proc.wait(timeout=15)
        print("done", path.name)

@contextmanager
def single(binary, *more):
    with TemporaryDirectory(dir=".") as store:
        flags = ["-storageDataPath=lesson", "-retentionPeriod=7d",
                 "-search.disableCache", *more]
        with start(binary, flags, store) as addr:
            yield addr
    print("space returned")
```

这一段在每轮练习执行一次，读起来很像“借教室”。`start` 接收可执行文件、启动参数和工作目录。先确认文件存在，确定地址，给访问路径加一个本次随机生成的前缀，避免误把其他程序的健康页当作自己的。`Popen` 启动一个子进程，也就是本课程序自己开的另一个程序。`cwd` 把它的工作范围置于这一间临时教室。用到的参数可以运行 `.\single\victoria-metrics-windows-amd64-prod.exe -help` 查阅，此命令只看说明，别漏掉末尾的帮助选项。

`-httpListenAddr` 限制通信的地址和端口；`-http.pathPrefix` 规定在所有办事路径前面加上的这段文字。`-memory.allowedBytes=64MiB` 给缓存划出一份课堂预算。`MiB` 是按一千零二十四进位算的容量，六十四份大约是六千七百万字节。这条配置限制的是有关缓存，不是整个进程只能用这么多内存，不能把它当作操作系统的总资源隔离。`-loggerLevel=ERROR` 只让较重的日志露出来，便于看课堂输出。它也会让你看不到某些警告，所以屏幕安静不等于没有被跳过的无效输入。

服务启动后，`ready` 检查刚才的程序是否还活着，并尝试访问它的 `/health` 健康入口。数字二百在这里是“这个入口能正常答复”的意思。它还没有被要求接收任何数据。`yield base` 把得到的本次地址交给真正做题的程序，直到做题完成或出现错误，才会走下面的 `finally` 善后。`terminate` 只结束这个脚本亲手创建、还没退出的那个子进程；`wait` 再确认它已经停止。Windows 上的这种终止会直接结束进程，**本课只在不再需要的独立课堂数据上使用**，不代表生产里的排空、平滑退出或断电恢复。不要照搬到长期保存数据的服务。

外面再套一层 `single` 是为了让后续题目都用相同条件。每次借一间新的临时目录，`-storageDataPath=lesson` 把数据放在这次目录下的 `lesson` 里；`-retentionPeriod=7d` 表示保留周期七天，`d` 是天。程序退出会回收整个一次性目录，不要以为这意味着下周还能在电脑上查到它。`-search.disableCache` 在这间小库关闭查询结果缓存，免得补入历史样本后还在观察上一次计算的旧结果。生产上全局关闭可能增加成本，不能把这个课堂控制条件当作通用优化办法。

后文正常会显示 `done` 加本次程序名，退出临时目录后还有 `space returned`，意思是空间已交回。若你中途要停，在前台按一次控制键加字母 C，等它完成善后，不要直接关掉终端。若电脑异常关机后还留有文件，只能确认本次程序和本次临时目录的归属之后按练习环境规定收回；不按名字批量关进程，不清别的目录。

### 第三段：让送进去的时间和查回来的时间能够对表

```python
def moment():
    return int(time()) // 60 * 60 - 600

def send(base, raw):
    status, _ = ask(base, "/api/v1/import/prometheus", body=raw)
    check(status == 204, "import response")
    print("accepted", status)

def query(base, expr, when, **extra):
    status, body = ask(base, "/api/v1/query",
                       dict(query=expr, time=when, **extra))
    data = json.loads(body)
    check(status == 200 and data["status"] == "success", "query response")
    return data

def hits(base, expr, when):
    data = query(base, expr, when)
    check(not data.get("isPartial"), "partial")
    return data["data"]["result"]

def one(base, expr, when):
    rows = hits(base, expr, when)
    check(len(rows) == 1, "need one result: " + expr)
    return float(rows[0]["value"][1])

def raw_points(base, name, t):
    rows = hits(base, name + "[75s]", t + 60)
    if not rows:
        return []
    check(len(rows) == 1, "need one series")
    return sorted((ts - t, float(v)) for ts, v in rows[0]["values"])
```

先看 `moment`。`time()` 给出自约定时间起点以来经过的秒数，取整数后整除六十再乘六十，把秒针拨回本分钟开头；最后减六百，得到十分钟前那个整分钟。我们没有改电脑时钟。只是把一些数据的时间写成最近的历史，全部都在七天保留范围之内，也避开了“最新点可能还没齐”的默认查询偏移。记下这次的数字，后面用 `t` 表示这一轮开始时刻，不同同学不会相同。

`send` 把多行指标文字交给 `/api/v1/import/prometheus`，也就是按 Prometheus 文本格式导入的入口。成功答复在这组实验是二百零四，意思是请求得到成功答复、没有需要打印的返回正文。它不是“已经核查每个数字正确”的清单。`/api/v1/write` 虽然也能接收监控数据，却是远程写入协议入口，不能把本题文字随意换个地址塞过去。我们故意选可读的导入接口，才能让学生拿着第一行和最后一行逐个比。

`query` 让服务在一个明确时刻对一个表达式求值，除状态码还读正文里的 `status` 处理状态。`json.loads` 把 JSON 这种带字段名、数字和列表的交换格式还原成能按名称访问的对象。`hits` 再检查有没有明确标出 `isPartial`，也就是“这次只能给出一部分”。若标为真就先停。没有标明部分，仍不能证明业务上应该来的每一张卡都来了。后面会用两个存储节点亲眼看见为什么要多留这道检查。

最后两个动作按题目要求拆答案。`one` 要求计算结果只有一条，取出 `value` 这个二元组里的第二项，即数字；第一项是这次输出附带的时间。`raw_points` 则在第六十秒看过去七十五秒的原始样本，取每条 `values` 列表里的时间和值。注意一个名字是单数、另一个是复数。开头多看十五秒，是为了把恰好落在零秒的第一张卡也稳稳装进去。课堂目录是新的，没有更早的旧材料来混淆这次比较。

### 第一次出航：把七张纸完整写入，再从库里逐张找回

保持刚才的 `wharf.py` 不动，新建 `first.py`。读代码时暂时不用管最下面的六个函数名，先验证最基本的单位。课上让导入文本里的时间戳使用毫秒，即一秒的一千分之一；向查询接口传评估时刻用秒；查看本次原始查询输出中的时间也按秒理解。把三者写在纸上。看到一个很长的数，不要凭它“好像是时间”就擅自再乘一次一千。

```python
from wharf import single, send, moment, hits, raw_points, retry, check, one
from math import isclose
import sys

name = 'sail_boarded_total{pier="moon"}'
values = [8, 9, 10, 11, 13, 16, 18]
with single(sys.argv[1]) as base:
    t = moment()
    points = [(i * 10, v) for i, v in enumerate(values)]
    text = "".join(f"{name} {v} {(t + sec) * 1000}\n" for sec, v in points)
    send(base, text)
    retry(lambda: raw_points(base, name, t) == points)
    print(t, raw_points(base, name, t))
    print("last 30 seconds", hits(base, name + "[30s]", t + 60))
    for fn, expected in [
        ("count_over_time", 3), ("sum_over_time", 47),
        ("increase", 7), ("increase_prometheus", 5),
        ("rate", 7 / 30), ("rate_prometheus", 5 / 30)
    ]:
        value = one(base, fn + "(" + name + "[30s])", t + 60)
        print(fn, value)
        check(isclose(value, expected), fn)
```

```powershell
py -3.12 -B -X utf8 first.py .\single\victoria-metrics-windows-amd64-prod.exe
$LASTEXITCODE
```

`-B` 让解释器不生成额外的字节码缓存，`-X utf8` 约定字符编码，最后一个参数是我们验证过的可执行程序路径，脚本从 `sys.argv[1]` 读取它。若省掉路径，会报索引不在范围。`$LASTEXITCODE` 读上条外部程序的退出码，成功应当为零。试验会等到原始点完整可见再往后走。这次环境实测大约十几秒，不要求你的机器恰好这么久。只看到 `accepted 204` 时先别急着再开一遍。

先来读输入的两个动作。`enumerate` 给累计值依次标上零到六的顺序号；每个乘十得到刚才纸上那一排相对秒数。`text` 把指标名和标签、累计值、毫秒时刻按此顺序放进每一行，`\n` 在行尾表示换行。总共七个时刻，都是同一个码头同一个指标。纸上写了七遍名字，**不等于创建了七条不同的时间序列**。

本次实测，去掉很长的绝对时刻和整段原始响应，保留下面这部分便于对照：

```text
accepted 204
[(0, 8.0), (10, 9.0), (20, 10.0), (30, 11.0), (40, 13.0), (50, 16.0), (60, 18.0)]
count_over_time 3.0
sum_over_time 47.0
increase 7.0
increase_prometheus 5.0
rate 0.23333333333333334
rate_prometheus 0.16666666666666666
done victoria-metrics-windows-amd64-prod.exe
space returned
```

屏幕实际第二行以 `t` 的数值开头。请你先核对第二行的七对数。每对左边是绝对样本时刻减去 `t` 得到的相对秒数，右边是累计人数。`8.0` 和八是同样的数量，输出为小数只是把服务返回的数字字符串转换成便于计算的形式。这里真正有用的是时间和数值一一对应。若七张全都写到了同一秒，单看数量也可能有七，按时间核对就能把错误揪出来。

还有一段标着 `last 30 seconds`，意思是“最后三十秒的实际样本”。找到 `metric` 中的 `__name__` 这个特殊名字，应该对应登船计数；核对 `pier` 的值确实为 `moon`。再看列表 `values` 的三个时间，分别减去刚才那一轮的起点，要得到四十、五十、六十。第三十秒那张不在里面。现在看见 `increase` 算出七，不是很奇怪吗？窗口内明明只有十三到十八，增长量为什么不等于五？我们就从这个问题往下走。

### 逐行审问这六个数字

`count_over_time` 数的是这段时间有几条读数。它得到三，既不是三位乘客，也不能单凭它说“采集成功率百分之百”。假设原本要每五秒采一次，本应有六张，则三张只是数量减半；假若还有两张挤在同一时刻，覆盖时间可能更差。要问采集全不全，先要有期望采集清单，再数实际到场的独立对象和时刻。

`sum_over_time` 把这几张纸上的数直接相加，十三加十六加十八正好四十七。听上去很像总人数，实际是把前十三人次至少算了三遍。只要我把轮询频率翻倍，即便没人再上船，这个和也可能增加。你今后看到同事说“存储迁移后总量暴涨”，第一件事是取一条序列，弄清求和的对象是独立区间的增量、累计表读数，还是同一时刻不同地点的快照。

`increase` 在这组条件下会考虑窗口前紧邻的一次读数，刚好就是第三十秒那张。它取到十一，之后有十三、十六、十八，没有归零，累计增加七。这里不能简单地教成“永远找左边最近一个数来减”。假设上午最后的数是一百一十，下午换了一台机器，五点才重新开始上报七。两次上报隔着好几个小时，能据此证明第四点五十九分那一分钟恰好来了七个人吗？不能。要看间隔、重置、采集是否连续，以及算法对窗口附近缺点的处理。本题选择完整等间隔的纸条，是先把一件事学透。

`increase_prometheus` 没把窗口前那张带进来，本例拿十八减十三得到五。你可以在 [MetricsQL 的增长量条目](https://docs.victoriametrics.com/victoriametrics/metricsql/#increase_prometheus)核对窗口前样本的处理。注意名字后缀讲的是这种处理上的相似性，**不要据此承诺所有数据上都和原来的 Prometheus 相等**。接下来我们要给出一个只要七张纸就能推翻这句承诺的例子。

`rate` 的问题是“平均每秒增加几人次”。本题可见的变化横跨三十秒，七除以三十，约零点二三三。`rate_prometheus` 在这个版本按同名后缀的增长量除以窗口时长，本例为五除以三十，约零点一六七。后者公式见[速率条目](https://docs.victoriametrics.com/victoriametrics/metricsql/#rate_prometheus)。不要为了让结果看起来和另一张图一样就改除数。即便都叫“每秒”，分子是谁、覆盖了哪段变化、是否估到边界，都要能回答。

停下来找代码最后两行。`isclose` 允许两种浮点计算有很小的舍入差，用来核验这组预先算好的结果。它不是业务上“差不多就行”的批准。入口系统迁移要分开制定规则：应到的对象名单要相等；离散计数若合同要求准确就不能丢一张；近似估计可以有写清绝对值和比例的容差；还有些表达式两边算法不同，就要签新的含义，不能粗暴地让全站一个误差百分比决定成败。

### 用没有网络的旧系统考卷检验第三个答案

有条件的同学再做这节。不启动第二套服务，只使用 Prometheus 自带的离线考卷工具 `promtool`。到[这个明确版本的发行页](https://github.com/prometheus/prometheus/releases/tag/v3.17.0)取 `prometheus-3.17.0.windows-amd64.zip` 和对应官方校验清单，按刚才的方法先比文件名和完整指纹。实测压缩包的指纹如下。另建目录 `old` 解压到里面，保留包内的文件夹。若已有通过核验的同版工具，可把命令中的路径换成实际文件。无需启动服务、打开端口或修改任何现有配置。

```text
855e5b8faef5b332da9ee49dd18cb14eaa8e215cdccf0a7e54c3f24cec39f3d9
```

将以下内容另存为 `sea.yml`。这是 YAML，一种用行首空格标明从属关系的文件格式。短横线引出一项，冒号前是名称，后面是它的设置。保持空格，别用制表键。在检查之前，请你先独立写出第六十秒那一列的增长量和速率。

```yaml
evaluation_interval: 10s
tests:
  - interval: 10s
    input_series:
      - series: 'sail_boarded_total{pier="moon"}'
        values: '8 9 10 11 13 16 18'
    promql_expr_test:
      - expr: 'increase(sail_boarded_total[30s])'
        eval_time: 1m
        exp_samples:
          - labels: '{pier="moon"}'
            value: 7.5
      - expr: 'rate(sail_boarded_total[30s])'
        eval_time: 1m
        exp_samples:
          - labels: '{pier="moon"}'
            value: 0.25
```

```powershell
.\old\prometheus-3.17.0.windows-amd64\promtool.exe --version
.\old\prometheus-3.17.0.windows-amd64\promtool.exe test rules sea.yml
$LASTEXITCODE
```

文件第一行是规则评估间隔，本题在 `tests` 下用 `interval` 指定相邻输入样本相隔十秒。`input_series` 就是试卷给你的材料，`series` 声明指标与标签，`values` 里七个空格分开的数按相对时刻从零排到第六十秒。`promql_expr_test` 接下来逐项考 PromQL，也就是旧系统使用的查询语言。`expr` 是要问的问题，`eval_time: 1m` 要求在开始后一分钟求值，`exp_samples` 是我们写在判题卡上的预期标签和数值。这里两份卷子都用相对时间，不比较两个进程返回的绝对时间。

命令里的 `test rules` 不是让你把规则发布到任何地方，只是读取这份卷子，在本地重新做题，再把结果与预期比较。上面两道检查在本课核验时都通过，提示 `SUCCESS`，退出码为零。若不放心，把第一道题的预期在另一份副本里换成五，保留所有输入不变，改用该文件名再考。你应该看到期望和实际不相等，退出码不为零。这一步很重要：能抓住我们故意安排的错答案，才说明这道检验确实在发挥作用。用原件重考应再通过。

为什么这边是七点五？旧系统这道题在窗口内看到的最早样本是第四十秒，最晚是第六十秒。中间实际跨度二十秒，净增五；最后样本已经落在右边界，左侧恰好还差一个正常采集间隔。这个例子满足向左补足边界的计算条件，于是把每秒零点二五的平均变化延伸十秒，额外估了二点五。五加二点五得到七点五，除以整段三十秒就是零点二五。靠近计数器零值、窗口缺口太大、发生重置等情况会改变过程，不应该把“永远乘以窗口与已见跨度的比值”背成万能口诀。对照[增长量函数](https://prometheus.io/docs/prometheus/latest/querying/functions/#increase)和[单元测试参数](https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/)，把哪一部分是文档保证、哪一部分是这道具体试题的结果分开记。

### 只动第三十秒那张卡，谁会改变口供

另存 `first.py` 为 `move.py`。第一处，把 `values` 中的十一改为十三；第二处，把 `("increase", 7)` 改为 `("increase", 5)`；第三处，把 `("rate", 7 / 30)` 改为 `("rate", 5 / 30)`。后两处只改判题卡，不改问题。另存 `sea.yml` 为 `change.yml`，其中输入改成 `8 9 10 13 13 16 18`，保留原来的两个预期。验证四十、五十、六十秒这三张在两组输入中完全相同，然后再做一次。

```powershell
py -3.12 -B -X utf8 move.py .\single\victoria-metrics-windows-amd64-prod.exe
.\old\prometheus-3.17.0.windows-amd64\promtool.exe test rules change.yml
```

本课复跑后，新系统两种增长都为五，两种速率都约为零点一六七；旧系统的七点五、零点二五依然过关。若两次新系统查询得到的 `last 30 seconds` 对不上，先检查有没有手滑改到第四十秒。两次脚本使用的绝对起点可能不同，要按各自起点做减法。若输入一致、检查卡报 `increase` 错，回头看你是不是只动了材料，忘了改预期。临时数据库在脚本结束时已收掉，离线工具不再运行，保留两份原始考卷便于之后换版本复考。

你现在可以替值班员做一项选择。假设报警约定为“最后半分钟新增超过六人次”，第一组读数下，七和七点五都触发，五不触发；第二组下，只有七点五触发。也就是说，仅靠迁移当天看两边都报警，可能还发现不了算法变化。回放正常、低流量、边界突变、归零、迟到和空窗口，除比较数值，还要比较是否触发、何时开始、何时恢复。若业务真正要求核验人数，应回到经过对账的业务事件或严格边界记录。监控估计值可以提示值得检查，却不能代替验票记录。

## 故障实验一：三条通道只收到两条，为什么还说成功

### 把上船换成等待，再换一次提问方式

码头多开了三条候船通道，编号甲、乙、丙，分别对应 `a`、`b`、`c`。同一秒的纸条上写着九、六、五。三条通道完全独立，无人同时站在两条队伍里，因而此刻总人数是二十。我们把新指标命名为 `jetty_wait`，`jetty` 指栈桥，`lane` 是通道编号。这一次同一个名字加三个不同编号，形成三条不同的序列。

出错的地方在抄表员。他把乙通道的六写成了英文单词 `six`，直接放在原本应填数值的地方。你觉得服务会拒绝整份表、把这个单词理解为六、擅自当成零，还是收好另外两行？先把你的判断写下。等会儿只看是否报错还不够，你还要拿回查到的对象名单。

知道有一行错后，接班人有两种办法。甲同学改正以后把整张表原样重新交一次；乙同学只补上核实确实没收到的第二行。两人都声称自己查到了二十。你要用第三个问题来判断，两人的仓库里究竟是不是同一批资料。想好以后再新建 `desk.py`。

```python
from wharf import ask, single, send, moment, hits, retry, check, one
import sys

mode = sys.argv[2]
check(mode in ("batch", "only"), "choose batch or only")
with single(sys.argv[1]) as base:
    t = moment()
    lines = [f'jetty_wait{{lane="{k}"}} {v} {t*1000}\n'
             for k, v in [("a", 9), ("b", "six"), ("c", 5)]]

    def read():
        rows = hits(base, "jetty_wait[1m]", t+5)
        return {r["metric"]["lane"]: sorted((ts-t, float(v)) for ts, v in r["values"])
                for r in rows}

    send(base, "".join(lines))
    retry(lambda: set(read()) >= {"a", "c"})
    first = read()
    print("initial", first)
    health = ask(base, "/metrics")[1].decode().splitlines()
    for key, goal in [("inserted", 2), ("invalid", 1)]:
        prefix = 'vm_rows_' + key + '_total{type="prometheus"} '
        line = next(s for s in health if s.startswith(prefix))
        print(line)
        check(float(line.split()[1]) == goal, "receipt")
    check(first == {"a":[(0,9)], "c":[(0,5)]}, "first receipt")
    lines[1] = lines[1].replace("six", "6")
    send(base, "".join(lines) if mode == "batch" else lines[1])
    n = 2 if mode == "batch" else 1
    expect = {"a":[(0,9)]*n, "b":[(0,6)], "c":[(0,5)]*n}
    retry(lambda: read() == expect)
    print("after", read())
    count = one(base, "sum(count_over_time(jetty_wait[1m]))", t+5)
    snapshot = one(base, "sum(last_over_time(jetty_wait[1m]))", t+5)
    print("all points", count, "one per lane", snapshot)
    check(count == 2*n+1 and snapshot == 20, "different questions")
```

```powershell
py -3.12 -B -X utf8 desk.py .\single\victoria-metrics-windows-amd64-prod.exe batch
py -3.12 -B -X utf8 desk.py .\single\victoria-metrics-windows-amd64-prod.exe only
```

每次命令启动一个全新的库。`batch` 指改好以后整批再发，`only` 指只补出错的那一条。第一次写错后等两个已知正常对象出现，改正再送，又要等到复核清单满足要求，每轮约二十多秒。不要以为第二轮只补乙会自动继承第一轮的甲和丙。请读代码上半段，不管这两种模式选哪一个，最开始都会发送那份写错的三行表。

### 三套回执，分别回答三个问题

第一套是客户端的回执。两轮最开始都打印 `accepted 204`。这一路导入采取流式处理，可以把很长的输入一段段往后送，个别行解析失败不一定让客户端看到整个请求失败。这里讲的是[单机导入的解析错误说明](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/)及本次文本入口实测，不能推广成“所有接口都这样”。网络连接失败、请求发错路径、其他协议的错误处理都可能不同。

第二套是服务器给自己记的账。`/metrics` 是它报告自身工作情况的入口。这里读到两行：

```text
vm_rows_inserted_total{type="prometheus"} 2
vm_rows_invalid_total{type="prometheus"} 1
```

第一行是这类入口累计接收插入的行数，第二行是累计无效行数，`type` 帮我们对准本题的文本类型。脚本把整段自述切成一行一行，再按准确前缀查找，检查二和一两个数字。为什么能用绝对数字？这家店是刚开门的，只接待我们这一份表。若还有很多其他人同时导入，你看到无效行增加一，不能仅凭时间相近就把责任安到这位抄表员头上。要按进程、入口、时间段看变化，排除重启造成的归零，再结合发送批次和隔离复现。服务端日志可能含原始内容，不要直接贴进公开问题单。

第三套是按时间回查。`read` 在样本时间后五秒求值，往回看一分钟。查询材料按通道编号放进字典，每个编号下面是时刻和值的清单。相同的对象顺序不同不影响比较。第一遍可见的是甲九、丙五，**乙没有这一行**。如果乙真的无人等待，它应该有一条数值为零的记录。空缺、明确为零、最后一次记录已经过时，三者要分别告诉值班员。此时只能说两个可见通道合计十四，不能说整个码头共有十四人在等。

这里的字典有个前提：本题每个通道只对应一条序列。若以后加了出入口标签，同一个通道底下有多条序列，把它们直接写入同一个键会互相覆盖。应先核对完整标签唯一性，按业务需要保留多条记录或报冲突，再谈求和。这也是为什么一段通过课堂的代码不能原封不动拿去验收全公司。

### 收到了二十人，为什么还要追问五张纸和三张纸

看第二次 `send`。`lines[1]` 是从零开始编号的第二行，只把那个单词换成数字六。把时间戳也改成修复时刻会怎么样？假设六点记录的六个人，七点才由人工补交，如果写成七点，六点仍缺一条，七点还会冒出一个假装新鲜的数字。这里保留观测时刻，另在修复记录里注明实际交付时刻，不能混为一谈。

整批再交一次的实验中，甲和丙各有两份相同时间、相同读数，乙只有一份。只补第二行的实验中，甲乙丙各一份。这里特意保持本版默认不开启样本去重的条件，且在新库短窗口直接回查。这是下面表格的前提，换了存储参数和写入链路要重做检验。

| 方式 | 甲的记录 | 乙的记录 | 丙的记录 | 全部样本数 | 各通道最近值之和 |
| --- | --- | --- | --- | ---: | ---: |
| 整批补 | 9、9 | 6 | 5、5 | 5 | 20 |
| 只补漏行 | 9 | 6 | 5 | 3 | 20 |

第一问 `sum(count_over_time(jetty_wait[1m]))` 先给每条序列数这一分钟读到几张纸，外层再把各条的张数相加。第二问 `sum(last_over_time(jetty_wait[1m]))` 是各自拿时间窗里最后的数，再加到一起。都是求和，括号里的材料不同，答案能用来做的事就完全不同。若有人图省事，把每条所有数值都加起来，又会得到三十四和二十。请你在纸上证明三十四从哪儿来：两份九加一份六，再加两份五。

技术同事喜欢问“它幂等吗？”这个词是说，相同操作重复做，约定范围内的最终效果是否与只做一次一致。按本次只看最近人数的屏幕，重复的两条碰巧没改变最终结果；按完整样本档案和样本数量，重复有了可见副作用。还要问乙那行如果先记录为六、订正为四，两个版本时间相同，什么规则决定如何取舍？先别把“再写一遍”叫作“覆盖更新”，下一节会证明更晚送到的数字不一定获胜。

### 值班训练：收到超时通知，能不能立即重投

老师再改一项条件：前台不再给成功答复，而是在等回应时断开。请区别两条故事。第一条，请求根本没有到场；第二条，已经收好一部分甚至全部，只是答复没回去。客户端都可能看到超时。先保留本批原始标识、起止观测时刻、预期对象及行数、脱敏校验摘要，再等过正常可见延迟核对存储。能明确识别漏项，且来源可信、订正得到批准时，才按原时刻小批回补。无法辨认时，先将争议批搁在单独区域，保留连续的新流量，避免把不确定的历史扩散到更多下游。

如果课堂报 `StopIteration`，意思是按指定前缀没有找到那一行。先比程序版本、指标前缀及服务自述，别为了过关硬造一个值零；若等回查超时，按顺序看最初回执、甲丙是否可见、批次选择、数字是否真的改为六、原时间和查询时间的单位。若你前一轮把 `single` 里的参数手动改过，要恢复本课原有条件。两份临时数据互不相通，重新运行只需要保留两份脚本和核验过的程序。

把这次判断写成值班记录，不要只写“已修复”。一份有用的记录是：“甲丙原时刻各一张，乙未见；同一隔离进程的无效行累计一，留存材料中乙位置不是数字。按原时刻仅补乙，三条通道各一张，合计二十。同样输入整批重送可复现五张，禁止将总人数作为唯一验收条件。”这几句话把证据、动作、反例和防复发条件分开了。

## 故障实验二：相同的三点折线，为什么漏了一次真实高峰

### 先做人工筛选，再开开关

有人建议打开十秒去重。他的理由很直观：“甲丙重复了，隔十秒只留一条，不就干净了？”我们换一项业务考他。新设备会在队列突然增长时加报一次。现在有下面的原始材料，每条都属于 `sail_waiting{pier="moon"}`。

| 秒 | 1 | 3 | 9 | 11 | 19 | 19 | 27 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 等候人数 | 8 | 90 | 7 | 6 | 4 | 12 | 2 |

纸上有两个不同的问题。第三秒报告九十，到了第九秒已经回到七。如果只保留每个固定十秒段内时刻最靠后的记录，第一个十秒段留下的是七，不是九十。第十九秒同一时刻还出现了四和十二两份冲突报告。假设十二是错误报告、四才是订正值，光看时刻不能知道谁正确。我们的目的不是猜业务真相，而是先查本版程序会选谁。

起点仍是整分钟，各张卡片避开了整十秒的边界。这是为了专心观察两个规则：**不同时间先取更晚的，同一时间的普通有限数字再取更大的**。不要把这里的固定时间段想成“从第一张纸到达起，开十秒倒计时，再从下一张纸开始”。例如第九和第十一秒只隔两秒，却可以分别留下。关于这个开关的时段规则、相同时刻和特殊过期标记，见[单机去重说明](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#deduplication)。

把下面内容存为 `thin.py`，意思是把原始记录筛薄。和上一个实验一样，新的模式只影响当次脚本打开的新目录。先做 `off`，即不开十秒去重，再做 `ten`，只增加一个启动参数 `-dedup.minScrapeInterval=10s`。用两份同样的新数据对照，比在一份旧存储上来回旋转开关更容易说明原因。

```python
from wharf import single, send, moment, raw_points, retry, check, one, ask
import sys
import json

name = 'sail_waiting{pier="moon"}'
rows = [(1,8),(3,90),(9,7),(11,6),(19,4),(19,12),(27,2)]
mode = sys.argv[2]
check(mode in ("off", "ten"), "choose off or ten")
flags = ["-dedup.minScrapeInterval=10s"] if mode == "ten" else []
expected = [(9,7),(19,12),(27,2)] if flags else rows

with single(sys.argv[1], *flags) as base:
    t = moment()
    raw = "".join(f"{name} {v} {(t + sec) * 1000}\n" for sec, v in rows)
    send(base, raw)
    retry(lambda: raw_points(base, name, t) == expected)
    print("raw", raw_points(base, name, t))
    _, encoded = ask(base, "/api/v1/export",
                     {"match[]": name, "start": t, "end": t+60})
    exported = []
    for line in encoded.splitlines():
        part = json.loads(line)
        pairs = zip(part["timestamps"], part["values"], strict=True)
        exported.extend((ms/1000-t, v) for ms, v in pairs)
    check(sorted(exported) == expected, "export")
    print("export", sorted(exported))
    peak = one(base, "max_over_time(" + name + "[75s])", t+60)
    print("peak", peak)
    check(peak == (12 if flags else 90), "peak")
    _, body = ask(base, "/api/v1/query_range",
                  dict(query=name, start=t, end=t+30, step="10s"))
    result = json.loads(body)["data"]["result"][0]
    print("graph", [(ts-t, value) for ts, value in result["values"]])
    _, body = ask(base, "/api/v1/query_range",
                  dict(query="max_over_time(" + name + "[10s])",
                       start=t, end=t+30, step="10s"))
    result = json.loads(body)["data"]["result"][0]
    seen = [(ts-t, float(value)) for ts, value in result["values"]]
    print("local peaks", seen)
    check(seen == [(10,7 if flags else 90),(20,12),(30,2)], "grid")
```

```powershell
py -3.12 -B -X utf8 thin.py .\single\victoria-metrics-windows-amd64-prod.exe off
py -3.12 -B -X utf8 thin.py .\single\victoria-metrics-windows-amd64-prod.exe ten
```

### 第一步：从两扇窗口拿材料，别把秒和毫秒硬凑到一起

先看输出 `raw`。关闭去重，能看见七条相对时刻与数值；开启，剩下 `(9, 7)、(19, 12)、(27, 2)`。请你重新念一遍：括号左边是第几秒，右边是有多少人。学生常盯着第一对里更大的九，以为第一段的最大人数是九。你眼前的九表示时间。

再看 `export`，它不是请求画一张图，而是通过 `/api/v1/export` 要求把给定时间范围和匹配条件下的样本导出。`match[]` 是选择哪些序列，`start` 和 `end` 是起止时刻。本题有意只有一个指标和一个精确码头，前后其他时间没有数据。大库若不限制时间和对象，可能导出远超自己能处理的材料，既拖慢服务又造成数据外流风险。

格式叫逐行 JSON。每行自己就是一份可以单独解析的对象，不要把整包内容当成一个大列表。`timestamps` 是一列毫秒时刻，`values` 是对应的读数。`zip` 按位置把两列拉合，`strict=True` 要求长度一致，不能其中一列缺了末项还若无其事地继续。每个时刻先除一千变成秒，再减 `t`。最后把不同分段得到的记录合起来排序，与输入时标逐对对照。这就是为什么屏幕上 `9.0` 和九可以代表同一时刻。

这两扇窗口都看到了有无去重的不同。本题走默认导出选项，得到的是该配置下可见的结果。不能从这里推断“服务器从来没有收到过第三秒那次报告”，也不能称它是最初原封不动的网络报文。导入后的解析、标签处理、保留、合并和读取规则都可能把可见内容改变。想追查数据最初是什么，应在合规范围内保留源记录、原始批次的校验依据或独立的对照路径。

### 第二步：弄清大屏上每个时间点是谁定的

`peak` 用 `max_over_time` 计算整个观察窗口能见到的最大读数，第一轮九十，第二轮十二。下面的 `graph` 更有意思，两次实测居然都打印了：

```text
[(10, '7'), (20, '12'), (30, '2')]
```

回到输入找“第十秒录到七”的纸，能找到吗？找不到。原始纸条是**第九秒**的七。`/api/v1/query_range` 的问题是：“请从起点开始，每隔 `step` 指定的时长，替我计算一次同一个表达式，直到终点。”此处 `step="10s"`，所以评估网格是零、十、二十、三十。零的时候还没有第一张纸，当前也无可用的更早记录，返回的序列里就没有这个值。显示了三个数字，不代表只采样了三次，也不表示有人在零秒看到了零人。

只写指标标签选择器时，程序会按查询语义找适用的近期读数。本例第十秒显示第九秒的七，第三十秒显示第二十七秒的二。第二十秒这里有冲突，未开去重那轮恰好也回了十二，切勿把某次平局顺序当作合同。脚本特意只打印这行，不把未去重时矛盾材料中的某个胜者写成永远成立的断言。真正要检查的是原始点、已知窗口和按业务定义选取的计算方法。

再换一个明确的问题。`local peaks` 的表达式 `max_over_time(sail_waiting{pier="moon"}[10s])` 要求每次用最近十秒求峰，评估间隔也是十秒。不开去重，三个局部峰分别为九十、十二、二；打开去重，分别为七、十二、二。第一个十秒段开启去重后只有七，整段观察期的峰却是十二。请分清“第一段峰值”和“所有分段中的最大值”，不要拿整段结果去断言第一格一定等于它。

停下来把公式里的十秒和 `step` 的十秒分别圈起来。若窗口仍然十秒，却二十秒才算一次，从零到四十，第二十秒只能看见第十秒之后到第二十秒为止的记录，前十秒可能整段落空。反过来，每五秒求一次最近十秒的峰，一次尖峰可能连续出现在两个输出点上。这个选择影响的是**计算覆盖**。数据库的去重已经移除了第三秒那个可见读数时，把图放大十倍，改成每秒计算，也无法凭空重建那张纸。

### 第三步：让十二先到、四后到，订正能否成功

另存一份 `swap.py`，只把 `(19,4),(19,12)` 的顺序交换成 `(19,12),(19,4)`，保留相同的十九秒。运行 `py -3.12 -B -X utf8 swap.py .\single\victoria-metrics-windows-amd64-prod.exe ten`。这个变式只跑开启去重的模式，关闭时原检查卡拿排好序的结果比输入原顺序，不适用于打乱顺序的材料。实测留下的仍是十二，整段最大值依然十二。所谓后来送到的四，并没有自动成为新真相。

如果你用时序库保存的是两台机器分别观察到的排队人数，两个设备量的不是同一个队，必须保留区分它们的稳定标签，不能让它们共用序列。如果量的是同一个队，但一个设备坏了，要在数据源质量检查或约定的仲裁逻辑里处理。若同一份账后续可以人工订正，需要能保留版本、审批和更正原因的可靠记录；先在那里选定有效版本，再产生受控的监控视图。不能往监控标签里塞每一次审批编号来代替业务台账。

### 这一次该如何修，而不是只让检查卡变绿

首要动作是先保全独立源和旧链路。用新开的隔离目标接收一小片相同数据，对照每段覆盖的应到设备、实际点、窗口峰值、告警触发时刻和资源消耗。若问题出在查询网格，保留原数据，改用覆盖业务间隔的显式峰值窗口，重放那次高峰。若问题来自存储去重，首先调整新写入策略，给变化频繁且合法加报的流量保留足够的分辨率；若原始点已经在后台合并中被去掉，只改回参数不保证找回它们。按授权从可信来源恢复到新目标、检查差异和重复，再决定能否切回。没有来源就标明历史缺口，不要画一段虚构的九十。

若实验报 `export`，先检查时钟单位、一行一对象、标签选择，以及是否把相同时间的两张纸错误装进了只容一项的字典。若报 `grid`，先逐段手算，把窗口和步长分开检查，确认启动参数是这次选择的那一档。若三条都查不到，先回到 `first.py` 的七点样本，确认最基本的导入和回查通路仍然成立。每次实验在 `space returned` 后已收回临时库；脚本与文字记录保留，供下次版本变更做回归。

到这里请你用两句话给业务老师回复。可以这样说：“监控图里十秒一格的最近值没显示第三秒的尖峰。旧明细仍能算出那次九十，新去重规则下本次最多只看到十二；我会分别验证图表计算和保存策略，不用两条折线相同来批准切换。”若老师问九十是否一定代表真实九十个人，你还要说明这是设备上报的读数，仍需独立记录交叉核对。

## 集群实验：二十四个码头，少了一间仓，谁还敢报总数

### 先把三份工分开

月牙渡口只是试点。总公司要看二十四个码头同一时刻排队人数之和。现在不把全公司的纸条交给同一个人，而是安排一个收件员、两个仓管员和一个查账员。你先预测问题会出在哪一步：收件员说“收到了”，查账员把他能找到的数字都加起来，计算也没错，为什么给你的总人数还能比真实清单少一半？

三个岗位分别有三个正式名字。`vminsert` 接收写入，按序列身份决定投往哪里；`vmstorage` 保存数据、为指定标签和时间范围取出材料；`vmselect` 接查询，从配置的各间仓里取材料，再按表达式计算。它们可以分别扩容。两个仓管员并不会每天晚上见面，把对方仓库里的纸都复印一遍。这一点要先学会，否则后面你很容易拿“两台机器”直接当成“有两份数据”。

```text
课堂发送方 → vminsert 收件员 → 第一间 vmstorage 小仓
                           → 第二间 vmstorage 小仓
课堂查询方 → vmselect 查账员 → 向两间仓分别取数 → 凑齐或注明不足 → 计算答复
```

如果把码头的全部相关标签和指标名交给一套稳定的分配方法，让同一条序列通常去同一间仓，叫按序列分片。这里涉及一致性哈希，可以把它先想成根据完整名字和仓库名单算投递地址。仓库名单变化，会影响一部分去向；既不是按第一人、第二人轮流分，也不保证二十四个码头刚好一仓十二个。给多个独立仓各投一份同一张纸，才叫复制。你可以把分片用来分摊，复制用来抵抗一份暂时不可读，两者会同时影响机器成本和查询。

打开[集群架构和可用性说明](https://docs.victoriametrics.com/victoriametrics/cluster-victoriametrics/)，先看架构总览，再看部署中的内部监听地址，最后看复制与多租户。先不用配置自动发现和跨地域。今天把四个临时进程全放在一台获准使用的独立练习机，目的是验证进程之间的读写行为。这台机器若关机，所有岗位一起消失。它没有实现跨机容灾。

### 准备选做的第二套程序

在[同一发行页](https://github.com/VictoriaMetrics/VictoriaMetrics/releases/tag/v1.158.0)下载带 `-cluster` 的压缩包及其校验清单，放在先前的 `ferry-room`。核验方法与单机一致。要有此前的 `wharf.py`；这次程序包不与单机文件混放。下面先检查压缩包，完全匹配后才执行解压及三个程序的核对。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0-cluster.zip | Format-List
Get-Content -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0-cluster_checksums.txt
```

```text
4ee6fdcbbb86f358d47a12786a04187915e644e8be6634dfba72ac8075e72683  victoria-metrics-windows-amd64-v1.158.0-cluster.zip
aefa25e8a127c8543752dbaf769c5166028dffc9bf4eabad5ee57ee1ce1e05eb  vminsert-windows-amd64-prod.exe
f9529f5271fd3c13a59805088e327d91e6e56904438d9d5c6a2c6c44ba03b514  vmselect-windows-amd64-prod.exe
81ba8af715d5074b5cd04e0f48515ed15c6948a19cbf4023b824fa50e683a1ae  vmstorage-windows-amd64-prod.exe
```

```powershell
Expand-Archive -LiteralPath .\victoria-metrics-windows-amd64-v1.158.0-cluster.zip -DestinationPath cluster
Get-FileHash -Algorithm SHA256 -LiteralPath .\cluster\vminsert-windows-amd64-prod.exe | Format-List
Get-FileHash -Algorithm SHA256 -LiteralPath .\cluster\vmselect-windows-amd64-prod.exe | Format-List
Get-FileHash -Algorithm SHA256 -LiteralPath .\cluster\vmstorage-windows-amd64-prod.exe | Format-List
```

### 先填预测表，别急着关掉任何东西

给二十四个码头编号 `p0` 到 `p23`，`dock` 是码头编号，`sail_pending` 表示这里尚在等待的人数。零号一人，一号两人，以此类推，最后一个二十四人。把第一项和最后一项配成一组，和为二十五；第二项和倒数第二项合计也是二十五。十二组，共三百人。每个数都大于零，这让我们一眼就能看出少拿任何一份都有影响。

租户是业务上彼此隔离的一组数据空间。今天只向课堂租户五十二写入，在另一个空白的课堂租户五十三做一次对照读取。这两个号码由我们在这套无人共用的新库内自己定义，不能拿这个动作到现有系统试探别的租户。我们将返回对象名单与期望逐个比较，不能只取一个数。下面三轮实验每次都从零开始：

| 模式 | 写入时每张投几份 | 查账时按几份理解 | 要检验的判断 |
| --- | ---: | ---: | --- |
| `split` 分片 | 1 | 1 | 少一仓，查账员能否说明只拿到部分 |
| `claim` 声称有副本 | 1 | 2 | 少一仓，错误承诺能否掩盖不全 |
| `both` 两端一致 | 2 | 2 | 事先投好的数据能否在本次故障中读全 |

这里最容易误用的是 `-replicationFactor=2`。交给收件员，意思是让他把新进来的样本投给两个不同存储节点。交给查账员，意思是让他根据已经有两份的假设判断何时标记部分结果。查账员没有替收件员复印历史纸条的能力。在第三轮，存储与查询还要配合按一毫秒去重，避免把这份同一时间戳的复制品当成两份独立的观察。这个设置与上题删去十秒内合法尖峰不是一回事。

将下面的完整代码保存为 `fleet.py`。请只在确认程序、路径和脚本来源后运行。这段脚本不接收其他服务的地址，也没有连接正在使用的数据库的步骤。它会提前收掉自己创建的第二个存储子进程来演示故障。各自的内部读写端口也明确固定在本机回环地址上，不使用默认的对外监听。纸面练习的同学跳到后面的判读表即可。

```python
from wharf import start, retry, check, query, hits, send, moment, spot, TemporaryDirectory, Path
from contextlib import ExitStack
from urllib.error import HTTPError
import sys

mode = sys.argv[2]
check(mode in ("split", "claim", "both"), "choose split, claim or both")
copies = ["-replicationFactor=2"]
dedup = ["-dedup.minScrapeInterval=1ms"] if mode == "both" else []

def paths(name):
    return Path(sys.argv[1], name + "-windows-amd64-prod.exe")

def space(top, name):
    d = Path(top, name)
    d.mkdir()
    return d

with TemporaryDirectory(dir=".") as top, ExitStack() as rack:
    nodes = [ExitStack(), ExitStack()]
    write, read = [], []
    for i, node in enumerate(nodes):
        rack.enter_context(node)
        push, pull = spot(), spot()
        write.append(push)
        read.append(pull)
        flags = ["-storageDataPath=shard", "-retentionPeriod=7d",
                 "-vminsertAddr=" + push, "-vmselectAddr=" + pull, *dedup]
        node.enter_context(start(paths("vmstorage"), flags, space(top, "bay" + str(i))))

    put = ["-storageNode=" + ",".join(write)]
    get = ["-storageNode=" + ",".join(read), "-search.disableCache", *dedup]
    if mode == "both":
        put.extend(copies)
    if mode != "split":
        get.extend(copies)

    writer = rack.enter_context(start(paths("vminsert"),
        put, space(top, "writer")))
    reader = rack.enter_context(start(paths("vmselect"),
        get, space(top, "reader")))

    def select(tenant):
        return reader + "/select/" + tenant + "/prometheus"

    t = moment()
    raw = "".join(f'sail_pending{{dock="p{i}"}} {i+1} {t * 1000}\n' for i in range(24))
    send(writer + "/insert/52/prometheus", raw)
    expr = "sum(last_over_time(sail_pending[1m]))"
    def lanes():
        rows = hits(select("52"), "last_over_time(sail_pending[1m])", t)
        return {r["metric"]["dock"]: float(r["value"][1]) for r in rows}

    def total(stage, **extra):
        answer = query(select("52"), expr, t, **extra)
        partial = answer["isPartial"]
        value = int(answer["data"]["result"][0]["value"][1])
        print(stage, value, partial, answer["stats"]["seriesFetched"])
        return value, partial

    expected = {"p" + str(i): i+1 for i in range(24)}
    retry(lambda: lanes() == expected, 35)
    check(total("full") == (300, False), "before")
    other = hits(select("53"), expr, t)
    print("other", other)
    check(other == [], "tenant")
    nodes[1].close()

    value, flag = total("after")
    check(flag == (mode == "split"), "partial flag")
    check(value == 300 if mode == "both" else 0 < value < 300, "coverage")
    if mode == "split":
        try:
            total("strict", deny_partial_response=1)
        except HTTPError as e:
            print("strict", e.code)
            check(e.code == 503, "failure status")
            e.close()
        else:
            raise ValueError("expected refusal")
    else:
        check(total("strict", deny_partial_response=1) == (value, False), "strict")
        check((lanes() == expected) == (mode == "both"), "roster")
print("space returned")
```

```powershell
py -3.12 -B -X utf8 fleet.py .\cluster split
py -3.12 -B -X utf8 fleet.py .\cluster claim
py -3.12 -B -X utf8 fleet.py .\cluster both
```

一次执行一行，分别记退出码、四个程序的结束标志和最后的空间归还提示。单机题要求提供可执行文件路径，这次则是提供三个程序所在的文件夹，`paths` 根据岗位名拼好每个文件的名字。若本地环境不适合同时开四个程序，请读本课输出再做推演，不要搬去团队服务器。

### 跟着一个码头，把四次交接讲清楚

第一次交接是两个仓告诉收件员和查账员，到哪里交货、到哪里取货。`-vminsertAddr` 是这间仓接收写入的内部地址，`-vmselectAddr` 是这间仓服务读取的内部地址。别把它们当成人用浏览器访问的管理网页。每间仓还有自己在 `start` 里设置的健康检查地址。`-storageNode` 在收件员那边填的是两处交货口，在查账员那边填的是两处取货口；虽然配置名相同，连接的岗位和地址用途不同。

`ExitStack` 是一份“最后要归还哪些东西”的登记册。两间仓各自有一份小册子，再连同收件员和查账员一起交给总册。`nodes[1].close()` 指向从零编号的第二间临时仓，只提前执行那一本的善后。程序跑完，总册再把其余岗位收齐。每个岗位工作目录不同，不共用 `shard` 文件。若错误发生在启动过程中，也按已经登过记的对象逐一善后。生产环境里的持久存储不能按这套一次性课堂做法收回。

第二次交接是送入材料。`send` 把原本单机使用的路径拼到收件员的 `/insert/52/prometheus` 后面，形成 `/insert/52/prometheus/api/v1/import/prometheus`。早先那段是目标租户和协议分支，后半才是具体导入动作。以七码头为例，`dock="p7"` 的数值是八。分片轮只投往一个仓，有复制的轮次则分别投给两个仓。二十四张纸都是同一观测时刻，本次没有计算运动中的队伍。

第三次交接是读。查账员使用 `/select/52/prometheus/api/v1/query`，先用 `last_over_time` 逐个取到各码头最近的数字，核对 `p0` 到 `p23`，再去算总人数。`retry` 最多按这里给定的三十五秒预算尝试等材料可见，单次网络操作还可能使总用时长一点。`other []` 表示本次隔离环境五十三号的原始查询结果是空列表，而不是一笔明确记为零的人数。这个对照只证明两个号码的材料没有混在同一个查询结果里，不能证明外部访客无权选择号码。

第四次交接发生在停仓后。`total` 打印四列，第一列是阶段，第二列是总人数，第三列 `isPartial` 表明服务器是否把它标为部分结果，第四列 `stats.seriesFetched` 是查询统计中取回的序列数量。本例每个码头恰好一条，取回条数能辅助定位。生产里一条序列和一个业务对象未必一一对应，含子查询或多处引用时更不能用这个统计字段代替名单检查。

### 三张真实回执，比一张架构图更能说明问题

下表摘自一次完整运行。`False` 是否，`True` 是是，必须跟“是否被标记为部分”一起读。`strict` 指请求中显式加上 `deny_partial_response=1`，意思是拒绝服务端认定的部分答复。它并不要求服务端替你去闸机现场数人头。

| 模式 | 停仓前 | 停仓后常规问法 | 停仓后要求拒绝部分结果 |
| --- | --- | --- | --- |
| `split` | 300、False、24 | 143、True、10 | 请求失败，状态 503 |
| `claim` | 300、False、24 | 193、False、14 | 193、False、14 |
| `both` | 300、False、24 | 300、False、24 | 300、False、24 |

请把一百四十三和一百九十三用铅笔抄，不要写进自动验收标准。每次课堂分配的临时地址不同，序列分布也会改变。另一轮单副本试验拿到过一百八十六。重新从这篇讲义取出脚本，在另一组临时地址上复跑时，三组停机后分别得到一百六十二（标了部分，严格查询拒绝）、一百四十二（没标部分，严格查询同样只给一百四十二）、三百（逐个码头比对齐全）。这里选了二十四个正数，假设两个仓都分到了部分材料，脚本检查存活仓的结果在零和三百之间。理论上若刚好所有序列都投到一侧，实验不具备区分条件，会报覆盖或空结果处理错误；先检查地址列表和节点状态，按新目录重做，不能把“全在一仓”解释成高可用成功。

第一轮，请求成功返回了一个能计算的数字，若展示层只取总人数，值班员可能误以为队伍已经缩短了一半。严格请求这次返回服务暂时无法给出合格结果的五百零三。代码捕获的是 `HTTPError`，即请求收到了失败的响应，特意验证这个失败。脚本最终仍可成功退出，因为这一轮**应该被拒绝**。倘若把所有异常都捕获后打印“符合预期”，连路径写错的四百零四都能冒充故障验证通过。

第二轮只让查询端相信有两份。它看到一间仓没答复，按自己的前提推断另一间应有副本，于是没有把一百九十三标为部分，要求严格也拿到了一百九十三。收件员从来没投过第二份。这个反例不能靠再加一层“检查 `isPartial`”消除，因为错误发生在判定部分的前提上。我们从预先约定的二十四个名字和各自数值，知道材料没有拿齐。

第三轮，两个仓正常期间相同样本已分别写入。停掉其中一个后，这批既有数据的名字、数值和总和都通过检查，说明条件改变能改变结果。它没有检验故障期间新来的样本还能否保存两份。此时只余一间仓，不管收件员多认真，也不能在两个不同节点各放一张。这是工程面试常见的分水岭：**读已有数据不缺，不能推出此刻新写的数据仍有原来的冗余。**

### 用纸和笔推出需要几间仓

假设每个样本要求存在两台不同的机器上，同时允许任意一台暂时停机，故障期间仍要能找到两处不同的接收位置。两台减一只剩一台，不够；三台减一还剩两台，满足数量条件。若目标是三份，并允许两台不工作，至少五台。推广到每条要求 `N` 份、允许 `N-1` 台停机，最少要能在剩余节点里找到 `N` 个位置，数量下界为 `2N-1`。官方[复制一节](https://docs.victoriametrics.com/victoriametrics/cluster-victoriametrics/#replication-and-data-safety)给出的这个数量约束说的是维持新写入的复制数量，不是承诺买够节点就能承受任何故障。

再加一道现实题：五台机器有三台在同一个故障域，比如同一机架同时断电，那三台可能一起不见。若故障期两台虽活着却没有多余吞吐，排队同样可能失控。节点数、落盘位置、故障相关性、可用容量都要验证。盲目把一个复制倍数改大，既不能修复旧单份历史，也不能让全部副本自动跨机架分散。

停仓后没有按预期看到标志时，先对照本轮两个岗位的参数，确认查账的是本次临时租户五十二，检查是否某端配置和计划不符。若在 `before` 之前就报错，先不要讨论故障；回到程序版本、三个地址用途、端口冲突、单机实验、是否有足够运行资源。若程序卡在第一份上传后，先等待本轮读回预算，不要重投。最后应看到两次存储、一次写入、一次查询进程结束及总目录收回。重新执行会全部重建，**不是在旧仓上验证崩溃后磁盘恢复**。

## 迁移实验：六张都在，只移错一秒，也要拦下

### 学会拒绝一次“数量对得上”的搬家

我们回到单机做一个完整的小迁移。月牙和芦苇两个码头每十五秒各报一次排队人数，取前三轮。月牙是八、六、一，芦苇是三、五、七。两条时间线合起来有六张纸。第三十秒最后值合计八；第十五秒合计十一。若告警约定为“这两个码头的最近值合计大于十”，第十五秒这轮应该触发。

抄表员在转运中把芦苇第二张的时刻从第十五秒改成了第十六秒。其余五张、所有纸上的数字都没变。你预测按最近二十秒各取最后一张，第十五秒会得到多少？月牙还是六，芦苇五那张要到下一秒才进入视野，只能取零秒那张三，相加是九。改变一秒，可能让一条规则错过这一轮。请在启动前把六、八、十一和九分别标清是样本数、最终值合计、原本的历史值合计还是出错后的历史值合计。

```python
from wharf import single, ask, hits, retry, check, moment, send, one
import json
import sys

binary, mode = sys.argv[1:3]
check(mode in ("all","drift"), "choose all or drift")
t = moment()
plan = {"moon":[(0,8),(15,6),(30,1)], "reed":[(0,3),(15,5),(30,7)]}
name = "ferry_queue"

def read(host):
    found = {}
    for row in hits(host, name + "[45s]", t+30):
        label = row["metric"]
        p = label["pier"]
        check(label == {"__name__":name, "pier":p} and p not in found, "identity")
        found[p] = sorted((ts-t, float(v)) for ts,v in row["values"])
    return found

with single(binary) as source:
    body = "".join(f'{name}{{pier="{p}"}} {v} {(t+offset)*1000}\n'
                   for p, rows in plan.items() for offset,v in rows)
    send(source, body)
    retry(lambda: read(source) == plan)
    status, payload = ask(source, "/api/v1/export",
                          {"match[]":name, "start":t-1, "end":t+31})
    check(status == 200 and payload, "export")

if mode == "drift":
    parts = [json.loads(s) for s in payload.splitlines()]
    for block in parts:
        if block["metric"]["pier"] == "reed":
            for i, stamp in enumerate(block["timestamps"]):
                if stamp == (t+15)*1000:
                    block["timestamps"][i] += 1000
    payload = "".join(json.dumps(b)+"\n" for b in parts).encode()

with single(binary) as target:
    check(read(target) == {}, "not empty")
    status, _ = ask(target, "/api/v1/import", body=payload.decode())
    check(status == 204, "load")
    expr = "sum(count_over_time(ferry_queue[45s]))"
    retry(lambda: sum(map(len, read(target).values())) == 6)
    count = one(target, expr, t+30)
    last = one(target, "sum(last_over_time(ferry_queue[45s]))", t+30)
    at15 = one(target, "sum(last_over_time(ferry_queue[20s]))", t+15)
    equal = read(target) == plan
    print("samples", count, "latest", last, "at15", at15)
    print("approve" if equal else "reject", read(target))
    check(count == 6 and last == 8, "rough checks")
    check(equal == (mode == "all") and at15 == (11 if equal else 9), "evidence")
```

另存上面的文件为 `cross.py`。这次使用单机程序，跑完一次会看到两次空间归还：先归还只负责生成原件的临时源库，再归还一个全新的目标库。`all` 保持转运材料不变，`drift` 表示只把其中一个观测时刻拨错一秒。

```powershell
py -3.12 -B -X utf8 cross.py .\single\victoria-metrics-windows-amd64-prod.exe all
py -3.12 -B -X utf8 cross.py .\single\victoria-metrics-windows-amd64-prod.exe drift
```

### 给验收员的四把尺

第一把尺量身份。`read` 把结果的标签和预先订好的指标名、码头这两个字段直接比，若码头重复或出现额外维度就报错。它比上一节的简单字典多了一步防护。一码头一序列是这里的业务约定，不是说实际监控只能有两个标签。正式迁移应从独立来源拿到应有的指标和标签清单，包括哪些值可以归一、哪些绝不能丢。

第二把尺量时间。源库先按 `plan` 中的六个独立点回查再导出，起止时间各稍微放宽一秒。`drift` 人为把芦苇那条毫秒时刻加上一千，而不是把五改成别的值。程序这里只搬运六个数，直接在内存持有完整材料。实际数百亿个点不能照这样装进一台工作站，必须按租户、指标、时间块限速搬运，标明分块边界在哪一侧包含，用独立清单核对跨界点、迟到和中断重试。

第三把尺量材料与端口是否合拍。第一次上船时自己拼出的指标文字走 `/api/v1/import/prometheus`。这次手里是一行一个对象的导出材料，对应的是 `/api/v1/import`。把文件后缀改成另一个名字不会自动变换里面的格式。目标库必须先查到空白。即便成功响应，本轮仍然要等待六个点可见，再比名单和每一对时刻、数值。`read(target) == plan` 表示两份完整记录相等，而不是同一批内容恰好有同样的平均数。

第四把尺量使用者的判断。`at15` 指在相对第十五秒对两处分别取最近二十秒最后一个样本再合计。窗口从负五秒之后到十五秒为止，所以零秒那张还在，十六秒那张不能提前拿来用。看这两次实测的关键输出：

```text
samples 6.0 latest 8.0 at15 11.0
approve {'moon': [(0, 8.0), (15, 6.0), (30, 1.0)], 'reed': [(0, 3.0), (15, 5.0), (30, 7.0)]}
samples 6.0 latest 8.0 at15 9.0
reject {'moon': [(0, 8.0), (15, 6.0), (30, 1.0)], 'reed': [(0, 3.0), (16, 5.0), (30, 7.0)]}
```

`approve` 代表这份小材料逐点一致，`reject` 代表拒收。两次脚本都应正常退出：第二次通过的是“能发现坏材料”这道试题，绝不是允许发布它。若拿去写交付流程，真正的迁移批准步骤应在 `equal` 不成立时返回失败并阻断流量切换，而不能把“反例测试符合预期”的退出码接到上线动作。把这两层含义写进交接说明，避免下一位同事复制检查器后把坏样本放行。

若遇 `identity`，比标签全集和指标名；若报 `load` 或仅能看见源库那次归还，先比导出格式、导入入口和临时库是否打开；若报 `evidence`，手工核对芦苇那条材料在十五还是十六秒。重新用 `all` 从头运行是本次修复试验，因为两套瞬时数据库都没有正式使用者。生产若已经混入坏数据，不应在原库上不断重复导入。先保留对应切片及版本证据，在清洁的隔离目标重建正确材料，再按批准流程切回。

### 如果这是真迁移，为什么仍不能关掉旧库

现在把试题中的六张纸换成一个持续进水的池子。上周一以前的历史已经搬过去，但昨天有一份离线数据刚补到源端，观测时间却写着上月十五日。迁移清单如果只写“上月已完成”就不会再看到它。需要把历史切片检查与当前增量追赶分开，记录**观测时间、实际到达时间、从什么时候起两边都有写入、最后一次按源清单核对到哪一块**。若上游拿不出到达时间或补传批次，就要安排覆盖最大可接受迟到范围的再对账，并明确超范围材料走什么通道，不能许诺补录绝无遗漏。

例如计划七月一日零点起让合规样本并行写两边，六月份另作历史迁移。一条观测于六月三十日二十三点五十九分、七月一日零点零五分才到的记录，不能因为两条链都以为对方负责就漏掉；也不能不核实就让历史批、重试批和实时批各写一份。先约定某个时刻由哪个渠道负责，并将可能交叠区域单独建清单：对象、时刻、值、来源版本逐项核对。若导出工具包含首尾两端，下段从上一段的终点再开始就可能重叠。检查分割点前一毫秒、恰好边界、后一毫秒，比只抽月中三张纸有用。

大规模重放还有另一条时间线。材料已经可查，屏幕可能仍显示上次计算的旧结果。基础实验关闭了查询结果缓存，故意避开这个变量。真实环境先固定租户、标签、时刻和表达式，比较源端原始点、目标端原始点、经过授权的避开查询缓存的小范围对照，以及仪表盘最后收到的数据。若原始记录已齐，只有缓存路径不同，才去排查查询结果缓存或上层代理。见[历史补录说明](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#backfilling)。全局清空可能让大量请求同时重新计算，应先评估负载、审批和回退，不能当查不到数据时的第一步。

最后的退路要写明：旧库是否仍持续接收、允许多久退回、哪些新数据已经只在新库、旧版本还能否读新格式、谁有权重新指向旧读路径。保留旧机但停止向它写了三天，切回去立刻缺三天，不能称为完整回滚。先把看板与规则的读取流量分小组切换，保留一条独立核验路径；写入切换后若要回退，先恢复接收能力、按差异清单补齐并复查，再按批准顺序换回。不能靠两边每时每刻轮流当权威来解决冲突。

## 标签实验：四十八个样本，怎么能算出三百一十二份待处理表

### 查的是剩下的表，还是每轮曾看见的表

渡口后勤部门有四个窗口，每十秒汇报一次手头还没处理完的表格数。为了让你能心算，我们设每个窗口第一轮都剩一份、第二轮都剩两份，依此类推，连续报十二轮。每轮纸上是**当时尚未处理的存量**，新纸不是本轮新接收的独立批次。到第十二轮，每窗口十二份，四个窗口一共四十八份。刚好也有十二乘四等于四十八张监控纸条。这两个四十八是巧合，含义不同。

一位同学想将来能追查“数字来自哪一轮表格”，于是给每轮加上新标签 `form="sheet0"`、`form="sheet1"`，一直加到 `sheet11`。另一位同学只留稳定的 `lane` 窗口号。两人做同样十二轮抄表。先想想这项改动会不会影响当前才十秒的图和回看两分钟的图，分别写下答案。

另存 `turn.py`，仍使用刚才的单机运行方式。本例输入只含四个窗口和十二轮，不要为了感受“规模”擅自在共享实例里造几十万条新序列。

```python
from wharf import ask, send, moment, check, single, hits, one, retry
import sys

mode = sys.argv[2]
check(mode in ("steady", "turn"), "choose steady or turn")
with single(sys.argv[1]) as base:
    t = moment()
    text = ""
    for r in range(12):
        for lane in "abcd":
            suffix = f',form="sheet{r}"' if mode == "turn" else ""
            text += f'sail_forms{{lane="{lane}"{suffix}}} {r+1} {(t+10*r)*1000}\n'
    send(base, text)
    def count():
        return sum(len(row["values"]) for row in hits(base,"sail_forms[2m]", t+110))
    retry(lambda: count() == 48)
    metrics = ask(base,"/metrics")[1].decode().splitlines()
    created = next(x for x in metrics if x.startswith("vm_new_timeseries_created_total "))
    print(created)
    wanted = [4,48,48,48] if mode == "steady" else [48,48,312,48]
    check(float(created.split()[1]) == wanted[0], "series")
    expressions = ["count(count_over_time(sail_forms[2m]))",
                   "sum(count_over_time(sail_forms[2m]))",
                   "sum(last_over_time(sail_forms[2m]))",
                   "sum(last_over_time(sail_forms[10s]))"]
    for q, expected in zip(expressions,wanted,strict=True):
        result = one(base,q,t+110)
        print(q,result)
        check(result == expected,q)
```

```powershell
py -3.12 -B -X utf8 turn.py .\single\victoria-metrics-windows-amd64-prod.exe steady
py -3.12 -B -X utf8 turn.py .\single\victoria-metrics-windows-amd64-prod.exe turn
```

### 四个表达式，沿着括号从里向外读

`steady` 表示身份稳定，`turn` 表示每一轮都换一批名字。脚本里的 `r` 从零到十一，所以起始时刻是零，最后一轮在第一百一十秒。求值时往回看两分钟，区间是负十秒之后到第一百一十秒，十二轮全入场。`vm_new_timeseries_created_total` 是服务自述中累计创建新时间序列的数量。我们这里每轮独占全新的进程和数据目录，第一种方式实际读到四，第二种四十八。它不是当前存活窗口数，也不是每个生产租户各自的表格数。

第一问，`count(count_over_time(sail_forms[2m]))`。内层给每条存在的序列数一数这段时间有几张，外层不管里面写了多少，只看有几条结果。稳定身份时，是四条分别写着十二；加编号后，是四十八条分别写着一。外层因此给出四和四十八。

第二问，把外层换成 `sum`，各条结果的数字现在都要加起来。四次十二与四十八次一都等于四十八。样本入口数据量没变，管理这些数据的不同名字却翻了十二倍。如果你只用每秒写了多少个样本作为预算，问题就被藏住了。

第三问，`sum(last_over_time(sail_forms[2m]))`。稳定身份时每条找到自己的最后一份十二，合计四十八。不断改名时，每条只出现过一次，那一次自然也是自己的最后一次。单个窗口一加到十二的和，首尾配对一加十二为十三，六组共七十八。四个窗口就是三百一十二。这里没有计算错，也没有数据库凭空生成额外纸条。你给了它四十八个互不相同的身份，却想问四个真实窗口现在还有多少表。

第四问，把同样表达式的窗口改成最近十秒。第一百秒落在左边界不含，只有第一百一十秒的四张，结果又全是四十八。若有人建议把所有面板都改成十秒，你会批准吗？假设甲窗口本轮迟到一秒，最近十秒可能少一项；若采集突然提前一秒，某些评估时刻又可能覆盖相邻两轮。把时间范围写得刚好不暴露故障，没解决身份与业务对象不一致的问题。

### 先判定哪种标签能丢，哪种不能动

我们允许这个例子里的 `form` 离开指标，因为同一窗口不同时刻的每次抄表本来就在描述同一份存量。需要追踪某一轮表格时，把具体标识放进有权限和保留约束的日志或业务记录，指标侧保留稳定窗口号、业务类别和必要范围。采集入口可以做标签重写，就是按规则保留、改写或丢弃字段。先拿隔离样本做新旧清单对照，验证单一时刻不会有本应独立的两条突然变成同一条，再小范围启用。

换一个相似名字，却不能这样删。甲窗口下面有两处独立受理台，同时报告各自剩余十份、十八份。若先抹掉 `desk` 这个受理台标识，再在相同时间写入，二十八份的业务总数会变成同一序列同一时刻的两个冲突值。你上一节才刚见过，启用同毫秒去重可能只留下十八。正确做法是保留可控的独立台号；或者在采集侧先验证两台都到、时刻一致、对象互不重叠，再明确加成二十八，输出一个名称和含义都清楚的新指标。删标签从来不是自动求和。

检查一个新字段时，我会让你填三项数字。固定观察窗里有多少不同身份，这是基数；每分钟冒出多少以前没出现的身份，这是创建速度；短时间内活跃身份是否稳定、老名字会不会迅速退出而被新名字顶替，这是更替情况。若只看某一分钟最多四个时刻同报的窗口，可能以为一切平稳；拉到一小时，每十秒四个全新编号，就是三百六十批共一千四百四十个名字。生产还要看实际组合是否都出现，不能把字段取值个数一相乘就断言库存恰好这么多。

若课堂报 `series`，看是否改变了表格标识或启动的并非全新库；报末行某个表达式不符，核对 `t+110`、`r+1`、两分钟与十秒。两个模式都按照一次性目录退出，无须手工清库。至此可以把四条表达式、两种模式的结果和那道“为什么不能删受理台”的反例一起放入你的标签变更评审表。

## 设计课：把渡口的试点放大，两本预算分开算

### 第一本，长久保存的库存

这节我们只做容量推演，所有性能和压缩数字都是题设，前面那几台小进程并没有跑过压力测试。二十四个码头，每处六个相互独立的设备，每台设备稳定报告三十条数值，每五秒一次。没有临时编号。应有的稳定序列数是二十四乘六乘三十，等于四千三百二十。每秒平均有八百六十四个样本。即便平均值很小，若所有设备在相同一秒一起上报，收件口还要能接住这一轮的四千三百二十个点，以及同时到达的其他工作。

按一天八万六千四百秒、一月先按三十天这个规划口径，一天七千四百六十四万九千六百点，三十天二十二亿三千九百四十八万八千点。请你用另一种方式复核：每条每天写一万七千二百八十点，乘四千三百二十再乘三十。算出的数量应该相同。一个从写入流量出发，一个从每条的采样日历出发，写错“每五秒”和“每秒五次”就很容易发现。

下一步才轮到字节。假设团队用代表性的稳定标签和正常合并负载测到，单份样本数据文件平均每点占二点四字节，**不含索引、队列和快照**。三十天一份约五十三点七五亿字节，两份约一百零七点五亿字节。这里按十进制，一个吉字节是十亿字节。若规划规定这部分资料至多占已有可用空间的百分之六十五，单算这部分反推总预算至少约十六点五四吉字节，算法是十点七五除以零点六五，不是再加百分之三十五。留出的部分是否够合并、重试、扩张，还得分别估算。不能把“留了三成多”当作各种风险已经量过的证明。

换个口径再考一次。如果测量时直接拿了两台存储的数据目录总增长，里面已经包含实际复制的两份，除以输入点数得到的就不是单份成本，再乘二会重复计算。如果一周测量恰遇到历史清理，磁盘净增长可能近似零，这也不能说明新样本不花空间。用相对独立的观察区间，区分写进多少、清掉多少、哪些文件是继承的，记录压缩、基数、更替速度、合并和增长分布，给出正常与压力两档。遇到一半仓库快满、全站平均还宽裕，看每仓的历史负担与热点，平均数不能替它们解围。

### 为什么磁盘得给“整理书柜”留地方

给四千多个名字建立查找顺序这件事要花空间。你问“只看月牙渡口甲窗口，最近一小时”，系统先利用索引缩小候选序列，再找对应时间范围的数据块；随后解码出需要的时刻和值，做窗口计算，最后才把结果交给大屏。指标名字和标签组合变化快，新增索引工作多，缓存也可能装不下近期会反复使用的条目。上面那个只有四十八个点的编号实验，已经让你看见这种额外工作从哪来。

另一个成本来自整理。在[存储结构说明](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#storage)中，先找 `partition`，它是按月份分的区域，再找 `part`，它是区域里一份具体的数据部分。新数据不断到来，后台会在这样的区域中把小份整理成更便于保存和读取的结构。整理过程中要读、写，也可能阶段性同时保有新旧文件。不能把最后一份空闲空间都卖给前台，更不能看到大量小文件就进数据目录自己搬走几批。

保留期同理。想把三个月改成七天，不只是把界面时间框缩窄。这会改变长期保留的资料，旧分区和旧数据部分会按相应过程被移除，不是每个点过了第七天整零点零一秒，磁盘立即按同一比例下降。更严重的是，事后把参数改回三个月并不会使已移走的历史复生。变更前先列复盘、模型训练、法定或合同保留要求，核验备份可恢复性，在隔离副本观察边界日期，再由负责方决定是否执行。

### 第二本，断连期间临时寄存和重新追上的能力

长久库存看的是目标库，网络临时断开看的是路上的东西。负责采集转送的 `vmagent` 可以把暂时发不走的材料放在本地队列。`-remoteWrite.url` 是要送到的远端，`-remoteWrite.tmpDataPath` 是本地积压材料的存放位置，`-remoteWrite.maxDiskUsagePerURL` 是按远端目标设置的磁盘使用限制。带有“临时”字眼，不代表放在一次重建就消失的目录没关系。若你承诺重启期间不丢积压，必须为这批材料设计相应持久性和剩余空间监控。

改用一组专门测得的队列口径，避免拿刚才存储压缩后的二点四字节直接套到网络上。假设两条线路分别通向两个独立目的地，正常要各发同一份。仅东线中断，每分钟本地会多三十六兆字节，持续四十五分钟。到恢复时东线积压一千六百二十兆字节。西线这段时间畅通，不能把东线的缺口均摊到两条线上，得看各自的等待量与最旧材料年龄。

恢复后的前十分钟，限速下东线每分钟共能送四十八兆字节，新数据仍每分钟三十六。清旧账的净速度只有十二，十分钟减去一百二十，还剩一千五百。解除限速后每分钟共能送八十六，减去三十六，净速度五十，正好再用三十分钟。恢复链路到追平一共四十分钟。若队列上限仅能装一千二百兆，先前“一千六百二十都在、四十分钟全部追平”的前提就不成立。按理想连续量差四百二十兆，实际丢失还取决于分块和真正观测到的队列行为。

看[采集端的磁盘队列说明](https://docs.victoriametrics.com/victoriametrics/vmagent/#on-disk-persistence)时特别留意，配置的每目标磁盘限额达到时会丢弃较旧材料以容纳新材料。`vmagent_remotewrite_pending_data_bytes` 反映等待发送的字节量，`vmagent_remotewrite_packets_dropped_total` 是观察被丢弃数据包的一处线索，不能把一个包等同于一条样本，也不能承诺这一个指标覆盖所有丢失途径。队列下降可能是成功转交，也可能是丢弃。再看远端接受、无效行、最旧时段实际回查以及来源对账，才知道发生了什么。

### 查询预算：最后只画一根线，也可能累得很

总公司大屏要求“看过去二十四小时，每五秒算一次所有正常营业码头的候船总量”。起点、终点都评估，整整一天的网格最多有一万七千二百八十一个位置。若先保留四千三百二十条完整序列再交给浏览器加总，假设每格都有值，就可能要处理七千四百六十五万三千九百二十个位置。即便服务端先完成加总，最后只回一根线，候选序列的查找、读取和窗口计算也不一定便宜。这个乘法是输出或中间规模的量级估计，不是声称内部会机械地对每个位置从磁盘读取一次。

给初学者一个可以带上值班桌的对照办法。同一份读权限、同一终点，先查一个已确认稳定的码头一刻钟，再只扩大时间范围，再只扩大码头数，最后把按明细输出改成服务端聚合。逐次记状态、返回大小、统计中的取回序列量、处理耗时、同时在排的请求、有关仓的读写压力。若仅扩大候选数就激增，检查标签选择、索引和新身份；若候选少、时间长就慢，查读取的点数、历史仓和窗口计算；若服务端很快、浏览器才慢，检查返回体积、面板转换与重复刷新。别用几条同时改变了窗口、标签和计算方式的曲线作单变量结论。

如果几十人都在开同一个月报，且业务只认每分钟的批准汇总，可以把经过核对的表达式定期算成新序列，这叫记录规则。它用额外的计算和存储，换取常用查询不用反复从最细数据重算。要保留规则版本、口径、缺席标记和需要的低层明细。若先把四个窗口之和记下来，后续就不能仅凭总数回答哪一个窗口先漏报。若先按分钟记平均数，也不能从六十个分钟平均恢复小时内那次三秒峰值。

面对恶意或误操作以外的大范围合法分析，也要有资源边界。交互查询、报警求值和历史导出可以分配不同的入口、并发及时间预算，为值班保留可预期的服务。即便拆成两组查询进程，若底下共用一批存储，海量回看仍然可能占满磁盘。控制端和实际工作处都要观察。先用代表性的材料验证并发和余量，再考虑提高单次取样与并发限制。把错误从“超出预算”换成整个平台内存不足，是更差的结果。

要查限制究竟拦了什么，从本版程序的帮助里找 `-search.maxSamplesPerQuery`，它约束单次查询能处理的原始样本数量，不是最终那根线画出来有多少个点。区别还可以举一个例子：原来十个仓各回一百条，每条取六十个读数，最终后台合成一条；改成只在网页上显示前五项，后端可能依旧完成了原有工作。真正减少范围需要把选择条件下推到查询，或用符合口径的预聚合结果。先保留原错误和请求范围，再换小窗口试，别靠猜数字重启服务。

### 身份和权限：谁可以看，谁有权决定看哪个码头

回想我们写给五十二、查询五十三得到空白。这个例子仅说明命名空间不同。生产要在入口先验明来者身份，再将经过批准的身份映射到指定的读或写路径。可对照 [vmauth 的路由说明](https://docs.victoriametrics.com/victoriametrics/vmauth/)，它可以按配置代理请求，`url_prefix` 是派往后端的路径前缀之一。身份校验、授权范围、网络访问和审计要配合落实；仅在看板上隐藏一个选择框，不会改变底层账户的能力。

课堂上让你设计一份验收矩阵。班组值班人只能读批准码头的运营汇总；设备采集身份只写自己的目标；恢复人员在有时限的审批内才能操作指定隔离恢复位置。分别做允许与拒绝的测试。用预先划给测试的两个隔离空间和合成标记，核实每个测试角色收到的范围、拒绝状态与审计记录，不需要接触任何真实其他部门的数据。还要确认服务内部端口没有被当成另一个无人管的公共入口。

管理与日常查询分离，传输启用经过核验的加密和证书检查，敏感配置走批准的密钥管理流程，导出物设置保留时间和访问限制。现场排错使用脱敏请求编号串联两端，不在日志和截图暴露口令、携带凭据的地址、旅客姓名或票号。临时配过权限的测试账户要按流程收回。哪怕数据只是排队人数，细至某个地点某一时刻也可能暴露运营节奏，不能由写查询的人擅自宣布可公开。

## 恢复课：什么时候可以说“已经恢复”

### 三张时间卡与一次错判

把要求写在白板：出现事故时最多允许损失十五分钟的数据，要求四十五分钟内恢复可用。这两个要求常叫 `RPO` 与 `RTO`。前者的英文是 Recovery Point Objective，恢复点目标，关心回到哪个时间位置；后者是 Recovery Time Objective，恢复时间目标，关心要等多久才能重新履行服务。它们是事先约定的目标，不是事故之后随意拿一个已经达到的数字改写标准。

纸上有三张卡：九点四十分故障开始；最新一次可验证恢复点是九点二十分；十点零五分查询进程能启动，十点二十八分才完成关键范围数据和告警验收。若没有任何其他补传材料，恢复点相隔二十分钟，比目标差五分钟。按服务恢复以验收为准计算，实际用时四十八分钟，比目标差三分钟。只说“服务二十五分钟就起来了”，少算了最关键的二十三分钟。

再加一张卡：上游保留了完整重放记录，最终把九点三十二分及以前的内容补齐。这会让本次可确认缺口缩小到八分钟以内，但若十点二十八分以后又为此花了十二分钟，完整恢复口径下总用时已经到一小时。两项目标需要分别报告。如果合同允许先恢复只读历史、稍后恢复实时告警，应当在演练前分开定义两个时间节点，不在事故结束后挑最快的一项宣布达标。

### 保存一份能真的拿回来用的材料

前面的 `cross.py` 只取一个指标的很小范围，校验了逻辑导入与导出。它不包括全站索引、所有租户、运行参数、规则、权限以及恢复所必需的关联信息。生产需要另一条经过演练的路径。快照可以先理解为在特定时点找到一套可供备份读取的数据视图；若只留在同一块盘，磁盘丢失就可能连视图也保不住。副本帮助持续读取，也可能同步接收同一份错误数据。二者都不能自然替代有历史版本和独立保管边界的备份。

按 [vmbackup 的集群备份说明](https://docs.victoriametrics.com/victoriametrics/vmbackup/#backups-for-victoriametrics-cluster)，每个存储节点都要有自己的备份位置，工具需要访问相应的数据目录。`-storageDataPath` 要和那一间仓的真实数据位置相符，`-snapshot.createURL` 用于请求创建供备份使用的快照，`-dst` 指向批准的备份目的位置。节点之间用不同子目录，保留节点清单、每份材料所覆盖的时刻与成功校验记录。不能把二十四个码头的数据只备份一个查询进程，也不能把各仓分别成功简单说成全站在同一瞬间完成原子冻结。

对照 [vmrestore 的恢复注意事项](https://docs.victoriametrics.com/victoriametrics/vmrestore/)，`-src` 标明恢复来源，目标数据目录会按备份内容重建，原有文件可能被替换，选择性恢复也不是在原库上追加几个月。本课的设计规定只允许写入确认空白、没有其他进程在用、位置与现网隔离的目标。先核对格式、版本、完整分区和权限，恢复完成后再让对应程序读取该目录。不要把单机的数据目录直接拿去当集群存储目录，或反过来照搬。

验收抽样要有意选择最容易出问题的地方：跨月边界、恢复点前后、历史单份与后来多份交接处、一个原本就在停业的码头、一段迟到的材料、一条明确为零和一条本来就没有报告的记录。再用独立清单比对数量、身份、时刻和值。恢复的规则和告警先在隔离通知端验证，避免回放历史发出正式通知。最后附上实际授权、耗时、数据缺口、未能恢复的配置和替代操作。这里讲的是可执行的演练设计，并没有声称我们刚才已经运行了全量备份工具或完成跨地域恢复。

### 需要升级时，先证明“少一台”是什么体验

把这次工作坊里的几份文件保留下来，它们是小型版本回归材料。升级前分别在旧、新环境按相同输入核对三十秒边界、非法行、同刻冲突、最小间隔、租户、部分响应、错秒迁移和标签变化。再选真实分布下的脱敏代表样本做容量验证。试验通过降低的是这几类已知倒退风险，不代表所有插件、下游看板和全部历史版本自动兼容。

官方[集群更新策略](https://docs.victoriametrics.com/victoriametrics/cluster-victoriametrics/#updating--reconfiguring-cluster-nodes)中，滚动方式的重要前提是每类岗位有冗余、单个退出后余下资源仍够用、混合版本与配置兼容。在满足条件的情况下，建议按存储、写入、查询的顺序，逐个平滑退出、更新、等待恢复后再继续。还要验证代理能把流量送到其他可用实例。本课集群只有一位收件员和一位查账员，显然没有资格直接套用“全程不中断”。

每一站要有退出条件。比如，升级后写入延迟越过约定红线、部分结果比例上升、可用磁盘余量不足以再离开一个节点、同样一张原始卡产生非预期告警变化，就暂停下一站。保留当前版本、参数和完成节点的记录。先确定能否按发行说明退回旧程序；若新格式不支持直接回退，在演练过的独立旧环境按备份和补传清单恢复，不能抱着“先试试看”的态度让旧程序接管唯一的新目录。

如果只有一套单机库，没有能即时接替服务的备用系统，可以明确申请维护时间，估算停机期间采集队列的空间和恢复追赶能力，设置替代观察渠道。停机窗口还要预留回退与验收时间。若约定的工作时间容不下这些步骤，就先设计并验证并行目标。业务允许计划内中断时，一次可预测、可恢复的维护有时比未经检验的伪无损切换更负责。

## 事故课堂：十九点零二分，大屏突然宣布“拥堵解除”

### 第一幕，先别看答案

这是一份基于上机现象编排的推演题，不是某家公司的事故通报。规则约定：营业中的二十四个码头合计超过二百四十，持续两分钟才进入拥堵告警；若数据不全，另报资料异常，不能用不全的数字自动宣布运营恢复。所有时间都用同一时区。今天十九点开始，告警中心只在一条新链路试运行，旧规则留在隔离观察位，不重复呼叫值班员。

| 时刻 | 收到的消息 |
| --- | --- |
| 18:58 | 二十四个码头合计三百，已连续四分钟超过阈值 |
| 19:00 | 存储维护窗口开始，某一台进程暂时退出 |
| 19:02 | 大屏显示一百九十三，自动摘要写着“拥堵解除”，前台仍说人没有明显变少 |
| 19:03 | 写入接口成功比例正常，浏览器收到查询成功，返回没有标记部分结果 |
| 19:04 | 一个独立值班样本显示未处理队列字节正在下降 |

请你先写出三个能同时解释其中几条信息的假设，每个再配一项可以推翻它的观察。比如，船恰好开走，现场队伍确实变短；采集端一批码头断线，新鲜度不足；查询端在维护期间漏取部分历史；迁移后规则选择了另一批标签或时间窗口。此刻哪一个能叫“已确认根因”？都不能。前台口述和事件时间相近只适合帮助排检查顺序。

第一份值班动作不依赖你已经找到原因。在授权内暂停用这份摘要自动关单、撤销调度或训练模型，标注本次总数待核，保留原有运营告警的人工复核通道。找现场按独立来源确认重点码头，同时固定事故前后的查询请求、租户、评估时刻、返回名单、规则版本、变更记录、时间同步与存储健康。若旧观察链与新链共用同一批存储，不把它当作完全独立的证人。

### 第二幕，给你三张新卡片

第一张是同一个固定评估时刻的两份名单。把总和拆掉，仍按原来时间窗和授权范围逐一取码头名。新路径有十四个，合计一百九十三；单独保留的源端交接表有二十四个。两边共同的十四个名字和数值逐一相同。缺的十个在原始表上合计一百零七，二者相加三百。现在你能反驳“所有码头完整上报，只有实际队伍在减少”这个单一解释，但还不能说缺在哪一层。

第二张是维护开始前就已写好的历史。把评估时刻固定在十八点五十八分，选择与当时一致的表达式和来源，排除看板缓存差异。存储全部在线时的归档回执有二十四个名字；维护期间再查同一时刻，新路径又缺同样十个。当前采集断线本身不能使早已写好的历史在回查时少掉同一批对象，排查重心移到历史可读性、路由和计算层。还应排查是否改过租户、查询权限、标签筛选、保留与错误清理。

第三张是配置时间线。旧材料所在期间只写一份。试运行查询端却提前启用了“按两份理解”的设置，维护中恰好一仓不可用。没有切换租户、标签和权限的记录，读路径使用的存储地址列表完整。用隔离的 `fleet.py claim` 可以重现“总数偏低、未标部分、请求严格也成功”这组特征。现在要向负责人申请在独立查询对照路径中使用与实际材料相符的复制声明，按同一个历史时刻和真实权限复核，不直接把生产系统当课堂重演。

### 第三幕，什么证据使你改变决定

若对照路径正确声明单份，在少仓时标为部分、严格请求拒绝，缺仓恢复后名单、逐点数字和总数都与事前回执一致，证据就支持“查询端假设与历史副本事实不符，维护使缺口暴露”。根因里还有执行层失误：自动摘要只消费一个总量，没有独立的对象到齐和资料新鲜度检查。不要因为修改了一个参数就忘记这个放大因素。若存储恢复后还少同一批，就回到原始写入、租户、路由和过滤，不能强行套用课堂结论。

修复次序是先撤回不可信的自动结论，恢复已授权的完整读路径，由维护负责人恢复必要存储并核验状态；随后按不同历史段的实际复制情况修正读取策略，必要时保持保守判定、隔离不满足预期的历史，再为独立缺口安排经过核验的补传。看到队列下降不能越过这几步。还要核查下降期间的成功发送、拒绝、丢包和那十个对象的历史。若发现只是恢复了读取而非缺写，盲目重发会给自己再制造一次五张纸的事故。

### 把 AIOps 从“会概括”教到“知道什么不能下结论”

AIOps 是将数据分析和自动化用于运维判断。让自动摘要在本题打印一百九十三不是难点，让它知道这只是十四个码头的可见合计才是。给它的输入至少要包括：应到名单及其生效时段、实际到达名单、每个对象的观测时间、汇总采用的规则版本、查询状态、是否出现部分标记、缺变更证据的地方。当前台说“正常”而来源不齐，输出应该是“覆盖十四比二十四，缺十个，尚不能判断整体是否恢复”，并附上下一步只读核验任务。

真实的数据还要先判定哪些码头应该营业。明天十二点有一个临时停业，不能简单写死二十四。取当时有效的排班与停业单，明确已停业、省略上报、上报零和设备故障的不同语义。若只看总行数，有一个营业码头消失、另一个被重复归入，数量可能刚好不变。比名单还不够时，要比每个对象对应的有效范围、最新点年龄和重复身份。

在规则端，可用 [vmalert](https://docs.victoriametrics.com/victoriametrics/vmalert/) 定期向数据源求值，区分组内计算间隔、`eval_delay` 评估延后量、表达式中的回看窗、`for` 条件持续时间。比如每三十秒问一次、按二十秒前的观测时刻计算、回看一分钟、要求连续两分钟成立，是四件事。把持续时间加长不会补齐资料；把评估往过去挪可以容忍一部分正常迟到，却使通知更晚，仍需测量到达分布和能容忍的业务延迟。规则得到符合通知条件的状态，通知分组、静默以及是否成功送达人，还需另查后面的通知系统。

先用模拟输入分别考正常拥堵、真实恢复、名单缺席、旧点、查询直接失败、错误完整标志六个分支。检查是否把资料异常与业务状态分开，确认通知到达指定的试验接收者；恢复动作按约定连续多个完整且新鲜的评估周期再放开。只有一轮变绿、或试验通知已经发出，都不足以证明业务恢复。事件结束后记录哪个判断由谁批准，若恢复过早如何重开事件，若重复通知如何保留同一次事故的连续性。

模型训练也有一个容易忽视的坑。月牙十五秒那条卡如果到第十六秒才送达，事后数据库按观测时间补齐了它。你今天回放第十五秒，模型看似能及时作答，实际当时不可能拿到这张卡。训练集除了事件发生时刻，还应尽量记录材料何时真的可供决策。按当时可知的数据模拟，区分实时预警质量与事后复盘质量；把缺口、补传和版本切换作为质量特征或评估分层。未经核验的“拥堵解除”不要悄悄进入下一批训练标签，否则系统会越来越擅长复述上一次误判。

## 面试答辩：从一张闸机纸条追到一份可签字的事故报告

### 第一轮：为什么要用 VictoriaMetrics，现有监控留着不行吗

**30 秒回答。** 我先看要解决的是哪种问题。如果本地采集和短期查询已满足可靠性与留存，就先把当前系统管好。多个渡口需要统一回看、容量和保留边界不同，才评估把监控样本集中保存到 VictoriaMetrics。它按指标名和标签组织时间序列，能做窗口与跨序列查询；采集、求值、通知和事实对账仍有各自的负责人。决定迁移时我会提供读写容量和语义差异的证据，不拿接口看起来相似当验收。

**3 分钟展开。** 我会先把一条样本的旅程讲给面试官听。校准过的设备给出观测时刻和排队人数，采集程序连同稳定标签送往远端；受控入口确认身份与目的地，单机或集群接收写入。存储通过名字和标签建立查找关系，压缩和整理数据，按保留策略管理历史。查询端取给定时段的材料交给看板、规则和复盘。各环节成功含义不同，导入成功可能仍有坏行，查询成功也可能取不齐。

我会先拿七张纸验证关键规则。相同三十秒窗口，原样本取值、增长量、按后缀函数计算和旧系统外推，可能给出不同结论。再拿尖峰、迟到、断连和单仓退出做回放，逐项比较覆盖、历史时标、告警时刻与恢复。架构看负载、故障域、权限和人手，保留旧读路径与可核对的回补手段。这次我能提供的是独立环境实测和设计推演。如果没有带过真实跨地域迁移，我会把这条边界放在结果旁边，不以课堂指标承诺生产规模。

**追问：如果采集、查询、告警也要换，你会一夜全切吗？** 不会仅因同属一个项目就同时改。先核对现有采集输出和目标存储，只有一项改变，差异好定位；再让新旧规则在相同输入下并行比较，测试通知不打扰正式值班。最后分批切读和通知，记录谁拥有权威判断及回退条件。若版本确实不允许混用，就准备完整并行目标和批准的转换窗口。

### 第二轮：为什么七个半不是错数，五个却可能不合业务

**参考答案。** 先复述问题要的是哪种量。第三十秒计数十一，第六十秒十八，完整约定下边界差是七。只看窗口内四十到六十秒的十三和十八，差为五。本题旧系统按可见二十秒增长五向边界估到三十秒，给出七点五。小数在估计语义下没有矛盾，整数也不保证契合真实需求。若业务按边界验票，我选有对账能力的计数或事件；看一段时间平均强度，允许解释清晰的速率；报警则要回放阈值附近是否改变动作。

**追问：我把七点五四舍五入不就行了吗？** 四舍五入只改变表达，未观察到的变化仍是估的。将第三十秒的十一改成十三，七点五不变而边界差成五，反例仍成立。若阈值是超过六，第二组会给出相反决定。更不能因为指标写着“人次”就把每秒的零点二五四舍五入成零。

**继续追问：真实闸机重启了呢？** 保留每台设备独立时间线，核实采样前后、重启标记和计数器约定，先在单台上做考虑归零的计算再聚合。若重启前最后一次采样以后仍有人通过，这一小段可能不可恢复；若误把瞬时人数当计数器，正常减少还会被误判成重置。讲清可估计部分和未知部分，比背“函数自动处理”更有价值。

### 第三轮：增长量先加总再算会不会更快

**参考答案。** 举一个只看相邻两次观测的反例，先撇开窗口外推。甲机从一百重启后变三，乙机从十变一百二十。如果甲的重启确实归零，按可见变化算甲至少新增三，乙新增一百一十，合计一百一十三。先加总却是从一百一十到一百二十三，只增加十三。乙机的增长把甲机的归零掩盖了，整体仍然是上升的。问“先加是否更快”之前得先问是否算同一件事。

**追问：那先算再加就永远安全？** 也不一定。若两个采集器在观察同一台闸机，两个速率都是实打实从同一批人算出的，再相加就重复。先确认设备与采集副本的关系，统一时间口径，排查合法的多采集身份，再按业务对象计算。若某台机器只有一个点或采集时刻非常稀疏，单台结果也可能没有足够证据，要显式标识覆盖不足。

### 第四轮：大屏没有高峰，你怎么证明问题在存储还是显示层

**参考答案。** 把一次异常锁定到源设备、标签全集、时区和窄时间窗。先对照来源的第三秒是否真有九十、默认导出和原始窗口能否查到，再把范围查询按网格和显式峰值各算一遍。原始有九十、分段峰也有、普通网格只见七，说明展示问题落在取值方式上；原始路径也只有七，要继续查入口、序列身份、取错租户、存储去重和保留。不能从“图没画”跨过中间步骤直指硬盘丢数。

**追问：给图加更多点能解决吗？** 有时能让已有材料更容易看见，但若查询表达式和时刻仍不覆盖，或点在导入前已被过滤，增加显示点数救不了它。还要评估浏览器和后端成本。若业务要知道有没有出现过某个峰，明确写峰值窗口并安排覆盖，另给最近状态一栏，不要让同一根线同时假装回答两件事。

### 第五轮：导入任务全是成功请求，你还会质疑它吗

**参考答案。** 我会先问是哪一种协议，成功表示哪个阶段。这里的 Prometheus 文本流导入即便某行数值是单词，客户端仍然收到二百零四。隔离实验里发现接受两行、无效一行，甲丙可读、乙缺席。生产应该建立发送侧的批次账、入口的接收与拒绝账、固定时刻的读回账，跨进程重启和正常可见延迟核对，不能拿一个成功比例代替三套证据。

**追问：能做到严格只写一次吗？** 不能靠在客户端多试几次就给出承诺。应先定义重复判断的身份、观测时间和有效版本，保留受控来源与重放记录，区分同批重复、同刻冲突和必要订正。整批重送在课堂会出现五个点，单看各通道最近值总和又都是二十。若业务需要有版本的最终事实，应由专门的权威台账确认版本，再形成指标视图。时序去重可能帮助合并采集副本，不是任意业务操作的事务保证。

### 第六轮：用户说查得慢，我给查询进程加一倍资源可以吗

**参考答案。** 先问慢在等待、读取、计算、传输还是前台。保留同租户同一终点的一条代表请求，记录标签选择、回看区间、步长、返回体、取回序列量、排队和存储读压力；逐次只缩一样，再对比同时有多少人在查询。若瓶颈是某个历史仓或宽泛标签扫描，单加查询进程可能把更多并发送去拥挤的仓。若瓶颈在表达式计算且仓库有余量，增加查询能力才有依据。

**追问：已经给每人限了并发，为什么规则还变慢？** 每个人一条，几十个人仍有几十条；一条长时间高基数查询与一条小范围查询也不是同价。看所有入口合计、同一时间的记录规则和历史导出，给关键规则独立预算和小而稳定的表达式，对复杂分析做错峰、预聚合和范围限制。再观察关键规则的准点评估、结果完整性和交互延迟，不能只把错误率压下去。

### 第七轮：两个采集副本，同样的数据就一定只存一次吗

**参考答案。** 先看是否同一个逻辑对象、同一组标签。两个副本若各带一个不同且保留的副本标签，数据库看到的是两个身份。若标签相同但采样时间错开三百毫秒，一毫秒的去重档也不一定将其放入同一段。若盲目调成十秒，又可能丢掉第三秒真正的尖峰。要从采集周期、时钟偏差、合法加报、目标精度来选择参数，确认查询端和存储端的有效策略。

**追问：一个副本十秒一次，另一个十五秒一次，选哪一个？** 我不会先给一个全局数字。先确定是否应该让两个来源观测同一批对象，能否统一周期与标签；不同精度的数据是否应分流到不同策略。拿两边实际时间戳做并排样本清单，测取值冲突、峰、空洞和计数变化。若一条策略不能同时满足，就保留可区分的来源并在明确的业务规则下选用，而不是追求去重率越高越好。

### 第八轮：单仓维护时严格查询返回成功，为什么还要停自动化

**参考答案。** 严格查询能拒绝的是查询端**认定**为部分的答复。若历史只写了一份，查账员却按已有两份判断，失去一间仓仍可能报完整。我的独立课上，一轮从三百降到一百九十三，严格模式依旧成功，逐个比对才发现少十个码头。反过来，若两份历史都在，少一间仓也可能仍读全。应核对时间段内写入倍数、实际副本证据、可用仓、对象名单与新鲜度，再决定动作。

**追问：我只要求总数，名单有必要吗？** 送你一个不同于上题的反例。实际甲十乙十合计二十，错误路径把甲的两个副本各取十、漏掉乙，合计仍为二十。即使合计正巧一致，材料并不能支持继续按地点调度。若业务允许近似全局趋势，也必须标明覆盖与误差边界，不能拿近似图自动结束局部事故。

### 第九轮：架构设计，二十四个码头明年翻倍，你选单机还是集群

**参考答案。** 先按题设从八百六十四点每秒推到一千七百二十八，再看同时上报高峰、保留天数、独立租户、代表查询、月末导出和最长能接受的中断。这个平均量本身不足以证明要上集群。若独立单机的写入、关键查询、恢复目标都通过实测，团队人手有限，可优先保持较简单的部署，另规划独立容灾和备份。若确实需要原生租户空间、各岗位独立伸缩，或单机故障域、容量和恢复时间不能满足，再比较集群带来的收益和运维成本。

**追问：老板不同意单机故障风险，直接上两台存储？** 先把“风险”写成可测要求。已有样本少一台可读、新样本仍有两份、采集持续不中断、整个机房离线、误删除可以退回去，是五个问题。两台存储不等于两份，已有两份也不等于掉一台还能维持两份，只有存储冗余还留着写入或查询单点。逐项画故障域和副本位置，估算少一台时的净吞吐，再做隔离演练，成本和保留的风险一起交给决策人。

### 第十轮：磁盘在涨，哪些数据能先删

**参考答案。** 我不会从“删哪一批”开始。先找增长发生在目标库、采集队列、索引、合并临时占用、保留中的快照还是其他文件；估算按最近持续增长多久触及安全余量，是否某仓先到临界。优先考虑受控限流异常来源、暂停低优先级重放、恢复远端接收、扩展容量，保住关键写入和维护空间。涉及删除和缩短保留周期，必须确认责任人、保留义务、备份可用性以及回退方案。

**追问：新仓加好了，为什么旧仓磁盘不降？** 新的投递分布不会自动把这几个月的历史搬离旧仓。看新写入的分布变化、旧仓历史量、保留周期与整理进度，决定等待滚动淘汰、按授权迁移历史，还是临时扩旧仓。不能因为新仓能查到今天的样本就把旧仓从查询路径摘掉。验收时选扩容前、变更时刻、扩容后三组数据，逐个核对。

### 第十一轮：恢复演练做完了，你向谁交什么证据

**参考答案。** 给业务方的是事故起点、恢复到的最近可信时刻、何时恢复约定服务、哪些码头哪些天仍有缺口，以及可以继续执行的工作。给平台侧的是节点和备份版本清单、隔离恢复记录、跨月及故障前后抽样、每个报警的回放差异和容量消耗。给审核人的是授权、使用的目标边界、谁核对以及什么时候收回临时权限。三份内容可以互相对上，不在公开材料暴露内部位置与秘密。

**追问：备份作业全部成功，还需要反复演练吗？** 需要。备份能写往目标，不保证到时能取回，旧版本和当前恢复程序也可能有差异。集合里的每份文件成功，不等于每个节点都被列入备份，更不保证恢复历史、重新追赶和业务验收能在时限内同时完成。演练中要故意放入一份缺仓清单或错秒副本，让验收方证明能拦截，再用正确材料拿到通过证据。

### 第十二轮：要把这套数据喂给异常检测，你从哪一步开始

**参考答案。** 我先定义判断动作、决策时刻和不允许误判的场景。拥堵预警以营业名单为分母，分别记录设备年龄、缺席、部分返回、规则版本和计划内维护。先用固定阈值与同一时段历史做基线，按时间留出将来的一段检验。特征仅取当时已经可见的记录，区分计划内停业和故障，避免把事后补齐的历史拿去冒充当时可见。报告误报、漏报、提前量、无法判定比例和现场处理负担，不能只看一项模型分数。

**追问：模型给了九成把握说是网络问题，允许自动处理吗？** 分数还不是因果证据。先看源端采集、积压、接收拒绝、独立网络健康和存储可读性，列出能否定网络假设的观察。当少仓也能制造相同的总数下降时，不能拿模型判断直接更改网络配置。可自动进行已授权的只读补证和生成待核查记录。任何会影响真实流量的动作都要有独立触发条件、批准、影响范围、停止条件与回滚。

## 毕业题：十七没有变，调度单为什么仍不能签

### 先盖住答案，换一班船独自值一次班

这艘船只停三个码头：雨渡 `rain`、雪渡 `snow`、晴渡 `sun`。每十秒报一次候船人数，必须三处当轮都到、时标正确，才能签字。当前业务约定若合计超过十五，需要通知调度员复核；资料不合格就通知数据责任人，并在排查期间保留人工观察。以下三份材料均是课堂假数据，互不混合。第一张是现场确认过的权威表。

| 码头 | 零秒 | 第十秒 |
| --- | ---: | ---: |
| 雨渡 | 2 | 8 |
| 雪渡 | 5 | 6 |
| 晴渡 | 9 | 3 |

第二张把晴渡第十秒那一条误写为风渡 `wind`，时刻和值不动，晴渡零秒那一条仍有。第三张恢复所有地点名字，只把雨渡第十秒的八记录为第十一秒的八。这是有意修改**记录的观测时刻**，不等同于正常网络传输晚到一秒。我们会在所有纸条都可见之后，回查固定时刻。

第一问，分别预测三张表在第十秒、第十二秒执行 `sum(last_over_time(boat_line[10s]))` 的数字。哪几张表会让只看合计的程序误签？把每个区间的左右边界和能留下的地点名字都写出来。

第二问，提出两种能造成总数误导的原因，设计一道检查，同时识别替换地点和挪动时标。限制是不能使用“新结果必须恰好等于十七”当唯一条件。指出为什么仅按两秒后的结果补发第十秒的调度指令也不严谨。写出拒绝、回到权威表、重新核对条件和何时允许签字。

第三问，新增约定：风渡从下一轮起正式代替晴渡，队伍从旧登船点转到新登船点，零到十秒的历史不能被重命名。你会在哪里保存生效时间？怎样保证一次换牌不会被同时认作漏报、重复和真正的拥堵？为这条变化写一项应通过和一项应拒绝的测试。

### 参考实现：取证的窗口和业务计算的窗口分开

独立尝试后再对照下面的 `final.py`。它用四种模式从清洁环境分别建立正确、错名、错秒和按原件重建四份独立材料。`repair` 只表示放弃争议副本、按可信原件重建并校验；没有在一个已经写错的库上原地覆盖。这里可从练习题的权威表取数据，现实场景没有权威来源就必须保留未知。

```python
from wharf import single, send, check, moment, hits, retry, one
import sys

mode = sys.argv[2]
check(mode in ("ok", "wrong", "late", "repair"), "choose case")
t = moment()
plan = {"rain":[(0,2),(10,8)], "snow":[(0,5),(10,6)], "sun":[(0,9),(10,3)]}
cards = {p: list(rows) for p, rows in plan.items()}
if mode == "wrong":
    cards["wind"] = [cards["sun"].pop()]
if mode == "late":
    cards["rain"][1] = (11,8)

with single(sys.argv[1]) as base:
    raw = "".join(f'boat_line{{pier="{p}"}} {value} {(t+sec)*1000}\n'
                  for p, rows in cards.items() for sec, value in rows)
    send(base,raw)

    def roster():
        got = {}
        for row in hits(base, "boat_line[20s]", t+12):
            labels = row["metric"]
            pier = labels["pier"]
            check(labels == {"__name__":"boat_line","pier":pier}
                  and pier not in got, "duplicate or extra label")
            got[pier] = sorted((ts-t,float(v)) for ts,v in row["values"])
        return got

    retry(lambda: sum(map(len, roster().values())) == 6)
    at10 = one(base,"sum(last_over_time(boat_line[10s]))", t+10)
    at12 = one(base,"sum(last_over_time(boat_line[10s]))", t+12)
    got = roster()
    changes = sorted(k for k in set(got)|set(plan) if got.get(k) != plan.get(k))
    print(mode, at10, at12, changes)
    print("hold" if changes else "accept")
    check(at10 == (9 if mode == "late" else 17) and at12 == 17, "totals")
    check(changes == {"ok":[], "wrong":["sun","wind"],
                      "late":["rain"], "repair":[]}[mode], "cards")
```

```powershell
py -3.12 -B -X utf8 final.py .\single\victoria-metrics-windows-amd64-prod.exe ok
py -3.12 -B -X utf8 final.py .\single\victoria-metrics-windows-amd64-prod.exe wrong
py -3.12 -B -X utf8 final.py .\single\victoria-metrics-windows-amd64-prod.exe late
py -3.12 -B -X utf8 final.py .\single\victoria-metrics-windows-amd64-prod.exe repair
```

实测去掉开关进程的提示，关键判卷记录如下。`accept` 表示这份材料通过此次样本判断，仅送到后续复核；`hold` 表示暂缓，后面不能据此授权调度。

```text
ok 17.0 17.0 []
accept
wrong 17.0 17.0 ['sun', 'wind']
hold
late 9.0 17.0 ['rain']
hold
repair 17.0 17.0 []
accept
```

第十秒用的是零秒之后至第十秒，零秒那轮全部不计。正确表留下雨八、雪六、晴三，合计十七。错名表留下雨八、雪六、风三，也是十七。错秒表只能看到雪六、晴三，合计九，雨渡早先的二正好被排除。第十二秒窗口从第二秒以后到十二秒，雨渡错在十一秒那张也能拿到了，因此三份合计都为十七。若只看后来一轮，连时标问题都会隐藏起来。

取证用 `boat_line[20s]` 在第十二秒回顾，区间能同时包含零秒、十秒和那个误写的十一秒。`set(got)|set(plan)` 是把实得与应有的名字都列入待核对清单，不能只遍历有记录的一边。逐名比较包括每个时刻和数值，所以晴渡少一张、风渡多一张都会报出；雨渡虽然地点名没错，时标改了也会报出。脚本还要求没有额外身份字段和重复码头，防止查回后被字典合并成假正常。若有六张之外的数量变化，本题会等到预算用完报错，需回看原始对象清单，不能把这个错误当作合格。

实际处置先拦自动签字，再核实来源。错名先比映射版本和源点的有效码头号，错秒先比原始时间、采集端时钟、导入单位和转运记录。若事实是观测发生在第十秒、传输到第十一秒而原时标未动，事后历史查询可能是十七，实时当时却未必拿得到。补发历史通知要考虑事件是否仍有效、是否已有人工处理、重复动作的后果以及谁能批准。后来那一个十七不能单独证明当时有权调度。

### 换牌变式与自己的评分卡

我会把营业清单保存在带有效起止时刻和审批版本的独立登记中。比如第零、十秒应为雨雪晴，第二十秒起变成雨雪风。把轮次与生效时间对齐：晴渡在十秒合法，风渡在二十秒合法，前后两轮各有三张且不重复，是应该通过的例子。十秒已经用风渡代替晴渡，或二十秒两个名字同时报同一批人，却被直接相加，都是应拒绝的例子。若现场确有短时两个独立队伍，需要业务另给交接期定义和独立清单，不能靠技术人员猜测能否合并。

评分时给自己四关，每关都要有作品。第一关不看答案手算七、五、七点五和毕业题两轮结果，混淆边界就重做“只动第三十秒那张卡”。第二关从空目录跑通一次原始输入和一次反例，拿出错误发生在哪一层的证据，只有屏幕截图就回去对照“三套回执”。第三关画出收件、存储、查账、规则与通知之间的数据路径，用自己的话解释为什么错误的复制声明能骗过严格请求，卡住就重做“三张真实回执”。第四关给出一次变更的预算、灰度范围、拒绝条件、恢复点与回退负责人，并把换牌变式的两个测试交给同伴盲评。

收课时，先确认每次程序均退出，临时目录已经按脚本约定收回。只保留你需要的练习源文件、校验卡和脱敏记录。若要回收下载和解压的程序，先在文件管理器确认是本次新建的 `ferry-room` 内、逐项核对名字，按个人练习机规定处理，不批量清理现有监控目录。对无法复现或未获准实操的部分，交手算过程、预期观察和待验证项，别把书上输出当作自己的机器回执。

可提交到 GitHub 的作品包括通用的 `wharf.py`、各次小题脚本与旧系统考卷、一页采样和查询边界图、一份两边测试结果有差异的迁移评审、一张拒绝错名错秒的判卷记录、一次有反证的事故复盘和附上来源边界的容量计算。只使用合成样本，去掉本机路径、账号、真实租户、内部地址、凭据、原始日志与数据目录。标明哪些是实际跑过的单机与同机集群、哪些只是生产方案推演。能独立重建、拦截坏材料并说清尚未验证的地方，才是这门课最值得带去交流的证据。真实环境下的编码、网络、多团队变更与故障沟通，还需要在允许的场地继续练。
