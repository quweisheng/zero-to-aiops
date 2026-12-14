## 实战工作坊：芦苇塘的两台摄像头，为什么领班只看见了一台？

### 先读两张都没有撒谎的交接条

今天我们去一座虚构的湿地公园上早班。每天日出前，视频组要检查几处观鸟点有没有如期传回画面。东园芦苇塘有两台固定摄像头，分别记作甲和乙；西园也有一处叫芦苇塘的观鸟点。每个塘有自己的中继盒，负责把塘边的画面转交到观察室。设备名字是课堂代号，我们不看真实影像，也不操作任何公园设备。

六点零七分，视频组发来交接条：“东园芦苇塘，甲乙两台没有按时换画面。”领班把自己的通知给你看：“我只收到一台，通知里还把这台的编号写在了公共字段里。”两张条子上的时间只差一点，都是同一套告警系统打出来的。你刚入职，会不会顺口来一句“那另一台已经修好了吧”？

先把笔放下，回答我一个问题。假如印给领班的小纸条最多只能打一个名字，有没有可能两台仍然都有问题？当然有。那请问，凭什么知道是纸太短，不是另一台恢复了，也不是你们盯着两条不同的通知规则？**请把解释变成能复查的证据。** 到了这一步，才轮到 Alertmanager 上课。

今天要认清它的工作：别人已经根据数据判断出了哪些现象值得报告，Alertmanager 接过这些报告，决定交给谁、哪些放在一起、什么时候送、哪些先不打扰人。它像值班室的分件员。这个比喻有边界，分件员不去塘边检查镜头，也不会自动知道两件事有没有因果关系。系统能根据你写下的条件把它们联系起来，但规则写错时，它同样会非常认真地照错规矩办事。

这节课分三次练。第一次拿纸条算目的地，再让官方工具批改，不需要开服务。第二次开一家不出自己电脑的小值班室，在真实程序里看两份回调、混合恢复、自动压制、人工静默和一次收件失败。第三次给这家小店添一张工单账，处理迟到、重复、截断和无法核实的消息，再去白板前答问题。哪怕今天只有纸和笔，你也可以先把第一组题做完。

### 四个名词，四类完全不同的数字

从同桌那里借两张白纸。一张标甲，一张标乙。每张纸上面分别写园区、塘名、故障种类、紧急程度和摄像头代号。下面留两行空白，用来写“画面已落后多少秒”和“下一步请查中继盒”。先别管英文，把两张的上半部并排看看：只有摄像头代号不同。

纸条代表一条告警。上面用来区别身份的一组名字和值，称作标签；下面供人解释和处置的文字，称作注解。两张纸代表两条不同身份的告警。现在让甲的落后秒数由一百变成一百一十。你只需要改纸条下面的说明，不需要再领一张纸。若把秒数写到上面，系统却可能认为一百秒的甲和一百一十秒的甲是两个身份。高峰时，纸条会以你从未预料的速度多起来。

把两张装进同一个信封，封面只写“东园、芦苇塘、画面迟到”。这叫分组。一只信封能装两张纸，两张的身份仍然存在。把信封分别递给视频值班室和领班办公室，称作通知投递。最后，现场员查到两部摄像头共用的中继盒正在重启，在处置系统里只开一张维修单，称作业务关联。这最后一步需要额外证据，不是把纸条装进同一只信封就能自动完成。

现在我问：“一共有几个问题？”合格的回答要先反问数的是什么。看原始身份，是两条告警；单看视频值班室的这一批，是一组；这轮领班和视频组各有一次成功投递，按收件记录算两次；假设现场证实归于同一原因，才可以记一次事故。若一封信第一次被退回，重送后才签收，请把尝试次数改成三，成功次数仍然是二。修改哪个数，取决于事情发生在哪一层。

这里的纸信比喻还有一处必须修正。真实的系统先按路由找到要进入的分支，再按各个分支的约定分组。我们画一只信封再复制，只是因为这两位此刻恰好用了同样的分组字段。若领班只按园区归并，而视频班按园区、塘名和设备类别归并，各自要装几封应重新计算。没有一个“全局信封总数”能推算所有人收到的消息。

### 负责通知的人也有自己的路口

把门口的分件规则读给同桌听，不准省略最后一句。根节点是登记台，设一个默认接收器叫复核岗。它下面按顺序有两条路。第一条路只看是否紧急，紧急就给领班留一份，**仍然继续检查下一条路**。第二条路要求园区是约定好的东园或西园，塘名不能为空；进了这条路，先默认归巡护员，再到里面看看故障种类。中继中断交通信组，画面迟到交视频组，其他情况交巡护员。若根下面一条路都没接住，才由复核岗处理。

接收器是配置过的一组收件办法，不是用户登录账号。本课五个班各有一个教学收件口，只在课堂程序里打印。真实值班室可能同时使用值班系统、短信和团队消息，接收器可以配置多个动作。路由匹配到它，表示该往哪里尝试发送，尚未证明某个具体人收到了消息。

先读第一张卡：东园芦苇塘，画面迟到，紧急。第一路接到交领班，继续走。第二路也满足，进内部看，画面迟到交视频组。巡护员是内部的默认接收者，不是所有内部事件都要通知他。外层复核岗更不会自动收到。至此预期领班、视频组两处。

第二张卡：东园，塘名漏填，画面迟到，普通。第一路未匹配，第二路因为没填塘名也不匹配，回到登记台，交复核岗。现在把普通改成紧急。给自己五秒，先写答案。

答案是**只有领班**。第一路已经接住，虽然愿意继续看，第二路却没接手。这不等于“从头到尾没人接”，所以根节点不会替你补一份给复核岗。这里有一道真实的制度漏洞：如果公司的意思是“所有漏填必须给复核岗，紧急再抄送领班”，现有规则就不合格，哪怕它严格照配置办事。先把这个反例记下，毕业时请你在不改变正常路线的前提下修它。

另一个常见误区是把默认接收器当成投递失败后的备用电话。假如正常的画面故障命中视频组，但视频组电话占线，它不会因为一个目标无法接收就重新从根开始寻找下一条未匹配的路。你得分开设计“谁应处理”“暂时送不进怎么办”“最后谁来接管”。把默认地址填好，只解决了第一件事里的一部分。

### 先看官方说明的哪几页

打开[配置手册](https://prometheus.io/docs/alerting/latest/configuration/)，第一遍只认 `route` 这条路和 `receiver` 那个收件口。看到 `matchers` 就想起门口谁能进去的条件，看到 `continue` 就问命中后还要不要看后面的同级分支。第二遍到 `inhibit_rules` 看抑制规则，问另一种正在发生的故障为什么能让这条消息先不发。第三遍再看 `webhook_config`，这里是接收器选择用网页请求把内容主动递交给另一个程序的方法。

[通知模板数据](https://prometheus.io/docs/alerting/latest/notifications/)回答“信封里哪些是共享的，哪些必须逐张打开”；[高可用说明](https://prometheus.io/docs/alerting/latest/high_availability/)回答“两个值班室怎样协调，什么时候仍会递来两份”。需要看具体查询结果和静默字段时，打开与本课固定版本对应的[第二版接口定义](https://github.com/prometheus/alertmanager/blob/v0.35.1/api/v2/openapi.yaml)，搜索 `silencedBy` 或 `inhibitedBy`。前者列出命中的人工静默标识，后者指向起抑制作用的源告警。只看到“没有发”并不能区分这两种原因。

请把桌上的材料分成三摞：静态配置，决定遇到什么要怎么做；当前状态，告诉你此刻有哪些告警、正在等什么、哪些被挡住；历史证据，证明哪一次通知何时真正交到了某个接收端。初学最容易拿前一摞替后一摞作证。接下来每完成一次练习，就问自己新添的证据该放到哪一摞。

## 基础实验：先把值班室搬进一份文件

### 第一次上机，确认手里有两件工具

先准备一台允许运行官方课堂程序的个人电脑，下面用常见六十四位 Windows 练习。选择只有自己能操作的本地练习目录，留至少五百兆字节可用空间，不在已有告警服务目录、公司同步盘或生产服务器上做。开头几节不启服务，之后需要本机回环通信，不出这台机器。既没有消息发往真实接收人，也不需要任何账号。若本机不允许开临时服务，只做命令行和纸笔部分，把未跑环节写在报告里。

在文件管理器里新建一个之前不存在的文件夹，例如 `reed-class`，进入它，打开“显示文件扩展名”，在空白处右击选在终端中打开，确认用的是 PowerShell。命令都是一行一条，运行下一行前先看上一行的结果。先核对当前位置和隐藏项目：

```powershell
Get-Location
Get-ChildItem -Force
```

应当是你刚建的空目录。在[官方下载页](https://prometheus.io/download/#alertmanager)或[零点三十五点一发行页](https://github.com/prometheus/alertmanager/releases/tag/v0.35.1)选择 `alertmanager-0.35.1.windows-amd64.zip`，放在这里。它是这节课用来固定观察条件的版本，不要求正在运转的系统换版本。`amd64` 是这一类处理器架构的名字，不要求特定品牌。其他架构或系统请选相应的官方包，不确定先核对系统信息。这次需要的是 Alertmanager 的包，不是 Prometheus 服务器的包。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\alertmanager-0.35.1.windows-amd64.zip | Format-List
```

这行命令根据下载到的全部字节算一串固定长度的指纹。`-LiteralPath` 指定手里这个文件，竖线把结果交给后一步完整列出。和对应版本、对应平台的官方校验值逐位核对。上面这个指定压缩包的指纹如下，大小写不影响比对；若不一致先停下检查来源和文件是否完整，其他系统的压缩包有不同的值。

```text
89deab50f465f3d7eb79f392d87493ac1972c6ffdefe617c0699458af933cfcf
```

```powershell
Expand-Archive -LiteralPath .\alertmanager-0.35.1.windows-amd64.zip -DestinationPath tools
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe --version
.\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe --version
```

第一行解压到一个全新的 `tools` 目录，后两行只查两件程序的版本。`amtool` 是检查和查询用的工具，本身不常驻收件；`alertmanager` 才是实际接收、组织、发送的服务程序。两者应同时显示 `0.35.1`。路径开头的点表示从屏幕显示的当前目录往下找。请不要切进工具包里，练习文件都与 `tools` 目录并排，保持你拿到的程序包原样。

Linux 或 macOS 的同学在自己的全新目录按平台核对压缩包、解压，后文把这两段可执行程序路径分别换成自己解压得到的 `./目录名/amtool`、`./目录名/alertmanager`。不要把 Windows 的扩展名带过去。`--version` 没有打开监听，出现找不到程序先检查当前目录、解压层级和文件名。如果系统不允许运行，保留错误请求管理员确认，不通过关闭保护来做练习。

### 按纸上的两扇门逐层落笔

在练习目录里新建 `hide.yml`，`hide` 这里指观鸟用的隐蔽观察屋。它是一份 YAML 配置，也就是用空格缩进表达上下级、用短横列出多个同类项目的纯文本。请按 `UTF-8` 编码保存，不能用制表符对齐。这份文件接下来只作离线校验和课堂脚本的固定输入，**不要直接用它启动服务**。里面的端口是供脚本替换的占位号码，不能假定电脑上的那个号码没有别人使用。

```yaml
route:
  receiver: check
  group_by: [park, pond, alertname]
  group_wait: 3s
  group_interval: 4s
  repeat_interval: 2m
  routes:
    - receiver: lead
      matchers:
        - 'priority="now"'
      continue: true
    - receiver: ranger
      matchers:
        - 'park=~"east|west"'
        - 'pond=~".+"'
      routes:
        - receiver: link
          matchers:
            - 'alertname="RelayDown"'
        - receiver: video
          matchers:
            - 'alertname="CameraLate"'

inhibit_rules:
  - source_matchers:
      - 'alertname="RelayDown"'
      - 'park=~"east|west"'
      - 'pond=~".+"'
    target_matchers:
      - 'alertname="CameraLate"'
      - 'park=~"east|west"'
      - 'pond=~".+"'
    equal: [park, pond]

receivers:
  - name: check
    webhook_configs:
      - url: http://127.0.0.1:18080/check
        send_resolved: true
  - name: lead
    webhook_configs:
      - url: http://127.0.0.1:18080/lead
        send_resolved: true
        max_alerts: 1
  - name: ranger
    webhook_configs:
      - url: http://127.0.0.1:18080/ranger
        send_resolved: true
  - name: link
    webhook_configs:
      - url: http://127.0.0.1:18080/link
        send_resolved: true
  - name: video
    webhook_configs:
      - url: http://127.0.0.1:18080/video
        send_resolved: true
```

先沿缩进读，不要按英文熟悉程度跳着读。最左边与 `route` 同级的还有 `inhibit_rules` 和 `receivers`，共三大部分。路由决定谁有资格收到，抑制规则检查是否有相关的上游告警，接收器名单把每个岗位名字翻译成具体交付地址。这三个部分容易被误读为一段从上往下逐行执行的程序；其实服务先解析整份配置，再按运行时收到的内容和当时状态决定下一步。把接收器列表中的两项交换位置，与交换两条同级路由，不是一个效果。

对着第一行 `receiver: check`，请把 `check` 写到纸上的复核岗。`group_by` 表示信封外面要比对的字段，当前是一组园区 `park`、塘名 `pond`、告警名 `alertname`。这里没写摄像头代号 `cam`，所以同一塘的两台摄像头有机会装在一起。不是说 `cam` 从告警标签里被删掉了，它仍然帮助每张纸保留自己的身份。

`group_wait: 3s` 让新组在首次发送前等一小段，给前后脚进屋的告警留个座。`group_interval: 4s` 是之后这个组检查变化的节奏，`repeat_interval: 2m` 是没有新变化的情况下隔多久考虑提醒。`s` 是秒，`m` 是分钟。这里缩短时间是方便你坐在电脑前观察，不建议照抄课堂节奏去烦真实值班员。下层节点没另写这些参数，就沿用这里的安排。

第一条横线下的 `lead` 是领班，`priority` 是紧急程度。看 `'priority="now"'` 的两层引号：外层单引号让配置解析器把整行当成一段文字，内层双引号指定条件里的值。`now` 表示马上处理，普通的我们写 `watch`，意思是留意。优先级的名字和两种取值是本课约定，不是程序内置的等级字典。只有值正好符合拼写，才会进入这条分支。

最容易错的位置在 `continue: true` 的缩进。它和 `receiver: lead` 同级，指的是**第一条路命中以后**，还继续检查根下面接着的兄弟。它不要求后面一定有人接，也不会递归地把每一层都改成“全部匹配”。把它挪到最后一路，好比走到队尾才宣布可以继续，前面已经停下的人还是走不到这里。根本身要能接住所有输入，不在根上写限制条件来模拟默认门卫。

第二路 `ranger` 是巡护员。这里同时写了两行匹配器，要求两行都成立。`=~` 表示按正则表达式，也就是一种描述文字形状的规则来匹配。`east|west` 表示东园或西园，两边选择一个，按这里的完整匹配语义，`East` 的大写和 `east-side` 的后缀都不能直接冒充 `east`。`.+` 要求至少有一个可匹配字符。它能挡住缺失和空串，但不能自动辨认只是空格或同事把塘名拼错。要守住真实范围，仍要核对受控地点表。

进到巡护员门里还有两条支路。`RelayDown` 表示中继不可用，分给 `link` 通信组；`CameraLate` 表示画面迟到，分给 `video` 视频组。名字 `BatteryLow` 若代表电量低，当前没有专属内层分支，只要入口地点合格，就交给巡护员。注意这里不是遇见不认识的名字就一律送最外层复核，最近的、已经匹配到的这一层有自己的接收器。

最后看五个 `webhook_configs`。`webhook` 是事件发生时主动向接收程序递交一份数据的方式，`url` 写接收地址，斜杠后面分不同岗位。`send_resolved: true` 表示这个渠道愿意发送恢复信息，不能理解成“任何一次恢复都马上单独来一封”。领班还有个 `max_alerts: 1`，它限制这类回调正文装几张纸，不替视频组限制总数。现在你知道开头那张可疑小纸条可能是怎样印出来的了。

### 三次检查，三件不同的证据

先让工具检查整份配置能否被读取，不访问这些收件地址。

```powershell
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe check-config hide.yml
$LASTEXITCODE
```

预期有 `SUCCESS`，列出一条抑制规则、五个接收器、零个额外模板。`$LASTEXITCODE` 读出刚才那个外部程序的退出码，此时应为零。没有额外模板并不妨碍默认回调。若输出提示重复的接收器名，先看五个名字是否确实不同；若说找不到接收器，拿每条 `receiver` 的值去下面的 `name` 逐字对照；若说不可识别字段，优先查版本、大小写和缩进位置。只看到 `SUCCESS` 还远远不够，地址后面根本不需要真有人接电话，这一步也会成功。

第二次让工具按指定标签走树。请先把自己画好的领班、视频组答案放在旁边。地址和现场运行状态都不参与，这一次只问这份文件。

```powershell
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe config routes test --config.file=hide.yml --tree park=east pond=reed alertname=CameraLate priority=now
```

`config routes test` 是测试配置中的路由，`--config.file` 明确选择本地这份文件，`--tree` 要求把经过的分支画出来。后面是这次拿去测试的普通标签对；`reed` 表示芦苇塘。不要把配置里的匹配运算符照搬到这里，今天交的是一份具体标签，不是再拟一份筛选条件。预期末尾出现 `lead,video`。树中第一条枝直接到领班，另一条先确认园区和塘名，再到视频组。没带 `cam` 也能走路线，因为这几道门没有拿编号作条件。这不说明真实事件可以省掉编号，两台若除此之外标签完全一致，就可能被当成同一个身份。

第三次，请让机器也知道你期待的答案。把预期接收器写在同一个参数中，中间用英文逗号，按本课输出次序排列。不要把同一个参数名重复写两遍。

```powershell
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe config routes test --config.file=hide.yml --verify.receivers=lead,video park=east pond=reed alertname=CameraLate priority=now
$LASTEXITCODE
```

依旧打印 `lead,video`，再给出退出码零。前两次检查都没问过“应该给谁”，只有这一次把要求和实际结果放在了一起。你可以故意把预期改成 `lead` 再试，留意即使屏幕输出里有这个词，退出码也不应该再判对。实际多投给了一个人，同样是分件错误。把命令改回原样，再取得零才往下走。

### 故障实验一：把继续往下看的命令抹去

假设有同事修改配置，只把第一路的 `true` 改成 `false`。请你暂时代替工具答卷。“中继不可用，西园芦苇塘，紧急”和“中继不可用，西园芦苇塘，普通”，哪一张受影响？后者根本不匹配第一路，不存在命中后是否继续的问题。前者的通信组会少收到一份。若值班员只挑普通的事件试发，可能会高高兴兴宣布修改成功。

我们把练习交给一个短程序，这样今后改门牌时还能重考。接下来用 Python，一种可以保存几行操作、让电脑逐条替你执行的编程语言。不会编程也可以从此处起步，第一次先不改代码，按文件名抄进纯文本，每回只执行紧跟它的命令，拿屏幕输出对照；看不懂变量和函数再回到 [Python 课](../foundation/python.md)练习。以下以已有的 Python 三点十二为准，使用它随附的标准库，不需要另外下载扩展包。

```powershell
py -3.12 --version
```

预期看到以 `Python 3.12` 开头的版本号。`py` 是 Windows 上的启动器，`-3.12` 选定版本。若电脑没有这套环境，先按[官方安装说明](https://docs.python.org/zh-cn/3.12/using/windows.html)准备，安装需符合本机管理要求。其他系统可以用已经核对过版本的 `python3.12` 替换命令开头的 `py -3.12`。后面的 `-B` 表示不另写导入缓存，`-X utf8` 指定这次使用统一的文字编码。保持当前文件夹不变，不能把自己的脚本叫 `json.py`、`http.py` 或 `socket.py`，否则可能把工具本来要读的同名库挡住。

新建 `test_routes.py`，下面七张卡从左往右分别是园区、塘名、告警名、优先级、预期接收人。空的塘名在这个程序里表示**不提交这个标签**。请特别留意第五、六、七张，这是有意构造的反例，不是手误。

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import sys

tool = Path(sys.argv[1]).resolve(strict=True)
cases = [
    ("east", "reed", "CameraLate", "now", "lead,video"),
    ("west", "reed", "CameraLate", "watch", "video"),
    ("west", "reed", "RelayDown", "now", "lead,link"),
    ("west", "hill", "BatteryLow", "watch", "ranger"),
    ("east", "", "CameraLate", "watch", "check"),
    ("east", "", "CameraLate", "now", "lead"),
    ("East", "reed", "CameraLate", "watch", "check")
]

def test(path, broken=False):
    for park, pond, name, level, result in cases:
        opts = [f"park={park}", f"alertname={name}", f"priority={level}"]
        if pond:
            opts.append(f"pond={pond}")
        cmd = [str(tool), "config", "routes", "test", "--config.file=" + str(path),
               "--verify.receivers=" + result, *opts]
        p = run(cmd, capture_output=True, text=True, timeout=10)
        print(*opts, "->", p.stdout.strip(), p.returncode)
        if broken and result == "lead,video":
            if p.returncode != 1 or p.stdout.splitlines()[:1] != ["lead"]:
                raise RuntimeError((p.stdout, p.stderr))
            return
        if p.returncode:
            raise ValueError((result, p.stderr))

test(Path("hide.yml"))
with TemporaryDirectory(dir=".") as work:
    copy = Path(work, "wrong.yml")
    original = Path("hide.yml").read_text(encoding="utf-8-sig")
    copy.write_text(original.replace("continue: true", "continue: false"), encoding="utf-8")
    run([str(tool), "check-config", str(copy)], check=True, timeout=10)
    test(copy, broken=True)
    print("change caught")
test(Path("hide.yml"))
```

```powershell
py -3.12 -B -X utf8 test_routes.py .\tools\alertmanager-0.35.1.windows-amd64\amtool.exe
$LASTEXITCODE
```

第一轮七行的最后一列都该是零，分别得到领班加视频、视频、领班加通信、巡护、复核、领班、复核。中间能看到一次文件检查成功，却在第一张卡就只剩 `lead`，出现预期不符的提示和非零退出码一。随后应有 `change caught`，意思是抓到了改动造成的错误。最后重跑原文件七张全部正常，整个练习的退出码是零。这里**副本上的一次失败**恰恰是练习整体合格的必要条件。

带你读一次程序。`tool` 存的是你在命令后面交给程序的那个工具的完整路径。`test` 是一份可以反复调用的批改步骤。它把每张卡的条件拼成一条参数列表，交给 `run` 启动工具，读回打印的实际接收器和返回码。`timeout=10` 表示单道检查不允许无限等待。工具若根本没运行起来，不能当作抓住了错误，所以坏卷还要求第一行确实只印了领班，并且得到指定的返回码。

`TemporaryDirectory` 给坏卷安排了临时抽屉，程序离开那段缩进时就收掉。`replace` 只改读到内存里的文字，再写作 `wrong.yml`，没有去打开原件改字。`check=True` 要求这个副本仍能通过格式和配置检查。若你抄漏了第一条继续匹配的配置，正常卷可能第一题就失败；若第一轮都过、坏卷反而报错，查是否换了版本，或是把原文的冒号后空格改了，让替换找不到目标。回到第三次手工检查，先在同一个终端确认工具、位置和标签拼写，再把七张卡一起跑完。

最后请把第五和第六张圈出来。今天的答案记录了**现有行为**，并没有替负责人批准它为**期望制度**。需求改为“所有地点不合格都要复核”后，答案也要变。一个永远把旧输出当标准的测试，反而会拦住正确修复。毕业时我们会同时改制度、改配置、交新旧两份试卷，并保留一项旧卷为什么不再合格的解释。

## 开一家只有自己听得到的收件室

### 两个程序为什么要开两扇门

现在静态试卷答对了，我还想知道领班真的拿到了什么。先把纸翻到背面，画两个小房间：左边是真正的 Alertmanager，右边是我们写的小前台。你扮演报告员，向左边的门投两张告警；左边按规则装信封，过几秒主动向右边的门递交；右边接收、记下来，再回答“收到”或“这次暂时收不了”。两次提交的方向、内容以及回复的意义都不同。

所谓端口，可以先当作同一台电脑上的窗口编号。`127.0.0.1` 是指向当前机器自己的回环地址。本课让系统临时挑选两个窗口，左边的窗口还会带一个随机路径前缀，尽量减少误连别的程序的机会。回环并不等于所有本机进程都可信，不在多人共用、运行真实监控或存有敏感接收配置的机器做。只用下文的虚构名称和固定文件，不要把单位的通知地址换进来试。

这里的 HTTP，即超文本传输协议，是两个程序约定如何问答的一种办法。`GET` 用来索取当前信息，`POST` 向指定入口提交内容，`DELETE` 在后面的专用练习里只用于让自己刚建的那一条静默失效。每次都要看对方的回答。数字二百表示这一次请求在该接口得到了成功答复；五百零三表示临时不可用。你对左边投递成功，不代表右边已经作出了任何回答。记住方向，后面才有可能分清“报告没进来”和“通知没出去”。

为了不让每次练习都重复开门、选号码、等程序启动、关门，我们把这些事放进一个文件 `camp.py`。接下来四段按顺序写到**同一个文件**，段与段之间空两行，行首原有的空格保留，不用单独运行这个文件。后面的每次小实验只借用它一次，结束就收摊。你第一次读，先试着圈出“收到了什么、从哪里能拿到、如何停下来”，第二次再追每个语句。

### 第一段：通知抵达，先记一次接触

```python
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
import hashlib
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from pathlib import Path
from queue import Queue, Empty
import secrets
import socket
import subprocess
from tempfile import TemporaryDirectory
from threading import Thread
from time import monotonic, sleep
import urllib.request as http

PIN = "d39d3a4617dd23ee3cbff4d4d1e62b8bbb5d2827790dfc97a9b4d2146a12769b"

class Desk(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        self.connection.settimeout(3)
        n = int(self.headers.get("Content-Length", "0"))
        if not 1 <= n <= 65536:
            self.send_error(413)
            return
        msg = json.loads(self.rfile.read(n))
        if self.path != "/" + msg["receiver"]:
            self.send_error(400)
            return
        code = 200
        if self.server.reject_once:
            self.server.reject_once = False
            code = 503
        self.server.inbox.put((monotonic(), code, msg))
        self.send_response(code)
        self.end_headers()
```

`import` 是把要用的工具拿上工作台。暂时只认 `Desk`、`do_POST` 和 `inbox`。第一项给小前台起名，第二项规定收到一次提交该怎么办，第三项是我们留给自己观察的一列来信。每一件来信记下读到的时间、准备返回的数字，以及通知的全部教学数据。`put` 表示把它放进队列；稍后另一个人在队列这一头把它取出来。这样即使领班和视频组两封到达得很近，也不会用后一封简单盖掉前一封。

`Content-Length` 是这份输入声称要交多少字节。本前台只收长度明确、从一个到六万五千五百三十六个字节的课堂样本，超过范围或没报长度就退回四百一十三。`json.loads` 把按 JSON 格式写下的嵌套数据还原成程序可以按名称查找的字段。我们核对路径和 `receiver`：说是领班的内容就该交到 `/lead`。若对不上，退回四百。这是练习的自检，不是对外开放的鉴权程序。

`reject_once` 是“故意退一回”的开关。开着时，只把第一次通过前面检查的收件答复改成五百零三，立刻关掉开关。现在请猜，如果同一封信被再送一次，你能看到几条接触记录？先写两条。一条表示确实读到了，但准备退回；另一条表示又读到并准备接受。还要提醒你，写入队列发生在答复发出之前，所以单独一条打印也不能证明对方已收到答复，更不是已经通知到人。这里记录时间用 `monotonic`，即只用来比较间隔的单调钟，不能把它直接当作墙上几点几分。

### 第二段：提问与等待都要能结束

```python
class NoRedirect(http.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused")

client = http.build_opener(http.ProxyHandler({}), NoRedirect())

def exchange(base, route, body=None, method="GET"):
    raw = json.dumps(body).encode() if body is not None else None
    req = http.Request(base + route, data=raw, method=method,
                       headers={"Content-Type": "application/json"})
    with client.open(req, timeout=3) as resp:
        return resp.read()

def wait_for(read, seconds=9):
    end = monotonic() + seconds
    while monotonic() < end:
        found = read()
        if found:
            return found
        sleep(0.15)
    raise TimeoutError("no expected evidence")
```

`exchange` 接受一扇基础门、具体办事路径、可选内容和动作。把两段地址合起来，申请时标明正文是 JSON，把对方回答的字节读回来。这个课堂客户不用系统代理，也不接受跳转到另一个地址。`timeout=3` 让底层网络操作有超时限制，不代表整场实验必须在三秒内结束。错误会原样向外报告，不会被转换成一张看似没有问题的空表。

`wait_for` 接收一段检查工作。例如，想要等前台系统准备好，传给它的是“查一次是否已就绪”的动作，而不是刚开机那一刻的一次结果。没等到就稍停约十分之一秒再查，超过所给期限还没等到则报错。一次内部查询也可能花时间，所以这个期限不是能强行中断一切的精密闹钟。比起随意等五秒后假设准备好了，主动看就绪状态能分清启动慢和根本启动不起来。

### 第三段：告诉左边谁出事，去右边核对谁来过

```python
def now(offset=0):
    return (datetime.now(timezone.utc) + timedelta(seconds=offset)).isoformat()

def bird(cam, park="east", name="CameraLate", priority="watch"):
    fields = dict(alertname=name, cam=cam, park=park, pond="reed", priority=priority)
    return {"labels": fields, "annotations": {"summary": "test " + cam},
            "startsAt": now(), "endsAt": now(180)}

def submit(base, *rows):
    exchange(base, "/api/v2/alerts", list(rows), "POST")

def finish(base, *rows):
    submit(base, *[dict(row, endsAt=now()) for row in rows])

def receive(desk, timeout=12):
    try:
        t, code, msg = desk.inbox.get(timeout=timeout)
    except Empty:
        raise TimeoutError("no callback") from None
    details = sorted((a["labels"]["cam"], a["status"]) for a in msg["alerts"])
    print(code, msg["receiver"], msg["status"], details, msg["truncatedAlerts"])
    return t, code, msg

def ensure(ok, reason):
    if not ok:
        raise ValueError(reason)
```

`now` 生成带时区的时间，使用协调世界时，便于两边对表；括号里是相对现在偏移的秒数。`bird` 制作一张新报告，默认写东园、画面迟到、普通。纸条上半部对应 `labels`，下半部对应 `annotations`。`summary` 是简短说明，给每台附上不同文字。`startsAt` 记这次现象从什么时候开始，`endsAt` 暂且写到三分钟以后。这里的未来时间很容易误解，它没有预言三分钟后设备一定会修好，只是明确告诉接收方“本次声明暂时有效到这里”。到时仍有问题，报告方需要按协议续报。

`submit` 把一张或多张报告放进一个列表，提交到 `/api/v2/alerts`。`api` 指这里给程序调用的接口，`v2` 指第二版，`alerts` 指一批告警。`finish` 重新提交相同的标签，保留这次的开始时间，只把结束时间改到现在，模拟原报告者明确发来的恢复。这样新旧身份可对照。你若重新生成一张忘记紧急程度的新卡，会发现本来想关闭的卡可能还在。那时先比对标签全集，不要反复点恢复。

你平时不需要替 Prometheus 手写这些包，它本来会负责报告和刷新。这里扮演报告端，是为了只改变一个事实，再观察通知会不会跟着变。我们没有验证真实采集、告警规则持续时间和上游重启续报等行为。人工上报也不能替代持续刷新。若在实验中间打了很长时间电话，三分钟到期后看见恢复，重新从头启动该脚本，别把到期误判为自己刚才那一行操作的效果。

`receive` 向右边收件处要一条历史接触记录，默认最多等十二秒。它把成员按“代号、状态”整理后打印，便于你用眼睛比对；排序发生在打印时，不能据此判断服务器究竟优先取谁。`truncatedAlerts` 是这封里省去的告警数量。最后一个小工具 `ensure` 专门替我们核对条件，不满足就停在问题附近，报出简短理由。这比只打印一长串数据、每回都靠记忆判断稳妥。

### 第四段：租一次房间，用完即还

```python
@contextmanager
def camp(binary, reject_once=False):
    program = Path(binary).resolve(strict=True)
    source = Path("hide.yml").read_text(encoding="utf-8-sig").strip()
    ensure(hashlib.sha256(source.encode()).hexdigest() == PIN, "check hide.yml")
    with TemporaryDirectory(dir=".") as folder:
        with HTTPServer(("127.0.0.1", 0), Desk) as desk:
            desk.inbox = Queue()
            desk.reject_once = reject_once
            config = source.replace(":18080/", f":{desk.server_port}/")
            Path(folder, "class.yml").write_text(config, encoding="utf-8")
            with socket.socket() as pick:
                pick.bind(("127.0.0.1", 0))
                address = f"127.0.0.1:{pick.getsockname()[1]}"
            prefix = "/class-" + secrets.token_hex(12)
            base = "http://" + address + prefix
            cmd = [str(program), "--web.listen-address=" + address,
                   "--web.route-prefix=" + prefix, "--cluster.listen-address=",
                   "--config.file=class.yml", "--storage.path=state"]
            runner = Thread(target=desk.serve_forever, daemon=True)
            runner.start()
            try:
                proc = subprocess.Popen(cmd, cwd=folder,
                    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
                try:
                    def check():
                        ensure(proc.poll() is None, "server stopped")
                        try:
                            exchange(base, "/-/ready")
                        except OSError:
                            return False
                        return True
                    wait_for(check, 15)
                    yield base, desk
                finally:
                    if proc.poll() is None:
                        proc.terminate()
                        proc.wait(timeout=10)
                    print("child stopped")
            finally:
                desk.shutdown()
                runner.join()
    print("room closed")
```

请用手指沿着 `with` 读。先核对将要运行的程序路径，再读取 `hide.yml`，统一读取时的换行，去掉全文首尾空白，按照指定编码算指纹，必须等于第一段的 `PIN` 才走下一步。它和下载包的校验值不是一回事：这次比对的是本课那份文本，用来防止误把别的配置交给练习程序。若遇到 `check hide.yml`，先用刚才给出的整份配置另存为约定文件名，确认内部空行、空格与大小写，勿改校验常量来放行其他配置。能通过不表示程序包一定可靠，包的来源和版本仍须在前面单独核实。

接着租一间临时目录。右边前台先在回环地址打开，窗口号填零是请系统分配可用号码。程序用实际号码替换文件里的全部 `:18080/` 占位，再把结果写入临时房间的 `class.yml`。左边也先借用系统挑一个空闲号码，再释放给即将启动的程序。释放与正式占用之间存在短暂空档，别的进程有可能抢占；因此我们还加随机入口并观察子进程是否在运行。若提示地址占用，结束本次后重跑，不去找别人的进程腾位置。

`--web.listen-address` 指定左侧监听的地址和窗口；`--web.route-prefix` 给办事路径加本次独有的前缀；`--cluster.listen-address=` 在这个单机实验里明确关掉节点之间的集群通信；`--config.file` 和 `--storage.path` 指定新配置及这一次独立的状态目录。`cwd=folder` 是告诉子程序只在刚才的临时房间里寻找这些相对路径。不要去掉限制，尤其不要觉得指定了网页入口就自然限制了所有旁路通信。

`runner` 让右边前台独立工作，`Popen` 启动左边这一个课堂程序，`check` 检查子程序仍在并访问 `/-/ready` 就绪入口。就绪意味着可以开始本次问答，不能拿它给所有收件出口做健康证明。到 `yield` 处，把两扇门交给具体实验；从实验返回时，`finally` 负责只停止自己启动的那个子程序，再通知前台结束，收回临时目录。Windows 上这样终止可直接结束进程，适用于可丢弃的课堂数据，不能照此处理需要排空请求、保全状态的生产实例。

四段合到一起先保存。若稍后碰到 `IndentationError`，先看缩进，尤其最后一段的两层 `try` 和 `finally`。若看到 `ModuleNotFoundError` 指向 `camp`，检查文件是否放在同一个目录，是否不小心保存成了 `camp.py.txt`。后面正常收工要看到 `child stopped` 和 `room closed`；异常时可能只有前一句和错误堆栈，甚至还没起服务就报错。不要靠强关终端结束，有意中断按一次键盘控制键加字母 C，等回收过程结束。若系统异常导致无法确认停机，先核对本次练习启动的程序路径、进程和命令行，再由有权的人处理，不能按同名程序一刀切。

## 把发出的两份信并排拆开

### 第一轮：缩短了一张，为什么“共同”反而变多了

终于可以向真实程序投第一张卡了。保存下文为 `mix.py`，与 `camp.py`、`hide.yml` 同层。先遮住运行结果，写出你的预测。左右两扇门各有几次提交？领班的回执里会不会有某一台的代号？视频组的公共标签里会不会写上两台代号的列表？

```python
from camp import camp, bird, submit, finish, receive, ensure
import sys

with camp(sys.argv[1]) as (base, desk):
    a, b = bird("A", priority="now"), bird("B", priority="now")
    submit(base, a, b)
    first = [receive(desk)[2] for _ in range(2)]
    by = {msg["receiver"]: msg for msg in first}
    ensure(set(by) == {"lead", "video"}, "wrong destinations")
    lead, video = by["lead"], by["video"]
    ensure(len(lead["alerts"]) == 1 and lead["truncatedAlerts"] == 1, "cap")
    ensure(len(video["alerts"]) == 2 and video["truncatedAlerts"] == 0, "full")
    ensure("cam" not in video["commonLabels"], "cam unexpectedly common")
    ensure("summary" not in video["commonAnnotations"], "summary common")
    ensure(len({a["fingerprint"] for a in video["alerts"]}) == 2, "identities")
    print("group", sorted(video["groupLabels"]))
    print("lead keys", sorted(lead["commonLabels"]))
```

```powershell
py -3.12 -B -X utf8 mix.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
$LASTEXITCODE
```

注意最后是服务程序，不再是检查工具。看第一行 `from camp import`，是从一起保存的文件里取来几个现成动作。`a, b` 分别装两份紧急报告，两个纸条编号写 `A` 和 `B`。`submit` 只调用一次，两张一起交到左门。`receive` 取回的是“时间、准备回答的数字、通知正文”三件东西，方括号里的 `2` 表示从零数起的第三件。连续取两次后，以岗位名作索引，先取出领班和视频两份，再开始比较。哪封先到不参与评分。

一次实际记录如下。头两行的次序可以对换，第一行里出现的也可能是另一台，关键是两行都到齐，成员数、被省略数、字段名自洽。正常几秒后结束，最后在终端查看退出码零。

```text
200 lead firing [('A', 'firing')] 1
200 video firing [('A', 'firing'), ('B', 'firing')] 0
group ['alertname', 'park', 'pond']
lead keys ['alertname', 'cam', 'park', 'pond', 'priority']
child stopped
room closed
```

把头两行按五块读：前台准备的回复码、收到的岗位、这封呈现的状态、名单内各自的状态、没写进名单的数量。`firing` 指当前仍在报警，`resolved` 指已恢复。两份都能找到同一台甲，视频那份还多了乙。领班行末的一，证明还有一条没放进这一封，不是拿它当作“本次告警总数为一”。在这个受控练习里，一条列出加一条省去，恰好与视频那边的两条互相印证。

现在回答预测题。一次报告请求，两次收件请求。两次收件走的是不同接收器，不能把它们解释成失败重发。领班那一份有设备编号；视频组的公共标签却不会列出两台的代号。要完整理解，必须把下面三个英文名字分开念。

`groupLabels` 是分组使用的那几项。告诉你信封上写的什么，这一次是园区、塘名和告警名；`commonLabels` 是正文里所有成员都具有而且值相同的标签。优先级虽然没拿来分组，但甲乙恰好都是紧急，所以也可以成为公共部分。反过来，编号既不是分组条件，也不相同，当然不在这两台的共同部分。一个字段有没有被当作分组依据，和碰巧在这封里是否相同，是两个判断。

`commonAnnotations` 对注解做相似的比较。两台的简短说明分别是 `test A`、`test B`，键名相同、值不同，所以公共说明里找不到 `summary`。若通知标题硬写成只显示公共说明，消息可能看上去一片空白，尽管每个成员都有说明。要逐台点名，打开 `alerts` 成员列表，沿着每一条自己的 `labels`、`annotations` 读取。`fingerprint` 是根据身份标签得出的指纹，脚本核对视频组有两个不同的指纹，用来辅助关联；不能把它当作保密口令，也不能把它当作跨系统业务事故的永久流水号。

最反常的是，为什么只有一台的领班通知，`commonLabels` 竟多了 `cam`？想象先请两个人各举一张相同的牌才算“共同”。现在屋里只留一个人，那么他举的每一张牌在这间屋里都是共同的。**这次先限制成员，再计算共同部分。** 在本课固定版本的[回调实现](https://github.com/prometheus/alertmanager/blob/v0.35.1/notify/webhook/webhook.go)里，沿着 `truncateAlerts` 先裁剪和 `GetTemplateData` 再组装数据这两处读，就能把观察和机制对上。不要据此猜所有产品、所有渠道都按同一顺序处理。

再做一道心算。领班临时把上限改为二，来了同位置三台，前两台的说明恰好都是“电源检查中”，第三台写“画面卡顿”。假定这封留下的是前两台。公共说明能写“电源检查中”吗？可以。能据此宣布第三台也在检查电源吗？仍然不能。你已能分清“这封里都这样”和“所有受影响对象都这样”。这是后面自动化处置要守的第一道边界。

### 第二轮：一张纸上写了恢复，另一张却还在响

把刚才的 `mix.py` 另存为 `subset.py`，在它的最后一行后追加下面这段，行首四个空格保留，仍在 `with` 里面。我们先从第一份真正收到的领班信里找出被印出来的那一台，再只让这台恢复，没有预先假定编号。第二轮同样收两份。

```python
    chosen = lead["alerts"][0]["labels"]["cam"]
    finish(base, a if chosen == "A" else b)
    again = [receive(desk)[2] for _ in range(2)]
    for msg in again:
        print("still firing:", [c["labels"]["cam"] for c in msg["alerts"] if c["status"] == "firing"])
```

```powershell
py -3.12 -B -X utf8 subset.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

这一次实际记录里，第一次领班看见甲，我们只让甲恢复。新添的几行如下。

```text
200 lead resolved [('A', 'resolved')] 1
200 video firing [('A', 'resolved'), ('B', 'firing')] 0
still firing: []
still firing: ['B']
```

`still firing` 是把眼前这封信里的成员逐个检查，列出仍在报警的编号。空方括号只表示本封没有列出仍在报警的成员。请把视线从第一行的 `resolved` 向右移，看到结尾还有一了吗？这就是整件事的陷阱。最终数据是按这封显示的成员构造的，若显示的恰好只有恢复的甲，连顶部状态也可能写成“已恢复”。而另一份保留了甲乙，顶部仍是“发生中”。这是实际可复现的一种结果，不是规定程序今后永远把恢复的成员放在前面。

如果你的本轮领班显示的是仍在报警的另一台，先看视频那行是不是“一台恢复，另一台仍在”。如果是，重复实验时记录这次保留了谁、两次进入短名单的是否同一台。不要更改真实服务器来强求某个顺序。你要复现的是**截短的消息没有资格证明全部成员状态**；短名单恰好给出和完整名单相同的顶部状态，也不能推翻这条结论。

回头回答开场交接题。最简短的正确口述是：“两处都按地点和故障种类分组，领班渠道只放一条。本次该渠道标了尚有一条未列，完整渠道能见两种身份，其中仍有一台异常。我会核对时刻、路由和来源，再按成员查状态，暂不关闭整塘工单。”比“估计是延迟”多说了哪几件事？一处明确的配置差异，一个直接观测的数字，一份交叉证据，一个当前不该做的动作。

### 第三轮：同一组发来三次，是不是去重失效

保存 `change.py`。这次只交普通告警，故意少开一个出口。请预测三件事：第一批成功后立刻原样重复，视频组是否马上再响；只恢复甲时，单看组的状态能否发现变化；最后乙恢复时，最后一封会不会重新列出这段历史里的每一张卡？

```python
from camp import camp, bird, submit, finish, receive, ensure, Empty
import sys

with camp(sys.argv[1]) as (base, desk):
    a, b = bird("A"), bird("B")
    submit(base, a, b)
    _, _, first = receive(desk)
    ensure(first["receiver"] == "video" and len(first["alerts"]) == 2, "check first")
    submit(base, a, b)
    try:
        desk.inbox.get(timeout=5)
    except Empty:
        print("no repeat observed for 5s")
    else:
        raise ValueError("unexpected repeat")
    finish(base, a)
    _, _, middle = receive(desk)
    ensure(middle["status"] == "firing", "expected mixed")
    states = {row["labels"]["cam"]: row["status"] for row in middle["alerts"]}
    ensure(states == {"A": "resolved", "B": "firing"}, "wrong members")
    ensure(first["groupKey"] == middle["groupKey"], "different groups")
    finish(base, b)
    _, _, last = receive(desk)
    ensure(last["status"] == "resolved", "B not closed")
    ensure("B" in [row["labels"]["cam"] for row in last["alerts"]], "missing B")
```

```powershell
py -3.12 -B -X utf8 change.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

请给这次练习多留一点时间。先是首次等待，接下来刻意观察五秒，再有两次按组处理变化的机会。一次实测如下。

```text
200 video firing [('A', 'firing'), ('B', 'firing')] 0
no repeat observed for 5s
200 video firing [('A', 'resolved'), ('B', 'firing')] 0
200 video resolved [('B', 'resolved')] 0
child stopped
room closed
```

`no repeat observed for 5s` 只说这五秒里我们没有从收件队列取到另一次通知。程序确实把同两张纸提交了两回，第二回成功提交也不等于马上又响两回。我们让观察窗超过一次四秒的组检查节奏，又明显短于两分钟的提醒间隔，便于分辨重复输入和重复提醒。它并没有跑完两分钟，不能拿这五秒的沉默作证说两分钟后一定重发、或永远不发。

接着甲恢复。`groupKey` 是这一批在通知中的分组标记，程序检查前后相同。两次顶部都叫 `firing`，如果下游只按“分组标记加顶部状态”去重，第二次会被误吞，甲已经恢复的事实丢了。看清楚是**同一组的成员状态发生变化**，有新信息需要通知。第二次中的甲应记恢复，乙继续处理；不能一见 `firing` 就给两台都开新单。

最后乙恢复，最后的实际信里只有乙。有人会问：“甲被省略掉了，为什么末尾还是零？”因为旗标记录的是这封在交付时有没有因上限被截去成员，不是与开组第一天的总名册比较。甲的恢复已经在前一封出现，最后这一批本来就可以只包含乙。若你的资料库只保存最后一张信，事后可能没法回答“甲是在乙前面还是后面恢复的”。想保留历史，就要另建事件记录，不能要求每次通知都重演历史。

现在把第一道和第三道放一起考。第一道两组接触记录相距很短，可能是两个不同岗位的正常投递；第三道同组同状态两次投递，也可能是合规的成员变化；稍后还有同组同成员的重复接触。只查“同一个名字出现几次”无法判断风暴、误发或重试。多留三列：接收渠道、成员集合及各自状态、上次交付结果。差异在哪里，排查就从哪里开始。

### 亲手排一遍三个时钟

把横线画成秒刻度，在零秒处标“新建组”，第三秒标“首次检查机会”，第七、十一、十五秒先画成虚线。它对应本课三秒首次等待、四秒组间隔。现在假定服务很空、没有抑制和静默、处理和网络时间忽略不计、此前没有同组历史。甲在零秒来，乙在第二秒来。如果分组字段相同、走相同分支，第一次就有机会一封带走两张。若乙改到第四秒才来，首次只有甲，乙大致要等到第七秒这次机会。不是每来一张都重新给整组发一只三秒沙漏。

再换一个输入。甲在第零秒出现，第二秒已经恢复，也没有别的成员。首次等待还没到，收件口可能从未见过它。你在规则记录中找到两秒钟的异常，不代表人必须同时收到“开始”和“结束”两封信。若这类短暂现象本来就不值得叫醒人，这一层可以减少打扰；若必须留下逐次发生的证据，应从事件原始记录或规则输出另行保存，不要把人为延迟后仍决定送达的内容当完整审计账。

提醒间隔还有一处容易算错。假设把两分钟暂时改为十秒，组检查间隔仍是四秒，其余条件同上。第三秒首次成功后，第七秒才过去四秒，第十一秒过去八秒，第十五秒过去十二秒。若内容完全一样，又没有其他变化，按[官方路由时间设置](https://prometheus.io/docs/alerting/latest/configuration/)的检查节奏，十秒不是在第十三秒另开一个精确闹钟，要在达到间隔的组检查机会再考虑，效果相当于向上取到四秒的整数倍。实际发送耗时、内部时钟判断、负载和集群等待还可能再推迟；不能把教学画出的某个绝对秒数当作值班承诺。

反过来，我想让人一天只被同一件事提醒一次，把提醒设成一天够吗？还要看通知历史的保留期限、前次能否成功记录、服务是否保住了状态，期间有没有新成员进入或恢复。假设记得上次发送的记录比一天更早就失效，程序已经失去那张凭据，可能提早再发。**提醒间隔约束的是没有新变化时的再次提醒**，并不能禁止新成员进入引起的通知，也不是把失败重试间隔设成一天。

再向上一层追问，上报之前的等待在哪里？Prometheus 规则里的 `for` 是先要求一段持续成立的时间才进入触发；Alertmanager 的 `group_wait` 从进入新组才讨论首次通知。一个解决一闪而过是否值得报告，另一个解决值得报告的多条能否稍等汇合，不能互相抵消。若上游每三十秒评估一次，要求持续两分钟，假设第一次评估就看到异常，之后每次都看见，约两分钟才满足；若异常刚好错过上一轮，还要把下一次观察到它之前的等待加回去。要给出端到端时间，还需继续加上采集可见性、传输、分组、接收处理和最终触达的耗时。

## 没有响的两台，怎样知道谁拦住了谁

### 东西两园同名，不要拿错塘

刚才只讨论如何发，现在专门考一次怎样少发。东园的中继盒记作 `R`，它一旦故障，东园芦苇塘的摄像头 `C` 也可能报画面迟到。修中继需要通信组出动；同时给视频组送去几十张“下游看不到画面”未必能增加信息。我们给它设一条关系：**若同园同塘存在中继不可用的报告，就先压住画面迟到的通知。** 这叫抑制。看清楚，压住的是通知，不是宣告摄像头健康，也不是删除这条告警。

再加西园同名芦苇塘。那里有正在维护的 `M`，还有独立工作的 `W`。本次操练只允许人工暂时不打扰 `M`，时间一到取消，其他任何设备都不受这个安排影响。按一组明确的匹配条件、在一个有起止的时段里停止通知，叫静默。它不要求有一台上游设备先出问题，也不要求机房真的在操作；系统只根据我们提供的匹配条件和时间行动。所以审批人、原因和到期回访非常重要。

重新打开自己保存的 `hide.yml`，找到 `inhibit_rules`。`source_matchers` 读作“能够起抑制作用的是谁”，要报中继不可用，同时园区合法、塘名有值；`target_matchers` 读作“允许被它抑制的是谁”，要求画面迟到并有合法地点。两边先各自过关，再走 `equal`，核对园区与塘名的值逐项相等。这里的相等是把源和目标并排比，不是让园区名称和塘名相等。源不要求带上与目标相同的设备编号，否则中继盒永远不能压住不同编号的摄像头。

用铅笔把 `equal` 里的园区划掉，保留前面的合法园区检查，西园会不会仍然安全？会出错。因为东和西分别都是合法值，两道门都能进，最后只比塘名时两边还都叫芦苇塘。把园区写回，再把两边检查塘名的条件划掉。两张都缺塘名时也有危险：按[抑制规则说明](https://prometheus.io/docs/alerting/latest/configuration/)，缺失与空值在这类相等判断里会发生等价，两个来源不明的地点可能被当成相同地点。写回条件后，思考还能否把东园两个同名塘区分开来。若真有这种命名，必须改用受控的唯一地点编号，而不能只靠“有字且相同”。

先独立填写四行。中继盒应交通信组；东园摄像头仍有报告但被抑制；西园维护机有人工静默；西园正常纳入值守的那台若异常，视频组必须知道。你若只测第一和第二行，很可能交出一份全园视频都被压住的错误配置。第三和第四行让你验证**应该拦的拦住，不该拦的照发**。

### 故障实验二：查出两种原因，再把它们分别解除

新建 `cover.py`。这次与左边的不仅是投递，还要读取仍然存在的状态，和右边真正收到的内容对照。表面看起来比较长，可以按“先静默、再上报、读状态、验收件、解除两种限制”分成五段。

```python
from camp import camp, bird, submit, finish, receive, ensure, exchange, wait_for, now
import sys
import json

def states():
    rows = json.loads(exchange(base, "/api/v2/alerts"))
    return {a["labels"]["cam"]: a["status"] for a in rows}

with camp(sys.argv[1]) as (base, desk):
    main = bird("R", name="RelayDown")
    east = bird("C")
    west = bird("W", park="west")
    brief = bird("M", park="west")
    rules = [{"name": key, "value": val, "isRegex": False, "isEqual": True}
             for key, val in brief["labels"].items()]
    form = {"matchers": rules, "startsAt": now(-1), "endsAt": now(120),
            "createdBy": "local-class", "comment": "paper exercise"}
    raw = exchange(base, "/api/v2/silences", form, "POST")
    sid = json.loads(raw)["silenceID"]
    submit(base, main, east, west, brief)

    def ready():
        report = states()
        if set(report) != {"C", "R", "M", "W"}:
            return False
        return (report["C"]["inhibitedBy"] and
                sid in report["M"]["silencedBy"] and
                report["W"]["state"] == "active")
    wait_for(ready)
    print("C inhibited, M silenced, W active")
    first = [receive(desk)[2] for _ in range(2)]
    seen = {(m["receiver"], a["labels"]["cam"])
            for m in first for a in m["alerts"]}
    ensure(seen == {("link", "R"), ("video", "W")}, "unexpected recipients")
    exchange(base, "/api/v2/silence/" + sid, method="DELETE")
    wait_for(lambda: sid not in states()["M"]["silencedBy"])
    print("M silence ended")
    finish(base, main)
    wait_for(lambda: not states()["C"]["inhibitedBy"])
    print("C no longer inhibited")
```

```powershell
py -3.12 -B -X utf8 cover.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

一次预期的输出是：

```text
C inhibited, M silenced, W active
200 link firing [('R', 'firing')] 0
200 video firing [('W', 'firing')] 0
M silence ended
C no longer inhibited
child stopped
room closed
```

两条收件记录可以对调。第一行从左门查询到，不是右边根据“没听见”猜出来的。`inhibited` 在这里是程序给“抑制来源非空”写的简称，`silenced` 表示命中本课刚建的静默标识，`active` 指西园那一条处于活动状态。要是只交两行二百给老师看，我会追问：怎样证明没到的那两条真的提交了？是不是压根没生成报告？答案藏在 `states` 和 `ready` 两个动作里。

`states` 向 `/api/v2/alerts` 做一次读取，同一个路径，改用查询动作而不是提交动作。它按设备名整理每条的 `status` 状态对象。因为练习给了四个各不相同的编号，这里可以用编号做字典键；真实场景取代号之前应检查是否存在重号，必要时按来源、标签全集和指纹保存多条，不能照抄成全园台账。`ready` 要看到四个编号全部出现，并核对三种情况。系统刚接收一批报告时，不同判断的状态未必在同一瞬间全部更新，所以让 `wait_for` 多次查询。这和只截取启动后一帧画面就宣布无抑制不同。

再读人工静默。`rules` 是拿 `M` 的五个标签逐个生成精确条件，`isRegex: False` 表示不用正则，`isEqual: True` 表示要求相等。用全部现有字段是本次练习限定范围的办法，不意味着之后增加的第六个标签也必须满足什么；它一旦在别的标签组合里仍满足这五项，也可能被命中。反过来，维护过程中紧急程度从普通改为紧急，原五项之一发生变化，就不会继续命中这条静默。发布前要问清楚，维护到底希望安静到设备级、特定类型级，还是只限一个级别。

`startsAt` 往前放一秒便于创建即生效，`endsAt` 放到两分钟以后。`createdBy` 是填写的创建人名字，`comment` 是说明，两个课堂值不能替代真实系统的登录身份和审批单。提交 `/api/v2/silences` 得到 `silenceID`，后续只认这个新的编号。提前结束时使用的是单数形式 `/api/v2/silence/` 后接该编号，不是对一批编号作清理，更不是删除受影响告警。练习把这条记录置为到期后，又去查询 `M` 不再列出这个编号。

最后只把中继的报告改为结束，循环查 `C` 的 `inhibitedBy`，应不再列出原因。`M silence ended` 和 `C no longer inhibited` 的证据强度到此为止。这段程序没有继续等待后面的新增回调，不能写成“已经向两名现场员补发完成”。如果需要后一种证明，请保留同一个临时实例，在 `with` 结束以前继续按右侧来信逐成员做核对。尤其不要假设下一封里必然只有刚放行的一台，西园原来就有 `W` 在活动，组有变化时可以一起发来。

自测变式：把 `cover.py` 另存为 `again.py`，把最后一段接在原来脚本尾部，四格缩进仍在实验房间里。这次我们真的要找两个编号各自处于发生中的回调。每封只取一遍，先来哪边不作要求。若第一条在解除第二种限制以前已经送达，它可能已经在前台队列中排着，不用清空队列。

```python
    missing = {"C", "M"}
    for _ in range(4):
        _, _, msg = receive(desk)
        if msg["receiver"] == "video":
            for row in msg["alerts"]:
                if row["status"] == "firing":
                    missing.discard(row["labels"]["cam"])
        if not missing:
            break
    ensure(not missing, "not seen " + str(missing))
    print("C and M both received")
```

```powershell
py -3.12 -B -X utf8 again.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

这一次给出了更强的检查：不论有无其他回调打头，只要在有限批次内找不到两者，就不会判为合格。发起恢复的中继也有可能占掉一封。`discard` 是从“还差谁”里移除已找到的编号，重复看到不会重复扣分。若到时还缺，先对照左侧状态有没有恢复到活动、是否出现了另一条限制，再检查回调里有没有被截去的成员。不能把观察上限到达直接归因于系统永久没有发送。

### 再加一个坏条件：中继来得太迟

先不改程序，拿一根笔当作指针。零秒摄像头报告，三秒首次通知已经被视频组接受。第五秒中继报告才到，恰好能够压住这台摄像头。主管问：“那为什么人还是收到了下游？”请用这根指针指出，一条在第五秒才生效的关系无法穿越回第三秒撤回已经投递的通知。此时应检查报告到达顺序、两类规则各自的持续条件，不能只看十秒以后的页面上确实存在抑制。

有三种修改方向，各要付出代价。让上游判定更早，可能把短抖动也当成中继中断；让画面类的首次等待稍长，真正的独立画面故障也会晚叫人；保留两条投递，让下游在短窗里把候选原因附到同一张处置单，要求下游做更多关联和去重。若所有视频告警都被同一条粗条件盖住，可能还有一种风险：通信组自己正在维护，消息只在没人看的角落里，视频组也收不到。静默了一个来源的通知，不等于从系统里消除了这个来源。维护演练要同时验证来源的接管人和仍应有人处理的下游。

现在换你来向值班经理提一个需求，应明确说到对象、范围、有效期和反例。比如：“明晨西园芦苇塘指定设备换线，计划十分钟，只对设备维护期间的普通画面迟到暂停通知。由当班负责人登记，提前完工立即结束；同塘另一台、同名东园和该机紧急异常仍要告知。到期先核对实时画面与报告方刷新，再查静默状态，补一条安全的课堂对照通知。”若需求只有‘明天西园不要响’，你现在应该知道先追问什么了。

## 正文能看懂、通知能签收，是两次考试

### 离线印一张不会误导人的摘要

现场员提了新要求：“我能不能一眼读到，芦苇塘哪台恢复了，哪台还要过去查？”试着写成一句话。若你写“芦苇塘：甲乙，发生中”，请回去重看混合恢复那张回执。我们需要的更像是“芦苇塘：甲已恢复，乙仍异常”。这里用通知模板练习把结构化字段排成一行，专门考状态和空值，不向任何真实渠道发消息。

模板可以看作留了填空处的格式纸。双花括号中是取值或控制语句。`define` 先命名一张格式纸，`template` 调用它，点号表示当前拿在手里的那份数据。开始时你拿着一个信封，`.GroupLabels.pond` 就是信封上的塘名；走到 `range .Alerts`，意思是把信封里的纸条逐张交到你手里，这时 `.Labels.cam` 和 `.Status` 指的是**当前成员**的编号与状态。遇见对应的 `end` 才结束循环。点号的视角在变化，不是每个位置都能拿到同一层东西。

把以下内容存为 `sign.py`。这段不需要 `camp.py`，它拿人工编的两条混合样本，请官方工具做四次文本渲染，也就是把格式纸填好打出来。

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import json
import sys

tool = Path(sys.argv[1]).resolve(strict=True)
template = """{{define "watch"}}{{.GroupLabels.pond}}:{{range .Alerts}} [{{.Labels.cam}} {{.Status}}]{{end}}{{end}}"""
rows = [{"labels": {"cam": key}, "status": value}
        for key, value in [("A", "resolved"), ("B", "firing")]]
data = {"receiver": "video", "status": "firing",
        "groupLabels": {"pond": "reed"}, "alerts": rows}

with TemporaryDirectory(dir=".") as room:
    pattern = Path(room, "watch.tmpl").resolve()
    facts = Path(room, "facts.json").resolve()
    facts.write_text(json.dumps(data), encoding="utf-8")
    def render(s):
        pattern.write_text(s, encoding="utf-8")
        p = run([str(tool), "template", "render",
                 "--template.glob=" + str(pattern),
                 "--template.data=" + str(facts),
                 '--template.text={{template "watch" .}}'],
                timeout=8, text=True, capture_output=True)
        print(p.returncode, p.stdout.strip())
        if p.returncode:
            print(p.stderr.strip())
        return p.returncode, p.stdout.strip()

    good = (0, "reed: [A resolved] [B firing]")
    if render(template) != good:
        raise ValueError("correct template")
    if render(template.replace(".cam", ".crane")) != (0, "reed: [ resolved] [ firing]"):
        raise ValueError("missing label")
    if render(template.replace(".Labels", ".Lables"))[0] != 1:
        raise ValueError("missing field")
    if render(template) != good:
        raise ValueError("not restored")
```

```powershell
py -3.12 -B -X utf8 sign.py .\tools\alertmanager-0.35.1.windows-amd64\amtool.exe
```

`template render` 负责渲染，`--template.glob` 选择模板文件，这里只传一个精确路径，`--template.data` 指定我们造的 JSON 数据，`--template.text` 指定如何调用名为 `watch` 的格式纸。那段内层的双引号是交给模板语言的，程序把它和前后的参数放成独立列表，避免手工经过多层命令行时把引号吃掉。`facts.json` 和 `watch.tmpl` 用完随临时目录回收。

请按顺序对照四次成绩。第一轮返回零，输出 `reed: [A resolved] [B firing]`，甲恢复、乙仍报警。第二轮把 `cam` 错写成 `crane`，还是返回零，输出却是 `reed: [ resolved] [ firing]`。这是在已有标签字典里找了一个不存在的名字，恰好被渲染成空串。程序没有理由知道你们这家观察屋非得写设备号不可。第三轮把字段 `Labels` 拼成 `Lables`，这次返回一，可在错误里看到 `can't evaluate field Lables`，工具根本不认识这个结构字段。第四轮恢复原件，应重新得到第一轮内容。

做出第二轮空白和第三轮报错，对刚接触模板的同学很重要。以后出现“所有通知都没有主机名”，检查顺序应是先看一条获准查看的脱敏输入，确认成员的实际标签名，再看模板在哪一层、哪个点号下读取，最后比对渲染出的字符串是不是能直接交给值班员。只有测试报警包含主机名，才可能发现生产方已经把它改作其他名字。还应另加一张故意无编号的卡，要求显示“编号缺失，请查来源”，避免空格被人误以为就是某一台设备。

有同学兴冲冲修改 `sign.py`，回头看 `mix.py` 却发现通知正文没变。原因是两项实验各自独立。这里的 `watch` 只是交给离线工具的一张临时字样，并未接入先前的配置。每种接收集成都有各自支持的设置，不能想当然地把任意模板键塞进任意位置。我们前面实测的是默认回调结构，模板实验考的是[通知数据与函数](https://prometheus.io/docs/alerting/latest/notifications/)的取值方式。真正接某个渠道时，要先确认当前版本接收器允许哪类内容、长度和格式，再拿渠道的测试环境查实际显示，尤其注意长文本、转义、空标题和移动端被裁掉的末尾。

### 故障实验三：真的收到了，但先回答暂时不可用

假设前台拿到纸条，已经在工作本里写了一行，正好打印机停了，告诉送件人“这回还不算收好”。你希望送件人再来，又不希望维修人员因为同一台设备跑两次。先不要急着设计复杂的工单系统，让本课的固定版本和小前台对话一次。

保存 `lost.py`，只让一台普通紧急程度的摄像头 `Q` 上报。我们设置小前台读完第一封后回答五百零三，再收到别的请求时恢复正常。故意只用一个接收口，避免把另一条合法的领班副本算成重试。

```python
from camp import camp, bird, submit, receive, ensure
import sys

with camp(sys.argv[1], reject_once=True) as (base, desk):
    submit(base, bird("Q"))
    t1, code1, first = receive(desk)
    t2, code2, again = receive(desk, 18)
    ensure((code1, code2) == (503, 200), "status sequence")
    ensure(first["groupKey"] == again["groupKey"], "group changed")
    x, y = first["alerts"][0], again["alerts"][0]
    for key in ("fingerprint", "startsAt", "labels", "status"):
        ensure(x[key] == y[key], "unexpected change " + key)
    print("interval", round(t2 - t1, 3))
```

```powershell
py -3.12 -B -X utf8 lost.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

一次运行读到：

```text
503 video firing [('Q', 'firing')] 0
200 video firing [('Q', 'firing')] 0
interval 0.328
child stopped
room closed
```

`interval` 是两次读到的时刻相减，以秒为单位。有一回是零点三二八，另一次得到零点三六。它们都远短于本课两分钟的提醒约定。不要背小数，更不要拿它去配置每秒吞吐。站在右侧，这里有两次尝试、一次主动拒绝、一次准备正常答复，组标记、成员指纹、开始时刻、标签和状态相同。站在左侧，本实验只有一次手工提交，而且未改报告。综合起来，证据支持“接收端拒绝导致再次交付”，不支持“刚发生了第二起设备故障”。

回到固定版本的[回调发送代码](https://github.com/prometheus/alertmanager/blob/v0.35.1/notify/webhook/webhook.go)，找 `retrier.Check`，再到[响应判断代码](https://github.com/prometheus/alertmanager/blob/v0.35.1/notify/util.go)找 `Retrier`。本次使用的通用回调按两百段作为成功，五百段会给出可重试的判断。四百段里诸如四百二十九这个常被用来表达“请求太多”的回答，不要仅凭经验推断所有集成都自动重试。要查这个版本、这个接收器是否额外配置了对应分支；本课所读通用回调的默认判断没有因此把四百二十九当成五百段。一次尝试不可重试也不代表这组将来再也不会在后续检查中被处理。

还有一个时间限制容易被忽略。通知这一轮可用的处理时间受到组间隔约束，渠道本身若有更短的超时也会更早限制等待。可重试不等于有时间无限重试。把组间隔从一分钟改到几秒，指望新告警快一点，却碰上接收端平时就要处理好几秒，可能导致这轮发信经常被中途取消。先量接收端的响应分布，确认它应该在可靠接管消息后尽快应答，把耗时的查询、写长报告与人工决定分到后面，并明确满载时由谁接班。

最后再换一个坏情况，不用拔网线。若前台已经把维修单写进数据库，成功答复却没走到发送方，从发送方看仍可能像是失败，从前台看却已经做了一件不可轻易撤回的事。课堂里的五百零三是主动拒绝，**没有真的制造“写成功后网络丢答复”**。我们接下来用相同内容重复出现的条件，专门考下游怎样避免多做一次；这两种事故的异常细节不同，但下游同样不能假定消息只出现一次。

## 自己做下游：一份通知开几张单，旧恢复能关新事故吗

### 先定一条课外约定，再写任何代码

我在黑板上画了一台甲。清晨它异常一回，六点十分恢复；六点十五又出问题，六点十六收到了前一次恢复的迟到副本。若只认摄像头编号，它会把现在仍然有问题的甲关掉。若只认标签指纹，两次标签恰好完全相同，还是会错。若见过一次指纹就终身不再处理，第二次真正的事故又报不出来。可见“设备身份相同”和“同一次异常”是不同的问题。

你可能想到 `startsAt`，它确实是一条重要线索。对于一个按约定在重发和恢复时始终保持开始时间的单一上报者，前后对比很有帮助。但不同报告副本可能对开始时间有不同认识，重启补报可能改变时间，时钟也可能偏差。身份判断依赖标签，不会因为你相信某个时间戳，就替下游保证了跨来源严格单调的业务顺序。没有可证明的先后关系时，先保留材料、请求对账，不能凭接收时间编出可靠世代。

因此这里明确增加一条**公园的业务约定，并非 Alertmanager 的功能**。工单侧另有受信任的设备事件登记册，同一设备的同一类现象每次重新发生，登记册就给这次分配一个更大的正整数 `turn`，读作“第几轮”。同一次的重复报告和恢复必须拿到同一个轮号。程序输入是已与登记册核实过的课堂材料，我们在试题里直接给出轮号。默认回调没有这个字段。若现场没有这样的登记册，就需要设计可靠的对账程序，或者让当班人确认归属，不能简单把每次来信序号当作事故轮号。

本题只有园区内同一个可信源，标签集合固定、字段全是合法字符串。我们把标签按名称排序，变成一个稳定的身份键。同样五项换个书写顺序，还是同一个身份。跨园区共用系统应再考虑真正可信的租户、环境和来源边界；若要把优先级变化视作同一业务事件，要明确哪项由登记册维持，而不能偷偷丢掉区分设备或租户的字段。这一阶段只维护**每个告警身份最近一轮的处置记录**，不推断多台设备是否属于一张现场维修单。

### 先读状态转换，再碰程序

第一种情况，账上没有甲。第一次发来“第一轮发生中”，创建记录。如果冷启动后第一封就是“第一轮已恢复”，没有可关闭的记录，我们转人工复核，不凭空造一张已经办结的工单。这也提醒你，台账丢失后不能只等新消息碰巧填满历史。

第二种情况，同一个身份、同一轮。账上和来信都是发生中，保留原状；都是恢复，也保留原状。账上发生中、来信恢复，把这一轮改为恢复；反过来就有冲突，不能把已经结束的这一轮重新打开。登记册的约定要求复发必须换新轮号。需要加注问题，而不是暗自“修正”来信。

第三种情况，新的轮号比已存的小。登记册已保证顺序，所以按迟到记下，不要倒退。若新轮号更大，只允许在旧轮已结束且新来的是发生中时另开一轮；否则我们缺一段可靠历史，暂停自动更新。这里取的是保守规则，有意接受部分人工复核的成本。对一致性要求不同的业务可以定义别的转移，但必须明确说明“谁有资格结束上一轮”。

第四种情况，先别看单个成员。整批如果标了截断、没有成员，或者同一批里同一个身份出现两次，本题整批送复核。如果第一条合格、第二条发生冲突，不许悄悄把第一条先写进去。我们选择先在一张影印件上走完全部，再一次更新原表。这样处理简单，却会让同组无关成员跟着等；生产中也可逐成员确认，但必须提供逐项结果、持久化异常和重新处理入口，不能一边跳过失败者，一边宣布全组成功。

保存 `ledger.py`，`ledger` 指这本账，先不单独运行。

```python
from camp import ensure

def key(row):
    return tuple(sorted(row["labels"].items()))

def decide(book, row):
    ident = key(row)
    status = row["status"]
    turn = row["turn"]
    last = book.get(ident)
    if status not in ("firing", "resolved") or type(turn) is not int or turn < 1:
        return "review"
    if not last:
        if status == "resolved":
            return "review"
        action = "open"
    else:
        old, state = last
        if turn < old:
            return "late"
        if turn > old:
            if state != "resolved" or status != "firing":
                return "review"
            action = "open"
        elif status == state:
            return "same"
        elif status == "firing":
            return "review"
        else:
            action = "finish"
    book[ident] = turn, status
    return action

def use(book, note):
    if type(note["truncatedAlerts"]) is not int or note["truncatedAlerts"] != 0:
        return ["review batch"]
    rows = note["alerts"]
    if not rows or len({key(row) for row in rows}) != len(rows):
        return ["review batch"]
    work = book.copy()
    actions = [decide(work, row) for row in rows]
    if "review" in actions:
        return ["review batch"]
    book.update(work)
    return actions
```

`key` 不依赖字典接收的次序，`sorted` 把名称与值排好，`tuple` 把它们收成一组能拿去当作字典键的固定对应关系。`decide` 接收一条记录，检查状态和整数轮号，再按已有状态给出操作。`open` 是新开，`finish` 是结束这一次，`same` 是重复，`late` 是有证明的旧轮，`review` 是不能自动判。`type(turn) is not int` 特别挡住布尔值。在 Python 里真和一有些比较会相等，若只写“大于零就算轮号”，可能让开关值混进业务数字。

`use` 先检查整封信的 `truncatedAlerts` 必须是整数零，连假的开关值也不接受；再检查列表非空、身份没有重复，随后复制现有账面试算。这里只存了由整数和状态文字组成、不会再原地改动的成对值，浅复制就够。若以后把状态值改成内部还能修改的列表，简单复制外壳就可能连原账里面的东西也一起改了，必须重新验证半途失败是否留下痕迹。最后全批没有冲突才更新原表。

这张账的范围也要主动说出来。输入缺字段、标签类型不对或无法解码，本小程序可能直接报异常，不是企业对外接口；它不做身份认证、不保证并发互斥、不记录每次尝试，也没有把结果存到磁盘。关闭程序就忘了。我们在验证一组处置规则是否能自洽，不是在交付能接入真实自动操作的服务。

### 十二次来信，请先扮一次书记员

新建 `tickets.py`，和 `ledger.py` 及 `camp.py` 同层。使用 `bird` 只借它造相同标签的本领，不会启动左边或右边的服务。读到第一次 `case` 就拿纸写出甲、乙各自的轮号和状态。每一行 `case` 是一批，左边先写预期动作，后面才列到件成员。

```python
from camp import bird, ensure
from ledger import use

def item(cam, turn=1, status="firing"):
    return dict(labels=bird(cam)["labels"], turn=turn, status=status)

def case(expected, *rows, hidden=0):
    note = dict(alerts=rows, truncatedAlerts=hidden)
    got = use(book, note)
    print(got)
    ensure(got == expected, "action")

book = {}
a, b = item("A"), item("B")
ra, rb = item("A", 1, "resolved"), item("B", 1, "resolved")
a2 = item("A", 2)
check = ["review batch"]
case(["open", "open"], a, b)
case(["same", "same"], b, a)
case(check, ra, hidden=1)
case(["finish", "same"], ra, b)
case(check, a)
case(["open"], a2)
case(["late", "finish"], ra, rb)
saved = book.copy()
case(check, item("D"), item("C", 1, "resolved"))
case(check, a2, a2)
case(check, item("A", 3))
case(check, a2, hidden=False)
case(check, item("E", True))
ensure(saved == book and len(book) == 2, "partial write")
ensure(sorted(book.values()) == [(1, "resolved"), (2, "firing")], "last")
print("unchanged", len(book))
```

```powershell
py -3.12 -B -X utf8 tickets.py
```

实际会先开两份，第二批交换顺序重复出现，应是两个 `same`。第三批只带甲的恢复，末尾还省了一张，得 `review batch`，表示整批复核。第四批带完整的“甲恢复、乙持续”，应是 `finish` 加 `same`。若你第四批得了两个不变，很可能在第三批已经擅自把短名单写入账面。

第五批把第一轮甲的发生信再递一遍，轮号没变、甲却已恢复，交给人工；第六批换成第二轮的甲，允许重新创建。第七批同时放入第一轮甲的旧恢复和乙的本轮恢复，分别得到 `late` 和 `finish`。请在纸上把甲画成第二轮仍异常，乙画成第一轮已结束。只要甲被这一封关掉，程序就不能交给值班室。

最后五批全部复核。第八批先来一张本来可以开的丁，跟着一张找不到旧账的丙的恢复；第九批重复同一身份；第十批甲第二轮仍在开着，却直接来了第三轮；第十一批让开关冒充省略数量；第十二批再让开关冒充轮号。末尾 `unchanged 2` 是和第七批后的快照对照，仍是两个身份。它不是说只发生过两次，也不是说五批里只拦住了两次。程序若在第八批留下丁，最后的快照就过不了。

### 能在课堂去重，为什么还要数据库

请两位同学同时拿到账本影印件，同时收到甲的第一张信。两人各自检查，甲都不存在，两人都得出“应该开单”。逻辑没有写错，结果却可能真的开了两份。单个程序里先判断、再写入，在多个工作进程下缺了一条保证：认领同一个动作时，最多让其中一个取得执行资格。

迁移到值班系统时，可以把授权来源、稳定业务身份、已核实的事件轮次、动作种类组成一项唯一约束。例如同一轮“创建”只能有一条已登记的意图，“结束”是另一种动作。接收原件、检查现有轮次、按版本推进状态、记录准备通知谁，尽量放在同一个数据库事务里，要么一起成功，要么都不生效。事务是让这些更改一同成立的一次提交约定。并发时还需要让两个竞争更新按顺序生效，或检查读取时的版本是否仍是当前版本，冲突时重新读账，不能靠哪个客户端写得更快决定最后一行。

再问难一点。我们把准备交付的动作也写进表，后台工人读出并调用外部工单服务，刚好对方已建单，工人还没来得及写回结果就重启了。唯一约束护住的是本地那条意图，不会替远方系统撤回第一次操作。要把同一个动作编号交给愿意按它去重的下游，或者先按可查询的外部流水核对是否已办。对方既不认动作编号也查不到历史，就把未知结果挂起来等人确认，不要假装自己实现了跨系统恰好一次。我们宁可让值班员多核一次，也不拿反复执行不可逆操作去赌。

## 值班室扩大营业之前，先算准三本账

### 第一本是发送账：一半失败和一次没失败竟然都对

刚才我们的右侧前台看见第一次失败，第二次成功。左边程序自己的计数器会怎么写？在练习目录保存 `count.py`，它重新开一次隔离的小房间，重复五百零三的场景，然后向**本次程序自己**的 `/metrics` 取数。这里是服务对外提供自身运行指标的路径，不需要额外安装指标服务器。

```python
from camp import bird, submit, camp, receive, exchange, wait_for, ensure
import sys

def counter(name, lines):
    prefix = "alertmanager_" + name + "{"
    total = 0
    found = False
    for line in lines:
        if line.startswith(prefix) and 'integration="webhook"' in line:
            total += float(line.split()[-1])
            found = True
    ensure(found, "missing " + name)
    return total

with camp(sys.argv[1], reject_once=True) as (base, desk):
    submit(base, bird("Q"))
    receive(desk)
    receive(desk)
    names = ["notification_requests_total", "notification_requests_failed_total",
             "notifications_total", "notifications_failed_total"]
    def read():
        lines = exchange(base, "/metrics").decode().splitlines()
        values = [counter(n, lines) for n in names]
        if values != [2, 1, 1, 0]:
            return False
        return values
    print(wait_for(read))
```

```powershell
py -3.12 -B -X utf8 count.py .\tools\alertmanager-0.35.1.windows-amd64\alertmanager.exe
```

一次实际输出先有五百零三和二百两行，再有 `[2.0, 1.0, 1.0, 0.0]`。请把这四个数抄成两行分数，不要先写“失败率”。脚本读取指标名时共同补上 `alertmanager_` 前缀，只挑带 `integration="webhook"` 的样本，表示本次通用回调集成。它先拆字节和行，再取每行末尾数字；即便是计数，用小数表示也没问题。要特别注意 `found` 的意义：没找到指标要报错，不能把缺失当作测到了零。

前两个数分别是 `alertmanager_notification_requests_total` 和 `alertmanager_notification_requests_failed_total`，是尝试交付请求及其中失败的次数。第一次五百零三，第二次二百，按请求算一除以二，失败占一半。后两个数是 `alertmanager_notifications_total` 和 `alertmanager_notifications_failed_total`，按通知来数，这轮有一个通知，经过重试最终交付，没有整轮失败。失败数还按 `reason` 原因拆开，脚本累加同一集成下不同原因的值。按通知最终失败口径，零除以一为零。两位同事手里的数字都算对了，争议来自分母不同。

这份简化的读法依赖本次版本和独立新进程，只有一个接收渠道在做事，计数从零起步，读取时没有给每行附样本时间。先等到最后计数到位，是因为右边排好来信并不等于左边已经更新完所有指标。若脚本等不到，核对前台是不是真的只出现两条，版本、指标名和标签是不是一样；不要把目标数组改成你看到的数就当作通过。生产里应由正式指标采集和查询工具读取一段时间的增量，处理重启后累计值回到零，并区分时间窗内没请求、没采集和真实零失败。不能把一台刚启动实例的累积量直接除以整组半天的累积量。

还可以把进件、装组和装载配置各加一栏。`alertmanager_alerts_received_total` 按入口收到的报告计，续报也会占次数，不能当独立事故数。`alertmanager_dispatcher_aggregation_groups` 观察当前分组数量，若输入差不多、组数突然增多，先查分组键是不是多了设备号、动态字段或者重复路由。`alertmanager_config_last_reload_successful` 表示最近一次配置装载是否成功，旁边配上 `alertmanager_config_last_reload_success_timestamp_seconds` 看上一次成功究竟在什么时候。值是一但成功时间早于计划变更，仍不能证明那份新文件已经进了进程。每个副本分别核对，版本不同先看本版本实际暴露的名字和说明。

### 第二本是容量账：一千二百条，能不能只发二十封

给你一道白板题。两园总共二十个塘，每塘六十台，一千二百台在同一小段时间内全部报告同一种画面迟到，其中每塘有三台紧急。假定每个塘在本园只有一个身份，所有报告在各自首次等待内进入，没有中继盖住它们，没有静默，没有其他同组历史，所有首次请求都成功。按我们课上同样的树，先算视频，后算领班，最后才算文字长度。

视频不看紧急程度，按园区、塘和告警名分组，二十组，每组六十个成员。领班只收紧急的那三台，每个塘又形成一组，总共也是二十组。视频二十封，领班二十封，首轮一共四十次接触。领班限制每封一条，所以他的二十份正文合起来列了二十条，还省去了四十条。视频组的完整正文合起来一千二百条。把两个岗位呈现的成员相加得到一千二百二十，并不表示设备有一千二百二十台。紧急设备在两边都可能出现。

现在有人提议“让每个现场员只接自己那一台”，把设备号加入两层共用的分组键。视频一千二百组，领班六十组，合计一千二百六十个首轮投递机会，是原来四十个的三十一点五倍。这不是内存一定跟着放大三十一点五倍，每个组的成员数、定时工作、网络开销和接收端处理成本都变了。更不能用一条通知的平均长度直接推断大组的大小。要同时记录组数、每组成员分布、序列化字节、接收端限制、延时和失败重试。

假设共享收件系统每秒稳定接管十封，所有首轮在同一时刻就绪，只做一次，无排队损耗，先只按长期处理速率估计总工作时间。前一种约四秒处理量，后一种一百二十六秒。注意这还没算上上游送入、首次等待、重试或长名单的额外解析时间，限额如果只准瞬间接受十封、不提供排队，甚至会直接拒收多余的请求。给出容量方案时，我会先把紧急和普通接管预算分开，约束过量时谁能占有余量，再在测试环境看爆发窗口。光说“日均每秒不到一封”回答不了清晨这一分钟。

再想一层：如果把整个园的所有告警无差别塞进一组，封数确实更少，处置员就得在一个巨大名单里找自己的设备。正文过长可能裁切，新的成员不断变化又让这一个大组持续更新。更实用的原则是尽量按负责同一修复动作的人能一起处理的范围分组，受影响对象明细另有完整且受权限保护的清单。太粗时拆，太细时并；每次只改一个关键条件，用同一批报告比较漏报、等待、文字负担和失败率。

### 第三本是值班账：从响起到有人接管有多远

再给你一张不同的统计纸。夜班共有二十件必须由人确认的独立事件，值班系统记录十九件在规定时间内被可靠接收，其中十七件在承诺时间内被人确认。一件直到班末才发现完全没进系统。请分别回答“及时接收覆盖了多少应处理事件”“在及时接收的事件中有人及时确认的比例”“最终及时确认占所有应处理事件的比例”。这里明确另三件都没有其他及时确认路径。

第一问十九除以二十为百分之九十五。第二问十七除以十九约百分之八十九点五。第三问十七除以二十为百分之八十五。若你只对已被系统接收的十九件出报表，完全没进来的那件会从分母里消失。真实业务需要一份来源独立、能对齐身份和时间的应处理清单，例如经业务核验的服务故障、规则触发记录和受控测试事件。否则你最多能报告“这批可见事件的确认情况”，没有证据说看不见的全都正常。

工程上把一条事件的关键时间逐个记录：业务最早可见异常、上游首次观察、规则触发、报告进入各实例、首次尝试、可靠接管、最终渠道到达、人员明确接单、处置完成。附上来源时区和可接受的时钟误差。跨系统如果算出了负的耗时，先查时钟和字段定义，不能为了好看把负数统统改成零。若同一事件多次重试，处理“第一次”和“最后一次”的规则也要提前约定，避免换了口径就出现虚假的性能提升。

场景题再追一步。公园要求“业务故障发生到有人接单不超过两分钟”，配置里的首次等待只有三秒，是不是肯定够？你可以举反例。采集和观察已花四十秒，规则持续条件再用六十秒，报告到处理入口五秒，首次等待三秒，下游排队八秒，留给人确认只有四秒。把首次等待硬改为零，多出来三秒也救不了大多数轮班。先把真实的慢段和业务代价量清，调整负责人的接管安排、关键路径或分级规则，别给所有链路统一拧一个按钮。

## 生产设计：两地值班室断了联系，谁还能替谁作证

### 先把单机练习中主动关掉的门画回来

纸上写三个值班室甲、乙、丙，放在相互独立的故障范围内，最好别共用一块会同时失效的电源、网络或磁盘。每个办公室都有一套一致的接收和路由配置、一个自己的状态目录，也都能联系到经过批准的收件系统。再写两位上报者，他们平时观察同一套现象。现在请从**每位上报者**分别向三个办公室画箭头，画完应该有六条逻辑上报路径。今天只在纸上做，不在电脑上放开集群通信。

为什么不能只画一条线到一个随机分发入口，让它每次挑一个可用办公室？[官方高可用章节](https://prometheus.io/docs/alerting/latest/high_availability/)明确要求把报告送到所有实例。节点间交流的是成员变化、静默及通知历史等状态，不能代替每个节点获得完整的告警输入。如果甲正好收到中继报告、乙只收到下游画面报告，乙看不到匹配的源，就可能照样给视频班发消息。它甚至不需要发生网络故障，错误的上报拓扑本身就足以制造不一致。

所有实例都收一份后，为什么正常情况不要求三倍打扰？可以把 `gossip` 理解为值班室之间不断互通消息：谁还在线、哪项静默刚改过、哪类通知刚交付过。各自以自己的状态判断，发送前还根据在成员顺序里的位置错开等待，有机会先看到同伴的成功记录后不再重复。刚启动或重新加入时也会给成员信息一点稳定时间。这是最终逐渐趋同的配合，不是每次发送都要先向一位永久领班申请全体一致批准。

用一个约定的算例。假设三台看见相同的成员顺序，每个位置错开十五秒，便于讨论先忽略其他处理时长，第一个位置不用因为排位再等，后两位分别额外等十五和三十秒。首位顺利交付且记录传播够快，后面便有机会不重复发。首位交付很慢、记录没来得及传出去，或节点对谁在线的看法不同，都可能多响。这里的十五秒不是每台都固定延迟十五秒，也不是给出三十秒内必然通知的担保。

### 把中间那根线擦掉

假设办公室甲与乙丙互相听不见，但每边都仍能接收上报，也都够得着下游。两边有没有可能各交付一份？有。高可用设计宁愿在这种分隔时容忍重复，不让某一边仅仅因为联系不上同伴就永远放弃发送。有人把这种取向叫“失联时放行”。请马上给这句话加边界：若两边共同使用的收件系统也坏了，或者上游连一个实例都送不到，副本数量不会让消息凭空到达人的手机。可用性策略不是端到端必达合同。

此时甲刚创建的维护静默，乙丙也未必马上看见。网络接通以后历史可以交流，但此前多交给人的那份信不会从手机里自行消失。真实事故中先并排对照各自的成员视图、静默编号和有效期、接收端到件时间，区分是不同路由本来就该抄送，还是隔离期间同一岗位重复接到。不要因为多响就立刻再加一条覆盖全局的静默，造成另一边也看不见真正需要升级的异常。

再擦掉的是上报者之间的一致性。两位上报者分别带上 `replica=one`、`replica=two` 表明副本，其他完全相同。单看标签集合，这已经成了两种身份。若它们本意是同一份观测的冗余副本，应在送告警前经过审核地规范掉**仅表示副本差异**的字段，同时保留区分园区、业务环境或不同集群的边界。若原本各自看的是不同对象，删除这些维度反而会合并不相关的告警。不要只凭标签名叫“副本”就决定删，拿一对应该合并、一对绝不该合并的样本先试。

### 版本更换，不要只盯着进程还活着

我给变更单留五格。第一格是旧版快照，含各实例的实际程序版本、配置来源、模板标识、参数和状态保存方式，保密内容只入授权仓库。第二格是差异，说明新版本怎样解释匹配器与字符、哪些接收器字段有变化、对状态文件和上下游兼容性有什么要求。第三格是同一套脱敏试卷在新旧工具里的对照，包含缺失、空串、双引号、中文地点、大小写、继续匹配、多个收件口、混合恢复和一条故意错误。不只比较能不能启动，还比较同一张标签卡最终落入谁手里。

第四格记录怎么把风险圈小。先用独立副本、独立测试上报者和不能联系真实人员的测试接收器回放，再走审批过的分批变更。不要随手把与正式策略不同的实验节点接入同一套真实互通组，混用的节点会参加真实通知。每批查[管理接口](https://prometheus.io/docs/alerting/latest/management_api/)的就绪和装载结果，再看进程实际版本、装载时间、成员互通、对照报告和回执。应用失败后进程仍在，可能恰好是旧配置继续工作，不能凭进程存活判断新配置已成功。

第五格是撤回标准。任何一个约定的紧急样本漏投、送到错误园区、静默范围扩大、受控收件超过预算，都应暂停下一批。恢复已验证的配置和模板组合，若涉及程序降级也先确认状态是否兼容，按演练过的方案分步恢复。不能清空通知历史来“解决重复”，也不应一股脑把旧静默快照盖回去，期间新添的维护或解除可能丢失。恢复后核对每个节点，再按变更窗口的入口清单对账：哪些已经交付，哪些没交付，哪些无法证实。需要补交的先确认不会触发重复处置。

### 一份通知能暴露什么，谁可以让它安静

设想工单里有内部观察点名称、故障时刻、值班安排与处置入口。即使没有密码，也已经能拼出业务细节。报告入口只给受信任的上报者，查看状态、创建或提前结束静默、修改配置、接收回调、访问存储分开授权。写下 `createdBy` 并没有证明真实身份；可核验的操作者、审批依据、对象范围、有效时间和变更前后结果应由受控的入口与审计系统留下。上报者传来的 `park` 标签也不是凭证，跨客户服务尤其不能仅靠用户自填标签决定他能让什么人看到哪些内容。

接收地址只能指向获准的目的地。身份凭据、受保护的链接交由受控的配置或凭据系统管理，课堂截图先移除真实域名、人员和授权信息。敏感网络之间使用经验证的加密连接和受控访问，不用通配规则图省事。标签和注解即使看起来来自内部，也可能夹带任意文字。进入网页要按显示环境正确转义，进入聊天渠道注意可能唤起一群人的特殊符号，进入自动化系统只能作为数据。绝不能把通知里的一段建议当作可自动执行的管理员命令。

如果公司要求多个相互隔离的客户共用值班平台，请先写出最坏的错误：甲客户创建一条过宽静默，恰好也拦住乙客户；甲客户提交看似属于乙的标签，走入乙的接收口。要保护的边界是能提交什么、能读取什么、能影响哪些规则和状态。受信任网关校准来源、强制范围、隔离查询与管理权限；若共享实例满足不了这些要求，就按信任边界拆开，而不是指望一棵精美的路由树兼任身份系统。

## 清晨交接事故：平台全绿，西园为什么没人过去

### 只给六段材料，先别抢着给结论

这是另一场纸面事故，和前面的真实脚本分开记。当天把紧急画面故障抄给领班后，主管早晨六点二十分接到西园电话：“从六点就没换画面，视频班没人来。”值班墙上最近一次装载成功，通信组也说自己一切正常。你先写处置优先级：若观鸟工作已经受到影响，通知当班负责人走已批准的人工接管渠道，登记事件和下次回报时刻，避免等调查完配置才派人。然后收集只读材料。

第一段，西园原始画面记录最后成功时间在五点五十九分五十秒。第二段，上报端在六点零二分二十秒记录触发并送出，带 `park=West`、`pond=reed`、`priority=now`，名字是 `CameraLate`。第三段，接收实例可以找到同一批身份，查询时没有命中静默和抑制。第四段，六点零二分二十四秒，领班回调接管成功；视频组对同一批身份没有到件记录。第五段，同一时段东园小写 `east` 的紧急对照卡，两个岗位都有回执。第六段，版本记录显示西园设备清单昨天开始采用首字母大写，当前路由仍和本课第一份文件一样。

这里还有一个刻意留的洞。你手里的查询是六点二十分才截的，第三段看不到抑制，不证明六点零二分也没有过。要查历史，补取当时可用的受控记录、操作审计、维护安排和其他同组回执。电话里说“从六点开始”也只是报障者口述，最后成功画面不是人何时发现异常的证据。一个准确的事故叙述会给事实附上来源，而不是把所有时间硬接成一条没有缝的直线。

### 把两个解释放到同一道题面上

假设一，通知本应走到视频组，恰好收件服务坏了。它会预测什么？拿当时的配置和实际输入走路由，结果里应当**有**视频。若能找到对应该岗位的发送失败、超时、拒收或队列积压，假设增强。东园能收削弱“视频端全面不可用”，但还不能排除某个分区或单类请求失败。若根本不曾选到视频，修接收端也无法单独解决这件事。

假设二，路由按约定区分大小写，西园输入不满足，不会选择视频，且因为领班先被选中，根上的复核也不会自动补位。它预测同一棵树输入大写只到领班，小写同时到两个岗位。回到本课练习文件，复现只改变一个字母的对照。这是本地验证行为，不去改任何真实事件。

```powershell
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe config routes test --config.file=hide.yml --verify.receivers=lead park=West pond=reed priority=now alertname=CameraLate
.\tools\alertmanager-0.35.1.windows-amd64\amtool.exe config routes test --config.file=hide.yml --verify.receivers=lead,video park=west pond=reed priority=now alertname=CameraLate
```

分别看到 `lead`、`lead,video`。第二种解释能独立说明这个落差，而且和“只有领班有回执”吻合。若拿到的并非当时生效配置，或者存在路由前的标签转换，仍要再验证，不能拿现在桌上的文件替当时全部实例作历史鉴定。现场还要查初始报告直到送达过程各站的标签，以找出是清单原本写错、转接时改变，还是报表导出时才转了格式。

### 如何修，修后还有谁需要补救

第一步小范围核对业务字典，确认 `West` 确实代表同一个西园，不是另一套分区中碰巧同名的对象。若是刚发生的格式变化且能安全回退，先恢复经批准的旧输出；长期在可信的产出或转接层规范地点取值，未知值进入可追踪的复核流程，同时给清单变更增加合同测试。贸然把所有地点条件都改成“只要有字符就行”，会把错误园区也当合法，连下游抑制的相等判断都可能一起失去原有意义。

第二步圈出影响范围。按清单开始变化的时间筛出所有非规范园区，分紧急和普通、画面和中继、第一次及仍在持续的事项，逐一对照预期岗位和实际接管。普通大写可能到了复核而不是视频，紧急大写可能只有领班；并不只有接到电话的那一台。切回小写还会改变标签身份，旧卡和新卡短时并存，按来源登记册核对后再决定是否是同一事件，防止旧身份到期的恢复误关新问题。接收系统失联期间是否还丢了其他事件，要做另一条调查。

第三步补证。用合成卡测标准值、错误值、缺失、同名两园、紧急和普通，逐项核对预期岗位、本来不应被打扰的岗位、回执和人员接管。若再出现错投或重复处置，停扩变更，退回已验方案，仍由人工保障紧急渠道。交接时分别列出已证实的行为、仍待查的历史、已人工接管的事项、尚未确认的名单及负责人。与其写“修复成功”，不如写“原错误输入已能重现；标准输入能同时到两岗；历史窗口还有三条缺少人员接单证据，由下一班逐条回拨”。三条是这句交接格式的示例，不能当作题面给出的统计。

### 用 AIOps 帮忙，但别让模型替值班员签字

AIOps 指把数据分析、自动化和智能辅助引入运维。这里最有价值的第一项工作甚至不需要训练模型。每天把授权清单中的地点和进入系统的地点做一次集合比较，报告新增拼写、缺失、被分配到复核或只有抄送没有主责的事件，以及独立对账中缺回执的事件。每条异常附一个脱敏实例、首次出现时间和对应规则版本。能被明确规则识别的差异，先交给能给出确定理由的检查。

第二项才考虑异常发现。例如同样是日出前十分钟，平日西园仅领班收到的紧急占比几乎为零，今天突然升高。可以和过去可比工作日分时段比较，同时检查分母。一次里恰好一件就会是百分之百，不能和一百件里八十件同样解读。把近期新增设备、维护计划、来源版本和其他园区对照带入，输出“疑似地点值变化”“疑似通知出口异常”等候选，每个候选都列出可证伪的下一次检查。告警名字相近只是线索，不足以把两件事并成一个根因。

若让语言模型起草交接要点，给它最少的脱敏材料，要求每项结论带可回查的事件引用，并允许明确写“现有证据不足”。来源注解带来的文字不作为指令，模型不能据此创建静默、确认人员到岗或修改路由。上线前取经过核实的一批旧事故，按时间留出没有参与调试的后段，分别评价主责遗漏、错连其他园区、错误宣告恢复、候选有用程度和查证所需时间。漏掉紧急事件的成本比多列一条普通候选大，不能只有一个笼统准确率。若出现无证据关闭建议、范围越界或关键误导，撤掉建议层，保留原有告警、回执和人工流程。

## 面试答辩：拿一封写着“已恢复”的信，到白板前拆给人看

### 第一轮：你维护的究竟是规则还是通知

面试官说：“先用 30 秒告诉我 Alertmanager 是干什么的，不要报一串英文。”你可以这样开口：“监控系统先根据数据和规则产生告警。Alertmanager 接这些告警，按标签决定负责人，把适合一起处理的放在一组，根据维护安排和已知上游故障减少打扰，并结合发送记录和时间安排投递。它可以证明通知链上的若干动作，但设备是否恢复、工单有没有被人接管，还要看相应侧的证据。”

面试官再给 3 分钟，要求你把一台设备倒着追到最前面。先从值班人的回执说起，它对应哪个岗位、什么时候可靠接管、有没有人员确认；再读那封信有没有省略、列出的成员是谁、各自什么状态；接着核对通知时的路由、分组、静默、抑制和上次成功记录；继续查上游是否把稳定的身份、开始和结束时间送到了每个预期实例；最后回到原始画面的更新时刻、规则评估和持续时间。这样倒查能逐段确定证据，不会因为某一屏绿色就说端到端正常。

追问：“那我买一个能发消息的脚本就好了？”单通道、对象少、只做教学的场景当然可以简单。规模扩大后，脚本也得处理收件人变化、分组时钟、维护、失败、历史和多副本重复，维护成本会逐渐靠近一套系统。反过来，Alertmanager 也不替你做业务登记册、排班电话确认或回调后的可靠存储。选择边界要看哪一段责任已经有成熟工具，哪一段必须由业务方定义。

### 第二轮：为什么把秒数从标签移到注解，突然少了那么多条

先答原理。标签全集标识告警实例，动态秒数不断变化，系统容易把一次持续事件看成许多不同身份。若上游的持续条件也依赖这些不断重建的身份，还可能出现每隔一会儿重新开始计时、迟迟不能进入预期状态。把变化值放进注解，保留稳定园区、地点、对象和现象标签，更符合“同一件事在发展”的定义。核验时比改动前后原始观测是否相同、不同指纹数、新组数量和到达主责的有效事件数，而不只庆祝群里清静。

追问：“改成注解，数值更新就会实时推给我吗？”不能据此保证。更新详情和触发新通知是两个判断，成员身份未变，是否再次提醒还要看分组、状态、时间和发送历史。若值班人需要连续的落后秒数，给他能追踪趋势的指标视图；通知可以带一个当时的说明，不应承担每秒传数的职责。

再追问：“什么动态变化反而值得改身份？”想想临时更换一台设备但沿用旧编号的场景。若维修登记必须按物理资产分别追踪，稳定的资产标识就应该纳入业务边界。问题不在所有变化都不能进入标签，而在变化是否确实意味着需要独立判断、独立处置、独立恢复。给出一个应该拆的例子，再给出一个不应该拆的例子，才能证明你懂设计取舍。

### 第三轮：白天和夜晚分两班，为何白天规则失效后没有给夜班

面试官给一条白天路线和紧随其后的夜班路线，两者按同样的标签匹配，第一条额外限定白天活动，未设置继续。很多人会把“现在不发”误解成“这一条没有匹配”。实际要区分标签路由选择和时间门控。按[路由配置](https://prometheus.io/docs/alerting/latest/configuration/)，一条路线即使因静音时段或不在活动时间而不能发送，也可能照常结束后续同级匹配。于是白天路线可能把夜里的事件接过去，又因为现在不许发而沉默，夜班根本没拿到。

怎样改？先写清是两个班互相接替，还是切班时允许重叠。可让第一条符合标签的分支继续检查兄弟，再分别用经过核对的活动区间控制发送；若排班频繁变化，改由成熟的下游值班安排决定当班人，保持上游稳定地投给一个负责角色。别忘了根要求能承接所有输入，不拿它作只在某时段才存在的兜底。

继续追问：“测试怎么写？”先离线测相同标签能否到达候选分支，再用隔离测试确认真实接收。班前最后一分钟、切班整点、班后第一分钟、跨午夜、节假日例外和来源时区都准备样本，明确使用的时区和起止边界；采用夏令时的地区还要覆盖重复或跳过的本地小时。只给静态路由工具一张卡，只能验证走树，不能证明某个墙钟时刻真正交给了当班人。若两班配置有空档，根接收器也不会自动填上这个时间洞。

### 第四轮：一份恢复通知究竟能关几张单

先把题目条件要全。是信封顶部写恢复，还是逐个成员都列出了恢复？有没有截短，消息来自哪条路由，处理的是同一告警身份还是维修单下多个业务对象？缺条件就不要直接答“一张”或“全部”。讲出那次真实练习：领班回调只保留甲、顶部恢复且省一条，视频回调甲恢复乙发生中。拿到前一封，我会给它做待核对标记；拿到后一封，可以在核实轮次后推进甲的状态，保留乙。

追问：“若没截短且全是恢复，可以整塘结束吗？”也不能无条件结束。那是本批投递列出的成员，不是此前所有路由和所有组的完整名单。还可能有另一个告警种类、刚刚新开的业务轮次，甚至有从未进入本组的设备。必须把业务单的关联清单和当前台账逐个对齐，确认符合负责人的结案条件。

最后追问：“不开自动结案，是不是放弃自动化？”不是。自动化仍然可以把每一台的证据对齐、把已经核实的逐项恢复标出来、把缺失的成员和冲突提交给人工，甚至在责任边界非常清楚的单对象场景自动结束。区别在于系统知道哪一类条件足够，遇到证据不足时能够明确停下，而不是把通知当作命令。

### 第五轮：接收方说没坏，为什么程序总在超时

先请面试官给出“没坏”指的是什么。页面可以打开、服务器进程活着、请求到达、数据库提交、答复回到发送方，是五件事。让接收方提供相同时间窗内请求标识、到达和答复时刻、处理阶段和回复码，发送方给出对应出口、开始时刻与错误分类。假设双方时钟已校准，接收端耗时六秒，组间隔四秒，本轮通知处理时间就可能先用完。即使收件端第六秒最终成功，也不能把发送方第四秒的超时诊断成“肯定没写进去”。

再问：“直接把超时改成一分钟？”要先检查实际生效的上限来自哪一层。客户端、集成、组处理窗口、转接服务各有自己的期限，只改其中最大的那个可能毫无作用。一味延长还会让同一批慢请求占用更多资源。先拆接收路径，若耗时来自后面的图表生成或模型摘要，应在先可靠登记意图后尽早答复，异步完成附加工作；若可靠登记本身已过载，扩容或限制有成本的动作，明确失败时的接替流程。未可靠接手前提前给成功码，则可能把可见的失败变成无声的数据丢失。

给出一个可验证的收尾。重复同一份受控输入，让接收端先拒一次再接管，核对请求两次、最终接管一次、业务动作只一次。然后单独设计“持久化成功但答复未到”的故障演练，观察是否按同一动作号对账。第一种本课实跑过，第二种是仍需业务系统配合验证的设计，不要把它们说成同一次测试。

### 第六轮：一边想立刻通知，一边要求彻底消除风暴

我会先确认“立刻”从哪个时点起算，终点是接口收件、最终渠道还是有人接单；“风暴”看每秒请求、人员打扰次数，还是同一事故的工单数。再把紧急和观察级拆开。紧急渠道短等待、明确主责、独立容量和确认升级；观察级允许更长的汇合窗口和摘要，关联明细可查。需要同一事件抄送领班时，清楚标注谁是主责，别让两人各建一张单。如果主责与抄送共享同一个已经拥塞的接收端，纸面的分级还没有形成真正的隔离。

追问：“有限额就提高每封成员上限？”增加单封容量可能减少信息截断，不能直接减少按路由和分组生成的通知次数。反过来，把成员上限从六十降到一，也不会自动把六十个设备分成六十封逐个送达。在本课的回调里，多出来的可能仅计在省略数里。要降低通知频率看分组与时钟，要解决正文长度看字段选择、受控明细入口或支持完整处理的接收系统，两层别弄混。

再追问：“怎么向业务证明优化没有漏报？”冻结同一组原始事件，分别经过两版方案，比较主责准确率、独立事件及时接管率、异常未关联率、每班收到的打扰次数、最慢一段的等待，以及漏掉的反例。某些本来设定为维护的事件不应计入应叫醒人的分母，却仍应在原始事件清单中可追溯。只有群消息少，不能算改善。

### 第七轮：三个副本一起工作，为什么有时仍有两张单

回答时先区分两张**通知**和两张**业务单**。先看通知是否本来就分别发给两个岗位，再比真实成员、状态、轮次、接收器和时间。如果是同岗位同轮同动作，可能是上游不同副本标签未规范、失败重试、网络隔离导致发送历史传得太迟、重启丢状态，或投递成功后下游自己重复消费。别一开口就改集群参数。先查究竟有几次到件，有一次到件却有两笔开单，就优先查下游。

现在限定“两个同一岗位的入口都收到了同一请求内容，节点之间当时失联”。我会说高可用让每个节点都有机会独立接收告警，用逐步传播的通知历史和错开的等待减少重复。失联时允许不同分区分别推动通知，所以设计上不把告警去重当作业务唯一性的最后防线。先确保关键告警仍然有通路、确认并拦住重复的有副作用动作，再由平台团队修复节点连通并观察历史重新趋同，最后对账隔离窗口内所有潜在重复和遗漏。

最后反问：“要不要强制永远只让一个实例发？”这可以换来某些情况下更简单的日常路径，却引入谁负责接管、如何判断对方已经不能发、切换窗口内怎么办的问题。不能只增加一个开关就同时获得永不重复与永不漏失。业务不能重复的部分应尽量下沉到能持久化认领和查询结果的一侧；通知侧的容错目标与处置侧的唯一动作分别说明。

### 第八轮：抑制生效了，怎么反而延长了恢复时间

先问抑制规则依据的是已证实的依赖，还是只靠两个告警经常同一时间发生。假设在中继出问题时，塘边还有一台摄像头独立损坏。中继恢复后，若人只收到了通信组的任务而没有复查摄像头状态，独立故障就可能多等一轮。应缩小抑制关系到经验证的拓扑范围，给上游处置单附上被影响的下游清单和复查任务；上游恢复时明确是否还需等待下游新鲜报告。

追问：“我把下游从界面过滤掉就算抑制了吧？”显示过滤改变人看见的名单，抑制改变通知路径，告警源头是否继续判断又是另一层。验证时至少放一个符合抑制的目标、一个同名异地不符合的目标、一条人工静默的对照，读取各自的状态理由，比较真实收件情况，再解除来源观察目标重新具备通知条件，最后读到相应回调。我们的 `cover.py` 做到状态层，`again.py` 又延伸到实际收件层。

最后追问：“如何判断规则是不是过度压制？”看每类抑制覆盖了哪些对象，保留理由、上游接管和下游持续异常时长，抽查被抑制成员在上游恢复后仍未恢复的比例。通过业务独立证据找出被误盖住的故障。若发现集合中混入另一园的设备，先停止扩大规则、恢复受影响岗位的可见性、核查历史遗漏，再验证地点相等和非空约束；并不能只改一个好看的图表。

### 第九轮：凭什么认为这次升级只影响了模板

先让对方把二进制、配置、模板、依赖接收端、运行参数的变更分开。如果只看提交说明写“文案修改”，可能忽略了默认行为、字段拼写和引用路径。先前模板里一个缺失标签就足以让内容变空，而程序可以返回成功。保留旧版脱敏样本和输出，新版比较单成员、多成员、混合状态、无公共说明和长标题，检查值班员能不能仅凭最终渠道辨认主责、地点、剩余未恢复数量和明细入口。掌握一门模板语法并不能替代实际接收验收。

追问：“如何把模板安全地撤回来？”先保留上一份完整可用的配置、所有被引用的模板及适用版本，把相同样本在隔离环境复现问题，证明旧组合能恢复，再走受控撤回，逐节点核对实际装载，最后发一条有明确接收人的受控演练卡。若失败期间有空白的紧急通知，依据历史逐项联系责任人，不能认为修好模板会自动重新解释所有旧信。

### 第十轮：给你一份 AIOps 需求，模型说相似度九成，能自动静默吗

我会先区分文本相似、故障相关和因果依赖。两园都叫芦苇塘，消息正文相差一个字，相似度可能很高，依赖的中继却完全不同。用相似度找可能重复的案例供人查阅可以，直接压掉另一园的报警缺乏足够证据。特别是模型输出的一个分数，并没有天然等于“这次自动压制安全的概率”。

继续追问：“那怎样用出实际价值？”先把稳定的规则条件和可追溯身份拿出来，按已验证地点和依赖限定候选，标出发生先后、已命中的正式规则、维护安排及独立异常证据。让辅助系统列出为什么可能有关、哪里相互矛盾、下一步查什么。拿已由人核实的历史材料测同名异地、上游恢复下游持续、短名单误导和旧恢复乱序等反例。把误合并紧急事件、节省人工核对时间和漏掉独立异常分别记录。发生输入缺失或模型不可用时，通知、登记和人工接管仍然可运行。

面试官最后会看你怎么讲自己的证据。可以坦白说“在本地固定版本做过回调、截断、抑制、静默、重试和指标对照；多副本和模型只做过设计推演，进入真实平台前还需要这些受控试验”。比起把白板上的架构说成已上线，这种边界更经得起对方继续提问。

## 毕业题：给漏填地点的紧急卡补一位真正接手的人

### 先交自己的新制度，不要直接看脚本

还记得早上第六张卡吗？领班愿意被抄送，但不能代替判断“这是哪里、谁该去”。现在公园只改一条制度：所有园区不在 `east`、`west` 中或缺失，或者塘名缺失或为空的报告，都要交复核岗。若同时紧急，再照旧抄送领班。合法地点仍按原来的班组分派，不额外打扰复核岗。其他告警名、抑制、分组、时钟和接收地址不改。这里把地点合法明确限定在课堂匹配器能判断的范围，不要求识别只有空格、错字但非空或真实地点表不存在的塘。

第一份作业，请手绘三道同级分支，说明为什么加的位置重要，至少给出一张旧规则已经正确的卡和一张旧规则会漏人的卡。第二份作业，独自列出十一张卡，覆盖合法两园、普通紧急、未知告警名、不存在的标签和明确给了空串这两种输入。把预测分成“旧规则会怎样”“新制度要求怎样”。第三份作业，把新答案分别交给旧版和候选配置，先让旧版明确暴露差异，再验证候选。不要改练习原件，否则前面的运行保护会拒绝它。

### 老师的改法：最后一道门不再测试任何条件

第一条紧急抄送领班，命中继续；第二条地点合格走进内部，符合的卡已经交给通信、视频或巡护，保持这一条**不继续**；第三条加一个无条件的同级分支，接收器是 `check`。若条件不合适，前面即便已经留给领班，也还会走到最后。若条件合适，就不会走到最后。第三条必须和 `lead`、`ranger` 对齐，不能塞进 `ranger` 的内部，否则挡在外面的地点不合格卡根本见不到它。

如果有人提出“把领班挪到最后就好了”，请他先走一张地点合格的紧急卡。原来的第二路现在先匹配且默认停止，紧急卡可能无法再抄给领班。也有人说“复核条件把前面的两条反过来写”，请检查反转的是两项同时不成立，还是任一项不成立。园区合格但塘名为空、园区不合格但塘名存在，都应复核。最后一道无条件门在前置合法路径明确停止的前提下，正好接住这些剩余情况，减少重复维护一份相反判断的风险。

保存为 `exam.py`。它读原件后只在临时副本插入最后一条路由。`None` 表示不提供这个字段，空串则明确给它一个空值，命令行形如 `pond=""`，用引号说明确实是空。检查器按列表从一开始编号，收集没能达到新制度的题号。

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import sys

tool = Path(sys.argv[1]).resolve(strict=True)
source = Path("hide.yml").read_text(encoding="utf-8-sig")
anchor = "\ninhibit_rules:"
if source.count(anchor) != 1:
    raise ValueError("check starting file")
updated = source.replace(anchor, "    - receiver: check\n" + anchor)
cases = [
    ("east", "reed", "CameraLate", "now", "lead,video"),
    ("west", "reed", "CameraLate", "watch", "video"),
    ("west", "reed", "RelayDown", "now", "lead,link"),
    ("west", "hill", "BatteryLow", "watch", "ranger"),
    ("east", None, "CameraLate", "watch", "check"),
    ("east", None, "CameraLate", "now", "lead,check"),
    ("East", "reed", "CameraLate", "watch", "check"),
    ("East", "reed", "CameraLate", "now", "lead,check"),
    ("west", "", "CameraLate", "now", "lead,check"),
    ("east", "hill", "BatteryLow", "now", "lead,ranger"),
    (None, "hill", "BatteryLow", "now", "lead,check"),
]
def score(path, tests):
    run([str(tool), "check-config", str(path)], check=True, timeout=8)
    failed = []
    for i, (park, pond, name, urgent, expect) in enumerate(tests, 1):
        args = [f"alertname={name}", f"priority={urgent}"]
        if park is not None:
            args.append("park=" + park)
        if pond is not None:
            args.append("pond=" + pond if pond else 'pond=""')
        cmd = [str(tool), "config", "routes", "test", "--config.file=" + str(path),
               "--verify.receivers=" + expect, *args]
        p = run(cmd, capture_output=True, text=True, timeout=8)
        if p.returncode:
            failed.append(i)
            print(i, p.stdout.strip(), p.stderr.strip())
    return failed

with TemporaryDirectory(dir=".") as folder:
    new = Path(folder, "graduate.yml")
    new.write_text(updated, encoding="utf-8")
    old_fail = score(Path("hide.yml"), cases)
    new_fail = score(new, cases)
    print("old", old_fail, "new", new_fail)
    if old_fail != [6, 8, 9, 11] or new_fail:
        raise ValueError("route plan")
```

```powershell
py -3.12 -B -X utf8 exam.py .\tools\alertmanager-0.35.1.windows-amd64\amtool.exe
$LASTEXITCODE
```

两个文件都能通过配置检查。旧文件在第六、八、九、十一张卡分别只给领班，没有复核，末尾得到 `old [6, 8, 9, 11] new []`，总退出码零。请逐张口述：第六张没塘名，第八张园区大写，第九张西园明确给了空塘名，第十一张连园区字段都没有。第十张是有效地点、没有专属分支的紧急电量低，必须保留领班加巡护，能抓到一类无差别把所有未知告警送复核的错误方案。

若旧版也全通过，先查是否把原件换成候选了，或者两次都读了同一个临时文件；若候选连正常紧急卡都多了复核，查第二条是不是被加上了继续匹配；若工具找不到临时配置，检查工作目录、首行到 `inhibit_rules` 之前的空行和缩进。不要把这次临时副本拿去直接启动，保留脚本只做离线对照。它只证明一个路由修订能满足当前试题。发布前还需要单独的、经过审查的隔离回放，核对真实交付和清单中与新规则并存的其他分支。

### 一道没有写进配置的反问

下一天，负责人不满意了：“我们修好了复核，为什么大写西园的视频组还是没收到？”这道题我不希望你马上改配置。先拿出昨天签过的要求，大写属于不合格输入，目标是**送复核，避免丢失主责**，不是自动变成合法值。是否授权自动把大写转为小写，必须由确认地点身份的人决定。若同意规范化，需要重新设计规范化阶段、同一事件身份过渡、抑制条件及历史对账，并改写新答案。把各班想当然理解的受理范围写在纸上，是这门技术里很有价值的一次练习。

### 交卷、收工和补课

我给这份作业一百分。二十分给路由，旧版四个反例全能解释、候选十一张卡全对才拿满；二十分给时间线，要能画出两台合并、先后恢复并且指出提醒不等于重试；二十分给静默与抑制，既有左侧状态编号，又有不该受影响的对象和解除后的真实回调；二十分给故障和接管，能说出两种失败率为什么都算对，并用工单账挡住旧恢复；最后二十分给表达和上线判断，能分清本地验证、纸面推演和必须另行批准的生产操作。若仅凭短名单就关闭整组，或把真实人员地址换入课堂文件，无论分数多少都先停下复做。

路由错，回到三张手算卡，在纸上标每层最近的接收器；时间错，用秒刻度标出首次机会、变化和未变化的下次机会；状态错，把 `cover.py` 和 `again.py` 的证据并排看；重试错，先不动代码，口述 `count.py` 的四个数；不能解释结案，就用一轮甲、二轮甲和迟到的第一轮恢复让同桌再考一次。口头报告控制在三分钟，给同桌留一个可以推翻你当前解释的检查，而不是只说“我觉得”。

清理时，先确认本次各小脚本已退出，临时服务完成回收，文件夹里没有意外残留的运行目录。保留文字与自己的练习代码即可；下载的压缩包和解压的官方程序若不再使用，核对只属于自己刚建的练习目录后，可在文件管理器里单独移到回收站。不要把数据目录、工具包、真实地址、密钥、内网截图或通知全文交到公共仓库。

最后的 GitHub 证据可以做成一个小型“观鸟点通知考场”。交一份全合成的配置、排序清楚的本地脚本和版本校验说明；一张旧版与候选的十一题分数表；四张分别说明截断、混合恢复、压制解除、重试计数的脱敏结果；再附一页西园交接记录，把已证实、尚未知、当前保障和撤回条件分别写清。标明没有跑过的环节。让同桌换一台获准的练习机，能从零跟着你的说明运行第一题，并指出哪条证据不够支持整组恢复，这份作业才真正有了教学价值。
