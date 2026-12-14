## 实战工作坊：两位校对员都说通过了，博物馆怎么还拿到了错版导览

周五下午，城市博物馆准备发一份双语导览。中文组打开文件，看到新展厅叫“星河”；英文组也看过，名字写成 `Galaxy`。两位都在工作群里回复“通过”。第二天开馆，一位游客按英文导览去找 `Garden`，那是上周就已经撤掉的花园展。负责交付的小何打开 Jenkins，昨晚最后一条流水线是绿色的。

我先请你别查服务器，也别急着责备英文组。两位老师分别通过了什么？送到展厅的又是什么？如果你只能拿出两句“通过”和一个绿色的圆点，还不能把这三个问题连起来。我们今天要做的就是给中间每一次交接补上可以核验的答案。

如果你做过 [Git 的场次和音轨实验](../foundation/git.md#workshop)，请把两份题目分开：那里查的是两项修改合起来还能不能播放，这里即使中英文都正确，也得证明校对员和送货员拿到的是同一本导览。两课分别使用独立目录和不同的合成材料。

这一课可以分三次做。第一天只要纸笔和普通电脑，制作两份导览，亲手把一份校对结果错放到别的批次。第二天看完整流水线怎样分配两张工作台、怎样传送文件、什么时候应该停。第三天再处理控制器恢复、审批过期、多个场馆共用发布入口和监控误报。只做本地演练不需要公司的 Jenkins、不需要任何账号口令，也不会向真实场馆发送东西。

### 把两份导览、两张签字单和一只箱子摆在桌上

拿五张纸。第一张写“第七批：中文花园，英文 Garden”。第二张写“第八批：中文星河，英文 Galaxy”。第三张写“中文已检查”，第四张写“英文已检查”。第五张是一只空箱子的清单。现在你扮演流水线，另一名同学扮演带去展厅的人。一个人练也可以，把纸一张张翻过来。

第一轮，两位老师都在第八批上工作。把第三张、第四张纸交给送货员，再告诉他“去架子上拿最新版”。送货员回来时，手里竟然是第七批。请你拿两张签字单证明他错了。你发现没有，上面连批次都没写。它们甚至可能是上个月的签字单。工作做了不等于工作留下了可核验的证据。

第二轮，给每张签字单补上“第八批”。这时送货员不拿第七批了，但他把第八批的英文文件换成另一张仍写着 `Garden` 的纸。他说：“封面上确实写着第八批啊。”这次又缺什么？缺的是把签字单与具体内容绑定起来的办法。若现场只有两行文字，直接誊在签字单上也行。等导览包含数千条说明，我们希望用一个短得多、容易重新计算的值代表这份材料。

第三轮，中文老师拿到一份中英合订本，逐字检查中文，给整本书记下内容标记甲。英文老师拿到另一本，英文也没有问题，却记下整本标记乙。两个检查都是真的，两份书却不同。现在有没有一份确定的导览能说同时通过了两道校对？仅凭现有材料没有。把中文从一本里抽出来、英文从另一本里抽出来重新装订，已经得到第三份候选，还要按照事先约定的规则重新验证组合结果。

第四轮，两个老师终于检查同一本，标记相同，送货员拿到的也一样。馆长问：“那游客现在已经能看到它了吗？”还是不能回答。我们只走到可以交接的关口，展厅接收、机器加载、游客入口真正显示，都是后面的事。这一点请先写在纸箱背面。今天流水线的终点叫“候选材料已核验”，不叫“正式发布成功”。

### 再算一遍钟表，看看绿色记录为什么可能来自旧稿

手边画一条九点到九点半的时间线。九点整，旧稿第七批开始，制作三分钟，中文校对两分钟，英文校对十一分钟，校对一起开始，最后验收一分钟。九点零二，新稿第八批也开始，制作三分钟，两位老师各花两分钟，最后验收一分钟。暂时假定工作台足够，两个批次互不等待。请写出谁先结束，谁最后结束。

第七批九点零三开始校对，最快的一路九点零五结束，慢的一路九点十四结束，整批九点十五才好。第八批九点零五开始校对，两路九点零七都好，九点零八就能交接。若系统按“谁最后成功，就把谁的文件覆盖到大厅”办事，九点零八游客先看新稿，九点十五反而退回旧稿。你不需要任何测试失败，就已经制造了一次错误回退。

给程序加一把锁，让两人不能同时开箱，会改变结果吗？这里两次交接本来就隔了七分钟，根本没有同时操作。锁能防止同一时刻两个人一起写，却不能保证后面来的就是应该生效的那一版。你还需要有权判断批次先后的一方、明确的目标环境和可比较的发布资格。稍后我们会用几条本地记录把这个区别跑出来。

## 先认清谁在做决定，谁在动手，谁在保存证据

### 从“点一下运行”分出四份身份证

把 Jenkins 当成博物馆的工作安排中心。`Job` 是一项有名字的工作，例如“制作双语导览”。它保存做这件事的方法与要求，不是某一次出货。`Build` 或 `Run` 是这项工作实际发生的一次运行，同一个工作可以今天运行三次、明天运行五次。常见页面上的 `#38` 就像这一项工作里的第三十八张工单，隔壁“制作海报”的第三十八张不是同一张。

再看 `Pipeline`，中文叫流水线，规定制作、校对、合并验收等步骤之间的关系。人可以在网页里定义学习用的流程，也可以把它写进名为 `Jenkinsfile` 的文件，和项目一起评审。它能说明应该怎么做，不能证明某次实际做到了哪里。若要说明“昨晚那次”到底用了哪一版流程，需要找到运行记录关联的定义、参数和来源。今天编辑并保存的新配置，不能倒推昨晚也采用了它。

现在给四个身份分别起名。第一，运行身份，要能在具体的控制器、具体项目下找到某次运行。第二，内容身份，要能确定检查过的文件到底是什么。第三，业务修订，哪一版展览文案应该被采用。第四，交接操作，哪个目标、哪一次经过批准的变更需要留下回执。课堂会先用简短的名字代替正式的唯一标识，别把这四个名字合成一个越来越长、谁也说不清的文件名。

来看两个反例。第八批文案中一个字没动，只是校对流程故障修复后重新跑了一次。运行编号变了，文案身份可以没变。另一方面，某次运行里把已经生成的文件手工改了一个字，运行编号一个没变，文件内容却不再相同。在不同系统之间只传一个构建编号，一旦重跑、迁移或有多个工作参与，就容易迷路。

### 为什么拿到运行编号，控制台却迟迟不出现第一行校对结果

`Controller` 是负责安排工作、保存运行进度和汇总结果的控制器，可以理解成记录并调度各组工作的办公室。`Node` 是 Jenkins 认识的一处执行节点定义，`Agent` 是执行机器上负责与控制器通信并接收工作的代理程序。`Executor` 是能同时让一份相关工作开工的执行位置。请记住，工作台有两张椅子不代表有两套足够的设备。两人可能仍在争同一块磁盘、同一个软件使用名额。

`Queue` 是等待安排的队列。它与正在运行的流水线并非永远互斥。比如某次流水线已经有自己的编号，制作阶段已经完成，做中文和英文校对的两个分支各自要申请合适的执行位置。中文这条已拿到，英文还在排队。此时你问“这次运行开始没开始”，从整条流水线看开始了，从英文的校对命令看还没开始。根本没有一个统一的开始时刻能回答所有问题。

`Label` 是帮助匹配能力的标签。本课稍后用 `gallery-lab` 表示满足教学要求的执行位置。标签只是安排工作的条件，不能替代允许哪些任务使用这台机器的权限措施。若任何人都能改自己的流程并随便写上“正式发布”，仅靠这个名字分组就挡不住不合适的任务。访问限制要在调度授权、机器身份、网络和目标端同时落实。

请你从老师办公室的角度回答：“排队十分钟”最值得先问什么？先定位哪一条运行、哪一次资源申请和哪个阶段，再检查等的究竟是什么。可能还没有匹配节点，可能代理正在启动，也可能压根没有申请执行位置，流程就在等人工输入。把这些状态都叫排队，会引导你去买一堆帮不上忙的机器。

### 我们今天只传三种材料

第一种是候选导览，像装订完的样书。第二种是校对单，每个角色一张，写明本次运行、检查对象、内容指纹和判断。第三种是合并验收单，只有核对两张签字单和样书一致才可以生成。下面的箭头表示文件传递，转弯处不是“控制器又复制出一台电脑”。

```text
制作台（生成候选 guide.json）
  -> 中文台（读候选，写 zh.json 中文校对单）
  -> 英文台（读候选，写 en.json 英文校对单）
候选原件、中文单、英文单
  -> 验收台（重算内容标记，核对身份，写 accepted.json 验收单）
```

图里两条从制作台出去的路都使用同一份候选，不是让中文台改完再交英文台。`zh`、`en` 是这里给中文、英文起的角色代号，文件扩展名 `json` 对应 JavaScript Object Notation，一种用字段名和数值、文字、列表等结构保存资料的文本格式。你接下来会直接看到文件内容，没有学过编程也可以先读字段和对应值。

Jenkins 的职责是安排各张台、递交小文件、收集日志和保存结果。具体“两个展厅编号有没有重号”“英文对应的目标是否正确”由执行节点上的校验程序实现。我们先脱离调度器把后者独立跑通，就像先在桌上试过每一种夹具再把它们装进流水线。这样程序本身有错、有人传错了文件、控制器压根没安排到人，就能逐层拆开。

## 基础实验：先修好每一张工作台，再让 Jenkins 安排人

### 在哪里运行，哪些东西今天绝不会用到

在自己有权限的 Windows 电脑上，用文件管理器新建一个本地空目录 `gallery-lab`。不要放在已有仓库、网盘、共享文档或链接目录里面。进入目录，在地址栏键入 `powershell` 回车。我们只创建自己这次练习的几个小文件，不接网络，不读其他项目，不用外部依赖。全程用普通账户。预留约一百兆字节实验空间就很宽裕，这是给小文件和演练留的余量，不含安装工具或运行完整 Jenkins 的资源。

本地演练选 Python 3.14，程序只用随解释器提供的标准工具。若没装，可以按 [Python 的 Windows 安装说明](https://docs.python.org/3.14/using/windows.html)在个人环境准备这个版本，核对运行入口，关闭并重新打开普通终端。若已有 `python` 命令能明确指向该版本，可以把下文的 `py -3.14` 统一换成它；不要只替换第一条。无需创建公司账号、配置发布口令或先学完一门编程课。

```powershell
Get-Location
Get-Command py -ErrorAction Stop
py -3.14 --version
if ($LASTEXITCODE -ne 0) { throw '先确认解释器版本' }
$gallery = (Get-Location).Path
if ((Split-Path $gallery -Leaf) -ne 'gallery-lab') { throw '核对练习位置' }
if (Get-ChildItem -LiteralPath $gallery -Force) { throw '需要新建的空目录' }
```

前三句依次确认你站在哪里、由哪个程序接到命令、选择的是哪个解释器版本。`$LASTEXITCODE` 是上一个外部程序交还的退出码，按本课约定零表示正常完成，非零先停下来。后两项检查目录名和有没有已存材料。只在第一次开始时做空目录检查，写完文件以后当然不再是空目录。保留这个窗口，后续会用到 `$gallery` 记录的完整路径。

### 第一个文件，一份样书怎样得到短短的一串内容标记

在目录里新建 `gallery.py`。显示文件扩展名，选择纯文本、UTF-8 编码，末尾不能多出 `.txt`。下面三段 Python 代码按出现顺序放在同一个文件里，段与段之间空一行，保留每行开头的空格。先填入第一段。

```python
from hashlib import sha256
from pathlib import Path
import json
import re
import sys

BOOK = {
    7: {"01": {"zh": "花园", "en": "Garden"}, "02": {"zh": "海洋", "en": "Ocean"}},
    8: {"01": {"zh": "星河", "en": "Galaxy"}, "02": {"zh": "海洋", "en": "Ocean"}},
}
ROLES = ("zh", "en")

def require(ok, why):
    if not ok:
        raise ValueError(why)

def save(name, value):
    data = json.dumps(value, ensure_ascii=False, sort_keys=True,
                      separators=(",", ":")).encode("utf-8")
    with Path(name).open("xb") as stream:
        stream.write(data)
    return sha256(data).hexdigest()

def make(revision, fault):
    require(fault in ("clean", "bad-en", "extra"), "unknown sample")
    rooms = [{"id": number, **names} for number, names in BOOK[revision].items()]
    if fault == "bad-en":
        rooms[0]["en"] = "Closed"
    if fault == "extra":
        rooms[0]["note"] = "new layout"
    guide = {"revision": revision, "rooms": rooms}
    print("CANDIDATE", revision, save("guide.json", guide))
```

第一段开头是把需要的工具拿在手上。`hashlib` 提供内容摘要计算，`Path` 让程序用文件路径操作本地资料，`json` 负责在结构化的值和文本之间转换，`re` 稍后用来限制运行编号的格式，`sys` 用来取命令行参数和交还退出码。这些都是标准库。`BOOK` 是教师独立给出的两版核对标准，两个展厅的编号分别是 `01` 与 `02`，二号厅在两版里都仍叫海洋。

这里先承认一个实验边界。样书也是从这份教师标准生成的，故意改错后再检查，能验证检查器能不能发现这类偏差。假如 `BOOK` 里最初就把花园翻译错了，生成和检查会一起错，程序发现不了。它不是两位真实翻译独立审核过的语言标准。真正的交付应该把批准的词表、作者交来的文件和检查程序分别记录来源，不能让同一个人随意修改三者再自行证明自己正确。

`require` 是我们写的小助手，不满足约定就抛出错误，后面的成功动作不再执行。`save` 把要写的值按固定选项排成文本，保留中文，给字段排序，去掉不必要的分隔空格，再用统一编码转成字节。字节先理解成文件真正存放的一串数。`xb` 里的 `x` 要求目标名还没有文件，`b` 表示按字节写。旧文件已经在那儿时，我们宁愿让练习失败，也不悄悄覆盖上次材料。

`sha256` 使用安全散列算法家族中的一种方法，把这一串字节算成固定长度的摘要，`hexdigest` 把它打印成六十四个十六进制字符。可以用它核对两份文件的字节是否符合预期。即使只是在文字后多了一个换行，内容摘要通常也会变。反过来，两边摘要相同不能证明谁制作了文件、谁授权使用，更不是有权发布的签字。参阅 [Python 摘要计算](https://docs.python.org/3.14/library/hashlib.html)。

最后的 `make` 支持三种样本。`clean` 不改动标准，`bad-en` 把一号厅英文换成 `Closed`，即“已关闭”；`extra` 给第一间展厅多放一个布局备注，双语名称都没改。我们特意准备第三种情况，因为“两个校对结果都通过，整份内容却换过”比明显的错词更能考验最后的交接。

### 第二段代码，校对不是见到文件就签字

现在在 `gallery.py` 末尾追加下面这段，`def` 前面顶格。读取导览时先保留原始字节，再解析要看的字段。不要把查过的内容处理完重新排版，再对重新生成的另一份文件计算摘要。

```python
def read_guide(revision):
    raw = Path("guide.json").read_bytes()
    guide = json.loads(raw.decode("utf-8"))
    require(type(guide) is dict and set(guide) == {"revision", "rooms"}, "shape")
    require(type(guide["revision"]) is int and guide["revision"] == revision, "edition")
    rooms = guide["rooms"]
    require(type(rooms) is list and len(rooms) == len(BOOK[revision]), "room count")
    require(all(type(item) is dict and type(item.get("id")) is str
                for item in rooms), "room format")
    by_id = {item["id"]: item for item in rooms}
    require(set(by_id) == set(BOOK[revision]), "room ids")
    return by_id, sha256(raw).hexdigest()

def proof(run, revision, role, digest):
    return {"run": run, "revision": revision, "role": role,
            "digest": digest, "verdict": "pass"}

def review(run, revision, role):
    require(role in ROLES, "role")
    rooms, digest = read_guide(revision)
    for number, names in BOOK[revision].items():
        require(rooms[number].get(role) == names[role], role + " mismatch " + number)
    save(role + ".json", proof(run, revision, role, digest))
    print("CHECKED", role, run, digest)
```

`read_guide` 先核对最外层结构，必须有文案版号 `revision` 和房间清单 `rooms`。版号是整数并与本次要求相符。清单长度必须跟标准一致，每个元素是带字符串编号的记录。然后以编号为键把房间整理成可查的字典。若两个房间都写成 `01`，字典里同一个位置可能只留下后一个，但编号集合和教师标准已经不同，检查就会失败。只有检查完数量与编号集合，后面才按房间找文字。

请思考一个反例。学生说“只看编号集合够了”，我递给他三个房间：`01`、`02`、`02`。集合里还是两个不同编号，重复那一条却不该存在。若只看总数，另一个学生又递来两个 `01`。两个检查并用，在本课固定标准、每个编号只能出现一次的前提下，才能挡住这两种错误。

`proof` 组装一张校对单，包含运行号、修订号、谁在检查、文件摘要和 `pass` 这个通过结论。`review` 对照指定语言逐间查看，全部符合才写校对单。中文组只负责核对中文值，英文组只负责核对英文值。两边都能接受附加布局备注是有意设计的，并不意味着未知字段在所有生产入口都应被接受。若布局本身影响安全或展示，必须另配一项受控检查，不可拿词表检查代替。

这里还有个稍深的问题。为什么我们不把某一组的结果写成“中文通过了”就结束，还要算整本导览的摘要？因为我们约定验收同一份合订本，不能允许一本书里的中文与另一本书里的英文拼成从未被完整检查的新文件。若团队真正的发布单位是两个互相独立的文件，就要分别给它们算身份，在总清单里规定允许的组合和兼容性。交接形式由交付合同决定。

### 第三段代码，最后一位同学必须重新拿到原件

继续追加最后一段。`accept` 不从收到的校对单里直接抄出一句“通过”。它从原件重算摘要，按照本次指定的运行号、修订号和两个固定角色，各自推导出应该收到的那张单，再与实际文件逐项比较。缺一项、角色跑错、批次跑错、摘要不符、多出未约定字段，都不能悄悄接收。

```python
def accept(run, revision):
    _, digest = read_guide(revision)
    for role in ROLES:
        item = json.loads(Path(role + ".json").read_text(encoding="utf-8"))
        require(type(item) is dict and type(item.get("revision")) is int,
                "proof format " + role)
        expected = proof(run, revision, role, digest)
        for key, value in expected.items():
            require(item.get(key) == value, "wrong " + role + " " + key)
        require(set(item) == set(expected), "proof fields " + role)
    receipt = {"run": run, "revision": revision, "digest": digest,
               "checks": list(ROLES), "decision": "candidate-only"}
    save("accepted.json", receipt)
    print("ACCEPTED", run, revision, digest)

def main(args):
    require(len(args) in (3, 4), "action run revision [sample-or-role]")
    action, run, edition, *rest = args
    require(re.fullmatch(r"[A-Za-z0-9_-]{1,40}", run), "run id")
    require(edition in ("7", "8"), "unsupported edition")
    revision = int(edition)
    if action == "make" and len(rest) == 1:
        make(revision, rest[0])
    elif action == "review" and len(rest) == 1:
        review(run, revision, rest[0])
    elif action == "accept" and not rest:
        accept(run, revision)
    else:
        raise ValueError("arguments")

if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except (OSError, ValueError) as error:
        print("STOP", error, file=sys.stderr)
        sys.exit(2)
```

`main` 是这里的分派员。命令行第一项说明是制作、校对还是验收，第二项给本次短运行编号，第三项给第七或第八批。制作还要跟一个样本名，校对要跟语言，验收不跟第四项。`sys.argv[1:]` 取程序名后面的参数；`[A-Za-z0-9_-]` 在这里规定只接受英文字母、数字、下划线、连字符，长度限制在一至四十。正式 Jenkins 的工作名可能含斜杠、空格和非英文字符，本题用的是给这一项实验工作选的短编号，不是把任意工作完整路径直接塞进这条规则。

若出现文件读写或样本校验错误，最后几行把 `STOP` 和原因交给错误输出，再用 `sys.exit(2)` 把失败交给调用方。若是另外的程序错误，没有被这两种异常捕获，也可能以别的非零状态结束。我们要区分“预期的校验拒绝”和“别的地方出了故障”，因此后面的检查不能只写“反正不是零就算实验成功”。

再问一遍安全边界。校对单是可读可写的练习文件，格式检查不等于防伪。这些文件来自本地受控样本，我们没有对任意外来数据做体积限制、重复字段名检查、来源签名和不可信路径处理。若同一个人能换掉导览、校对单和这段验收程序，他完全有能力把三个结果一起改掉。生产要隔离角色与写权限，使用受控的校验逻辑和可信结果来源。这里不向任意用户提供文件上传服务。

先试一次不修改磁盘内容的入口检查。下面故意少给参数。`-B` 要求解释器不为导入的模块写字节码缓存，`-X utf8` 让本次解释器按统一的 UTF-8 模式运行。若你的终端中文显示有问题，优先对照英文错误标记和文件内容，不要为了显示效果把源文件改成不确定的字符编码。

```powershell
py -3.14 -B -X utf8 .\gallery.py
$probeStatus = $LASTEXITCODE
if ($probeStatus -ne 2) { throw '检查文件是否保存完整及第一条错误' }
```

预期看见 `STOP action run revision [sample-or-role]`。如果打印的是找不到程序文件，请先读错误文本，即使解释器也交回了二也不算验证成功。若是缩进错误，检查三段代码的函数声明是否顶格、有没有漏掉一段。若程序直接返回零，检查末尾 `if __name__` 那一组是否也保存进去了。能准确拒绝不完整的要求，才开始下面的正常流程。

## 第一轮完整交付：用四次调用换一张可信度有限的验收单

### 先在同一个目录把四步走通

现在你是调度员。给本次运行起名 `R81`，约定使用第八版正常样本。从仍位于 `gallery-lab` 的原终端执行下面整段。若不小心关过窗口，可以重新进入这个包含脚本的目录，核对路径后单独执行 `$gallery = (Get-Location).Path` 恢复变量，不再运行空目录检查。

```powershell
$worker = Join-Path $gallery 'gallery.py'
$desk = Join-Path $gallery 'check-81'
if (Test-Path -LiteralPath $desk) { throw '本轮需要全新的工作目录' }
New-Item -ItemType Directory -Path $desk -ErrorAction Stop | Out-Null
Push-Location -LiteralPath $desk -ErrorAction Stop
try {
  py -3.14 -B -X utf8 $worker make R81 8 clean
  if ($LASTEXITCODE -ne 0) { throw '制作失败' }
  py -3.14 -B -X utf8 $worker review R81 8 zh
  if ($LASTEXITCODE -ne 0) { throw '中文检查失败' }
  py -3.14 -B -X utf8 $worker review R81 8 en
  if ($LASTEXITCODE -ne 0) { throw '英文检查失败' }
  py -3.14 -B -X utf8 $worker accept R81 8
  if ($LASTEXITCODE -ne 0) { throw '联合验收失败' }
  Get-Content -LiteralPath .\guide.json -Encoding UTF8
  $paper = Get-Content -LiteralPath .\accepted.json -Raw -Encoding UTF8 | ConvertFrom-Json
  $actual = (Get-FileHash -LiteralPath .\guide.json -Algorithm SHA256).Hash
  if ($actual -ine $paper.digest) { throw '导览摘要核对失败' }
  $paper
} finally {
  Pop-Location
}
```

`Join-Path` 让文件名与目录按系统的路径规则接起来。`$worker` 始终指向刚写好的程序，`$desk` 是这次工作的目录。`Test-Path` 先检查它是否已存在。`New-Item` 在确认没有旧目录后创建目录，`Out-Null` 只是省去一份不需要打印的对象。`Push-Location` 记住原位置并进入新目录，`finally` 里用 `Pop-Location` 回去，即使中途因失败离开也不把下一轮同学留在错误的工作台。

每一步的调用形式是“程序、动作、本次运行、文案版号、必要的额外信息”。制作内容不把运行号写进展厅介绍，因此重新跑同一版的正常导览可以得到相同字节。运行号单独记在校对单和验收单上，阻止旧任务的签字单混进来。请你在屏幕上找到四个标记：`CANDIDATE` 是已生成候选，两个 `CHECKED` 分别是中文与英文核对，`ACCEPTED` 是合并验收完成。四行应该携带同一个六十四字符的摘要。

最末尾几条命令是在做第二个人的核对。`Get-Content` 读取文件，`-Raw` 将整份内容读成一段文本，`ConvertFrom-Json` 把验收单按字段拆开。`Get-FileHash` 独立重新计算内容摘要，Windows 打印时字母常是大写，Python 的结果是小写，所以这里用不区分大小写的不等比较 `-ine`。不要求学生目测整整六十四个字符，也不能只比较头尾几个。若两个程序都正确却算出不同结果，先看文件在这中间有没有被编辑器另存、换行或重新编码。

这份固定样本正常运行时，我得到的内容如下。这里的输出用于比对，不需要手工创建或改写导览。

```json
{"revision":8,"rooms":[{"en":"Galaxy","id":"01","zh":"星河"},{"en":"Ocean","id":"02","zh":"海洋"}]}
```

本轮保存的文件最后没有额外的换行，摘要为 `807bab3cdd7d4106df52caab20698fe93f6cc7c023b507e4ecc359d905df1745`。若你使用同样的样本、字段、编码与程序，应该能够复算。请把 `decision` 后面的 `candidate-only` 也读出来，它的意思是仅验收候选。实验里连向展厅传文件的命令都没有，不能从这个结果声称游客已经拿到了新版。

### 先别换成 Jenkins，给自己一次拒绝覆盖旧文件的机会

重新执行同一个 PowerShell 代码块，应在目录预检处停住。这是我们主动设置的保护，不是第二次运行的内容校对失败。若你想练习程序自己的拒绝覆盖能力，在原目录执行下面一小段。它只使用刚才确认属于本次练习的工作台。运行前确保 `check-81` 中确实有刚才的 `guide.json` 与验收单。

```powershell
Push-Location -LiteralPath $desk -ErrorAction Stop
try {
  $before = (Get-FileHash -LiteralPath .\guide.json -Algorithm SHA256 -ErrorAction Stop).Hash
  py -3.14 -B -X utf8 $worker make R82 7 clean
  $again = $LASTEXITCODE
  $after = (Get-FileHash -LiteralPath .\guide.json -Algorithm SHA256 -ErrorAction Stop).Hash
  if ($again -ne 2 -or $before -ne $after) { throw '拒绝覆盖实验不符' }
  (Get-Content .\accepted.json -Encoding UTF8 -Raw | ConvertFrom-Json).run
} finally {
  Pop-Location
}
```

你应该看见 `STOP` 和文件已存在的相关原因，最后仍是 `R81`。本次操作明明失败，目录里却有一份结构正确、内容正确、摘要也正确的验收单。这道小题非常关键。若另一份后续脚本只要扫描到 `accepted.json` 就宣布本次成功，会不会把失败的 `R82` 判成已经通过？会。这正是静态工作台留下的旧文件容易造成的假象。

我们采用两条相互补充的防线。每一次工作使用全新的目录，文件已存在就停止；每一次验证还要求材料身份属于当前运行。只做前者，交接时仍可能有人拿错归档；只做后者，老文件还可能挤满磁盘或混进过宽的归档路径。结束这一轮后可以保留 `check-81` 作为下一轮的正常对照，不要往它里面再填样本。

## 故障实验：让每一组各用各的桌子，把交接错误留在现场

### 交给你一份实验合同

现在新开四张工作台，分别叫 `bake`、`zh`、`en`、`final`，对应制作、中文、英文、验收。它们不能直接看见别人目录里的结果，只允许调度程序把指定文件传过去。这是本地目录模型，不是操作系统权限隔离。我们故意用同一个解释器、同一个工作程序，消除工具版本的干扰，专门观察文件传递和退出码。

一共跑六轮。第一轮从头到尾正确，第二轮文案里有一个英文错词，第三轮给英文组另一本布局不同的导览，第四轮用以前的英文校对单，第五轮英文组做完却没有送出校对单，最后一轮重新恢复正常。请先写出每次第一个有理由停止的工作台。特别是第三轮，中文和英文各自看到的名字都没错，到底应该在哪里拒绝？

在 `gallery.py` 旁边另建 `drill.py`，以下两段按顺序保存进新文件。先看负责开工和传件的部分。程序只会用当前的解释器启动自己写的校对程序，不向网络发送请求。每次演练用操作系统分配的独立临时目录，离开时尝试清理，结果以本地打印为主。

```python
from pathlib import Path
from tempfile import TemporaryDirectory
from shutil import copyfile
from subprocess import run
import json
import sys

WORKER = Path(__file__).resolve().with_name("gallery.py")

def check(ok, message):
    if not ok:
        raise AssertionError(message)

def call(desk, args, error=None):
    p = run([sys.executable, "-B", "-X", "utf8", str(WORKER), *args.split()],
            cwd=desk, capture_output=True, encoding="utf-8", timeout=15)
    if error is None:
        check(p.returncode == 0, args + ": " + p.stderr)
    else:
        check(p.returncode == 2 and "STOP " in p.stderr and error in p.stderr,
              args + ": " + p.stderr)
    print(desk.name, args, p.returncode, error or "ok")

def move_copy(src, dst, name):
    check(not (dst / name).exists(), "stale " + name)
    copyfile(src / name, dst / name)
```

`Path(__file__)` 找到当前演练程序的位置，`with_name` 用同一个目录里的另一个文件名得到校对程序的位置。每一桌要在自己的目录里开工，所以不能指望输入一个相对文件名就总能找到脚本。`sys.executable` 是正在运行这份演练的解释器。`run` 启动一份独立进程，交给它固定的参数列表，`cwd` 指定它工作时所在的目录。没有把用户输入当作整行系统命令执行。这里按空格分开参数只适合我们写死的简单样本，带空格的真实数据要作为完整的单个参数传递。

`capture_output` 收下普通输出和错误输出，`returncode` 是那一次进程结束后的状态。`timeout=15` 给每次子进程设十五秒的等待限制，不是整场实验十五秒。若本机过慢触发了超时，不算成功模拟了文案错误。`check` 不满足就明确报错，不会把任何失败都当成跑过测试的证据。特别是预期拒绝的时候，还要求退出码为二、错误文本包含 `STOP` 和本次指定的线索。

`move_copy` 名字里虽有“移动”，做的其实是保留原件并给另一桌复制一份同名字节。复制前先检查目标名是否已存在。这里假定临时目录只由本次程序按顺序修改，不提供并发防覆盖保证。真正的 Jenkins 交接将使用平台的文件传递步骤，后面再讲它们和这个小函数的不同。

### 由调度员逐一改变条件

现在追加第二段。先找 `if mode == "split"`。那是唯一故意让英文组再制作一份导览的地方。制作所用的第八版、运行编号、两个展厅的名字都没变，只有文件里多了一条备注。请把这个细节和签字单上的摘要连起来。

```python
def scene(mode):
    with TemporaryDirectory() as tmp:
        root = Path(tmp)
        bake, zh, en, final = [root / name for name in ("bake","zh","en","final")]
        for desk in (bake, zh, en, final):
            desk.mkdir()
        sample = "bad-en" if mode == "typo" else "clean"
        call(bake, "make R83 8 " + sample)
        for desk in (zh, final):
            move_copy(bake, desk, "guide.json")
        if mode == "split":
            call(en, "make R83 8 extra")
        else:
            move_copy(bake, en, "guide.json")
        call(zh, "review R83 8 zh")
        move_copy(zh, final, "zh.json")
        if mode == "typo":
            call(en, "review R83 8 en", "en mismatch 01")
            check(not (en / "en.json").exists(), "bad proof")
            check(not (final / "accepted.json").exists(), "stop not honored")
            return
        previous = "R40" if mode == "old" else "R83"
        call(en, "review " + previous + " 8 en")
        if mode != "lost":
            move_copy(en, final, "en.json")
        expected = {"old": "wrong en run", "lost": "en.json",
                    "split": "wrong en digest"}.get(mode)
        call(final, "accept R83 8", expected)
        receipt = final / "accepted.json"
        check(receipt.exists() == (mode == "ok"), "receipt boundary")
        if mode == "ok":
            data = json.loads(receipt.read_text(encoding="utf-8"))
            check(data["checks"] == ["zh","en"] and data["run"] == "R83"
                  and data["decision"] == "candidate-only", "receipt fields")

for mode in ("ok", "typo", "split", "old", "lost", "ok"):
    print("CASE", mode)
    scene(mode)
print("PASS: six local scenes")
```

`TemporaryDirectory` 在这里像一座随用随开的临时校对室，`with` 结束时会尝试收起整座临时室。`mkdir` 创建四个不同的子目录。有人问：“既然各自有自己的工作台，是不是已经证明可以同时执行？”没有。这份程序仍然按代码的顺序逐个调用，它检验的是各阶段是否只依赖明确交付的文件，真正并发时的调度、资源争用和中断时点，还没有测到。

另一个值得核查的约定是 `typo` 分支。英文检查按计划失败时，程序先验证没有留下英文通过单，也没有最终验收单，然后直接结束这一轮。它不去执行最后一个本来没有资格执行的步骤。`lost` 则不同，英文校对实际通过了，只是调度员漏传了那张单，我们要让最后的验收者自己发现资料不完整。

在根目录执行下面两行。不要在 `check-81` 目录里另存一份程序。若不确定当前位置，用 `Get-Location` 确认，`Get-ChildItem -File` 看根目录里是否同时有两份程序。

```powershell
py -3.14 -B -X utf8 .\drill.py
if ($LASTEXITCODE -ne 0) { throw '故障实验本身没有达到预期' }
```

你应该看到六个 `CASE` 开头的分组。下面给出每一轮最值得截图的证据，省去重复的开工行。右边的错误关键字是调度员已经在实际子进程错误中匹配到的预期片段，不是完整的程序原始堆栈。

| 这一轮 | 第一个挡住交接的地方 | 关键证据 | 可以排除的误判 |
|---|---|---|---|
| 正常 `ok` | 没有 | 最后三步均返回零，验收单存在 | 四张桌子不共享目录也能完成 |
| 英文错词 `typo` | 英文台 | `en mismatch 01`，退出二 | 并非校对单传输失败 |
| 两份样书 `split` | 验收台 | 两次校对均为零，`wrong en digest` | 两个绿色检查不等于同一份材料 |
| 旧通过单 `old` | 验收台 | 文件内容一样，`wrong en run` | 不是样书摘要变化 |
| 单子没送到 `lost` | 验收台 | 英文台正常，验收时缺 `en.json` | 不是英文内容错误 |
| 恢复 `ok` | 没有 | 重新生成本轮通过单 | 正常流程没有被上一轮污染 |

最后一行应该是 `PASS: six local scenes`，即六个本地场景都符合各自预期。这里有四次故意失败，为什么调度演练最后却交回零？因为它的任务是验证“错误时必须拒绝”，而正式交付那条流水线的任务是产出合格候选。两个任务的成功条件不一样。如果有人把这个演练程序放进正式流水线，见它成功就不再校验当次真实制品，那又是把两种成功混在了一起。

### 用一个反向试验检查这些测试有没有牙齿

在另一个专用练习目录复制两份源程序，原件保留。找到 `gallery.py` 里 `for key, value in expected.items():` 下面的核对，把它临时改成只在键名不是 `digest` 的时候核对。具体做法是，在原来那句 `require(item.get(key) == value, ... )` 上方添加与它相同缩进的 `if key != "digest":`，再把原句向右缩进四个空格，后面的字段集合检查位置不变。

在副本里重新运行 `drill.py`。哪一轮应该把刚删掉的保护抓出来？`split`。现在验收程序仍然有两个角色、正确的批号和运行号，字段集合也齐全，错误的内容摘要却被跳过。它会错误地交回零，调度员因为本应收到一条拒绝而没有收到，抛出 `AssertionError`。如果程序反而跑到最后成功，先确认你修改的那份文件是不是演练程序所在目录旁边的那份，再核对第三轮确实制作了附加备注版本。

请恢复逐个比较全部字段的原程序，再跑完整六轮。保留一次失效、一次修复的对照就够了。临时演练目录在程序结束时自行清理，源文件副本和保存的输出由你自己管理。若本机限制创建临时目录，或者某个查看程序占住了文件，处理的是本机路径与权限问题，不应把它解释成验收程序成功识别了一次漏传。

## 把纸上调度变成一份可读的 Jenkinsfile

### 为何这份实验选择本地组装，不让你先连公司的仓库

你现在已经有一份可以独立测试的校对程序。正式工程更常见的做法是把程序、测试和流水线放进同一次经过评审的源码修订，由受控的执行节点取出一致的版本。为了不让第一轮平台练习依赖远程仓库、访问令牌或安装额外的源码插件，本课用一个小模板把刚才的程序原文嵌入流程。保存和生成文件这两步不需要运行 Jenkins。

先约定几件容易混淆的事。这份流程文件是声明式流水线，外层用 `pipeline` 组织，里面部分语法来自 Groovy 语言，其他词由 Jenkins 插件解释。一个普通 Groovy 解析器即使能读懂括号和引号，也不能证明实际平台有这些步骤、参数受支持、脚本能够通过沙箱或工作台真的可用。要验证后面这些，必须在获准的独立 Jenkins 实验环境运行。没有这个条件的同学仍可以做本地实验、生成文件、按文中的题目推演，把平台结果一栏留作待验证。

模板里有一个故意保留的空位 `__GALLERY_WORKER__`，英文意思是等待放入导览校验程序。它不能直接当成最终流程去运行。先在 `gallery-lab` 根目录创建文本文件 `gallery.tpl`，保存以下完整模板，不要手工把程序粘进中间。

```groovy
pipeline {
  agent none
  options {
    skipDefaultCheckout(true)
    disableConcurrentBuilds()
    disableRestartFromStage()
    timeout(time: 12, unit: 'MINUTES')
  }
  parameters {
    choice(name: 'SAMPLE', choices: ['clean', 'bad-en'], description: 'Gallery exercise')
  }
  stages {
    stage('Pack') {
      agent { label 'gallery-lab' }
      options { timeout(time: 4, unit: 'MINUTES') }
      steps {
        dir("pack-${env.BUILD_NUMBER}") {
          sh 'test ! -e gallery.py && test ! -e guide.json'
          writeFile file: 'gallery.py', encoding: 'UTF-8', text: '''__GALLERY_WORKER__'''
          sh 'python3 -B -X utf8 gallery.py make "$BUILD_NUMBER" 8 "$SAMPLE"'
          stash name: 'sample', includes: 'gallery.py,guide.json'
        }
      }
    }
    stage('Check both') {
      parallel {
        stage('Chinese') {
          agent { label 'gallery-lab' }
          options { timeout(time: 4, unit: 'MINUTES') }
          steps {
            dir("zh-${env.BUILD_NUMBER}") {
              sh 'test ! -e gallery.py && test ! -e guide.json && test ! -e zh.json'
              unstash 'sample'
              sh 'python3 -B -X utf8 gallery.py review "$BUILD_NUMBER" 8 zh'
              stash name: 'zh-slip', includes: 'zh.json'
            }
          }
        }
        stage('English') {
          agent { label 'gallery-lab' }
          options { timeout(time: 4, unit: 'MINUTES') }
          steps {
            dir("en-${env.BUILD_NUMBER}") {
              sh 'test ! -e gallery.py && test ! -e guide.json && test ! -e en.json'
              unstash 'sample'
              sh 'python3 -B -X utf8 gallery.py review "$BUILD_NUMBER" 8 en'
              stash name: 'en-slip', includes: 'en.json'
            }
          }
        }
      }
    }
    stage('Accept') {
      agent { label 'gallery-lab' }
      options { timeout(time: 4, unit: 'MINUTES') }
      steps {
        dir("accept-${env.BUILD_NUMBER}") {
          sh 'test ! -e gallery.py && test ! -e guide.json && test ! -e zh.json && test ! -e en.json && test ! -e accepted.json'
          unstash 'sample'
          unstash 'zh-slip'
          unstash 'en-slip'
          sh 'python3 -B -X utf8 gallery.py accept "$BUILD_NUMBER" 8'
          archiveArtifacts artifacts: 'guide.json,zh.json,en.json,accepted.json', fingerprint: true
        }
      }
    }
  }
  post {
    always {
      echo "Gallery candidate exercise: ${currentBuild.currentResult}"
    }
  }
}
```

模板里的四个工作目录使用不同前缀，再附上运行编号。一个分支叫 `zh-81`，另一个叫 `en-81`，即使用了同一台机器也不靠互相读取“隔壁桌”交接。每一张新桌子先用 `test ! -e` 检查约定的文件尚不存在。这里要求受信任、专供练习的空白工作区，不能把这几句存在性检查当成对任意共享目录的安全隔离。

### 用已经核对过的本地程序填好这一个空位

在根目录新建 `assemble.py`，代码如下。只读自己写的两份文本，只写一份新的流程文件。请先确认 `gallery.py` 中的摘要判断已经恢复，不能把刚才为测试而故意改坏的副本拿去生成流水线。

```python
from pathlib import Path

template = Path("gallery.tpl").read_text(encoding="utf-8-sig")
worker = Path("gallery.py").read_text(encoding="utf-8-sig")
marker = "__GALLERY_WORKER__"
if template.count(marker) != 1:
    raise ValueError("expected exactly one marker")
if "'''" in worker or "\\" in worker:
    raise ValueError("worker requires a different quoting scheme")
with Path("Jenkinsfile").open("x", encoding="utf-8", newline="\n") as handle:
    handle.write(template.replace(marker, worker.rstrip("\n") + "\n"))
print("READY: Jenkinsfile")
```

`utf-8-sig` 在读取这里的纯文本时也能处理开头可选的字节序标记。模板里占位符只能出现一次。后面的检查专为本题三单引号包裹的简单文本设计，若程序中本身已经有连续三个单引号或反斜杠，直接嵌进去可能截断或改变原文，所以先拒绝。它不是通用源码转义器，别拿它包装任意外部代码。`open("x")` 让生成器不覆盖已经存在的 `Jenkinsfile`。若以后要换模板，先把原版本保存到独立学习副本，再到新目录复做。

在根目录运行。`Select-String` 在生成结果里找几个让人放心或该停手的文字。`-SimpleMatch` 按字面查找，不把括号解释成匹配语法。

```powershell
py -3.14 -B -X utf8 .\assemble.py
if ($LASTEXITCODE -ne 0) { throw '组装没有完成' }
Select-String -LiteralPath .\Jenkinsfile -SimpleMatch -Encoding UTF8 -Pattern '__GALLERY_WORKER__','def review','def accept','archiveArtifacts'
Get-FileHash -LiteralPath .\Jenkinsfile -Algorithm SHA256
```

应该先看到 `READY: Jenkinsfile`。搜索结果中能看到校对函数、验收函数、归档步骤，不能再有原占位符。最后给出的是流程定义文件的摘要，和前面那份导览摘要当然不应当混为一谈。还要打开成品看一眼，程序第一行应紧接在 `text:` 后面那组三个单引号中，程序末尾下方有独立一行三个单引号。若语法高亮从这里一直延续到最后，先核查引号与文件编码。

## 沿着一份候选读流水线，别急着背整张语法表

现在打开刚生成的文件。找到 `Pack`，手指按在校对程序开头，就当书里夹进来一张折好的大地图。我们前面已经走过地图上的路，这一遍只读谁把它交给谁。看不懂一行时，先问三个具体问题：这时有没有拿到一张工作台，手里应该有什么文件，失败以后还能不能走到验收？

### 开工前先算好谁在占座

`pipeline` 把整份声明式流程围在一起。所谓声明式，是先按约定的层次写清由谁执行、分成哪些阶段、各自做什么，再由 Jenkins 按这些规则安排。`stages` 放阶段清单，一个 `stage` 给其中一段命名，`steps` 里才是这一段准备依次采取的动作。你若把两段校对的动作都写进同一个顺序列表，就算每个动作的名字里都写了“同时”，也仍是先做完一件再做下一件。

最上面的 `agent none` 我会让你圈起来。它说整条流程不预先占用一张通用工作台。制作、两位校对员和验收处分别用自己的 `agent` 申请匹配标签的节点。外面的 `Check both` 是把两位校对员组织在一起的阶段，由里面两条支线分别取用工作台。在这套写法里，制作结束就归还它所申请的位置，接下来两条支线才有机会接手；这不代表制作目录里的文件会被自动删除，更不代表下一位一定坐在同一张桌前。

想象现在只剩一台教学机，只有一个执行位置。两条支线都能申请，谁先拿到谁先做，另一个等着。只要各自的时间够长，先拿到的能够归还位置，两条仍有机会都完成。请把这句话和“我给整条流程占住唯一位置，再在内部去申请另外一张同标签的台”比较。后一种结构中，外层工作还在等内部工作完成，却一直占着别人完成工作所需的唯一位置。再等十分钟并不会凭空长出一个位置。先画出持有关系，你比看一百行重复等待提示更接近答案。

`options` 表示一组运行规则。`skipDefaultCheckout(true)` 要求不要在分配到节点后照默认行为再把配置的源码签出到工作区。本课把经过检查的材料随定义带入，不依赖从仓库取工作文件。改成仓库管理的流程时要重新考虑：控制器或相关组件得先取得流程定义，才能执行这条声明；它不是“从开头就完全不读取任何源码”的屏障。流程里需要的其他程序还得另行取得并确定出处。

`disableConcurrentBuilds()` 让同一项工作的运行排队，避免两轮同时在这项工作里做事。它不会把另一项英文宣传工作、另一个分支项目、另一套控制器一起管起来。前面九点零八和九点十五的纸面题，在同一个项目启用这条规则后不再按原先的并发假设进行；换成两个都能交货的项目，问题马上回来。能否覆盖大厅版本，绝不能把判断权寄托在这一个选项上。

`disableRestartFromStage()` 关闭声明式流水线从指定阶段重跑的入口。本课希望一份新运行从制作开始拿齐两张新单。它没有禁止另起一次完整构建，也没有关闭控制器重启后的流程恢复。一个是人请求从中途另开一次工作，另一个是原工作在中断后尝试接着做。这两种情况在值班电话里都常被说成“重启一下”，收到电话先把操作对象问清楚。

### 四分钟到底从什么时候开始扣

请把鼠标停在两处 `timeout` 附近。`time` 是数量，`unit` 是单位，这里 `MINUTES` 代表分钟。最上面的十二分钟给整条流程的受控执行范围使用，制作、中文、英文、验收各自还有四分钟阶段预算。它们是两把同时可能生效的秒表，不是把四个四分钟存进一个大钱包，最后还允许多花十二分钟。

本例中，阶段自己的选项在进入该阶段的执行节点之前生效，等待匹配节点、按需启动机器、取到文件和运行校对，都可能吃掉该阶段的额度。请按这条时间线算：英文阶段九点零三开始申请，九点零六分四十秒才拿到位置，校对本来只要三十五秒，能稳妥通过吗？只剩二十秒，连校对都做不完，更没计入取件与交单。你去把校对程序从三十五秒优化成三十秒，仍然过不了。先把等待分出来。

再来一次，中文校对在两分钟结束，英文在三分半结束。两人同时开始，外层要等多久？不计进入、汇总和其他开销，三分半。若前面已花了三分四十秒，验收又用了三分五十秒，总计十一分钟，两层限制都能满足。把制作、最慢校对、验收各改成三分五十五秒，合计十一分四十五秒，光是额外的流程开销就可能耗尽最后十五秒。阶段没有超时并不保证总表过关。

有人会问：“我原来那条最上面写的是 `agent any`，整条的时间怎么没算前面的分配？”声明式会区分顶层拿代理和阶段拿代理。顶层配置了通用代理时，通常先分配，再启动顶层超时；阶段里的次序不同。本例顶层根本没有预占代理，别生搬别处的观察。另有一段更早的时间，是本次任务还没开始运行就已经在外面等待。想承诺用户从点击到拿到结果的总用时，需要在入口另记开始时间。对照[声明式语法中的代理与选项顺序](https://www.jenkins.io/doc/book/pipeline/syntax/)，分别读顶层和阶段内的两个例子。

### 三套引号，究竟谁在读变量

把制作阶段分成两句中文。第一句：在本次构建专用的子目录里，确认没有会撞名的旧文件。第二句：把校对程序写到这里，再调用解释器生成导览。你看见的长文件中间，真正执行制作的只有一行外部命令。前后这么多安排，是为了把它放到可解释的环境里。

`BUILD_NUMBER` 是 Jenkins 为这次运行提供的编号，可以从流程的环境对象 `env` 中读取。`dir` 将括号里给出的相对目录当作它包住的步骤的工作位置。假定编号为八十一，双引号里的表达式会由流程语言先求值，得到 `pack-81`。中文和英文分别用 `zh-81` 和 `en-81`，验收又有自己的 `accept-81`。它们相对各自节点当前工作区计算，未必在同一块磁盘下。你在制作节点找不到验收单，不等于验收没有发生。

`sh` 把一段命令交给类 Unix 执行环境的命令解释器。外层单引号把文字原样交下去，所以那一行里的 `$BUILD_NUMBER` 是由执行节点的解释器从环境中再取值，内层双引号保证每个值以一个参数传给程序。指令中有一个 `$SAMPLE`，它来自 `parameters` 里的 `choice`，即只让课堂使用者从正常稿和英文错误稿中选一项。程序自己还要判断收到的名字是否允许。若打算把同一份脚本交给其他入口，务必重新审查来源，不能把当前网页的下拉框当成程序永远不会收到别的值的证明。

第三套是三连单引号，用来容纳多行程序。这是本课为离线复制做的取舍，正常项目不建议在流程里塞进大段业务实现。更常见的做法是将短流程与可单独测试的校验程序放在合适的版本库里，明确哪些变更能改变验收标准。若投稿人可以同步把错误文案和校对规则都改成一样的错字，即使两张单都由程序亲自生成，依然无人替观众看过正确的样书。

`test ! -e` 在这里表示要求指定路径不存在，`&&` 表示前一个检查成功才继续下一个。旧副本出现时，这条命令的结果会是非零，相应步骤应该失败。它是帮助发现误用历史目录的小检查，不解决多个不可信进程同时改文件、特殊链接或机器身份不可信的问题。课堂前提是普通的独占空工作区。前面 Python 写文件还使用排他创建，两处检查各自能抓住不同阶段的意外，不要由此推论整台代理已经形成隔离边界。

### 两个包裹如何放回同一张验收桌

找出三个 `stash`。第一个把程序和候选临时打成名为 `sample` 的小包。中文台和英文台各用 `unstash` 向本次运行取一份，展开到各自当前目录。取过一次并不等于把包消费掉。中文台交回的包叫 `zh-slip`，里面只有中文单，英文台交回的 `en-slip` 同理。`includes` 指要从当前位置挑中的相对路径，文件之间用逗号分开。

请看验收台为什么先查了五个文件名，再依次取三包。第一包带来两个文件；后面两包各带来一个；最后第五个文件是验收程序自己写的。假如为了“保险”让两个校对台都把整张桌子打进去，验收台取第三包时，导览与程序的同名文件就可能覆盖前面还原的那两份。你原本以为多交一份更放心，实际上把“验谁的稿”交给了解包次序。最小交件清单让这个问题在设计时就能被发现。

`parallel` 表示允许两路独立推进，不保证同时开始、同时结束或固定的打印先后。这里没有选择某一路出错立即取消其他支线的快速失败策略。英文拒绝后，你仍可能看到另一条支线成功交了单；正常的后续验收阶段不应再执行。反过来，若以后启用快速失败，被打断的中文检查可能根本没给过结论。值班记录应该区分“发现错误”“未运行”和“被取消”，不要拿一张红色阶段图代替三个问题的答案。

`sh` 默认把非零结果当成步骤失败；若改用 `returnStatus: true`，得到的是一个要由调用者处理的数字。把这个数字接住却不比较，相当于拿到一封拒绝信直接放进抽屉。请翻回 `bad-en` 的本地运行记录，假如英文校对被允许正常往下走，它仍然没有写出新单，后面的打包或验收还有机会发现缺件。若你又恰好保留了旧文件，问题就会更远才暴露。对照[运行外部命令的返回方式](https://www.jenkins.io/doc/pipeline/steps/workflow-durable-task-step/)和[临时包、取包与异常处理](https://www.jenkins.io/doc/pipeline/steps/workflow-basic-steps/)，逐个指出哪一个开关会改变结果、哪一个只改变输出形式。

### 临时包、构建附件和正式材料库是三个去处

收尾时会遇到 `archiveArtifacts`。这里把四个业务文件作为本次构建附件归档，方便从运行页面查找。`artifacts` 指要收哪些文件；`fingerprint: true` 让 Jenkins 为相关文件记录可追踪的指纹，有利于在记录完整的项目之间追索使用情况。不要把这个选项等同于本课程序主动计算并逐张核对的摘要，更不能拿任一指纹当成校对人签过名的证明。

为什么归档前要运行验收程序，归档后还要数一遍文件？想象把归档清单中的英文单名字拼错，另外三份仍匹配到了。归档步骤默认对什么都没找到会有反应，但“一组模式里找到文件”不等于“每个指定成员都在”。上游验收能说明当时的工作区具备哪些文件，不能保证你写给归档步骤的名字没错，也不能保证日后保留策略没把附件清走。交接人必须以拿到的实际归档内容为准，必要时另做一轮完整读回。

`stash` 的主要用途是在同一运行的不同位置传送小文件，默认不作为运行结束后的长期交付地址。生成一个有几百兆图片的展馆手册时，反复打包、压缩和传递就可能拖慢调度系统或存储服务。先量压缩耗时、网络流量和同时传输的工作数，再决定是否直接将大文件存入专门的制品库。制品是这次制作出的可交付成果。库中用不可随意替换的版本保存成果，流水线只传精简的地址、大小、摘要和读取权限说明；使用者读取后仍核对。分开存放带来权限、可用期限和备份的额外工作，不能只算省下的传输时间。

`post` 里的 `always` 是流程到收尾时无论正常还是异常都尝试执行的部分。`echo` 显示一条文字，`currentBuild.currentResult` 取得这时看到的运行结果。它不能证明后面所有事情都完成了，更不能保证控制器和存储同时不可用时还会留下这行。值班人既要找最终运行记录，也要注意没有结束记录的任务。参考[构建归档参数](https://www.jenkins.io/doc/pipeline/steps/core/)和[使用流水线文件的步骤示例](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/)，挑一个最容易把“尝试过”说成“已经成功”的环节，给它写一条验收标准。

## 可选上机：在隔离教学实例留下两次成功和一次有理由的失败

### 将缺少实验条件和程序写错分开

先把边界画清。完成前面的本地流程，已经可以不依赖任何服务器验证制作、校对和验收逻辑。要在 Jenkins 上亲眼观察调度，还需要一套只属于这次训练的干净教学实例，有声明式流水线、基础步骤、外部命令与归档所需的组件。前文第一次启动实验能帮助你进入控制台，并不自动提供下面的执行环境。没有独立实验条件时，请按这节画出预期现象，把实测栏空着。不要把课程粘进公司的项目试试。

教学管理员应提前按[代理使用指南](https://www.jenkins.io/doc/book/using/using-agents/)准备至少一个独立、在线的 Linux 执行节点，匹配 `gallery-lab`，工作目录可写，执行账户能通过 `python3` 找到本课使用的 Python 3.14，并有可用的系统命令解释器。一个空闲位置已经足够观察先后，想看真正重叠的校对需要能同时开工的两个位置。只运行可信课堂材料，代理无业务账号、无发布能力、不能访问生产系统。请不要为省事给内置控制器加上这个标签，或者把个人电脑接到未知控制器。

在教学实例首页找管理入口 `Manage Jenkins`，进入 `Nodes` 节点列表；一些版本将它放在系统配置区域。请管理员确认实际节点的名称、标签、连接状态和执行位置。没有权限看到这些信息时，向管理员要实验环境说明，缺哪个条件就停在哪一步。不要靠修改现有节点标签来迁就流程。即使机器终端上的个人账号能运行 Python，代理账户的命令搜索路径仍可能不同。

第一件上机作业只做能力核验。首页点 `New Item` 新建项目，输入没被占用的教学名称，例如 `gallery-capability`，选择 `Pipeline`。进入配置页面后，在流水线定义处选 `Pipeline script`，使用页面内脚本，保持沙箱和其他安全限制，不添加凭据、定时触发或远程仓库。将下面这一小段粘进去保存，点击 `Build Now` 手工构建。页面语言不同时，以“新建项目、流水线、流水线脚本、立即构建”这四个含义寻找入口。

```groovy
pipeline {
  agent none
  options { skipDefaultCheckout(true) }
  stages {
    stage('Classroom only') {
      agent { label 'gallery-lab' }
      options { timeout(time: 4, unit: 'MINUTES') }
      steps {
        sh 'python3 -B -X utf8 -c "import sys; print(sys.version); sys.exit(sys.version_info[:2] != (3, 14))"'
      }
    }
  }
}
```

打开这次运行编号，再找 `Console Output`，即控制台输出。先找到在哪个节点运行，接着核对有没有版本行，最后核对是否正常结束。`-c` 让解释器直接执行紧随其后的短程序，`version_info[:2]` 只取主版本和次版本。版本不匹配时比较结果为真，作为退出值会导致这条命令失败。你应能指出以下三种情形分别属于哪一层：根本没拿到位置、命令找不到、打印版本后主动失败。只有第三种能直接表明这里找到的解释器版本不合题意。

一次通过只能说明这次抽到的节点满足这项测试。若同标签下有多台机器，请由教学管理员对照清单逐台确认。今天碰巧分给你可用的那台，明天另一个校对阶段仍可能拿到没装工具的机器。生产上常把这类能力验证放进新节点接入检查，定期抽样重验；不要把每台电脑的完整环境变量都打印到公开日志。

### 把正式练习和能力核验分成两项工作

再新建一项名为 `gallery-candidate` 的课堂流水线，定义方式相同。这次粘贴本地生成的完整 `Jenkinsfile`，不是模板，更不是本节那段能力测试。先在页面内找语法提示，若课堂已经提供带相应插件的声明式校验入口，可按[官方开发工具说明](https://www.jenkins.io/doc/book/pipeline/development/)做结构校验。编程语言能读懂大括号、声明式插件接受这份结构、节点真的能执行命令，三者要分三栏记结果。

先保存再看左侧构建入口。若刚创建时只有立即构建，课堂脚本的参数定义可能要在首次运行后才出现在项目页面。第一次仅用于确认定义已经生效和检查实际传入值。如果没有拿到 `SAMPLE` 而停在制作阶段，先看日志和项目中的参数定义是否已加载，刷新项目页核对 `Build with Parameters` 这个“带参数构建”的入口。未见选择框时不要继续随机点击，排查是不是定义还没成功解析或保存成别的类型。第一次若已经采用默认的正常稿并成功，也要核实参数和产物才计入观察。

接下来按“正常稿、英文错稿、正常稿”做三次明确选择，等上一次结束再开始下一次。选择 `clean` 的第一轮应该看见一次制作、两个角色的校对、一次联合验收。把打印出的摘要抄到纸上，从夹在日志中的四处位置分别比对。两路校对的日志可以交错，按角色和这次运行编号找，不要按“倒数第三行”找。最后从这次构建的附件区取回四个文件，分开存到新的本地空目录，核对每个文件名和内容。

第二轮选择 `bad-en`。制作应该仍然完成，英文校对应指出一号展厅不一致。没有联合验收单，最后的归档阶段不应按正常路径执行。如果只看见“某个步骤返回了错误码”，再往前找到程序给出的具体原因。如果连英文检查都没开始，先查资源、取包或命令问题，这不能算一次成功注入的错稿。还要看看第一次成功那次运行的附件是不是仍可找到。某些项目首页给的是上次成功构建的快捷方式，千万别把它错认成失败这一轮也产出了合格文件。

第三轮恢复 `clean`。新运行编号应发生变化，同一份正常稿的内容摘要应与第一轮相同。两张校对单与验收单里的运行身份则应全部随这一次改变。请你现在回答，第二轮的问题是修过代码才恢复，还是仅换了输入？这里仅换了输入，程序从头到尾都应该拒绝第二轮那份稿。把它汇报成“修复了 Jenkins 故障”就把考题答反了。

### 在浏览器之外验一遍你真正收到的东西

打开一个新的 PowerShell 窗口，进入只存放本轮四份附件的空白起始目录。若没上机，请直接在你刚才留下的 `check-81` 目录练习读回。先用 `Get-Location` 查看当前位置。下列核对只针对此课堂输出，不为未知来源的文件提供安全审查。

```powershell
$bundle = Get-ChildItem -LiteralPath . -Force -ErrorAction Stop
$names = @('guide.json','zh.json','en.json','accepted.json')
if (@($bundle).Count -ne 4 -or (Compare-Object $names $bundle.Name)) {
  throw '先对照四个附件名'
}
$hash = (Get-FileHash -LiteralPath .\guide.json -Algorithm SHA256 -ErrorAction Stop).Hash
$receipt = Get-Content -Raw -Encoding UTF8 -LiteralPath .\accepted.json | ConvertFrom-Json
if ($hash -ine $receipt.digest -or $receipt.decision -cne 'candidate-only' -or
    $receipt.revision -ne 8 -or ($receipt.checks -join ',') -cne 'zh,en') {
  throw '验收单与预期不符'
}
foreach ($lang in 'zh','en') {
  $item = Get-Content -Raw -Encoding UTF8 -LiteralPath "$lang.json" | ConvertFrom-Json
  if ($item.digest -ine $hash -or $item.role -cne $lang -or
      $item.verdict -cne 'pass' -or $item.run -cne $receipt.run -or
      $item.revision -ne 8) { throw "校对单需复核: $lang" }
}
"RECHECK: $($receipt.run) $hash"
```

`Compare-Object` 比两份名字清单，`-cne` 区分大小写比较是否不同，`-ine` 忽略大小写比较，所以大写的十六进制摘要也可以与小写写法核对。`foreach` 让两张单走同一次检查。看到 `RECHECK` 后，请你再手动比较输出中的编号与自己打开的那次运行编号，核对摘要是不是预先留存的正常稿标记，并打开导览读展厅编号与译名。四张旧纸一起被拿错时，内部仍可能完全对得上，真正帮你发现它的是外面独立记录的编号。

最后请教学管理员依据实验规则处理专用项目、练习工作区、临时包和归档的留存；只收起自己创建并核准的课堂副本。停止一次运行不相当于删除它写过的附件，关闭网页也不等于停掉构建。若没有使用教学实例，在笔记此处写“只对本地四个文件做了读回”，不要把它描述成测过服务器归档。

## 发布顺序实验：大厅里有两本账，为什么不能只看一本

### 第八版退回第七版，记录号为什么反而增加了

回到九点零八与九点十五。现在我们为大厅配一位管理员，手里有两本账。第一本只有一行，写着当前生效的变更序号、文案版次和内容标记。第二本按每次交接申请编号记下它曾经做过什么。一开始是第二十次变更，正在展示第六版。两个制作组都在这个状态下拿到了各自的假设审批，一组想升到第七版，另一组想升到第八版。课堂规则允许跳过中间版，现实中涉及数据迁移和顺序依赖时必须另行确认。

先把场景卡片排好。新稿的交接申请叫乙，九点零八先交给管理员。旧稿的申请叫甲，九点十五才交。请在第一本账上模拟写字：乙看见的旧状态是二十，当前也是二十，版本确实在前进，可以改成二十一、第八版。甲手里仍写着二十，前提已经变了，不能照旧执行。假如甲自己把那张纸上的二十改成二十一呢？它想把第八版换成第七版，不能作为普通前进处理，得重新走批准恢复旧内容的程序。

馆长后来真的发现第八版另有问题，决定恢复已经验证可用的第七版。这里先假定第七版的目标环境兼容、文案和批准手续都没问题。新的恢复申请拿到二十一这个前提，执行成功。第一本账上写的是**第二十二次变更，正在展示第七版**。变更历史向前多走一步，选用的内容却可以更旧。把文案版次当成唯一递增的发布记录，会让你根本无法表达这次合理的回退。

再拿起第二本账。九点零八管理员做完动作时，电话突然断掉，乙组不知道交接到底成了没有。若它原样拿同一张申请再来，管理员先查这张申请有没有处理过。处理过且内容相同，只回报原结果，不再写一次；相同号码换了内容，则必须查清。更有意思的是，若乙组在已经回退到第七版以后才来问，管理员既不能说“当初失败了”，也不能说“现在仍是第八版”。正确回答是那次曾成功，现在已被另外一次交接替代。

### 给管理员写一个只活在内存里的练习本

新建 `release_order.py`，第一段如下。它和前面的程序没有导入关系，使用简短的 `seven`、`eight` 代替两份已核材料的内容摘要，省得你对着长数字抄错。`foyer` 是大厅，`shop` 是商店。本题只允许改变大厅，且只讨论已经经过独立授权的申请。没有真实身份验证、签名、持久化、事务、并行访问与外部调用。

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Ticket:
    key: str
    target: str
    base: int
    edition: int
    mark: str
    purpose: str

class Hall:
    def __init__(self):
        self.state = (20, 6, "six")
        self.book = {}

    def submit(self, t):
        if t.key in self.book:
            before, stamp = self.book[t.key]
            if before != t:
                return "conflicting key"
            return "already current" if stamp == self.state else "already replaced"
        if t.target != "foyer":
            return "wrong hall"
        if t.base != self.state[0]:
            return "stale"
        if (t.edition, t.mark) not in {(7, "seven"), (8, "eight")}:
            return "unknown copy"
        if t.purpose == "advance":
            if t.edition <= self.state[1]:
                return "not newer"
        elif t.purpose == "restore":
            if (self.state[1], t.edition) != (8, 7):
                return "restore not allowed"
        else:
            return "unknown purpose"
        self.state = (self.state[0] + 1, t.edition, t.mark)
        self.book[t.key] = (t, self.state)
        return "applied"
```

`dataclass` 帮我们把一张票的字段组织成一条方便比较的记录。`frozen=True` 让它在这份程序里不方便被随手改掉。`key` 是操作号，`target` 是目标，`base` 是审批时看见的变更序号，`edition` 与 `mark` 是内容身份，`purpose` 是普通前进还是特批恢复。它们代表不同的问题，第一本账上的三个值也不要挤成一个大数字。`book` 是第二本账，只保留已经真正生效的操作。本题将所有操作号视作同一范围内唯一；现实多租户还要考虑租户、对象和申请编号的命名范围。

请读 `submit` 的判断次序。先查同一张申请的历史，再问一个新动作是否有资格实施。如果调换，把当前前提检查放在第一行，刚成功的申请重新送来就会因为自己已经使序号前进而得到“前提过期”。这个结果没再写一遍，看似也安全，却可能让调用者把一次实际成功误判为失败，触发错误的补救动作。判断重复和判断能否首次生效，是两个不同的问题。

`restore` 这条支路只演一次从八到七的特殊许可。真实系统绝不能允许调用者仅凭填了“恢复”两个字就取得相应权限。交接凭证需要可信的一方批准，并锁定目标、预期状态、制品标记、操作种类、有效期和操作号。这里为了把课堂集中在顺序与重试上，才用两条事先写好的条件代替相关制度。代码中两行分别写当前状态和历史账，在真实存储中还必须作为一次不可分开的决定完成。

### 把九张卡片逐一交出去，只有两张能改账

第二段顶格接到文件末尾。`replace` 用已有申请为底稿制作一张改了指定字段的新卡，方便我们每次只换一个条件。`see` 逐次核对消息类别和第一本账的两个数字，最后再查真正记入历史的操作号。

```python
hall = Hall()

def see(t, result, version, edition):
    found = hall.submit(t)
    print(t.key, found, hall.state)
    if (found, hall.state[0], hall.state[1]) != (result, version, edition):
        raise AssertionError((found, result, hall.state))

old = Ticket("A", "foyer", 20, 7, "seven", "advance")
new = Ticket("B", "foyer", 20, 8, "eight", "advance")
see(new, "applied", 21, 8)
see(new, "already current", 21, 8)
see(replace(new, mark="another"), "conflicting key", 21, 8)
see(old, "stale", 21, 8)
see(replace(old, key="C", base=21), "not newer", 21, 8)
see(replace(old, key="D", base=21, target="shop"), "wrong hall", 21, 8)
undo = replace(old, key="E", base=21, purpose="restore")
see(undo, "applied", 22, 7)
see(new, "already replaced", 22, 7)
see(undo, "already current", 22, 7)
if list(hall.book) != ["B", "E"]:
    raise AssertionError(hall.book)
print("PASS: two changes")
```

运行 `py -3.14 -B -X utf8 release_order.py`。第一行乙申请 `B` 应是 `applied`，当前序号二十一、文案八。第二行模拟调用者没听清回答又来确认，得到 `already current`，意思是这次做过，目前仍是这次的结果。第三行故意改动乙的内容标记，用同一编号再送，得到 `conflicting key`。你若只按号码排重而不验内容，很可能会对这张根本没执行的变造申请报成功。

第四行迟来的甲拿到 `stale`，即审批所依据的前提已过时。第五行另开一张丙申请，前提改对了，却仍是普通前进，得到 `not newer`。第六行把目标换到商店，得到 `wrong hall`。请把这三种拒绝分别读给你的同学听：第一种需要按最新状态重新评估，第二种不是普通升级，第三种找错了交接对象。把三次都叫“上传失败”，下一位就可能对着错误对象重发三次。

第七行戊申请 `E` 按专门的恢复条件生效，得到二十二、第七版。第八行再来问乙组历史，得到 `already replaced`，即曾经成功但已被替代；第九行再来问戊组，得到已经生效且仍是当前版本。最后应看到 `PASS: two changes`，只有乙与戊两次改账。没有这行先找第一次没对上的号码，不要只改最终期望。关闭进程，两本账就消失；重跑会从第二十次变更重新开始。

这堂课还有一个隐藏考题。若新稿已经批准但还没交接，旧稿却先到，本模型可能会先展示七，再要求八重新评估前提。若业务规定从八获批那一刻就绝不允许七再上大厅，仅校验当前生效记录便不够，还要有可查询的最新有效意图，在最终交接处同时验证批准代次。把批准、制作完成和现场生效分别画三条时间线，才能决定哪一条该阻止旧稿。Jenkins 可以安排流程和保留证据，这条业务约束仍得由控制交接的权威入口可靠执行。

## 给博物馆做一次容量推演：八张桌子为什么会排长队

### 先把单次交付用时和一共占用多少位置拆开

前面第七批的纸面例子，交付要十五分钟。请你按工资表给工人结工时。制作三分钟，中文两分钟，英文十一分钟，验收一分钟，合起来十七个位置分钟。两位校对员同时开工，用户只需等较慢的那个，但两位做过的工作都需要资源。要算用户等待，看必须先后完成的最长那条路；要算买多少工作台，看每张台分别被占多久。两道题不能套同一个加法。

假设教学团队又开了一个专做图片核对的项目，和刚才的四分钟超时练习分开。每个工作日高峰每小时来六十份材料，每份占用制作位置两分钟、中文和英文各三分钟、验收一分钟。暂不考虑失败重试和启动开销。每份一共九个位置分钟，每小时五百四十个位置分钟。八个位置每小时最多给出四百八十个位置分钟。即使没有闲置，高峰每小时也会多积六十个位置分钟的工作，约等于六又三分之二份标准材料的工作量。

馆长说：“加到九个就够了。”九个位置的理论能力恰好全部用尽。十分钟内连来一批、个别图片解析更慢、某台机器需要维护，排队就会积起来。若把长期平均使用不超过四分之三作为这次测算的起始假设，需要的总位置数是五百四十除以每个位置可用的四十五分钟，得到十二个。先不要申请采购，下面还有一个能推翻这个结论的条件。

### 十二个位置也可能连常态都接不住

十二个位置中，只有两个装了英文排版所需的字体和检查程序。每小时六十份英文，每份三分钟，单独就要一百八十个位置分钟；两台同时不停做也只有一百二十。其他十个空着一半都帮不上这个组。你可以在纸上列四列：任务种类、所需能力、每小时工作量、允许投入的位置。任何一类不能满足时，先解决这一类。

如果连同样的余量一起算，英文专用至少四个，余下三类若能共享则需要八个。这里的“至少”只是平均工作量给出的粗略下界。四个专用加八个通用能否让九成五的来稿十分钟内看到结果，仍要看高峰分布和实际耗时。把四个专用也开放给前面的通用任务，调度又没有提前为英文保留位置，可能造成英文到来时全被占满。算术是检查方案有没有明显硬伤，不能替代按到达顺序做一次回放。

再加入一个变量。假定有一成的英文检查因为临时节点丢失，需要再做一次完整的三分钟检查，且每份最多多做一次。全小时又多六份英文，共十八个位置分钟。四个专用位置按先前留余量的目标，只准备了一百八十个位置分钟，实际需要一百九十八，超过目标但尚未超过理论上限。你不能从这个数直接宣布“已经崩了”，应去量分段排队、最慢批次与失败后的重做次数。如果错误其实是每次必现的文案问题，重做不但浪费位置，还会挤走下一份正确材料。

### 自己做一次尾部延迟的统计陷阱

拿二十张卡，十八张是普通任务，等待各一分钟；两张英文任务，分别等九分钟、二十五分钟。平均等待一共五十二分钟除以二十，为二点六分钟。报表若只写“不到三分钟”，英文组很有理由反对。把所有等待从小到大排好，本题按排名向上取整的约定，百分之九十五乘二十取第十九张，是九分钟；最慢一张是二十五分钟。不同统计工具可能在相邻数字间插值，报结果要说明约定，样本很少时更应该把两个异常值直接列出。

现在把最后一张改成还没拿到位置、目前已经等了二十五分钟。一个只统计已成功开始任务的面板会把它完全去掉。你甚至可以再让两张最慢的都在等待阶段超时取消，面板上只看见一分钟。请给面板补三项：仍在等的数量、当前最老一张已经等了多久、等待期间超时或取消的次数。再把原因按有限的能力组分类。一次运行的详细编号适合放在可检索记录里，不适合把每一个新编号都变成一条永久独立的指标线。

## 值班桌上的十二分钟：明明程序只跑二十秒，为什么连续超时

### 先读电话，不读结论

这是一场纸面故障演练。十点十二分，前台说“十点开馆后，英文馆的三份导览都没出来”。监控页写着“最近一小时已完成的英文校验命令平均二十秒”。同时收到一条提示：“建议增加校验超时时间。”如果现在只有这三条材料，你先回答前台什么？

我的第一条进展会写：“已确认有三份交付待核，当前展示版本及是否影响访客正在核实。先保留最后一份已验证导览，暂停针对这三份的自动重发。正在按各份运行记录区分等待、校验失败和交接未完成。”注意，我甚至没说三份一定是同一个原因，更没有说最新任务没完成就等于大厅一片空白。把用户真正看到了什么与生产流程出了什么事分开问，才能判断需不需要现场放置备用说明。

第二份材料是调度记录。下表均为同一天同一时区，时间已按统一时钟校准。三个独立项目都从同一个代理池申请英文校对位置；它们互相不因同一项目的串行规则而等待。每份英文阶段受四分钟限制，整条限时都还有余量。这里的“未见”表示现有记录里没找到，不自动证明动作从未发生。

| 申请 | 请求英文位置 | 代理就绪 | 第一条校验输出 | 阶段结果 |
|---|---|---|---|---|
| 甲 | 10:00:10 | 未见 | 未见 | 10:04:10 中断 |
| 乙 | 10:01:00 | 10:04:45 | 未见 | 10:05:00 中断 |
| 丙 | 10:02:00 | 10:02:10 | 10:02:30 明确英文不匹配 | 10:02:31 失败 |

先算甲乙丙各自有什么能确定的事实。甲等到了四分钟边界，没有看见代理就绪，优先查它申请的位置有没有匹配者、代理是否在启动、等待记录是否完整。乙在申请后三分四十五秒有就绪记录，离硬限制只剩十五秒。就绪不等于已经分配给这次任务，更不等于已经取完包，校验程序甚至可能还没开始。丙至少已经运行到能指出展厅名称不对的那一步。给三份一律多加十分钟，丙仍然过不了。

### 追踪甲和乙，各找一条能推翻猜想的材料

先试假设一：“英文节点全部离线。”丙有来自匹配节点的校验结果，如果节点名与池归属核实无误，说明至少当时存在一条可执行的路径。全部离线说不通，仍可能有容量不足、部分节点不可用或某项额外条件不满足。找这三条申请各自真正的标签表达式，以及对应时间哪些节点在线、哪些被占用。不要只看十点十二分现在的截图来推断十分钟前。

第三份材料显示：老节点只剩一个位置，十点零二分处理了丙。甲和乙要求一组带新字体的额外能力，老节点没有。新节点的启动记录中，甲对应的实例在拉取受批准的工具环境时迟迟未完成；乙对应的实例十点零四分四十五秒连上，十点零四分五十秒才得到工作区，十点零四分五十八秒完成取包。请算现在乙还有多久。只剩两秒，平均需要二十秒的程序几乎没有机会。甲乙与丙共用代理池，但需要的实际能力并不一样。

假设二：“一定是工具环境的存储服务坏了。”你需要对照其他同源请求是否也慢、同区域网络和磁盘有没有异常、最近模板是否从小包换成了很大的包、是否反复拉取相同内容。这次演练再给一份事实：每次新节点都需要取一份新字体环境，近期体积由四百兆字节变成三千二百兆字节，单个节点实测传输速度约每秒十六兆字节，其他小文件传输与此前接近。只算连续传输，原来约二十五秒，现在约二百秒。还要准备运行环境、连上控制器、取本次候选和真正做校对。四分钟几乎没有余量。这个计算支持“冷启动预算被吃光”的解释，却不能单独解释甲为什么比乙还慢。甲仍要查看开始传输的时刻、重试、实际速度和启动记录。

### 先让能恢复的工作恢复，再决定修哪个部件

临时方案可以由有权限的人在独立环境先验证新字体镜像，把通过检查的少量节点提前准备好，再给一份正常小样走完整流程。要付出的代价是空闲资源和维护成本。另一种是对明确需要该能力的阶段给出合理的启动与校验总预算，仍保留整个任务的上限，并限制重复申请。若必须保证用户四分钟内拿到结果，单改后台限时并不能履约。需要优化环境体积、复用可信缓存、预留位置，或者事先告知业务新的交付安排。

丙另外处理。拿到那次候选的确切摘要、出错展厅和当时有效的术语表，核实究竟是导览错了还是校验依据过时。确认以后另开文案或规则变更，按正常审阅流程重新生成材料。不能把丙送到没有新字体的节点就算解决，也不能为了凑齐三份交付临时跳过英文检查。若有上一次符合当日展陈安排的已批准版本，业务方可以决定继续展示并标明适用范围；若旧展已撤，旧版也可能误导游客，应改用人工说明。

我希望最后交回三项证据。第一，新准备的节点取到相同输入后，等待、就绪、取包与校验各花多久，连续多次是否仍满足承诺。第二，使用错误导览的反例还会被拒绝，正确导览的新运行留下可复验附件。第三，现场入口读到哪一版、哪种语言、哪一天的说明，旧任务迟到不能替换它。若改动后等待时间仍长、其他组开始大量积压，或者新环境字体显示不符，停止扩大范围，撤回相应节点模板或调度改动，保留有效的人工接替安排。

这就是可以交给智能运维助手的故障手册：收集有限字段，按“无位置、拿到位置但准备未完、校对拒绝、交接不明”分组，给每组展示一条支持材料和一条尚缺的证据。模型可以帮你摘要多条日志，不能凭一句“超时”批准改动规则。模型误把丙归到容量组时，应有程序核对明确的业务拒绝标记，并将矛盾转人工复查。统计助手效果也得检查它有没有减少错误重发、缩短取得第一条有效证据的时间，而不只数生成了多少条建议。

## 控制器重启后，谁还记得英文组做到哪一步了

### 用一只书签解释流水线为什么不能当普通脚本写

请你读一本书，老师随时可能请你合上它。只写下当前页数，明天能继续读吗？如果只是看故事也许可以。如果你正在核对导览，手里压着两张单，旁边还放着一把借来的钥匙，单有页码就不够。你得记下看完了哪一段、已经拿到哪些结论，重新开工时还要确认那把钥匙是否可用。计算机也有类似困难。

Jenkins 流水线使用一种叫 `CPS` 的执行方式，英文全称 `Continuation-Passing Style`，这里可以先理解成把“接下来还要做什么”也组织为可以保存和继续运行的状态。流程控制部分会经过特殊处理，在合适的时机记录进度，相关状态可保存在构建目录的 `program.dat` 等记录中。普通 Groovy 命令能跑的程序，搬到这里不一定有相同表现。先别去翻控制器内部文件，先从实际流程判断它需要记住什么。

在我们的模板里，制作任务把小文件放进临时包，后续阶段按名字请求，校对程序在执行节点上用 Python 完成工作，留在流程里的信息相对简单。假如换成在流程语言中一次读进全馆上万篇解说词，解析成一棵很大的对象树，再在等待人工确认时一直引用这棵树，保存和恢复的负担就可能落在控制器。更糟的是，若某个对象持有本地文件流之类无法按要求保存的状态，你可能直到下一个暂停点才看见 `NotSerializableException`，意思是某个对象不能按这种方式写入可恢复状态。

遇到这个报错，我会从出错步骤往前找哪些变量仍被后续使用，而不是只怀疑最后的等待动作。把复杂处理移到代理上的外部小程序，让它写出有明确格式的结果，流程只保留小而简单的值。有人提议给整个方法加 `@NonCPS`，即让这段方法不参与这种变换。它适合某些简短、纯计算、不调用可暂停步骤的处理，并且交回的值仍应适合后续保存；不能把里面还要申请节点、执行外部命令的整段流程直接这样包住。它也没有把计算自动转移到代理机器。参照[流水线执行方式与不匹配示例](https://www.jenkins.io/doc/book/pipeline/cps-method-mismatches/)和[规模与持久化选择](https://www.jenkins.io/doc/book/pipeline/scaling-pipeline/)，先明确自己在优化哪段负担。

### 重启同一条、从某一段再跑、重新做一份，三个决定不同

第一种，控制器计划维护，恢复原来的运行。能否接着走，取决于保存下来的状态、采用的持久化与恢复配置、具体步骤是否支持恢复，以及代理和所需文件是否仍在。外部命令步骤具备应对部分中断的设计，不等于临时节点被整体销毁后还会在另一台机器上自动找回原进程。看到恢复中的运行，先看最后确认的阶段记录、节点连接、工作区和外部收据，再决定下一步。

第二种，声明式流水线有条件地从某个可选的顶层阶段重新启动。这会创建新的运行，前面的阶段可以被跳过。因先前失败而跳过的阶段不能选；因 `when` 执行条件不满足而跳过的普通顶层阶段可以在列表里出现。并行或顺序嵌套分组的父阶段不在可选列表，里面的子阶段也不是顶层。即使去掉本课的全局禁用选项，也不能直接指定 `Check both` 或里面的中文、英文阶段作为起点。

需要早期临时包时，还要有相应的保留配置和没过期的材料。为什么本课关闭这个入口？假定第八十一轮已经有两张写着八十一的单，另开第八十二轮从验收开始，程序按本轮身份核对，必然认为旧单对不上。简单删掉编号检查会放走我们原本想抓的旧件。真要支持复用，就应明确区分哪次制作、哪次校对、哪次批准复用、哪次重新验收，并验证复用条件。详情见[阶段重启的限制与材料保留](https://www.jenkins.io/doc/book/pipeline/running-pipelines/)。

第三种，完整新跑一次。若从会移动的分支取程序，代码可能已变；即便固定了源码提交，依赖、工具环境、术语库也可能变。要复现第八十一轮就记好实际取得的各项版本。若目的只是重新交付已核验的导览，反而应该先判断能否直接取回原来的不可变材料，以一次新授权的操作交付，不要把“从头构建一次”当作当然同一份货。

### 两份恢复目标，别把能登录当作恢复完成

馆方给出两个目标：出现控制器故障后，四十五分钟内恢复一条可信的导览制作与交接路径；可接受最多丢失十五分钟内尚未另行留存的构建记录。前者常叫 `RTO`，即 `Recovery Time Objective`，恢复时间目标。后者常叫 `RPO`，即 `Recovery Point Objective`，恢复点目标。这里特意限定为普通构建记录。已完成的大厅交接记录另有权威存储，不能用“允许丢十五分钟”替代对它的独立保障。

纸面演练：十点二十七分服务失效，最后一份核实可用的控制器备份一致点是十点十分，十点二十五分的新备份还没验证。若只能依赖前一份且没有可补回的增量，可能要回到十七分钟前，已经超出十五分钟目标。十点五十分恢复登录，十一点零五分正常样本能生成，十一点十四分才确认旧控制器无法继续发布、交接记录已经对齐且授权路径可安全使用。按完整交付目标计算，耗时四十七分钟，超过两分钟。你若只报十点五十分的绿灯，两个目标都会被误判。

应怎样组织恢复？先隔离旧的写入方和自动触发来源，保护当前有效制品与外部操作账。由有权限的管理员在受控隔离区用一致备份、相容的核心与插件组合恢复配置和必要记录，核实身份、授权、节点与存储可用。控制器密钥依照[备份与恢复指南](https://www.jenkins.io/doc/book/system-administration/backing-up/)独立保护，不随普通备份包一起分发，恢复授权与备份读取权限也不要合在一位随意下载文件的人手里。课上只画出职责关系，不收集或展示任何真实密钥。

逐项对账时，优先处理“可能已做、没有回执”的交接，按操作号查大厅记录；普通只读校验可在确认输入仍可用后重做。用不触及现场的正常样本和错误样本分别验证允许与拒绝，再小范围恢复调度，观察积压任务有没有成批重发。两台机器都能读备份不叫高可用，让两台普通控制器同时改一份工作目录还可能破坏状态。需要更强连续性时，明确采用哪种受支持的架构、如何保证同一时刻只有合法写入者，并把实际切换和恢复时间纳入演练。

## 三个场馆共用一套流程，谁有资格改变通过标准

### 一份投稿为什么能让两个审核人同时看走眼

假定博物馆、天文馆和科技馆共用一套“生成导览、校验译名、制作回执”的流程。各馆作者可以提交修改，平台收到变更后，按分支或合并请求分别建立检查。`Multibranch Pipeline` 即多分支流水线，它能按已配置的来源和发现规则识别分支项目及相应的流程定义。收到通知、扫描到变更、实际为某个修订安排运行，是不同的环节。先对照[多分支项目说明](https://www.jenkins.io/doc/book/pipeline/multibranch/)，确认当前使用的来源插件和信任策略，再判断某份变更实际采用哪一版定义。

现在一名作者把一号厅英文误写成另一个展厅的名称。他也负责维护项目里的示例字典，顺手把校验字典同步改了。程序里导览和标准都来自同一个地方，能不能两张单全通过？能。这恰恰是大家在生产项目上不能照搬本地小实验的地方。本地我们故意用一份 `BOOK` 省去数据源配置，明确知道哪些分支在蓄意变坏；投稿审核需要独立维护、另有审查责任的标准，必要时还要语言专家复核。

另一层问题是权限。一份来自外部的合并请求里可能包含可执行构建程序。只保护流水线文件不让作者改，却给它调用的项目脚本一个能发布的身份，仍让不该影响现场的工作拥有了相应能力。更稳妥的分工是把投稿检查放到受限、短生命周期的执行环境，不提供现场权限，只交受控检查结果。经授权的发布路径另取已经审核的具体修订和不可随意替换的制品，核对检查依据与批准范围。控制器尽量不承担普通项目构建，相关理由见[控制器隔离说明](https://www.jenkins.io/doc/book/security/controller-isolation/)。

### 公共库有两类成本，升级一次就能看出来

当三个场馆的做法稳定以后，可以提取 `Shared Library`，即共享库，把约定好的取件、校验、记录格式等流程能力集中维护。新手先不要写一套包办所有工作的超级函数。先提取一个已经反复使用、边界明确的动作，例如“检查一份校对单的格式并返回有限的拒绝原因”。在调用点仍能看见谁生成、谁检查、出了问题往哪里停。库内部也要有独立的正常和错误样本。

成本之一是权限。配置成受信任的全局共享库可能有超出普通沙箱的能力，能改变它的人会影响所有调用者。维护人、评审要求、版本发布方式和调用方能否任意改用其他版本都需要明确。不是每一份通用代码都需要受信任级别。成本之二是影响面。今天改了一个公共函数，三个馆的历史运行不会因此重写，但下一次运行可能都按新规则判断。每次验收应记录真正使用的库修订，不只留一个会移动的默认分支名。详见[共享库的作用域与版本选择](https://www.jenkins.io/doc/book/pipeline/shared-libraries/)。

做一道迁移题。旧单只有“通过”，新单要同时有展厅编号、术语表版本和内容标记。若先把所有验收端改成只收新单，仍有旧制作端时会发生一批拒绝；若为兼容把缺字段全当作已核验，又削弱了新标准。可先让新格式在练习项目和影子计算中生成，并行保留旧路径的明确限制；统计哪些调用者仍交旧单，给各馆留迁移窗口。涉及新的强制要求时，旧单只能走受限人工复核，不能匿名补一个“合格”。待旧来源退出，再收紧入口并保留清楚的拒绝原因。

平台自身升级也要拆开。先在隔离副本核对核心、运行它的 Java、代理和插件依赖的兼容要求，保存升级前配置与可恢复备份。拿一项会排队的工作、一项会跨节点传包的工作、一项明确失败的校对、一次可恢复的等待逐个验证。新版本只跑正常样本，最容易漏掉“校对失败却继续归档”这种行为变化。保留旧读取者、旧格式以及已经写出的新记录能否兼容的结论，再安排小范围切换。若已有新格式写入，不应只换回旧程序碰运气。按[插件管理说明](https://www.jenkins.io/doc/book/managing/plugins/)梳理依赖和重启要求，先排练恢复，再决定变更窗口。

## 面试答辩：我把你那条绿色流水线交给另外一个馆，敢不敢直接用

### 用 30 秒先交代你亲手验证过什么

“我做的是一套双语导览交接练习。中文和英文各自检查，然后由验收程序重新核对本次运行、角色、版本和导览摘要。我用分开的本地目录验证过一种很容易漏掉的错误：两路都返回成功，拿到的却不是同一份文件，最后必须拒绝。我还把编排写成了声明式流水线。这个练习只确认候选材料，不等于我已经在生产环境发布过。”

这段答法里最值得保留的是第二句话之后那个反例。它让面试官知道你为什么多做了一次核对。若你已经在授权教学实例跑过三轮，可以接着说哪一轮拿到了什么确切记录。若没运行，主动把本地程序验证、流程语法检查、平台执行和真实交接分开，不能拿生成的流程文本冒充一段上线经历。

### 给你 3 分钟，白板只画四个框

先画制作、中文、英文、验收，制作往中英各连一根线，再画一根直接抵达验收的线。问自己为什么要留这第三根。验收要取到制作时那份原件，不能只收两张口头合格证明。写下两位校对员实际读到的不同摘要，说明各检查的是文件中的一部分，合起来为什么仍不足以证明同一个候选通过。

接下来把四个框下面分别写上所需执行位置和允许时间。用“最后两秒才拿到文件”的例子说明排队和准备如何挤掉业务时间。最后把大厅画在白板右侧、四个框之外，写一句“交接由目标侧按申请号和预期状态确认”。面试官若再给一分钟，演算第八版先到、旧稿后到、特批回退后老请求再次询问的三步变化。这样你讲的是一项从设计、验证到运营都有具体判断条件的练习。

### 第一问：为什么不用一个顺序脚本从头跑到底

可以用。两份很小的检查，运行都不到一秒，只有一台可信机器，交接也不需要独立人员，一个脚本依次完成通常更简单。它少了分配工作区、传输和重组结果的环节，排错成本也低。把流程拆开要有收益，例如两种语言要不同工具链、两组需要分别负责、长任务能够真正同时进行，或希望在一份不可变材料上形成清楚的检查记录。

**追问：你怎么证明并行值得？** 我会把待比较的输入、工具版本、缓存状态和资源条件先固定。若中文要十二分钟，英文要八分钟，顺序共二十分钟；同时开始的理想校对段是十二分钟，最多省八分钟。若多出来的等待、复制和收单让最长路径再长九分钟，实际就不划算。还要看多占位置是否把其他项目挤慢。只给一张本项目某次运行变快的图，不足以证明整个平台受益。

**再追问：如果两位校对员需要修改各自部分呢？** 那就改成两条产生新材料的分支。先明确每一条能改哪些字段，按展厅编号合并，检查同一字段冲突、漏项和不允许的新增项。合并结果是新的候选，要重新对最终内容验证。不能把修改前的两份审核意见直接盖到修改后的合订本上。这个变化会实实在在改变流程图，不是给两个阶段改名字就够了。

### 第二问：日志最后写成功，为什么前面明明打印了错误

日志是文字，步骤完成状态是程序交给调度者的结果，最终构建状态还受到后续步骤和项目处理策略影响。程序可能打印一行业务错误却返回零；也可能外层命令继续执行，用最后一条正常命令的值结束；还可能流程取得错误返回码后只打印没判断。反过来，测试报告记载了失败，有些发布测试结果的步骤会把构建标成不稳定，即使运行外部命令的步骤没有直接失败。先找清是哪一层给出了哪种信号。

**追问：在这份材料里怎样构造反例？** 先看 `drill.py`。里面四种错误都让某一步非零，最终演练却应成功，因为它确认拒绝规则有效。换到真正的候选生产流程，业务目标不同，英文拒绝就不能给出候选。我要先问这个项目叫“验证拒绝机制”还是“交付一份可用导览”。拿错项目看最后一个字，两边都可能是绿的。

**再追问：能不能让其他检查跑完再报错？** 可以把每一项的成功、业务拒绝、技术异常、取消和未运行分别收集，最后要求所有必需检查有明确成功证据。某一路失败后继续收集其他报告有助于一次修完多处问题，但不可把缺席当通过，人工中止和总超时也不能随手吞掉。如果检查越往后越昂贵，且前置失败已使后面没有意义，就应尽早停止。要按反馈价值和资源成本取舍。

### 第三问：为什么不用共享目录，把两个小文件放在原地就好

共享目录能解决“另一台机器看不见这块盘”，没有自动解决“它现在看见的是哪一次写下的文件”。两个分支共用固定文件名，先完成的运行可能读到别人上次留下的校对单；写到一半就被读走，又可能出现偶发解析错误。我的练习限定每一轮、每个角色的相对目录，临时包按运行取用，校对单仍要核对角色和摘要，三者各解决一层问题。

**追问：那是不是只要用了临时包就不会读错？** 仍可能打错清单、取错名字、把两个相同路径的包互相覆盖，或者在验收前又修改了展开的文件。还可能两个角色都把同一份标准抄错了。传输工具保证的范围有限，我会核验原件与接收件、按角色检查业务内容、在交付处再读一遍最终结果。文件大时则评估不可变制品库和读取成本，不把所有教材都塞进控制器。

**追问：自己算摘要和保存平台指纹，哪个能省掉？** 先问目的。追踪某件材料被哪些受记录的构建用过，平台指纹有助于找线索；业务上要让两张校对单都指向一份特定导览，本课明确约定按原始字节计算并核验摘要。即使摘要正确，若同一个人能改写材料、标准和两张单，仍不足以证明有独立授权。得看凭据、签署来源和存储的修改权限。

### 第四问：为什么出现排队时不直接多开执行位置

先确定等的对象。假如没有任何在线节点满足新字体条件，给另外一组机器多开位置没有用。如果申请的是人工批准，也不需要更多机器。如果等待的是外层已经占住的唯一资源，调大并发可能只让更多运行同时占住资源再互相等。我的第一张图会列每次资源申请、拿到和释放的时刻，配上标签、节点状态、阻塞原因与调用关系。

**追问：查清所有合格位置都在忙，这回可以加了吧？** 再量机器有没有剩余资源和下游有没有余量。两个位置的工具各要三吉字节内存，给运行时和系统留两吉字节，一台八吉字节机器已经没有安全余量。再放一个任务可能让三个都慢。若真正限制是共用服务每分钟只能接收固定数量请求，还得限制入口速率和重试，不能让更多工人去外面重新排一次队。

**追问：只准你保留三张图会选哪些？** 第一张从提交到可使用结果的耗时分布，分开显示成功与失败，并列出当前已超过时限而未结束的数量。第二张按能力组看排队时长、最老等待和在线可用位置，帮助找到哪组卡住。第三张看候选通过到目标确认之间的差额、未决交接和重复尝试。具体指标名称随采集方式变化，我会先核实数据从哪里来，不会凭空编一个平台内置指标名。

### 第五问：审批等了三个小时，点通过后还需要再检查吗

需要。审批前我希望看到目标场馆、文案版次、不可变材料标记、已完成的检查及其依据、当前大厅版本、计划动作、有效时间和批准者范围。等待期间不应一直占着昂贵的工作位置，可以把等待设计在不需要执行节点的独立阶段，设置等待上限与取消路径。有人批准以后，再申请真正执行交接的资源；在最终交接点检查当前状态仍与批准时一致，批准没有过期。

**追问：另一份紧急稿在审批期间先上了怎么办？** 旧审批基于的状态已经变了。把差异展示给负责的人，重新评估是否合并或另开变更。不能让流程自动把旧票上的版本号更新一下就继续。若有人说“我们都串行了”，请他列出紧急工作、人工入口和另一套系统是否也受同一限制。哪怕单条队列绝对串行，顺序不代表资格。

**追问：审批人点了两下，外部服务又超时呢？** 先查同一业务操作号是否已有记录、提交内容是否相同、目前生效的仍是哪一版。有可靠去重与状态查询时，按既定协议确认或重送相同请求。没有可靠确认能力就进入待核，不换新编号盲重发。这里“超时”只能说明调用方没及时获得确定回答，不能证明目标没有动作。

### 第六问：明早三个场馆一起开馆，你会怎样设计交付平台

我会先向场馆确认真正的交付目标。是九点前生成材料，还是九点访客能在三处入口都看到今天的说明？三个场馆是否能独立生效？如果每馆可以独立确认，我会给每馆单独的目标记录和回退权限，共用制作与校验能力。若必须同时切换，不能把三个独立交接操作的成功率相乘后就宣布有一致性，还得设计所有入口共同识别的版本和失败策略。

在能分馆交付的前提下，我会将作者提交的检查与批准交付分开，给两者不同的身份和执行环境。可信流程按已确认的修订制作一份候选，在符合各自能力的节点独立核验，结果按明确的内容身份存入材料库。每一馆批准具体制品和预期目标状态，交接端拒绝过期请求并留下可查询的回执。最后从每个使用入口读回关键内容，核对语言、版本和生效时间。旧版保留多久，按现场回退时间和保存要求制定。

**追问：总馆成功，分馆只成功一家呢？** 在允许独立生效的模型下，分别显示三个馆的真实状态。先确认第三馆是失败还是答复未知，若已实施就补证据，尚未生效才按规则继续。若业务要求三个馆同一时刻只能读一个共同版本，可先把新内容分发到所有应服务的入口并逐一验证，在可提供一致决定的地方切换统一引用。仍需考虑缓存失效、断网入口、读取过程中版本变化。无法在断网时同时保证强一致与继续展示最新内容，要请业务方选择保留明确的旧版、暂停某些入口或接受可控差异。

**反向追问：这套架构最贵的部分是什么？** 要看验证事实。高峰时可能是带专用工具的节点，长期则可能是保留大文件和读回流量。还有一项常被忽略的成本，是三馆都要有人维护用来判断“正确”的标准。共享流程能减少重复实现，不能消灭这些职责。我会按馆记录有效交付次数、等待时间、重做资源和失败原因，先找成本大却没有帮助判断的重复步骤。

### 第七问：你怎样向面试官证明自己的故障实验不是演出来的

我会先把最短的可重现材料交出去，请对方先预测再运行。比如保留展厅名完全正确，只让英文本多一个备注。这样两次角色校验都能成功，只有两张单和原件联合核对能够发现差异。再把那一项核对暂时移除，看本来应拒绝的样本能不能使测试失败。恢复后必须重新通过。它能说明这项检查对这个具体错误有独立价值。

**追问：对方说你没有演练平台宕机，怎么办？** 我会承认本地模型没有模拟控制器中断、文件传输丢失或两个发布者真的并发。下一次在独立教学实例，用明确的测试对象、断点和恢复判据安排实验：例如在两张单生成以后、验收开始以前做受控维护，检查原运行能否继续、原件与两张单能否重新取到、是不是意外产生第二次交接。计划要由教学管理员批准，先具备恢复能力，不能临时拿共享服务试验。说清楚还缺哪一条证据，本身就是有价值的工程判断。

**继续追问：如果对方不让你用相同案例呢？** 我会先问新业务什么东西必须保持相同、哪些检查能够复用、哪一步会产生外部影响。只保留这些问题，重新确定新业务的身份、顺序、失败和回退。下一题请你真的换一次，不要再提展厅名字。

## 独立作业：字幕每个字都对，为什么听障观众还是看不明白

现在有一段九十秒的校园讲解视频。文字组按听写稿核对字幕内容，时间组按成片核对字幕出现时刻。第一遍成片片头五秒，第二遍删去开头三秒，又在片尾补回三秒，总长度仍然是九十秒。正文音频随剪辑向前移动了三秒。文字组说两份字幕文字相同，时间组说早先的版本已经对齐。你负责安排这次交付，能不能直接采用两份旧结论？

请先列必需材料，再画阶段。给你一个能手算的片段：原片第一句话在第十二秒开始、第十七秒结束，第二句话在第二十秒开始、第二十四秒结束。两句话都没有被剪掉。新片正确的两个时间段是什么？若剩下的字幕都还停在原地，影片总时长检查能否发现问题？若字幕文件本身一个字节都没改，核对旧字幕摘要能否发现问题？

第二道题请计算资源。制作成片四分钟，文字校对三分钟，时间轴检查六分钟，合成并读回两分钟。两项检查都需要先拿到成片与字幕，允许同时做，最后必须两项都齐。两项各有专用位置、没有排队时，观众最早多久能看到结果？如果时间轴检查位置要等三分钟，文字校对不受影响，又需要多久？这个等待能否通过让文字组提早一分钟结束来弥补？

最后请设计一个能让校验程序真实失败的例子、一次恢复操作，以及一次“读回正确但用户仍报错”的调查。把答案写完后再往下看。

### 批改时，先查你用了几份内容标记

第一句话应改为第九秒到第十四秒，第二句应改为第十七秒到第二十一秒。原有字幕在本题中会晚三秒。总时长保持九十秒，字幕本身也可能原封不动，单独核对任何一个都发现不了两者之间的相对关系变了。时间轴验证的对象是一对指定的成片与字幕，还要说明采用哪种时间基准。两种文件分别正确，组合未必正确。这里已不是同一份导览给两位校对员各看一半的结构。

文字校验是否能复用要看它的职责。如果只核文字与确定不变的听写文本是否一致，可以在保留来源和批准的情况下复用这一项独立结论。如果它还要保证每句话在当前画面下没有歧义，剪辑已经改变背景，仍需重审。时间检查应绑定成片和带时刻的字幕两份身份，实际合成后的结果再从用户播放器验证。给时间检查喂入新成片和旧字幕，要求至少在第一句话发现三秒偏差；喂入修正后的版本再验证。这两种输入构成一对有意义的反例。

没有排队时，四加六加二，最短十二分钟。四个步骤占用的工时一共十五个位置分钟。时间检查先等三分钟后，最长路径变成四加三加六加二，共十五分钟，文字组更快结束不会改变它。如果有人把等待也记作占用执行位置的运行时间，请让他指出等待期间究竟占了哪一个位置。等待也可能消耗某种资源，但必须指出是什么，不能随手和执行工时相加。

恢复时若只切回旧字幕，仍配新成片，错误会重现。先核对能否一起恢复一对曾通过检查且符合当前要求的材料。若读回时字节都正确，用户仍称字幕慢三秒，我会核对他实际打开哪个入口、选中哪条字幕轨、是否从旧缓存拿到不同组合、播放器是否设置了额外偏移，再在同一片段复现。请把“服务端保存正确”和“观众设备播放正确”各写一条独立判据。

### 交卷和收工

最后做一次不看答案的自测。把 `drill.py` 的六个场景名写在纸上，逐一说出首先应该停止的工作台、应有和不应有的文件、怎样区分工作失败与演练成功。再把 `release_order.py` 九次申请按顺序摆好，解释为何只有两次改账。若卡在某一张，把前一张的状态写出来，先说当前、再说历史、最后说下一步。新同学能照你的笔记独立得出相同结论，才算这份证据足够清楚。

关闭练习窗口以前，把要保留的源码、合成样本和核对记录另存到个人学习项目。核实路径后，仅将自己这次新建且不再需要的临时课堂目录移入回收站。`drill.py` 会自行收起它创建的临时桌面，`check-81`、组装出的文件与手工另存的附件由你处理。不要清理系统软件、别的项目工作区或服务器目录。如果使用过教学平台，按管理员约定另行交还资源。

这节写作时在本地用 Python 3.14 完成了制作、两次校对、验收、拒绝覆盖、六组隔离目录演练、去掉摘要检查的反向实验及恢复、九次交接申请模拟；用 PowerShell 对本地四份材料做了读回。由模板生成的流程文件经过普通 Groovy 解析，八条外部命令做了命令解释器语法检查。没有接入运行中的 Jenkins，插件校验、调度、平台归档、恢复时限和场馆切换均是待独立验证的实验或推演，不是生产实测。

在自己的 GitHub 学习项目里，建议交一份可重新组装的模板和程序、一张正常稿与错稿的对照、一份审批时间线、一份字幕作业答案。说明中写清工具版本、执行顺序、预期输出、最先发现错误的检查、还缺什么环境。不要上传个人路径、真实任务日志、账号材料和工作单位配置。面试前请另一位同学只改题目中的一个条件，看你能不能重新预测并验证；这比再背一遍流水线选项更接近你真正需要练习的能力。
