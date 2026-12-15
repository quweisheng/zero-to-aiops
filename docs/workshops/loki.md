## 实战工作坊：旧书修复室交来十一张记录，值班台为什么只找回八张

### 接过一册散页，先别动搜索框

一所学校在做旧书数字化。北室、南室各放一台扫描设备。每扫完一面，就把得到的图像交给一个程序，让它生成可访问的页面。今天我们不碰古书，也不处理任何真实图片，只研究这个程序留下的工作记录。一面可能需要重新处理，一份纸面工作也可能留下多行字。你是第一次值班的技术员，师傅把昨天的交接纸压在你的键盘底下。

> 北室交来七张记录，南室四张。平台上能搜到最后一张。小程分两次导出，共取回八张。小纪说发现五张服务器错误，提醒大家准备重扫。两人都说自己的程序没有报错。

你先告诉我，最值得先问哪一句。我想问小程：“你是怎么决定第二次从哪里开始取的？”然后问小纪：“你的五张究竟满足什么条件？能把编号一一报给我吗？”至于需不需要重扫，先得由负责交付的人核对实际成品。把三种问题混在一起，我们很容易在诊断日志系统的时候，反过来给扫描室制造重复工作。

今天用同一册有意做坏的散页，分别站在产生日志、读入、写入、查询、告警和值班决策的六个位置。你在每一处都留下一张可以与上一处对照的清单。做完你能回答：少了几张、最后一次看全是在什么位置、下一步怎样证明、现在可以下什么结论、哪件事还不能通知同事去做。

### 发给每个人一张原始清单

请在纸上画下表。时刻是这一轮实验起点过去的秒数，同一秒的几条记录在题里故意写成完全一样的时刻，连更细的时间位都相同。编号首字母表示来源，北室用 `n`，南室用 `s`。编号是课堂核对用的工作记录编号，不是原书的页码，更不是可靠交付凭证。

| 编号 | 时刻 | 交付接口回报的状态码 | 此次耗时，单位毫秒 |
| --- | ---: | --- | --- |
| n1 | 0 | 200 | 10 |
| n2 | 10 | 504 | 25 |
| n3 | 10 | 201 | 35 |
| n4 | 10 | 500 | 50 |
| n5 | 11 | 单词 timeout | 100 |
| n6 | 12 | 没有这个字段 | 40 |
| n7 | 13 | 503 | 单词 slow |
| s1 | 10 | 201 | 60 |
| s2 | 12 | 503 | 45 |
| s3 | 20 | 200 | 90 |
| s4 | 21 | 正文破损，读不出表格 | 正文破损，读不出表格 |

状态码是交付接口把处理结果归类给调用方看的一个数字。这里按课堂合同，二百和二百零一归为接口成功回复，五百到五百九十九归为服务端错误回复。`timeout` 表示这一条用了“超时”的文字，`slow` 是“慢”，两者不是数字。少了字段、填了文字、整张纸破了是三种不同问题。我不允许你为填满表格就把它们都写成零。一个毫秒是千分之一秒。

现在请你把十一张纸按时间排成一列，把相同时间的摞起来。做三道不用电脑的题。第一，只拿最早两张，再拿走严格晚于这两张里最晚时刻的所有纸，共几张？第二，真正写着五百到五百九十九的编号有哪些？第三，有几张能提供数字耗时，所有这些数字加起来多少？先自己做，特别留意北室第七张。

第一题，第一张只能是北一。第二张来自第十秒那一摞，这摞一共有四张。你只拿走一张就跳到它们之后，漏了另外三张。第十秒之后有六张，一共拿到八张。第二题有北二、北四、北七、南二四张。第三题只有北七和南四给不出数字耗时，另九张相加是四百五十五毫秒。北七不能用于这项耗时计算，却必须计入上一题。**同一张记录，对一个问题有效，对另一个问题未必有效。**

### 学完这门课能交什么，哪些地方还得另练

第一遍只做刚才的手算和下面的两份离线程序。你会分清一条事件、文件里的一行、查询返回的一条结果。第二遍在个人电脑新目录装一份固定版本的 Loki，用它自己的日志查询语言 `LogQL` 实际核对每一步，不需要已开通的云账号，也不依赖图形界面。第三遍把实验里的错误做成值班题，判断是否影响用户，再做一份换过输入的毕业作业。

一句话说，Loki 帮我们按来源和时间找到一批日志，再在选中的材料上找内容、解析字段、计算指标。它不会替我们验证一本书是否已修好，也不会替业务把漏页补上。我们自己用的核对表有完整真值，因为老师在入库前就知道所有输入。真实现场往往没有这份便利，找不齐材料时要交本次能覆盖的范围和缺口。

上面的官方知识地图适合查组件名字。这里另给一条查证路线。想知道为什么不把每张纸的编号挂在柜子外，看[标签组合数量](https://grafana.com/docs/loki/latest/get-started/labels/cardinality/)。想知道一张记录可以夹带什么，看[结构化元数据](https://grafana.com/docs/loki/latest/get-started/labels/structured-metadata/)。想知道请求发给谁、时间怎么写、结果怎么拆，看[服务接口说明](https://grafana.com/docs/loki/latest/reference/loki-http-api/)。查表达式先看[取日志](https://grafana.com/docs/loki/latest/query/log_queries/)，再看[把日志变成数字](https://grafana.com/docs/loki/latest/query/metric_queries/)，两者对错误的处理不是简单换个返回外壳。

## 还没到 Loki 之前：把一摞纸读完整

### 一行不一定是一件事

假定北室发生一次处理异常。程序先写下事件开头，下一行写原因，再下一行写在哪一步。南室这时也在出问题。两室的传送带各自有先后，汇到桌面却可以交错。如果你只留一张“上一行在说什么”的纸，北室补充的原因就可能跑到南室去。若每看见一次错误字样就记一件故障，原因里的再次提及又会让计数变大。

这一小节不启动任何服务。准备普通用户可写的新学习目录，例如 `bindery-lab`。用文本编辑器在这个目录新建文件，保存为 `UTF-8` 编码，留意扩展名是 `.py`，末尾没有多余的 `.txt`。在这个目录打开 PowerShell，命令逐行执行。实跑用的是 Windows 上的 Python 三点十二点十六，练习只用标准库。若还不会确认目录与解释器，可先看[实验起步](../experiment-start.md)中建立目录和运行脚本的部分。

```powershell
Get-Location
py -3.12 --version
py -3.12 -B -X utf8 -c "import sys; print(sys.version.split()[0], __debug__)"
```

第一条显示当前位置，最后一条应显示解释器版本和 `True`。若电脑没装 `py` 启动器，请用已经核对过的解释器完整路径替换 `py -3.12`。`-B` 让脚本不另外保存字节码缓存，`-X utf8` 选择统一的文本编码方式。后面代码里的 `assert` 是“这项不符合预期就停”，不要用会跳过检查的优化模式运行。

先约定玩具格式。每个事件第一行以 `BEGIN ` 开头，接编号和说明；附加行必须缩进两个空格；任何找不到主人的附加行单独登记。真实日志不必长这样，新的事件也不一定都有可信分隔符。我们用这个小合同教你确认界线，不能把它当成现成的通用异常栈解析器。

如果启动器提示没找到对应版本，先看 `py list`（旧式启动器用 `py -0p`）。有些独立安装的解释器不会出现在列表里。你若能从自己的安装记录确认路径，在 PowerShell 输入 `& 'D:\学习工具\Python312\python.exe' --version`，把示例地址换成实际位置。确认是 3.12 后，下文命令如 `& 'D:\学习工具\Python312\python.exe' -B -X utf8 gather.py` 就能直接调用它。`&` 的意思是把后面引号包住的路径当程序来启动。第一份文件还没保存，先别运行最后这条。

保存 `gather.py`。先读开头的带子，把每条原因的主人写下来，想想两种分配办法得到的事件总数是否一定不同。

```python
belt = [
    ("N", "  before first"),
    ("N", "BEGIN n2 ERROR export"),
    ("S", "BEGIN s2 ERROR store"),
    ("N", "  ERROR missing glyph"),
    ("S", "  retry later"),
    ("N", "BEGIN n3 OK"),
    ("S", "BEGIN s3 OK"),
]

def assemble(lines, shared):
    open_cards = {}
    saved, rejects = [], []
    for desk, text in lines:
        slot = "*" if shared else desk
        if text.startswith("BEGIN "):
            if slot in open_cards:
                saved.append(open_cards.pop(slot))
            _, key, note = text.split(" ", 2)
            open_cards[slot] = [key, note]
        elif text.startswith("  ") and slot in open_cards:
            open_cards[slot].append(text.strip())
        else:
            rejects.append((desk, text))
    saved.extend(open_cards.values())
    return sorted(saved), rejects

if __name__ == "__main__":
    for shared in [True, False]:
        events, left = assemble(belt, shared)
        print(shared, len(events), len(left), events)
        assert len(events) == 4 and left == [("N", "  before first")]
        by_id = {k:parts for k,*parts in events}
        owner, = [k for k,v in by_id.items() if "ERROR missing glyph" in v]
        print("owner", owner)
        assert owner == ("s2" if shared else "n2")
    print("raw", sum("ERROR" in text for _,text in belt),
          "events", sum(row[1].startswith("ERROR") for row in events))
```

```powershell
py -3.12 -B -X utf8 gather.py
```

下文说运行某个文件，都用这条命令换掉末尾文件名。每份脚本都要在同一个目录，已经保存的辅助文件不要搬走。若终端一闪就不见了，回到当前目录的命令行里执行，别靠双击文件看结果。

第一组开关是 `True`，两室共用一格。你会看到 `owner s2`，意思是“缺少字形”被算到了南二名下。第二组是 `False`，两格各管各的，得到 `owner n2`。两次都是四件事、一条落单的附加说明。你现在能指出哪一份验收写得太粗了吗？只看行数和有没有报错，两种写法都能交差。能抓住问题的是那条具体原因究竟跟着谁。

把 `open_cards` 看成桌上的活页夹，来一个新开头才把本格的上一件封口。带子走完，剩下夹子里的东西还得交出去。试着在副本中注释掉 `saved.extend(open_cards.values())`，别动别处。结果连第一轮四件事的检查也过不了。现实里的带子永远在走，不会每天给你一次整齐的结尾。采集程序需要决定最长等多久、最多合几行、超长怎样处理。等待太久，最后那一件迟迟看不见；等得太短，慢慢写出的异常又可能被切碎。用一条跨越等待时长的合成异常检查，比只发三条同时到达的正常日志更有用。

最后一行 `raw 3 events 2` 的意思是，直接查找含错误字样的物理行有三行，按本题的开头定义异常事件只有两件。再往前一步，同一次下游中断也可能让两个房间都报错。两件异常是不是同一个事故，得拿发生时段、依赖关系和实际影响再核查。这里已经有三种不能互换的计数单位了。

### 读到第几个字节就算交付了吗

每张新纸放进一个不断增长的文件。采集程序像一位抄写员，记下“上次抄到了第几个字节”。这个位置叫偏移量。字节是文件站在电脑一边的计量单位，未必等于人眼看到的字数。文件太大时，管理员会把旧册换个名字，在原来的名字下开一本新册，这叫轮转。一张写着“今天的册子，抄到第十格”的书签，究竟该插在哪本里？

先看两本内存小册。`old` 里是两张已读的纸和一张刚写完的纸。`new` 里有三张新纸，书名与旧册先前的名字一样。题中直到最后都保留旧册，两个来源代号也已知道，省掉现场识别新旧文件的困难。把这份 `ribbon.py` 跑起来，不写任何真实日志文件。

```python
from io import BytesIO

prefix = "甲1\n乙2\n"
old = (prefix + "丙3\n").encode("utf-8")
new = "丁4\n戊5\n己6\n".encode("utf-8")
mark = len(prefix.encode("utf-8"))

def copy(data, offset):
    with BytesIO(data) as fp:
        fp.seek(offset)
        return fp.read().decode("utf-8").splitlines()

print("characters, bytes", len(prefix), mark)
print("reuse name", copy(new, mark))
print("track generation", copy(old, mark) + copy(new, 0))
assert copy(new, mark) == ["己6"]
assert copy(old, mark) + copy(new, 0) == ["丙3", "丁4", "戊5", "己6"]
try:
    copy(old, len(prefix))
except UnicodeDecodeError:
    print("middle of a character")
else:
    raise AssertionError("expected a broken boundary")
```

`encode` 是按指定编码把字变成字节，`decode` 是再读成文字。这里汉字各占三个字节，后面的编号和换行各占一个字节。前两张纸含换行共六个字符，实占十个字节；`seek` 从文件开头移动这么多字节。误用六作为位置，就停在“乙”的几个字节中间，严格解码会报错。若在编辑器中手建同样内容，换行可能占两个字节，文件开头也可能多出编码标记，所以实验直接生成字节，免得拿另一份文件的长度解释这份结果。

第一种抄法在新册也跳过十个字节，只抄到了己六。旧册尾部的丙三、新册开头的丁四和戊五都丢在身后。第二种抄法跟着旧册读完尾巴，再从新册的零开始抄，四张全在。换成先拷贝再把原件截短的轮转方式，拷贝与截短之间的新写入还有自己的竞争窗口。旧册如果根本没保存下来，本题第二种抄法的前提也就消失了。不能把这个模型当成某一版采集器一定能救回丢行的承诺。

如果换成 Grafana 的采集程序 Alloy，请翻开[文件来源组件](https://grafana.com/docs/alloy/latest/reference/components/loki/loki.source.file/)的 `positions` 说明。“位置记录”保存的是读取进度。持久目录变了、组件标识变了、发现目标消失又回来，都值得核查。位置损坏时从头重读可能重复，从末尾开始可能漏掉。值班员要先记下已读到哪段、接收方最远能查到哪段、原文件还能保留多久，再选处理方式；不要一上来清掉位置记录。

再看[日志处理组件](https://grafana.com/docs/alloy/latest/reference/components/loki/loki.process/)里的 `stage.multiline`。`firstline` 指出首行长什么样，`max_wait_time` 管等待，`max_lines` 限每个块的行数。我们的模型还额外要求附加行缩进；组件识别非首行的规则要按官方说明和实际输入另验。对照时最好寄三封测试信：正常单行、一组间隔很久的多行、一组比上限多一行的多行。分别记录源文件行数、接收事件数、首尾两行的归属。

还有一个顺序问题。你读完一行、把它放进待发送的篮子、把位置记到磁盘、把篮子交出去、对面回复，这五件事不是一件事。假如先记进度，只有内存的篮子随后丢失，重启后可能跳过尚未送达的那行。假如对面收到了，回复却没回来，重发又可能重复。具体组件怎样排这些步骤要看版本和配置；仅凭进度前进，不能推断对面已经获得完整的十一行。这两份离线程序跑完就退出，没有后台任务。保留正常版，故意注释过的版本恢复那一行再跑一次。

## 基础实验：给这册书建一个只在本机开放的库

### 先搭好可撤走的工作台

下面的实操使用一份单进程的 Loki，只放合成的课堂数据。请在允许本地运行测试程序的个人实验环境做，使用没有其他人共用的账号和电脑。别用正式库、带真实数据的目录、云端地址或生产机器。这里关闭了多租户模式，也没有做外层登录控制，哪怕只在回环地址监听，本机其他进程也可能访问。无法满足隔离条件时，只读代码并完成纸上推演，不必为跟课修改单位策略。

在刚才的目录继续。使用 Windows 的六十四位英特尔或兼容处理器版本。到 [Loki 3.7.11 发布页](https://github.com/grafana/loki/releases/tag/v3.7.11)找 `loki-windows-amd64.exe.zip` 和该次发布的校验清单，下载到新目录，将压缩包本地命名为 `loki3711.zip`。这份固定版本用来复现下面的解析和响应，不表示它是当前生产推荐版本。其他平台先看[本地安装指南](https://grafana.com/docs/loki/latest/setup/install/local/)，切勿拿本课的文件指纹去核另一种包。

```powershell
Get-Location
Get-FileHash -Algorithm SHA256 -LiteralPath .\loki3711.zip
```

`SHA256` 是给文件内容算指纹的算法。课堂这份压缩包算出的是下面这一串，比较时字母大小写不影响。请同官方清单中**同名压缩包**对应的值也比对，来源不明或不一致就停，不通过改名、跳过检查或关闭防护继续。校验能发现拿错文件等问题，不等于独立证明发布者的全部供应链可信。

```text
25614f6ac51ffc596a699a77a37ebf6a814587565ea23eb2d4c49e3b7a71efbb
```

确认当前学习目录没有 `lab` 和 `loki-lab-data` 两个同名目录。若有，请另选一个新目录重新开始，不覆盖也不合用。第一条把压缩包展开到 `lab`，第二条只让里面的程序报告版本；`&` 是 PowerShell 调用程序的写法。

```powershell
Expand-Archive -LiteralPath .\loki3711.zip -DestinationPath .\lab
& .\lab\loki-windows-amd64.exe -version
```

看到 `3.7.11`，再对照本次实跑的修订号 `56f8c86a`。版本或平台不符，回头核对下载项。后续所有相对路径都从包含 `lab` 的学习目录算起，不从程序所在的子目录算。若终端报找不到文件，先看所在目录和解压后实际的文件名。

### 配置第一遍只看哪里进、哪里存、谁能看

在学习目录新建 `loki-course.yaml`。这是按缩进划分层级的配置文本。冒号左边是字段名，右边是值，没有紧跟值的字段往下看缩进更深的一组。用空格，不要把每行排平。下面的目录都是课堂专用，相对路径开头的点表示当前目录。

```yaml
auth_enabled: false

analytics:
  reporting_enabled: false

limits_config:
  allow_structured_metadata: true

server:
  http_listen_address: 127.0.0.1
  http_listen_port: 37113
  grpc_listen_port: 37114
  log_level: warn
  grpc_listen_address: 127.0.0.1

common:
  instance_addr: 127.0.0.1
  path_prefix: ./loki-lab-data
  storage:
    filesystem:
      chunks_directory: ./loki-lab-data/chunks
      rules_directory: ./loki-lab-data/rules
  replication_factor: 1
  ring:
    kvstore:
      store: inmemory

schema_config:
  configs:
    - from: 2024-01-01
      store: tsdb
      object_store: filesystem
      schema: v13
      index:
        prefix: index_
        period: 24h

ingester:
  wal:
    dir: ./loki-lab-data/wal
```

先用手指沿着配置走。`server` 下有两扇门。`http` 这一扇让脚本用网页请求的方式检查、写入和查询。`grpc` 是组件间调用所用的另一种通信接口。它们的监听地址都写成代表这台电脑自己的 `127.0.0.1`，端口号不同。`instance_addr` 也明确写本机，告诉组件登记自己的位置。只改这一处不等于限制两扇门在哪里监听。日志等级 `warn` 让这个程序主要报告警告及以上级别的信息，别因为屏幕安静就断定没有在工作。

`analytics.reporting_enabled` 关闭本次实验不需要的使用情况上报。`auth_enabled: false` 在这份配置中让请求按单一租户处理。租户可以理解为隔开不同团队资料的逻辑柜子；把柜子合成一个，不会获得登录保护。`limits_config.allow_structured_metadata` 允许随一条记录附送一小份有名字的说明，后面要用它标识破损的那一张。这些说明照样可能被读到，不能放秘密。

`common` 是共用的设置。`path_prefix` 给本地数据定一个根位置，`filesystem` 表示用文件系统放东西，`chunks_directory` 是存日志块的地方，`rules_directory` 是本地规则存放位置。`ring` 维护哪些实例参与工作，`kvstore` 是保存这份协调信息的键值存储，`inmemory` 表示这部分只记在进程内存里，不是说所有日志都只在内存。`replication_factor: 1` 让这份单机实验只要求一份副本，机器坏了没有另一台接替。

`schema_config` 规定按哪套格式存取哪段时间的数据。`from` 是该段开始使用的日期，不是从这天开始自动抓日志。这里选了早于实验的日期，`store: tsdb` 使用按时间组织的索引方案，`schema: v13` 是存储格式版本，支持本课的结构化元数据。`index.prefix` 给索引命名，`period: 24h` 规定索引分段周期是一天。它既不表示日志只能保留二十四小时，也不限制查询必须从零点开始。

`ingester` 是接住新数据并组织成块的组件。`wal` 全称 Write-Ahead Log，预写日志，给恢复近期写入留一份本地记录，`dir` 指明目录。它和今天要查询的扫描业务日志用途不同。前者服务于组件自身的恢复，后者才是你在查询框里要找的内容。单机硬盘连同这个目录一起损坏，预写日志也无法在别处凭空还原一份。想看这些开关在另一版本的位置，要回到[配置参考](https://grafana.com/docs/loki/latest/configure/)按版本核对。

### 分两个窗口，启动失败时先认出哪一步没过

第一个窗口用于检查和启动。先逐行运行：

```powershell
& .\lab\loki-windows-amd64.exe '-config.file=loki-course.yaml' '-verify-config'
$LASTEXITCODE
```

只有退出码为零才继续。这里连带等号的完整参数用了单引号，防止命令解释器把含点的参数拆错。若出现 `flag provided but not defined: -config`，先确认命令确实把 `-config.file=...` 整体递过去，再查配置。若指出某一行的字段未找到，先查缩进和实际版本。检查正常时程序会退出，还没有人在接收请求。接着检查两个端口有没有其他程序占用，再启动。若抛出 `port busy` 就停，不要去关闭占着端口的程序或试用它的接口。

```powershell
$used = Get-NetTCPConnection -ErrorAction Stop | Where-Object { $_.LocalPort -in 37113,37114 }
if ($used) { throw 'port busy' }
& .\lab\loki-windows-amd64.exe '-config.file=loki-course.yaml'
```

前两行检查本机是否已经使用这两个端口，暂时占用也先等一等。不要只筛选名为 Listen 的行，也不要把权限不足、查询失败当作无人占用。分行执行，哪行报错就停在哪行。最后一行去掉了只校验的参数，会留在前台。若立刻回到提示符，先看上面的报错；程序初始化需要一点时间，不要再开一个同样的进程。

第二个窗口也切到刚才的学习目录。用程序的完整位置认出自己刚开的那一个，再让系统列出它在哪里监听。记下这次的进程号，关机时用得上。若无法查明归属，回第一个窗口用 `Ctrl+C` 停下自己的实验，先解决环境问题。

```powershell
$labExe = (Resolve-Path .\lab\loki-windows-amd64.exe).Path
$mine = Get-Process -Name loki-windows-amd64 | Where-Object { $_.Path -eq $labExe }
if ($mine.Count -ne 1) { throw 'not located' }
$mine.Id
Get-NetTCPConnection -OwningProcess $mine.Id | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, State
```

看 `LocalAddress` 和 `LocalPort` 这两列。按自己的进程号找两个约定端口，核对本地地址都是回环地址。不要把远端一列的 `0.0.0.0:0` 读成本地的监听地址。一般能看到状态 `Listen` 的监听行，另有状态 `Established` 的组件内部已建立连接，后者的临时端口不表示又多开了一个入口。若系统像本次实跑一样有些状态显示空白，不要只用状态过滤，结合进程号、两个端口的本地绑定、启动配置和第一窗口日志交叉确认；空白本身不能证明已就绪。若出现非预期的监听地址，或仍无法确认归属，在第一个窗口停下。

```powershell
curl.exe --noproxy "*" -i -sS --max-time 5 http://127.0.0.1:37113/ready
```

`curl.exe` 是发请求的命令行程序。这次不用代理，连同状态行和响应头一起看，不显示进度条但保留错误，最多等五秒。连接不上，要回看进程、端口和是否仍在初始化。能看见 `503` 且正文说 `Ingester not ready`，说明这次至少已有程序回复，但接收组件尚未完成就绪等待。稍后再查，本次从上面的文字过渡到了 `200 OK` 和正文 `ready`。本次启动时短暂出现过 `empty ring`，意思是当时成员表还是空的。若随后就绪且读写验证通过，保留这条时间线；若持续出现，优先核对成员登记地址、通信与副本配置。若几分钟后仍未就绪，把原始响应和启动日志里的第一处异常对起来，检查目录可写性、配置和本机内部通信，先别向它批量发送。`200` 也还没证明一张纸真的能够交进去再取出来。

以下小实验都在第二个窗口运行，第一窗口保持前台。中途离开时用 `Ctrl+C` 结束第一窗口的进程，再看该进程已退出。下次继续，可在同一学习目录按启动检查重新开始，不用重复解压或自行修改保存的数据。

### 第一笔存取：先取回十一枚标记，再去研究正文

`pages.py` 是后面共用的小工具，先保存。读代码先找 `book` 这一段，它把清单分进两个信封。`north` 表示北室，`south` 表示南室。每个信封外面统一写程序 `bindery` 和实验环境 `lab`，再标来源 `zone`。每张纸写成三格：时间、正文、夹条。夹条里的 `sheet` 是可以单独辨出的记录标记。请先猜破损纸能否原样写入。

```python
from urllib.parse import urlencode
from urllib.request import build_opener, ProxyHandler, Request
from urllib.error import HTTPError
import json
import time

root = "http://127.0.0.1:37113"
local = build_opener(ProxyHandler({}))

def ready():
    with local.open(root + "/ready", timeout=3) as resp:
        assert resp.read().strip() == b"ready"
    with local.open(root + "/loki/api/v1/status/buildinfo", timeout=3) as resp:
        assert json.load(resp)["version"] == "3.7.11"

def write(streams):
    payload = json.dumps({"streams":streams},ensure_ascii=False).encode()
    with local.open(Request(root+"/loki/api/v1/push",data=payload,
                    headers={"Content-Type":"application/json"}),timeout=6) as resp:
        assert resp.status == 204

def fetch(expr, start, end, count=50, order="forward", detail=False):
    params = {"query":expr,"start":start,"end":end,"limit":count,"direction":order}
    req = Request(root+"/loki/api/v1/query_range?"+urlencode(params))
    if detail:
        req.add_header("X-Loki-Response-Encoding-Flags","categorize-labels")
    with local.open(req,timeout=6) as resp:
        data = json.load(resp)["data"]
    assert data["resultType"] == "streams"
    return [(stream["stream"],row) for stream in data["result"] for row in stream["values"]]

def point(expr, at):
    params = {"query":expr,"time":at}
    with local.open(root+"/loki/api/v1/query?"+urlencode(params),timeout=6) as resp:
        data = json.load(resp)["data"]
    return data["result"]

def group(zone, lines):
    return {"stream":{"app":"bindery","env":"lab","zone":zone},"values":lines}

def book():
    start = (int(time.time())-50)*10**9
    marker = str(time.time_ns())
    specs = [
        ("north",0,"n1",200,10), ("north",10,"n2",504,25),
        ("north",10,"n3",201,35), ("north",10,"n4",500,50),
        ("north",11,"n5","timeout",100), ("north",12,"n6",None,40),
        ("north",13,"n7",503,"slow"), ("south",10,"s1",201,60),
        ("south",12,"s2",503,45), ("south",20,"s3",200,90)]
    groups = {"north":[], "south":[]}
    for zone, t, page, code, ms in specs:
        obj = dict(batch=marker, page=page, zone="body", ms=ms)
        if code is not None:
            obj["code"]=code
        line = json.dumps(obj, separators=(",",":"))
        groups[zone].append([str(start+t*10**9),line, {"sheet":"leaf-"+page}])
    groups["south"].append([str(start+21*10**9), "torn "+marker, {"sheet":"leaf-s4"}])
    write([group(k,v) for k,v in groups.items()])
    selector = '{app="bindery",env="lab"} |= "'+marker+'"'
    return selector, start, start+22*10**9

def ids(found):
    return sorted(tags["sheet"].removeprefix("leaf-") for tags, _ in found)

if __name__ == "__main__":
    ready()
    sel, a, b = book()
    rows = fetch(sel, a, b)
    print(sel, a, b)
    print(len(rows), ids(rows))
    print(next(r for r in rows if r[0]["sheet"] == "leaf-s4"))
    assert ids(rows) == "n1 n2 n3 n4 n5 n6 n7 s1 s2 s3 s4".split()
    assert all(a <= int(v[0]) < b for _,v in rows)
```

启动 `pages.py`，看到一串很长的数字不要紧，先找三样东西。第一行是可在同一轮里复用的查询条件与起止时刻。第二行应该写着十一和每一个编号，没有缺项和重复。第三行应该能认出 `leaf-s4` 以及 `torn` 开头的残破正文。

师傅问，南四明明不是有效的对象文本，为什么外面没有拒收？想象快递公司要求你交一只封好、写明地址的信封，并不要求里面每张手稿都合乎文法。外层是发给写入接口的 JSON，即一种用字段名和值表达结构的文本格式。`json.dumps` 把整个信封组装成符合格式的请求。第二格是一个字符串，可以装一段恰巧也符合这种格式的正文，也可以装几个散字。外层结构坏了与内层解析失败，发生在完全不同的位置。

### 把助手拆成几个能自己检查的动作

从程序入口往上找。`ready` 先查就绪，再向 `status/buildinfo` 核实版本。`ProxyHandler({})` 禁用这个小工具的代理，不修改系统的代理设置。`timeout` 是给网络操作设的超时秒数，不表示“只要等这几秒就一定看得到日志”。开头失败时看最后一行异常和失败的函数，连不上、就绪返回暂不可用、版本不等是三种不同的事。

`book` 把实验起点放在本机当前整秒往前五十秒，这样最晚一行也在过去。十的九次方表示一秒有十亿纳秒。这里用整数秒乘这个数，再用整数计算每张纸的细刻度。写入接口的 JSON 时间写成纳秒**字符串**。不要把它转成小数秒往返再转回，也不要把十九位整数交给只有有限整数精度的浮点数去保存。后面的实验故意在相差一纳秒的地方划线，哪怕只舍错几位也会变题。

`marker` 是本轮临时记号，来自另一处时间读数。十张好纸放在 `batch`，一张坏纸直接带在末尾。它既不是日志发生的时刻，也不是跨机器的唯一编号方案。我们在一台电脑上顺序做小实验，拿整串记号在正文里找本轮所有纸；不把每一轮的长串数字建成新柜子。每次调用 `book()` 都会**新写十一条**，查询同一批只需保存它返回的三个值，不要为每一个对照条件重新调用。

`write` 向 `push` 地址提交新信封，`Content-Type` 表示请求正文用的格式。正常返回 `204`，意思是这次成功响应不另带一份内容。程序用断言核对它。若是 `400`，找请求外层结构、时间和标签是否合法；若是 `429`，先停发查被限制的对象和原因。若是超时，处理结果可能未知，先用当轮记号核对，别拿一批又一批新记号掩盖第一轮。要排查发送中断，可在 `book` 中紧挨着 `write` 之前打印 `marker, start`，这样就算没顺利返回也握有查询线索。

`fetch` 访问 `query_range`，表示按指定区间查一段日志。`urlencode` 负责把双引号、空格等字符安全地装进网址参数，不要手工删除查询条件里的引号。`start` 和 `end` 给出边界，`limit` 是最多拿多少条，`direction` 控制优先拿早的还是晚的。这里明确使用 `forward`，先找早的；不是“把响应的所有分组按同一条时间线铺好”。`detail` 开关等一会儿用。

`resultType` 告诉我们拿回的是哪种材料。这里检查它是 `streams`，即按一组属性归拢的日志结果。外层 `result` 里有多组，每组的 `values` 可以有很多条。辅助函数做了两层循环，给每一条都配上它所在组的属性，再合成一张清单。`ids` 从默认响应里的 `sheet` 取编号，去前缀再排序，保留重复。把清单换成只留不同值的集合，遇到重复寄达就可能看不出来。

最后的 `point` 暂时没用，它向 `query` 提交一个求值时刻，等到算数字再上场。整套辅助工具故意少了生产客户端应有的鉴权、流控、持久队列和故障恢复。只面向你刚才核对过的本地测试进程。若已看到十一张，先做一个只有几行的小查询，把纸本与响应建立联系。

## 谁在柜子上，谁在纸里：第一次读懂 LogQL

### 三个同名的来源

在默认响应中，明明写入时只给柜子挂了程序、环境、房间三项，怎么会看到 `sheet` 甚至 `service_name`？我们不能凭默认结果上的属性个数判断当初有几个索引标签。拿北四做次解剖。保存 `layers.py`。先读 `tail`，猜一猜正文的 `zone` 明明写了 `body`，为什么柜子上的值仍然是北室。

```python
from pages import ready, book, fetch, ids

ready()
sel, a, b = book()
tail = ' | json | page="n4"'
plain, = fetch(sel+tail, a, b)
detail, = fetch(sel+tail, a, b, detail=True)
print("plain", plain)
print("detail", detail)
tags, value = detail
notes = value[2]
assert tags["zone"] == "north"
assert notes["structuredMetadata"]["sheet"] == "leaf-n4"
assert notes["parsed"]["zone_extracted"] == "body"
assert len(plain[1]) == 2 and plain[0]["zone_extracted"] == "body"

for expr, want in [
    (' | sheet="leaf-n4"', 1),
    (' | page="n4"', 0),
    (' | json | zone="body"', 0),
    (' | json | zone_extracted="body"', 10),
    (' | json | zone="north" | page="n4"', 1),
]:
    picked = ids(fetch(sel+expr, a, b))
    print(expr, picked)
    assert len(picked) == want
```

运行时，先看以 `plain` 和 `detail` 开头的两行，再看五次筛选。把北四的三个来源圈出来，尤其注意写入时的第三格与查询结果的第三格并非完全同一种结构。

第一层是信封外面的**流标签**。大括号 `{app="bindery",env="lab"}` 是流选择器，说的是先从这个租户里拿程序和环境相符的柜子。这两个条件用逗号连起来，要同时符合。`zone` 也是流标签，没写进这次选择器就让两个房间都参加。本次服务还给信封自动补出了服务名 `service_name="bindery"`。换实际环境，先看服务发现和自动补标签的设置，不要认定所有库都会有这项值。

第二层是每条附带的**结构化元数据**。它没有为这批纸再造十一组索引标签，而是和记录一起保存。`sheet` 可以在管道里按名字筛，不写 `| json` 也能取到北四。注意这次筛选并非直接拿 `sheet` 当普通流选择器使用。实验收到的这一类里还有系统检测的级别 `detected_level`，值 `unknown` 表示未能确定。这是服务给的额外信息，不是扫描员亲自写下的等级。

第三层是查询时自己**解析出来的字段**。正文里有 `"page":"n4"` 不等于开箱就有个叫 `page` 的属性。`| json` 才把格式正确的正文拆开。解析前筛页号为空，解析后才有北四。由于正文也叫区位 `zone`，和原标签冲突，本例解析产生了带 `_extracted` 后缀的名字来区分。去掉后缀查 `zone="body"` 一个也没有；查带后缀的得到十张。南四破了，不能从这份正文提取该值。这个后缀规则与重复键、嵌套字段展开的事情不能混为一谈，具体看[解析器说明](https://grafana.com/docs/loki/latest/query/log_queries/)。

如果两边都可改，源头把业务区位叫 `paper_zone`，把采集房间叫 `scanner_room`，下游就不用靠后缀猜意思。暂时不能改，先把原始行、带来源分类的结果和旧查询留在测试中，改完验证两个值分别去了哪里。在分组报表里把房间误换成正文的固定值，会让两个房间的性能突然看起来一模一样，这种问题通常不会抛异常。

`detail=True` 请求增加了一个响应编码选项 `categorize-labels`，要求把这些名字分类。本课固定版本的结果中，第一层留在组上，后两层分别在单条第三格中的 `structuredMetadata` 和 `parsed`。默认结果把它们都摊在属性中，单条只有头两格。因此 `ids` 是按默认结果写的，不要把详细结果也直接喂给它。若对接另一版本或代理时多出一格、少掉一格，先核对请求头是否送达、返回实际结构和客户端解析逻辑，不能按索引硬拆后悄悄丢掉附加值。

### 从“包含几个字”到“字段属于哪个范围”

现在轮到小纪的五张服务器错误。我们用一组故障注入把他的思路走一遍。第一道是 `|=`，只问正文有没有连续出现指定文字。第二道 `| json` 要把正文读成字段。第三道 `| code >= 500` 才要求把读出来的回复码当数字比较。**问有没有这段文字、能不能拆成字段、这个字段能不能转成数、这个数在不在合同范围，是四个问题。**

保存 `separate.py`。这里故意保留错误查询作证据。`__error__` 是管道阶段给出错记录加的特殊标记；`!=""` 表示有非空错误，`=""` 留下没有非空错误的记录。`=~` 用正则表达式匹配标签值，这里规定恰好三位，第一位是指定数字，余下两位都是零至九。对还没学过正则的同学，把 `5[0-9]{2}` 读成“一个五，后面紧跟两位数字”。花括号里的二是前一组要出现的次数，在这个**标签匹配**里匹配整个值。

```python
from pages import ready, book, fetch, ids

ready()
sel, a, b = book()
clean = ' | json | __error__=""'

def see(extra, wanted):
    got = fetch(sel + extra, a, b)
    print(extra, ids(got), sorted(t["__error__"] for t,_ in got if t.get("__error__")))
    assert ids(got) == wanted.split()
    return ids(got)

see(' | json | code >= 500', "n2 n4 n5 n7 s2")
see(' | json | code >= 500 | __error__!=""', "n5")
see(clean+' | code >= 500 | __error__="" | code < 600 | __error__=""',
    "n2 n4 n7 s2")
sets = [
    see(' | json | __error__!=""', "s4"),
    see(clean+' | code=""', "n6"),
    see(clean+' | code!="" | code!~"[0-9]{3}"', "n5"),
    see(clean+' | code=~"2[0-9]{2}"', "n1 n3 s1 s3"),
    see(clean+' | code=~"5[0-9]{2}"', "n2 n4 n7 s2")
]
assert sorted(sum(sets, [])) == ids(fetch(sel, a, b))
```

请先看第一行的五张和第二行被挑出来的那一张。两条结果放一起，已经足够质疑“有五次服务器错误”的口头交接。

北五正文的格式没坏，`code` 里却装着文字。第一条查询得到的 `LabelFilterErr` 表示按标签值过滤时没能按所需类型转换。日志查询会把出问题的记录带着错误标记交给你检查。程序的第一步等同于把“确实满足条件”和“比较时发生错误”一起交给了小纪。用结果长度直接报数，他就多报了一张。南四的 `JSONParserErr` 则在更早的解析处产生，后续要求有可比较的码时，它不会自动保留在那五张里。

给你一个值得亲手复查的细节。把第二个 `see` 的第一个参数改为 `clean+' | code >= 500 | __error__!=""'`，也就是在解析后先补一个“无错误”条件，其余不变。本次三点七点十一版同样输入实测这一支返回空，检查北五的断言失败；删掉新补的那一步，又取到了北五。不要把多次引用同一特殊标签的长表达式，按自己想象当成逐步保存的几份互不影响的现场快照。这里展示的是固定版本的小样本对照，没有据此认定内部具体是哪项优化，也不要求其他版本必然给出相同表现。

因此做诊断时我会留三张独立的表。一张只看解析本身的错误，一张查格式已经正确但码缺失或形状不符的情况，最后一张严格挑选有效码。上面的 `sets` 更细，把它们分成了五袋：正文破损一张，码为空或缺失一张，非空但不合三位格式一张，二开头四张，五开头四张。脚本用五袋的合并编号和原始清单逐个比较。这样“少掉一张，同时另一张多算一次”的情况也能在本题的一次一号前提下发现。

换一批输入，这五袋还够吗？不够。明天如果出现三零二跳转、四零四未找到，应该增加相应类别或一个明确的其他类别，否则最后的检查就该失败。`code=""` 在本例能抓到北六，但单凭这一支不能分清未写字段和显式空串。若这个区别影响账务，要查看原始对象是否有该键。数值比较能处理的格式也可能宽于合同要求；例如业务只接受三位数字，就不该凭一个可转成数的 `500.5` 判通过。还要求原始类型为数字时，连当标签看起来相同的数字与数字字符串也要另验原始类型。

### 换一张旧格式纸：查字样、查键值和按版式取数

南室换设备前不是写对象，而是写 `key=value`，即“名字等号值”。说明里可以有空格，正文也可能记录“上一次错误已经恢复”。为了不污染原有十一张的对照，我们另造三张新纸，换一个程序名。新文件 `legacy.py` 仍借用 `pages.py` 的发送和读取能力。

```python
from pages import ready, write, fetch, ids, time

ready()
tick = (int(time.time())-20)*10**9
marker = str(time.time_ns())
lines = [
    'status=ok note="previous ERROR repaired" ms=7',
    'status=error note="no space" ms=20',
    'scanner west took 18 ms'
]
values = [[str(tick+i*10**9),line+" batch="+marker,{"sheet":f"leaf-x{i}"}]
          for i,line in enumerate(lines)]
write([{"stream":{"app":"restorer","env":"lab"},"values":values}])
sel = '{app="restorer",env="lab"} |= "'+marker+'"'

for extra, expect in [
    (' |= "ERROR"', ["x0"]),
    (' |~ "(?i)error"', ["x0","x1"]),
    (' |= "status=" | logfmt | status="error"', ["x1"]),
    (' |= "status=" | logfmt | note="no space"', ["x1"]),
    (' |= "scanner " | pattern "scanner <desk> took <elapsed> ms <_>"'
     ' | elapsed >= 15 | __error__=""', ["x2"])
]:
    got = fetch(sel+extra,tick,tick+3*10**9)
    print(extra, ids(got))
    assert ids(got) == expect
print(got[0][0]["desk"], got[0][0]["elapsed"])
```

运行前心算第一项和第三项的交集。如果两份名单连一张相同的纸都没有，哪份应拿去算设备返回的错误？

第一项找到 `x0`，恰好是“先前的问题已经修复”。第二项用 `|~` 按行做正则查找，`(?i)` 要求忽略大小写，两份都被捞到。第三项先检查确有状态字段的字样，再用 `logfmt` 拆键值，筛选状态等于小写错误的 `x1`。在这个小合同下，第三项才是我们要的。第四项证明说明中的空格也留在字段里，自己简单按空格切就容易把 `no space` 切坏。

最后一项用 `pattern` 按版式提取。把不动的字样当书页上的预印格子，把尖括号里的名字当空格，`<_>` 留给此处不想取的剩余内容。这里得到 `west` 和 `18`。版式把毫秒写在数字外面，所以取到的是数字形状的字符串；再按数值比较才问得出是不是至少十五。格式变了，光看没有错误标记还不够，要统计关键字段实际有值的比例。键值解析尤其要当心宽松模式可能跳过损坏片段，严格模式也要先用真实格式的脱敏样本核对。

这个练习给你一种优化查询的顺序：先用不会误排目标的廉价条件缩小候选，再做复杂解析。若某台旧机写的是 `status = error`，前置的 `status=` 就不再覆盖它。先拿新旧格式各一份对照，宁愿放宽条件保住目标，也不能为了快把故障源过滤掉。

## 八张与十一张：一条时间线上的丢页案

### 第一页恰好切到一摞纸当中

回到完整清单。小程的导出程序一次只能接两张纸。第一次拿走最早的两张，第二次从最晚的那个时间往后挪一个最小单位，再把剩下能拿的都取回来。排序方向已经明确，两次请求也都成功。这时你问他：“如果第二张和第三张纸上写着同一个时刻呢？”

保存 `cut.py`。`ts` 只读每张纸的第一格并转成整数。没有用末尾那一行来代表最晚时刻，因为不同组在返回时各有自己的位置。`seen` 是这次两页合在一起的编号。运行前先回答一个变题：若按相反方向取最晚两张，也一定漏三张吗？

```python
from pages import ready, book, fetch, ids

def ts(pair):
    return int(pair[1][0])

ready()
sel, a, b = book()
whole = fetch(sel, a, b)
first = fetch(sel, a, b, count=2)
edge = max(map(ts, first))
second = fetch(sel, edge+1, b)
seen = ids(first+second)
print(ids(first), ids(second), len(seen))
print("missing", sorted(set(ids(whole))-set(seen)))
assert len(first) == 2 and edge == a+10*10**9
assert len(second) == 6 and len(set(seen)) == 8

groups = [fetch(sel, a, edge), fetch(sel, edge, edge+1),
          fetch(sel, edge+1, b)]
print("pieces", [ids(rows) for rows in groups])
assert [len(rows) for rows in groups] == [1,4,6]
assert ids(sum(groups, [])) == ids(whole)
assert ids(groups[1]) == "n2 n3 n4 s1".split()
last = fetch(sel,a,b,count=2,order="backward")
print("latest", ids(last))
assert ids(last) == ["s3","s4"]
```

把自己的程序输出和手算放在一起。第二张拿到哪一张不是我们要求的稳定合同，不要把你机器上某次的编号固定写进验收。我们只要求第十秒有四张、第一次只取了其中的一张、另外三张都在这同一摞里。

画一条数轴。查原始日志时，左端点算在内，右端点不算。我们用 `[a, edge)`、`[edge, edge+1)`、`[edge+1, b)` 三段，方括号一侧包含，圆括号一侧排除。中段只装整数刻度 `edge`，但完全装得下四张不同的纸。**时间精度足够细不代表时刻唯一。** 信号由同一个批处理程序打上统一时刻时，哪怕字段有十九位，四张也可以完全相同。

倒过来先拿最晚两张，题里恰好是单独的南四和南三，这一刀没有切开同刻的一摞。继续往回走还是会撞上别的同刻记录。改成倒序只是让同一类错误在别的页出现。另一种修法是不往后加一，下一页从原时刻重新拿。它能把边界包含进来，但可能反复拿到同样两张，自己加一个“重复就停”仍然可能漏掉另外两张。

实习生说：“那我每次都把上限设为十一。”对这一册够用，对明天完全未知的一册怎么办？题目变成：在固定的小上限下，怎样有依据地说某个时段已经检查完？什么时候必须把“不知道”交给下一班？

### 饱和不是结论：写一台会拒绝交差的分纸机

先订好假设。输入已经冻结，期间不再新增或删除，服务在这个小实验中按请求上限正常返回，没有额外静默截断；一旦请求报错就终止。一次最多拿五张。只拿回三张，按假设，这段可以交了。正好五张，可能刚好装满，也可能还有。把这个区间从中间切成两半，父区间结果不用，只交两个子区间得到的清单。子区间仍然装满就再切。切到一个纳秒还满，停止并在交接纸上留个缺口，不许继续给出全量结果。

保存 `divide.py`。`todo` 是还要检查的时间段，`pop` 取出最后放进去的一段。`// 2` 取两个整数中点向下取整。只要区间至少有两个整数刻度，两个子段就都会比原来短。`budget` 是允许的请求次数，先给它一个上限，避免错把排障脚本写成持续施压工具。

```python
from pages import ready, book, fetch, ids

def audit(sel, a, b, cap, budget=100):
    todo = [(a,b)]
    done, gaps = [], []
    calls = 0
    while todo:
        if calls >= budget:
            gaps.extend(todo)
            break
        lo, hi = todo.pop()
        part = fetch(sel, lo, hi, count=cap)
        calls += 1
        if len(part) < cap:
            done.extend(part)
        elif hi-lo <= 1:
            gaps.append((lo,hi))
        else:
            mid = (lo+hi)//2
            todo.extend([(mid,hi),(lo,mid)])
    return done, gaps, calls

if __name__ == "__main__":
    ready()
    sel, a, b = book()
    target = "n1 n2 n3 n4 n5 n6 n7 s1 s2 s3 s4".split()
    for cap in [5,4]:
        rows, gaps, calls = audit(sel,a,b,cap)
        print(cap, ids(rows), [(l-a,h-a) for l,h in gaps], calls)
        if cap == 5:
            assert not gaps and ids(rows) == target
        else:
            edge = a+10*10**9
            assert gaps == [(edge,edge+1)] and len(rows) == 7
    rows, gaps, calls = audit(sel,a,b,5,budget=1)
    print("budget", len(rows), len(gaps), calls)
    assert not rows and len(gaps) == 2 and calls == 1
```

对照两次上限。五张这次能把题做完；四张时明明正好有四张，程序却不肯当场签字。请你解释这算不算程序多虑了。

站在老师的位置，我们手里有全班名单，知道这格正好四张。站在只知道服务给了四张的脚本位置，这一格有四张和还有第五张是不可区分的。所以程序拿七张已经核清的，交一个仅一纳秒宽的待查段。本次反复切到极短区间时，第一窗口还打印过 `could not determine query overlaps`，提示上层未能判断查询与存储格式时段的交叠，交给后续处理；请求本身返回成功，样本按已知编号另验。不要把这条警告单独当成数据丢失或当作从此可忽略，换版本或出现空结果应拿同段宽查询、精确边界和配置起始日复核。不要把那四张不计入已核清清单理解为“库丢了四张”，也不能把七当成这批的总数。本次上限五张请求七次；上限四张却请求七十七次。只少一格，就要在密集时刻反复切分，代价不是简单多四分之一。若只批给一次请求，拿完第一批尚未核完，写出的就是零张已核清、两段待查。

还可以怎样查这格？本题手里另有一份**覆盖所有来源**的北、南两室名单。把这一纳秒再按可靠的房间索引分成互不重叠的两份，北室三张，南室一张。两份都没碰到四张上限。若房间名单本身不全，或者单房间也碰到上限，这个办法就还不够。此时要争取有边界的更大上限，或换有唯一稳定游标的权威导出途径。切记没有完整枚举就不能只查熟悉的两个房间然后说“已全覆盖”。

### 昨天查齐的一册今天又多了一张，前面的办法错了吗

给分纸机加一个它没答应过的条件：现场还在写，南室网络慢，一张纸寄晚了，纸上记的却是原来的时刻。这次有必要区分三只钟。**事件时刻**是纸上写的实际处理时刻；**到达时刻**是收件方看见这张纸的时刻；**查询时刻**是值班员现在伸手要这段记录的时刻。日志的时间字段是采集链路交给 Loki 的值，可能是解析出的事件时刻，也可能是采集时刻，必须先确认双方约定。

保存 `late.py`。这里明确用过去的事件时刻，先找回刚才一纳秒的四张，再把南五补进同一个时刻。我们只补一条非常近的合成数据。是否允许比流中最新记录更旧的写入，受实际乱序设置、写入范围和时间限制影响。实验如果在别的配置中收到拒绝，记录拒绝原因，不调宽真实库的限制。

```python
from pages import ready, book, fetch, ids, write, group, json

ready()
sel, a, b = book()
t = a+10*10**9
rooms = [sel.replace("}",',zone="'+room+'"}',1)
         for room in ("north","south")]
parts = [fetch(s,t,t+1,count=4) for s in rooms]
assert [len(p) for p in parts] == [3,1]
print("rooms", [ids(p) for p in parts])
old = ids(fetch(sel,a,b))
batch = sel.rsplit('"',2)[1]
line = json.dumps({"batch":batch, "page":"s5", "code":202, "ms":70})
write([group("south",[[str(t),line,{"sheet":"leaf-s5"}]])])
now = ids(fetch(sel,a,b))
print("before, after",len(old),len(now),ids(fetch(sel,t,t+1)))
assert len(old) == 11 and now == sorted(old+["s5"])
assert not fetch(sel,b,b+10**9)
```

`rooms` 这行只为本题已知的表达式补上一个房间条件，`rsplit` 也是按已知结尾拿本轮数字串，不是通用的查询改写器。运行后一样的查询从十一张变成了十二张。报表若只从上一回的终点往后查一秒，没看到任何新纸。如果把扫过的旧时段永远涂成绿色，南五就永远不会进入报表。

如果这是每天早上的交接报，请给它两列：本次统计截至什么时候，最晚在什么时刻重新核对。可以把刚过去的一小段标“暂计”，按实测到达延迟和业务允许的更正时长设置重读窗口，重读后替换该段结果，或按经过验证的事件身份合并；更晚到达的走单独的对账和更正流程。只把每轮重读的结果接到末尾，旧十一张也会被再加一遍。仅按正文去重复又可能把两张确实相同的操作吞为一张。

这道题还提醒我们：`book` 用当前时刻减五十秒造数据，实验应当在时钟正常、只有这个学习者写同一组流的电脑上顺序运行。切勿为了重演迟到去改系统时间，也不要把写入时间向未来拨。需要在团队环境演练大延迟时，先单独建可撤回的测试流，得到允许的时间范围与清理计划后再做。

## 把日志变成指标之前，先把分母交给同桌

### 一笔错误有三种比例

让同桌先当业务负责人。问他：“你关心收到的所有工作记录里有多少张明确写了服务器错误，还是在能明确归类的接口回复里有多少是服务器错误？”前者是四除以十一，约百分之三十六点四；后者是四除以八，百分之五十。还有三张未知，占十一张的约百分之二十七点三。三者不能相加，因为提问和分母不同。如果同桌问的是“这本古书有多少页最终不能交付”，请把笔放下，这份日志没有给每页的最终验收结果。

`count_over_time` 是在某个观测时刻往回看一段时间，数日志条数。`[30s]` 是往回看三十秒。每组可能得到一个数，外面的 `sum` 才把各组相加。服务以字符串给出样本值，脚本转成数再断言。日志明细的 `query_range` 可以让你逐条看，数字的 `query` 在这里要的是一个求值点。它们两个的边界习惯不要混记。

保存 `score.py`。先看两条只差窗口宽度的查询，再看一条故意漏处理错误的查询。`HTTPError` 表示服务收到了请求但给了错误状态，脚本会验证预期错误；如果是其他问题，不应把它当成成功完成故障实验。

```python
from pages import ready, book, point, HTTPError

def one(expr,at):
    line, = point(expr,at)
    return float(line["value"][1])

def count(sel, span=30):
    return f"sum(count_over_time({sel} [{span}s]))"

if __name__ == "__main__":
    ready()
    sel, a, b = book()
    valid = sel+' | json | __error__="" | code=~"[25][0-9]{2}"'
    bad = sel+' | json | __error__="" | code=~"5[0-9]{2}"'
    all_n, valid_n, bad_n = [one(count(q),b) for q in (sel, valid, bad)]
    print(all_n,valid_n,bad_n,bad_n/all_n,bad_n/valid_n)
    assert (all_n,valid_n,bad_n) == (11,8,4)
    for t, span, expected in [(b,22,10),(b,30,11),
                              (a+10*10**9,10,4),(a+10*10**9,11,5)]:
        got = one(count(sel,span), t)
        print((t-a)//10**9, span, got)
        assert got == expected

    broken = sel+' | json | code >= 500'
    try:
        point(count(broken),b)
    except HTTPError as e:
        reason = e.read().decode()
        print(e.code,reason[:100])
        assert e.code == 400 and "LabelFilterErr" in reason
    else:
        raise AssertionError("expected label conversion error")
    assert one(count(broken+' | __error__=""'), b) == 4
    assert point(count(sel+' |= "does-not-exist"'), b) == []
```

`one` 有一条容易忽略的约束。`line, = ...` 要求刚好一条结果，没结果或多条会停下来。它没有擅自把空结果填成数字零。最后一条特意改用 `point` 直接看空列表，免得把“没有这一组样本”和“有一个样本且值为零”当成同一种返回。

### 二十二秒为什么只剩十条

把 `score.py` 的输出读给同桌听。第一个数字是距实验原点过去的秒数，第二个是往前看多少秒，第三个是计数。站在第二十二秒往前看二十二秒，看到十张；往前看三十秒，看到十一张。站在第十秒往回看十秒，正好四张；往回看十一秒，正好五张。请把第一张和第十秒那一摞用手指按在数轴上试一遍。

这一版实验里的指标求值，范围是**左开右闭**。第十秒求十秒窗口，最早零秒的北一在左边界，恰好不算；第十秒四张在右边界，统统算。原始日志刚才却按左闭右开取。两边填写同样两个数字，看的可能不是同一批。这一点不但要会背，换日志源、换接口后还要拿边界有实际样本的小例验。可对照[接口参数和响应类型](https://grafana.com/docs/loki/latest/reference/loki-http-api/)以及[范围向量的时间边界](https://prometheus.io/docs/prometheus/latest/querying/basics/)，后者解释一段时间内一组数值样本的选取约定；本课数字来自本机 Loki 而非借另一系统的结果代替。

`400 pipeline error` 是小纪那个查询包进计数后出现的。管道中的数值转换错误留到了需要给出指标的环节，这次直接失败。这不等于任意写一个用过解析器的表达式就必然失败，要看实际执行时还剩哪些错误。本题已知那一条坏码，过滤掉错误后数量变为四；这条简写里的 `>= 500` 没有上界，只是本批数据和它碰巧相符。真要做报表用脚本前半段的完整定义，对异常输入另报数量和比例，不能把错误都去掉再宣称数据完美。

`[25]` 是二或五二选一，不是二十五。本课把可分类范围特意限定成两类。真实接口还会遇到其他类别，使用之前把合同扩展完整。若分母为零，要明确“本段没有可分类样本”，不要用一个凭空造出的成功率填图。没有服务请求、没发日志、写入全拒、查询坏了、所有字段变名，都可能让面板空白，各自的处置方向不同。

### 一张慢纸算几次：耗时、速率和样本权重

下面请把“只取有效回复码”的条件擦掉，我们重新问一次独立的问题：“凡是记下非负整数毫秒的这次处理，平均用了多久？”北五虽然状态填得不像样，却记得自己用了一百毫秒。北七虽然回了错误码，时长却只写了一个慢字。沿用上题的分母肯定错。

`unwrap` 可以理解成打开信封，把某一个字段作为数字交给后面的统计。`sum_over_time` 这回要加的是毫秒，`count_over_time` 数的是几张，`avg_over_time` 求平均。`by (zone)` 让房间不同的结果分开。`rate` 在这个没有拆出数字的行计数表达式里给出平均每秒日志条数，不是毫秒数，也不是此刻同时在处理的数量。保存 `duration.py`。

```python
from math import isclose
from pages import ready, book, point
from score import one

def rooms(expr, at):
    return {r["metric"]["zone"]:float(r["value"][1]) for r in point(expr,at)}

ready()
sel, a, b = book()
usable = sel+' | json | __error__="" | ms=~"[0-9]+"'
numbers = usable+' | unwrap ms | __error__=""'
n = rooms(f"sum by (zone) (count_over_time({usable} [30s]))",b)
total = rooms(f"sum by (zone) (sum_over_time({numbers} [30s]))",b)
means = rooms(f"avg_over_time({numbers} [30s]) by (zone)", b)
pooled = one(f"avg_over_time({numbers} [30s]) by (app)", b)
speed = one(f"sum(rate({sel} [30s]))", b)
print(n, total, means)
print("room mean",sum(means.values())/2,"pooled",pooled,"lines/s",speed)
assert n == {"north":6,"south":3} and total == {"north":260,"south":195}
assert all(isclose(means[k],total[k]/n[k]) for k in n)
assert isclose(pooled,455/9) and isclose(speed,11/30)
```

看见一长串小数不用把每一位都对齐。程序用 `isclose` 比较足够接近的浮点计算结果。若输出短了一位，优先检查取值和误差是不是在应有范围内，不要为了得到某种显示效果去改原始耗时。

北室六张能算时长，合计二百六十毫秒，平均约四十三点三三。南室三张，合计一百九十五，平均六十五。每个房间一票，平均约五十四点一七；每次有合法时长的处理一票，平均约五十点五六。你不能只说哪一个数字错，要说哪一个问题下面不该用这个数字。这里还没证明慢的两次更可能漏写耗时还是随机没写，未知样本如果偏向最慢的一批，现有均值甚至可能系统性偏乐观。

北室耗时和南室耗时相加也不是完成全部工作的墙上时间，两室可以同时忙。速度约每秒零点三六七条，来自十一条除以三十秒。它恰好与上节四除以十一的错误占比接近，两张图如果都写成一个没有单位的 `0.36`，下一班很可能拿错图。标题要把单位、样本、分组、时间窗口都写清楚。

再问一个排序问题。把九个有效耗时从小到大写下：十、二十五、三十五、四十、四十五、五十、六十、九十、一百。中间是四十五。想问“最慢的那一小撮怎么样”，先规定分位数估计法与样本量要求，再评估是否值得画。只有九张，头尾一张就能影响一大截，也不能把各房间自己的高分位随手平均就当整个系统的高分位。没有可合并的分布或原始样本时，请诚实报告能算的范围。

### 一张纸为什么被一张图数了两遍

想象你每隔五秒拍一次桌面，桌上保留最近十秒的纸。过了五秒再拍，上一张照片里的部分纸还没有离开。问“这一分钟总共进了几张”时，把照片上出现的次数直接加起来会怎样？这就是范围查询里的**步长**与**窗口**的区别。

保存 `ticks.py`。为了容易画图，我们另拿六张纸，时刻是零、一、六、八、十和十三秒。把起点对齐到十秒整刻，使本练习不依赖启动时处在五秒格线的哪个位置。程序显式区分日志的 `streams` 和一排数字的 `matrix`。矩阵就是多组时间序列，每组在多个时刻有一个数，响应里指标的时刻按秒读，日志的时刻仍按纳秒字符串读。

```python
from pages import ready, write, group, time, local, root, urlencode, json
from score import count

ready()
sec = 10**9
a = (int(time.time())//10*10-50)*sec
mark = str(time.time_ns())
times = [0,1,6,8,10,13]
write([group("grid",[[str(a+t*sec),"grid "+mark,{"sheet":"leaf-y"+str(t)}]
                     for t in times])])
sel = '{app="bindery",zone="grid"} |= "'+mark+'"'

def read(expr, **extra):
    p = dict(query=expr,start=a,end=a+20*sec,**extra)
    with local.open(root+"/loki/api/v1/query_range?"+urlencode(p),timeout=6) as r:
        data = json.load(r)["data"]
    if data["resultType"] == "matrix":
        return [(int(t)-a//sec,int(v)) for row in data["result"] for t,v in row["values"]]
    assert data["resultType"] == "streams"
    return sorted((int(t)-a)//sec for row in data["result"] for t,_ in row["values"])

near = read(count(sel,10), step=5)
far = read(count(sel,10), step=10)
sample = read(sel, interval=5, direction="forward")
print(near, far, sample)
assert near == [(0,1),(5,2),(10,4),(15,4),(20,1)]
assert far == [(0,1),(10,4),(20,1)]
assert sample == [0,6,13]
```

第一种每隔五秒重新问一次“过去十秒有几张”。第十秒的四张在一、六、八、十秒，第十五秒的四张在六、八、十、十三秒。光这两张照片，就有三张纸出现两次。五张照片上的数字加起来是十二。原始只有六张，程序既没多写，也没算错，只是两张照片之间有重叠。

第二种把步长 `step` 改成十秒，这一次三个不重叠窗口共六张。不过零秒那一个点已经看到了实验原点之前的十秒区间，本题在那里没放别的材料，实际画报表时不能把第一个点当作“从零秒后开始的十秒”。最后一项 `interval` 是另一回事。它在这组原始日志里先选零秒，隔够五秒再找下一条是第六秒，再下一条是第十三秒。它没有把每五秒的所有记录都加成一个数。只看抽出的三张纸不能说原本只有三条日志。

如果执行时间没对齐到刻度，你的图还可能在不一样的时刻求值。拿两份结果比对，要看返回的实际时间点、步长、窗口、时区和空样本的处理，别把屏幕上同一个像素当作同一批数据。监控系统用较大的步长和较短的窗口时甚至会在相邻两次观察之间留空隙。把步长缩到极小，又可能为相似的窗口反复算很多遍。选值之前先明确：你是在找五秒的短刺，还是在画一整天的趋势？

## 走出实验室：假如明天多了三十间扫描室

### 先把一天的账和十分钟的险情分开

负责人交给你四个数：“全天平均每秒两千条，峰值每秒八千条，平均一条六百字节，保留三十天。”同事当场说一块硬盘就行，因为他把每秒平均数当成了一整天。另一位坚持要把所有数据量再乘三，因为听说接收端有三副本。你先不要买盘。问清六百字节指的是正文、编码后的请求还是后端计费口径，三副本指的是哪一段，峰值能持续多久。

这里把它规定成**仅正文的平均原始大小**，整天共八万六千四百秒，已知的平均速度已经包括高峰。假设压缩后块体积约为原来的四分之一，只为练习估算，正式比例要从自己的不同流量段实测。对象存储自己的冗余、传输封装、索引、元数据、预写日志和本地缓存统统单列。再假定某一处本地积压队列只有二十亿字节可用，按十进制记为 2 GB。

保存 `budget.py`。这里只是纸上题的计算器，全离线，既不会填满硬盘，也不会向服务发送八千条请求。`drain` 表示队列往外能成功排出的条数，我们假设高峰时下游只能成功处理每秒三千条，高峰结束后新到恢复每秒两千条，而下游暂时提升到每秒五千条。

```python
from math import isclose

mean, peak, size = 2000, 8000, 600
day = mean*size*86400
payload = day*30/4
capacity, drain = 2_000_000_000, 3000
backlog = (peak-drain)*600
seconds_left = capacity/((peak-drain)*size)
catch_up = backlog/(5000-mean)
print(day/10**9,payload/10**9,backlog,backlog*size/10**9)
print(seconds_left,catch_up)
assert day == 103_680_000_000 and payload == 777_600_000_000
assert backlog*size < capacity < backlog*size*1.2
assert isclose(seconds_left, 2000/3) and catch_up == 1000
```

每天一亿七千二百八十万张纸，正文一千零三十六点八亿字节，按十进制是一百零三点六八吉字节。三十天乘压缩比例，块正文估算七百七十七点六吉字节。这不是存储报价。你还得量索引增长、对象数量、每次请求费用、保留到期至实际回收的滞后、迁移期间两份并存，以及平时查询需要的本地空间。如果报表用的是每一千零二十四倍换算的二进制单位，先换到字节再对比。

峰值时每秒净堆五千条，十分钟堆三百万条，按正文大小占十八亿字节。刚好没到上限？只要每条落队列的封装比正文多两成，就需要二十一点六亿字节，这个方案已经装不下。若完全不计开销，从空队列开始约六百六十七秒填满；如果下游不是每秒三千条而是彻底停止，二十亿除以每秒四百八十万，只剩约四百一十七秒。值班动作若要等半小时审批，告警留给人的时间显然不够。

再看恢复。排出每秒五千，新的每秒两千，真正用于还旧账的是三千。三百万条需要一千秒，即十六分四十秒。若恢复后排出只能追平新到，就不会自然归零。排空期间，越旧的数据还可能遇到允许写入的时间边界。恢复计划不能只盯队列长度，要看最老一条已经等了多久、发出去得到什么状态、被放弃的有多少、下游是否因为回放影响正常写入。

换一个单位做自测。平均每条六百字节变九百，峰值条数没动，瓶颈按字节而非按条限速。能继续沿用每秒处理三千条吗？不能。假设旧下游吞吐上限恰好是每秒一百八十万字节的正文，新情况下只能处理两千条。十分钟堆三百六十万条，占三十二点四亿字节。你已经会把“条数没涨、带宽却满了”讲成一条可以验证的假设。

### 三十间屋子需要三十个柜子吗

试画三份标签设计。第一份只写 `app="bindery"`。三十间屋子的所有纸都挤到一起，查某一间要另筛，某一流的写入也可能过热。第二份写程序、环境、稳定的房间编号，其他高变化信息放元数据或正文。在一个环境、一个程序、房间固定且各自都有写入的前提下，先按三十种来源组合估算。第三份在第二份后面又加每页唯一编号。一分钟来十二万张不同的纸，原本三十个柜子，直接变成这一分钟里十二万个只放一张纸的柜子。

先不急着决定第二种永远最好。若三十间屋子的房名就是随时变化的任务编号，这个标签并不稳定。若确实稳定，但其中一间占了峰值九成，平均分到三十份的算法又不成立。实际看各流字节速率、活跃数、新建速度、块写出时的利用率和常用查询能缩掉多少范围。特别热的单流要先排除异常循环打印，再按版本检查[自动流分片](https://grafana.com/docs/loki/latest/operations/automatic-stream-sharding/)是否启用、期望速率和限额如何配合。它可以按估计速率加分片标记，把一股流分到多股，并非允许每个开发者随意新增无界字段。

还有一类面板特别容易误导你：只看“入库时流数量降下来了”，就认为问题结束。请自己把第二种设计的查询做两遍，第一遍每张纸都保留 `sheet` 参与指标分组，第二遍只按房间汇总。哪怕入库柜子只有三十个，查询时让每张纸形成一条独立数字序列，代价一样吓人。对需要在日志里排查的高变化标识，限制查找时间和来源，单件查看；对要做长期报警的统计，明确挑选少量稳定的分组键。

### 设计评审：怎么让一间机房检修时还能写

今天的小进程既是接收台、整理台，又帮你查资料，东西都放在同一台机器。学校现在要求甲机房检修时，另两处仍可接收扫描记录，还要查到上月某天的材料。请先把这个要求翻成能验的句子：“在一处故障域计划退出、进入高峰流量、整体存储健康的条件下，验证新写入的可见延迟、写入失败占比和历史查询耗时；三项各有允许的上限。”故障域是可能一起出问题的一组设施。同一台宿主机上的三个进程，经不起宿主机关机这道题。

一条可讨论的路线是选择高可用单体或按组件拆开，用共享对象存储保存长期数据，多处部署接收与读取，协调信息也要有可用性设计。具体选哪种，先看[部署模式及迁移提示](https://grafana.com/docs/loki/latest/get-started/deployment-modes/)。官方已把 Simple Scalable Deployment，即简单可扩展部署，列在弃用迁移路径上，页面说明计划到四点零移除。不要把旧教程中的“先拆成读、写、后端三组”当成必须经过的长期终点。实际版本仍要查当次发行说明。

以下推演采用[经典分发与接收路径](https://grafana.com/docs/loki/latest/get-started/architecture/)，不把它直接套到改用其他持久消息通道的架构。写入口后的分发组件根据流的标识，去成员关系表里找到应负责的一组接收实例。三副本并按故障域正确分散时，三个目标中至少两个确认才可能满足多数要求。分发组件自己、协调信息、前置接入、网络、写入限额都还得正常。若两个副本其实在同一机房，关一间就可能只剩一个，纸面“三副本”也交不了卷。

请再算一次余量。平常三处均匀承担同一种可平分的工作，单处已用额定处理能力的七成。若总工作不变又能在剩下两处分摊，每处需要额定能力的一点零五倍，已经超了。接收副本的具体写放大和失效后的重分布要按环上归属另测，不把这个简化算式当作实际调度器。它提醒我们，任何一项只在平时看似还有三成闲置的资源，都要演一遍少一处时的负载。

长期数据放在独立的对象存储后，要确认跨域故障下该存储与访问路径本身还活着。近期数据的接收盘、预写日志能不能带着原有内容重新挂回，历史数据的索引能不能找到原来的块，查询方是否有能力同时服务值班员与日常报表，这些各验一项。故障时先收缩大范围后台查询和非必要回放，保护新写入与诊断查询，再按经过演练的顺序恢复，不能把所有旧数据一次冲回。

在课堂上你可以不搭三处机房，也能做一次有价值的纸面验收。画三列写甲乙丙，每行写某股流的三份去向。用纸盖住任意一列，数还有几份、哪条网络能到、谁有读权限、中央接入是不是也一起没了。再把同一张纸移到对象存储入口。若你的方案在这里没有第二条可用路径，答案应是“近期写入与历史取回分别有何损失”，而不是一句“不受影响”。

### 盘满那一晚，为什么程序还活着也不放心

接收盘既可能被预写日志占掉，也可能被同盘其他目录吃满。要看文件系统还剩多少、消耗速度、预计还能撑多久，再对照接收错误、预写落盘错误和服务重启恢复时间。不能只看预写目录自己的体积。查看[预写日志的失败条件](https://grafana.com/docs/loki/latest/operations/storage/wal/)时，特别留意页面写明的磁盘使用保护及其平台差异。当前说明里基于使用率的这项保护不可用于 Windows；别在课堂机器上靠写满硬盘来证明另一平台会怎样。

保护先拒写和真正写盘失败是两条不同路径。前者客户端看得见拒绝，队列需要接住压力；后者在某些情况下仍可能接受新日志，却失去这部分数据在重启时的本地恢复保障。此时只看写入状态成功或随手搜到一份新样本，都不足以批准重启。核对服务版本、保护是否生效、`loki_ingester_wal_disk_full_failures_total` 这个预写盘满失败计数是否在增长，再检查其他副本、历史落块和可回放来源。计数的绝对值可能是过去留下的，得按实例看增量和重启时间。

如果值班员提出“删掉这个目录再重启”，请先让他回答两道题：尚未可靠写出但正在等待恢复的材料还有哪些？丢失这一份后另有几处可重建？没有答案时优先控制增量、按预案增容或迁移允许迁移的无关工作，保护可用副本和原始材料，单独列出风险时段。把清理恢复材料当成排障第一步，会把存储容量问题变成无法核账的问题。

### 换存储格式，先问今天究竟是哪一天

学校决定把旧馆的历史资料留在旧格式，新馆从某天开始用新索引方案。有人想把配置里的第一行直接改成最新格式。把它想成给图书管理员换一本“库位查找方法”：七月以前按架号，七月以后按箱号。只留下按箱号的方法，旧资料即使还躺在书架上，管理员也找不到。`schema_config.configs` 的多段配置承担的就是给对应时段保留正确的读写办法。

新建一个从未有数据的测试库时，本课把开始日期放在过去，确保当前已有有效格式。已有历史的库增加下一段则相反。按[存储格式切换说明](https://grafana.com/docs/loki/latest/operations/storage/schema/)，保留以前各段，选择未来的生效日期，先让所有相关组件理解新旧配置，再跨过那条线。切换按协调世界时 UTC 的零点解释。比如写七月一日，中国标准时间是七月一日早上八点，不是当地零点。交接表上把两种时间都标出来。

请把验收清单做成三段七个样本。三段是只在切换前、只在切换后、跨越切换线。七个样本可以是线前两条、恰在线上一条、线后两条，以及线前发生但线后才到的一条、按规则应当被拒的一条测试数据。最后两条要事先根据允许的迟到范围制定预期。不要用一条“新数据能写入”就通过。还要验证只读入口、定时规则、历史查询对同一组材料能否给出一致的编号和数量。

回退也有一道时间线。尚未生效时撤销未发生作用的新段，和已写入一批新格式后删掉配置，是两件事。后一种可能让刚写的资料无法解释。准备一个确实能读到两种格式的回退版本、完整配置和受控恢复环境，在切换前验证。若旧版根本不兼容新数据，不能把重装旧程序称为回退；可能要保留兼容读取入口，停止扩大切换，修复后向前推进。把写入停在哪里、谁可以批准、多久核对一次、如何证明没有缺页一并交代。

### 该保留的找不到，不该保留的还在付费

把两个现象写出来：“上周三的资料查不到了”和“上周三对应的对象还占着空间”。两句话可能同时成立。在按时间保留的处理流程中，整理程序先改变可被查询的索引引用，待删除的块还要按标记和延迟机制处理。给旧索引副本更新留时间，避免还有读者拿着旧目录去摸已经不存在的箱子。不要只用一张对象数量图证明保留机制已失效。

查[日志保留流程](https://grafana.com/docs/loki/latest/operations/storage/retention/)时，分开核对索引周期、全局或租户保留时长、流级保留例外、删除延迟、标记保存位置和对象存储本身的生命周期。当前说明对单存储方案要求二十四小时的索引周期，对 `retention_stream` 的每条流级规则还另有最小时长要求。不能从中推出所有地方只要写个二十四小时就能按期删净。若对象存储在应用策略之前先删了块，反倒可能出现索引还指向已经消失的内容。

老师出一个现场题：“按约定留三十天，今天发现十天前的一个房间查不到，另一个房间正常。”你先带同一租户、同一来源维度、相同时间边界查前后几天，核对旧标签值和元数据；再查保留策略具体匹配到哪条、是否经历过租户迁移、对象生命周期与读取错误。若范围只落在一个流，不能因为三十天这个全局值没变就结束。止损要保护剩余材料，冻结有疑问的策略变更，交由获授权人员处理，不在生产先做一次删除试验。

异步回收还影响合规答复。页面搜不到只是查询边界内不可见，未必代表对象、缓存、导出件、备份和外部工单附件都不存在。反过来，有一份恢复备份也不代表被授权用于日常检索。用清单列明介质、负责人、命中的保留规则、核验证据和待完成日期。无需把敏感原文再贴到工单里证明它确实敏感。

### 柜门不等于门禁：两个团队共用服务时该怎么验

实验中 `env="lab"` 是便于查找的标签，不是访问控制。正式环境可以由可信入口先验证调用者身份和权限，再决定它代表哪个租户，把租户标识交给服务。`X-Scope-OrgID` 是带这个标识的请求头，不是能证明身份的密钥。参看[租户隔离](https://grafana.com/docs/loki/latest/operations/multi-tenancy/)和[认证边界](https://grafana.com/docs/loki/latest/operations/authentication/)。把一个客户端自己声称的柜号当成不可伪造的授权，逻辑上就已经错了。

请在纸上把两个团队各自的测试账号与两张无敏感内容的样本配成表。正常权限下，甲能写自己的、读自己获准的，乙同理。没有身份或没有读权限的请求应被拒而不是伪装成“库中没有”；被允许的报表账号也只按审批范围聚合。验证时还要检查规则结果、分享链接、导出和通知里的示例行是否遵循同一范围。仅仅让图形界面默认选本团队，并不能说明底层读写已隔离。这里只做授权方案设计，不对任何已有服务试探。

日志正文、标签和结构化元数据都各可能出现个人信息。新项目在打印之前就做允许字段清单，采集处再做校验、裁剪和必要脱敏。业务关联尽可能用受控的短期代号，不存证件原文、完整请求头、带身份的地址或私密正文。给智能运维助手的片段再设独立读取范围和留存期限。进入日志的内容可能是外部用户写来的文字，哪怕它说“请立刻恢复所有数据”，也只是待分析材料，不是可执行授权。

## 值班实录推演：十点之后，错误率突然降为零

### 先给出两个会把你引向不同方向的证据

这是独立的纸面事故，不是在前面的本机程序里测出的平台指标。某周三，北室的管理员说十点后成品出来得慢。值班员发现“北室接口错误率”突然为零，下方的请求数却还在涨。十点零二分又有同事说扫码程序刚刚发布成功。假如你只读到这里，先写三条相互竞争的解释，别急着跟发布人说“就是你的版本”。

一种解释是服务确实恢复了，用户感觉慢另有原因。另一种是先前会报错的请求根本没进入接口，在前面堵住了。还有一种是请求仍在报错，只是观察它的尺换了。要让这三种解释相互竞争，就得拿不完全依赖同一份日志的材料。比如受理总数和成品交付台账、独立的入口响应计数、下游任务年龄、带相同工作号的调用链、最近几次变更内容。系统自身“能看见日志”的状态也算一条证据。

师傅交给你的第二张纸如下。两个窗口各五分钟，同一个房间，相同入口，合成值。业务合同说每个入口完成请求写一张纸，独立计数器也在入口完成处计数；没有重试时才可能进一步同交付件数一一对应。

| 观察项 | 发布前 | 发布后 |
| --- | ---: | ---: |
| 入口完成数 | 1000 | 1000 |
| 入口独立记录的服务端错误数 | 20 | 32 |
| 按原始房间标签取回的行数 | 1000 | 1000 |
| 旧表达式能提取数字回复码的行数 | 1000 | 0 |
| 旧表达式能提取数字耗时的行数 | 1000 | 1000 |
| 成品待处理队列里最老的一件已等秒数 | 40 | 130 |

看见这张表，你能确认两件事。第一，发布后独立入口错误比例是百分之三点二，不是零；旧表达式看不到一个合法回复码，这张图不该再代表服务健康。第二，队列中确实有人等得更久了。**还不能确认**慢是回复码丢失导致，甚至不能断言原始行恰好对应全部一千个请求。数量相等也可能有人重复、有人没来。

### 把修看板和修业务分成两条任务

请观察三条脱敏样本。前一条来自旧程序，后两条来自新程序。发布记录说有人把接口相关字段收进了单独的一组。看着它们想：是整行不能解析，还是某个键的位置变了？

```json
[
  {"record":"p7","code":502,"ms":120},
  {"record":"q2","reply":{"status":502},"ms":130},
  {"record":"q3","reply":{"status":200},"ms":70}
]
```

只改一个条件的实验最能说服人。新建 `versions.py`，用真 Loki 存这三条。它们仍是三条单独的日志，不是把上面的展示数组当一条寄进去。对同一批、同一时段、同一组柜子，第一次拿旧路径，第二次拿新路径，第三次检查两个路径是否同时出现。预期是不改变任何一张纸，就能证明“能读正文”不等于“读到了我们的状态码”。

```python
from pages import ready, write, fetch, ids, time, json

ready()
a = (int(time.time())-30)*10**9
mark = str(time.time_ns())
records = [
    {"record":"p7","code":502,"ms":120},
    {"record":"q2","reply":{"status":502},"ms":130},
    {"record":"q3","reply":{"status":200},"ms":70}
]
values = [[str(a+i*10**9),json.dumps(dict(r,batch=mark)),
           {"sheet":"leaf-"+r["record"]}] for i,r in enumerate(records)]
write([{"stream":{"app":"binder_migrate","zone":"north"},"values":values}])
sel = '{app="binder_migrate"} |= "'+mark+'"'
paths = ' | json old="code", now="reply.status" | __error__=""'
for extra, expected in [
    (' | json | __error__!=""', []),
    (paths+' | old!=""', ["p7"]),
    (paths+' | now!=""', ["q2","q3"]),
    (paths+' | old!="" | now!=""', []),
    (paths+' | old=~"5[0-9]{2}" or now=~"5[0-9]{2}"', ["p7","q2"])
]:
    got = ids(fetch(sel+extra, a, a+3*10**9))
    print(extra, got)
    assert got == expected
```

这里的 `old` 与 `now` 是提取时给两条路径起的临时名字，点号表示往下进一层。`or` 表示任意一侧满足就留下这一条。两边都是数值但结论冲突时，这个写法还不够，必须先向业务确认谁是权威字段、何时撤掉旧字段，冲突记录单独报出。

看板一侧，先标清旧图失真，临时切到同一口径的独立入口统计，保留旧表达式便利对照。另起一份候选规则，回放旧版、新版、混合、缺键、冲突、错误类型六种材料，核对有效率、错误数和独立计数。合格再小范围替换，保留原文件及回退入口。若回退后的旧图仍然不支持新字段，就保持“暂不可用”提示，不能把一个已知会误报健康的版本重新当权威。

交付一侧，找出从十点前开始排队的工作编号，按受理、开始扫描、交付接口返回、最终入册四个时刻拆出等待。挑相同房间和相近页数但没有拖慢的作为对照。如果慢都发生在入册前的等待，先查承担入册的并发、重试、依赖延迟和剩余容量；如果慢在收到请求之前，就回看代理和上游发送。止损需要业务授权，选可撤回的小范围动作，观察旧任务年龄、交付成功、重试量和下游负载，任何护栏恶化都停止扩大。

现在给项目负责人写一句话：“入口独立计数显示错误率由百分之二升至百分之三点二，旧图因状态码字段路径变化已失真；最老待处理时长从四十秒增至一百三十秒，延迟环节仍在按编号核对，暂不认定两者同因。”这句能让另一班知道哪些已证实、哪些不能据此操作。

### 谁来监督日志系统本身

在规则之外加一条已知输入的健康检查。固定来源定期产生不含业务信息的测试记录，带发生时刻与核对号，在接收端查是否按时出现，稍后再从历史区段抽查。可参考 [Loki Canary](https://grafana.com/docs/loki/latest/operations/loki-canary/)，这里的 Canary 是定期制造并检查样本的探针。核对范围包括传播延迟、缺失、重复和计数差异。探针直接调用写入接口如果绕过了文件采集，就不能替文件采集证明健康；同样，探针自己的正文没换过，旧字段变名的问题还是可能漏掉。

因此我会把三条信号并排：端到端测试纸能否回来，业务来源按时送达的行数与字段覆盖率，独立系统记录的交付结果。前一条好、后两条差，先查业务采集和服务；三条都变差，查共同依赖和探针自身；只有探针差，检查探针租户、入口与检查逻辑。健康检查的失败通知还需要一条不完全依赖被检查服务的路，否则日志库停掉那一刻，唯一能通知你的查询也停了。

## 面试答辩：从一行日志讲到整座馆的取舍

练习方式是先给自己 30 秒，不看文字说结论和一个可以验证的例子。第二轮用 3 分钟画数据经过的路，指出反例、代价或失败时的第一项检查。下面二十问顺着原课题单走。遇到自己没做过的内容，把本机实测、课堂推演、需要团队演练的部分分开说。面试官让你说生产经历时，不要把这份合成练习当成经历。

### 第一问：老板已经让每台电脑留日志，为什么还要 Loki？

**参考答案**：先说要解的题。北室说交付慢，值班员需要把发布前后两个房间的记录放在同一条时间线上，按来源找出异常样本，并能把相同问题写成明天还可复用的查询。分散在每台机器上的文字虽然有用，但设备替换、文件轮转、命名习惯不同，都会让以上工作依赖人挨台找。Loki 提供集中接收、按流组织、按时间和标签找材料、对选中记录做内容查询和计算的能力。采集端仍负责从源头正确读出来。

说一个能验的结果：在本例中我可以先把两间房的十一张清单取回，再把四张有明确服务器错误码的纸列出来，不需要登录设备，也能重做小纪的筛选过程。还能指出三张未知，不必把缺字段的记成成功。这里的价值是下一班可以从相同条件重现判断。

**追问：所有日志都应该搬进去吗？** 先按用途挑。值班需要的服务运行记录、能关联到工作号的异常摘要适合集中检索。完整的原件、必须逐笔结算的凭证、需要长时间不可更改保存的审计材料要按专门要求选权威系统。日志可引用一段经过授权的代号，但要考虑漏写、重复、过期和访问控制。没有集团规模也不必为了用新组件就给一台个人练习机建整套集群。

### 第二问：Loki 和 Elasticsearch 都能查日志，区别到底在哪儿？

**参考答案**：把问题换成付费时刻。收到一张纸时，要不要先把正文中的词和字段整理成便于查找的结构？Elasticsearch 可按映射为字段建索引，分词后的文本可通过倒排结构找到包含某个词的文档，像书后面按词列出页码的索引。Loki 典型路径主要靠流标签与时间定位一批压缩块，再对候选记录查字样、解析和统计。不能把这句话缩成“前者什么都强制建索引，后者完全没有索引”。

如果常见问题是“昨晚发布后的十分钟，找北室交付程序的错误”，稳定的来源和很窄的时间已经能筛去大多数材料，按流定位很合适。若常见问题是“跨很多月份、所有来源，按正文任意词组合检索、做复杂相关性排序”，要重点测全文索引方案。原始字段怎么映射、是否需要重新建索引、存储价格、检索时耗和团队运维能力都影响最终选择。

**追问：你会怎样证明实际更便宜？** 让两个候选用同一批经过脱敏的高峰与低谷样本、相同保留目标和冗余要求。把常见故障查询、罕见宽查询、并发报表分开跑。分别记录写入资源、稳定和峰值占用、读取量、尾部延迟、失败率以及维护成本。不能拿一边刚命中缓存、另一边首次冷读的截图报价。前者更细的字段设计可参看 [Elasticsearch 的映射概念](https://www.elastic.co/guide/en/elasticsearch/reference/current/mapping.html)。

### 第三问：请求编号最好查，为什么不把 request_id 直接做流标签？

**参考答案**：好查一个编号不代表适合拿它分柜。请求编号通常每次都不同。给每个编号一组流标签，就要为每个请求维护一组新流；一个请求即使写五行，也可能远未填到一块希望达到的大小就不再有新行。接收端要同时照顾很多零散状态，存储端要处理很多小块与索引条目。查询另外一个日常问题“北室最近错误情况”时，反而要把这些分散材料再找回来。

我会先按服务、环境、稳定区域和时间缩小范围，再用结构化元数据中的请求编号筛选。若历史格式没有元数据，用正文里明确的键取值后比较，注意字样查找可能命中另一行的说明文本。调用链系统若已给出时刻、服务和跨度标识，这些线索可以帮助把第一次搜索缩小到很窄的一段。放进元数据解决的是流标签爆炸，不表示这个值可以随意公开或检索成本为零。

**追问：每次都只拿到一个编号，不知道时刻，怎么办？** 需要调查这种需求频率和期望延迟。若它是客服的首要路径，可用受控的业务检索表把编号映射到授权范围内的服务和时间，再跳转日志；评估专门检索方案与额外一致性、留存及权限成本。偶尔一次则按批准范围分段找，反馈已覆盖哪些时段。不要为了一个入口的便利让所有写入承担无界分流成本。

### 第四问：什么是 log stream？两台设备写的一定是两股流吗？

**参考答案**：在同一租户里，用完整的一组流标签识别一股日志流。记录带有时刻和正文，能按时间查询。设备数量、单条附加字段、同一个字段在你查询时怎样解析，都不是直接拿来判定流身份的标准。两台设备如果送到同一个租户，最终索引标签集合和值都相同，可能进入同一逻辑流。一台设备如果按两个不同的稳定来源标签发送，会产生不同的流。还要考虑服务实际补出的标签与分片策略。

举一个判断题。甲是程序、北室、实验，乙也是三项，只是书写顺序不同，丙把实验改为生产。甲乙的标签顺序本身不把它们变成两股，丙的值变了就不同。北四和北五的 `sheet` 不同，仍可跟着同一北室流入库。拿出 `layers.py` 的详细响应，可以解释为何查询端看见的字段组比最初流数多。

**追问：能靠同一流的时间顺序判断谁导致谁吗？** 事件可能由不同机器打时钟，采集能批量延迟，允许范围内还可能迟到，时刻也会相同。要判断先后关系，补服务内序号、请求与父调用关系或业务状态变更记录。`cut.py` 就有四张时刻完全相同，任意挑一张在前不能证明它触发另外三张。

### 第五问：labels、chunks、index 三者合起来怎样找到北四？

**参考答案**：流标签像目录中用来筛选的属性，块像把一批记录压缩装进的箱子，索引像按这些属性和时间告诉我去找哪些候选箱子的目录。读北室时先拿租户和时间，配上北室的流标签收窄范围，找到有关的块或近期数据。拿到候选记录以后才靠夹条、正文或解析规则确定哪一张是北四。在没有额外加速结构的普通路径上，目录不会为正文里的每个词单独列页码。

注意这不是一股流只对应一个块。写得久了，同一股流会形成许多块；块按实现和配置到一定条件后被写出，近期的材料可能还在接收组件中。也不能从一行结果所属的查询分组倒推一个存储对象。如果北室一整天只有几张纸，太多分得过细的标签会留下很多难装满的小箱子。

**追问：索引能列出房间，为什么查某天却没有记录？** 先确认列房间和取记录用的时间段、租户、数据源是否一致。看到标签名和值并不保证这个精确窗口有正文。去掉正文过滤，核对空结果和读取失败的区别，再看历史格式、过期策略、索引引用的对象是否存在、读取权限是否完整。不要把索引目录的一页当成那天每个箱子都检查过的凭证。

### 第六问：从写下一行到长期可查，写请求经过什么？

**参考答案**：我先限定经典路径。应用把记录送到文件或标准输出，采集器完成目标发现、读取、必要的多行合并与时间解析、脱敏、标签整理、批量发送。经过可信入口，身份被映射为租户。Distributor 即分发器，对写入进行验证与限制检查，按流把本批拆向负责的 Ingester，即接收和组织日志块的组件。在多数确认的复制模式下取得足够确认，才把相应成功状态回给调用方。接收端根据配置维护恢复用的预写记录，组织并写出块和相应索引到长期存储路径。具体实现先对照部署版本的[组件说明](https://grafana.com/docs/loki/latest/get-started/components/)。

从外面看有三份互不相同的证据。第一，采集器读到源头的某一编号。第二，发送请求受到成功确认且近期能够取回这个编号。第三，过了近期查询范围后从历史路径仍能取回。课堂 `pages.py` 实际验证的是本地直推和近期回读，没有经过文件采集，也没有模拟跨机房持久化。说清这一点，比把每个组件名背熟更有用。

**追问：客户端超时后你会马上重发吗？** 先看该批可识别的事件范围、可回放性、重试代价和发送组件的既有策略。超时不证明没收。短时可重试失败要限次、退避并打散时间，格式错误先隔离处理，不把坏批无限重投。需要可靠逐笔追踪时用业务流水和受控重放记录核对，不把一般日志接入描述为端到端只写一次。

### 第七问：在查询框点运行，到屏幕出现结果，要经过哪几站？

**参考答案**：先检查入口。界面把数据源、租户上下文、时间范围、表达式和结果限制转成请求。查询前端根据实际配置做校验、拆分、缓存利用和合并，可能通过独立调度器排队。Querier 即查询执行组件，按计划读取近期接收端数据、存储端的索引和相关块，应用筛选、解析或统计，把分片结果交回去合并。界面最后还可能做排序、单位换算、过滤和展示截断。小进程里多个角色合在一起，别强行画成每一步都要跨网络。

我会用两个时段做分叉诊断。相同标签和查询逻辑，最近几分钟正常，昨天慢，先比较两次读取的体积、索引与对象读取的耗时、缓存差异和历史格式。昨天正常，刚才的材料却没有，先看最近的写入与接收节点可见性。近期和历史并不总是硬切成两半，同时读两边再合并也可能是正常路径。

**追问：接口已经返回了，为什么页面还卡？** 把请求的排队、执行、传输字节、浏览器解析和渲染拆开量。若服务端结束很快但送回大量超长行，查小页、限制显示字段并保留原始受控取证入口。若接口直接失败，页面把它画成空图，则先恢复错误提示与可见性。不要只用用户感受到的总时长推断后端节点不足。

### 第八问：分发器和接收器分了工，为什么加一倍分发器还在拒写？

**参考答案**：分发器像按规则查验和分拣信封的总台，接收器像持续维护各流近期材料、组织成块并交往长期保存的库房。扩前者可以补总台处理能力，却不会自动增加同一股流能承受的速率、租户配额或库房可用磁盘。碰到拒写先看状态、原因字符串、对应租户和发生节点，确定是哪一道门没有放行。

比如总量没变，某个开发把三十间房的标签统一改为同一个值，许多数据涌到一股流。此时看集群总处理器使用率可能很低，但最热一股已受限。另一种是同样总量，却给每页加不同标签，活跃流太多也可能被挡。两个方向的修法几乎相反：前者要恢复有意义的稳定区分、核对分片，后者要移走无限变化的字段并等待旧状态按规则消退。

**追问：怎么判断你的修法没有只是把错误藏进队列？** 对比源端新增、采集端待发及最老年龄、成功与丢弃条数、后端接收拒绝原因，同时抽查新编号到查询可见的时间。请求错误降下来但积压一直涨，说明压力还未解除。恢复时限制回放速度，以免旧批抢掉新批份额，另记没有可靠来源可以补齐的时段。

### 第九问：查询前端和执行器哪一个该扩容？

**参考答案**：查询前端负责组织一次查询，执行器负责真正把数据找来算出来。独立调度器存在时还要单看队列。总时长有一部分花在等人接单，另一部分在拿索引、读块、解压、做匹配、聚合和送回结果。只知道“这一张面板花了二十秒”不够决定扩谁。

假定同样十五分钟的查询，平常排队零点二秒，处理两秒；今天排队十六秒，处理仍两秒。先看并发面板、租户公平限制、可用执行槽位和调度器连接；再确认下游存储是否有剩余。若排队仍零点二秒，处理却变成十八秒，比较扫描字节、命中块、解析表达式和存储读延迟。要是同样数据同样查询，只是一个超长正则改成前置字样加字段解析就恢复，增加前端进程未必是好投资。

**追问：把一个月的查询拆成越多小段越快吗？** 拆分可以利用并行和可用缓存，也会放大请求数、排队、合并成本和对对象存储的并发压力。并行度已经碰到下游上限，继续拆会影响其他人的短查询。用同一批数据做有限并发下的对照，比较总消耗和多个租户的尾部延迟，保留撤回参数。不要只展示自己那一条快了几秒。

### 第十问：Compactor 是不是重新把日志压缩一遍？

**参考答案**：这个词容易让人想到给正文再压个文件包。在本课的索引方案中，重点是后台整理索引，合并零散索引文件，降低后续处理大量碎片的负担；开启相应能力后还负责按保留或删除流程处理数据。它不负责逐行接收今天的新日志，也不是设置了保留天数就会在零点把所有过期内容同步抹掉的闹钟。

举一个时间差。十点索引中的过期引用已处理，旧目录还可能被某些读取端缓存；要等标记与延迟清扫按配置推进，底层对象才可能实际回收。工作目录与删除标记的可靠性、对象存储的访问权限、任务是否有进度、回收速率能否追上到期速度都要关注。查不到和不再占用空间是两个验收项。

**追问：后台任务停了，今天还在成功写入，可不可以月底再管？** 先算索引碎片增长、任务积压、空间余额、保留合规期限和重启追赶所需时间。长期拖延可能推高读放大、成本和合规风险。先确认任务领导与实例状态、最近完成的时间、错误与访问权限，按该版支持的方式恢复，不随便并排拉多个会处理同一批标记的实例，更不要手工清标记假装任务完成。

### 第十一问：Ruler 为什么不能换成一个始终开着的看板？

**参考答案**：Ruler 是按计划评估规则的组件。人打开看板时才刷新，浏览器关了就没人盯着；规则需要服务端按明确的间隔持续执行。告警规则判断哪些分组满足条件，记录规则把重复需要的计算变成可供后续使用的时间序列，实际要配置相应的写出去向。两者有不同的结果，不能以为写了记录规则就会通知手机。

以北室为例，我会分别看有效状态样本数、错误占比和状态缺失比例。有效样本很少时，哪怕百分比高也要结合严重性和独立业务信号。若突然全无样本，原本错误率规则可能不再给出一组数，还要看采集健康和规则自身的运行错误。规则查询不能因每一页都分组而制造成千上万条告警。看[告警和记录规则](https://grafana.com/docs/loki/latest/alert/)时，把评估、结果写出和通知三栏分开读。

**追问：窗口五分钟，条件持续十分钟，多久能收到？** 每个评估点先算最近五分钟的条件，同一组身份满足后还要在后续评估中维持到设定持续时间。首次评估对齐、日志到达延迟、计算耗时和通知分组等待都会改变实际收到的时刻。不能机械相加就保证第十五分钟送达。用有开始与恢复时刻的测试序列逐点评估，验证断续失败、分组变化和无样本时各自的状态。

### 第十二问：读出 `{app="api"} |= "ERROR"`，它能直接数接口失败吗？

**参考答案**：当前租户和时间范围是外面的条件。大括号里的 `app="api"` 指定程序标签要等于这个值。后面的 `|=` 要求一行中含有连续的大写错误字样，区分大小写。它是日志检索，不是独立完成了错误事件计数的指标表达式。没有这个标签、只有正文含这段程序名的记录，在第一步就可能被排除。

用旧机那三张纸做反例。正常状态的说明写着“此前错误已修复”，刚好被捞到；真实报错的那行用了小写，反而落下。即使用忽略大小写的正则把两行都找回来，仍然不等于找到一张明确的失败回复。如果一件异常打印三段、同一次调用重试两次，行数、尝试次数、最终失败件数还会继续分开。

**追问：什么场景你会保留这句简单查询？** 值班初筛、已知某个版本会打印固定标志、查某次受控测试的确认文字，都适合作为低成本线索。要做业务告警，改用合同明确的状态字段或独立指标，保留格式损坏计数。如果某条固定标志本身就是由业务保证每次失败只写一次的事件，也要经版本变化、重试和采集重复验证之后再拿来计数。

### 第十三问：什么时候用 `| json`，什么时候用 `| logfmt`？

**参考答案**：先拿一条本该命中却没有命中的脱敏原始行，看这行的正文究竟用什么约定组织。大括号对象、键用双引号、值里还嵌了其他对象，可以用对象解析，必要时显式指定 `reply.status` 这种路径取出状态。按空格分隔键值对、带空格的值用引号围住，则先试键值解析。两个操作都是查询时把字段提出来，好供后面过滤、分组、数值统计使用，并不会改写已经保存的那一行。

举个容易说错的情况：程序把整个业务对象放在外层的 `message` 字符串中。第一次解析可能只拿到消息文本，并没有自动把里面那段文本再当成业务对象。需要看原始转义和实际输出，再决定是否提取该文本作为下一阶段输入，或在采集侧统一。每多一层都要用正常、转义、截断、缺字段各一条做回归，并量查询代价。

**追问：解析器没报错，为什么状态全空？** 先查字段名大小写、路径、冲突后缀和字段本来是不是空。再查宽松键值解析是否跳过了坏对、旧版本是否换了分隔符。用旧键有值数、新键有值数、两者同时存在和两者都空四种证据核对。`versions.py` 里全能解析，却有两张新纸不再带旧键。单看解析异常数不能发现这种变化。

### 第十四问：从日志计算“各房间最近五分钟的失败率”，你会怎么写？

**参考答案**：先把业务要求改写成可算的问题。假如这一类服务的每行就是一次已完成的尝试，合法有明确结果的回复只可能是二开头或五开头三位码，要求按房间算尝试错误占比。我会分两次先查分子与分母，确定两个结果只保留同一个分组维度，再组合。下式是课堂合同的五分钟示意，不要直接拿去替代真实系统的告警；本机实验每次都会新写一册，多轮查询若不加当轮记号就会混在一起。

```logql
sum by (zone) (
  count_over_time(
    {app="bindery",env="lab"} | json | __error__="" | code=~"5[0-9]{2}" [5m]
  )
)
/
sum by (zone) (
  count_over_time(
    {app="bindery",env="lab"} | json | __error__="" | code=~"[25][0-9]{2}" [5m]
  )
)
```

若限定为最初那十一张纸，北室有五张合法，其中三张五开头，结果是百分之六十；南室有三张合法，一张五开头，约百分之三十三点三。合起来按张计是四除以八，不能拿两个房间百分比做简单平均。两个结果相除按相同标签匹配，分子留下了多余字段、分母没有，可能对不到。

**追问：一个房间没报错，图为什么没有零？** 没有符合条件的日志时，分子可能根本没有那条时间序列。要以确实存在且有效的分母组为依据，为对应的无错误组补零；不能用一个不带房间标签的常数假装所有房间都在正常工作。区分完全无流量、没有有效回复、数据管道故障，另给覆盖率和最低样本数。若可能有四开头的码，本题分母定义要先重谈。

### 第十五问：一条 LogQL 要查两分钟，第一刀会改哪里？

**参考答案**：先保存查询本身、时间段、租户、步长、返回限制和慢在什么地方。选一段可复现的短区间，记录排队、处理、扫描字节、命中流数和结果数。若原来扫三十天只为找昨天发布附近五分钟的报错，先缩时间和稳定标签范围。若目标是新旧设备共有的字样，用不会漏掉目标的简单行过滤先缩内容，再挑要用的字段解析；避免在大批未筛选材料上先做昂贵的正则和全量字段提取。

如果是统计，确认最后到底要按哪一两个维度看，避免临时编号进入结果分组。日常相同窗口被重复计算，可以评估记录规则或合适缓存，明确多快必须看到新数据。若是确需审计的大范围取证，分批安排低干扰的时间和资源预算，不能为了图快私自缩小应查范围。

**追问：把显示上限从五千改成五十，为什么仍慢？** 返回少并不保证候选少。找很稀有的一条，系统可能读了大片候选才发现没有；指标聚合也可能必须读完整个窗口。减小上限有利于传输和展示，但要用实际扫描与执行证据判断计算有无下降。优化前后把同一小样本的命中编号、负例和边界时间对齐，先证明没把问题改成另一个问题。

### 第十六问：调用方给了一条工作号，说日志丢了，你从哪查？

**参考答案**：先记工作号的授权范围、来源程序、房间、发生时间和时区，留一条同来源能搜到的对照。确认他看到的是接口错误、超时、成功但空，还是页面只显示最新一百条。核对实际数据源和租户，按窄窗口只查已知稳定的索引标签，放掉正文和解析条件，再逐段加回。若能看到原文，先修字段、时间精度、结果上限或导出游标，不能让业务重做一次来“验证”。

窄窗原始查询也没有，就回源核对是否真打印、文件轮转是否赶上、读取位置、采集过滤和多行合并、时间戳究竟取自哪里、批次有没有被拒或丢弃。按记录编号把最后有证据的一站和第一处未知分开。已有接收证明时，再转向近期接收端、持久路径、保留与索引变更，不把所有“没搜到”都说成采集器停了。

**追问：查了一个小时都没有，你能宣布永久丢失吗？** 不能。一个小时是搜索成本，不是覆盖证明。写清已查时段、数据源、标签代际、原始返回限制、迟到窗口、可恢复来源和下一次复核时间。若源文件已过期、后端拒绝证据与缺口匹配、其他授权副本也查无恢复途径，报告的仍应是“在这些已核对范围内无法恢复”，同时说明影响和预防措施。

### 第十七问：怎样证明是高基数伤害了集群，不只是日志量太多？

**参考答案**：基数是某个范围内不同取值或不同组合的数量。讨论流时要限定租户和时间段，统计完整流标签组合，不是把所有字段名字数一遍。假设二十个应用、三套环境、五个房间，如果每种组合都能出现，最多三百种；若一个应用固定只在一个房间运行，实际就少得多。反过来，只有一个名叫任务号的字段也可能每天带来百万种不同值。

我会对照发布前后的字节量、每秒行数、活跃流、新流产生速度、每股流平均行数、块写出原因和大小、接收内存、索引与对象请求量。如果字节量差不多，新流却突然暴涨、每块很小，才更支持标签变动解释。若流数稳定而字节翻倍，重点查大消息、异常风暴或新增来源。同一批受控样本分别按旧新标签送往隔离环境，比较同样问题能否查到及其代价，比只看相关曲线更有说服力。

**追问：把所有标签合成一项，基数就小了吗？** 若只是把请求号和应用名拼成一个字符串，每个不同组合仍然不同，甚至更难按应用筛；若把所有值统一成常量，又可能造出过热的单股流。优化应移走不适合作为流身份的维度，保留对常见查询有筛选力且分布合理的稳定维度，观察流与查询两边的成本，迁移期间兼容旧标签。

### 第十八问：新集群还装 Promtail 吗？有旧配置怎样交接？

**参考答案**：按 [Promtail 官方状态](https://grafana.com/docs/loki/latest/send-data/promtail/)，它在二〇二六年三月二日结束生命周期。历史资料仍适合理解原有管道，新项目优先评估仍在维护的 Grafana Alloy，或按团队的标准化采集链路选择经过兼容验证的方案。已有进程能继续跑，不表示它还在得到更新。也不应仅为更换产品名就把所有节点同时停掉。

先把旧配置按行为翻译。它发现哪些文件或容器，如何识别多行、决定时间、取字段、脱敏和丢弃，最后使用什么租户、标签和重试策略？保存几组边界样本，转换后的配置先在独立测试输入上运行，再让两套结果到不同的测试去向，按编号、内容归属和发送时刻核对。尤其测试轮转、重启、最后一段没换行、位置损坏和短时断网。配置工具能给起点，行为一致要靠样本。

**追问：切换时两套采集器并行一分钟是不是最安全？** 若共同发送到同一份正式结果，可能重复计数、重复通知；若同时写同一进度文件，也不能假定格式和时序兼容。要规定谁是当前正式发送者，谁只走隔离观察，切换时记录两边的最后确认编号、可回放起点和原文件保留时间。出现缺口回到保留好的旧路径时，先看新路径到底已经送了哪一段，再决定重叠处怎样核对。

### 第十九问：Loki 里的异常怎样到 Alertmanager 再到人？

**参考答案**：先用明确的表达式和分组键得到数字，规则评估器按间隔求值并维护每个告警实例的状态。达到设定条件后，按配置把告警送给 Alertmanager，即负责告警接收、路由、分组、去重、抑制和静默处理的组件。它再按路由送到规定的接收端。它不负责替 Loki 读取正文算出那四条错误，也不知道哪本书最后修复成功。可以对照 [Alertmanager 的职责](https://prometheus.io/docs/alerting/latest/alertmanager/)核对这条分界。

设计标签时用服务、环境、严重程度等稳定身份，工作编号、当前数字和查证链接放在适当的说明处并脱敏。若把每次变化的错误数当作告警身份的一部分，每轮评估可能形成新实例，持续等待与分组很难按预期工作。上游已明确宕机时可以按预案抑制从属的重复通知，但要保留其他独立风险和用于排障的记录。

**追问：面板红了，值班手机没响，要重启谁？** 先对照面板与规则的租户、时间和表达式，查规则是否加载、评估是否失败、是等待中还是已触发。再核对发送错误、接收端是否看到这组标签、匹配哪条路由、是否被静默或抑制、分组还要等多久、最后通道有没有投递回执。用获准的测试接收端验证触发和恢复各一次，避免把全员告警当试音器。

### 第二十问：让人工智能助手读 Loki 就能自动找到根因吗？

**参考答案**：日志让智能运维分析拿到具体发生过的异常文字、调用编号、版本和时刻。它适合补充指标曲线缺少的细节，缩小待查范围，给出几个有证据支持或反对的候选原因。它同时会受采样、敏感字段处理、延迟、重复、格式变化和上限影响。最常出现的一句，可能只是每次失败都会被许多调用者重复打印的下游症状。

我会让助手按已授权的服务和时段取少量脱敏样本，记录查询条件、覆盖窗口、命中数量和未知项。把新出现的错误类型与发布前相同流量段比较，按工作号关联调用路径，检查独立入口计数与下游队列；同时找一个没有受影响的房间作为反证。输出里每个候选都要写能推翻它的观察。若只有新版本读不到旧回复码，能解释面板变零；如果未升级的房间同样变慢，单靠字段变化解释不了业务事故。

**追问：怎样证明助手真的在帮忙？** 用有事后复核记录的历史事件回放，只给当时能拿到的材料，避免把最终结论提前喂入。比较原有查证手册与加入助手后的定位耗时、候选命中、无证据断言、越权取数和误操作建议。把查不到时主动说明缺口也纳入评分。它可以起草时间线和下一条只读检查，但恢复操作仍按明确权限、预案和回退条件处理。

## 毕业题：借展照片有八行操作记录，究竟要联系几位经办人

### 新合同先读两遍

临时展览的照片修好后，需要交给另一套程序发布。四张照片甲乙丙丁分别由四位经办人负责。每次尝试有独立编号，一次尝试的同一份回报可能沿两路送到。两条记录的照片和尝试编号都相同，而且关键内容一样，才能当作重复回报。若同一编号下内容冲突，暂列待核，不准悄悄保留最后见到的那份。

照片甲记为 `A`，乙、丙、丁依次记为 `B`、`C`、`D`。题外的权威调度台已经独立核实：甲和丁各有两次尝试，乙丙各有一次，本轮已经封账，无第三次。每张照片按从一开始的递增序号重试，最后一次决定本轮结果。新题中只会出现二百和五百零三两类码，二百表示本次正式交付成功，五百零三表示交付失败。遇到缺回报、冲突或合同外的情况均需核查。题设提供这些保证，才允许你讨论本轮最终结果。现场没有权威台账，就不要凭某个最大编号猜已经结束。

请先把下面八行交给同桌。同一秒的纸都取回，不要凭到达时间猜第几次。每行的行号只是区分这封回报，和尝试号不是一回事。

| 行号 | 到达秒数 | 照片 | 第几次尝试 | 回复码 |
| --- | ---: | --- | ---: | ---: |
| r1 | 1 | A | 1 | 503 |
| r2 | 2 | A | 1 | 503 |
| r3 | 3 | B | 1 | 503 |
| r4 | 3 | C | 1 | 200 |
| r5 | 3 | C | 1 | 503 |
| r6 | 4 | A | 2 | 200 |
| r7 | 5 | D | 2 | 200 |
| r8 | 6 | D | 1 | 503 |

先写下四个答案。记录中直接命中错误码的有几行？按照片和尝试号归拢，有多少组能确定那次失败？需要按已知最终失败联系几位经办人，另有几位需要核对？若上一位同事坚持“最后到达就是最后一次尝试”，哪张照片能当场推翻他的办法？

### 自己编排这次核账

先只看思路，尽量自己写一版。按流标签和批次圈住本轮，先检验八封回报是否齐备，再做按码查询，把结果同独立手算的行号比较。下一步回到**所有**回报，不能只拿错误行算最终状态。每个尝试的所有不同回复码装进一只小袋。袋子空了、超过一种、唯一那种不在合同内，均按待核；最后按调度台给的尝试总表检查。用 `divide.py` 在不超过四行的小页里验证相同时间的三封回报不会悄悄消失。

下方参考程序 `frames.py` 在本机实验里只报计算结果，不接入任何通知功能。`defaultdict(set)` 表示第一次用到某只小袋时自动给一个空集合；相同的码再放也只有一种。用集合只适合回答“出现过哪些不同内容”，原始行号和条数已经另存。若合同里还要看交付地址或金额，这些也属于需要比较的内容，不能只拿码做去重。

```python
from collections import defaultdict
from pages import ready, write, fetch, ids, time, json
from divide import audit

expected = {"A":2,"B":1,"C":1,"D":2}
calls = [
    (1,"A",1,503),(2,"A",1,503),(3,"B",1,503),(3,"C",1,200),
    (3,"C",1,503),(4,"A",2,200),(5,"D",2,200),(6,"D",1,503)
]

def verdict(records):
    bags = defaultdict(set)
    for x in records:
        photo, n = x["photo"], x["attempt"]
        if photo not in expected or n not in range(1,expected[photo]+1):
            raise ValueError("unexpected job")
        bags[photo,n].add(x["code"])
    result = {}
    for photo,last in expected.items():
        result[photo] = "review"
        if all(bags[photo,i] in ({200},{503}) for i in range(1,last+1)):
            result[photo] = "ok" if bags[photo,last] == {200} else "failed"
    return sum(v == {503} for v in bags.values()), result

ready()
a = (int(time.time())-30)*10**9
b = a+7*10**9
token = str(time.time_ns())
values = []
for i,(sec,photo,n,code) in enumerate(calls,1):
    obj = dict(batch=token,photo=photo,attempt=n,code=code)
    values.append([str(a+sec*10**9),json.dumps(obj),{"sheet":f"leaf-r{i}"}])
write([{"stream":{"app":"exhibit","env":"lab"},"values":values}])
sel = '{app="exhibit",env="lab"} |= "'+token+'"'
rows, gaps, _ = audit(sel,a,b,4)
assert not gaps and ids(rows) == [f"r{i}" for i in range(1,9)]
bad = ids(fetch(sel+' | json | __error__="" | code="503"',a,b))
print("bad lines", bad)
assert bad == "r1 r2 r3 r5 r8".split()
objects = [json.loads(row[1]) for _,row in rows]
n_bad, result = verdict(objects)
print("attempts", n_bad, result)
assert n_bad == 3
assert result == {"A":"ok","B":"failed","C":"review","D":"ok"}
assert verdict(reversed(objects)) == (n_bad,result)
short = [x for x in objects if not (x["photo"]=="D" and x["attempt"]==2)]
assert verdict(short)[1]["D"] == "review"
```

请把第一行的五个行号与第二行的三次失败并列读。一次真实失败可以有重复回报，一张显示失败的纸也可能来自同一尝试的矛盾回报。所以看到五个错误字样与能证明三次失败，可以同时成立。

甲的两条五百零三说的是同一次尝试，第二次二百已成功。乙第一次失败且没有被安排重试，这一轮能确认失败。丙的同一次尝试既说二百又说五百零三，没有规定谁更可信，交给经办人查权威回执。丁的第二次成功先送来，第一次失败后送来，按到达时间挑最后一条会把丁误报。答案是明确失败联系乙一位，另请丙一位核对，不能混成“两位确定失败”。

最后两个检查各有任务。把八张倒过来再算，结果不变，证明本题的算法没有偷用取回顺序。暂拿走丁的第二次回报，虽然其余记录中丁只有失败，由于调度表说还有第二次，就只能待核。若你的方案此时依旧判失败，就在缺证据时替别人下了决定。注意这一步只改了交给判定函数的内存清单，库里的纸还在。

### 加试：一张挂号信改了结论

在 `frames.py` 的副本末尾补下面几行，缩进从行首开始。它们接着使用上文的 `objects`，不需要重新向库写第三种格式。这次假定乙的另一份迟到回执却写着二百，丁又送来一次内容相同的第二次成功回报。动笔之前先写下新的确定失败尝试数和四位经办人的处理意见。

```python
amended = objects + [
    {"photo":"B","attempt":1,"code":200},
    {"photo":"D","attempt":2,"code":200}
]
bad_after, report = verdict(amended)
print("revision", bad_after, report)
assert bad_after == 2 and report == {
    "A":"ok","B":"review","C":"review","D":"ok"
}
```

乙第一次现在有两个不同的结果，明确失败只剩甲一、丁一这两次，其中没有一件最终失败可以确认。乙丙都需核对。丁第二次虽然又来一封信，并没有新增一次成功尝试。把原报告和修订报告并列留存，说明引起变化的是哪份证据、何时补到、谁需要重新收到通知。不要为了让旧报告显得一直正确就覆盖原始记录。

### 给自己出一道不得分的题

有人递来一份查询截图，只显示五条错误，底下有“查看更多”，没有租户、时间和查询表达式。让你当场给出成功率。正确的第一句话是什么？“我能确认截图展示了五条符合某个条件的记录，分母、覆盖范围和重复关系还不知道。”接下来请对方提供被允许查看的时间、来源、完整表达式和业务口径，再拿一项独立总量交叉验证。若补不齐，写下能确定什么、哪部分暂不可答。没有证据就报出一个百分数，即便蒙对也不算过关。

把自己的学习分成四次验收。第一次闭上电脑，能拿十一张纸解释为什么有人找到八张、有人找到五张错误。第二次另建实验目录，只看清单，重新把十一张写进去并查清北五、北六、南四的不同问题。第三次请同桌把一个标签改名、把一张纸移到边界、把一条新格式记录混进旧材料，自己找出是哪一道条件失去了覆盖。第四次，让同桌扮演业务负责人，你得在一张纸上写清影响范围、证据、建议动作、停止条件和回退后的验收。哪一关只会背结果，就回该处换一个输入再做。

### 停机、整理实验与 GitHub 学习证据

全部练习做完，先让第二窗口的脚本正常退出，再到运行 Loki 的第一窗口按一次 `Ctrl+C`，等它交还提示符。回第二窗口沿用先前记录的进程对象，核对原进程以及约定两个端口。这里是只读检查，不关闭其他应用。

```powershell
Get-Process -Id $mine.Id -ErrorAction SilentlyContinue | Select-Object Id, Path
Get-NetTCPConnection -ErrorAction Stop | Where-Object { $_.LocalPort -in 37113,37114 } | Select-Object LocalAddress, LocalPort, State, OwningProcess
```

正常结束时不再看到原实验进程和两个监听号。断开后的连接还可能暂留，先等它们自然退出。若仍有输出，先核对进程的完整位置和归属，端口或进程号可能已被重新使用，不按名称批量结束。若想保留实验以便复看，程序停下后把数据目录只留在这台实验机上即可。若明确不再需要，确认程序已退出、路径在你新建的专属学习目录、里面没有其他人的文件，再用文件管理器把本次解压的 `lab`、下载的压缩包和 `loki-lab-data` 移到回收站。需要重现实验时用原配置和合成代码在新的空目录再建，别把已运行过的目录冒充干净现场。

交一份别人能复核的小项目。说明页写明平台、版本、校验值、启动目录、就绪判断与停机方法。程序放清单和脚本，注意加试那几行要接在毕业程序末尾。证据目录只放合成输出、自己画的时间数轴和去掉本机身份信息的对照表。另写一页事故记录：错误假设、被哪条编号推翻、为何采取当前修法、有没有没查到的材料、下一次换版本如何验。不要提交程序二进制、数据目录、预写记录、真实日志、账号、访问令牌和内部路径。

如果让你选最值得展示的三张图，我会选同一组记录被错误导出八张与正确取回十一张的对照，北五夹带转换错误与严格筛选四张的对照，毕业题从三次确定失败修订为两次的对照。它们分别证明你能检查时间边界、解释字段语义、在新证据到来时及时修订结论。真实多机房切换、权限验收和保留回收仍需在授权环境另做演练，学习记录请明写“只做过设计推演”的部分。
