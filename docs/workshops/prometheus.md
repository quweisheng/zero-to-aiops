## 实战工作坊：早班车开走了，站牌为什么还写着“马上到”？

### 请坐在站台，先别登录监控

早上七点四十。公交车已经从橡树站开走，电子站牌上却还写着“还有一分钟到站”。你等了五分钟，数字没有变。打电话给值班员，他认真检查后告诉你：“两套监控都显示绿色，我们每隔几秒就能读到这块屏的消息。”

你会怎么说？先把困惑写在纸上。很多人会问“那是不是线断了”，也有人说“再查一次，间隔改短点”。我会先请对方把读到的那条消息念出来，尤其是**消息里的时间**。假如他刚刚读到的内容是“七点三十八分，橡树站换过一次画面”，这通电话已经帮我们排除了一种误解：你刚刚读到一份旧报纸，不能因此说新闻刚刚发生。

今天我们给一家虚构的公交公司值一次班。站台装有电子屏，负责收集换屏回执的程序叫汇集器，另有一份独立排班表告诉我们今天应该有哪块屏工作。Prometheus 定期来收数字，按约定把问题报出来。你只需要自己的练习电脑、一张纸和一支笔，所有班次、时间与故障都是虚构的。不会连接真实车辆、公交系统或公司监控，不会发短信，不操作任何远处的屏。

学完这次值班，我会拿走课本，递给你一张陌生线路的排班表，让你自己判定：哪块屏应当显示却失联，哪块屏仍有回执但内容过期，哪块屏的钟偏向了未来，什么时候值班员才该为此起身。你还要能拿出一个文件，让另一台没有站牌的电脑也能验证你说的话。只会在图上圈红点，不算做完。

如果你第一次见 Prometheus，先把它当成一个按时来抄表、保存表底并能对表底做运算的同事。它带了两样用具：一块能在某个时刻提问的计算板，写在板上的语言叫 PromQL，展开是 Prometheus Query Language，即 Prometheus 查询语言；另一本值班守则，把需要反复计算的式子和需要叫人的条件写成规则。会用这个比喻就能进教室。它不负责开车、刷新屏幕，也不替你判断公交预测本身准不准。

### 把墙上的钟、手表和纸上的日期分开

在纸上画三列。第一列写“我现在提问的时刻”，第二列写“上一次采到这个数的时刻”，第三列写“采来的数值”。这里故意把数值也设计成时间，单位统一是秒。为了好算，把七点整记为第零秒。此时不是在讨论时区，所有钟事先对过，暂时不计网络延迟。

| 提问时刻 | 最新样本的采集时刻 | 样本内写的换屏时刻 | 离上次采集 | 离上次换屏 |
| --- | --- | --- | --- | --- |
| 第六十秒 | 第六十秒 | 第六十秒 | 零秒 | 零秒 |
| 第一百二十秒 | 第一百二十秒 | 第六十秒 | 零秒 | 六十秒 |
| 第一百五十秒 | 第一百二十秒 | 第六十秒 | 三十秒 | 九十秒 |
| 第一百八十秒 | 第一百八十秒 | 第六十秒 | 零秒 | 一百二十秒 |

把最后两列盖起来，先自己做减法。算到第三行停一下。假设我们约定“超过九十秒没换屏才算老”，第三行够不够？不够，等于不算超过。最后一行够了没有？够。此时你再去看倒数第二列，最近一次采集恰好就在提问这一秒。**旧的是业务消息，不是这次读取动作。** 如果一开始就在图上找抓取失败，你将错过这四行里最重要的线索。

真实系统一般用协调世界时的统一起点，即一九七〇年一月一日零点，到目标时刻经过的秒数来表示时间。写到程序里常叫 Unix 时间戳。两台对好钟的机器即使一个显示北京时间、一个显示伦敦时间，指向同一瞬间的这种秒数应该一致。到后面的自动练习，干脆把起点定成那一秒。这让你可以复用纸上的小数字，不必在脑子里减两个十位整数。

来做个反例。如果第三列突然写着一百七十，而第一列只有一百五十，做减法得到负二十。它绝不表示我们抢在未来二十秒完成了刷新。先看双方单位，其次核对哪一方在打点，是屏幕、汇集器还是后台排程程序，最后从这些机器的校时记录中查偏差。某些界面会把负值截掉以免图不好看，此处恰好会丢掉最重要的证据。课上把早于负十五秒单列出来，十五是我们自己约定的误差容忍，不是软件对钟差的保证。

再换一个更隐蔽的反例。站牌每秒重画一次同一张错误的图，第三列一直变化，投诉依旧存在。你现在该质疑的不是减法，而是“换屏”的定义。课堂把它严格限定为屏上程序确认应用了**新一版业务内容**的时刻，重复绘制同一版不更新这个数；即便如此，程序确认也不证明屏幕真的亮着，或新内容来自最新车辆位置。要判断后两件事，需要独立的显示检查和车辆数据时间。先把能回答和不能回答的问题划清，你才知道这门课的绿色到底值多少钱。

### 在小纸片上发明一门查询语言

画四张卡，每张卡顶部留三行，分别写项目名、线路和站点，底下写数值。线路写作 `route`，站点写作 `stop`。一号线用 `r1`，二号线用 `r2`，橡树站用 `oak`，公园站用 `park`。注意一号线、二号线都经过橡树站，它们各有一块屏。站名相同，并不表示可以共用一条回执。这里的站点用固定编号作代号，正式系统里不要直接拿可能重名、会改名的展示文字做唯一标识。

```text
board_expected{route="r1",stop="oak"} 1
board_expected{route="r2",stop="oak"} 1
board_expected{route="r2",stop="park"} 0
board_applied_timestamp_seconds{route="r2",stop="oak"} 180
```

前三张来自排班表。`board_expected` 的意思是这块屏当前是否应该工作，一表示是，零表示否。最后一张来自汇集器，`board_applied_timestamp_seconds` 是上面第三列，以秒计的最后一次应用新内容的时间。每一行是一个指标样本的文本写法，花括号内的键和值是标签，花括号外最后一个数是读数。这里没有在行尾再提供额外的样本时间，采集时刻由来读的同事另记。初学者常把行末的一百八十看成采集时间，再问为什么还要第二列；把两种卡分开摆一次，就容易记住了。

先做最容易的一道查询：把排班卡中所有“值等于一”的挑出来。别在零那张卡上画个叉继续留在手里，真的把它放下。我们现在要找的是**哪些对象存在于筛选结果中**。再从剩下的卡中，划掉已拿到回执且线路和站点都能对上的。手上还剩哪张？一号线橡树站。公园站没有回执不算失踪，二号线的回执不能替一号线签收。

把刚才的动作写上计算板。先读左边，括号里双等号是在筛选，`unless` 是“除去右边能匹配到的”，`on` 括号里只列要比对的标签名。空格和换行方便阅读。右侧不比较数值，有回执就划掉，所以一份昨天的回执也会被它算作“有”。这条式子只负责点名，不能代替查日期。

```promql
(board_expected == 1)
  unless on (route, stop) board_applied_timestamp_seconds
```

把 `route,` 从匹配名单里抹掉会怎样？请自己做错一次。二号线橡树站的卡能同时和两张排班卡对上，结果一张都不剩。反过来，如果完全不写 `on` 呢？在上面四张简化卡上碰巧可行，但真正采集时，Prometheus 还会注明找谁拿的表。排班卡来自一个任务，回执卡来自另一个任务，任务名和来源地址都不相同。默认比较的普通标签对不上，两块屏都可能被说成失踪。**要同时避开“匹配太松”和“匹配太紧”，先写清一块实体在两张表里共同用什么识别。**

请接着写第二条。`time()` 给出提问时刻，分别减掉收上来的回执读数，再筛出严格大于九十的行。提问时刻是一个单独的数，叫标量；回执集合是同一时刻能选到的若干带标签读数，叫瞬时向量。它不要求各行恰在同一秒被采集。一个数减一叠卡，在这里就是在每张卡上都做同样的减法，再把它们交还给你。若手中一张卡也没有，减完仍然是空，不会无中生有地得到一个很大的年龄。

```promql
(time() - board_applied_timestamp_seconds) > 90
```

此刻还不能叫人。第二条可能选到已停运但还在发送旧值的屏。怎样补条件？用 `and on (route, stop) (board_expected == 1)` 把左边的老卡和右边的在班名单求交集。`and` 在此处比较成员资格，保留左边的值；如果把左右互换，身份可能仍对应同一块屏，输出却会变成排班值一，来源标签也不同。要把“迟了多少秒”传给值班员，哪侧作左手就很重要。

这四张卡足够让你开始看[运算符官方指南](https://prometheus.io/docs/prometheus/latest/querying/operators/)。读到 `binary operators`，把它想成拿两边的材料做运算；`logical/set operators` 是按成员关系做交、并、差；`vector matching` 是规定两叠卡用什么配对。担心公式太多时，先画卡再写表达式。你能在纸上说明每张卡为什么留下、什么值应该留下，才知道软件返回空白时该不该相信。

## 基础实验：让一分钟走得比秒针快

### 不装服务，先挑一支能判卷的笔

有时工程师会说：“我写了连续两小时异常才触发的规则，明天再看吧。”这办法遇到月底才出现一次的问题就很难用了。Prometheus 随发行包带有一个命令行工具 `promtool`。它能检查规则格式，也能把我们指定的样本按虚拟时刻送进规则计算，再与预先写下的答案逐项比对。我们要的是后一种本领。做完前几节都不必开服务器，也不必真的等上八分钟。

这里把练习固定到 [Prometheus 3.17.0 官方发行包](https://github.com/prometheus/prometheus/releases/tag/v3.17.0)。原课另有容器示例；这次用的是一对同版的独立程序，只用于个人练习，避免误用容器里的配置。你不需要在已有服务器上升级，也不要复用它的数据目录。请先在获准运行官方工具的个人电脑上创建一个全新的空目录，取名如 `station-class`。文件管理器打开“显示文件扩展名”，后面每个文件用纯文本、`UTF-8` 编码保存，文件名大小写和后缀照抄。目录名已用过就另取，不要覆盖。Windows 下可在文件管理器打开这个新目录，右击空白处选择“在终端中打开”，确认标签页使用 PowerShell。在本课指定的 Windows 包上，压缩包和解压程序合计约四亿字节，建议给整个练习另留至少一吉字节可用空间，并在运行时观察剩余容量。这是练习余量，不是长期运行规格。

以常见的六十四位英特尔或兼容处理器的 Windows 为例。开一个 PowerShell 终端，切到刚才那个目录，执行下面两条，一次只执行一行。第一条显示位置，第二条把隐藏项也列出来。不是自己的空目录就停下。各章写的命令都假定你还在同一层。

```powershell
Get-Location
Get-ChildItem -Force
```

从官方发布页的附件中选 `prometheus-3.17.0.windows-amd64.zip`。`windows` 表示系统，`amd64` 表示处理器架构，并不限定某一家厂商。把这个压缩包放进空目录，保持文件名不变。下载失败或公司策略限制执行，向管理员申请允许使用的离线副本，不要改系统策略。拿到文件后先算摘要：

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\prometheus-3.17.0.windows-amd64.zip | Format-List
```

`SHA256` 是把整份文件计算成固定长度指纹的算法。`-LiteralPath` 把后面的路径当成字面文件名，竖线把前一步的结果交给后面的显示命令，避免终端窄时把最后几位藏掉。逐位比对[官方下载表](https://prometheus.io/download/)或相应版本发布材料中同一文件的校验值。这个指定压缩包应该是下面这一串，大小写不影响比对；其他平台的包不能用这个数。对不上先停，不要拿另一个版本凑。

```text
855e5b8faef5b332da9ee49dd18cb14eaa8e215cdccf0a7e54c3f24cec39f3d9
```

确认来源和摘要后解压，第二行让判卷工具自报身份。第三行是另一支真正存数据的程序，先只看版本，不启动它。

```powershell
Expand-Archive -LiteralPath .\prometheus-3.17.0.windows-amd64.zip -DestinationPath binaries
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe --version
.\binaries\prometheus-3.17.0.windows-amd64\prometheus.exe --version
```

两处都应看到 `3.17.0`。最前面的点和反斜杠表示从目前所在目录开始找程序，避免找错已经装在系统里的版本。解压目标目录 `binaries` 必须原先不存在；如果提示路径找不到，先逐层看解压后多了一层还是少了一层。下文练习文件全部与 `binaries` 目录并列，别存进程序包。

用 Linux 或 macOS 的同学从同一发行页选系统和架构对应的压缩包，按各自包的摘要核验后在新的个人目录解压。把以下命令开头的整段可执行路径改成自己解压得到的 `./目录名/promtool`，后面子命令、参数和文件内容不变。下面的数字和规则不需要工具以管理员身份运行。最后的联网小节其实也只用本机回环地址，在没有运行本地进程权限的电脑上跳过即可，仍能完成大部分练习。

### 先签一张规则表，再往里塞数据

在编辑器新建 `boards.yml`。这种用缩进表示层次的文本格式叫 YAML。最左侧的短横是列表的一项，往下多缩进两个空格一般表示进入一层，禁止用制表符冒充空格。冒号左边是字段名，右边是值。竖线表示把下面缩进的多行文字作为一段交给查询引擎。别把代码围栏或文件名抄进去。

```yaml
groups:
  - name: board_watch
    interval: 1m
    rules:
      - record: board:age_seconds
        expr: time() - board_applied_timestamp_seconds{job="hub"}

      - alert: BoardOld
        expr: |
          (board:age_seconds > 90)
            and on (route, stop) (board_expected{job="book"} == 1)
        for: 2m
        keep_firing_for: 2m
        labels:
          team: screen
        annotations:
          note: '{{ $labels.route }}/{{ $labels.stop }} old'

      - alert: BoardLost
        expr: |
          (board_expected{job="book"} == 1)
            unless on (route, stop) board_applied_timestamp_seconds{job="hub"}
        for: 1m
        labels:
          team: screen

      - alert: BoardFuture
        expr: board:age_seconds < -15
        labels:
          team: clock
```

请先数一下有几条守则。`groups` 是规则组清单，这里只有 `board_watch` 一组；`interval: 1m` 让它每分钟算一轮，`m` 是分钟。`rules` 下面总共四条。第一条叫记录规则，名字写在 `record` 后面，意思是“像保存原始读数一样，把这次算出来的结果存起来”。这里算的是业务年龄，名字中冒号是我们给派生读数的提示。后三条叫告警规则，名字写在 `alert` 后面。`expr` 就是每条规则交给计算板的式子。按[记录规则说明](https://prometheus.io/docs/prometheus/latest/configuration/recording_rules/)，同组规则按顺序在同一评估时刻计算，所以后面可以用前面的结果；不要把它移到另一个任意时序的组，还认定本轮一定已经有新答案。

看选择器里的 `job="hub"`，这里表示我们只从叫作汇集器的采集任务挑回执。`job="book"` 则只认独立排班册。一个项目名可能在测试和生产两边都有，找到同名项目不代表选到了需要的对象。正式系统如果多城市共用一张表，还要加上城市或租户边界，用裸站名串表的后果和只拿橡树两个字去配两条线一样。

`BoardOld` 就是前面纸上那条“在班且太旧”的判断。`for: 2m` 的意思是先等等，条件得对同一身份持续成立足够久。`keep_firing_for: 2m` 是另外一只表，已经触发后暂时不符合条件，仍保留一段时间，免得短暂好转来回叫人。这两个两分钟从不同的起点算，绝不能相加后说“满四分钟触发”。没有触发过的候选也不会靠第二只表留下来。

`BoardLost` 说的是“在班却不见回执”，等一分钟再触发。`BoardFuture` 查的是回执比提问时刻还早跑到未来十五秒以上的异常，不等两分钟，也不参考是否在班。为什么？即使公园站今天没有班次，发来未来回执也是一条值得检查的校时信号。三条规则反映三种处置，不要用一个“错误”字段全装进去。

`labels` 给告警附加分类。`team: screen` 把旧屏和缺屏归给屏幕班，`team: clock` 把时间问题归给校时班，只是课堂分工。`annotations` 附的是解释性文字。`note` 里的两对双花括号，是运行时从告警来源的标签中取出线路、站点，拼成一条简短说明。它不会把变量名原封不动地发出去。标签参与确定告警是哪一条，解释文字可以随着情况变化；把每次变化的年龄写进标签会让计时不断重来，后面专门做这道错题。

先检查格式：

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe check rules boards.yml
$LASTEXITCODE
```

这里的 `check rules` 是请工具看规则结构和表达式能否解析。第二行只在第一行结束后立刻执行，读刚才那个外部程序的退出码。期望成功、识别到四条规则且退出码为零。如果读成一条，先检查 `rules` 下的短横有没有对齐；如果提示解析错误，沿提示的行号看上一行末尾是否缺引号、冒号或空格，是否误用了中文标点。检查通过只代表守则能读懂，跟守则会不会抓对人是两件事。

### 把九格时间轴画完再看判卷器

现在只放一号线的一块屏进去。以分钟为格，从零写到八，有九个格子。前六格，它的采集一直有新样本，但样本里的换屏时间一直是零。从第六分钟开始才恢复，又每分钟换新。第一行是提问分钟，第二行是回执写的秒数。请遮住下面三行自己算一遍。

| 提问分钟 | 零 | 一 | 二 | 三 | 四 | 五 | 六 | 七 | 八 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 回执中的时刻，秒 | 0 | 0 | 0 | 0 | 0 | 0 | 360 | 420 | 480 |
| 换屏年龄，秒 | 0 | 60 | 120 | 180 | 240 | 300 | 0 | 0 | 0 |
| 大于九十 | 否 | 否 | 是 | 是 | 是 | 是 | 否 | 否 | 否 |
| 告警状态 | 无 | 无 | 等待 | 等待 | 触发 | 触发 | 保留 | 保留 | 无 |

第一个满足条件的点在第二分钟。到第三分钟，虽然看到了两个满足条件的点，它们之间才过去一分钟，所以还在等待。到第四分钟才满两分钟。初学时请真的用手指去数格子之间的缝，不要数符合条件的点。到了第六分钟，条件消失，已触发的告警开始走保留期。第八分钟满两分钟后解除。“保留”对外仍是触发态，表上单独写出来只为让你看清原因。

同一目录新建 `clock.yml`，这是试卷，不是又一份要装到服务器的规则。它只引用刚才那一本守则。

```yaml
rule_files:
  - boards.yml
evaluation_interval: 1m
tests:
  - name: old_then_back
    interval: 1m
    input_series:
      - series: 'board_expected{job="book",route="r1",stop="oak"}'
        values: '1x8'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r1",stop="oak"}'
        values: '0x5 360+60x2'
    promql_expr_test:
      - expr: board:age_seconds
        eval_time: 3m
        exp_samples:
          - labels: 'board:age_seconds{job="hub",route="r1",stop="oak"}'
            value: 180
      - expr: 'ALERTS{alertname="BoardOld",alertstate="pending"}'
        eval_time: 3m
        exp_samples:
          - labels: 'ALERTS{alertname="BoardOld",alertstate="pending",job="hub",route="r1",stop="oak",team="screen"}'
            value: 1
      - expr: 'board:age_seconds > 90'
        eval_time: 6m
        exp_samples: []
    alert_rule_test:
      - eval_time: 3m
        alertname: BoardOld
        exp_alerts: []
      - eval_time: 4m
        alertname: BoardOld
        exp_alerts:
          - exp_labels: {job: hub, route: r1, stop: oak, team: screen}
            exp_annotations: {note: "r1/oak old"}
      - eval_time: 7m
        alertname: BoardOld
        exp_alerts:
          - exp_labels: {job: hub, route: r1, stop: oak, team: screen}
            exp_annotations: {note: "r1/oak old"}
      - eval_time: 8m
        alertname: BoardOld
        exp_alerts: []
```

从 `rule_files` 认出要加载的规则文件。`evaluation_interval` 是试卷的规则计算节拍，`tests` 下可以放多个互不借用数据的场景，`name` 给这一场取名为“先老后恢复”。场景下的 `interval` 则是输入样本之间隔多久。两处暂时同为一分钟，别把它们当作同一个设置。`series` 是一条时间序列的项目名和标签，`values` 按从左到右的顺序安排读数，默认起点是零。这里没有显式提供地址标签，工具不会自动模拟一台来采集的机器，这一点与后面真实抓取的样本不同。

`1x8` 表示先有一个一，后面再重复八次。`0x5` 则有六个零；`360+60x2` 表示三百六十起步，再加六十两次，得到三百六十、四百二十、四百八十。两段拼起来正好九格。这个紧凑写法只在[规则单元测试](https://prometheus.io/docs/prometheus/latest/configuration/unit_testing_rules/)等配套语境中解释，不是查询语言中的乘法。刚开始拿不准就把九个数字用空格逐一写出，注意整段读数仍用引号包住。

`promql_expr_test` 是“这个时刻让我查，会查到什么”。`eval_time` 是从起点走了多久，`exp_samples` 是期望看到的样本清单，一行也不应出现就写空列表 `[]`。第一题查第三分钟年龄一百八十，第二题直接查系统为等待状态生成的 `ALERTS` 序列。`alertname` 说明是哪条，`alertstate="pending"` 说明尚在等待，值一表示该状态存在。第三题则写死第六分钟不该有太旧的记录。能同时核对一个数、一种状态和一次缺席，才不容易被正好算对的结果骗过。

`alert_rule_test` 问的是到了指定时刻，哪几条同名告警已经进入 `firing`，也就是触发态。`exp_alerts` 中每项用 `exp_labels` 和 `exp_annotations` 明确附带标签和解释，告警名已经单列，不必在预期标签里再写。第三分钟写空列表并不表示连候选都没有。看回刚才那条等待状态查询，你会察觉同一分钟这两题完全可以同时答对。

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules clock.yml
$LASTEXITCODE
```

预期能看到文件名和 `SUCCESS`，退出码为零。没有任何报警短信是正常的：你跑的是虚拟时刻的判卷器，没有通知组件。如果结果里写着 `exp` 与 `got`，前者是你交给工具的标准答案，后者是工具真正算到的内容。先看题名和时刻，再对标签，最后对数值。别把标准答案直接改成实际值去“修复”，那等于先偷看考生的卷子再编评分标准。

如果你担心自己记不住这一页，记住[告警规则说明](https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/)中两句关键词就够了。`active` 是某一标签集合出现在条件结果里，`pending` 是活跃但持续时间还没到。它们与送达手机不是同一件事。值班同事问“为什么没收到”，查清是根本没选中、仍在等待，还是已经触发但送不到。三种问题的下一站不同。

## 点名册里的空座位

### 给一号线抽走一张卡

新同事做了一块大屏，只显示“有无回执数据”。早高峰二号线一直能回话，一号线不知去向。大屏仍然亮绿。你能用刚才的四张卡证明这块屏为什么会误导吗？把一号线的回执拿掉，问“整叠回执是不是空的”，答案否。再问“应到的一号线是否来了”，答案也是否。两次都是否，却要求你一个不报、一个报告。`absent` 适合问第一种问题，要问第二种先得有独立名单。

接下来我们要比较两个很容易混淆的记号。试卷中一个下划线 `_` 是“这里没有送来新样本”，一种可能是抄表员这一拍根本没来。旧样本仍可能被瞬时查询选到。`stale` 是“到这里明确标记这条序列已经不再有效”，好比登记员划掉了刚才那一行。此后直到新数据出现，普通的瞬时查询不会跨过这个标记继续把旧值拿出来。两个记号都是给试卷模拟输入用的，别在自己导出的指标文本里把数值改成这两个单词。

想象第二分钟只缺了一拍。第一分钟的换屏记录还在，按默认的回看范围，问第二分钟的最新值仍能拿到六十。年龄正好也是六十，这两个六十是巧合：一个是换屏时刻，一个是提问时刻一百二十减掉六十。到了第三分钟收到失效标记，问年龄本身就没了答案，没法再依靠“年龄大于九十”拦住它。要换另一道题：谁本来应该在场？

通常没有显式样本时间戳的普通抓取中，某条序列在一次成功抓取里不再出现，或该目标抓取失败，先前返回的业务序列会遇到失效处理。目标从发现名单消失的处理和时机又不同；导出端自行提供时间戳时也要看相关配置。这里先用试卷把两种语义拆开，不把下划线错误地认作所有失败抓取的精确模型。关于默认五分钟的回看范围、查询取点与过期标记，查[查询基础的时间部分](https://prometheus.io/docs/prometheus/latest/querying/basics/)。默认回看并不是所有指标无条件延寿五分钟的承诺。

### 当两个橡树站同时交卷

写 `roll.yml`。这次有两个场景，第二场重新从零开始，不继承第一场第几分钟的状态。第一场里，二号线第三分钟突然声称自己到了第二百秒。现在只有一百八十秒，你能在翻到答案前说出应该找哪一个班吗？

```yaml
rule_files: [boards.yml]
evaluation_interval: 1m
tests:
  - name: same_name_new_route
    interval: 1m
    input_series:
      - series: 'board_expected{job="book",route="r1",stop="oak"}'
        values: '1x5'
      - series: 'board_expected{job="book",route="r2",stop="oak"}'
        values: '1x5'
      - series: 'board_expected{job="book",route="r2",stop="park"}'
        values: '0x5'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r1",stop="oak"}'
        values: '0 60 _ stale 240 300'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r2",stop="oak"}'
        values: '0 60 120 200 240 300'
    promql_expr_test:
      - expr: 'board:age_seconds{route="r1"}'
        eval_time: 2m
        exp_samples:
          - labels: 'board:age_seconds{job="hub",route="r1",stop="oak"}'
            value: 60
      - expr: 'board:age_seconds{route="r1"}'
        eval_time: 3m
        exp_samples: []
      - expr: absent(board_applied_timestamp_seconds)
        eval_time: 3m
        exp_samples: []
      - expr: 'count_over_time(board_applied_timestamp_seconds{route="r1"}[4m])'
        eval_time: 4m
        exp_samples:
          - labels: '{job="hub",route="r1",stop="oak"}'
            value: 2
      - expr: 'ALERTS{alertname="BoardLost"}'
        eval_time: 3m
        exp_samples:
          - labels: 'ALERTS{alertname="BoardLost",alertstate="pending",job="book",route="r1",stop="oak",team="screen"}'
            value: 1
    alert_rule_test:
      - eval_time: 3m
        alertname: BoardFuture
        exp_alerts:
          - exp_labels: {job: hub, route: r2, stop: oak, team: clock}
      - eval_time: 4m
        alertname: BoardLost
        exp_alerts: []
  - name: missing_two_rounds
    interval: 1m
    input_series:
      - series: 'board_expected{job="book",route="r1",stop="oak"}'
        values: '1x4'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r1",stop="oak"}'
        values: '0 60 stale _ 240'
    alert_rule_test:
      - eval_time: 3m
        alertname: BoardLost
        exp_alerts:
          - exp_labels: {job: book, route: r1, stop: oak, team: screen}
      - eval_time: 4m
        alertname: BoardLost
        exp_alerts: []
```

先别急着跑。第一场第四分钟还有一道问法：从第四分钟向前取四分钟，数一号线橡树站实际留下多少个普通样本。`[4m]` 是时间窗，默认的这种范围选择**不含左端，包含右端**。区间从零分之后到四分整。第一分钟有六十，第二分钟空着，第三分钟是失效标记而不是一次普通读数，第四分钟有二百四十。`count_over_time` 得二。若你得三，多半把零分也算进去了；若你得一，可能把失效标记误读成把前面历史也删了。瞬时查询不再拿旧值，不等于历史样本从库中抹掉。

看第二场。第二分钟一开始就标失效，第三分钟没新数据。两次评估间已过去一分钟，`BoardLost` 应触发。第四分钟拿到回执，不再符合，且这一条没设保留期，触发列表变空。对比第一场，一号线只有第三分钟进入等待，第四分钟就回来，未满持续要求。如果只测正好触发的那一场，开发者把等待改成零分钟，你可能根本查不出误报。

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules roll.yml
$LASTEXITCODE
```

应当再次成功。请在答题纸上给第三分钟的两块屏各写一句结论。一号线暂缺，先等待，排班表上还看得见它；二号线的回执快了二十秒，已经归校时班。前者的告警来自 `job="book"`，后者来自 `job="hub"`。用哪一组标签回答，取决于哪一侧还握有证据。缺席的人自己没交回执，只能拿点名册上的姓名通知家长。

### 最不应该消失的一张表也会丢

现在把点名册也抽掉。你会得到一个不太舒服的推论：就算一号线和二号线都失踪，左边也没有东西可以报了。同一程序一旦不工作，自己既不交回执又不报应到名单的设计，会把整个事故变成“今天没有班”。这正是我们从第一分钟就要求两种来源的原因。两种来源还可能共用同一条线路、同一台机器或同一个采集器。画部署图时要追到这些共同故障点，换两个名字不等于得到两份独立证据。

给排班册单独设计三道检查。第一道从外面问能否读取排班目标。第二道检查排班发布者最后成功核准的业务时间，防止新鲜的采集一直交出上个月的名单。第三道拿另外掌握的站点下限、发布条目数和计划版本去核对，比如今天运营部门确认至少开两条线，实际整份清单只有一条，就应该先报排班不完整。若下限来自同一份已经损坏的清单，第三道同样会失效。

第一道也不能只写 `up{job="book"} == 0`。它能发现仍在抓取计划中却抓不到的目标，若整个任务被误删，过一阵连 `up` 都可能消失。已知只应有一个任务时可以另查 `absent(up{job="book"})`。多区域时，则从上层独立的区域名单出发找缺席者。名单本身是谁来监控？到最后一定要留一个不依赖本套 Prometheus 自报健康的外部检查，例如独立系统定时确认本区最近一次收到端到端演练信号。

## 故障实验：亲手写出两条语法完全正确的坏守则

### 第一处错字会让故障消失

前置条件是 `boards.yml`、`clock.yml`、`roll.yml` 均已按上节通过。保留原件，另存两份新文件：规则另存为 `loose.yml`，点名试卷另存为 `loose-roll.yml`。用文本编辑器操作，确保新文件名没有被占用。只做下面两处定点替换，试卷里的标准答案一个字也不要动。

第一处，在 `loose.yml` 里找到 `BoardLost`，把 `unless on (route, stop)` 改成 `unless on (stop)`，不要改前面的 `and`。第二处，在 `loose-roll.yml` 第一行把引用的文件名 `boards.yml` 改为 `loose.yml`。保存后先看结构，再请判卷器重算。

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe check rules loose.yml
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules loose-roll.yml
$LASTEXITCODE
```

第一条能通过，第二条应当失败，退出码非零。重点找第三分钟、`BoardLost`、`got: nil`，意思是预期有一条正在等待的告警，实际什么也没看到。只改了匹配条件，回执没有变、等待时间没变、汇集器更没有修好。这个反例给我们的经验是，回归试卷必须有能制造歧义的两块屏。如果你只给系统放一条线，它无论按站点匹配还是按线路加站点匹配，都可能拿到满分。

如果你跑出来全通过，按这个顺序查：终端里的文件名是不是新试卷，新试卷引用的是不是错规则，错规则改的是不是缺席条件，第一场二号线在第三分钟是否确实还有回执。不要先去重启服务器，我们没有启动任何服务器。修复时恢复 `loose.yml` 里的双字段匹配，重新跑 `loose-roll.yml`，应由失败变成功。记下错误行和修正行，保留试卷作为回归证据。

### 第二处错字让健康告警一直不走

另从原件复制 `boards.yml` 为 `bool.yml`，`clock.yml` 为 `bool-clock.yml`。后者只改规则文件引用；前者只改 `BoardOld` 里的 `board:age_seconds > 90` 为 `board:age_seconds > bool 90`。这里的 `bool` 表示改用真假数值输出，源自布尔值的叫法。先问自己，年龄为零的屏会得到一张值为零的卡，还是根本没有卡？

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe check rules bool.yml
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules bool-clock.yml
$LASTEXITCODE
```

检查通过，测试失败。找第八分钟，本来应该空，实际仍有 `BoardOld`。再找第三分钟，原先尚在等待，现在也已经触发。原因贯穿整张表：零分和一分的计算结果虽然值是零，却仍然各交出一张带标签的卡，排班又允许它通过交集，告警从零分就开始计时。从第六分钟开始恢复正常后，交出来的依旧是值为零的卡；因为身份始终还在，连保留倒计时都没有启动。

正确修复是让告警筛选回到普通比较。若仪表盘确实还需要一张零一表，另开查询展示或把那张表再用 `== 1` 筛选后交给告警。别忘了零一表也不自动为缺席者补零。把错规则恢复再试，应成功；接着把原件两份试卷一起跑，确认没有为了修一道题动坏别处：

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules clock.yml roll.yml
```

两份都通过，才给这次故障练习签字。只做离线部分的同学可以到这里先收工：没有后台程序要关，没有外部状态要恢复。留好原始守则、两份试卷和自己写的失败摘要，几份变体要么注明用途，要么确认是自己新建的副本后手动移入回收站，别让错误样例混进生产规则目录。

### 一次会让每分钟都从头等的改动

再做一题只用纸的。把告警的 `team: screen` 留着，同时在同一级的标签里加一个“当前迟到秒数”，每轮都写入当时的年龄。你期望值班员看到的问题更清楚，实际上第二分钟标签里写一百二十，第三分钟写一百八十，第四分钟写二百四十。每次看来都是另一个人。上一次正在等的人不见了，刚到的人得重新计时。课堂这种每分钟都变一次的值会让两分钟等待期始终走不完。

怎么改？把读数放到解释文字，告警标签只保留有界、稳定、用于分工和去重的身份。即使这样，也要考虑原始来源的地址标签。汇集器换一台机器，站点没换，告警的来源地址却可能变了。要不要把地址丢掉？先往下学多对一匹配。随意去掉标签容易让两张不同回执挤在一起，正确做法先明确哪个来源是这块屏的权威、同时出现两个来源该怎样判错，再谈稳定身份。

## 从判卷器走进值班室：亲眼看见抓取成功却没有屏幕

### 今天只在自己电脑上排练

判卷器里每个失效标记都是我们亲手摆的。它能证明规则如何处理这些标记，却不能证明一个真实的汇集器返回错误时，采集端到底会给我们留下什么。这个疑问值得真的起两道小程序：一边模拟排班册和汇集器，一边用刚才校验过的 Prometheus 抓取。为了让你在完全不认识服务配置的情况下也能安全收场，我们把建目录、选地址、查询、关机写进同一个脚本。你负责在运行前预测五行输出，结束后独立验算。

这部分另外需要已获准使用的 Python 三点十二版和允许临时监听本机回环的独立练习环境。还没有解释器或分不清脚本和终端时，先看 [Python 基础课](../foundation/python.md) 的安装与运行文件部分，能让解释器执行一份自己写的打印脚本就可以回来。不安装扩展包，不需要管理员权限。没有这样的环境就只读输出并在纸上推演。不要放到共享主机、生产服务目录、云端笔记本或有真实数据的目录运行。脚本有意开启临时实例的生命周期管理接口，便于实验结束时有序退出；本机其他进程也可能访问本机端口。随机路径帮助区分本次练习，**不提供身份认证**，不要把本例的开关照搬到共享环境。检查程序文件来自你亲自核验的压缩包，绝不把外部地址、别人的配置、现有数据路径交给脚本。

画出第一版图。这里虽然有两个抓取任务，为了少装东西，我们让一个 Python 小程序提供两条访问路径。真正的公交系统不能据此声称两份数据互相独立，同一进程退出会两边一起消失。这个限制反而是最后一道推演题的线索。

```text
个人电脑内部
  Python 提供的 /book 路径 -> 名册抓取任务 -> 临时数据库
  Python 提供的 /hub 路径  -> 回执抓取任务 -> 同一个临时数据库
  核对员在同一提问时刻读六个结果，安排下一幕
  五幕结束 -> 停止临时实例 -> 关闭模拟器 -> 清理本次数据目录
```

`HTTP` 是超文本传输协议，这里就是一方按地址索取文本，另一方返回状态和内容。开头的斜杠后面是所要的路径。`127.0.0.1` 只指回本机。端口像同一栋楼的分机号，程序临时让系统分配，不占用你已有实例通常使用的固定分机。我们不会启动机器上登记的服务。

### 第一段：让一个小程序扮演两种角色

在刚才的练习目录新建 `bus.py`。从这一节起连续四段 Python 代码按顺序放进这一个文件，中间留空行。还没有装过软件的同学，可以先读各段下面的解释，最后再回来看代码。程序只用标准库，也就是解释器自带的工具。

```python
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from time import monotonic, sleep, time
import json
import secrets
import socket
import subprocess
import sys
import urllib.parse as url
import urllib.request as http

class Quiet(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        mode = self.server.mode
        labels = '{route="r1",stop="oak"}'
        if self.path == "/book":
            text = f"board_expected{labels} 1\n"
        elif self.path == "/hub":
            if mode == "fail":
                self.send_error(503)
                return
            t = self.server.frozen if mode == "old" else int(time())
            text = "hub_ready 1\n"
            if mode != "missing":
                text += f"board_applied_timestamp_seconds{labels} {t}\n"
        else:
            self.send_error(404)
            return
        body = text.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; version=0.0.4")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
```

`Quiet` 是接线员的工作说明，`do_GET` 在有人发起读取请求时被调用。`/book` 一直交出排班一条，`/hub` 正常时交出两行，第一行 `hub_ready 1` 只是汇集程序自报“我能回应”，第二行才是业务时间。`mode` 表示现在演到哪一幕，`old` 时改交早就冻结的时间，`missing` 时少给第二行，`fail` 直接返回 `503`，即服务暂时无法提供正常响应。其他不认识的路径返回 `404`，不把一条错误路径也伪装成正常采集。

后面几行在写文本回执。`200` 表示这次读取成功，`Content-Type` 声明内容类型和这里使用的指标文本格式版本，`Content-Length` 告知接收端字节长度。每一行最后的 `\n` 是换行。不少手写指标接口在浏览器里明明能打开，却因为返回了网页、内容类型不受支持、少了换行或有拼写错误而抓取失败。先问抓取端到底读到了什么，不要只报告“我看见字了”。正式开发优先采用对应语言的指标客户端，本例手写几行只为让你看清线上的字节代表什么。

你也许发现 `old` 并没有让程序真的卡住两分钟。它是把旧日期作为**业务值**连续报上来，模拟“手里一直拿着上次成功时的回执”，并不模拟消息中间件或网络延迟。这个替身能验证我们的判断式，不能用来宣称复现了某个公交系统的真实故障原因。

### 第二段：写清去哪里抄表，和怎样把问题递回来

接着追加：

```python
def make_config(port):
    jobs = []
    for name in ("book", "hub"):
        jobs.append({
            "job_name": name, "metrics_path": "/" + name,
            "static_configs": [{"targets": [f"127.0.0.1:{port}"]}]
        })
    return {"global": {"scrape_interval": "1s", "scrape_timeout": "800ms"},
            "scrape_configs": jobs}

class LocalOnly(http.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("unexpected redirect")

client = http.build_opener(http.ProxyHandler({}), LocalOnly())

def fetch(addr, route, method="GET"):
    req = http.Request(addr + route, method=method)
    with client.open(req, timeout=2) as resp:
        return resp.read()

def query(addr, expr, stamp):
    params = url.urlencode({"query": expr, "time": stamp})
    answer = json.loads(fetch(addr, "/api/v1/query?" + params))
    if answer["status"] != "success" or answer.get("warnings"):
        raise RuntimeError(answer)
    rows = answer["data"]["result"]
    if len(rows) > 1:
        raise RuntimeError("contract: at most one series here")
    return float(rows[0]["value"][1]) if rows else None
```

`make_config` 用相同地址、两条不同路径组成配置。`job_name` 给这组采集起名，`metrics_path` 告诉抄表员到哪一页取数，`static_configs` 是我们手工写下、不依靠外部发现服务的一组地址，`targets` 是这一组里具体找谁。顺着读，你应该能把 `hub` 的路径和 `book` 的路径分别圈出来。地址上的临时端口一会儿才会分配，所以不方便提前写死在一份固定文件里。

`global` 中的 `scrape_interval` 让抄表员每秒来一次，`scrape_timeout` 让一次读取最多等待八百毫秒。后者不能大于前者。这里故意走得快一些，方便课堂观察，不是推荐生产每秒抓一次。程序即将利用一种名为 `JSON` 的结构化文本写出这份配置，它由对象、列表、字符串等组成，这里的形式也能被本版本的 YAML 配置解析器读取。想看字段对应关系，可以回到[抓取配置手册](https://prometheus.io/docs/prometheus/latest/configuration/configuration/)，沿全局设置、任务设置、静态目标三层找。

`client` 是核对员自己用的读取工具，明确不走代理，也不跟随页面跳转，所有地址只由下面的本地脚本构造。`fetch` 每次发一个请求，最多等两秒的网络操作。`query` 在访问路径 `/api/v1/query` 上提出一道即时问题。接口就是程序之间约定的交谈格式，`query` 传式子，`time` 传提问时刻。`urlencode` 负责把空格、引号、加号等转换成地址中能安全传递的表示。手工把查询拼进网址容易把加号变空格，是新手很常见的一次“明明在工具里能查，脚本里却不行”。

看[查询接口说明](https://prometheus.io/docs/prometheus/latest/querying/api/)时先找 `status`，这是查询本身有没有成功；再看 `data` 下的 `result`，这是结果清单。我们希望本题每次最多对应一块屏，超过一条就停，不取第一条糊弄过去。第一条结果里的 `value` 由时刻和读数构成，程序取下标一，也就是第二个元素，转成可以运算的浮点数。它不一定是整数。空清单特意返回 `None`，表示没有样本。查到读数零会返回 `0.0`，两者在讲台上必须分开坐。

注意那个返回时刻也不应当被直接解释成最后一次换屏时刻。查询可以按我们提供的时刻计算表达式，结果会标记计算时刻；要问被选中的原始样本是哪一秒采来的，后面专门对原始选择器调用 `timestamp`。如果你对已经每分钟计算过的记录规则再查样本时间，问到的往往是那条记录的生成时刻，不一定是原始回执何时被抄到。

### 第三段：不要在演出换幕时拼接证词

接着追加：

```python
def inspect(addr, source):
    metric = 'board_applied_timestamp_seconds{job="hub"}'
    checks = [
        'up{job="book"}', 'up{job="hub"}', 'hub_ready{job="hub"}',
        'time() - timestamp(' + metric + ')',
        'time() - ' + metric,
        '(board_expected == 1) unless on(route,stop) ' + metric,
    ]
    cases = [
        ("fresh", [1, 1, 1, True, "new", None]),
        ("old", [1, 1, 1, True, "old", None]),
        ("missing", [1, 1, 1, False, None, 1]),
        ("fail", [1, 0, None, False, None, 1]),
        ("fresh", [1, 1, 1, True, "new", None]),
    ]
    for mode, expected in cases:
        source.mode = mode
        limit = monotonic() + 15
        while monotonic() < limit:
            stamp = round(time() - 0.2, 3)
            raw = [query(addr, e, stamp) for e in checks]
            book, hub, ready, sample, age, lost = raw
            kind = (None if age is None else "old" if age > 90 else
                    "new" if 0 <= age < 5 else "other")
            if [book, hub, ready, sample is not None, kind, lost] == expected:
                if sample is None or 0 <= sample < 5:
                    print(mode, raw)
                    break
            sleep(0.25)
        else:
            raise RuntimeError((mode, raw))
```

看清 `checks` 里的六个问题。第一列和第二列 `up` 是 Prometheus 对两次抓取任务的判断，不是模拟器主动写进返回文本的。第三列才问汇集器交出的自报值。第四列做第一列时间减第二列时间的那道纸笔题，即提问时刻减**原始回执序列的样本时刻**；第五列做提问时刻减回执写的业务时间；第六列做点名差集。用这六列可以把三种完全不同的“屏不正常”分开。

`cases` 是五次换幕，每次先要求模拟器改变表现，再等待真实采集反映变化。每一轮把同一个 `stamp` 传给六个请求。如果第一列查的是开车前，最后一列查的却是开车后，你拼出的整行可能在任何一秒都不曾存在。这里回退约五分之一秒，留一点写入时间，再轮询等待；相同提问时刻可以减少错位，**并不提供跨请求同一份数据库快照的保证**。有迟到数据或回填时仍应保存原始响应，必要时在写入稳定后重新核对。

`monotonic` 像只负责计时的秒表，用来限制每幕轮询；`time` 则要和被测系统说同一种现实时间。`True` 在这里只表示第四列确实拿到样本，之后还要检查样本年龄小于五秒；`new` 也要求业务年龄在零到五秒之间且不含五，`old` 要大于九十，夹在中间的值不冒充任何一种合格输出。这是对模拟器行为的验收，不是把线上告警改成五秒。每一幕看到符合预期的一行就向下走，不代表此后每一秒都符合。等待超时会报幕名和最后一行，别靠删除这道检查解决。

### 第四段：开自己的一家小店，收工时只关自己的灯

最后追加，保存：

```python
def demo(exe, root, source):
    config = root / "lab.yml"
    config.write_text(json.dumps(make_config(source.server_port)), encoding="utf-8")
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        listen = f"127.0.0.1:{probe.getsockname()[1]}"
    prefix = "/lab-" + secrets.token_hex(12)
    addr = "http://" + listen + prefix
    args = [str(exe), "--config.file=lab.yml", "--storage.tsdb.path=mine",
            "--web.listen-address=" + listen, "--web.route-prefix=" + prefix,
            "--web.enable-lifecycle"]
    proc = subprocess.Popen(args, cwd=root, creationflags=getattr(
        subprocess, "CREATE_NO_WINDOW", 0))
    ours = False
    try:
        for _ in range(60):
            if proc.poll() is not None:
                raise RuntimeError("server exited; check its log")
            try:
                fetch(addr, "/-/ready")
            except OSError:
                sleep(0.25)
                continue
            ours = True
            break
        if not ours:
            raise TimeoutError("no readiness")
        for page in ("/query", "/config", "/tsdb-status", "/targets", "/alerts", "/rules"):
            if b"<html" not in fetch(addr, page).lower():
                raise RuntimeError(page)
        print("pages OK")
        inspect(addr, source)
    finally:
        if proc.poll() is None:
            try:
                if ours:
                    fetch(addr, "/-/quit", "POST")
                    proc.wait(timeout=10)
            finally:
                if proc.poll() is None:
                    proc.terminate()
                    proc.wait(timeout=10)
        print("child exit", proc.returncode)
        if proc.returncode != 0:
            raise RuntimeError("unclean exit")

if __name__ == "__main__":
    program = Path(sys.argv[1]).resolve(strict=True)
    with TemporaryDirectory(dir=".") as work:
        with HTTPServer(("127.0.0.1", 0), Quiet) as source:
            source.mode = "fresh"
            source.frozen = int(time()) - 120
            worker = Thread(target=source.serve_forever, daemon=True)
            worker.start()
            try:
                demo(program, Path(work).resolve(), source)
            finally:
                source.shutdown()
                worker.join()
    print("cleanup OK")
```

程序先让模拟器在回环地址上选择可用端口。为 Prometheus 另找一个暂时空闲的端口，释放试探用的插口，再交给新进程。释放与新进程接手之间存在小窗口，别的程序可能抢先占用。看见端口冲突就停，核对本次程序已经退出再重新运行，不去结束占用端口的别人。每轮还生成一个新路径前缀，避免把同一台电脑上另一套监控误当成目标。`--config.file` 指向临时目录内的实验配置，`--storage.tsdb.path` 指向同一目录内的 `mine`，专供这次时间序列数据库写入。

`--web.listen-address` 限定监听地址，`--web.route-prefix` 给实验路径加上识别前缀。`--web.enable-lifecycle` 允许本次练习向自己新开的服务提交有序退出请求。`/-/ready` 表示服务准备好处理请求，不等于已经采到了业务。随后先查询几个页面能否拿到网页文本，再做五幕实测。服务端能交出网页文件，不证明浏览器渲染正确，网页路径也不能拿来替代查询接口。`finally` 是无论顺利还是中途抛出异常都尝试走的收尾步骤，只有确认过本次就绪才向这条临时路径发送退出请求；必要时只结束当前程序创建并持有句柄的子进程。这个兜底异常退出不算通过。关于就绪和退出的区别，可对照[管理接口](https://prometheus.io/docs/prometheus/latest/management_api/)。

### 运行、核对，然后关账

执行这两行，先确认三点十二版本能找到，再把唯一参数指向刚刚解压的官方程序。`-B` 表示不写 Python 字节码缓存，`-X utf8` 明确默认文本编码。其他系统可用 `python3.12` 代替 `py -3.12`，末尾传本系统同版程序路径。命令敲完稍等，不重复开第二份。

```powershell
py -3.12 --version
py -3.12 -B -X utf8 bus.py .\binaries\prometheus-3.17.0.windows-amd64\prometheus.exe
$LASTEXITCODE
```

一次练习的核心输出如下，省略程序自己的日志，秒数四舍五入便于看。你机器上的小数和旧值不会与我完全一样。对比的是状态、先后关系和各项所在区间。

```text
pages OK
fresh   [1, 1, 1, 0.151, 0.285,   None]
old     [1, 1, 1, 0.237, 127.371, None]
missing [1, 1, 1, None,  None,    1]
fail    [1, 0, None, None, None,  1]
fresh   [1, 1, 1, 0.226, 0.360,   None]
child exit 0
cleanup OK
```

请先指出哪一行最像开头的投诉。第二行最像：两次采集都没事，自己也说能回应，刚刚采到的消息只离提问时刻不到一秒，消息中的业务却已超过两分钟。第三行仍能读到自报成功，偏偏唯独回执没有了；第四行整个回执任务的抓取失败，连自报成功也读不到。第三、四行的第六列相同。如果只把点名差集截个图发到群里，大家根本判断不了是少交一项还是整次没交。

`None` 不说明读数本身坏成零，它是这个脚本对查询结果空列表的表示。`child exit 0` 表示服务器进程正常退出，`cleanup OK` 出现在模拟器关闭和临时目录清理之后，最后外部退出码还应为零。如果只看到前几行没有收尾信息，先把本次运行视为未验完。程序失败时不要凭名字结束所有同名进程。如果发生强制关闭终端，向本机管理员说明练习目录、启动的完整可执行路径与时间，先核实是否有属于本次实验的进程和未清理临时目录，再按授权处理。

若卡在就绪前，先看进程是否已退出，常见是程序路径或解压层级不对、临时目录无法写入、监听被策略拒绝。若停在第一幕，查报错中最后一行：第二列零说明抓取回执端失败，第四、五列为空但前三列都是一，优先找回执指标名和路径；若第一页就提示跳转，核对版本和路径前缀，别为让它通过就关掉跳转限制。调试只用自己的临时环境，不在公司监控上开管理接口。

这次小店只装了两份抓取目标，故意没有加载第一本告警规则，也没有配置通知。我们验证的是从网页文本到原始查询的半程；上半节验证的是样本到规则状态的另半程。两者合起来仍然不是有人在手机上收到并确认的证据，更不是屏幕真的换了新画面。你给同学展示时，把这个边界写在结果第一行。

## 值班分工：一张告警到底交给谁

### 数字乘一，为什么结果里会少一块屏

现在你能找出异常，班长希望在每行后面加个分机。值班室按线路承包，一号线归东班。屏有很多块，每条线只认一张有效分工卡。请画三张换屏年龄卡：一号线橡树站一百秒，一号线海湾站一百二十秒，二号线橡树站九十秒。再画一张分工卡，写“一号线，东班，值一”。没有二号线分工卡。

如果你熟悉电子表格，大概会说：“拿线路去查分工，再把负责班组抄过来。”这个动作其实藏着两份约定。第一，能找到的时候把年龄保留；第二，找不到的时候怎么办？在这里让对应值乘一可以保留年龄，但如果找不到对应的一，**算术运算不会替你保留那个没人负责的站点**。这一点会直接影响告警送达。

我们做一张不用前面规则的专项小卷 `owners.yml`。`board_delay_seconds` 是已经算好的换屏年龄，`owner_info` 的值按约定总是一，标签 `desk` 放班组，`east` 表示东班。海湾站的代号是 `bay`。这一题只有起点一格。

```yaml
evaluation_interval: 1m
tests:
  - name: duty
    input_series:
      - series: 'board_delay_seconds{route="r1",stop="oak"}'
        values: '100'
      - series: 'board_delay_seconds{route="r1",stop="bay"}'
        values: '120'
      - series: 'board_delay_seconds{route="r2",stop="oak"}'
        values: '90'
      - series: 'owner_info{route="r1",desk="east"}'
        values: '1'
    promql_expr_test:
      - expr: |
          board_delay_seconds * on(route) group_left(desk) owner_info
        eval_time: 0m
        exp_samples:
          - labels: '{route="r1",stop="oak",desk="east"}'
            value: 100
          - labels: '{route="r1",stop="bay",desk="east"}'
            value: 120
      - expr: 'board_delay_seconds unless on(route) owner_info'
        eval_time: 0m
        exp_samples:
          - labels: 'board_delay_seconds{route="r2",stop="oak"}'
            value: 90
```

读第一道式子时，先用纸挡住中间匹配语法，只看年龄乘分工值。接着露出 `on(route)`，只在同一条线路找。最后露出 `group_left(desk)`，它告诉引擎同一条线路左边有很多张屏卡，右边只准有一张分工卡；把右边那张的 `desk` 一并抄进每份结果。它不表示“一定保住左边的所有人”，也不是说左边数量少。这个名字极容易让学过数据库的人往另一种连接语义上套。

这一步为什么不能像前面 `unless` 那样省掉分组修饰？差集只问那边是否有人，并没有要拿具体某一行的数值来相乘。算术运算则必须明确配对方式，默认按一对一处理，前面两张屏卡共用一张分工卡，需要明确宣告哪一侧允许多。第二道式子反过来专找配不上分工的站点。注意第一道算术结果没有保留原项目名，第二道差集仍保留左侧项目名。写预期标签时照这个区别来，别为了让测试变绿把项目名全抹掉。

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules owners.yml
```

预期成功。此时在纸上把第一道结果数一遍，只剩两行。第二道还有一行。三块屏恰好各出现一次。假如公布报表时只显示第一道，你的报表会自动丢掉尚未分派责任人的对象，恰好最需要你提醒的那一块。

### 再给一号线发一张有效工牌

把上一份试卷另存为 `twice.yml`，在 `input_series` 最后、`promql_expr_test` 之前追加以下两行。第一行的短横与其他 `series` 的短横对齐。这里的 `west` 是西班，不是东班改名。

```yaml
      - series: 'owner_info{route="r1",desk="west"}'
        values: '1'
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules twice.yml
```

预期失败。找 `duplicate series`，表示按选定匹配键看见重复行；再找 `right hand-side`，表示问题在右边；最后看 `many-to-many matching not allowed`，意思是这个算术运算不能让两边随意多对多。不要误以为 `group_left` 没生效。它恰好生效了：承认左边能有多张屏卡，同时拒绝右边交出两张有效工牌。

请先扮演值班经理，问“公司真实制度允许同时归两个班吗”。若不允许，是交接手续问题。老班还没退出，新班已生效。应该从分工系统解决两份授权重叠，另查 `count by (route) (owner_info == 1) > 1` 把多签的线路挑出来。完全无人签字的线路在这个计数里可能连一行也没有，仍要从应有线路集合做差。若表里保留值为零的已卸任班组，先筛选有效行再匹配，否则旧班的零也会占一个位置，或者把年龄乘成零。

如果制度确实允许双岗，就重写分工契约。可以让监控只关联每条线唯一的责任组，具体两位当班人由通知层按班表展开，避免人员变动不断改变告警身份。也可以另做双方各自的送达记录，明确谁先确认、另一方何时停止催促。挑一个字典序较小的人，或先算最大值再假装唯一，不会替公司解决责任。恢复演练时把新增的两行从自己的试卷副本里去掉，保留两道原题重跑，验证错因确实是重复授权。

现在回头看汇集器切换。若旧汇集器和新汇集器都报同一块屏，一份新、一份旧，你该取最大时间还是最小时间？如果两个程序都在完整镜像同一个实际状态，取较新值能描述“至少一边看到了新回执”，却会藏起另一条同步链坏掉的事实；如果它们分别服务乘客看得到的两面不同的屏，就绝不能合并，身份中还缺朝向。先补一条“每块应到屏有且仅有一个权威来源”的校验，另查重复、缺失和来源切换，再定哪些字段留在屏幕故障告警里。

## 换班时的计数器：明明发的是整条消息，怎么多出半条？

### 两本里程簿让你亲手算错一次

年龄能发现卡住的屏，却不能说明系统此刻有多忙。研发给你两本里程簿，各自记录一个写入进程自启动以来成功处理了多少次。每成功一次加一，平时不往回走，进程重启后可能从零开始。这类累加值叫计数器。前面的换屏时间、排班值则属于随状态赋值的仪表型读数，它们不是“每次多做一件事就加一”。拿计数器的算法去查排班一变零，可能把正常下班解释成服务重启。

这两张表固定每分钟抄一次，`lane` 代表写入通道，`a` 和 `b` 是两个独立进程。每个成功动作恰好归到其中之一；若两者记录同一批动作的完整副本，后文连相加的前提都不成立。先假设数字准确，甲在第一与第二分钟之间发生过一次归零。

| 分钟 | 甲进程累计 | 乙进程累计 | 提前合成的总表 |
| --- | --- | --- | --- |
| 零 | 900 | 100 | 1000 |
| 一 | 920 | 120 | 1040 |
| 二 | 5 | 150 | 155 |
| 三 | 15 | 180 | 195 |

现在要在第三分钟整查最近三分钟，先别抢着用零分那行。请把手掌压到第一行数据上。这次普通范围选择器的左边恰好落在零分，它不进窗。三条能用的记录从第一分钟开始，到第三分钟结束，跨度一百二十秒。你虽然提问的是三分钟，真正可见的首尾样本只隔两分钟。区别就在这里。

先只看甲，九百二十掉到了五。我们不能说这分钟写了负九百一十五条。观察到回落，按计数器重置的方式补偿，第一段能据现有表看出的新增是五；随后五到十五又多十，合计十五。归零前最后一刻有没有从九百二十走到九百五十？表上没有，算法不能帮你找回。甚至一个进程如果重启后很快又跑过了原值，两拍之间可能完全看不出它重启了。按回落数重置只能数看得见的痕迹，不能代替启动日志。

乙没有回落，两段各三十，合计六十。两个进程分别按可见的一百二十秒计算，甲每秒零点一二五，乙每秒零点五，总计每秒零点六二五。把这个速率按三分钟换算，会得到一百一十二点五。不要急着结账，我们还没说引擎在什么情况下愿意这样延长。

### 请引擎自己展示左边界的影响

保存为 `flow.yml`。`board_writes_total` 是通道累计写入次数。`already_added_total` 是我们故意做错的第三列总表，拿来与正确做法并排计算。`resets` 数可见重置，`increase` 估计一段窗口的增加量，`rate` 算按秒的平均速率。三者都接受一段时间内的样本，不是拿瞬时卡片就能做的事。

```yaml
evaluation_interval: 1m
tests:
  - name: two_writers
    interval: 1m
    input_series:
      - series: 'board_writes_total{lane="a"}'
        values: '900 920 5 15'
      - series: 'board_writes_total{lane="b"}'
        values: '100 120 150 180'
      - series: 'already_added_total'
        values: '1000 1040 155 195'
    promql_expr_test:
      - expr: 'resets(board_writes_total[3m])'
        eval_time: 3m
        exp_samples:
          - labels: '{lane="a"}'
            value: 1
          - labels: '{lane="b"}'
            value: 0
      - expr: 'increase(board_writes_total[3m])'
        eval_time: 3m
        exp_samples:
          - labels: '{lane="a"}'
            value: 22.5
          - labels: '{lane="b"}'
            value: 90
      - expr: 'sum(rate(board_writes_total[3m]))'
        eval_time: 3m
        exp_samples:
          - labels: '{}'
            value: 0.625
      - expr: 'increase(already_added_total[3m])'
        eval_time: 3m
        exp_samples:
          - labels: '{}'
            value: 292.5
      - expr: 'rate(board_writes_total[1m])'
        eval_time: 3m
        exp_samples: []
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules flow.yml
```

看到成功以后，先看最后一题，为什么 `[1m]` 一行也没有？窗口里只有第三分钟这个点。你问“这些车每秒走多少”，却只拍到一张里程表，算不出两次之间的差。结果是没有这条速率，绝不自动等于没走。若图表把查询窗口跟着页面缩放缩得太短，就可能发生“放大突然什么线都没了”。先查每条序列窗口里到底有几个普通样本，再查有没有真的停写。

倒数第二题就是那一百八十秒里凭空多出来的忙碌。提前合成的总表从一千零四十掉到一百五十五，引擎只能把它看成**整个总表归零过**。第一段就算了一百五十五，第二段再多四十，可见跨度内合计一百九十五。按同样时长外推得到二百九十二点五。乙在第一分钟时明明已有的一百二十条底数被当成新工作，一百二十再乘一点五，正好解释两种结果相差的一百八十。不是四舍五入，也不是这段时间系统突然扩容。

你可能会问，为什么这里能乘一点五？默认 `rate` 和 `increase` 会参考实际样本覆盖时长、平均采样间距和两端到窗口边界的距离，必要时向边界估算。本题里首样本离左界六十秒，正好一个平均间距，末样本贴着右界，两条序列的起点底数都足够高，向前补这一段不会把累计值推到零以下。因此可把一百二十秒的平均速度扩到一百八十秒。用 `increase` 看，甲变成二十二点五，乙九十；用 `rate` 合计后单位又回到每秒。

不要把这个倍率写成公司公式。若开头刚从零起跑、离边界很远、错过了好几次采集，向两端延长的量都可能受限。想追具体实现时，对照[查询函数说明](https://prometheus.io/docs/prometheus/latest/querying/functions/#rate)和[本次版本的计算代码](https://github.com/prometheus/prometheus/blob/v3.17.0/promql/functions.go)，先找 `extrapolatedRate` 这处默认外推逻辑。实验只讲普通浮点计数器和默认范围选择，不把其他实验选项或直方图样本混进来。

现在你可以答“半条消息怎么来的”了。被观测的消息是整数，按一段覆盖时间估出来的总量允许小数。这个数适合看负载趋势、判断服务大致是否跑得动；它不是逐条留痕，不能拿来向供应商结算写入费。真要结算，要明确什么算成功、重复投递按哪次记、跨日迟到怎么归属，并在业务账上逐笔核对。监控曲线和账本的差距倒是一个值得调查的线索。

### 自己推翻刚学会的口诀

请给计数器小卷增加一道反例，不动原件，单独存为 `edge.yml`。仍然看第三分钟之前的三分钟，同样是可见一百二十秒走了十五步，但这次第一个可用的点读数为零。你刚才若偷懒背了“可见跨度十五，标准结果二十二点五”，现在要碰钉子了。

```yaml
evaluation_interval: 1m
tests:
  - name: zero_start
    input_series:
      - series: cold_total
        values: '0 0 5 15'
    promql_expr_test:
      - expr: 'increase(cold_total[3m])'
        eval_time: 3m
        exp_samples:
          - labels: '{}'
            value: 15
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules edge.yml
```

预期成功，结果十五。为什么不能多估半截？因为按正速率向前倒推一步，已经会走到零以下，违背了这里非负计数器的前提。第一个可用点已经是零，默认算法不再按平均速率向左补这段。请把两张卷子的首样本和最后一行结论并排贴好。以后别人问“看起来都是同样的斜率，为什么增长量不一样”，你已经有能现场重演的答案。

再做个不需要电脑的小题。只看两次相邻采集，甲一百到五，乙一百到二百。提前相加的总数从二百到二百零五，连回落都没有。这次提前合并是高估还是低估？正确是低估。总表只看见增加五，分开算的可见新增是五加一百。上次的错误把数字放大，这次同一种坏算法却把数字压小。所以不要把“先合后算偏大”当口诀；真正稳定的结论是，合并会丢掉各自重置的证据，方向取决于别的通道同时做了什么。

## 乘客说慢：用两只桶查清业务承诺

### 有了平均值，为什么还要在门口发三张计数卡

刚才的计数器告诉我们写了多少次。现在问写一次要等多久。假设我们事先约好，汇集器从收到新内容到拿到屏端成功回执，至少百分之九十五的**已成功完成**动作要在半秒以内，恰好半秒算达标。先把加粗的范围读清楚：这是成功链路的速度，不包含永远拿不到回执的动作。后者如果很多，速度看起来仍会漂亮，所以一会儿还要补另一张表。

做个小剧场。两位同学各写五张耗时卡。甲写五个零点四秒；乙写四个零点一秒、一个一点六秒。两人的总耗时都是两秒，平均都是零点四，可是甲五次都达标，乙只有四次。在这里拿平均值验收百分之九十五的承诺，就像仅凭全班平均分宣布每个人都及格。

在门口摆三张计数卡，一张写“四分之一秒及以内”，一张写“半秒及以内”，最后一张写“所有完成的”。每次有一个人出来，符合哪张就给哪张加一。一个零点二秒要给三张都加；零点四秒给后两张加；一点二秒只给最后一张加。把三张加起来会重复计算人头，只有最后一张是总人数。前两张是有限上界，最后一张是正无穷上界。这里用的是经典直方图的累计桶，不是把每次耗时分别丢进互不相交的三个纸箱。

这节刻意用旧系统里常遇到的经典桶，让你能亲手数清。`paint_seconds_bucket` 是同一个观察项目拆出来的一族累计计数。`le` 来自“小于或等于”的英文，标签值是上界；`+Inf` 表示正无穷。实际客户端一般还会给出总次数与总和。为了专心看累计桶，这道合成题只提供会用到的桶行，不是一份完整的指标导出格式样板。

### 两条通道，两份都是真的报表

甲通道每分钟恰有三百次成功完成，二百五十次在四分之一秒内，二百九十次在半秒内；乙通道每分钟只有十次成功，其中五次在四分之一秒内，半秒内仍然只有五次。假设每次完成只计在一条通道里，边界定义也完全相同。现在找同桌，一人替通道主管算成绩，另一人替乘客算成绩。

甲的半秒达标率是二百九十除以三百，约百分之九十六点六七。乙只有百分之五十。若你让两个主管各持一票，平均约百分之七十三点三三。若你让每次成功动作各持一票，合起来是二百九十五除以三百一十，约百分之九十五点一六。两种结果差了二十多个百分点。不是哪位主管不会算数，是一张卷子按人头加权，另一张卷子按部门加权。

全网承诺若写的是完成次数，就按次数。乙的五次严重慢仍需单独看，尤其如果它只服务无障碍换乘提示或某条偏远线路，整体达标不能替它免检。合适的日报会同时放全网加权成绩、分线路表现和每组样本数，明确低流量时的解释办法。不要只截一个最有利的比例。

新建 `buckets.yml`，把刚才两分钟的累计数字交给判卷器。三个时间点均匀取样，第一格从零开始。第二分钟取两分钟窗，零时刻不进窗，第一、第二分钟的可见跨度一分钟，第一分钟的累计读数刚好足够向前补到零。用 `increase` 合计，得到的两分钟估计恰好是上面一分钟数字的两倍。这里做的是同一时窗内的比值和分位数，分子分母同时按同一比例缩放不会改变纸面答案。

```yaml
evaluation_interval: 1m
tests:
  - name: busy_and_quiet
    interval: 1m
    input_series:
      - series: 'paint_seconds_bucket{lane="a",le="0.25"}'
        values: '0 250 500'
      - series: 'paint_seconds_bucket{lane="a",le="0.5"}'
        values: '0 290 580'
      - series: 'paint_seconds_bucket{lane="a",le="+Inf"}'
        values: '0 300 600'
      - series: 'paint_seconds_bucket{lane="b",le="0.25"}'
        values: '0 5 10'
      - series: 'paint_seconds_bucket{lane="b",le="0.5"}'
        values: '0 5 10'
      - series: 'paint_seconds_bucket{lane="b",le="+Inf"}'
        values: '0 10 20'
    promql_expr_test:
      - expr: |
          sum(increase(paint_seconds_bucket{le="0.5"}[2m]))
          /
          sum(increase(paint_seconds_bucket{le="+Inf"}[2m]))
        eval_time: 2m
        exp_samples:
          - labels: '{}'
            value: 0.9516129032258065
      - expr: |
          histogram_quantile(0.95,
            sum by (le) (increase(paint_seconds_bucket[2m])))
        eval_time: 2m
        exp_samples:
          - labels: '{}'
            value: 0.496875
      - expr: |
          histogram_quantile(0.99,
            sum by (le) (increase(paint_seconds_bucket[2m])))
        eval_time: 2m
        exp_samples:
          - labels: '{}'
            value: 0.5
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules buckets.yml
```

应当成功。第一题的分子只选半秒桶，分母只选总桶。各自先按通道估计增量，再把通道加在一起，最后才相除。把半秒桶标签写成自己想象中的 `"500ms"` 不行，我们的单位是秒，选择器按标签值匹配，并不会替你把字符串换算。生产查询先看实际保存的 `le` 值，与采集格式、版本中的规范化处理一起核对。

如果业务承诺改成三百毫秒，能不能用现成两只有限桶直接算准确人数？不能。两百五十毫秒及以内一定合格，超过五百毫秒一定不合格，中间的四十次里究竟有几次不超过三百毫秒，卡片上没有。可以给上下界，也可以明确说明依赖分布假设的估计；要求可核对的阈值计数时，在埋点时把阈值设成桶边界。事后新增桶也不能把昨天丢掉的细节变回来。

### 亲手算出那个接近半秒的数字

第二道 `histogram_quantile` 是根据桶估计分位点。`0.95` 表示找累积人数达到百分之九十五附近的耗时位置，常写作 `P95`。`sum by (le)` 必须保住各个上界，否则手里只剩一堆相互重叠的累计数之和，引擎不知道哪个桶是哪只。我们对齐了两个通道的相同上界才相加。若甲的边界是四分之一秒与半秒，乙只有三分之一秒与一秒，直接按标签合并会让不同位置的桶代表不同人群，不能把那条曲线当成全网分布。

为方便手算，继续拿等比例缩小的一分钟来讲。三百一十乘零点九五是二百九十四点五。四分之一秒桶累计二百五十五，半秒桶累计二百九十五。目标落在中间这四十次里面，已经走过其中三十九点五个位置。经典有限桶里按线性插值估算，相当于暂且假设它们均匀分布在这段长度零点二五秒的走廊里。于是从零点二五出发，再走零点二五乘三十九点五除以四十，落在零点四九六八七五秒。正是第二题的标准答案。

多写六位小数，并没有买来六位小数的真实性。你可以让这四十人几乎都挤在零点二六，也可以让他们几乎都挤在零点四九，三张累计卡不变，引擎交出的估计就不变。用两套真实耗时完全不同、桶却相同的反例，可以向产品经理解释误差来自哪里。想让某一段的估计更稳，可以把重要区域的桶缩窄，代价是每种标签组合多出更多时间序列。

第三题比第二题更值得圈住。百分之九十九乘三百一十是三百零六点九，已经落入没有有限上界的最后一桶。这里经典直方图的函数返回倒数第二个桶的上界，也就是零点五秒。它绝不证明百分之九十九的动作都在半秒内，第一道题的直接计数才刚过百分之九十五。若尾部正是你关心的体验，就要在半秒之后继续摆合适的有限桶，另看超时、失败和未完成。把这个数标成“最慢百分之一也只要半秒”会直接误导值班。

经典桶的估计规则可查[分位函数说明](https://prometheus.io/docs/prometheus/latest/querying/functions/#histogram_quantile)。[直方图实践指南](https://prometheus.io/docs/practices/histograms/)还讲到 `native histograms`，即原生直方图。它把一套分布放在一种复合样本里，常用的指数桶也有不同插值语义。新系统可优先评估整条链路是否支持，尤其是埋点库、抓取、存储、远端传输和看板。别把经典桶的 `le` 模板直接套到原生样本上，也别把这道题的线性算法当成所有桶的共同定义。

### 把从没走出门的人请回来

现在追加一条事实：同一分钟实际接受了三百二十个不同动作，其中十个最终超时。假定每次受理都有唯一编号，前面三百一十份完成记录正好来自这批，十个超时确定没有半秒以内的成功回执，也没有跨批混入。这时如果承诺是“所有受理中在半秒内成功的比例”，分母应变成三百二十，二百九十五除以三百二十，约百分之九十二点一九。你刚才以为过关的业务，换成完整承诺就没过。

有同学会立刻把受理计数器的速率放在分母，完成桶的速率放在分子。稳态长窗可以作为运行信号，可是一个动作在七点五十九分五十九秒受理，八点零分一秒完成，分别记在哪一分钟？队列解堵的那一分钟，完成的可能比当时新受理的还多。仅靠两个相邻采样率相除，很难准确回答“某一分钟收进来的那批，后续有多少按时完成”。更不能见到比例超过一就剪成一，剪掉的是两个群体没对齐的证据。

一种办法是按受理批次做业务归账。等半秒截止点和允许的消息迟到期都过去，由能看见完整受理与回执关系的程序，给每个动作只登记一次最终分类，再暴露按分类聚合后的累计计数。原始编号放受控明细中，用于核对、去重和申诉，不进入监控标签。要更快发现积压，可以并行看未完成量、最老未完成的年龄、超时增长速度，别等日终报表才知道队伍堵住。

这也是给刚开始做智能运维的一个提醒。你若只喂模型“成功者的平均延迟”，问题越严重，越多慢请求先超时退出，剩下的人反而走得更快，模型可能认真地判断系统改善了。先把完整性、等待和失败三个维度补上，再讨论异常检测算法；否则训练得越认真，学到的偏差也可能越稳定。

## 设计评审：两万四千块屏，该花多少钱、等多久？

### 先问哪一次算一块

假设公交公司有一万两千处站位。这里的“站位”已经按线路、方向和具体停靠点区分，同名不等于同一站位。每处两块独立屏，共两万四千块。我们要升级原先的一站一屏模型，在标签里加一个受控的屏位编号，两种取值。名单与回执都按同一套编号登记，匹配也要把这一列带上。只有一处改名未同步，点名演习就会出错。

为了估算，先假设每块屏有三条常驻的原始序列：在班标记、应用时间、累计成功次数。另有一百个汇集器，每个管理若干屏，一块屏只归其中一个权威来源。每个汇集器提供两个通道，分别统计三种互斥结果下的延迟。每组有八个有限边界、一个无穷边界，再加总和与总次数。别把这个直方图按每块屏都乘一遍，我们把它放在汇集层，按通道和结果统计。每个汇集器再留十二条基础状态。暂不计自己生成的抓取指标、告警状态、运行时、额外排班服务指标和已经消失的老身份，这只是第一张可审查的下限预算。

拿笔乘。两万四千乘三是七万二千。延迟部分是一百乘二乘三乘十一，六千六百。基础状态一千二百。合计七万九千八百条活跃原始序列。每十五秒抓一次全量，长期平均每秒五千三百二十个样本。另设每块屏每分钟一条年龄记录，平均每秒四百个派生样本。一天八万六千四百秒，合计四亿九千四百二十万八千个样本。抄表次数、时间序列数、写入样本数是三种单位，写预算时请把单位也写上。

若用[官方存储说明](https://prometheus.io/docs/prometheus/latest/storage/)里常用的每样本约一至二字节作为历史块粗估，取二字节、保留十四天，得到约一百三十八点四亿字节，即十进制十三点八四吉字节。别据此申请一块十四吉字节的盘。估值系于数据特征与压缩，当前内存头部、索引、未压缩写入日志、合并时暂存、新旧标签轮换、规则输出及系统自身采集都会改变实际开销。还要给故障、恢复、增长留下空间。把下限当采购数是很昂贵的一次单位错误。

### 同一张表的另一面：什么时候一定会有人被叫醒

管理者说：“我们希望一次业务停更，乘客等不到四分钟值班员就收到。”请把“收到”圈出来。规则触发只是路上的一站，后面还要入队、送到通知服务、等分组、经过发送渠道、最终送达。若只规定最后一次换屏后不迟于二百四十秒触发，眼前这份规则就已经很危险，更别提收到。

假设最后一次换屏是第零秒，回执始终可采，排班稳定，规则每六十秒计算一次，严格超过九十秒起算，再等一百二十秒。你会说第九十一秒加一百二十，就是第二百一十一秒。可抄表同事不会每秒回来看你的式子。若第一次评估落在第零秒，之后六十、一百二十、一百八十、二百四十，触发在二百四十。若第一次偏到三十秒，第三十、第九十、第一百五十、第二百一十、第二百七十，第九十秒正好不大于九十，第一次成立只能等到第一百五十，触发已经到了二百七十。

我们把每轮相对起点的偏移叫相位。它还会影响另一个容易误算的问题：把等待从一百二十秒改成一百二十一秒，只差一秒，真的只慢一秒吗？如果每分钟才检查一次，你在首次成立后等两轮还差一秒，只好再等一整轮。用刚才的三十秒相位，触发从二百七十变成三百三十。请用铅笔圈住这一整分钟，过几周你很可能会在变更评审中想起它。

这一题的起点是最后一次已知换屏的业务时间，且假设业务值早已在库中。年龄会随提问时刻自己增加，不是每轮都非要等下一次采集才老。若题目改成“刚出现一条错误计数，什么时候能看见”，新错误必须先被采到，路径中通常还要考虑等待下一次抓取、写入和查询可见的时间。如果题目又改成“目标被移出发现名单”，失效标记的到达方式也变了。不要把所有场景都硬塞进同一个“抓取间隔加计算间隔加等待”公式。

### 一张可自己改数字的预算表

把下面内容保存为 `seats.py`，这次不启动任何服务。你可以只用刚才纸上的乘法检查上半段，或者把自己想试的时长放进最后几行再运行。

```python
def plan(period, hubs, sites, kinds):
    screens = sites * kinds
    replies = screens * 3
    # 2 lanes, 3 results, 8 finite buckets + infinity + count + sum
    latency = hubs * 2 * 3 * (8 + 1 + 2)
    status = hubs * 12
    active = replies + latency + status
    raw = active / period
    derived = screens / 60
    per_day = (raw + derived) * 86400
    print(active, round(raw, 3), int(per_day),
          round(per_day * 14 * 2 / 10**9, 4))

plan(15, 100, 12000, 2)
plan(5, 100, 12000, 2)

def at_or_after(t, interval, phase):
    return phase + ((t - phase + interval - 1) // interval) * interval

def fire(expired, d, phase, hold):
    first = at_or_after(expired + 1, d, phase)
    return first, at_or_after(first + hold, d, phase)

for phase in (0, 15, 30, 45):
    print(phase, fire(90, 60, phase, 120))
print("just missed", fire(90, 60, 30, 121))
```

```powershell
py -3.12 -B -X utf8 seats.py
```

```text
79800 5320.0 494208000 13.8378
79800 15960.0 1413504000 39.5781
0 (120, 240)
15 (135, 255)
30 (150, 270)
45 (105, 225)
just missed (150, 330)
```

前两行从左到右是原始序列数、原始每秒样本、含派生的每日样本、历史块粗估十进制吉字节。把原始采集从十五秒改成五秒，原始写入三倍，每分钟算一次的年龄记录却没有跟着变成三倍。`at_or_after` 算“不早于某一秒的第一班车”，括号里用整数除法实现向上取整。`fire` 用整秒刻度，所以在等号不成立的题里先给九十加一，再找第一班。真实系统有更细的时间精度，阶段耗时、抖动、重试也都可能改变结果。这道算术题是在找反例，不是面向实际用户的延迟保证。

现在请改一次纸上方案。年龄条件仍严格大于九十，改为每十五秒评估，持续九十秒。最后换屏后理想条件下，第一次成立不会晚于第一百零五秒，九十秒后已到触发，合计不迟于第一百九十五秒。距离二百四十秒还剩四十五秒。若消息分组最多等三十秒，网络和渠道又可能耗二十秒，即使忽略其他开销也超出五秒。要么和通知组另定更短的路，要么重新谈阈值与持续，或者承认目标暂时达不到。降低等待还要回放正常换班、低频屏、短暂抖动，看看新误报会不会把人叫麻木。

留心这次修改的另一笔账。把年龄记录从每分钟一条改成每十五秒一条，派生每秒写入从四百变成一千六百，额外多一千二百，还要更频繁地读原始数据并算匹配。告警和依赖的记录规则若分在不同组，读者可能用到上一轮的年龄记录。要保住刚才的时限推导，就要让这项依赖在同一轮有定义，实测最慢组耗时、错过轮次数、规则错误和通知排队。时间预算不是写进配置一次就成立。

### 新车次只多一列，为什么机器先满了

上线前有人希望增加一个叫内容版次的标签，以后直接在图上看哪次刷新出了问题。设每块屏每分钟换一个版本，每个版本值都不同。仅给每块屏的一条回执序列加上这个维度，一天就可能出现两万四千乘一千四百四十，即三千四百五十六万种身份。不是说这些同时活跃，也不是说写入每秒立刻多三千多万；问题在于不断有新身份进入、旧身份退出，索引、内存中的近期序列、过期处理和查询枚举都要为此付费。

把内容版次放到受控回执日志中，监控保留最后成功时间、持续失败数等有界指标，必要时关联有限窗口内的追踪样本。要在每次更新时识别新版本，可以由业务端比较回执与期望版本，输出“是否追平”和落后时长，保留不相等的原因类别。类别要有明确枚举，绝不能把完整异常文本改个名字叫类别就继续用作标签。

换一个更实际的估算。每一万块屏都想要自己的延迟直方图，沿用两通道、三结果、十一条的组合，一万块就要六十六万条序列。问负责人是否真的需要任意一块屏过去一个月每个细桶的曲线。如果只需要定位当前哪块卡住，年龄和缺失名单已经做到了；如果少数关键站位确实有单独的延迟承诺，可以只为这些受控分组保留细桶，其他按区域或通道汇总。不要把所有丢失维度的代价都推给值班员，要明确删掉以后哪道问题将无法直接回答。

### 从下一次发布开始量，而不是永远算

在一个受控区域先建立基线。记录新旧版本按任务的目标数、抓取前后样本数、写入速率、近期活跃序列、新建序列速度、内存和磁盘、规则最慢一轮以及看板常用查询耗时。将指标与发布时刻、活跃线路数和班次变化对齐。新版本若使所有业务序列缓慢增加，先按项目和标签找新增来源；若每秒写入变化小、近期序列和内存先涨，优先排查标签是否快速换值。只看磁盘曲线，会晚很久才察觉。

`scrape_samples_scraped` 表示抓取时看到的样本数，`scrape_samples_post_metric_relabeling` 是经过样本重标记后留下的样本数。重标记是按规则对读到的样本标签进行处理、或筛掉部分样本。前者很大后者很小，说明你可能已经承担了传输和解析的代价，却很少写入。长期方案优先从业务端减无用输出。想靠限制每次抓取的样本数兜底，要先知道 `sample_limit` 超限会把整次抓取判为失败，不是友善地留前几行。若一百块屏共用一个接口，一个坏字段就可能让一百块屏的回执一起消失。

## 一起处理一次“整区站牌失踪”

### 第零分钟：先把三件事分开播报

以下是给两位同学的桌面演练。一人当值班员，另一人按段递线索，不碰任何真实服务。七点四十分，东区二十个汇集器管理四千八百块屏，每个二百四十块。排班系统显示全部在班。三台汇集器名下的七百二十块屏在监控里一起不见了，其他四千零八十块仍有回执，其中六块回执很旧。客服收到三通关于屏不更新的电话，还没核对线路。你只有两分钟发出第一条内部通报。

请先写，再看我的版本：“东区在班四千八百块；回执观测缺七百二十块，占百分之十五，集中三个汇集目标。其余中六块有超龄信号，三通投诉尚未与站点匹配。当前无法确认七百二十块均停止显示。已暂停相关采集变更扩围，正在用独立回执核对用户影响。”注意这里把观测缺口、已测异常和用户反馈分开，没把三通电话加进故障屏总数，也没把缺席者算成全部正常。

为什么不能用六除四千零八十就说全区异常占比不到千分之二？这个分母只包括目前看得见的屏。至少要并列报告覆盖率百分之八十五，以及可见组内超龄率约千分之一点四七。若只讨论“现在能否证明回执新鲜”，可确认未超龄的有四千零七十四块，占全体百分之八十四点八七五；还有七百二十块未知。假定时间有效、每块唯一、缺失之外都处于正常或超龄之一，那么全区可能超龄数的范围是六到七百二十六，不能拿下界当成真实值。

### 第二分钟：哪一条证据能最快地排掉一半猜测

搭档递来三条材料。第一，目标清单仍有二十个地址，只有那三处的 `up` 降到零；第二，两套独立采集端在相同目标上都记录了样本数量超限的抓取错误；第三，排班本次核准时间和版本与运营侧冻结清单一致。你现在可以降低“排班错配”“整个监控节点停机”“仅看板拼接错误”的优先级，但仍不能跨过采集链宣布屏一定正常。两套采集端可能共享同一套错误配置。

接着问谁做过变更。三台汇集器刚接入一个详细耗时模块。原本每台正常情况下返回八百四十个待保留样本，新模块对每块屏又给出十一条，二百四十块约多二千六百四十个，合计三千四百八十个。该任务每次允许写过样本重标记的数量为两千。独立保存的脱敏输出清单显示新项目确实按屏展开，三台恰好是第一批。现在你有了一条能被反驳的假设：若保留相同的采集限制，只把新模块的展开收回，抓取应恢复，缺失名单也应缩小。

怎样用自己的小店验证其中最关键的一段？保留 `bus.py`，另存为一个全新的 `limit.py`。只在 `make_config` 中、`"job_name": name, "metrics_path": "/" + name,` 这一行下面，多加一行与它对齐的字段：

```python
            "sample_limit": 1,
```

先猜结果。排班端本来只有一行，汇集器正常时有两行，超过上限。即使汇集器仍返回成功的网页，第一幕也不应再通过。用刚才同一条启动命令，把文件名换成 `limit.py`；仍然只给它已核验过的可执行文件。它会在第一幕等待，约十五秒加启动与收尾时间后以非零退出。你要核对的是报错末尾的幕名和六列，抓取失败的那列应为零，不能因为根本找不到文件也非零就算成功。按一下停止键强行打断，反而会错过收尾证据。

```powershell
py -3.12 -B -X utf8 limit.py .\binaries\prometheus-3.17.0.windows-amd64\prometheus.exe
```

报错时请确认 `child exit 0`，表示临时服务器已正常退出；外层脚本因为判定第一幕不合格而失败，两者并不矛盾。异常沿调用路径向外传时，清理上下文仍会尝试回收临时文件，但成功路径最后那行 `cleanup OK` 不会打印。查看自己的练习目录确认本次临时子目录已经回收；若同时出现目录被占用的错误，先保留原始错误信息并核对程序是否已经退出。最后重新运行**原件** `bus.py`，要求五幕和收尾一起通过。恢复实验只是在新开的个人实例上把配置改回，不会更改任何外部服务。

本地这次验到的异常关键行是 `RuntimeError: ('fresh', [1.0, 0.0, None, None, None, 1.0])`。这恰好与原版第四幕的六列相同，原因却不同：原来的第四幕是服务直接拒收，这次服务给出了正常文本，采集端却按限制拒绝了整批。**相同的指标形状不能唯一确定原因。** 现场还要查目标页最近一次抓取错误和有效配置；模拟器的开关与只改一行的对照是这次课堂实验额外提供的证据。

### 第八分钟：只修眼前这一层，别把另一层故障盖掉

值班搭档建议：“把全网限制都调到十万，肯定就过了。”先问有多少其他任务共用这个上限，放开后如果输出继续增长，谁来承担解析、写入与查询成本。眼下的事故只涉及新模块和三个目标。更小的动作是在获批范围内暂停新模块扩围，在其中一台恢复上个已经验证过的聚合配置，观察连续多次抓取、样本数量、年龄查询和名单缺口。若无法立即撤销埋点且业务项可独立识别，可以预先验证仅对受影响目标丢弃新增的那**一族样本**，不改其他身份。保留原配置和变更记录，明确这种临时措施会失去哪部分观测。

假设第一台恢复后，缺口从七百二十变为四百八十，随后同样恢复剩下两台，缺口归零。此时告警台仍有十二块超龄。你会不会说“故障已经结束，只是保留时间没到”？先把原始业务时间拿出来，区分当前条件仍成立与通知仍保留。若十二块的原始值仍旧，其中六块是最早就看得见的，六块来自刚恢复观测的目标，既不能说恢复造成了六起新故障，也不能说这六块在失联期间一直故障。我们只知道把遮挡移开后又看见六块。

接下来按授权把三通投诉对应到具体站位和大致时间，核对屏端收件、换屏回执、内容版次和独立显示检查。若其中两处确实未换屏，另一处内容更新正常但预测错误，就拆成两条业务排查线。前者先确认任务是否下发、消息积压位置和屏端是否正常处理，后者回到车辆位置和预测数据。不要让采集故障的恢复掩盖第二个问题，也不要把一次投诉的原因推广到其余十一块。

最后通报应分阶段写：哪一刻恢复了多少覆盖，当前仍有多少已证实的超龄和未核实的用户问题，新增模块维持什么状态，接下来由谁核对。事后把三台先行发布的测试增加一条“最大合法站位数下的全部输出不会超过任务上限”；另加一条“故意让限额低一条，抓取失败和覆盖缺口能被不同系统发现”。回滚也要演练，不能等下一次事故才知道原来的配置已经不兼容。

## 值班室自己也要经得起停电

### 画一张停掉一个方框以后仍有人能看见的图

现在把这套系统从练习机搬上设计白板。每区两位互不依赖的抄表员，各有自己的本地数据、规则文件和运行资源，能独立抓取同一组目标，故障发生时不必等远端存储批准才能算出本地告警。两者应分开所在机器、供电和网络故障域，还要核对它们是否共享了一个只能单点工作的配置分发者。这里说的是设计方案，不是在本机跑过两套集群。

```text
区域名册与回执 -> 本地甲库和规则 -> 通知组各成员
区域名册与回执 -> 本地乙库和规则 -> 通知组各成员
甲乙各自保留副本身份 -> 长期存储与跨区查询
独立轮值探针 -> 核对实际收到演练信号的时间
```

请用纸压住甲。乙能否单独抓到所有目标、执行全部必要规则、把告警送入通知链？如果把站点一分为二，各抓一半，那叫按区域切分工作，不是互为备用。改成每块屏都有人重复抓，目标端就多出一份读取压力。高可用不是只在服务器池里多放一台机器，汇集器也要能接下双份抓取。若部署时分两区，而且两套都要各自承受全量，别把前面估过的本地写入预算再除以二。

再压住长期存储。本区应该还能回答“哪块屏此刻异常”，但跨月报表可能打不开。长时间写不出去，发送端会怎样？先看排队样本、重试、最近已送达样本的时间与本地最新写入时间之间的差，注意是**数据时间**的差，不是某次连接建立得有多快。如果每秒新增五千七百二十个样本，断开一千秒，在全能保留、没有过滤、每个只发一次的理想条件下积压五百七十二万个。恢复后每秒总共能发六千，扣掉新来的，实际只净消化二百八十个。五百七十二万除以二百八十，要约五小时四十分钟。刚连通远端时就宣布历史补齐，时间会差得很远。

这还是理想账。不一定有那么长的本地发送缓冲，也不能拿“本地数据保留十四天”推导“任意中断十四天都能自动重发”。远端写入要依靠本地写入日志与具体发送实现，读者要查[远程写入调优说明](https://prometheus.io/docs/practices/remote_write/)，核对自己的版本、模式、可追赶窗口、接收端拒绝原因和丢弃指标。必要时先向使用者标明缺口，再按获批方案评估能否补录；重新打开报表看到当前点变新，不是漏掉的每一秒都已经补回的证据。

### 同一块屏的两份证据，什么时候该合，什么时候不能合

长期查询端要知道哪条来自甲、哪条来自乙。可用外部标签写明区域和采集副本，让具备相应能力的存储或查询层按配置识别副本。要保留核对原始差异的入口，别把两条完全相同业务来源的计数速率直接相加。若接收系统不支持副本去重，就明确选择哪套数据承担汇总，怎样检测它不再新鲜、怎样接替。仅仅给副本起不同名字，并不会自动出现去重能力。

通知层恰好需要另一个取舍。同一块屏在两个副本上都被判旧，若两份告警携带不同的采集副本标签，就可能被当成两件事。可以在向通知端发送前的告警重标记步骤，针对指定副本标签做一致化，同时保留区域、业务身份、严重度和排班组。不要把区域也去掉，否则不同城市同名线路会互相覆盖。用成对的样本做验收：“同区同屏两副本”应合并，“不同区同屏号”不能合并，“同屏旧与缺”要按事先约定处理，不能误以为是同一个条件。

通知端可由多台 Alertmanager，也就是专门管理分组、静默与通知发送的组件组成。按[官方高可用机制](https://prometheus.io/docs/alerting/latest/high_availability/)核对各成员接收告警和交换通知记录的方式，不要只把一条告警随机送到一个成员就假设全部节点都掌握了它。网络分区时可能有重复通知。希望自动开工单的同学，按业务对象、条件与这次故障生命周期设计去重与查回，别用收到消息这一刻的毫秒数当唯一签收号。恢复延迟也要考虑，避免迟到的恢复把新一轮故障关掉。

### 给只读值班员画一条权限线

准备三张身份卡。第一张给站务人员，只需要看本区汇总与本站状态；第二张给平台值班员，能按职责看抓取错误、规则评估和运行容量；第三张给发布程序，用来经审核地变更配置。把一张普通看板隐藏一个下拉选项，不能当作第一张卡的真实访问限制。底层接口如果仍可查询别区数据，就需要在认证、代理、存储租户或实例隔离层落实范围，并在授权测试环境正反两面验证。

再问谁有权改变抓取目标。让别人给抄表员一个任意地址去访问，可能超出他本人的网络与凭据范围。目标来源要审核、按任务限制访问范围，采集用的身份只给必要读权限；配置、备份、错误日志和目标页可能暴露内部位置，处理证据时也要脱敏。本机实验用过的生命周期接口默认并非日常只读入口，不与普通查看权限混放。可查[官方安全模型](https://prometheus.io/docs/operating/security/)理解为什么一套实例不能天然把每个标签值变成授权边界。

### 发布不是把所有人同时换上新制服

做一次规则升级计划。先拿两套程序分别跑同一批标准试卷，保留执行版本、规则文件摘要和预期差异。新的站位编号若从二列变成三列，旧的两列数据不能凭空长出第三列。指定一段双写或受控映射过渡期，明确旧面板何时停止使用，同一块屏避免双计。新旧规则用不同记录名对照，候选告警只送隔离的演练接收端，确保不会给真实值班发两遍。

接下来选一个有同名站点、低频屏和计划停运的区域。对照每轮应到名单、缺席者、超龄者、未来时间、规则评估错误、通知实际到达时间和额外样本量。准备一条空名单故障、一次采集超限和一次副本切换。若新规则同一对象重复，或确认应该叫人的时候完全没有候选，停止放大范围。更换配置不要只验证文件写进机器，还要看到运行中的配置已经加载、规则组最近评估成功、关键查询得到预期，必要时等满一次持续和保留周期。

回滚前问三个问题：旧规则还能读目前的指标名吗？旧程序能安全读取新程序写过的数据格式吗？切换时外面的通知和工单已经发生了哪些动作？只有第一问为是，仍然不足以直接用旧程序打开新数据目录。按版本说明验证升级与降级路径，不能混读的场合保留隔离副本，从验证过的快照恢复或重新搭建旧读路径。通知另行对账，检查一次故障是否在新旧两套规则里成了两个身份。不要把演练目录里可以任意重来的便利套到生产。

## 面试答辩：带着站牌的证据去白板前

### 第一轮，监控明明全绿，怎么证明自己没有在推卸责任？

**30 秒回答。** 我会先说绿色对应的检验范围。目标抓取成功只说明采集端完成了那次读取，不能推导回执覆盖、业务更新和屏幕显示都正常。按线路和站点取独立排班，与回执做差集，再分别看样本年龄和回执年龄，用用户侧检查补最后一段。没有可见数据的对象单列未知，不计作健康。

**3 分钟展开。** 我会拿出五幕结果，挑两行对照。第二幕抓取到的样本离提问只有零点几秒，回执里的内容却旧了一百多秒，说明采集链仍在工作。第三幕抓取和汇集器自报都成功，但应到屏没有回执，按年龄筛选会直接漏掉。第四幕和限额变体抓取都失败，靠指标形状还分不出服务返回错误和采集端拒绝整批。下一步先看最近一次抓取错误，再用业务日志核对版次、确认事件和画面，给出能被推翻的假设。

**追问：** 乘客照片显示“还有一分钟”，但你看到一分钟前确实有新回执，谁的证据可信？两边都可能准确。先核对同一方向同一块屏、拍照时间与时区，查那版内容引用的车辆数据截止时间。新回执可能属于重新包装的旧预测，照片也可能拍的是道路另一侧。如果拿不到具体版本和时间，只能说这次回执和投诉还没对齐，不能让用户背锅。

**再追问：** 你会立刻让自动化换一次程序吗？不会。先判断是一块还是一片，是回执缺失还是物理故障。程序重启可能丢掉待发送队列、引入集中重连，甚至掩盖现场。自动化可以先收集关联证据、列未知对象、对应预案；涉及实际动作要有审批、影响范围限制、停止条件和恢复办法。

### 第二轮，一条查询从输入框到曲线中间经过了什么？

**短答。** 先看发的是某一时刻的问题，还是在一串时刻上反复提问。查询引擎解析表达式，依据指标和标签找到相关序列，按每个计算点所需的时间范围取样，再执行函数、匹配和聚合，把结果连同标签与时刻交回。屏幕上的一个点可能是原始值、估算速率或多个对象汇总，不看式子无法判断它代表什么。

**追问：** 把图从一小时切到一天，为什么尖峰没了？我会先固定相同的查询式、数据源、时区和起止时刻，拿[范围查询接口](https://prometheus.io/docs/prometheus/latest/querying/api/#range-queries)实际发送的 `start`、`end`、`step` 核对。它们分别是开始、结束和相邻提问点间隔。较大的步长可能正好跨过短尖峰，面板还可能同步改变速率窗口、降采样或汇总方式。再在已知尖峰时刻单独做即时查询，查原始范围样本和记录规则，区分没采到、采到没算到、算到没显示。

**给你一个具体反例。** 一块屏的排队数在零秒是零，十五秒是五十，三十秒又归零，三个点都采到了。若界面只在零秒、三十秒提问瞬时值，结果全零。把三十秒时那一道改问 `max_over_time(board_queue[30s])`，它会在窗口里找到十五秒那个五十。可是若尖峰发生在第五到第七秒，三个原始点都没看见，窗口最大值也救不回来。需要抓住任意短时超界时，应考虑在产生端记录越界次数或持续时间，再来采这些累加值。

**再追问：** 既然如此，步长全部设成一秒不就好了？原始采样稀疏时，相邻查询会重复选中旧值，信息并没有凭空增加。返回点、计算成本和浏览器渲染负担都会增加。先根据故障持续尺度决定源头能看到什么，再设计查询分辨率，最后根据展示成本取舍。

### 第三轮，索引查起来很快，为什么加了一行筛选反而更慢？

**短答。** 标签是查找入口，也是区分时间序列的身份。精确限制一小组已知线路，通常能缩小候选；覆盖大量值的表达式、新增高变化标签、把一场即时查询改成长窗口逐步计算，都可能使读取和中间结果膨胀。看板最终只显示一个总数，不说明后面只读了一个数。

**白板展开。** 想象给每个标签值建一张目录卡，记下具有这个值的序列编号。找一号线橡树站，可以先从线路和站点目录拿候选，再求交集，最后去读这些序列在目标时间里的样本。这样的反向查找叫倒排索引。若你给每次写入生成一个不同的请求编号，目录卡本身就会急剧增多。哪怕最终查询只是求所有动作平均速度，仍要面对这些碎片化的身份；每条若只有一个点，连速率都可能无法计算。

**追问：** 如何判断是查询太重，还是写入本来就撑不住？先把痛点按时间对齐。若数据进来一直稳定，只有整点大屏刷新时查询延迟、并发请求和内存峰值同步上来，先在隔离环境逐段剥掉查询中的长窗、宽筛选和高频步长，量每次改动的效果。若看板停了仍不断出现新身份，写入、近期序列和内存持续涨，则回到埋点、目标变动和标签。真实事故可以两种压力叠加，不能凭其中一个指标就推翻另一条线。

**再追问：** 把每条查询都改成记录规则呢？只有高复用、计算边界稳定、延迟可接受的中间结果才值得按固定节拍保存。一次性调查每天算几千遍是浪费；过早聚合丢掉站点维度，以后看到全网异常却无法下钻。我的方案是保留可诊断期的原始数据和少量按线路、区域的常用速率及分布，给每条派生规则写下使用人、成本和淘汰条件。

### 第四轮，什么时候该用时间戳，什么时候该记录一个计数？

**短答。** 问最近一次有效动作离现在多久，用最后成功时刻；问一段时间发生了多少、速度怎样，用计数器；问目前待办有多少，直接报告当前状态；问耗时分布，用有明确观测起止点的分布指标。它们不能靠名称相近互相替代，真正重要的是数字在哪一步、因为什么事变化。

**追问：** 为什么不让汇集器自己每秒把年龄加一？汇集器若从缓存交出一个冻住的年龄，查询端可能一直看到“刚刚三秒”。记录最后成功事件的时间，让查询端用自己的提问时刻计算，能使这种旧值继续变老。代价是要防双方单位混乱和时钟偏差；如果连这条序列都失效了，仍然要另查缺席。若把每次采集的当前时间冒充最后成功，公式再正确也发现不了停更。

**追问：** 一块屏没有任何成功历史，填零可以吗？先约定“未初始化”如何表达。把零当作真实的起点时间，会制造一个巨大的年龄；把它不加区分地当作缺席，又可能掩盖刚刚加入的屏。可以用独立的启用时间和首次成功标记，给新屏一个经过业务确认的准备期，到期未成功才按初始化故障处置。保持状态类别有限，同时给异常准备期设置上限，否则“准备中”会变成永不过期的停机许可证。

**再追问：** 什么时候宁愿不算年龄？终点与起点来自不同设备，而两台钟差的量级比目标时延还大时，我不会拿相减结果验收毫秒级性能。可以优先在同一进程内用单调时钟度量请求往返，把它与跨机事件的业务时间分开。若一定要跨机测量，应先量时钟误差并明确结果可信范围。

### 第五轮，四台服务里有一台重启，你准备怎样算全网失败率？

**短答。** 先定义一次失败属于哪个动作。若承诺按最终受理结果，就不要把内部重试的每次失败都算成独立用户失败。对每个独立计数器先求同一窗口的每秒速率，再分别加总失败和全部，最后相除。保留必要业务分组，增加分母有效和样本完整性检查。

**白板展开。** 假设只有两台活跃，一台一百次里一次失败，另一台两次里一次失败。平均两台失败率得到百分之二十五点五；按真实尝试加权是二除一百零二，约百分之一点九六。若另外两台都没有请求，分母为零不应成为零错误率。若它们本应承接流量却根本没被调度，正常流量口径之外还要查路由与覆盖；如果没读到那两台的计数器，则连“没有请求”都不能下结论。

**追问：** 有请求但从没发生失败，连失败这一行都不存在怎么办？优先让埋点把已知且数量有限的结果类别初始化为零。查询层补齐必须从确实存在且健康的业务分母导出同标签集合的零，不要随手在最末尾并上一张没有标签的零卡。要有独立检查证明不是失败计数器改名、某个实例丢失或采样不足，否则补零会奖励丢数据。

**再追问：** 选最近两个点的斜率会不会更灵敏？`irate` 主要看最近两个可用样本，适合辅助观察变化很快的计数器，但瞬时尖峰或一个空闲间隔就可能明显改写结果。带持续期的告警若反复在阈值两边跳，很难稳定进入触发态。要在历史事故和正常换班上对比不同窗口的发现时间与误报，必要时把紧急突变与持续恶化分成两种条件，不要只凭“灵敏”定结论。

### 第六轮，什么叫告警没有发出来？请列出你要查的最后一个正常环节

**短答。** 先核对用户问题和规则判据是不是一回事，再沿样本、评估、触发、送出、接收、路由、渠道、人员逐步追。找最后一个有证据正常的边界，下一步最有价值的检查就在它之后。

**面试官递来第一张纸：** 第三分钟 `ALERTS` 里有同名告警，值一。不能据此说已触发，先看状态是不是等待、哪一组标签、起点是什么。拿九格练习还原，第三分钟只等了一分钟。若每轮标签带入变化的年龄，先找前后两轮身份差异。若遇到规则评估报错、进程重启或长时间缺算，不要把没留下记录的时段直接当成持续成立，先按版本和现场状态核查评估与恢复。

**第二张纸：** 触发态已确认，通知端没有这张卡。我先核对发往哪些接收成员、发送队列和失败记录，再核对发送前有什么标签改写、过滤或地址发现变更。相同的告警名字并不够，至少要把同一区域、对象、时间与发送后的实际标签对齐。若仅查询了一个接收节点，也要先确定消息是否确实发给了它。

**第三张纸：** 接收端能看到，但值班手机没有。我会检查路由匹配的是哪个班、有没有生效的静默或被上层故障抑制、是否仍处在分组等待、发送请求与下游回执怎样。最后由负责渠道的人核对实际收件与确认。复测只向批准的演练接收人发送，记录触发、发送、收到和解除四个时刻，不能为了证明渠道正常打扰全员。

### 第七轮，为什么指标看起来恢复，现场却说数据丢了？

**短答。** “当前又有数据”与“过去的数据全在”是两项验收。先按采集副本、本地库、远端库、面板四个位置比对同一时段、同一标签与同一查询，再看停机期间到底有没有抓到样本、写进哪里、能不能重新读取。缺少源头证据就明确缺口，不用插值线冒充实测。

**追问：** 两个副本曲线不同如何处理？先保留各自的身份与原始点，查它们抓取相位、目标清单、标签重写与时钟，看看是否盯的是同一批对象。一套在错误之前、另一套在错误之后采样，短暂差异完全可能合理。若持续一边有、一边无，查网络路径、存储写入和丢弃情况。不能先把两条线取大值再拿合成结果当作两台都健康的证明。

**追问：** 让旧实例立即接管不就好了？先确认旧实例的数据到哪一刻、配置和标签是否还对、是否具备当前容量，以及它接管后是否会重新发出已处理的通知。若只是看板远端读错，切业务采集反而增加风险。恢复方案应包含查询回切、本地持续监控、历史缺口评估和通知对账，按故障层次逐项选择。

**再追问：** 如何演练备份恢复？提前定义最多能丢多少历史、多久恢复本地判定、多久恢复长期查询。把获批的快照恢复到隔离目录和兼容实例，不访问真实目标、不外发通知，选已知时段对照多组样本、标签和关键查询，核对规则文件及配置是否另有版本可恢复。只验证服务能启动，最多证明程序还活着，不能证明业务证据在。

### 第八轮，请你设计一位不会乱动站牌的智能值班助手

**短答。** 我会把 AIOps，也就是把分析与自动化用在运维上的能力，先放在取证和排序。按独立排班算覆盖，列出旧、缺、未来和时钟未知，沿汇集目标聚类，关联最近变更和抓取错误，输出几条能被下一次检查否定的解释。保留人工确认，助手没有改配置和重启权限。

**展开。** 同一区域同一目标下二百四十块屏同时失踪，证据里先放目标最近一次错误、采集前后样本量、排班版本和两套副本各自结果，再给出“采集限制”“接口故障”“标签改名”三种假设。每种解释必须带反例：如果两套抓取都正常且裸项目有新数据，整次超限就不再是首选；若一套可见、一套不可见，先看两套自己的路径差异。不要把大量同时发生的下游现象分别当成二百四十次独立故障去训练。

**追问：** 怎样评估助手有没有用？把已复盘事故按时间分开，保证每次回放只展示当时已经可见的资料。对比人工基线，看首次给出正确排查入口花了多久、关键事故漏掉几次、误导调查几次、重复派单和每班阅读负担怎样变化。只追求命中率可能让助手每次列出几十条解释，真实值班反而更慢。限制首屏建议数，给未知类别留明确入口。

**追问到底：** 模型建议扩大样本限制怎么办？先让它给出受影响目标、为何是这个限制、改后估算资源压力和更小的替代方案。变更仍走获批流程，受控试点，独立监控确认后才推广。发现证据引用不完整、数据跨区域串读、旧事故结论被当成当前事实时，立即停用建议通道，保留基础监控与手工预案。智能化不是下一次事故的唯一观察口。

## 毕业题：屏没回来，为什么先前那条告警反而解除了？

### 黑板左侧是题，右侧暂时遮住

班长换了两条新线路。七号线、八号线都经过山岗站，代号 `hill`。两块屏从零分到第七分钟都在班。七号线前五次采到的回执都写着零，第五分钟出现失效标记，第六分钟没有样本，第七分钟新回执写四百二十。八号线暂时一直正常，每分钟都写当前时间。沿用 `boards.yml` 原版，不动条件、不动等待和保留时间。

先做三张纸。第一张画七号线从零到七的年龄，有值就写数字，缺就画空圈。第二张分别为 `BoardOld` 和 `BoardLost` 画状态。第三张只回答“第六分钟有几张触发态告警卡、涉及几块屏、此刻能证明的信息是什么”。不能用“我觉得不正常”代替计算，也不能拿告警数量直接报屏数。

做好以后再加两条变式。第一，把七号线最后的四百二十换成下划线。你在第七分钟会收到哪一种解除？有没有理由宣布换屏恢复？第二，重新使用原始七号线，同时让八号线第六分钟交来的业务时刻变成三百八十，第七分钟恢复四百二十。此时第六分钟有几条触发态、几块受影响的屏、分别找哪个班？请把“时钟异常”与“已证实的错误画面”分开写。

### 第一份参考卷：一块屏，两张红卡

把下面文件保存为 `last.yml`，与 `boards.yml` 并排。输入只有这两块屏，查询里才敢直接数全部触发态。正式看板要先限制业务规则范围、租户和区域，避免把其他告警混进分母。

```yaml
rule_files: [boards.yml]
evaluation_interval: 1m
tests:
  - name: two_cards_one_board
    interval: 1m
    input_series:
      - series: 'board_expected{job="book",route="r7",stop="hill"}'
        values: '1x7'
      - series: 'board_expected{job="book",route="r8",stop="hill"}'
        values: '1x7'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r7",stop="hill"}'
        values: '0x4 stale _ 420'
      - series: 'board_applied_timestamp_seconds{job="hub",route="r8",stop="hill"}'
        values: '0+60x7'
    promql_expr_test:
      - expr: 'count(ALERTS{alertstate="firing"})'
        eval_time: 6m
        exp_samples:
          - labels: '{}'
            value: 2
      - expr: 'count(count by(route,stop) (ALERTS{alertstate="firing"}))'
        eval_time: 6m
        exp_samples:
          - labels: '{}'
            value: 1
      - expr: 'ALERTS{alertstate="firing"}'
        eval_time: 7m
        exp_samples: []
    alert_rule_test:
      - eval_time: 6m
        alertname: BoardOld
        exp_alerts:
          - exp_labels: {job: hub, route: r7, stop: hill, team: screen}
            exp_annotations: {note: "r7/hill old"}
      - eval_time: 6m
        alertname: BoardLost
        exp_alerts:
          - exp_labels: {job: book, route: r7, stop: hill, team: screen}
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules last.yml
```

标准卷应成功。年龄从零、六十、一百二十、一百八十、二百四十变成空、空、零。第二分钟旧屏条件开始，第四分钟触发。第五分钟七号线的回执不再可用，旧屏条件没有对应的一行了，但已经触发的旧告警按保留期继续亮，同时缺席条件第一次选中。第六分钟缺席满一分钟也触发，旧告警还差一分钟才退。两条告警现在都有值一，来源任务还不同，却指向同一个线路和站点。

第一道 `count` 数触发态的行。第二道先按线路和站点分组，组内算出二，再由外层数有几个组，所以得到一。这里故意让 `job` 不参与物理屏去重。若你已经把模型扩到每站两块屏，分组中还要加入屏位，否则两块会被误报成一块。第三道直接要求第七分钟结果为空。这里不要求一行数值为零；在没有输入行时，不要想当然地把聚合结果当作已有的零。

### 两次变式，该退哪一张单

第一份变式另存 `last-none.yml`，把 `0x4 stale _ 420` 改为 `0x4 stale _ _`，同时把第七分钟那一处 `exp_samples: []` 换成下列预期，按同级缩进。原有两道第六分钟题保持不变。

```yaml
        exp_samples:
          - labels: 'ALERTS{alertname="BoardLost",alertstate="firing",job="book",route="r7",stop="hill",team="screen"}'
            value: 1
```

此时第七分钟旧告警依然会结束。原因是条件不再返回这块屏已经满两分钟，**不是终于有了新回执**。缺席那条仍在触发。若自动化只订阅了老化告警的恢复，而没有把同一块屏上的缺席状态一起查清，就会在信息最少的一刻把事故提前关闭。再强调一次，试卷证明的是规则状态变化，是否真的收到了某条解除通知，要另看通知端和接收人的设置与回执。

第二份变式从最初的 `last.yml` 另存 `last-clock.yml`，只把八号线输入改成 `0+60x5 380 420`，前两道计数标准答案依次改成三和二。在末尾 `alert_rule_test` 列表继续追加：

```yaml
      - eval_time: 6m
        alertname: BoardFuture
        exp_alerts:
          - exp_labels: {job: hub, route: r8, stop: hill, team: clock}
```

```powershell
.\binaries\prometheus-3.17.0.windows-amd64\promtool.exe test rules last-none.yml last-clock.yml
```

两份都应成功。第二份的第六分钟只有三百六十秒，八号线提前了二十秒，应请校时班先核对；七号线仍由屏幕班查最近一次有效回执与失联原因。如果同时触发只有两张，先展开触发列表，查八号线第三百八十是否真填在第六分钟而非第五分钟，再查原版保留时间是否被改短。第三道题仍然要求第七分钟全退，这也会帮你发现误用了没有恢复的七号线。

### 最后两道追问，不许拿告警条数作答

班长追问：第七分钟不知道七号线为何没回来，先给两种假设，再挑一条证据推翻其中一种。可以先怀疑整个汇集器抓取失败，也可以怀疑仅回执这一族样本被漏报。如果有该目标同一轮的成功抓取、正常自报和其他站点回执，整次失败的解释就站不住。接着核对原始项目、重标记前后差异与来源版本，只有确认是采集变更误删，才在隔离副本恢复原配置并重跑缺席、恢复两卷。若恢复后业务日期仍旧，停在回执链继续查，别反复切采集配置。答成“下划线说明一定断网”就回到《给一号线抽走一张卡》。

班长还规定，两块屏要按站点追责，但每次事故只开一张主工单。是合成一条查询，把旧和缺的原因都丢掉，还是保留分开的告警再归并到主单？我选后者，按区域、线路、站点、屏位与一次事故的生命周期查回主单，附加不同条件的证据。任何条件仍在触发或未拿到认可的新鲜业务证明，都不要自动关单。代价是要单独维护归并、核对迟到恢复和保存未决状态。没有这套能力时宁可让值班员人工关联两条，也不急着自动销单。请用三十秒解释选择，再用三分钟画出从排班、抓取、条件、保留到主单的证据路径。讲不清为何一条退了另一条仍在，就重新画《把九格时间轴画完再看判卷器》。

### 给同桌留一张可以重新判的卷

请把学习证据整理成一个可以放进 GitHub 的小项目。根目录说明文件先写业务约定：应到由谁提供，回执在哪一步更新，站点身份有哪些字段，时间单位是什么，数字零和没有样本分别代表什么。再写你自己的环境与版本，告诉同桌先运行结构检查，再把 `clock.yml`、`roll.yml`、`owners.yml`、`flow.yml`、`edge.yml`、`buckets.yml` 和毕业三卷交给同版工具。错误守则只保留脱敏差异与预期失败，不和可用规则放到同一个自动加载目录。附上两张手算表，尤其是提前合计为什么会多算和为什么最后一桶让高分位看似达标。

基础关看能否独立解释四张点名卡、九格时间和五幕观测；排障关看能否让两条坏守则先失败再恢复，并区分错班、过期、缺席与超限；设计关看能否写出时间和空间预算、两副本故障边界与升级停止条件；口试关请同桌换掉一个站位维度、一个评估间隔和一个业务分母，重新要求你给答案。任何一关答错，回到最早与事实不一致的那一格，不要从最后一行报错倒背整篇。

课堂验证使用 Windows 六十四位官方程序与 Python 三点十二系列。规则卷走真实判卷工具，模拟器与临时数据库只在本机通信，故障演习不联系任何外部接收人。生产容量、双副本与通知恢复都是带假设的推演，没有验证真实站牌、跨区容灾或人员送达。交作业时注明自己完成到哪一段。压缩包、解压程序、数据目录、绝对路径与未经检查的日志都不交；确认临时实例已经退出后，只收拾这次专属的练习目录，保存要留的源码与脱敏结论。能把一次观测讲清楚，比声称自己“部署过整套平台”更经得起追问。
