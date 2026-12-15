## 实战工作坊：哪扇快递柜门卡住了，为什么三份搜索结果互相矛盾

### 先给你一张投诉单

一个校园里有三处自助快递柜。每天晚上，值班员把当天的故障单送给第二天来维修的师傅。今天师傅只提了一个小要求：“请把**西门那排柜子开门卡住**的单子给我，别把东门卡住、西门只是换灯的也发过来。我还得知道卡住过和现在仍卡住的各是哪几件。”

小严把要求写进搜索框，看见一条记录里既有西门，又有卡住，便打印交班了。师傅赶到西门却发现，人家只是换灯。小严很委屈：“我搜的是西门**并且**卡住，两个条件在同一张单上都找到了，为什么还错了？”

这就是这堂课的主角。我们暂时把服务器放到一边，先请你坐到维修台，在桌面铺四张纸。每一张代表一份工单，里面可以记好几次检查。纸上的分号隔开两次检查。每次检查写明地点、诊断和先后顺序。

| 工单 | 第一次检查 | 第二次检查 |
|---|---|---|
| 甲 | 西门，正常 | 东门，卡住 |
| 乙 | 西门，卡住 | 西门，正常 |
| 丙 | 西门，卡住 | 南门，换灯 |
| 丁 | 东门，正常 | 没有第二次 |

先遮住接下来三段，分三行写下答案。一，哪张纸上同时出现了西门和卡住？二，哪张纸有一次检查确实记着西门卡住？三，只看每张单里最后一次**针对西门**的有效检查，哪一张还该交给师傅去处理卡住？

第一行是甲乙丙。把手指按在甲这张纸上，左手能找到西门，右手能找到卡住。第二行只剩乙丙，因为必须两根手指按在同一次检查上。第三行只有丙。乙后来检查同一地点已经正常，丙最后写的是南门，不能用南门的换灯结论替西门解除卡住。

再加第四行：“所有检查都正常的工单”。丁只有一次就够，甲乙都出现过卡住，丙两次都不是正常。如果戊还没做检查，能不能把它列为正常？值班约定是至少有一次有效检查，而且没有任何异常。按这个约定不能。问“没看见异常”和问“看见它正常”中间，隔着一次检查。

把这个规则记在交班纸最上面。后面我们会故意写出能通过语法检查、却把甲送到师傅手里的查询。如果你能在执行之前就预测它会多哪一张，已经比只会照着敲命令多走了一步。

### 今晚的验收到底是什么

老师把任务分成三个晚上，你可以按自己的精力拆得更细。第一晚只用一个柜门的四条留言，找出同一批里没写进去的那条，证明一条记录在原文里有字、搜索里却找不到是怎么回事。第二晚把四张维修纸交给两种不同的存法，让错误答案真的出现，再演示怎样选中**同一次检查**。第三晚做交付：一边来新单一边打印旧单，算三个片区最常见的故障，考察有人同时改纸、少交一份或者旧数据晚到时怎么补救。

交卷不要交一张绿色的健康页。我的验收工具是四个小信封：原始单号、逐条写入回执、带查询条件的命中单号、按业务规则判出的名单。两个信封数量相等也要倒出来比一比。若第一份丢了丙，第二份多了甲，总数没动，维修人却会跑错地方。

第一次上机也许会卡在下载、运行环境或符号上。没关系。每次上机之前，先在纸上写明哪一件应该被拒收，哪一件应该能搜到。暂时没有 Windows 的同学可以完成每节的桌面题与答辩。只做过桌面题，就把项目记录写成“按样本推演”，等真正运行过再把终端回执补进去。

### 先学会顺着官方资料找答案

这回路线和前面那张组件图不一样，按你手里**缺哪份证据**找资料。机器还没坐到工作台，就读 [Windows 压缩包安装](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/zip-windows.html)里的目录、前台运行和配置位置。写入接口收到的回信不对，就看[批量接口](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-bulk.html)中一项动作怎样对应一项结果，再查[刷新与可见性](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/indices-refresh.html)。不要先去研究排行榜。

如果搜出一张实际上不该来的单子，先看[对象数组如何摊平](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/nested)，再看[嵌套查询里的否定条件](https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-nested-query)。一个讲存的时候保留了什么，另一个讲问的时候由谁满足什么条件。它们不能互相补位。

负责批量导出的同学保存[分页说明](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results)。要统计各片区的同学并排放好[词项分桶](https://www.elastic.co/docs/reference/aggregations/search-aggregations-bucket-terms-aggregation)和[组合分桶](https://www.elastic.co/docs/reference/aggregations/search-aggregations-bucket-composite-aggregation)。后者能一页页取分组，和前者只想先拿几个大组是两道不同的题。回到那张投诉单，你会发现，先分清想找的是纸、纸上的一行还是整个片区，查文档的速度能快很多。

## 第一个晚上：建立你自己的维修台

### 实验先画一圈边界

如果你已经做过前面的容器实验，这次仍请换一张空桌子。两份实验不用共享数据，也别把容器名、目录或端口直接套过来。这条路线用一台自己可以独占的 Windows 十一、六十四位英特尔或兼容处理器电脑，一个普通用户账户，两个 PowerShell 窗口，Python 3.12 标准库和官方压缩包自带的 Java 环境。无需安装后台服务、容器、网页管理工具或第三方程序库。预留数个吉字节的磁盘和约三至四个吉字节的空闲内存，有条件可多留。这个建议针对下面的小数据，不是安装的通用下限。

这里的实验用教室自己编的数字，不写姓名、柜号、手机号和真实取件信息。**实验进程不开身份校验，只允许独占学习机的本机回环访问。** 同一电脑上的其他程序仍可能访问，因此多人共用电脑、业务主机、云服务器和存在外部转发的环境都不适合。不要修改原服务安全配置来配合本课，也不要为了连通而开放防火墙。不能保证隔离就只做纸面题。

先在文件管理器里新建一个空目录，例如 `D:\parcel-school`。看不到 D 盘时用自己有权写入的其他短路径，两处命令中的目录都要跟着换。只用这一个新目录，已有同名文件就换一个没用过的目录。打开“查看”里的文件扩展名，避免把程序存成以 `.txt` 结尾的文本文档。

在第一个 PowerShell 窗口依次运行下面各行。前两行进入目录、确认当前地址，第三行看这个目录是否真的空。第四行确认解释器。后两行看有没有外部设置会改变本次启动、两个指定端口是否已有主人。

```powershell
Set-Location -LiteralPath 'D:\parcel-school'
Get-Location
Get-ChildItem -Force
py -3.12 --version
Get-ChildItem Env: | Where-Object { $_.Name -like 'ES_*' } | Select-Object Name
Get-NetTCPConnection -ErrorAction Stop | Where-Object { $_.LocalPort -in 39226,39326 }
```

你应该看清自己的目录和版本，在最后两项看不到冲突。出现红色错误不能当作空结果。尤其是 `ES_PATH_CONF`，这个变量会影响程序去哪里找配置；发现已设定就先停下，改用独立的学习环境。不要让你刚解压的程序去读取旧机器的配置。端口被占用也先停，不结束别人的服务。后面启动前再检查一次。

`py` 是 Windows 的 Python 启动器。若它找不到 3.12，先对照 [Python 环境与第一段程序](../foundation/python.md)选择已安装的解释器。没有注册到启动器的独立版本也能用，可以输入 `& 'D:\工具\Python312\python.exe' --version`，把路径换成实际位置。后续用 `&` 连同引号内的路径替代 `py -3.12`。检查返回的版本，不要依赖双击文件时系统碰巧选中的程序。

### 下载完有个长数字，要对比什么

从上面链接的官方安装页选择这次固定使用的 `elasticsearch-8.19.26-windows-x86_64.zip`。页面可能更新，这里给出[这版压缩包](https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-8.19.26-windows-x86_64.zip)和[相应校验文件](https://artifacts.elastic.co/downloads/elasticsearch/elasticsearch-8.19.26-windows-x86_64.zip.sha512)。下载到刚才的新目录，保留文件名。这里锁版本是为了复现实验，不代表推荐用它上线。

你可以把校验值理解成对文件全部字节算出来的一串指纹。下载后少了一个字节，名字可能完全没变，指纹通常已经不同。核查必须依赖可信来源的校验文件，若包和指纹都来自同一个陌生转存，自己比对成功也不能确认来源。

```powershell
$zipName = 'elasticsearch-8.19.26-windows-x86_64.zip'
$expected = ((Get-Content -LiteralPath "$zipName.sha512" -Raw).Trim() -split '\s+')[0]
$got = (Get-FileHash -LiteralPath $zipName -Algorithm SHA512).Hash
if ($expected -notmatch '^[0-9a-f]{128}$' -or $got -ne $expected) { throw 'checksum mismatch' }
$got
```

最后一行这次应得到下面的指纹，字母大小写不影响。若文件名含浏览器添加的序号，先确认实际下载的是哪一份。遇到校验失败、返回网页而非压缩包、版本或操作系统不同，停止，不要跳过判断运行。

```text
21f9c0d251e46f185a36e22b8b1b1492313bf445c688e314116adc666ebd204cb6043b533d3d2b47e62561e01a63a792aec937a98e711b1f24d46e590d47cdbc
```

核完再执行。第一行将压缩包展开到一个新文件夹，不要重复解压覆盖。第二行进入带版本的子目录，第三行检查要用的配置是否只有注释和空白。

```powershell
Expand-Archive -LiteralPath $zipName -DestinationPath '.\engine'
Set-Location -LiteralPath '.\engine\elasticsearch-8.19.26'
Get-Content .\config\elasticsearch.yml | Where-Object { $_ -match '^\s*[^#\s]' }
```

我们用的是原始分发包，启动前不应有另一套生效的设置。若第三行已经出现实际配置，特别是对外监听地址、已有数据目录或集群信息，先停下来确认拿的是否是一套从未启动过的干净文件。Windows 遇到路径过长时优先缩短自己的课堂路径；没必要为实验改系统策略。

### 两个端口为什么不够写一个

在版本目录的 `config\elasticsearch.yml` 末尾另起一行，粘贴下面内容。保留原有注释，别动其他安装目录。用纯文本方式保存，文件名不再加后缀。这份配置只适用于上面画了边界的实验，不能搬到共享环境。

```yaml
cluster.name: canal-class-826
node.name: locker-one
discovery.type: single-node
network.host: 127.0.0.1
http.port: 39226
transport.port: 39326
xpack.security.enabled: false
xpack.security.autoconfiguration.enabled: false
xpack.ml.enabled: false
ingest.geoip.downloader.enabled: false
```

我们先看有名字的两行。`cluster.name` 是这一套搜索系统的名字，`node.name` 是其中这一个运行实例的名字。今天只有一个实例，后面仍然会有分片。就像只有一家档案室，里面也能放好几只柜子。指定 `single-node` 是明确告诉这个实验只建一个节点，不去等待别的同学来组成班级。它不承诺一台电脑坏了还有另一份。

接着用手指圈出三个数字。`127.0.0.1` 是本机回环地址。`39226` 是我们通过网页协议发请求的入口，`39326` 是节点间传递信息的入口。两扇门都要查，不能只看到浏览器走的那扇没有对外开放就算安全。即使你只计划做一次搜索，也不能把第二个入口忘在边界外。

最后四项是实验约束。前两项让本机合成数据课堂不启用登录校验和首次安全自动配置，因而后面用明文网页协议。默认安装和生产环境会有不同的安全要求，在已有环境遇到证书或身份问题绝不能照抄这里的做法。`ml` 指机器学习模块，今天不做模型分析。`geoip` 是根据网络地址推断地理信息的组件，在本实验里不用下载它的数据库。别把这些设置说成优化生产性能的秘诀。

再在 `config\jvm.options.d` 目录里新建 `lesson.options`，只写下面两行。这是 Java 虚拟机启动时要读的额外参数。虚拟机是实际执行这套程序的一层运行环境。这里分配对象的那片内存叫堆，两行分别规定初始和最大堆大小；我们固定为小实验所用的大小，减少不同机器自动选值造成的差异。

```text
-Xms512m
-Xmx512m
```

`512m` 并不表示整个程序只占这么多内存。你在任务管理器里还会看到程序本身、堆之外的缓冲和其他辅助进程，操作系统也需要内存来缓存文件。若电脑已经频繁换页、打开窗口都吃力，先关掉本次实验，不要继续加数据。真实容量要按自己的负载测，别用这个数估算生产。

### 启动要等到哪一行

回到刚才停在版本目录的窗口，核对它真的含有 `bin`、`config` 和 `jdk` 三个子目录。最后看一次端口，没有结果也没有异常，再运行最后一行。它会一直占着这个窗口，正是你想要的状态。

```powershell
Get-Location
Get-ChildItem -Directory | Select-Object Name
Get-NetTCPConnection -ErrorAction Stop | Where-Object { $_.LocalPort -in 39226,39326 }
.\bin\elasticsearch.bat
```

看到一屏英文时先找这几个标志。`version` 是实际运行版本，`pid` 是本次系统分给进程的编号，`using bundled JDK` 表示用了包里随附的 Java 开发工具包。`bound_addresses` 描述本地绑定地址，`started` 是节点启动的信号。这一轮机器在打印 Java 环境之后还做了不少初始化；几秒钟没有新字并不代表进程已经死掉。先看第一窗口有没有直接返回提示符、错误栈或被迫退出，再看同目录 `logs` 下以集群名开头的日志最后几十行。

这里插一段本机实遇的故障。第一次启动先出现“忽略 JAVA_HOME，使用随包工具”，后来却以 `NoSuchFileException` 结束，缺的是先前某个 Java 目录下的 `lib\dt.jar`。两行如果只留一行，你也许会建议重装整个 Java。其实第一行只回答“用哪个运行程序”，没有回答“启动时还要寻找哪些外部类库”。

我们保留了失败时的最后几行，看到库检查阶段的 `JarHell.checkJarHell`，再看当前环境变量 `CLASSPATH`，也就是告诉 Java 去哪里找程序类的路径列表。它含有对旧文件的引用，实际文件已经不存在。碰到这个特定现象，可以在**只给本次实验使用的新 PowerShell 窗口**进入刚才的版本目录，按下面的方法验证。没有此症状就跳过。

```powershell
$env:CLASSPATH -split ';' | Where-Object { $_ -match 'dt\.jar$' } |
  ForEach-Object { Test-Path -LiteralPath $_ }
```

如果确实列出了不存在的路径，确认刚才启动失败的实验进程已经退出并重新查过端口，再试下面的对照。不做全机设置，不在工作的终端改，不把环境变量里的内部路径贴到公共论坛。

```powershell
$env:CLASSPATH = $null
.\bin\elasticsearch.bat
```

变化只作用于这个窗口及它启动的子进程，退出实验、关掉专用窗口即可丢弃。第二次保留同一份压缩包、配置和堆大小，改变的是继承的类路径。结果这次出现了两个预期的本机端口，并且通过接下来的读写。这个对照支持“继承的旧路径干扰了本次检查”，并没有证明每一个启动慢的机器都和它有关。常见的另一个分支是目录不可写或端口冲突，报错里没有路径证据就不要套这个结论。

### 再开一个窗口，先把来接电话的人认对

下面所有程序放在最初的 `parcel-school` 里，和 `engine` 目录并列。**第二个窗口只进这一层**。继续使用普通用户。把这一段中的进程号换成自己第一窗口中版本行标着的实际数字。先看程序位置，再看两个本地端口和地址。若是其他目录的 Java、对外的地址、只能找到一个端口或归属无法确认，退回第一窗口按 `Ctrl+C` 结束本次实例，解决之后再做。请勿仅凭进程名称处理进程。

```powershell
Set-Location -LiteralPath 'D:\parcel-school'
$labProcess = [int](Read-Host 'pid')
Get-Process -Id $labProcess | Select-Object Id, Path
Get-NetTCPConnection -OwningProcess $labProcess |
  Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, State
```

请把 `LocalAddress` 当作本地地址，看清两个端口所在行都是 `127.0.0.1`。远端一栏的全零地址不是本机对外发布。这个实验环境遇到过状态列空白，所以不能只筛选某个状态再说“没有监听”。用进程号、程序路径、两个地址和第一窗口日志一起核对。确认一致后再发第一次只读请求。

```powershell
curl.exe --noproxy "*" --max-time 5 -i http://127.0.0.1:39226/
```

响应开头应当是成功的状态，正文里的节点名、集群名和版本号要和约定相符。这一步确认有人在正确入口应答；不能证明可以建索引、磁盘够用或整批工单能被搜索。遇到要求认证的响应就停，不要输入自己的个人密码；先判断是不是碰到了别的进程或不是这份新配置。连接被拒绝说明这一刻没有成功建立连接，和搜到了零张纸不是同一种失败。

### 做一个只会向实验节点发信的助手

新建 `pier.py`，意思是“交接台”。你可以先逐段看完再粘贴，也可以一次保存。后面多个文件用 `from pier import` 从这里借函数，不能把它改成 `json.py`，否则程序可能把你的文件当成标准库本身。编码选 UTF-8。第一次运行只读取服务信息，不创建工单。

```python
import json
from secrets import token_hex
from urllib.request import build_opener, ProxyHandler, HTTPRedirectHandler, Request
from urllib.error import HTTPError

class Fixed(HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("unexpected redirect")

local = build_opener(ProxyHandler({}), Fixed())
root = "http://127.0.0.1:39226"
prefix = "parcel-" + token_hex(5)

def ask(method, path, data=None, expected=(200, 201)):
    lines = isinstance(data, str)
    body = None if data is None else (
        data if lines else json.dumps(data, ensure_ascii=False)
    ).encode("utf-8")
    mime = "application/x-ndjson" if lines else "application/json"
    req = Request(root + "/" + path, data=body, method=method,
                  headers={"Content-Type": mime})
    try:
        resp = local.open(req, timeout=20)
    except HTTPError as exc:
        resp = exc
    with resp:
        obj = json.load(resp)
        if resp.status not in expected:
            raise RuntimeError((path, resp.status, obj.get("error")))
    if "timed_out" in obj and obj["timed_out"]:
        raise RuntimeError("incomplete: timed out")
    if obj.get("_shards", {}).get("failed", 0):
        raise RuntimeError("incomplete: shards failed")
    return obj

def verify():
    info = ask("GET", "")
    assert info["cluster_name"] == "canal-class-826"
    assert info["name"] == "locker-one" and info["version"]["number"] == "8.19.26"
    if not __debug__:
        raise RuntimeError("do not run with -O")
    print(info["name"], info["version"]["number"], prefix)

if __name__ == "__main__":
    verify()
```

```powershell
py -3.12 -B -X utf8 pier.py
```

正常会打印 `locker-one 8.19.26` 和一小段以 `parcel-` 开头的文字。`-B` 让 Python 不另写字节码缓存，`-X utf8` 让本次程序采用统一文本编码。不要用优化模式关闭断言；这里的 `assert` 相当于“证据不对就不签字”。打印的最后一段是为每次程序调用挑的随机前缀，这样反复做练习不会把上次的文档当成今天的结果。它隔离名字，不能替你保护账户或管理磁盘。

第一遍读程序，只要先跟着 `verify` 走到 `ask`。前者核实身份，后者发一封信。第一个参数是动作，第二个参数是具体地址后半段，第三个是要交的内容，第四个列出这一步可以接受的状态码。`ProxyHandler({})` 不借用代理，`Fixed` 拒绝跟随重定向，避免本地实验跑到另一个地址。超时设为二十秒，超时只说明没在等待期内收齐回信，不能判断对方没办。

第二遍再看信封。给函数一个字典，它会编码成一段结构化文字；给它一整串已排好行的文字，就按一行一个对象的批量格式发送。返回值仍然是一张可按字段取值的字典。助手还会看查询是否超时，参与的分片有没有报告失败。**唯独每条工单的命运要由调用者自己看**，原因马上就能看到。

## 四张留言，先救回被拒收的那一张

### 你从哪一列看出有人写错了类型

这一次先不碰复杂的维修纸。取四张最初的留言，给每条一个不变的小写字母。`Door Jam` 在本题表示“门卡住”，`Jam Door` 是设备另一版固件把两个词倒过来，`Cleared` 表示已经解除。我们用英文短词是为了让默认分析结果一眼能拆开，不预设中文分词也这么工作。

| 单号 | 当天第几分钟 | 原话 |
|---|---:|---|
| a | 数字 10 | Door Jam |
| b | 数字 10 | Jam Door |
| c | 文本“10” | Door Jam Cleared |
| d | 数字 12 | Door |

值班员同意分钟是整数，这是我们今天的合同。数字十和文字“十”在纸面上差别不大，程序看到的是两种类型。有的系统愿意把像数字的文字转换过去。我们偏要先把这个方便的能力关掉，因为要在录入时知道哪一版程序在偷偷改变格式。想一想，严格的是分钟的**类型**，还是消息的**长度**？它们违约时是不是都会被拒收？

先不运行，拿纸写一行：四张纸一起交过去，第三张错了，前两张会不会被整批撤回来？如果你担心没收到，拿原样的四张再交一遍，新的回信会和第一次完全相同吗？

新建 `receive.py`。实验用一个名为随机前缀加 `-in` 的新索引，索引在这里是一组使用相同字段规则的记录，和数据库里的一张表有些相像。它不是单个磁盘文件，也不会为了你把不同请求自动绑在一个可回滚的交易里。

```python
from pier import ask, verify, prefix, json

verify()
idx = prefix + "-in"
mapping = {"dynamic":"strict","properties":{
    "ticket":{"type":"keyword"}, "minute":{"type":"integer","coerce":False},
    "message":{"type":"text","fields":{"exact":{"type":"keyword","ignore_above":12}}}
}}
settings = {"number_of_shards":1, "number_of_replicas":0, "refresh_interval":"-1"}
ask("PUT",idx, {"settings":settings,"mappings":mapping})
cards = [
    ("a",10,"Door Jam"),("b",10,"Jam Door"),
    ("c","10","Door Jam Cleared"),("d",12,"Door")
]
def pack(rows):
    out = []
    for key, minute, message in rows:
        out.append(json.dumps({"create":{"_id":key}}))
        out.append(json.dumps(dict(ticket=key, minute=minute, message=message)))
    return "\n".join(out)+"\n"

def batch(rows):
    receipt = ask("POST", idx+"/_bulk", pack(rows))
    details = [item["create"] for item in receipt["items"]]
    statuses = [(r["_id"],r["status"]) for r in details]
    print(receipt["errors"],statuses)
    for r in details:
        if "error" in r:
            print(r["_id"], r["error"]["type"])
    return statuses

def count():
    return ask("GET",idx+"/_count")["count"]

assert batch(cards) == [("a",201),("b",201),("c",400),("d",201)]
print("GET a",ask("GET",idx+"/_doc/a")["found"],"search",count())
assert count()==0
ask("POST",idx+"/_refresh")
assert count()==3
assert batch(cards)==[("a",409),("b",409),("c",400),("d",409)]
assert batch([("c",10,"Door Jam Cleared")])==[("c",201)]
ask("POST",idx+"/_refresh")
print("search",count())
assert count()==4
print("index",idx)
```

```powershell
py -3.12 -B -X utf8 receive.py
```

### 我们先做一回收件员

从程序最上面读四行。`dynamic: strict` 管的是**此前没声明的字段**。比如有人多塞进来一个叫 `minutes` 的字段，旧的 `minute` 仍保留，即便多的那个值是数字也会违反约定。`integer` 规定分钟的目标类型，`coerce: False` 才是不愿意把像数字的字符串自动转成整数。把两者混成一句“开严格模式”，下次排错你就不知道该改哪里。

`ticket` 是单号，用整段保存词项的 `keyword`，后面拿它精确筛选和排序。`message` 是原话，给它两个入口。其一是 `text` 文本分析，供人找词；其二是 `message.exact`，用于找一整句完全相同的话。注意，这两个入口用的是同一份输入，送信时不需要再写一份叫 `exact` 的字段。为什么这里写着十二，待会儿我们量给你看。

`number_of_shards` 是主分片个数，今天只要一块；`number_of_replicas` 是每个主分片额外放几份，今天为零，因为单机没有别的节点放副本。`refresh_interval` 被故意设成字符串 `"-1"`，让这只新柜子先不按周期刷新。我们要在刷新之前停下来看看，因此不让计时器替我们翻页。其他索引没有被修改，后面也不依赖这个设置去做生产优化。

现在看 `pack`。批量信封并不是一个装着所有记录的大数组。先写一行动作，再写一行材料。这里用的动作叫 `create`，意思是“只有以前没有这个编号时才新建”。动作行里的 `_id` 是当前索引下这份材料的标识。实际一条长这样：

```text
{"create":{"_id":"a"}}
{"ticket":"a","minute":10,"message":"Door Jam"}
```

为什么还要再存一列 `ticket`？`_id` 用来定位这份文档，业务单号可能跨版本沿用，也可能需要按它排序、统计或在多个索引间对账。这里刻意把两者选成一样，方便推理，但后面要按单号排队，应该使用显式映射、可以排序的字段。不要想当然把内部标识当成随便用于分组的列。

四份材料是八行。`join` 用换行把它们串起来，末尾额外补一个换行，让接收方知道最后一行已经结束。若你手写批量请求，不要开启把一个对象排成多行的美化，也不要漏掉最后一行结束符。这和普通请求体可以分行缩进不一样。整封信格式错误可能在还没按单号分发前就被拒绝，不能用下面的逐条结果解释那类失败。

### 为什么 HTTP 成功，打印出来的却是 True

第一行带方括号的结果应该是下面这样。请停十秒，先找程序里 `print` 左边那个参数是谁。看到 `True` 就报喜往往会弄反，它是 `errors` 的值，也就是“是不是存在出错的动作”。

```text
True [('a', 201), ('b', 201), ('c', 400), ('d', 201)]
c document_parsing_exception
GET a True search 0
```

最外面的一次批量请求能正常拿到回执。回执里 `items` 按提交动作对应给出结果。我们打印出新建成功的二〇一和格式错误的四〇〇。第三条的错误名表示解析文档时遇到问题。不要只凭这个名字就说一定是字符串，实际要翻该条错误中的原因、出错字段及输入；这里恰好只有分钟的类型不同。即便第三条失败，排在它后面的第四条仍然写进去了。

这是第一次练“拿反证”。若整批原子撤销，甲和乙也不能留下。程序直接按编号取回 a，里面的 `found` 却是真的。再看同一瞬间的计数查询，居然是零。两份证据合起来推翻两种常见直觉：一，第三条出错会把所有记录一起撤销；二，按编号能读到就一定可以从搜索里找到。

### 刷新是一道怎样的分界线

把整个写入过程放慢一点。请求到达负责接待的节点，它根据路由规则找到主分片，主分片负责处理这次记录变更。记录会经过字段解析，合格的变化进入底层索引写入路径。通常还有用于恢复的操作记录，称为事务日志。有副本时，成功确认还受复制和持久性设置的约束。今天只有一个主分片，完整复制流程我们没有动手验证。

直接按编号的读取默认可以实时看到最近的操作，不必先经过普通搜索所用的读视图。你可以把搜索视图理解成“专给查询者看的那一版目录”。刷新会让新写的材料通过新的可搜索段对查询者可见。它不是从原件重新建一遍整套目录，不是要求另一台机器也有完整拷贝，更不是对任意断电场景做了恢复验证。

请在纸上画三盏灯，分别标“写入动作成功”“可搜索”“已通过独立恢复”。执行 `GET a` 后只给第一盏打勾。手工执行实验索引的 `_refresh` 之后，程序确认搜索计数从零变成三，第二盏才可以打勾。第三盏留空，备份是否能还原，要另做一场有检查点的恢复实验。

你可能会问：“那我每写一条就刷新一次不就行了？”假设十秒共收一万条留言，你为了马上能搜到每一条，反复让很小的材料变成可搜索段。查询要面对更多碎片，后台还要把它们合并起来。每次省给一位值班员的等待时间，可能转化成所有人分摊的写入和查询成本。

更合适的问题是：哪一步真的需要**搜索**？用户刚提交一条工单，回显已知编号时可以拿提交回执或直接按号读取。确实要等搜索可见的少量操作，可在支持的写接口选择 `refresh=wait_for`，通常等待发生刷新，而不是主动要求每次都立即刷新。这里把定时刷新关了，所以不要把它直接塞进刚才的例子里，然后期待它自己按秒醒来。没有其他刷新来源时，等待可能长到令请求方超时。

### 重试时，冲突是好消息还是坏消息

接下来故意重复交原样的四张纸。请按第一次的结果逐条说出你希望看见什么。我们没有打开覆盖开关，再交一次同一编号的 `create`，已经存在的那三张会怎样？

```text
True [('a', 409), ('b', 409), ('c', 400), ('d', 409)]
a version_conflict_engine_exception
b version_conflict_engine_exception
c document_parsing_exception
d version_conflict_engine_exception
False [('c', 201)]
search 4
```

四〇九是冲突。它不能告诉你“旧的内容和我正要写的内容完全一样”，只告诉你这次新建没能按要求发生。值班台若拿同一编号重新派发了另一件事，看到冲突后跳过会让那件新事永远没人处理。只在事先约定一个编号对应一次不可变事件、又查证已有内容和原始回执相同的前提下，才能把冲突记成“已办过”。课堂里我们知道重复投递的是原件，所以可以这样解释。

四〇〇还是四〇〇，因为类型没有改。我们把 c 的分钟换为真正的数字十，只补这一张。回执里这次 `errors` 变成假，明确的编号 c 和二〇一才是确证。再刷新一次，计数变四。到这里仍然不够，下一节我们会用单号核对内容。

实际值班把失败单放进另一本有编号的登记簿，至少写入原始事件标识、对应合同版本、出错字段、重试次数、首次出现时间和处理状态。不要不加选择地把带个人资料的原文拷进日志。对格式问题先处理产生错误的一方，留一条最小脱敏反例；对服务忙导致的临时拒绝，可以限量、拉开间隔再试；对结果未知的超时先查当前状态，不让所有客户端同时补交全部历史。

想一想另一个选择：如果把动作从 `create` 换成 `index` 呢？在具体索引和编号一致时，同号写可以替换先前的文档。这对“我只需要柜门当前状态”可能有用，但更新顺序也必须有依据。一份昨晚迟到的故障单把今天早上的正常状态盖掉，就说明你的动作语义和事件顺序都没有管好。后面专门给你做一次两位值班员同时改纸的练习。

### 哪些结果不对时，应停在哪一行

若连 `locker-one` 都没出现，别改字段。返回上一个窗口，先确认那个进程还在，地址未变，运行的脚本和助手确实位于同一目录。程序找不到 `pier` 是文件位置问题，连不上入口才需要看服务。若 `PUT` 创建索引就报错，读回执里的错误类型和具体原因，留意磁盘是否触发了写保护、参数是否写错、原实验资源是否已经堆了太多。

如果第一次全部二〇一，打开实际映射看分钟类型和转换开关，再看发送的对象究竟含的是 `"10"` 还是 `10`。保存为文件时，很多人顺手去掉了那对引号，相当于把故障样本修好了。如果第一次数搜索直接得到三，确认刚才有没有自动刷新、其他人手工刷新，或者是在复用另一个索引。不要把断言改成“零或三都行”就算解释了现象。

如果最后不是四，拿第一批回执、重复批回执、单条修复回执依次按编号摊开。补交 c 是否还留着错误类型？查询目标是不是刚打印的索引名？修复后是否又刷新了一次？整个脚本是串起来的，一处断言失败就停止，后面的输出不存在，不能拿上一轮屏幕里那行 `search 4` 当成这轮的证据。

## 同样是搜 Door Jam，四种问法各命中几条

### 先把你的搜索器当成一本词典

先把上一批修好的四句话再抄一次。拿出彩色笔，在 a 的 `Door` 下面写位置零，在 `Jam` 下面写位置一。b 两个词倒过来。c 末尾多了一个解除，d 只有第一个词。这一节我们只讨论这几个英文词的默认标准分析，不擅自假定所有语言都按空格切分。

把字母改成小写，把相同的词归到一起。`door` 后面是 abcd，`jam` 后面是 abc，`cleared` 后面是 c。这样的“词指向有哪些材料”的结构就是倒排的直觉。你并没有从 a 一直扫描到 d 去找词，拿到一个词就能去它的名单里找单号。位置资料则让你继续问：这两个词在这个单号下，是否挨在一起，顺序是否相同？

再拿张纸，做一个**不分词**的柜子。它专门保存完整的内容，但入口写了一条约定：“多于十二个字符的不放入这个整句柜”。空格也算字符。a 和 b 都是八个字符，d 四个，c 是十六个。注意，这是在这里处理四句简单的拉丁字母，不是教你用字符数替代所有场景的字节预算。

问题来了：若从整句柜里没找到 c，就能说文档都没收到吗？先回想上一节打印的 c 回执。下一份程序将让你同时看见它的原文、全文词项和整句字段的三个不同答案。

### 一次运行，读六张名单

保存 `words.py`。这次的 `from receive import idx` 会执行 `receive.py` 的顶层代码，另建一只新柜，打印上一节的整组对照，并把柜子的名字交给新程序。这是特意写出来让每节都能从固定输入开始的课堂做法。先读输出靠后的行，不要因为又看见三次四〇九就中断。真实项目里一般把写入行为放进明确调用的函数，不让导入工具本身改变数据。

```python
from pier import ask, verify
from receive import idx

def test(label, query, want):
    body = {"query":query, "sort":["ticket"], "track_total_hits":True}
    rows = ask("POST",idx+"/_search",body)["hits"]
    names = "".join(row["_id"] for row in rows["hits"])
    print(label, names or "-")
    assert names==want and rows["total"]=={"relation":"eq","value":len(want)}

tokens = ask("POST",idx+"/_analyze", {"field":"message","text":"Door Jam"})
print([(t["token"],t["position"]) for t in tokens["tokens"]])
test("term",{"term":{"message":"Door Jam"}},"")
test("any",{"match":{"message":"Door Jam"}},"abcd")
test("all",{"match":{"message":{"query":"Door Jam","operator":"and"}}},"abc")
test("phrase",{"match_phrase":{"message":"Door Jam"}},"ac")
test("exact",{"term":{"message.exact":"Door Jam"}},"a")
test("missing",{"bool":{"must_not":{"exists":{"field":"message.exact"}}}},"c")
print("source c",ask("GET",idx+"/_doc/c")["_source"])
data = ask("POST",idx+"/_search",{
    "size":0,"aggs":{"by_text":{"terms":{"field":"message.exact"}}}
})
print("buckets",[(b["key"],b["doc_count"]) for b in data["aggregations"]["by_text"]["buckets"]])
```

```powershell
py -3.12 -B -X utf8 words.py
```

这一组都用同样的索引、同样的四张纸、同样的单号排序。`track_total_hits` 要求这次精确追踪总命中，回执里的 `relation` 是数量关系，`eq` 表示等于，不是“至少”。`hits.hits` 才是这次返回的具体材料。实验里只放了四张，默认第一页能容纳它们。总命中数和实际一页返回数在大索引上可不是一回事。

| 程序打印的短名 | 你实际上问了什么 | 可复核的单号 |
|---|---|---|
| term | 在拆好的词里有没有原样的整串 Door Jam | 一个也没有 |
| any | 分析后的词至少中一个 | abcd |
| all | 两个词都在，顺序不限 | abc |
| phrase | 两个词按这个顺序组成短语 | ac |
| exact | 这一整列的完整值恰好等于目标文字 | a |
| missing | 整句子字段没有可用的索引值 | c |

第一行为什么那么反直觉？`_analyze` 可以让分析器先把处理结果展示给你，`field` 指定借用哪个已映射字段的分析规则。输出中是小写的 `door` 和 `jam`，位置零与一。`term` 不会替你针对这个文本字段把输入再拆成两项。你拿着大写开头的整句话去找一个词典条目，当然找不到。改成小写整句话，空格仍在，它也不等于分开的任一项。

第二行用 `match`。搜索内容也会按相应搜索分析器处理，本例两个词默认是“任一个就行”，所以只写了门的 d 也来了。第三行指定 `operator: and`，要求同时满足。把两份单号清单找交集，仍有顺序相反的 b。要是你以为改成与就能查原句，可以请同桌给你看 b。

第四行 `match_phrase` 检查短语，我们这里用默认的相邻位置要求。b 出局了，c 还在。为什么？c 先写了门卡住，才写了解除。这是一个合格的词组，却不是“需要人去维修”的合格业务条件。你不能让搜索引擎替你从一句话中自动决定问题是否已经关闭。

第五行 `message.exact` 使用另一套索引表示，在这个没有额外归一化规则的教学映射里，保留原大小写、顺序和空格。它只有 a。若同事说自己也搜到了 b，请他把**实际用的字段名**发给你。用户界面上两次都显示“消息”很容易让人误以为后面是同一个检索入口。先核对真实请求，别急着比较两台机器的速度。

第六行先问 `exists`，含义是有可用的已索引值，再用 `must_not` 排除这些有值的文档。我们拿到了 c。接下来的直接读取却能在 `_source` 中看见 `Door Jam Cleared`；第四行我们明明还通过短语搜到过它。这三份结果并不打架。

### 原话有，为什么报表丢了一行

当初设的 `ignore_above` 在这个关键词子字段上只是不让超过指定长度的值按该字段建立索引，不等于拒收整个文档，不等于把原始消息裁成前十二个字符，也没有让旁边的全文字段停止工作。看[字段长度规则](https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/ignore-above)时，请在纸上分别给原文、全文和关键词打勾。

最后一段的 `size: 0` 说这次不要返回单张命中材料，我们只要汇总。`aggs` 是聚合，意思是按条件把一堆记录分组算数。`by_text` 是自己起的结果名，`terms` 按字段中的不同词项分组。你实际会看到三只桶，每只装一个：`Door`、`Door Jam`、`Jam Door`。大于十二个字符的那张没有出现在任何一桶中。

别急着说“报表少一张就把忽略长度调大”。先把你的任务写清。若这是要按故障类型统计，按整句话反而不合适。今天是已解除，明天多了一个工单号，后天还写了时间，同一种故障会裂成许多桶。更好的输入是稳定的故障类别、状态和事件时间，完整说明留给全文查阅。对不可识别的一类，另给出缺失与解析失败的计数，别让它从分母里消失。

如果合同要求每张材料确实能以完整消息精确匹配，先估算长度分布，检查索引字段能承受的限制。不要把全文和整句都无限加长，长字符串还受底层单个词项字节数等限制。修复方案要考虑过去那几天的记录。把门上的规定改了，只能影响后续按新规定处理的材料，旧柜子里的三张不会凭空变四张。先拿一小段历史原件在新索引按新规则重建，验证 c 是不是真的出现在该出现的位置。

自己补一道反例：把 c 的原文换成更短的 `Jam Cleared`。它十一个字符，这回关键词能分桶，但不再含门这个词。你会在“任一个”里看到它，在“两个都中”里找不到它。若原来的程序断言因此失败，先在复印出来的判题纸上写出新名单，再改副本中的预期。用旧单号签过关，无法证明你理解这两种变化是分别由哪条规则造成的。

## 第二个晚上：为什么写了“并且”还会找错柜门

### 把一张纸扯成两列，你损失了哪条线索

再看开头的纸张。先把甲的两次检查抄成两行，然后拿尺子竖着盖住行号，只让你读出两个地点和两个结论。你现在有地点集合“西门、东门”和结论集合“正常、卡住”。能不能把各自的伴侣找回来？除非你还保留了逐行关系，否则下面两种情况都说得过去。

| 假设 | 西门 | 东门 |
|---|---|---|
| 原来那张纸 | 正常 | 卡住 |
| 把结论对调 | 卡住 | 正常 |

这两张纸按地点有完全相同的集合，按结论也有完全相同的集合。假如搜索器只能看这两只集合，即使你给它更快的电脑，它也不知道你说的是哪张。这叫表示方法丢了关键信息，靠复杂一点的“并且”表达式补不回来。

普通的对象数组建立搜索表示时，会将同一路径上的多个值归在相应字段里。这里的“摊平”是在讲按字段查询时的关联语义，不等于原文中的两行必然被破坏。实验使用默认保存原文的设置，直接读原始对象仍可以由程序逐一判断。只是如果为了找出十张工单，你要先把几百万张纸搬回电脑挨张核对，搜索系统原本替你做的筛选工作就又落在自己身上了。

`nested` 是让数组中每个对象拥有独立匹配范围的一种字段映射。你可以把它理解为大袋子里装着几个封闭的小袋子。每只小袋子上有自己的一组地点和结论。搜索时先在小袋子上检查，再把合格的小袋子所属的大袋子交回来。比喻到这里就要停。小袋子不是独立的业务文档，不能拿另一种完全独立的工单更新方式去假设它只有一行的更新开销。

### 一个容易忽略的新问题：是谁在满足条件

现在你已经给甲的两个小袋子封好了。我说“找一只小袋子满足地点是西门，再找一只小袋子满足结论是卡住”。甲符合吗？符合。第一只给我西门，第二只给我卡住。再听一次：“找一只小袋子，它的地点是西门，而且这只袋子的结论是卡住。”甲还符合吗？不符合。

请你把这两句话分别写成自己的口头表达，最好让别人听完之后指出你允许拿几只袋子。这比先记住英文括号摆在哪里有效。只改存法，不改提问方式，仍然可能把同一张错误名单打印第二遍。

给原来四张工单再补一张空纸戊。程序里的 `a`、`b`、`c`、`d`、`e` 依次代表甲乙丙丁戊。这次是新的任务，不继承昨天的留言文本。`checks` 记录检查数组，`site` 是地点，`result` 是结论，`west` 是西门，`east` 是东门，`south` 是南门，`ok`、`jam`、`lamp` 分别表示正常、卡住、换灯。没有记录用空数组表示，别伪造一条正常检查补齐长度。

保存 `forms.py`，下面让两只索引接收完全相同的五张纸。开始前请先读程序最后八行，猜猜哪两行应该给一样的名单。

```python
from pier import verify, prefix, ask

verify()
def stop(site, result):
    return {"site":site,"result":result}

west, east, south = "west", "east", "south"
notes = {
    "a":[stop(west,"ok"),stop(east,"jam")],
    "b":[stop(west,"jam"),stop(west,"ok")],
    "c":[stop(west,"jam"),stop(south,"lamp")],
    "d":[stop(east,"ok")],
    "e":[]
}
def load(kind):
    idx = prefix+"-"+kind
    small = {"type":"keyword"}
    props = {"ticket":small,"checks":{"type":kind,
             "properties":{"site":small,"result":small}}}
    ask("PUT",idx,{"settings":{"number_of_shards":1,"number_of_replicas":0},
                  "mappings":{"dynamic":"strict","properties":props}})
    for name, records in notes.items():
        ask("PUT",idx+"/_create/"+name,{"ticket":name,"checks":records})
    ask("POST",idx+"/_refresh")
    return idx

def find(idx, label, query, expected):
    r = ask("POST",idx+"/_search",{"sort":["ticket"],"query":query,
            "track_total_hits":True, "size":10})
    rows = r["hits"]["hits"]
    names = "".join(x["_id"] for x in rows)
    print(label,names)
    assert names==expected and r["hits"]["total"]["value"]==len(expected)
    return rows

def together(*parts):
    return {"bool":{"filter":list(parts)}}

def inside(q, proof=False):
    block = {"path":"checks","query":q}
    if proof:
        block["inner_hits"]={"size":5}
    return {"nested":block}

place = {"term":{"checks.site":"west"}}
fault = {"term":{"checks.result":"jam"}}
flat, grouped = load("object"), load("nested")
find(flat,"flat",together(place,fault),"abc")
find(grouped,"two",together(inside(place),inside(fault)),"abc")
proof = find(grouped,"one",inside(together(place,fault),True),"bc")
for row in proof:
    matches = row["inner_hits"]["checks"]["hits"]["hits"]
    print(row["_id"],[hit["_source"] for hit in matches])
print(flat,grouped)
```

```powershell
py -3.12 -B -X utf8 forms.py
```

### 先认出三个开关，再看输出

`load` 建库时把参数 `kind` 放到 `checks` 字段的类型。第一次是普通对象，第二次是嵌套。里面的地点和结论都映射成关键词，这次不需要分词，避免把“值是否相同”和“值是否属于同一行”两种问题掺在一起。两只索引各自有一个主分片，写入五张后只对那只实验索引刷新。

`together` 把一组要求放进布尔查询的 `filter` 列表。布尔是在这里问真和假，`filter` 要求条件都成立，我们关心能不能入选，不给“西门比卡住重要多少”打分。`inside` 才负责切换检查范围，`path` 指向检查数组，`query` 写在这个范围里要满足什么。`proof` 为真时还要带回命中的小袋子，这个取证功能叫 `inner_hits`。

最后是 `find`。我们不只查看总数，还按照业务单号稳定排序，逐个对照名称。返回值是工单，所以名单里的 b 即使有两次西门检查也只写一次。下面是本次实际拿到的关键行：

```text
flat abc
two abc
one bc
b [{'site': 'west', 'result': 'jam'}]
c [{'site': 'west', 'result': 'jam'}]
```

`flat` 在父文档上看两列。甲被错选。`two` 已经用上嵌套，却把两次找小袋子的结果拿到父文档上再求交集，甲依然被错选。`one` 把“地点和结论”一起放进**同一次嵌套查询**，终于只有乙丙，随回执拿到的检查行也同时写着西门和卡住。只给面试官看最后一句查询很难证明你理解了，三张名单并列就能说明中间那一步为什么不够。

为什么多要内部命中？假设同一工单有七次西门记录，师傅要你说到底是哪一次满足条件。只看到父文档，仍要自己重做一遍匹配。让系统附上实际匹配的子对象可以节省核对时间，但这项功能要从命中的材料再取细节，数量一多也会增加计算与传输。我们只要求每张最多带回五个，不能看到五行就说正好只有五次。若任务要求每次事件都独立计数、独立导出，可能应该把每次检查直接建成一份有唯一标识的文档。

### 改存法要多付什么

现在你来算。五张父单里共有几次检查？甲、乙、丙各两次，丁一次，戊零次，合计七次。嵌套映射下，在没有其他额外结构的本例中，可以从概念上按五份父材料加七份隐藏的子材料理解，底层合计十二。查普通业务单数时仍应是五。若有人比较底层段文档计数和业务单量，发现一个变大，就宣布系统重复写了七条，请先把这张表交给他。

下一道题，某张大单一天追加一千次检查，最后一次改了一个字。你愿意一直把它们都嵌在同一个大对象里吗？嵌套子对象和父对象一起组织，常规更新父文档时会有重新索引整组资料的成本。读一张单看全貌的好处，要和频繁改动、文档变大、并发修改冲突以及嵌套对象数量限制一起比较。

一个替代方案是保留不可变检查事件，每次各有事件号、工单号、地点、顺序、状态、发生时间与接收时间。另做较小的当前状态索引，给维修界面用。查历史时按事件问，查当前时按工单与地点问。代价是你要维护从历史到当前的计算过程，交代哪一版算到哪里、晚到资料怎么处理、两套视图暂时不同步时用户看到什么。这不是省下整个复杂度，而是把它从频繁重写大单挪到了计算与校对。

如果字段只是来源不固定的附加属性，例如固件临时带来的很多诊断键，另一种 `flattened` 类型可以减少为每个新键都扩建独立字段的压力。别把它和前面的普通对象摊平、保留数组行关系的嵌套混成同一个方案。今天的关键是同一次检查，随便把变化多的属性装一袋并不能回答这个问题。

## 说清楚一个“不”字，才能让值班名单可信

### 先把漏斗倒过来

小严这次想发一份表扬名单：“找出从没卡过的工单。”他删掉之前的结论等于卡住，换成不等于卡住。你觉得这回乙会不会上榜？乙一共两次，一次卡住、一次正常。如果句子读作“有一次不是卡住”，乙能来领奖；如果句子读作“没有一次卡住”，乙必须出局。

请你暂停，给每张纸的角落填两个格。左格写有没有一条记录不是卡住，右格写有没有任何一条记录是卡住。甲是有、有。乙也是有、有。丙的换灯不是卡住，所以也是有、有。丁是有、无。戊两边都是无。前一个格的“有”和后一个格的“无”根本不是同一个名单。

现在把 `absence.py` 存在同一个目录。它先从 `forms` 借入两只实验柜，开头会重复打印刚才的三份名单，往下才是今天的新问题。两次运行各自另建自己的索引，名字会不同。

```python
from forms import find, grouped, inside, fault, notes, together, place

def no(part):
    return {"bool":{"must_not":part}}

seen = {"exists":{"field":"checks.result"}}
ok = {"term":{"checks.result":"ok"}}
one_ok = find(grouped,"has ok",inside(ok),"abd")
find(grouped,"has non jam",inside(no(fault)),"abcd")
find(grouped,"never jam",no(inside(fault)),"de")
find(grouped,"checked, never jam",together(inside(seen),no(inside(fault))),"d")
find(grouped,"only ok",together(inside(ok),no(inside(no(ok)))),"d")
find(grouped,"west not jam",inside(together(place,no(fault))),"ab")
find(grouped,"west checked, never jam there",
     together(inside(place),no(inside(together(place,fault)))),"a")

for ticket,rows in notes.items():
    west_checks = [row["result"] for row in rows if row["site"]=="west"]
    print(ticket, west_checks[-1] if west_checks else "not checked")
```

```powershell
py -3.12 -B -X utf8 absence.py
```

`no` 把传进来的条件包在 `must_not` 里面，意思是排除满足那条条件的对象。关键不是这个单词拼写，而是排除发生在里面还是外面。`inside(no(fault))` 是让一条检查努力证明“我自己没卡住”，只要找到这样一条就能让整单入选。`no(inside(fault))` 则先查有没有一条卡住，接着把有这种记录的父单统统拒绝。

### 把四次排除放在一张纸上

| 口头条件 | 本次结果 | 一条能区分它的理由 |
|---|---|---|
| 有过正常检查 | 甲乙丁 | 丙的换灯不是正常 |
| 有一次不是卡住 | 甲乙丙丁 | 丙的换灯确实不是卡住 |
| 从未出现卡住 | 丁戊 | 戊一张检查记录都没有 |
| 至少有一次记录了结论且从未卡住 | 丁 | 戊这下没有资格了 |

最后一条和“每次都正常”恰好都得到丁。请别急着宣布两种写法等价。加一张己，第一次南门换灯，第二次南门正常。它检查过、没有卡住，却并非每次正常。若你在程序的 `notes` 中添加它，就要改判题卡上受影响的多行。先完成下面的纸面变式，别为了省事把所有断言删掉。

脚本里 `inside(ok)` 要至少有一次明确正常，`no(inside(no(ok)))` 禁止任何一次不为正常。两者同时成立才是这一版的“所有检查都正常”。如果输入里允许部分检查缺失结论，公司必须决定把缺字段归为待查还是错误。`dynamic: strict` 能阻止不认识的字段进来，并不会替你保证所有声明过的字段必填。要建立这样的合同，还得在采集、处理和验收上检查必填项。

把地点放回来。“有一次在西门不是卡住”得到甲乙。地点和非卡住必须在同一条检查里。另一句话“西门检查过，而且从没在西门卡住”只得到甲。为什么甲东门卡住却还能出现？因为你的否定对象被限定为**西门的卡住**。若先把所有发生过卡住的单子都剔除，你擅自替师傅增加了一项全校范围的限制。

这里有个面试技巧。听见“不包含”“所有”“没有”“任意”这类字眼，先画一份同时含有正例和反例的材料，再画一份什么都没有的材料。让提问的人说说两份要不要。这几秒钟会比你默写十条查询语法更能看清业务到底要的是什么。

### 什么时候才轮到“最后一次”

先停下来，别把上面七条查询挑一条交给维修师傅。它们回答的都是有没有过。哪一条告诉你**最后一次**西门检查是什么？没有。看看脚本最后的四行：从各自的原始检查里筛出西门，再取最后一项。这里特意在程序内对同一套样本做了独立计算，不是声称前面的搜索服务已经给出最新状态。

结果甲正常、乙正常、丙卡住、丁与戊没有西门记录。特别留意丙，所有地点的最后一次是换灯，针对西门的最后一次才是卡住。我们的课堂合同说数组是按检查发生顺序排好的，所以能取最后一格。生产里若检查员离线了半小时，回到办公室才上传，数组的追加顺序很可能是到达顺序。那时候这个计算会错。

试着按下面的口头题重排。西门一号柜十点整报卡住，源序号四十一；十点零三恢复，序号四十二。网络把四十二先送来，四十一晚两分钟才到。若每次收到消息就覆盖当前值，屏幕最后会是什么？卡住。按有效业务序号排序呢？正常。若程序重启后又从一开始，单比数字大小也失效了。此时还要有哪一代设备或哪次启动的标识，以及跨代交接的规则。

我会保留两个输出。历史追查簿按原始事件编号去重，记录发生时间、收到时间、来源和有效顺序；当前状态簿按柜门身份保存已经应用到哪个顺序、对应结论和计算规则版本。迟到事件可以进入历史簿，却不能无条件改掉更晚的有效状态。遇到同一顺序不同结论，先隔离成待核，不拿“刚好后到”替冲突签字。

**自己做一道判定题。** 己仍是刚才的换灯、正常两次；庚只有一次西门卡住，但记录已经被确认来自故障设备，业务要求暂不采用。你会在哪一步排除庚？先在参与比较的候选检查里面标明无效并排除，再计算剩余有效检查。不能算完最后一次再删掉工单：如果庚在无效记录之前还有一条有效的正常检查，你就把能说明当前情况的那张纸也丢了。若没有其他有效检查，写“待核”而不是“正常”。

## 第三个晚上：打印机吐出六张纸，为什么还是少了一张

### 先和我排一列会动的队伍

这次在纸上写 a、b、c、d 四个编号，前三张都是第十分钟到，最后一张第十二分钟到。同一分钟时我们再按单号从小到大排，a 在 b 前，b 在 c 前。每次可以出两张，先把 a、b 放到已打印的盒子里。有人告诉你又收到了两张：`early` 标的是第九分钟，是一条晚到的旧单；`extra` 标的是第十一分钟，是一条刚补上的单子。

请重新站队。现在顺序是 early、a、b、c、extra、d。你手上有个小本，写着“已打两张”。打印机于是跳过新队伍里的前两张，从第三张打起，这次打印 b、c。最后再跳过四张，打印 extra、d。把两只盒子里的材料都摊开看，得到 a、b、b、c、extra、d。

总共六张，正好是新队伍里有的六个名额。柜台的小严算了三次总数，觉得可以交付。你现在应该能告诉他，b 是谁的替身。答案是它多印了一次，而 early 永远没有被打印。不是打印机把 early 写成了 b，而是“第几个位置”在两次查询之间换了主人。

另一个办法是写“我最后打印的是第十分钟的 b”，按同一套排序从这对值之后继续。你会拿到 c、extra、d，没有重复 b，仍然漏掉了排在 b 前面的 early。再换个规则，开始打印时把队伍拍张照片，直到结束都从**那一张**照片里取。这样你会拿到 a、b、c、d，正好交付开印时的四张。

暂停。究竟哪份是正确名单？取决于交付约定。“打印开始时能搜到的全部工单”，第三份对。“结束时收到的全部六张”，三份都不合格。别指着第三份说“使用了高级分页功能，所以一定完整”。先写时间边界，才有资格判卷。

### 为什么游标要带着一整串排序值

`from` 表示跳过几条结果，`size` 表示要拿多少条。像在纸上数格子，前几页非常直观。如果要跳过十万条再给你十条，参与的分片就需要处理远多于十条的候选，协调方还得合并和裁剪。遇到结果窗口限制时，先问用户是在翻前几页还是准备全量导出；不应先把上限推得很高再看看内存够不够。

`search_after` 的思路不同。你给服务器最后一张纸的排序位置，告诉它“从这张之后找”。如果只递交分钟十，里面的 a、b、c 都一样。你在 b 后面只递交一个十，按严格大于十往下走，c 很可能没有机会出场。我们再用单号消除同分钟的平局。单号在这只实验索引中唯一，换成跨校区、跨日期或多个索引，要重新证明排序组合能区分每一条记录。

`PIT` 是 Point in Time，时间点搜索视图。把它想成刚才的队伍照片，开好之后可以对同一个可搜索视图反复提问，不需要暂停写入。它固定的是能参与查询的一版资料，不是让整台机器时间停止。已经在上游排队、还没刷新出来的那张纸不会自动出现在旧视图里。它也不是备份，不能靠一串视图编号把一个丢失的集群恢复出来。

### 做一次真正边写边翻页的练习

保存 `printout.py`。这份程序自己建新索引，不会读取前一天的工单。先把纸上的预测夹在桌角，再运行。错了先看是哪一页不同，不要直接跳到最后一行。

```python
from pier import verify, prefix, ask

verify()
idx = prefix + "-queue"
opts = {"number_of_shards":1,"number_of_replicas":0}
ask("PUT",idx,{"settings":opts,"mappings":{"properties":{
    "ticket":{"type":"keyword"},"minute":{"type":"integer"}}}})
def put(name, minute):
    ask("PUT",idx+"/_create/"+name,dict(ticket=name,minute=minute))

for key,minute in zip("abcd",[10,10,10,12]):
    put(key,minute)
ask("POST",idx+"/_refresh")
pit = ask("POST",idx+"/_pit?keep_alive=2m")["id"]
order = ["minute","ticket"]
def page(pinned, after=None, offset=0):
    global pit
    payload = {"sort":order,"size":2,"from":offset,"track_total_hits":True}
    if pinned:
        payload["pit"]={"id":pit,"keep_alive":"2m"}
    if after:
        payload["search_after"]=after
    data = ask("POST","_search" if pinned else idx+"/_search",payload)
    if pinned:
        pit = data["pit_id"]
    rows = data["hits"]["hits"]
    names = "".join(row["_id"] for row in rows)
    marker = rows[-1]["sort"] if rows else None
    print("fixed" if pinned else "live",names or "-",marker)
    return names,marker

try:
    left,cursor=page(True)
    first,current=page(False)
    assert first==left=="ab"
    put("early",9)
    put("extra",11)
    ask("POST",idx+"/_refresh")
    mid,_=page(False,offset=2)
    end,_=page(False,offset=4)
    assert first+mid+end=="abbcextrad"
    dynamic,next_live=page(False,current)
    last,_=page(False,next_live)
    assert dynamic=="cextra" and last=="d"
    right,last_fixed=page(True,cursor)
    check,_=page(True,last_fixed)
    assert left+right=="abcd" and not check
finally:
    print("closed",ask("DELETE","_pit",{"id":pit})["succeeded"])
```

```powershell
py -3.12 -B -X utf8 printout.py
```

程序里有三只夹子。`offset` 存数字位置，`current` 存活动队伍上一张的排序值，`cursor` 存固定视图上一张的排序值。你看见 `pit` 既出现在外面又出现在函数里，是因为每次搜索可能返回新的视图标识。`global` 在这份单线程演示中让函数更新同一个变量，下一次使用最近一次收到的编号。生产里同时跑几个导出任务不能共用一个全局变量，否则可能把正在打印的两套资料串到一起。

办理视图时 `keep_alive=2m` 表示希望在相邻两次操作之间保留两分钟，后面每页续期。程序里没有让你在这两次请求中间停下来手抄，运行完成才看输出。如果有人加了断点，隔了一顿午饭继续，视图可能已经失效。过期不是“已经读到了末尾”，应当把本次交付记为未完成。

注意固定视图的搜索地址用 `_search`，不再拼索引名，因为打开视图时已经说明从哪里取。`sort` 在每页保持一样。程序没写过滤条件，默认所有文档参加。如果你改成只查某段时间，必须在导出前算好绝对起止值。每次问“最近十分钟”，即使材料固定，问题本身仍然会随着时钟改变。

下面是本机一次运行的中间内容，最后那个内部数字可能和你不同。有两列挤在一起的地方请按编号拆开，`extrad` 表示 extra 和 d，不是又来了一张长名字的新工单。

```text
fixed ab [10, 'b', 1]
live ab [10, 'b']
live bc [10, 'c']
live extrad [12, 'd']
live cextra [11, 'extra']
live d [12, 'd']
fixed cd [12, 'd', 3]
fixed - None
closed True
```

两行 `ab` 是开始时两种读法取得相同的第一页。后面紧接的 `bc` 和 `extrad` 是按位置跳过，暴露了重印 b。再后面的 `cextra` 和 `d` 是活动视图用游标接着取，绕过了 early。最后固定视图只再给 `cd`，下一页为空，才结束。这一轮视图已通过专门的关闭请求释放。这里的 `DELETE _pit` 只收回指定视图，不是删除工单或索引。

为什么开头两个游标一个两项，一个三项？固定视图查询还会带一个隐含的消除平局的排序项 `_shard_doc`。它在这次视图内部标识所用分片及文档位置。程序没有自行猜第三项，也没有把它去掉，而是拿 `rows[-1]["sort"]` 原封不动交给下一次。切换到另一个新视图，不能直接把这个内部位置当成永久可用的业务编号。

### 交给一个可能随时断电的导出任务

假设你按固定视图取完第二页，存文件时电脑突然掉电。恢复后只看“最后一次向搜索服务拿到了第几页”够吗？不够。要分清“已经读到”“已经写入交付文件”“已经检查成功”三个边界。先把每页写进临时的分段文件，给它一个属于本次任务的编号，计算摘要，再把文件的确认结果和可继续读取的游标记到任务簿上。

如果文件写完但任务簿没更新，重试时可能再拿一遍同样的单号。按任务和分段编号核对现有文件的摘要与单号，确认相同再复用。若先更新任务簿再落文件，断电后可能直接跳到下一页，永久少掉一页。请你把两种故障各画一次，在断电位置画一道竖线，看哪种会重复、哪种会缺失。对账工具要能同时识别两类，不能只写去重。

视图还能用、问题和排序都没变时，可以按约定继续；已过期就不能谎称还是同一批。小批次干脆在新任务下重新生成，旧半成品留着比较，不覆盖对外已确认的版本。大批次可以先按不可变的分区和明确封账点分段，只重做那一个失效的区间。哪些数据真的不会再改，要由业务和接入方共同确认。刚过午夜不等于昨天所有设备都已经上传。

最后再把 early 接回来。你需要另一条按接收顺序可靠留痕的增量通道，或者定义一个可证明的迟到界限，过一段时间重读重叠区间，按稳定身份对账。只拿故障发生时间当唯一起点，九分钟的那张永远赶不上已经越过十分钟的游标。若允许无限迟到、没有变更记录、旧文档还可以被覆盖和删除，单靠不断翻页不能保证无损同步；要和数据提供方谈保存变更或重建基线。

打开视图还要交资源租金。旧段可能在新写、删除和合并之后仍被读取者引用，文件句柄、磁盘空间和部分元数据不能立即释放。所以程序用 `finally` 在正常结束和大部分异常退出时都尝试关闭，保留时间又设置了上界。真实任务监控并发打开的搜索上下文、磁盘、每段耗时与失败重试；不能为了方便把所有人的视图一直留着。

## 下周备件买什么，三个第一名合起来能作数吗

### 这次先请你当采购员

三个校区每人写了一本原因簿。为了省字，演示用 `east`、`west`、`south` 分别表示只在东、西、南三处使用的三种不同柜锁故障码。`common` 表示三处都在用的同型号弹簧故障码。每次故障只记一个主要原因，而且当晚记录已封账。你要从四类中选出全校数量最多的故障，优先带它对应的配件去仓库。

| 保管人 | 东区专用锁 | 西区专用锁 | 南区专用锁 | 通用弹簧 |
|---|---:|---:|---:|---:|
| 东区 | 6 | 0 | 0 | 5 |
| 西区 | 0 | 7 | 0 | 5 |
| 南区 | 0 | 0 | 8 | 5 |

先剪三张小纸条，每人只允许报第一名。东报六，西报七，南报八。总台收到三个候选，选南区专用锁。再揭开整张表，通用弹簧五加五加五是十五，几乎是南区锁的两倍。为什么总台连这个候选的名字都没收到？因为它在任何一处都只排第二。

你能不能从“一共三十六条故障”这条信息看出选错了？三份第一名加起来二十一，还剩下十五。假如你只收到回报而没看过这张原表，也不知道整个系统有多少种可能故障，你就不知道剩下十五全是同一种，还是分成十五种各一次。前一种会改写冠军，后一种不会。总数和局部大组的计数即便都是真的，仍然可能缺少做采购决定的关键依据。

### 在一台机器上搭三只彼此独立的柜子

这道题为什么不直接建一只有三个分片的索引？因为让不同单号分到哪些分片还要经过路由。为了让你稳稳复现上面的分布，我们建三个独立的单分片索引，各自代表一个校区，再发一次跨索引查询。这就把“哪类值恰好在哪个分片”固定了。它能验证分片候选合并的语义，不能代替三台物理机器之间的网络或故障切换实验。

把下面内容保存为 `ranking.py`，单独执行。程序只向刚创建的三只索引写入合成记录。各校区内部用了从零开始的编号，因此跨校区比较时只拿 `_id` 做全局唯一标识会冲突。这里是按每条文档分桶，不做全校跨库单号去重。

```python
from pier import ask, verify, prefix, json

verify()
indices = []
for n, (leader, count) in enumerate([("east",6),("west",7),("south",8)]):
    idx = prefix + "-part-" + str(n)
    indices.append(idx)
    ask("PUT",idx,{"settings":{"number_of_shards":1,"number_of_replicas":0},
        "mappings":{"properties":{"kind":{"type":"keyword"}}}})
    lines = []
    for seq,kind in enumerate([leader]*count+["common"]*5):
        lines.extend([json.dumps({"create":{"_id":str(seq)}}),json.dumps({"kind":kind})])
    rec = ask("POST",idx+"/_bulk","\n".join(lines)+"\n")
    assert not rec["errors"] and len(rec["items"])==count+5
    ask("POST",idx+"/_refresh")
target = ",".join(indices)

def report(obj):
    r = ask("POST",target+"/_search",{
        "size":0,"track_total_hits":True,"aggs":{"groups":obj}})
    assert r["hits"]["total"]["value"]==36
    return r["aggregations"]["groups"]

for width in (1,2):
    r = report({"terms":{"field":"kind","size":1,"shard_size":width,
                         "show_term_doc_count_error":True}})
    b = r["buckets"][0]
    print(width,b,r["sum_other_doc_count"])
    assert (b["key"],b["doc_count"])==(("south",8) if width==1 else ("common",15))

window = {"size":2,"sources":[{"label":{"terms":{"field":"kind"}}}]}
counts = {}
for _ in range(4):
    r = report({"composite":window})
    if not r["buckets"]:
        break
    for b in r["buckets"]:
        key = b["key"]["label"]
        assert key not in counts
        counts[key] = b["doc_count"]
    if not r.get("after_key"):
        break
    window["after"] = r["after_key"]
    print("continue", window["after"])
print(counts)
assert counts=={"east":6,"south":8,"west":7,"common":15}
```

```powershell
py -3.12 -B -X utf8 ranking.py
```

### 三处都写 size，谁管的是哪只篮子

先把程序中的三个大小圈起来。最外面查询的 `size: 0` 只是不需要具体工单正文，聚合仍会执行。`terms` 里面的 `size: 1` 表示最终只要最大的一个组。`shard_size` 是每个分片向协调阶段提交多少个候选。这回刻意把它写到一，让局部冠军以外的值失去参赛机会。第一轮故障来自我们的限制，不是说默认参数放进这三十六条就必然得错。

第二轮只把每个分片交的候选数设成二。为什么这组数据就够？每个校区只有两种实际出现的值，两张纸就能完整覆盖。在真实系统里每个分片可能有成千上万种，照搬二仍然会漏。服务有自己的默认候选策略，我们这里故意用极端值缩小问题。没有拿真实数据比较之前，不要把实验参数推荐给看板管理员。

本机实测的关键结果可以这样读：

| 每个分片交几名 | 返回的第一名 | 返回数量 | 该桶计数误差上界 | 其他组未列出的计数 |
|---:|---|---:|---:|---:|
| 1 | south | 8 | 13 | 28 |
| 2 | common | 15 | 0 | 21 |

看到十三先不要慌。我们启用了 `show_term_doc_count_error`，要求把当前返回桶的计数误差提示也附在它旁边。按这道题的默认文档数降序，`doc_count_error_upper_bound` 是**这个返回桶可能少算多少的上界**。它不是说一定还要给南区锁加上十三，更不是告诉你真正的冠军是八加十三。

在这一轮，南区的候选确实含有南区锁，东、西两个校区报上来的名单中没写它。协调方没有看到两处的完整账本，于是保守地给了误差空间。你手里有原表，可以确认南区锁实际没有少算，只有八。错误发生在**谁能进入候选集合**，而不是南区锁数量本身。把“返回桶的计数准确”和“已经找对了所有该返回的桶”写成两道检查。

`sum_other_doc_count` 这里是没有列在最后这一个桶中的计数量。在我们这张每份材料恰好一个标签的表，第一轮是三十六减八得二十八，第二轮是三十六减十五得二十一。不能把二十八说成二十八种配件，也不能把它当作二十八条写入丢失。若下一批工单允许同时写两个原因，按桶加起来还可能大过工单数；缺字段则可能没有进入普通词项桶。

### 最后一页怎样知道读完了

如果这项决定真的影响采购，光把候选调大到看上去不再变化，我不会立刻签字。这份材料数量不大，先把所有不同原因逐页取出，再手工一遍对照。脚本下面那半段就是这么干的。`composite` 指组合聚合，可以用一个或多个来源组成分组键，按键的排序分页。我们只给一个来源，命名为 `label`，意思是每一个不同的故障类别组成一个桶。

这次 `size: 2` 管每页的桶数，不是每页几份故障单。第一页取 common 与 east，第二页取 south 与 west。请看输出里的 `continue`。服务回的 `after_key` 是下一次请求的接力棒，要按原结构放进请求的 `after`。不能凭肉眼拿“最后一只桶的键”重新造；有时这两个值看上去相同，接口并不承诺永远相同。

拿到四组后核对本次输出：

```text
continue {'label': 'east'}
continue {'label': 'west'}
{'common': 15, 'east': 6, 'south': 8, 'west': 7}
```

程序设最多四轮，是因为已知最多四种且每页二种，再给空页检查留了一次余量。真实遍历要检查服务端是否还有后续、有没有空页、游标是否停住、页与页是否重复，还要设时间和资源上限。撞到上限应标为未完成，不要把截断的结果当成全量。实验查的是封账后不再动的索引，若还在写入，也需要考虑一致的读取视图和明确截止时刻。

还有个常见误会。把所有桶按名字拉回来后，网页能不能直接拿第一页第一条宣称“这是总量第一”？不行。第一页按键排，数量最大恰好叫 common 只是巧合。把它改叫 `z-common`，总数仍为十五，它却跑到了后面。最后要按业务想要的计数排序，若并列还得声明是都入选还是另有优先级。

### 什么时候不值得取全量

如果只是故障台想在高峰里快速给值班员几个线索，可以接受标有范围、截断和可信度的近似榜单。把最大几个候选显示出来，留一个按确切类别回查的入口，附上时间段和未分类条数。每分钟遍历数十万种键，可能为了一张“大家猜猜看”的图挤掉真正的事故查询。

反过来，这张表若要结算、出正式公告或决定后续自动处理，就要做可追溯的精确对账。优先选有稳定窗口与可复查原始记录的离线任务，预先分批、限制同时运行数量，记住每批处理到哪里。关键不是“组合聚合一定强”，是你有没有为结论的后果支付足够的验证成本。

换一项考你：现在要找出现次数最少的几个故障旧码，你想把上面的词项桶改为按数量升序。先用三张纸想想，如果一个值在三个校区各出现一次，另一个值只在一个校区出现两次，局部最少的未必是全局最少。不能把按数量降序时的误差解释机械搬过来。应另查少见词项的适用范围，或在规模允许时列全后再按你要的规则判断。

## 两位值班员同时改工单，谁说了算

### 先不写程序，把纸分成两份

丙单这天又有了后续。最初西门柜卡住，还没分配给维修队，设备发来的序号是四十一。小严和小文在十点同时打开了这张单。十点零三，小文接到现场回电，设备已经好了，他把状态改成正常并把序号改为四十二。十点零四，小严终于挑好维修队，在自己那张旧单上填了蓝队，连同原状态一起提交。

先考虑一下最朴素的策略：“谁最后点保存，就采用谁带来的全部内容。”此时蓝队领到了任务，状态也退回卡住。时间上小严后点保存，业务上他用的却是更早的消息。把电脑时钟同步得更准也解决不了这个问题，两个动作本身就基于不同的信息。

改进一：“小严只写队伍，不动状态。”这次技术上没盖掉新状态，工单看起来是正常且已派蓝队。业务上仍然不对，因为这条工单已经不需要派修。只更新变化字段能减少无关覆盖，却不能代替重新判断当前条件是否还适合做这件事。

改进二：“保存之前先看我依据的版本有没有变化。”若有人改过，先拒绝这次依据过期的写入。值班员读到新状态后，可能根本不用做原动作。我们就沿这条路试一次。

### 一个序号记录谁写过，一个序号记录谁先坏

要分清两种编号。一种由业务侧给出，这里叫 `serial`，表示同一设备这轮有效事件的顺序。另一种由存储系统维护，`_seq_no` 是操作的序列号，`_primary_term` 表示主分片任期，主分片发生变化时需要区分不同任期的操作。它们配合指定你是依据文档的哪次修改提出下一次修改。具体接口见[乐观并发控制](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/optimistic-concurrency-control)。

“乐观”是先让双方各自读，不要求一拿纸就锁住整间办公室；真的写入时再看依据有没有过期。它适合冲突不那么频繁、修改有机会重新判断的场景。若上百个工人一直竞争同一张纸，不断读、改、冲突、再读的代价也很可观，这时应重新审视是不是把所有柜门都塞进了同一份大文档里。

把这段保存为 `dispatch.py`。它按确定顺序模拟两个客户端读取同一版本再先后写入，不依赖多线程抢到某一刻，所以可以重复。这是实机接口上的交错操作，不是压测并发吞吐。

```python
from pier import verify, prefix, ask

verify()
idx = prefix + "-desk"
ask("PUT",idx,{"settings":{"number_of_replicas":0,"number_of_shards":1},
               "mappings":{"dynamic":"strict","properties":{
                   "site":{"type":"keyword"},"owner":{"type":"keyword"},
                   "state":{"type":"keyword"},"serial":{"type":"integer"}}}})
doc = idx+"/_doc/locker-c"
original = {"site":"west","owner":"none","state":"jam","serial":41}
ask("PUT",doc,original)
one = ask("GET",doc)
two = ask("GET",doc)
def guarded(read, revised, expected):
    tag = "?if_seq_no={}&if_primary_term={}".format(
        read["_seq_no"],read["_primary_term"])
    out = ask("PUT",doc+tag,revised,expected)
    print(out.get("result") or out["error"]["type"])
    return out

guarded(one,dict(one["_source"],state="ok",serial=42),(200,))
guarded(two,dict(two["_source"],owner="blue"),(409,))
now = ask("GET",doc)
print(now["_source"])
assert now["_source"]["owner"]=="none" and now["_source"]["state"]=="ok"

# 新状态下不派修。另有复查人登记要求，单独确认后才改。
guarded(now,dict(now["_source"],owner="review"),(200,))
fresh = ask("GET",doc)
late = dict(original,owner="blue")
if late["serial"] < fresh["_source"]["serial"]:
    print("history only",late["serial"])
else:
    raise RuntimeError("check sequence")
print(ask("GET",doc)["_source"])
```

```powershell
py -3.12 -B -X utf8 dispatch.py
```

`guarded` 是这节最关键的一行包装。它把读出来的两个内部数字作为 `if_seq_no` 和 `if_primary_term` 带给服务器。请求描述的意思是：“如果还是我看过的那个版本，才让这次改动落下。”它没有用业务序号四十一去填内部参数。内部编号不是从工单业务时间换算出来的，在另一个索引、另一个分片上也不是你能拿来做全局先后的尺子。

本机返回的关键行如下。若你看到意外的四〇九，不要先把四〇九加入所有请求都允许的清单。只有第二次动作有明确的冲突预期，它是本次故障实验的成功条件。

```text
updated
version_conflict_engine_exception
{'site': 'west', 'owner': 'none', 'state': 'ok', 'serial': 42}
updated
history only 41
{'site': 'west', 'owner': 'review', 'state': 'ok', 'serial': 42}
```

第一个 `updated` 是小文。随后出现的冲突来自小严。查回来的服务状态仍然正常、无人派修、业务序号仍是四十二。为了说明改变条件后怎样继续，课堂新增一条规则：关闭的问题也要有人复核，但只登记复查角色，不派维修队。程序重新读取并以这次的内部版本提交 `review`，因此第二个更新成功。

最后，设备又送来一份过去的序号四十一。此刻你完全有机会先读一遍最新版本，获得合法的一对条件，然后拿这对条件把旧的业务状态写进去。系统会自动知道四十一旧于四十二吗？不会，除非你自己在业务校验里表达这条关系。程序在本地拦住了它，打印 `history only` 表示按规则只能保留历史。注意本例只是打印这个处置决定，并没有另建历史库或真的把纸寄出去。

### 学完冲突，为什么还要讲外部动作

假设派修真的连到了一套工单系统。你先写搜索库再通知工单系统，第二步失败，会出现“显示已派，实际没派”。你先通知工单系统再写搜索库，后者冲突，则出现“人已经出发，屏幕上显示没派”。把顺序调换不能让两件跨系统的事自动成为一个不可分割的动作。更不要用快速刷新的搜索结果充当唯一派修凭证。

我会请业务系统保存具有唯一动作号和审批条件的派修决定，搜索索引承担检索与展示。待发送的请求和正式决定有可核对的关联记录。外部系统如果能接受同一动作号多次提交而只执行一次，可以让发送方在结果不明时先按号查回执，再决定要不要补。若对方没有这种能力，且重复派人代价高，宁可转到人工核验也不要依赖盲目重试。

这就是智能运维里尤为重要的一条边界。助手读到“西门卡住”可以帮助找相似故障，提供上一次维修记录，或生成待审核的排障建议。它不应只凭一条搜索命中安排上门。把工单号、最近有效状态、发生时间、入库时间、数据完整性和原始依据一起放进建议。若同一序号有冲突、视图已经过期或必要来源缺失，先给出待核原因，别让模型猜一个“最像真的”状态。

## 扩到十二所学校，上线前请先替夜班算两本账

### 空间账：一台能装下，不等于少一台还能运行

采购表上说每天收两千万条检查，每条原始输入平均九百字节。这里用十进制，一吉字节（GB）为十亿字节。每天原始输入约十八吉字节。试点团队拿了七个完整工作日，保留同样的原文、字段、分析规则和排序字段，等合并趋稳后测得主分片占用约是原始数据的一点三倍。这个倍率是**题设测量值**，不是产品常数。请你算一算九十天全热、一份额外副本的账。

一天主分片二十三点四吉字节，九十天二千一百零六吉字节，额外一份副本使总量到四千二百一十二吉字节。这个数还没包括重建期间的影子索引、合并临时空间、节点日志、持续流入及独立快照。若旧版保留九十天又在同一批节点重建九十天新版，两边实测大小近似时，光两套主要数据就可能接近八千四百二十四吉字节。你能不能选在磁盘只剩百分之十的时候做一次完整重建？先拿出空间来源再谈。

假设有六个数据节点，分在三个独立机房区，每区两个，每台两千吉字节。我们自己给演算定一条规则：正常或故障恢复后，每台最多按七成做长期预算。不要把七成当成软件默认水位。六台可以按八千四百吉字节计划，减掉整个一区后只剩五千六百。日常保留量四千二百一十二在两种情况下似乎都能放下；但双份重建即使在六台都在的时候，也已经越过这条自定线。

再退一步，五千六百是四台总和。如果分片按某个大校区的路由集中在一台，或者副本必须放到不同区域但合格节点太少，集群仍可能无法按计划把材料摆好。检验时要看每个节点实际空间、每个分片大小、分配约束、恢复带宽、前台写入与查询延迟。总和通过只能说明暂时没从总量上否决，不能替代故障演练。

我会先问师傅真正高频查的是哪几天。如果近十四天需要秒级回查，其余只供月底少量审计，热数据副本合计约六百五十五点二吉字节。剩余七十六天还需要三千五百五十六点八吉字节，在同样的物理倍率和副本假设下不会因为改了一张标签就消失。分层的收益可能来自较低成本的介质和不同服务目标，代价是历史查询等待、更复杂的恢复以及每层自己的资源限制。

### 时间账：十五分钟恢复，为什么四十分钟才追平

每天两千万条，平均每秒约二百三十一点五条。学校集中取件的时段按平均的十二倍考虑，每秒接近二千七百七十八条。不要拿这个平均值去承诺最忙五分钟。先用实际峰值的字段长度、嵌套对象数量、刷新周期、活动查询和副本设置做有上限的隔离回放，找出成功写入速度与排队长度开始持续分离的时刻。

再给你一个停机窗口题。写入口中断十五分钟，期间每秒仍来二千条，独立持久队列没有丢。恢复时正在上课，每秒仍来一千八百条，下游合格写入能力为每秒三千条，包含新流量。积了多少，多久才能回到没有旧欠账？

积压一百八十万条，净能力每秒一千二百，追完要一千五百秒，也就是二十五分钟。从事故开始合计四十分钟，和“入口恢复用了十五分钟”可以同时成立。若新流量回到每秒二千八百条，净能力只剩二百，追完要九千秒，也就是两个半小时。遇到重复、坏消息、变大文档和合并争用还可能更久。不要把请求发送速率直接当成成功落下且口径正确的速率。

如果要求恢复后十分钟追完，在每秒一千八百新流量不变的前提下，额外要一百八十万除以六百，即每秒三千条的追赶能力，总共每秒四千八百条合格写入。平台若只能给三千，要么增加经过实测的容量，要么减少有明确授权的非关键写入，要么提前谈清恢复承诺。不能靠加大客户端同时重试次数把差额从报表上抹掉。

### 十二所学校的权限、恢复和换版

把系统分成接收、搜索、日常值班和受控运维几类入口。接收端只接受批准的字段和来源，不让任意设备决定要写到哪个学校；查询端根据已确认的身份限定授权范围，汇总数字也要遵守同一范围。客户浏览器上隐藏一个下拉框，不足以证明服务端阻止了越界查询。只用虚构学校和测试账户，核对各自能查本校测试记录，跨校请求按约定拒绝或仅返回允许的数据，留好审计摘要。

集群里要把“谁负责协调集群状态”与“谁存哪一份数据”分开设计。三位有投票权的合格成员分到三个故障域，按这个简化题目一次少一位还能有两位形成多数；同时仍要让关键分片的主副本分散，入口也不能全放在消失的那一区。多数还在和所有工单都能读取可以独立失败。如果存储节点布局没有独立性，增加投票成员救不回缺掉的材料。

恢复计划从维修业务反推。比如师傅能接受最近五分钟的材料稍后补，半小时内要能查近一天，三小时内要能查全月。先记录故障前最后一份可恢复快照的位置，查它和当前之间还有哪些有序输入能重放。若快照间隔一小时、来源也只留十分钟，可能有五十分钟没有任何副本可供补回。你不能只拿“有快照”三个字去承诺五分钟。

升级前拿一份脱敏样本和授权生成的快照去隔离环境恢复。核对支持的版本路径、插件、客户端、索引创建版本以及模板。拿 a 到 e 比查词、分桶、冲突和导出名单；再核对一份大校区的代表性负载。索引别名像用户一直认识的柜台牌子，可以把查询指向新柜，但它不是把所有改动同步回旧柜的工具。

真正切换前固定一个变更编号，列出旧读指向、新读指向、写入口、增量起点、删除和更正如何同步、什么时候停止放量。先影子读取比较，再让少量低风险账户走新读路径；检查两边失败率、命中身份、缺字段、排序和用时。若新旧分歧超出批准界限，停下扩大范围。只有旧侧仍完整、权限规则一致且写入能对上时，才能把读路径切回去。涉及二进制升级时更不能拿旧程序直接打开新版数据目录试运气。

### 事故演练：三个校区的异常都在减少，值班员却接到了更多电话

周一九点，新的柜机固件从一所学校扩大到三所。九点十分，按整句统计的卡住类故障下降六成，来电增加一倍。九点十二分，系统健康是绿色，接口响应快，入口每分钟成功请求量基本不变。请暂停，先写两条能相互区分的假设，再选一份能最快改变决策的证据。

我会暂缓继续扩大固件范围，保留旧读路径和电话登记，先区分真实故障与观测变化可能同时发生。让客服给出几条脱敏的可核对事件号，按同一校区、同一时间范围沿源头、批量逐项回执、按号读取、搜索、整句分桶找最后一致位置。若连源头都没有，继续往设备侧查；若有出错回执，看是否新增字段或类型变化；若按号有、全文也有、整句缺，先看长度与映射。

追加证据：新固件把位置、状态和诊断提示拼进描述，样本的整句字段开始超过长度限制。旧版还把“卡住”和“已解除”写进同一类消息。这样已经能解释报表为何突然变安静，却不能证明用户打来电话是因为固件真的卡住更多。要把真实故障率另交独立证据：每千次有效开门的失败次数、现场维修记录、同一时段保留旧版的对照校区和未完成取件数。

先修观测可以临时以已验证的稳定状态字段重建对照，缺失项单列，不直接让新算法派人。修完后拿故意超过长度的 c、同单两次检查的甲、晚到的 early 作回归，确认按号名单和合格分母一致。若找不到可信状态来源，就给图明确加上数据风险说明，保留人工核查，等待重新处理。给主管的结论分开写：已证实的口径偏差、用户影响仍待证实的部分、下一次复核的时间和负责人。

## 面试答辩：从一张错派的维修单讲到全校检索方案

### 第一问：让你用三十秒把这门技术介绍给维修主管，你怎么说

**参考回答。** 我会把每张工单整理成一份有标识、有时间和字段定义的材料。Elasticsearch 是把这些材料建成可查索引、分散检索和汇总的系统。师傅能按单号精确找，能按描述里的几个词查相似故障，也能按地点看分布。它擅长帮人找材料。最终要不要派人，要对照有效状态、审批和派修系统的回执。

**追问：我已经有能查单号的数据库，为什么还要再维护一套？** 如果需求只是按号查一单、一天几十次，现成数据库和索引已经足够，我不主动引入同步延迟和新的故障点。若需要跨多年描述做分词、相关性、组合过滤和并发聚合，先用代表性数据测两套候选方案，再比较可接受的更新延迟、分析灵活性、人力和故障恢复成本。搜索库若是衍生副本，就要能从权威来源重建，写清谁是最终依据。

### 第二问：三分钟讲完一条留言从写入到被搜到的路线

**参考回答。** 我先讲写入口。客户端带上目标索引、文档标识和符合合同的字段。请求到接待节点，系统按路由选主分片；若使用预处理流水线，还要看实际落到的目标和处理后的字段。主分片处理操作，映射决定哪些值能接收、要建立哪些索引结构。存在副本时按复制协议传播；持久性受确认与事务日志设置影响。批量请求必须拆到单项看，我本地一次外层成功而四份里只有三份创建成功。

再讲可见性。我关闭实验索引的定时刷新，看到已知编号能读到而搜索计数为零。手工刷新后，搜索视图看到三张。补写失败记录并再次刷新才看到四张。这个实验隔开了确认和搜索可见，没有模拟断电。普通读写是否要等刷新，要看使用者是按号回显还是立即按条件检索。

最后讲查询。协调阶段向目标分片的适当副本发出查询，先得到候选和相关聚合信息，汇总后再取所需具体内容。用户看到的是经过条件、排序、截断和字段映射共同决定的结果。交付时我会查是否超时、是否有分片失败、总量是等于还是至少、当前一页是否完整，以及结果是否回答了师傅的原问题。

**追问：给你一分钟给出反例。** 四条原始文档都在，按整句分组只有三张，原因是长消息没有该子字段的索引值。如果只说“写入和健康都成功了”，这个差错永远下不去。

### 第三问：一条消息既要分词又要排序，应该把全文排序打开吗

**参考回答。** 我会先问用户想按什么排序。若想按发生时间，直接使用有明确单位和时区的日期字段；若想按柜门编号排序，先确定它是业务编码还是数值次序。若要按消息原句统计，可在长度和基数可控的情况下另建关键词表示。全文分析后的碎词和原句不是同一种东西，盲目给文本启用代价高的内存结构，也未必得到需要的排序。

**追问：原文保存了，是否随时能新开一个子字段？** 修改映射能让后续写入按新定义处理，不代表旧材料已经拿到新的索引项。用新旧时间段各取样，比较子字段存在率，必要时按可恢复计划重建，并核查历史数据能否从原始输入还原。要是源头把字段删掉了，先解决原件从哪里找。

### 第四问：为什么嵌套类型已经改好了，甲单还会被选中

**参考回答。** 嵌套映射提供了逐个子对象判断的机会。我们仍可能写错查询范围。两个独立的嵌套查询各自只需找到一个满足条件的子对象，父文档就能同时通过。甲西门正常、东门卡住，分开查询两次都通过。把地点与结论放进同一嵌套条件才排除甲。用返回的内部命中证明是哪一行。

**追问：那我把“正常”写到同一个条件里能证明它从没卡住吗？** 有一行正常只能证明出现过正常。要证明从未卡住，就在外层排除存在卡住检查的父单；再根据合同决定是否要求至少一条有效检查。乙和戊正好分别反驳两个容易混淆的说法。

### 第五问：为什么按时间排完序仍然会重复

**参考回答。** 先确认时间相同的材料有没有稳定的第二排序字段。再确认翻页时资料是否正在变化。即使时间加单号已经排出唯一顺序，按偏移跳过两张也会因为前面插来一张而重复 b。按完整游标继续能解决部分位置漂移，却仍然会错过新插到游标之前的 early。要导出某一时点的可见集合，固定查询、排序和视图，逐页使用服务器返回的整组排序值和最新视图编号。

**追问：导出到三分之二时视图过期，能否重开一张从原位置继续？** 不能默认是原视图，尤其不能把旧视图内部的消除平局项直接用于新视图。确认业务是否允许按稳定不变的范围重新核对；如不允许，以新任务重建。已经发出的半成品要能标识为不完整，防止两个版本拼到一起。

### 第六问：业务说分组数字不能错，你把候选数调大十倍行不行

**参考回答。** 调大候选能让原本被截掉的桶有机会进总台，可能值得做，但它是一个需要验证的优化，不是正确性合同。现场先看排序方式、分片分布、桶数、误差提示、缺失和多值，再用确定输入做全量对照。刚才三个库都把弹簧排第二，只取第一名时全局十五条没有进候选。

**追问：桌面只能显示五行，为什么还要遍历所有组？** 展示五行和找出准确前五不是同一件事。允许近似可以把成本控制住，要求严格就应考虑封账数据、按键遍历、离线汇总或预先维护可验证的统计表。若每条材料可以归入多组，还要先问总量是不同工单数还是原因关联次数。

### 第七问：网关等不到批量回信，为什么不能把原请求无限重放

**参考回答。** 超时是客户端没能在期限内看到完整结论，服务端可能已经落下其中一部分。先查入口追踪记录和可核对的单号，拿到单项回执时分开处理。永久格式问题进入修正队列，临时容量拒绝按限制重试，结果不明按稳定身份核实。重放节奏要让队列下降，不能让所有节点在同一秒一起涌进来。

**追问：同样的编号能完全解决重复吗？** 编号要在实际落到的索引和路由范围里才有意义。滚动后写入目标换了，用相同编号也可能落在另一只索引里。还要问同编号的内容可否变化，是否真的代表同一业务事件，重试是否会重复触发外部副作用。仅看冲突码无法替你回答这些问题。

### 第八问：再试一次写入就成功了，为什么还是错派

**参考回答。** 小文已把编号四十二的恢复结果写入。小严用四十一时读到的内部版本派修，第一次被冲突挡住。如果他只取一对新版内部编号，保持旧动作不变再次发出，这次可能成功，但维修业务要求已经改变。遇到冲突必须重新读取状态、重算派修条件、核对动作是否已执行，再决定取消、复查或重提。

**追问：若两人只是在补充不同的现场说明呢？** 先查说明能否各自保留，是否有独立的记录号、时间和作者。若允许并存，以独立事件追加或确认无冲突后合并，再带版本提交。不要用“一律拒绝第二位”牺牲真实资料，也不要用后写覆盖去解决两段都有意义的文字。

### 第九问：写入慢，谁先查磁盘，谁先查应用

**参考回答。** 我先把总时长拆成客户端等批、排队、网络、服务端执行、等待可见、失败重试。横向对照同一时刻的请求体大小、每批条数、处理器耗时、拒绝、写线程队列、热点分片、合并、磁盘时延、内存回收与搜索流量。只有某校区慢时查它的路由和新字段，同一机器上的几个不相关索引同时慢时优先看共同资源。先保留时间线再调参数。

**追问：积压很大，关掉刷新让写入更快？** 先核对是否真卡在刷新、当前搜索能接受多长延迟、是否还有等刷新才能返回的业务、是否能重放和回退。隔离的离线重建索引可以测试不同刷新策略，完成后恢复设置并验可见性。在线值班入口靠搜索发现故障，盲目扩大不可见时间可能带来更大的漏报。

### 第十问：机房维护，页面还是绿的，能继续停下一台吗

**参考回答。** 绿色主要回答必要分片是否已分配，不说明用户查询一定快、数据一定齐、恢复带宽一定够，也不保证下一次故障还承受得住。我会核对当前节点和副本所在的独立区域、投票成员是否仍有多数、恢复中分片和剩余磁盘、客户端入口与错误预算，再做带业务标记的写入和检索确认。未达到维护前批准的条件就停下来。

**追问：单机实验设零副本也能是绿的，能否照做消除线上黄色？** 把目标降低可以让某些状态显示改变，却放弃了原本要求的冗余。先通过分配解释查清是节点不足、规则冲突、磁盘限制还是其他故障。恢复所需条件后再复测。若业务正式接受其他风险水平，那是另一次经过批准的设计变更。

### 第十一问：怎么把旧字段迁移到新结构而不丢历史

**参考回答。** 我会先登记源索引、映射、模板和写入路径，取一组含短句、长句、缺项、冲突和迟到资料的验收样本。在新目标创建明确映射，固定历史基线，再小批重建。跟踪失败项与变更日志，确保重建期间新增、修改和删除都能补到明确定义的截止点。核对业务身份和代表性查询，不能只看总数。先让旧读与新读并排比较，再逐步切换。

**追问：旧查询还有人用怎么办？** 把查询客户端版本和仪表盘也纳入迁移清单。兼容期保留旧名或旧读路径，明确谁还在读旧字段、什么条件下才允许下线。若新写内容已经包含旧映射表达不了的对象，回切前先解决旧格式能否无损表达，不能只把牌子换回去。

### 第十二问：假如由你带新人做一次真实复盘，能拿什么材料

**参考回答。** 我会从一张经过脱敏且有可靠来源的工单开始，分别列出真实业务状态、接入回执、索引可见、搜索命中、聚合展示和通知记录。给每一层填实际时刻、证据、缺口以及可能推翻当前判断的下一项检查。课堂能提供四张留言的批量回信、逐层不同的查询名单、分片排行榜和角度不同的同单检查；真实项目还要补确认授权、用户影响和修复后的观察期。

**追问：你凭什么让模型自动推荐根因？** 我会先把问题拆成检索候选和验证结论，给相似记录保留原始标识、适用时间、权限和证据片段。用人工核验的独立样本观察相关材料有没有被找回、误选多少、越权或过期材料是否被排除。检索到了相同词语不等于原因相同，模型给出的建议应指向下一步可核实操作。高代价动作必须有明确授权、限制和回退，不用生成文字替代决定。

## 毕业交班：你能拒绝一张看似合理的派修单吗

### 不再给你排好序的检查记录

这次只给事件，没有完整工单。每行依次为工单、地点、这个地点本代的业务顺序和状态。不允许跨地点比较顺序。相同顺序、相同内容是同一事实的重复回执；相同顺序、不同内容且没有订正凭据，视为冲突。假设工单和地点组成的每一组都只跨一个设备代次，先检查最新序号。只有最新状态唯一且卡住的西门单才允许进入待审派修名单。

```text
p west 1 jam
p west 2 ok
q east 5 jam
q west 6 ok
r west 3 jam
r west 3 jam
s west 1 jam
s west 1 ok
```

先把以下结果写在纸上。原始行里卡住出现了几次？有几张工单曾在西门留下过卡住回报？有几张西门工单明确应送去核实维修，几张必须先查冲突？全部行倒过来后判定是否会变？现在又来两条 r 的西门回执，先来四号正常，再来二号卡住，最终名单该怎么变？

别急着看代码。把你会保存的字段和查询路径写在旁边，说明为什么不用“搜到最后一条卡住记录”然后直接去派人。最后选一种故障：上游重传、时间窗口少一页、当前状态更新冲突。请交一份能推翻你第一个猜测的证据，以及不会误伤真实业务的回退动作。

### 老师批改：先比名单，再比数量

卡住出现五行：p 一次，q 东门一次，r 两次，s 一次。若问曾在西门报告卡住的工单，只有 p、r、s 三张。p 后来明确恢复，q 是别处出问题，r 两次同一事实只算一次，s 的最新序号没有唯一答案。最终 r 送去复查维修，s 待核。倒序仍然一样。新消息到来后 r 的第四号胜过第二号，确定需要派修的西门名单变空，s 仍待核。

不必启动服务，把这段保存成 `transfer.py`，运行 `py -3.12 -B -X utf8 transfer.py`。它是用来逐项比对的独立计算器，不是另一种搜索语法。字典的键同时保留工单和地点，每个业务序号下面用集合保留不同结论。最后选最大的业务序号，先检查有几种结论，只有一种才取出。打印条目的排列次序可以变，但键对应的状态不能变。

```python
def check(raw, name):
    proof = {}
    for row in raw:
        ticket,gate,seq,status = row
        proof.setdefault((ticket,gate),{}).setdefault(seq,set()).add(status)
    decision = {}
    for key, by_seq in proof.items():
        states = by_seq[max(by_seq)]
        decision[key] = next(iter(states)) if len(states)==1 else "unknown"
    print(name, decision)
    return decision

claims = [
    ("p","west",1,"jam"),("p","west",2,"ok"),
    ("q","east",5,"jam"),("q","west",6,"ok"),
    ("r","west",3,"jam"),("r","west",3,"jam"),
    ("s","west",1,"jam"),("s","west",1,"ok")
]
base = check(claims,"base")
assert base[("p","west")]=="ok" and base[("s","west")]=="unknown"
assert [k for k in base if k[1]=="west" and base[k]=="jam"]==[("r","west")]
new = check(claims+[("r","west",4,"ok"),("r","west",2,"jam")],"new")
assert new[("r","west")]=="ok"
assert check(list(reversed(claims)),"reverse")==base
```

如果倒序一跑就变，回“两位值班员”重画记录生效顺序与收到顺序。如果 q 被派到西门，回去重做甲单两次查询的区别。如果 s 被你填成正常，想想你是否在数据进入存储时就让最后一条覆盖了第一条，以致连冲突都无从发现。如果你只保存命中卡住的行，p 的恢复从一开始就不在候选里，后面怎样排序都救不回来。

再谈一个脚本不能自己说明的缺口。假如某柜门整晚一条回执也没有，计算器不会凭空创造那个键。你还要拿到独立的在运清单和应报时刻，做一次差集。再问一次，某柜门的序号回到一，是换了一代设备，还是清单串错了学校？在补齐设备代次和身份之前，最大的序号不再可靠。能说清这种失效条件，才可以把这个算法交给别人维护。

### 停机、清理和可公开的练习作品

每次运行带创建操作的脚本都会产生带随机前缀的新索引。学习机空间有限，不要无限循环。先保存自己的判题纸和脱敏输出，记下运行环境、用过的脚本名以及每个脚本打印的实验前缀。第二窗口完成后回第一窗口按 `Ctrl+C`，如果批处理询问是否结束本次任务，在确认是自己的实验后结束它。等终端交还提示符。按启动时同样的方法核对原进程和两个端口，确认实例确实停止，别按 Java 进程名成批关闭。

只想休息就保留整套课堂目录。要从零开始，另建空目录更容易区别新旧结果。不需要本批样本时，确认实例已退出、解压目录是新建的 `parcel-school\engine`、数据与日志没有指向外部，保留自己写的源文件和需要的配置副本，再在文件管理器里将**这次新解压的实验目录**移入回收站。该目录包含本批全部索引；若系统提示不可恢复而你仍需样本就取消。无需执行通配符删除索引，也不要清空机器上其他服务的存储。

我建议提交一份能让同学亲自判错的作品：一页场景和合同，四张留言及第一批失败回执，甲单在三种查询中的名单，一份说明六张纸为何仍漏一张的时间线，三分片榜单和逐桶复核的差异，最后附最新状态计算器及新旧输入。至少挑一道答辩录成自己的三分钟讲解，标出哪一处原先猜错、哪条证据让你改口。公开仓库只放自制材料和练习脚本，不放下载包、节点数据、真实工单、内部地址及凭据。

这里在 Windows 隔离单节点上跑过本课的本机程序和合成样本。分片候选是在同一个节点上用三个单分片索引演示的。真实三地容灾、访问隔离、快照恢复、上线时的滚动升级与生产容量都是设计推演。简历上可以讲你验证了哪一个查询会误选、如何写出能抓住错误的用例；没有负责过生产值班，就不要把三所学校写成客户经历。
