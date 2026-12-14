## 实战工作坊：字幕对时到一半换班了，第二天谁还记得哪一句没核对

### 先放下键盘，在桌上摆三张字条

一所城市档案馆有一批口述史访谈。字幕制作员说：“开头两句都慢了两格，我把整条字幕都往前挪两格，可以交了吧？”校对员指着末尾说：“先别急，我看最后一句还没对上。”值班同事更头疼，程序昨天已经发出过一次试制请求，晚上关闭了，今天能不能让它接着干？会不会又做一份？

我们不用音视频文件，不去找真实访谈，也不需要付费模型。把桌面当作一条时间轴，拿三张空白纸写上甲、乙、丙。下面所有时间都是合成整数，一个格子暂定为十分之一秒。每张纸写两行，第一行是校对时听到这句开头的时刻，第二行是当前字幕开始显示的时刻。

|纸条|听到声音的格数|看到字幕的格数|
|---|---:|---:|
|甲|10|12|
|乙|40|42|
|丙|80|84|

从每张的第二个数减去第一个数，算出晚了几格。出现负数表示字幕来早了。我们规定只允许对整条字幕做同样的平移，不改变句子之间的距离。候选改法取三个差值的中位数，也就是从小到大排完处在中间的那个数；然后从每一句的字幕时刻减掉这个数。校对材料齐全、每句改完后相对声音的偏差不超过一格，而且没有出现负的显示时刻，才可以进入试制。否则暂停，请人决定能否留下带问题标记的预览，或者直接退回。这里不做正式发布。

请自己算一遍。把三个改完的字幕时刻写出来。再想想，如果只看“移动了几格”或者“至少有两句完全对上”这两件事，会得到什么错误结论？

### 一份最小的校对记录

差值依次是二、二、四，中间数是二。改完的字幕时刻变成十、四十、八十二。新的偏差分别是零、零、二。最后一句仍然晚了两格，超过课堂上约好的一格，因此不能直接进入正常试制。两句正确不能盖过剩下一句的问题。先把“建议整体提前两格”和“仍有丙句不合格”分两行写，别只保留前一句。

现在只改一个条件。丙的原字幕时刻换成八十三。这次改完是八十一，还晚一格，刚好在界限上，可以进入普通试制。再把它换成八十二、把乙的纸条暂时拿走。剩下两句都可以完全对齐，允许直接通过吗？不允许。我们没有证据判断乙，得先补齐它，不能把一句没查到写成这一句的误差为零。

再补一道反方向的。三句都早两格，字幕时刻改成八、三十八、七十八。差值全是负二。减负二等于往后挪两格，恰好回到应该出现的时刻。若你用绝对值把方向去掉，三句都会进一步提前。后面写程序时，这一例要和刚才的正方向一起进测试。

我们只在学怎样安排一次能恢复的工作。真实字幕还涉及句尾、重叠、时间基准、画面切换、字符可读性等。把一个教学阈值说成行业质量标准是错的。三处校准点也不能证明一部长片其他时刻必然准确。这里的“能试制”只针对这份课堂合同。

### 为什么偏偏选这件事教一张图

你把三张纸分给三位同学各算一行，再让第四位同学算中位数。如果一个人没交卷，第四个人什么时候可以开始？如果丙要人工再听一次，谁负责把这份工作和另一段访谈区分开？如果试制室已经接件，只是回单没送回来，第二天能不能照原样再交一次？

这就是 LangGraph 处理问题的位置。它把一项工作组织成相互连接的步骤，管理每一步看见什么、交回什么，以及接下来轮到谁。给它配好保存进度的工具，还能把一次办理分成多次运行。至于纸上的声音和字幕是否来自同一段、谁有权决定保留预览、试制室有没有真的收件，必须另有证据。

我们先沿着这次对时学会一条最短路线，接着把三张纸分出去，并故意让一张晚交、一次交错、一位同学临时请假。以后再换一部真的本地进度簿，关掉程序重新来，观察有些步骤为什么要重做，有些结果为什么还在。最后从一份历史记录分出“要是当时选择另一条路”的试验，看看能不能把过去发生过的事一起改变。

## 把课堂和工作电脑上的正式项目分开

### 先看看桌上缺不缺工具

前面的纸笔题只用了减法和排序。接下来会碰到 Python 里的函数、字典和列表。函数像一道可重复工序，字典把一个名字对应到一个值，列表能按顺序放好几项。看到 `s["lines"]` 可以先读成“在这份记录里按名字取出全部台词的时间资料”。需要单独补习的话，先看[Python 课](../foundation/python.md)里的函数参数、字典和异常部分，不用先学会模型训练。

这一组实跑使用普通六十四位 Windows、PowerShell、Python 3.14.5 的常规六十四位解释器和本机处理器。它与前面基础图使用的环境分开，也不要求先运行过前一组脚本。预留几百兆磁盘空间，准备能保存纯文本的编辑器。首次安装程序包需要访问允许的软件源；练习本身不填写账户、密钥，不调用大模型、外部跟踪平台或真实制片系统，不开放监听端口。后段会在新练习目录内创建专用的小型本地数据库，不要把它们改成现有文件。

请从自己的空白练习父目录打开 PowerShell，这个终端是输入命令、查看程序输出的窗口。先逐行执行：

```powershell
Get-Location
py -3.14 --version
Test-Path -LiteralPath .\cue-room
```

`Get-Location` 让你先认清所在目录。`py` 是这里选择 Python 的启动器，第二行应显示选中版本；第三行应是 `False`，说明没有重名的旧目录。如果没找到版本，先到[实验起步说明](../experiment-start.md)核对解释器安装。若目录已存在，换一个新的个人练习位置，别在旧的数据库上试。确认无误再逐步做下面的事：

```powershell
New-Item -ItemType Directory -Name cue-room -ErrorAction Stop
Set-Location -LiteralPath .\cue-room -ErrorAction Stop
py -3.14 -m venv .venv
if ($LASTEXITCODE -ne 0) { throw '请停在建立环境这一步。' }
.\.venv\Scripts\python.exe -m pip install --only-binary=:all: langgraph==1.3.3 langgraph-checkpoint==4.3.2 langgraph-checkpoint-sqlite==3.2.0 langchain-core==1.9.4
if ($LASTEXITCODE -ne 0) { throw '安装没有完成。' }
.\.venv\Scripts\python.exe -m pip check
```

前两行建立和进入 `cue-room`，这里 `cue` 指字幕出现的提示点。`venv` 创建本地虚拟环境，像只装这次所用工具的箱子。后面的命令直接写出箱子里解释器的路径，无须激活脚本。`-m pip` 让这个解释器运行安装工具。双等号给出明确的课堂版本，`--only-binary=:all:` 要求有对应的成品安装包。依赖检查应提示没有发现冲突。哪步报错就停在哪一步，不要带着前一个项目的环境硬跑。

### 四个包并不等于四台服务器

`langgraph` 是我们用来画工作关系并实际运行它的库；`langgraph-checkpoint` 提供保存和取回图进度需要的基础部件；`langgraph-checkpoint-sqlite` 让我们能选用 SQLite 这种嵌入本地程序的小数据库保存进度；`langchain-core` 是所依赖的基础组件。这里不会安装模型权重，也不需要在系统里启动一台常驻数据库。没有相应构建包时，核对平台位数、解释器和组织镜像同步情况，不要靠禁用证书检查解决。

现在做一个容易漏掉的准备：用干净的课堂终端，避免继承工作项目开启的外部跟踪。在当前 PowerShell 会话明确把下面两个跟踪开关设为关闭，不改变系统的永久设置。不要把真实项目的环境变量和凭证复制进课堂。重新打开终端继续实验时，先回到 `cue-room` 并重做这一组检查。

```powershell
$env:LANGSMITH_TRACING = 'false'
$env:LANGCHAIN_TRACING_V2 = 'false'
.\.venv\Scripts\python.exe -c "import sys, sqlite3; from importlib.metadata import version; print(sys.version.split()[0], sqlite3.sqlite_version, __debug__); print([version(n) for n in ('langgraph','langgraph-checkpoint','langgraph-checkpoint-sqlite','langchain-core')])"
.\.venv\Scripts\python.exe -c "from langgraph.graph import StateGraph, START, END; from langgraph.checkpoint.sqlite import SqliteSaver; print('ready')"
```

第一条检查命令显示解释器版本、内置数据库版本、是否打开断言检查，再顺序打印四个包的版本。我们实跑的第一行是 `3.14.5 3.50.4 True`。最后一条打印 `ready` 表示能导入核心部件。`True` 这里要保留为真，后面会用 `assert` 检查预先写下的条件，优化模式可能跳过这些检查。运行前可以用 `.\.venv\Scripts\python.exe -m pip freeze` 查看这次的完整依赖列表，记录以便比较。这里固定了直接相关的几个包，不代表所有间接依赖永远相同。

下面的文件一律存进 `cue-room`，和 `.venv` 同一级，编码选 `UTF-8`，扩展名是 `.py`。只复制代码块内的内容，按节运行，保留旧文件供后文导入。如果导入的模块名和你自己写的文件同名，先换个正确文件名，尤其不要叫 `langgraph.py` 或 `sqlite3.py`。看到带行号的错误要记录最早出错的位置，不要把断言删掉再宣布通过。

## 基础实验：把三张字条交给一条最短的工作线

### 一条线也能教你看懂状态更新

我们先安排三个工位。`check` 收材料，检查是不是这次的甲、乙、丙；`align` 算整条应该移多少；`grade` 看修订后有没有问题。现在不要问“为什么非要三个函数”，先看一条材料从哪儿来、到哪儿去、哪一步可以少动一格。

```text
开始 → 收材料 → 算整体偏移 → 按句验收 → 结束
```

上面的箭头表示谁完成以后轮到谁，不代表前面一个函数把整份参数直接传给下一个函数。它们在程序里各自交回一份小修改，由图整理成下一站能看到的状态。

新建 `timing.py`。字典里的 `A`、`B`、`C` 分别代表甲、乙、丙，每行有 `heard` 听到声音的时刻和 `shown` 字幕出现的时刻。为了先把计算做准，时间都用非负的整数格。最后的 `samples` 帮我们造出几组可以独立核对的课堂输入。

```python
from typing import TypedDict
from langgraph.graph import END, START, StateGraph

class Line(TypedDict):
    key: str
    heard: int
    shown: int

class Sheet(TypedDict, total=False):
    lines: list[Line]
    gaps: dict[str, int]
    shift: int
    residual: dict[str, int]
    bad: list[str]

def check(s: Sheet):
    rows = s.get("lines")
    if type(rows) is not list or len(rows) != 3:
        raise ValueError("three_rows_required")
    gaps = {}
    for row in rows:
        if type(row) is not dict or set(row) != {"key", "heard", "shown"}:
            raise ValueError("wrong_shape")
        name = row["key"]
        if name not in ("A", "B", "C") or name in gaps:
            raise ValueError("wrong_line")
        for field in ("heard", "shown"):
            if type(row[field]) is not int or not 0 <= row[field] <= 1000:
                raise ValueError("wrong_tick")
        gaps[name] = row["shown"] - row["heard"]
    return {"gaps": gaps}

def align(s: Sheet):
    return {"shift": sorted(s["gaps"].values())[1]}

def grade(s: Sheet):
    fixed = {row["key"]: row["shown"] - s["shift"] for row in s["lines"]}
    remain = {k: gap - s["shift"] for k, gap in s["gaps"].items()}
    bad = sorted(k for k, v in remain.items() if abs(v) > 1 or fixed[k] < 0)
    return {"residual": remain, "bad": bad}

def build():
    g = StateGraph(Sheet)
    g.add_node("check", check)
    g.add_node("align", align)
    g.add_node("grade", grade)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_edge("align", "grade")
    g.add_edge("grade", END)
    return g

def samples(shown=(12, 42, 84)):
    rows = [{"key": k, "heard": h, "shown": t}
            for k, h, t in zip("ABC", (10, 40, 80), shown, strict=True)]
    return {"lines": rows}

if __name__ == "__main__":
    app = build().compile()
    for data, delta, failed in [
        (samples(), 2, ["C"]),
        (samples((12, 42, 83)), 2, []),
        (samples((8, 38, 78)), -2, []),
        (samples((0, 50, 90)), 10, ["A"]),
    ]:
        out = app.invoke(data)
        print(out["shift"], out["residual"], out["bad"])
        assert out["shift"] == delta and out["bad"] == failed
        assert out["lines"] == data["lines"]
    missing = {"lines": samples()["lines"][::2]}
    try:
        app.invoke(missing)
    except ValueError as exc:
        assert str(exc) == "three_rows_required"
        print("rejected", exc)
    else:
        raise AssertionError("missing line accepted")
```

执行 `.\.venv\Scripts\python.exe timing.py`。前三行应该印出我们在纸上算过的结果。重点核对第一行 `2 {'A': 0, 'B': 0, 'C': 2} ['C']` 和第三行开头的负二。第四行看起来很古怪，甲原字幕从零开始，另外两句都晚了十格，整体如果提早十格，甲就跑到片子开始以前了。最后一行打印 `rejected three_rows_required`，表示材料少了一张，被入口拒绝。

### 老师带你从下往上读第一遍

先找到靠近末尾的 `app.invoke(data)`。`data` 只有原始三行，为什么 `out` 却有差值、建议平移量、剩余偏差和问题编号？因为上面已经编好规则。`build` 把节点和连线登记在一张 `StateGraph` 里，`compile` 把这张图整理成可运行的对象。此时没有算任何字幕。直到 `invoke` 收到这次输入，执行才开始。这里没有给图配进度簿，每次调用都是从头走一遍。

`START` 和 `END` 是起点与终点的特殊标志，自己不做业务计算。`add_node("check", check)` 里左边那个带引号的词是这个工位在图中的名字，右边是不带小括号的函数。登记时把函数交给图，而不是当场让它处理一张不存在的表。`add_edge` 则接好两个位置的先后关系。顺着这些边走，第一站能拿到原始三行，但此时不可能已经拿到下一站才准备计算的 `shift`。

再找顶部 `TypedDict`，它把一份字典会有哪些键、对应什么类型写给读代码的人和检查工具。`Line` 描述单行材料，`Sheet` 描述整个过程。`total=False` 说明流程不同阶段可能只具备部分字段，第一步还没有验收结果。这里没有因为声明了 `int` 就真的替你检查外部数据，所以 `check` 明确要求是三张、规定的字段、不同的三个编号、零到一千格的整数。真假值虽然能在 Python 里参加许多整数运算，这里仍把它们挡住，因为一句字幕不应该在“真格”出现。

`check` 交回的字典只有 `gaps` 这一项。`align` 只拿要用的三项差值，`sorted` 从小到大排，`[1]` 是从零开始数的第二项，恰好是这里固定三张的中位数。它又只交一项。到了 `grade`，我们不但看到了最新的 `shift`，还看得到开始时的 `lines` 和第一站的 `gaps`。你可以把每个字段想成工作表上的一栏，没有收到更新的栏通常继续保留，收到了更新的栏按自己的规则处理。

在 `grade` 里，`fixed` 是移动以后实际出现的格子，`remain` 是相对听到声音还差多少，`abs` 只在判断剩余偏差大小时才把正负方向去掉。`fixed` 作为函数里的局部变量用完即止，没有跟着返回给图。如果以后需要从保存的进度里直接读出它，要把数据按约定交回状态，或者确认可以通过原始材料和算法版本重新计算，不能以为函数里面起过的名字都会被图记住。

### 三个小反例，能帮你找到坏在哪一层

请在正常脚本能工作的前提下，另开 `corners.py`。你要找出材料明明有三行却不合格的例子，再验证一条肉眼看偏差不大、实际却落在零以前的字幕。最后一个例子故意把材料顺序反过来，问的是程序在按编号认人还是看名单位置。

```python
from timing import samples, build

app = build().compile()
for index, field, value, expected in [
    (2, "key", "B", "wrong_line"),
    (0, "shown", True, "wrong_tick"),
    (1, "heard", 40.0, "wrong_tick"),
]:
    case = samples()
    case["lines"][index][field] = value
    try:
        app.invoke(case)
    except ValueError as exc:
        assert str(exc) == expected
        print("caught", field, exc)
    else:
        raise AssertionError("bad input accepted")

case = samples((1, 42, 82))
case["lines"][0]["heard"] = 0
out = app.invoke(case)
print("before zero", out["residual"], out["bad"])
assert out["residual"]["A"] == -1 and out["bad"] == ["A"]

case = samples()
case["lines"].reverse()
assert app.invoke(case)["bad"] == ["C"]
print("reversed: C")
```

执行 `.\.venv\Scripts\python.exe corners.py`。第一组里用乙冒充丙，张数仍然是三，实际缺丙。随后是把是非值当时间、把看似整数的浮点数混进整数格。最后两行，前一行甲的误差只有负一，但它的声音在零，改完的字幕时刻是负一，还是得标记。下一行顺序逆转后仍为丙有问题。这个检查只说明这套按编号验收的逻辑不依赖来单顺序，并未检验一条真实字幕文件的时序是否合法。

运行没输出，先看 `if __name__ == "__main__"` 下面的代码有没有保留。这个条件让 `timing.py` 作为主程序执行时才自行测验，被后面文件导入时就不重复打印。找不到 `timing` 先核对是不是把两段保存在不同目录。若打印结果只剩下问题编号而没有原始行，检查你打印的是 `grade` 这个函数单独交的更新，还是整张图返回的状态。这两个东西下一节会同时出现。

## 给传送带挂两块屏幕：这一步交了什么，整张表又有什么

### 读进度之前先分清有没有重新办一遍

制作员想在每道工序完成后看一眼进度。有人写了两次调用，第一次运行图拿最终结果，第二次再走一次图拿中间过程。纸面加减法无所谓，但如果图里有一次付费转写或一次送件，这就变成办了两遍。我们要在同一次运行里看不同角度，不能把两次相似的执行拼成一份轨迹。

新建 `screens.py`。这次用 `stream` 获取可以一条条读取的事件，明确指定 `version="v2"` 的事件外形。`updates` 表示节点交出的增量，`values` 表示相应时点图里的可见值。先猜：哪种屏幕最先有机会显示最原始的三张纸，哪种屏幕能直接告诉你某一项是哪个函数刚交的？

```python
from timing import build, samples

app = build().compile()
writes, views = [], []
for part in app.stream(samples(), stream_mode=["updates", "values"], version="v2"):
    kind, data = part["type"], part["data"]
    if kind == "updates":
        writes.append(data)
        print("new", [(name, sorted(patch)) for name, patch in data.items()])
    if kind == "values":
        views.append(data)
        print("now", sorted(data))

assert [list(w) for w in writes] == [["check"], ["align"], ["grade"]]
assert [sorted(v) for v in views] == [
    ["lines"],
    ["gaps", "lines"],
    ["gaps", "lines", "shift"],
    ["bad", "gaps", "lines", "residual", "shift"],
]
assert views[-1]["bad"] == ["C"]
```

执行 `.\.venv\Scripts\python.exe screens.py`。`now` 是当前能见到的全部栏名，第一次就有一项，叫 `lines`。`new` 第一次出现时是 `check` 交来 `gaps`。再往后，一直看到 `now` 里有五个名字，`new` 却只有三次。这里每一步恰好只有一个处理节点；后面大家同时干活时，不能再拿更新事件条数当成前进的轮数。

### 对外只给一张收条，中间过程是不是自然保密

有人发现，当前结果里连每一句对应的时间都在，但来领取试制结果的人只需要知道整体偏移量和有问题的编号。我们可以把入口与出口各自允许的字段分开写。这样做会不会顺带把过程中形成的每一行也藏起来？做个专门的实验。

新建 `curtain.py`。只用合成坐标。下面的观察只问某个字段有没有出现，不把整行材料打印出来。

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from timing import Sheet, Line, samples, check, align, grade

class Entry(TypedDict):
    lines: list[Line]

class Public(TypedDict):
    shift: int
    bad: list[str]

g = StateGraph(Sheet, input_schema=Entry, output_schema=Public)
for name, work in [("check", check), ("align", align), ("grade", grade)]:
    g.add_node(name, work)
g.add_edge(START, "check")
g.add_edge("check", "align")
g.add_edge("align", "grade")
g.add_edge("grade", END)
app = g.compile()

if __name__ == "__main__":
    receipt = app.invoke(samples())
    print("outside", receipt)
    assert receipt == {"shift": 2, "bad": ["C"]}
    keys = set()
    for part in app.stream(samples(), stream_mode="updates", version="v2"):
        for patch in part["data"].values():
            keys.update(patch)
    print("inside", sorted(keys))
    assert {"gaps", "residual"} <= keys
```

执行 `.\.venv\Scripts\python.exe curtain.py`。这里为了比较不同入口，有意识地对同一份合成数据运行两次，图中只有计算，没有写到外部。第一行只有对外的两项，第二行却仍有初始差值和剩余偏差。`input_schema` 和 `output_schema` 分别是图接收和交付的结构说明，`updates` 则记录一次次工序更新。它有另一种使用目的，不能把原始事件直接当成面向普通制片人的安全消息。

如果你没看到这两项，先查流模式是不是选错了，是不是先用了仅允许某几个字段的事件投影，以及框架版本有没有变化。`part["type"]` 是事件类别，`part["data"]` 是这类事件的内容；多种模式一起开时，要按类别解析，不能把所有数据都当成“节点名到字典”的映射。`ns` 在多层图里用来区分事件来自哪个图内位置，本例没有子图，不需要根据它再拆。

真实系统要做的是另行构造可见进度，例如只保留“收件、校准、待核、试制完成”及允许显示的数量。再按用户和资料范围授权。开发人员的调试轨迹、模型输入、暂停时给校对员看的字段、持久化的历史记录都需要各自的权限与保留策略。缩小一处输出只说明你缩小了一处，不能替代其他出口的检查。可对照[图的输入、输出及内部字段](https://docs.langchain.com/oss/python/langgraph/graph-api)和[流事件的统一外形](https://docs.langchain.com/oss/python/langgraph/streaming)。

## 为什么坐在同一排的两个人，都没能看见刚算出来的数字

### 先做一张看似能节省时间的错图

同事把算偏移和验收接在同一位置，想让两件事并排做。他的理由是：“验收那位动作慢一点，等他开始算的那一刻，旁边算中位数的同事已经交了。”用人类办公室的经验听着有几分道理，但可以用两张记录把它彻底分开。

我们借用一种刻意做得很短的观察节点 `peek`。它只回答“我有没有见到整体偏移量”。要是没见到就写一个明确的空值，不拿零冒充。我们让另一个同学把偏移量算好，把数字写在他自己的工作单上。再安排一个合看两张答案的工位。

新建 `rounds.py`。`Probe` 在已有的工作表上多留了两个位置，`seen` 存观察到的数字，`pair` 存最终对照。先画出一种平排、一种前后排。写代码前如果已经能推断结果，请把两种情况下的 `pair` 填好。

```python
from langgraph.graph import StateGraph, START, END
from timing import Sheet, align, samples, check

class Probe(Sheet, total=False):
    seen: int | None
    pair: list[int | None]

def peek(s: Probe):
    return {"seen": s.get("shift")}

def compare(s: Probe):
    return {"pair": [s["shift"], s["seen"]]}

def order(parallel):
    g = StateGraph(Probe)
    for k, fn in [("check", check), ("align", align),
                  ("peek", peek), ("compare", compare)]:
        g.add_node(k, fn)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    if parallel:
        g.add_edge("check", "peek")
        g.add_edge(["align", "peek"], "compare")
    else:
        g.add_edge("align", "peek")
        g.add_edge("peek", "compare")
    g.add_edge("compare", END)
    return g.compile()

if __name__ == "__main__":
    for parallel, expected in [(True, [2, None]), (False, [2, 2])]:
        out = order(parallel).invoke(samples())
        print(parallel, out["pair"])
        assert out["pair"] == expected
```

执行 `.\.venv\Scripts\python.exe rounds.py`。第一行 `True [2, None]`，第二行 `False [2, 2]`。最值得追问的是，第一行为什么能同时出现二和空。它们并不矛盾：左边是汇合后已经存在的偏移；右边是上一轮那位观察员实际看到的旧材料。不要在 `peek` 里多等半秒，应该把它接在交来它要用的数字的工位后面。

### 一轮计算不是一段固定的墙钟时间

官方把这样的轮次叫 `super-step`，常译为超步。它是逻辑推进单位，不是一定耗时一毫秒或一秒。一次有多位同学可以同时工作时，他们拿的是本轮开始能看到的材料，各自上交更新。等这一轮的工作按规定处理，运行时再把更新按字段规则合并，随后才让下一轮读到新结果。它不替你的 Python 对象做任意深度的不可变隔离，所以还要遵守不原地篡改共享嵌套对象的编程约定。

第一种摆法，第一轮收材料，第二轮算偏移与观察并排，第三轮对照。观察拿到的只有收完材料那一刻的记录。第二种摆法，算偏移与观察分成两轮，结果自然不同。你可以把 `samples()` 额外加上一个模拟的旧偏移量九十九，在第一种摆法里再试：看到旧数字有时候比直接看不见更危险，因为它恰好是个可以被拿去计算的整数。

`add_edge(["align", "peek"], "compare")` 在这里表达等两个上游都完成再安排对照。它与“任意一边到达都能推动后续”并不总是一回事。两支恰好同轮返回时，用例可能看不出区别。待会儿让其中一支多走一道手续，那个差别就会自己冒出来。先记住：真正有数据依赖的工序要用连接关系表达先后；真正独立的工序才适合并排。

遇到平排实验直接报错，先确认 `seen` 和 `pair` 确实登记在 `Probe` 上，图不是仍然只用老的 `Sheet`。如果 `peek` 用中括号强制取一个还不存在的键，程序会抛缺键异常；这里特地用 `get` 让缺失成为一个能观察的样本，而不是替生产流程放行缺失的依据。

## 故障注入：只看最后一行，完全发现不了提前交件

### 同一个终点为什么出现两次

一份字幕要做两件互相独立的事。甲组核对对时结果，调用我们写好的 `align` 再调用 `grade`，因此走两站。乙组只核对这次送来的是不是三个指定的编号，走一站。两组结束后才能交给试制窗口。大家已经把两条线都画到试制窗口了，值班员却投诉它收到过一份标注“尚未核完”的交件。

新建 `join.py`，先不要拿任何真材料试。用 `visits` 当窗口前的计数纸，只有记录这个动作，不做外部试制。试猜下面两种连线的最终 `status` 是否不同，再猜计数纸是否相同。两个问题缺一不可。

```python
from langgraph.graph import START, END, StateGraph
from timing import Sheet, samples, check, align, grade

class Batch(Sheet, total=False):
    names: list[str]
    status: str

def count_names(s: Batch):
    return {"names": sorted(s["gaps"])}

def run(wait):
    visits = []

    def counter(s: Batch):
        ready = "bad" in s and s.get("names") == ["A", "B", "C"]
        status = "ready" if ready else "incomplete"
        visits.append(status)
        return {"status": status}

    g = StateGraph(Batch)
    for name, fn in [("check", check), ("align", align), ("grade", grade),
                     ("count", count_names), ("counter", counter)]:
        g.add_node(name, fn)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_edge("align", "grade")
    g.add_edge("check", "count")
    if wait:
        g.add_edge(["grade", "count"], "counter")
    else:
        g.add_edge("grade", "counter")
        g.add_edge("count", "counter")
    g.add_edge("counter", END)
    out = g.compile().invoke(samples())
    return out["status"], visits

if __name__ == "__main__":
    early = run(False)
    fixed = run(True)
    print(early)
    print(fixed)
    assert early == ("ready", ["incomplete", "ready"])
    assert fixed == ("ready", ["ready"])
```

执行 `.\.venv\Scripts\python.exe join.py`。预期两行最前面都是 `ready`。错误图的列表却先有 `incomplete` 再有 `ready`，修订图只有一次 `ready`。这里“材料齐全”只是说可以把核对结果交给下一位同事判断，并不等于没有坏句，更不表示校对员已经批准。第一份课堂输入仍有丙句偏差。

### 不用调试器，给出能推翻误判的时间线

第一轮，`check` 收齐。第二轮，`align` 与 `count` 各自拿一份合格输入做事。错误图里 `count` 做完就有一条自己的边能把窗口唤醒。第三轮，验收员 `grade` 和窗口 `counter` 并排干活。窗口看不到同轮刚形成的 `bad`，所以先记一次不完整。第四轮，验收员交回的更新已经可见，验收员的边又把窗口唤醒一次，这次终于完整。相同状态栏经过两轮更新，最后只剩完整的那一项。

正确图里，第二轮数完编号只完成了汇合条件的一半。第三轮验收员做完后，窗口才会在第四轮出现一次。它不必依靠“最后一次覆盖掉之前的错误”来装成正确。这就是为什么我让你同时断言进过几次以及最后留下什么。若窗口做的是发送，第一次东西可能已经出去了，覆盖状态不能召回它。

另一个常见误解是“已经有一条边到了 `END`，图应该马上把所有人赶走”。这个标志不是对其他在途分支广播的紧急停止按钮。判断图为什么仍然在办，先看还有哪些分支有工作、有哪些消息会继续激活节点。更不能把一个分支结束看成其余分支已完成的证明。

### 还差一份并不总是要继续等

想象乙组只在国外片源存在时才派人。你仍然把固定的甲、乙两组都写进等待名单，国内片源根本不会触发乙组。这次缺一半汇合信号，不一定表现成每秒都在忙的死循环，也可能是其他工作都已结束、你期待的窗口根本没运行。要区分“没有待办了”和“预期业务节点都到过”。

一种处理法是始终安排乙组，只让它在不适用时交回明确的“不适用”结果，再由窗口按业务规则判断。另一种是让选择路线的地方明确决定本次实际需要的各组，并让汇总依据这份名单核对。不能把“因为出错一张也没收到”和“这次不适用”用同一个空列表敷衍过去。只写“知道了汇合写法”远远不够，还要知道谁在什么条件下必须交卷。

若你错误图里也只出现一次，先看两条分支是否仍然相差一站，是否无意间把计算与检验压进同一个函数。若正确图末尾报找不到状态，检查成组的前置名字是否都真的被执行。把两种连线原样重跑，观察错误版确实出现两次、修订版只一次后再继续。脚本退出，纸面用的两条列表就消失。

## 从固定的三位同学，换成按名单分发工作

### 每张纸发出去时，能不能只给这一句

刚才的三个时间点太少，一个函数一次算完最方便。现在假设后来的真实工作每句都要单独核查，甚至要按不同材料取一个局部说明，调用次数由本次收到的条数决定。图不能预先为第一句、第二句一直到第五千句画五千套不同名字。`Send` 让我们在运行到这里时，决定把哪一份输入交给哪个工位。工位名字可以一样，拿到的任务却不同。

这一节先保持三句，不是给三个减法强加性能优势，而是为了能独立和旧算法逐项比较。分发给每个人时只给本句编号、原差值、建议平移量和字幕时刻。不需要把别人负责的时间全抄过去。收到结果以后先核对人数、编号和内容，再决定是否有问题。最后把第三句改成合格，证明流程并不是写死了要返回丙。

新建 `dispatch.py`。`inspect_one` 只处理一个人的材料，`reports` 会接到多个人交回的结果，`collect` 是本轮的汇总工位。请留意为单人定义的输入形状和全图的工作表并不一样。

```python
from typing import Annotated, TypedDict
from operator import add
from langgraph.graph import START, END, StateGraph
from langgraph.types import Send
from timing import Sheet, check, align, build, samples

class Crew(Sheet, total=False):
    reports: Annotated[list[dict], add]
    stage: str

class Piece(TypedDict):
    key: str
    gap: int
    shift: int
    shown: int

def assign(s: Crew):
    return [Send("inspect_one", {
        "key": r["key"], "gap": s["gaps"][r["key"]],
        "shift": s["shift"], "shown": r["shown"]
    }) for r in s["lines"]]

def inspect_one(piece: Piece):
    left = piece["gap"] - piece["shift"]
    start = piece["shown"] - piece["shift"]
    return {"reports": [{"key": piece["key"], "left": left, "start": start}]}

def collect(s: Crew):
    reports = s["reports"]
    keys = sorted(r["key"] for r in reports)
    if keys != sorted(s["gaps"]):
        raise ValueError("coverage")
    remain = {r["key"]: r["left"] for r in reports}
    bad = sorted(r["key"] for r in reports if abs(r["left"]) > 1 or r["start"] < 0)
    return {"stage": "collected", "bad": bad, "residual": remain}

def crew_graph():
    g = StateGraph(Crew)
    g.add_node("check", check)
    g.add_node("align", align)
    g.add_node("inspect_one", inspect_one)
    g.add_node("collect", collect)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_conditional_edges("align", assign)
    g.add_edge("inspect_one", "collect")
    g.add_edge("collect", END)
    return g

if __name__ == "__main__":
    team = crew_graph().compile()
    single = build().compile()
    for data in (samples(), samples((12, 42, 83)), samples((8, 38, 78))):
        truth = single.invoke(data)
        out = team.invoke(data)
        print(out["stage"], len(out["reports"]), out["bad"])
        assert out["residual"] == truth["residual"]
        assert out["bad"] == truth["bad"]
        assert out["stage"] == "collected"
```

执行 `.\.venv\Scripts\python.exe dispatch.py`。应有三行 `collected`，每次收齐三张小报告，三次的坏句名单依次是只有丙、空、空。检查的是每句剩余偏差的字典和问题编号；没有让一位同学跑在另一位前面成为程序必须遵守的业务规则。

### 为什么这一次不是三个人各自把整张表交回来

`add_conditional_edges("align", assign)` 让中位数算完以后运行派单函数。这次返回的不是一个固定的“去甲组”名字，而是一份工作安排。`Send` 的第一项指定从哪个节点接活，第二项只给这个任务需要的输入。`inspect_one` 不需要全图的 `lines`，也不应该为了偷看别人的输入去翻外部的全局表。将程序写成“拿到一份就核一份”以后，日后核一条的测试也很容易单独做。

派出去的三个任务虽然都叫 `inspect_one`，但它们是不同的工作。每个任务返回一个只含一份新报告的列表。`Annotated` 在普通类型旁附上一条运行规则；`operator.add` 里的 `add` 对两个列表做拼接。因此 `reports` 这个字段知道多份更新应该如何归并。假如每个人先把手头见过的旧名单抄回来，再在末尾加自己的报告，就会把旧名单反复交给加法，这和每人只交新报告完全不同。

这里所有派单都在同一处分出，各自只做一道工序，然后进同一轮后的汇总。请不要由此推断任意长短不一的分支都会自动等齐。我们刚刚已经见过错图。万一派出名单是空的，也不能指望收到一份特殊的空回应自动把下一站叫醒。本节收件时已经要求恰好三行，空名单走不到这里。要支持空输入，请为它另外画一条日后能检验的明确路线。

还有一个精度问题。两种算法都借用了 `check` 和 `align`，所以即使它们结果一样，也不能证明前半段是正确的。如果有人把中位数换成最小值，两边都可能以同样方式错。最先做的纸上反向例和动手拆开的那三张小卡一直有用。让两份程序互相核对时，写出它们共用什么，再决定还缺哪一份独立证据。

### 同一个名单来了两遍，程序真的会认得出来吗

新建 `roster.py`。我们不用改图的内部实现，先像验收员一样把几份手工报告送给 `collect`，再反过来从派单环节故意发错名单。只用程序里的临时数据，退出就干净。先猜“一张甲、一张乙、又一张乙”能不能逃过检查，哪怕最后仍然是三张。

```python
from langgraph.graph import StateGraph, START, END
from timing import samples, align, check
from dispatch import Crew, assign, inspect_one, collect

def twisted(s):
    jobs = assign(s)
    return [jobs[0], jobs[1], jobs[1]]

def test(route):
    g = StateGraph(Crew)
    for k, fn in [("check", check), ("align", align),
                  ("inspect_one", inspect_one), ("collect", collect)]:
        g.add_node(k, fn)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_conditional_edges("align", route)
    g.add_edge("inspect_one", "collect")
    g.add_edge("collect", END)
    return g.compile().invoke(samples())

if __name__ == "__main__":
    good = test(assign)
    assert collect(good)["bad"] == ["C"]
    added = {**good, "reports": good["reports"] + good["reports"][:1]}
    for run in (lambda: collect(added), lambda: test(twisted)):
        try:
            run()
        except ValueError as exc:
            assert str(exc) == "coverage"
            print("rejected", exc)
        else:
            raise AssertionError("wrong roster accepted")
    print("fixed", test(assign)["bad"])
```

执行 `.\.venv\Scripts\python.exe roster.py`。两次都要打印 `rejected coverage`，最后恢复正常派单，重新看到只有丙不合格。第一个坏样本是多了一张，拿集合去重再比的话，甲乙丙集合还是一样，可能误判。第二个坏样本是重了一张又少了一张，只看长度也会误判。排序后逐项比较，能同时发现这两类问题。

这两关即使都过了，还是有一种反例。有人把甲的剩余误差抄成丙的，条数、编号都正确，内容错了。这里需要来源对应、每条结果的算法版本、重算或抽检，不能要求名单检查同时承担计算正确性。另一个常见问题是没有运行 `collect`，下一站却把没有 `bad` 的状态当作正常空名单，所以正文测试还必须看 `stage` 是否真正走到已汇总。

`add` 并不认识谁交过什么，它只负责接长。若同一材料重复到来是正常情况，业务应该先决定重复的意义。可以让报告按“片段版本、台词编号、校准策略版本、取证轮次”有稳定身份；同一身份相同内容不重复计入，同一身份不同内容隔离为矛盾。若要保留每次尝试，也可以让尝试记录单独累加，最终结果只取经确认的那一份。前文的按证据编号归并练习可以对照复习。这次特地选择严格拒绝重复交卷，让你看清缺少规则时程序会怎么错。

## 什么时候应该再试一次，什么时候应该改走另一条路

### 对时员提出一个糟糕的优化建议

“丙还差两格，我们再求一遍中位数不就好了？”老师请他再算一次。材料没换，差值二、二、四，中位数仍然是二，改完丙仍然晚两格。不管多做几遍相同计算，都没有新证据。相反，如果是档案材料暂时没读到，隔一会再试，结果可能变化。

这两类需求很容易被放进同一个循环。第一类是业务上的不满意，下一轮应该有新的信息、不同的策略、明确的转人工条件。第二类是某次工序暂时办不成，允许按受限的重试策略再执行同一个节点。把两者都叫“重试”，你就很难说清今天到底会查几次资料、交几次件。

我们先做一次真正的节点重试。新建 `try_read.py`。不读文件也不发网络请求，让读取工位头几次拿到特定错误，借此比较遇到不同情况时会进入工位几次、最终交出几条有效更新。

```python
from typing import TypedDict
from langgraph.graph import START, END, StateGraph
from langgraph.types import RetryPolicy

class NotReady(Exception):
    pass

class Note(TypedDict, total=False):
    clip: str
    available: bool

def attempt(failures, kind):
    log = []

    def take(s: Note):
        log.append(s["clip"])
        if len(log) <= failures:
            raise kind("not_returned")
        return {"available": True}

    g = StateGraph(Note)
    policy = RetryPolicy(max_attempts=3, initial_interval=0.01,
                         backoff_factor=2, jitter=False, retry_on=NotReady)
    g.add_node("take", take, retry_policy=policy)
    g.add_edge(START, "take")
    g.add_edge("take", END)
    try:
        result = g.compile().invoke({"clip": "river"})
    except (NotReady, ValueError) as exc:
        return len(log), type(exc).__name__
    return len(log), result["available"]

if __name__ == "__main__":
    for n, kind, expect in [
        (0, NotReady, (1, True)),
        (2, NotReady, (3, True)),
        (3, NotReady, (3, "NotReady")),
        (1, ValueError, (1, "ValueError")),
    ]:
        actual = attempt(n, kind)
        print(actual)
        assert actual == expect
```

执行 `.\.venv\Scripts\python.exe try_read.py`。最顺利的一次只进一次工位。暂时读不到两次，第三次可以，最后仍是可用。若前三次都读不到，最后一次抛出 `NotReady`。遇到 `ValueError`，连第二次都没有。几种情形掉到相同的“没拿到”页面时，排障人员要能分别看见原始原因、实际尝试次数和是否用尽预算。

### 拧开那几个常见的重试旋钮

`RetryPolicy` 是交给运行时的一份节点尝试约定。`retry_on` 只把我们特设的 `NotReady` 异常当成暂时性的。`max_attempts=3` 指包括第一次在内至多尝试三次，不是失败后再加三次。`initial_interval` 用秒表示第一次重试前的基础等候，`backoff_factor` 是后续间隔的放大倍数。`jitter=False` 在课堂里关掉额外的随机扰动，便于解释。这里的两次基础等候是百分之一秒和百分之二秒，没有承诺程序一定在某个精确时刻结束。

正式系统很少希望成百上千个请求同时失败、同时醒来、又同时打向刚恢复的存储。决定限制次数以后，要给出间隔上限、随机分散和整体截止时间，还要问下游有没有要求暂缓到某个时刻。一次请求翻开客户端重试、节点重试和外层任务重做三层，不妨拿纸算最大次数。每层都最多三次，若嵌套且每次外层都把内层预算重置，理论上可能打出二十七次调用。某条图走了一个业务节点，不等于只出过一次门。

`log` 是为了模拟一次次真实到访，存在这次函数外面的一小份内存里，失败不会自动抹去它。只有成功那次才把 `available=True` 作为正常更新交回。这个反差值得牢记。如果第一次失败之前写下的不是课堂列表而是对外通知，重试时通知可能发第二次。抛出异常之后图没有拿到你的正常更新，不意味着外面一切都被撤销。

如果四行结果跟本节不符，先看 `retry_policy` 究竟装在哪个节点上，`NotReady` 和要捕获的异常类是不是同一个。若某层把异常接住改成了一份正常返回，重试策略未必再看得到它。要判断应不应该再试，得先弄清工具把哪一类失败改成了值，哪一类留给上层处理。具体策略字段见[节点容错与重试说明](https://docs.langchain.com/oss/python/langgraph/fault-tolerance)。

### 另一种转圈：有新的校对材料才准重新评

现在来完成业务上的第二轮。第一次交来的仍是丙在八十四格的资料。档案员还可以提供一次基于新听录的候选，丙可能调到八十三，也可能仍是八十四，或者根本没有新材料。我们规定最多补一次。若仍不满足要求，交人工；不要把旧字幕在已经挪过的结果上又挪一次。

新建 `again.py`。`route` 是检查完一轮以后选择方向的函数。`choices` 存放约定好的替代输入，`used` 专门数用了几轮补充材料，不是三张字条的张数。`history` 每轮留下当时的问题编号，便于看到程序究竟有没有进展。

```python
from typing import Annotated
from operator import add
from langgraph.graph import StateGraph, START, END
from langgraph.errors import GraphRecursionError
from timing import Sheet, Line, check, align, grade, samples

class Scoring(Sheet, total=False):
    choices: list[list[Line]]
    used: int
    history: Annotated[list[list[str]], add]
    result: str

def mark(s: Scoring):
    partial = grade(s)
    return {**partial, "history": [partial["bad"]]}

def route(s: Scoring):
    if not s["bad"]:
        return "pass"
    if s["used"] < 1 and s["used"] < len(s["choices"]):
        return "next"
    return "hold"

def replace(s: Scoring):
    i = s["used"]
    return {"lines": s["choices"][i], "used": i + 1}

def build_loop(stuck=False):
    g = StateGraph(Scoring)
    for key, fn in [("check", check), ("align", align), ("mark", mark),
                    ("replace", replace)]:
        g.add_node(key, fn)
    g.add_node("preview", lambda s: {"result": "preview"})
    g.add_node("manual", lambda s: {"result": "manual"})
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_edge("align", "mark")
    if stuck:
        g.add_edge("mark", "check")
    else:
        g.add_conditional_edges("mark", route, {
            "pass": "preview", "next": "replace", "hold": "manual"
        })
    g.add_edge("replace", "check")
    g.add_edge("preview", END)
    g.add_edge("manual", END)
    return g.compile()

def job(*last_ticks):
    choices = [samples((12, 42, t))["lines"] for t in last_ticks]
    return {**samples(), "choices": choices, "used": 0, "history": []}

if __name__ == "__main__":
    for initial, destination, expected in [
        (job(), "manual", [["C"]]),
        (job(83), "preview", [["C"], []]),
        (job(84, 83), "manual", [["C"], ["C"]]),
    ]:
        out = build_loop().invoke(initial, {"recursion_limit": 15})
        print(out["result"], out["history"], out["used"])
        assert (out["result"], out["history"]) == (destination, expected)
    try:
        build_loop(True).invoke(job(), {"recursion_limit": 7})
    except GraphRecursionError:
        print("stopped_by_runtime")
    else:
        raise AssertionError("loop did not stop")
```

执行 `.\.venv\Scripts\python.exe again.py`。第一份直接交人工，补充次数为零。第二份第一次有问题，下一轮清空，走试制。第三份即使档案员后面还有个更好的方案，一次补充名额用完了，由人工接手。最后一行显示 `stopped_by_runtime`，故意出错的图被运行时拦住。这一段的试制、交人工仍然只是结果文字，没有真正交件，也没有在等待某个人回复。

### 为什么不是把步数限制调大就好

`add_conditional_edges` 的第二个参数在这里选一个分支名，第三个参数把分支名对到真实节点。`pass` 对上 `preview`，`hold` 对上 `manual`。当判断返回 `next`，只表示应当走向替换材料这道工序；它没有替你完成替换。`replace` 必须既换掉原材料又推进已用次数，然后重新走收件、对时、验收。只换掉字幕继续沿用旧差值，会让后面的结果和屏幕看见的输入不一致。

`recursion_limit` 是运行配置里给这次图计算使用的步数保护，不在本例的状态字段里，也不是 Python 函数递归的调用栈上限。一次业务上的“重新听录”可能跨过替换、收件、计算和验收好几个节点。反过来，很多同轮并行的工序也不能按人数直接折算成同样多轮。保留一个由业务解释得清的上限，再用运行时限制兜住错误连线，两道限制解决的问题不同。

故障图压根没再问 `route`，每次验收后强行回去。同一份输入算多少次都不会有新事实。如果你只把保护值从七改成七十，交给人工的路线仍然没接上，额外九倍的预算会花在哪里？先找一串连续事件里重复的节点序列、相邻轮输入和业务计数有没有变化，再查选择函数、状态更新和边。若材料确实变化、按规定需要更多步骤，再讨论有根据地调整预算。

本例 `choices` 是两三份极小的材料，生产中不应该把所有可能用的音视频副本一股脑塞在状态里。要保存的是可验证的引用、校对版本、可访问范围与输入摘要。要是下一轮材料在等待时已经被更换，就该按新输入重新核对，不把前一版“没有问题”的结论沿用下去。

## 半张交卷表的谜题：一人失败，另一人到底算没算完

### 让检查点第一次登场

刚才每次启动都是一批新材料。现在把课题换成同一批材料办到一半出了错。到这一步，图运行的内存状态、成功同学已经交出去的结果、业务宣布这一轮已经结束，可能处在三个不同的位置。用一个内存里的进度簿先把区别做出来。

先在纸上画四个格子：“收件”“核句”和“核授权标记”并列占中间两格，“合看”占最后一格。本次授权标记只是一个合成的资料开放状态，不实现真实权限。假设授权检查已经交卷，而核句同学第一次临时拿不到字幕。你负责重开这次工作，你会把两人都叫回来，还是只找没交卷的那一位？

新建 `unfinished.py`。我们用 `InMemorySaver` 保管图运行时产生的进度记录，同一进程里用同一个实例。两位同学各有一条自己的记号；记录的不是计算耗时，只数实际进入过几次。故障由首次数一下次数后故意抛错来制造，下次调用就能通过，不需要定时器。

```python
from typing import TypedDict
from langgraph.graph import START, END, StateGraph
from langgraph.checkpoint.memory import InMemorySaver

class Work(TypedDict, total=False):
    clip: str
    text_ok: bool
    local_copy_allowed: bool
    joined: bool

def practice():
    calls = {"words": 0, "rights": 0, "join": 0}

    def words(s: Work):
        calls["words"] += 1
        if calls["words"] == 1:
            raise ValueError("missing_sheet")
        return {"text_ok": True}

    def rights(s: Work):
        calls["rights"] += 1
        return {"local_copy_allowed": True}

    def join(s: Work):
        calls["join"] += 1
        return {"joined": s["text_ok"] and s["local_copy_allowed"]}

    g = StateGraph(Work)
    for key, fn in [("words", words), ("rights", rights), ("join", join)]:
        g.add_node(key, fn)
    g.add_edge(START, "words")
    g.add_edge(START, "rights")
    g.add_edge(["words", "rights"], "join")
    g.add_edge("join", END)
    return g.compile(checkpointer=InMemorySaver()), calls

if __name__ == "__main__":
    app, calls = practice()
    config = {"configurable": {"thread_id": "river-51"}}
    try:
        app.invoke({"clip": "river"}, config, durability="sync")
    except ValueError as exc:
        assert str(exc) == "missing_sheet"
    else:
        raise AssertionError("expected failure")
    print("first", calls)
    failed = app.get_state(config)
    print("waiting", failed.next, sorted(failed.values))
    print("tasks", sorted((t.name, bool(t.error)) for t in failed.tasks))
    assert calls == {"words": 1, "rights": 1, "join": 0}
    assert failed.next == ("words",)
    assert "joined" not in failed.values
    out = app.invoke(None, config, durability="sync")
    print("after", calls, out["joined"])
    assert out["joined"] and app.get_state(config).next == ()
    assert calls == {"words": 2, "rights": 1, "join": 1}
```

执行 `.\.venv\Scripts\python.exe unfinished.py`。先看 `first` 和 `after` 的差异，再看两条中间记录。最重要的答案是，第二次没有给授权检查再记一次到访。

### 读懂一份失败快照

`configurable` 是这次执行的可配置项，`thread_id` 是用来找到这项工作连续记录的标识。这里叫它“办理线编号”。它不是电脑里真正执行代码的系统线程编号，也不是人名、片名或者能直接开锁的密码。同一段访谈的两次独立校对可以有不同的办理线；同一批校对今天办到一半，明天接着办，应当能找到同一条线。

第一次 `app.invoke` 收到新输入，本例的核句员 `words` 抛出 `missing_sheet`，另一位 `rights` 正常返回。`join` 没有被安排。`get_state(config)` 给我们看当前可取的状态快照。`next` 是接下来要干活的位置，课堂实跑只看到 `words`；`values` 的键里有 `clip` 和 `local_copy_allowed`。两份 `tasks` 记录各自对应一个任务，`bool(t.error)` 只是把有没有错误简化为真假，只有核句出现了错误。

这些证据为什么不矛盾？一整轮没正常走完，下一轮的汇合还不能开始。保存器却能把同轮中已经成功交上来的写入记在这一步旁边。官方参考把这类记录称为 `pending writes`，即等待后续处理的任务写入。按当前办理线查看进度，有机会看见已经保存的部分结果。不能由此说其他同轮节点在执行中已经及时读到，也不能由此说完整的这一轮一定有了普通成功检查点。

第二次调用传 `None` 而非再递一份新的 `{"clip":"river"}`。这是要它按这条线上的进度继续待处理工作。在我们的输入、版本和保存器下，核句再来一次，授权标记保留，汇总只走一次。最后 `next` 为空，`joined` 也确实为真，两项证据合起来才是这次作业的完成判据。想把此处练扎实，可以另起一个进程从头跑一遍，看看为什么它第一次仍然会报预设错误，而不是接着上一回的结束位置。

### 为什么不承诺一位组员每次都能少干一次

我们说的前提是：该任务确实完成了，写入也能被这次使用的保存器找回。若进程在任务结束之前就退出、保存器发生故障，或者运行策略根本没给这一刻留下可恢复写入，不能照搬这份计数。这里通过同一个 Python 进程观察内存里的记录，没有测到断电丢写。核句重试次数也是我们专门写的课堂逻辑，换成进程重新启动，计数器会重新从零开始，不能拿这份计数当成跨进程的可靠台账。

还要注意业务上的新鲜度。昨晚曾拿到允许本地试制的标志，今天可能已经不允许。运行时避免重新跑一项工作，对减少重复计算有好处；如果你把它看成一份永不过期的授权，反而危险。把取证所依据的资料版本、判断时点和有效范围一起存好，在真正产生外部影响前由有资格的服务重新核验。这不是框架会自动替你决定的事。

`durability="sync"` 表明这次要求同步保存相关进度，强调前后步骤推进时的保存顺序。还有边做下一步边保存的方式，以及偏向运行退出时再保存的方式，性能与中途故障可恢复的范围不同。选择同步也不会把内存自动变成硬盘，更不保证对外发送与写检查点正好一同成功。详见[检查点基础部件和待处理写入](https://reference.langchain.com/python/langgraph/checkpoints)与[运行配置中的持久性选择](https://reference.langchain.com/python/langgraph/types/Durability)。

若看到 `rights` 也来了第二次，先检查两次是不是同一个图实例、同一个保存器、同一个 `thread_id`，再看第一次真的有它的成功写入吗。若一开始就没找到 `words` 的错误，检查异常是否在内部被吞掉变成正常返回。若在自己的变体中两位都报错，也不要硬保留“只重跑一个”的断言，应该重新列出本次实际已交和待交的任务。退出这个实验不清理任何持久数据库，没有后台工作在等下一步。

## 中场换班：这次让程序真的退出，再从磁盘找到同一条工作

### 事先说好，哪句话是请人判断，哪句话是已经制成

今天上午，我们把开头那组三行材料交进来。丙晚了两格，校对员可以选“只做标记预览”或者“退回”。前者的意思是保存一份带明显问题说明的内部预览申请，后者不应该走到准备预览工位。没有任何分支可以把有问题的样片变成正式发布。

在纸上写四个名字。`sheet` 是源材料这次的版本，`thread_id` 是本次办理线，`review` 是等待判断的节点，`result` 是图给的处理结果。若校对员回家的时候只留下片名，第二天来的是另外一次申请，你还敢拿他昨天的决定去办吗？所以接下来既要检查找回的位置，也要核对问题文字和材料身份。

先新建 `review_graph.py`，只负责定义图。第一组实验里的 `check`、`align`、`grade` 继续用。我们另加一个 `review` 节点调用 `interrupt`，让图暂时把需要人看的问题交出来。`interrupt` 是主动提出等候，不是人为抛出一个用来表示业务失败的异常。

```python
from langgraph.graph import StateGraph, START, END
from langgraph.types import interrupt
from timing import Sheet, check, align, grade, samples

class Film(Sheet, total=False):
    sheet: str
    decision: str
    result: str

def source():
    return {**samples(), "sheet": "river-v3"}

def graph(saver, visits):
    def review(s: Film):
        visits.append("review")
        answer = interrupt({"sheet": s["sheet"], "bad": s["bad"],
                            "shift": s["shift"], "choices": ["marked", "return"]})
        if answer not in ("marked", "return"):
            raise ValueError("bad_decision")
        return {"decision": answer}

    def prepare(s: Film):
        visits.append("prepare")
        return {"result": "marked_plan" if s["bad"] else "normal_plan"}

    def back(s: Film):
        visits.append("back")
        return {"result": "sent_back"}

    g = StateGraph(Film)
    for name, fn in [("check", check), ("align", align), ("grade", grade),
                     ("review", review), ("prepare", prepare), ("back", back)]:
        g.add_node(name, fn)
    g.add_edge(START, "check")
    g.add_edge("check", "align")
    g.add_edge("align", "grade")
    g.add_conditional_edges("grade", lambda s: "wait" if s["bad"] else "ok",
                            {"wait": "review", "ok": "prepare"})
    g.add_conditional_edges("review", lambda s: s["decision"],
                            {"marked": "prepare", "return": "back"})
    g.add_edge("prepare", END)
    g.add_edge("back", END)
    return g.compile(checkpointer=saver)
```

`review_graph.py` 被别的文件导入才有后续工作，单独运行没有输出是正常的。注意这次 `prepare` 只产生 `marked_plan` 或 `normal_plan` 这样的方案，不创建业务登记。即使学到最后一节也不生成真实影片，所有交接只在本机教学数据里发生。

### 两把门钥匙：位置确定，文件也不能乱碰

为了能在两个完全独立的程序之间切换又避免误碰你已有的东西，我们在练习目录新建专门一层 `river-lab`。第一次办理必须先用排他方式创建全新的目录；后续运行只准在它存在且带有课堂标记时继续，不会拿一个找不到路径的新空库冒充恢复。若已有同名文件或目录，不要先删除它，另换新的个人练习目录重新开始，或按后文说明在正确阶段接着办。

新建 `shift.py`。请特别看顶端由 `__file__` 定位的路径和文件里的三道指令：`start` 开始两份独立校对，`look` 用于查看，`finish` 用于交回选择。程序里把保存器和三道指令放在一起，下一次运行时每一样都要重新构造，只有本地文件还在。

```python
import sys
from pathlib import Path
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.types import Command
from review_graph import graph, source

ROOM = Path(__file__).resolve().parent / "river-lab"
DB = ROOM / "progress.sqlite"
TAG = ROOM / "classroom.txt"
CASES = {"north": ("marked", "marked_plan"), "south": ("return", "sent_back")}

def line(key):
    return {"configurable": {"thread_id": "subtitle:" + key}}

def main(mode):
    if mode not in {"start", "look", "finish"}:
        raise ValueError("choose start, look or finish")
    if mode == "start":
        ROOM.mkdir(exist_ok=False)
        TAG.write_text("cue-v1", encoding="utf-8")
    elif not (DB.is_file() and TAG.is_file()
              and TAG.read_text(encoding="utf-8") == "cue-v1"):
        raise RuntimeError("no_classroom_database")

    with SqliteSaver.from_conn_string(str(DB)) as saver:
        for key, (answer, expected) in CASES.items():
            visits = []
            app = graph(saver, visits)
            cfg = line(key)
            if mode == "start":
                result = app.invoke(source(), cfg, durability="sync", version="v2")
                assert len(result.interrupts) == 1
                print(key, result.interrupts[0].value, visits)
                assert visits == ["review"]
            before = app.get_state(cfg)
            if mode == "finish":
                if before.next != ("review",) or before.values.get("sheet") != "river-v3":
                    raise RuntimeError("not_waiting_for_review")
                out = app.invoke(Command(resume=answer), cfg,
                                 durability="sync", version="v2")
                assert out.value["result"] == expected and not out.interrupts
                assert visits == ["review", "prepare" if key == "north" else "back"]
                print(key, visits)
            snap = app.get_state(cfg)
            print(key, snap.next, snap.values.get("result", "-"))
            if mode == "start":
                assert snap.next == ("review",)
            elif mode == "finish":
                assert snap.next == ()
            else:
                assert visits == []

if __name__ == "__main__":
    main(sys.argv[1])
```

在同一份练习目录里，按下面的顺序一行一行运行。每一行都必须先回到提示符再输下一行。第一行若显示 `True` 到此停下，先查是不是自己以前的课堂进度；只在显示 `False` 的全新目录做这个首次启动。

```powershell
Test-Path -LiteralPath .\river-lab
.\.venv\Scripts\python.exe shift.py start
.\.venv\Scripts\python.exe shift.py look
.\.venv\Scripts\python.exe shift.py finish
.\.venv\Scripts\python.exe shift.py look
```

先只看第二行启动。`north` 和 `south` 是两份练习的办理代号，两份问题都写了源材料第三版、丙有问题、建议提前两格、可以有哪两种选择。各自的记录里只有一次 `review`，待办 `("review",)`，末尾的短横表示没有拿到最终结果。程序回到终端，这次解释器已经退出。

### 同一份问题被打开两次，为什么访问记号又从空开始

第三行 `look` 应继续显示两条待办，末尾都没有结果。这个程序根本没调用 `invoke`，所以 `visits` 是空的。观察进度和接着办理是两个动作。你可以先合上终端，重新从个人练习目录打开，再照前面的说明关闭跟踪、确认路径，重新运行查看。不要因为“这次看见的和上次相同”就再运行一次 `start`。

第四行 `finish` 交回两种决定。北边的 `visits` 是 `review` 与 `prepare`，最后 `marked_plan`。南边是 `review` 与 `back`，最后 `sent_back`。两边待办都变成空元组 `()`。最后再查看一次，仍是这两个结果。检查的不是文件夹里“有个数据库文件”这么简单，而是在原进程不存在的情况下，按相同的办理线重新找到原本悬而未决的问题，再形成不同的结束记录。

`visits` 总在循环里新建。这解释了每一位同学在第一次办理和恢复时都到过 `review`，却从来没有在某一行同时看见两次 `review`。它是当次观测，不是历史。把第一轮北边的 `["review"]` 和第三轮北边的 `["review", "prepare"]` 放在一起才能数出两次。你若在节点开头发一封信，它也有这种重复机会，区别是那封信会跑到进程外面去。

### 先读细节，再改变课堂条件

`Path(__file__).resolve().parent` 是脚本所在位置，和你打开终端时的目录可能不同。`ROOM.mkdir(exist_ok=False)` 要求新目录原来不存在，避免重开旧卷。`TAG` 是本节设的教学标记，`DB` 是进度簿文件，后续用文件存在与标记内容做简单的误操作防护。这个标记不是安全校验，不能拿别人发来的数据库或可疑目录放在这里运行。请始终在自己的新目录用自己刚跑出来的进度。

`SqliteSaver.from_conn_string` 在这里拿的是专门的本地文件名。`with` 覆盖所有需要保存器的图操作，退出时释放连接。图对象能不能在外面继续读进度，取决于它用的资源是否还打开；不要把拿着已经关闭连接的图放到另一个地方去恢复。选择本地嵌入式数据库是为了练单机换班，没有建立共享服务、容灾和并发领取机制。

`version="v2"` 在这次 `invoke` 的调用里让返回对象包含 `value` 和 `interrupts` 等明确位置。前者是结果值，后者是中断信息。第一次办理时我们取出唯一那个问题的 `value` 看，第二次完成时既检查产物文字，又要求没有新的问题。前文旧式例子可能通过字典里的 `__interrupt__` 查找，不要把两种返回外形揉成一份代码。调用前先约好返回形式，再写断言。

`Command(resume=answer)` 像是拿决定回到既有任务现场，`interrupt(...)` 这一次取到了相应的值，后面的选择逻辑才能接着做。恢复从节点开头重新跑，不是保存了曾经运行的那个 Python 调用栈。中断以前的代码要允许再次运行，不能在重放途中临时改掉问题顺序，把昨天回答第一题的内容拿给今天新插进来的问题。也别在外面包一层什么异常都吞的处理，擅自把暂停改成成功。见[中断规则与恢复值](https://docs.langchain.com/oss/python/langgraph/interrupts)。

### 试着一眼排除几种现场误操作

现在可以在同一间完成过练习的课堂里再执行一次 `.\.venv\Scripts\python.exe shift.py finish`。这次应当出现 `not_waiting_for_review`，因为程序在送决定以前先发现待办位置已变。它是本节应用加的保护，不是说运行时天生能阻止所有重复办理。再用 `look` 确认原结果仍在。误运行 `start` 会在建目录处因为已有同名目录而停止。题目要求从头重做时，请新建另一间练习室，保留原证据，不要动别人的文件。

如果第一次查看就报 `no_classroom_database`，核对上次启动是否真的到达两份待办、第二次用的到底是哪一份 `shift.py`、实际路径和标记是否都还在。若看见一份待办、一份已完成，不能凭一条终端命令就说一整批必定同时成功。程序是按两份工作逐一处理的，第一份完成后第二份仍可能失败，且本教学程序在已完成的第一份上会主动拒绝再次办理。保留现场，按单项核查；想在课上重新练，另开新目录。真实系统应按需单项接续，或者定义批次的恢复协议。

若两份都看起来没有待办，先别重交。`next` 空可能是实际办完，也可能找错了办理线。再看是否有对应材料、有效的快照位置和最终结果，必要时查看历史。对于没有进度的陌生编号，应明确表示无法识别；别一看到空就创建一张新的，更不能替它提交“已同意”。

注意这一组核验没有实现用户认证。两份材料都是程序自己填的，决定也是事先写好的。要把它变成可对外提供的审批应用，服务端必须先验证访问人、所管的具体资料、本次要回答的问题、预期的办理阶段和决定有效期。即使程序刚刚查看了 `next`，查看到送回之间也可能有另一个人先答了。需要对同一待办设带版本的条件受理和重复防护，不是两行读取以后判断一下就解决并发。

### 能看见进度，不等于能看见过去所有事实

新建 `shelves.py`，保留上面已经正常完成的课堂目录。这个脚本从同一保存器取出历史，检查曾经有没有一份“即将进入校对”的记录。它只查看记录，不运行处理节点，也不提交决定。我们只打印取证需要的三个字段：准备去哪里、问题台词的编号和结果。不要把这当作只读数据库权限的示范，打开保存器可能完成它自己的表结构准备；只能指向本节的专属文件。

```python
from langgraph.checkpoint.sqlite import SqliteSaver
from review_graph import graph
from shift import DB, TAG, line

if not (DB.is_file() and TAG.is_file()
        and TAG.read_text(encoding="utf-8") == "cue-v1"):
    raise RuntimeError("no_classroom_database")

with SqliteSaver.from_conn_string(str(DB)) as saver:
    trail = []
    app = graph(saver, trail)
    north = line("north")
    history = list(app.get_state_history(north))
    print("places", [snap.next for snap in history])
    checkpoint = next(snap for snap in history if snap.next == ("review",))
    original = app.get_state(checkpoint.config)
    print("old", original.next, original.values.get("bad"))
    finish = app.get_state(north)
    empty = app.get_state(line("unknown"))
    print("known", finish.next, finish.values.get("result"))
    print("unknown", empty.next, empty.values.get("result"))
    assert original.values["bad"] == ["C"]
    assert "result" not in original.values
    assert finish.next == empty.next == ()
    assert finish.values["result"] == "marked_plan"
    assert "sheet" not in empty.values
    assert not trail
```

执行 `.\.venv\Scripts\python.exe shelves.py`，要在上节两份办理都正确完成后再做。关键的三行应是过去待校且丙有问题、当前无待办但有标记预览方案、陌生办理线无待办且没有方案。

`get_state_history` 返回不同检查点的历史记录，当前例子先列新的。`next` 是每一个位置接下来能调度的工作，所以 `("grade",)` 是准备验收，不是“刚刚验收完”。`__start__` 属于运行时的起点处理。`next(...)` 还在这份程序里作为 Python 的取下一个符合条件项的函数出现，别把它跟快照的同名属性混淆。

只拿 `line("north")` 这样的办理线配置去查看，得到的是该线当前的记录。拿历史项返回的 `checkpoint.config` 去查，配置里还带着能定位历史点的检查点标识等信息，就可以看这一站的原值。同一条办理线里可以有多份不同的历史快照，这也是为什么程序必须知道自己要查询最新还是重看过去。

尤其留意一个严谨的说法：“我找到一份下一步是校对的记录。”仅凭这个还不能证明有人看过问题，更不能证明谁同意了哪句话。要进一步关联中断记录、实际受理日志及审批凭据。程序打印出 `StopIteration` 时，说明没找到满足条件的记录。先检查课堂目录和那条办理线有没有完整跑过；如果你改用了一直都合格的三句，正常图根本不需要走 `review`。因此不能把所有缺失的历史位置都判断为数据库损坏。

## 拿昨天的答案试一条岔路，会不会把昨天改掉

### 在没有外部动作的地方做一次时间旅行

复盘会上有人说：“昨天如果收到的不是八十四，而是八十三，明明就不需要人介入。”最危险的试验方法，是在真实的旧工单里随手改个数再点继续。原始证据可能被混进试验结果；如果后面真的会发试制请求，试验还可能再次产生业务效果。课堂上我们另开一间只做计算的内存教室，既不用刚才两条办理线，也不会碰已完成的 `river-lab`。

图还是那几位同学。先用不合格输入跑到需要人工判断，再拒绝一次，让原来的结果明确落在退回。随后回头寻找一个历史位置，假设换成合格的另一组坐标，沿后半段再算一遍。你需要先回答：“应该从哪个位置换，才能保证不是只改输入、却继续拿老差值做验收？”

新建 `fork_case.py`。这次变化发生在计算差值的那道工序，书写更新时会明确声明“就当这份新输入和差值是这次收件检查交出来的”。

```python
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command
from review_graph import graph, source
from timing import samples, check

app = graph(InMemorySaver(), [])
cfg = {"configurable": {"thread_id": "what_if"}}
wait = app.invoke(source(), cfg, version="v2")
assert len(wait.interrupts) == 1
done = app.invoke(Command(resume="return"), cfg, version="v2")
assert done.value["result"] == "sent_back"
original = app.get_state(cfg)
assert original.next == ()

before_align = next(s for s in app.get_state_history(cfg) if s.next == ("align",))
changed = {**samples((12, 42, 83)), "sheet": "river-v4"}
patch = {**changed, **check(changed)}
fork = app.update_state(before_align.config, patch, as_node="check")
assert app.get_state(fork).next == ("align",)
other = app.invoke(None, fork, version="v2")
assert not other.interrupts
print("branch", other.value["sheet"], other.value["bad"], other.value["result"])

past = app.get_state(original.config)
latest = app.get_state(cfg)
print("past", past.values["sheet"], past.values["result"])
print("latest", latest.values["sheet"], latest.values["result"])
assert past.values["result"] == "sent_back" and past.values["bad"] == ["C"]
assert latest.values["result"] == "normal_plan"
assert past.config != latest.config
```

执行 `.\.venv\Scripts\python.exe fork_case.py`。新分支是材料第四版，没有问题句，得到了正常方案。用已记录的原结果位置仍能看到第三版退回，按这条办理线查看最新则是第四版正常方案。读到这儿，请把“还能找到旧历史”和“以后用原编号总能看到旧结果”两个说法分开。

### 为什么这个分支既没重做收件，又拿到了新的差值

`update_state` 是在所给的位置上按节点写入规则形成新的状态记录。`as_node="check"` 告诉它把这次更新视作来自收件工位，按收件工位的后续关系继续。它并没有替你运行那位同学的实际检查代码，所以程序先显式调用 `check(changed)`，确认新的材料合格并把新的差值一起放在 `patch` 中。如果你留意图里原本负责收件的那个函数，它自己只返回差值；这次我们同时把原始资料版本和原行也换了，才能让后续读到彼此一致的一组值。

试着解释一个错改法。在分支更新里只交 `changed`，遗漏 `check(changed)` 算出的差值。下一站仍然是 `align`，它会拿旧的二、二、四来算。这一例恰好中位数没变，后面 `grade` 计算剩余误差又要看老差值，结果仍可能说丙晚两格，流程再次停在人工判断。你以为换了一份材料，其实只换了标签和原始表。正确的教学做法是先把不能再信的派生结果列出来，再选能让它们全部重新形成的起点。

若分支点再往后移，有些信息已经留在状态里，比如昨天的审批决定、试制方案或已领到的收据号码。新分支如果没有处理它们，就可能带着前一天的同意书过关。本例选在还没产生这些东西的地点开岔路。对于带列表归并规则的字段还要特别小心，更新可能是把新值和旧值拼接而非覆盖，想要一张干净的名单，最好从明确的干净位置重新跑，或按经过验证的字段规则处理。

### 复盘、重放、回滚，三张表不要混

复盘时如果只要看看发生过什么，按原快照读取，根本没有必要重新运行。重放则是让某个位置以后的步骤重新参与执行。有人说“我原样重放，一定会得到和昨天相同的结果”，你可以问他：昨日读取的外部资料现在还在吗？模型、采样设置、当前时间、操作手册版本都没变吗？后半段若再次经过动态中断，就要按新的运行核对待回答的问题，不能把已核过的一条历史决定默认为新授权。

分支是用新更新从某个位置展开另一条可能路径，旧的历史并不会因此变成没发生过。回滚是业务上要把已经产生的外部影响按规则撤回或恢复。例如试制室已保留一份材料，回滚可能需要停止后续转交、撤销相应访问、记录真正处理结果。你在进度簿里找回一张旧纸，试制室的那份东西并不会跟着消失。

上面 `latest` 展示的还有一种风险：原办理线的当前视图会受到试验分支影响。生产复盘若需要保住正常程序所见的“当前”，应使用隔离的脱敏副本、单独的试验范围和不产生真实影响的替身，而不是把主线上某个检查点编号给一个会写的调试入口。请对照[历史重放和创建分支](https://docs.langchain.com/oss/python/langgraph/use-time-travel)。这个名字里的“时间旅行”是一个比喻，能重新运行的是计算过程，不能把外部世界拨回去。

## 试制室说已经收件，程序却没有拿到收条

### 把故障精确夹在两件事中间

终于回到值班同事真正担心的事。只要程序里还有“交给另一方办理”这一步，就存在两个不同的记账人。第一个是试制室，它要记自己收到过几件。第二个是图的进度簿，它要记节点交回了什么。假如试制室刚把单子收好，传回收条前程序出了错，图能不能自己判断对方的簿子里现在是零还是一？

先把错误窗口画在纸上。第一步形成一份确定的方案，第二步试制室登记，第三步制片人收到收据号，第四步节点把号交回，最后图记下完成。我们要故意在第二步已经结束、第三步还没发生时抛一次异常。不是在登记前报错，也不是已经留下成功结果以后再报错。只有把故障夹准，才能检验恢复策略是不是切中问题。

这次不开任何真实试制服务。我们用一套独立目录，里面一份 SQLite 文件当对方的账，另一份当图的进度簿。外部效果只是对方本地表的一条记录。每次调用脚本都重新启动解释器。你会先看到没有防重时发生了什么，再以相同的故障位置比较带稳定编号的版本。

### 先写一位特别认真的收件员

新建 `receipts.py`。先读上面的入口，`setup` 创建一张故意允许重复的接件表和一张按业务操作编号防重的接件表，`deliver` 正常办理或找回旧件，`look` 只查课堂行。收据号仅在各自表里计数，不能用左表一号证明右表一号也发生过。

```python
from contextlib import closing
import sqlite3

def setup(path):
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("""CREATE TABLE loose(
            id INTEGER PRIMARY KEY, operation TEXT NOT NULL, body TEXT NOT NULL
        )""")
        db.execute("""CREATE TABLE once_only(
            id INTEGER PRIMARY KEY, operation TEXT NOT NULL UNIQUE, body TEXT NOT NULL
        )""")

def deliver(path, operation, body, protected):
    with closing(sqlite3.connect(path)) as db, db:
        if not protected:
            row = db.execute("INSERT INTO loose(operation,body) VALUES(?,?)",
                             (operation, body))
            return row.lastrowid
        db.execute("""INSERT INTO once_only(operation,body) VALUES(?,?)
                      ON CONFLICT(operation) DO NOTHING""", (operation, body))
        row = db.execute("SELECT id,body FROM once_only WHERE operation=?",
                         (operation,)).fetchone()
        if row is None or row[1] != body:
            raise ValueError("operation_changed")
        return row[0]

def look(path):
    with closing(sqlite3.connect(path)) as db:
        loose = db.execute("SELECT id FROM loose ORDER BY id").fetchall()
        safe = db.execute("SELECT id FROM once_only ORDER BY id").fetchall()
        return [x[0] for x in loose], [x[0] for x in safe]
```

这一份也只做工具模块，后面才会建库。`sqlite3.connect` 打开对应教学文件的连接，`closing` 负责离开后把连接关闭，后面的 `db` 在本例的写入区间正常结束时提交、异常时回退未确认部分。这两项各管一件事。即便函数写了 `return`，离开区间的处理也会在调用者真正收到返回之前完成；如果提交本身失败，调用者不该当作成功。

`CREATE TABLE` 表示建表。`id` 是本表的行号标识，`operation` 是本次业务操作的稳定编号，`body` 是要求办理的具体内容。第一张表每次来都新增一行。第二张用 `UNIQUE` 约束确保同一操作编号不会静悄悄建成两条。`?` 让命令和数据分开交给数据库。`ON CONFLICT(operation) DO NOTHING` 的意思是碰到该编号冲突时不插入第二份。注意我们没有在这一步就宣布第二份申请也成功。

接下来按同一个编号查回已存内容，确认它跟本次交的材料一致，才返回相同的收据号。假如第二次换了内容，却继续沿用原来的编号，明确拒绝。要记录的本来就是“办理了这件具体的事”，而不是“有人说自己认识这个编号”。本例是单用户、小字符串、单机实验，省去了真实系统里单位身份隔离、行动授权、不透明凭据和历史留存设计，但没有省掉比较内容本身这件事。

### 再写一次会故意掉在缝里的办理

新建 `handover.py`。这次不用真实待办，两个模式各拿一份已经准备好的第三版标记预览申请。`plain` 对应没有防重，`guarded` 对应有防重。人为故障只由本次脚本选择的阶段决定，图里保存的工作身份、申请编号和内容在恢复时不变。前一个脚本的 `river-lab` 不会被读写。

```python
import sys
from pathlib import Path
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.sqlite import SqliteSaver
from receipts import deliver, look, setup

ROOM = Path(__file__).resolve().parent / "handover-lab"
BOOK = ROOM / "requests.sqlite"
PROGRESS = ROOM / "steps.sqlite"
MARKER = ROOM / "exercise.txt"

class Request(TypedDict, total=False):
    operation: str
    body: str
    number: int

def make_graph(saver, mode, cut):
    def ship(s: Request):
        receipt = deliver(BOOK, s["operation"], s["body"], mode == "guarded")
        if cut:
            raise TimeoutError("after_accept")
        return {"number": receipt}

    g = StateGraph(Request)
    g.add_node("ship", ship)
    g.add_edge(START, "ship")
    g.add_edge("ship", END)
    return g.compile(checkpointer=saver)

def lesson(stage):
    if stage not in ("break", "check", "recover"):
        raise ValueError("choose break, check or recover")
    if stage == "break":
        ROOM.mkdir(exist_ok=False)
        MARKER.write_text("cue-v2", encoding="utf-8")
        setup(BOOK)
    elif not (BOOK.is_file() and PROGRESS.is_file() and MARKER.is_file()
              and MARKER.read_text(encoding="utf-8") == "cue-v2"):
        raise RuntimeError("not_this_lab")

    with SqliteSaver.from_conn_string(str(PROGRESS)) as saver:
        for mode in ("plain", "guarded"):
            cfg = {"configurable": {"thread_id": "delivery:" + mode}}
            app = make_graph(saver, mode, stage == "break")
            if stage == "break":
                payload = {"operation": mode + ":R3:preview", "body": "marked:C"}
                try:
                    app.invoke(payload, cfg, durability="sync")
                except TimeoutError as exc:
                    assert str(exc) == "after_accept"
                else:
                    raise AssertionError("expected timeout")
                stalled = app.get_state(cfg)
                assert stalled.next == ("ship",) and "number" not in stalled.values
            elif stage == "recover":
                if app.get_state(cfg).next != ("ship",):
                    raise RuntimeError("not_pending")
                result = app.invoke(None, cfg, durability="sync")
                assert result["number"] == (1 if mode == "guarded" else 2)
            snap = app.get_state(cfg)
            print(mode, snap.next, snap.values.get("number", "-"))
    ids = look(BOOK)
    print("records", ids)
    if stage == "break":
        assert ids == ([1], [1])
    if stage == "recover":
        assert ids == ([1, 2], [1])
        try:
            deliver(BOOK, "guarded:R3:preview", "marked:B", True)
        except ValueError as exc:
            assert str(exc) == "operation_changed"
            print("rejected", exc)
        else:
            raise AssertionError("different material accepted")
        assert look(BOOK) == ids

if __name__ == "__main__":
    lesson(sys.argv[1])
```

在 `cue-room` 里执行下列命令，仍是一行一行来。第一行若显示已有此目录，先停下，不拿陌生文件试。`break` 在这里是脚本识别的故障练习参数，不会中断机器上的其他工作。

```powershell
Test-Path -LiteralPath .\handover-lab
.\.venv\Scripts\python.exe handover.py break
.\.venv\Scripts\python.exe handover.py check
.\.venv\Scripts\python.exe handover.py recover
.\.venv\Scripts\python.exe handover.py check
```

在 `recover` 之前请停顿一下，先写出这句：“图的待办是送件，没有号；收件人的两张表里却各有一行。”再写下你的选择：如果自己是值班员，究竟哪一条可以接受按同样的编号重交，哪一条在查清之前绝不能这么做？这里将两条都重跑只是为了在课堂制造对照，不能照抄到真实收件系统。

### 三次“第一号”说的是三种不同的事实

故障发生后两张表都是 `[1]`，这两个一是各自模块里第一条受理记录。恢复以后，`plain` 待办清空，记录着收据二，对方第一张表留下 `[1, 2]`。`guarded` 待办也清空，图里记录的却是收据一，对方第二张表仍只有 `[1]`。最后还有一次 `rejected operation_changed`：编号相同，试制内容却从标记丙换成了标记乙，程序拒绝了这次变更。再查一次两张表没继续增长。

这套程序最终能同时产生两份“图已结束”的结果，恰恰说明单看图还不够。按对方收到的独立业务件数判断，第一种多登记了一份。第二种并不是 `ship` 没有重跑，而是重跑时收件方能认出已经受理过了。只用图里最后那张收据反向推断“这辈子就送过一次”，你会漏掉第一张表里的第一号记录。

我们还要注意这份证据最多能支持什么。故障是同进程里，在一次真实的本地提交之后故意抛出的异常，再从另一个解释器继续图。没有拔电源，没有制造数据库物理损坏，没有跨机通信，接件人和图也不是由两支真实团队运营。这些做法足以展示为什么不应把两份独立存储的确认误当成同时完成，却不能拿来证明真实网络、断电恢复或设备故障时的全部表现。

### 为什么查了一次没找到，还需要约束

有同学觉得写入前先查操作编号，查不到就插入，就不必给表再加唯一规则了。请他把自己和同桌都当成恢复工作的人。两人同时查，时间点都在实际写入之前，都说“我没看到记录”。接下来两人先后写入，如果存储端没有相应的保护，还是可能出现两份。它不是查询语句写得不够认真，而是“确认不存在”和“建立唯一一份”之间留了空档。

本例将裁决放到同一张接件表的唯一约束上，插入时遇到同一编号的冲突就不再新建，然后查原来到底受理了什么。它保护的是这张表里的受理，不是所有后续效果。如果另一个工作者从这张表取任务后还要发一封信，信刚刚寄出、工作人员没来得及记成完成，寄信那一层又会重新面对同样的问题。一路追问到真正不能重复的业务效果，才知道该在哪个参与者那里要求防重和结果查询。

课堂的 `operation` 是固定的两个名字。真正业务中应在首次明确这次申请时生成和持久保留，重新发起一次有意的新请求要有新的身份。不能因为重试换了一台机器、换了图的执行编号、又问过一次模型，就重新起个名字。也不能把不同人的不同申请都绑成“同一部片子一辈子只准试一次”。要按单位范围、操作种类和这次业务申请定义唯一性，并约定同一编号关联的关键参数和材料摘要。

再问个常见的坑：收件方只保存防重编号一天，可图允许暂停七天，怎么办？只靠这一天的记录不能支撑第七天的直接重发。可以延长对方记录保留并核对隐私与存储成本，可以把超过可确认窗口的办理改走人工核查，也可以让每次重发前都能查询更持久的业务结果。无论选哪种，暂停多久、允许重做多久、凭据保留多久这三个时间都要放在同一张日历上讨论。

### 四种回单，四种后续路线

已受理并能查到对应内容，就按实际的受理编号同步本地状态，后续跟踪是否最终完成。对方明确没有受理，也明确支持在有效窗口内用这个编号再办，核对权限与本次材料后可以受限重试。对方正在做，按约定等待或查询，不再加一份新的工作。对方查询失败、编号已经过期或回的内容不一致，标成“结果待核”，把产生新影响的动作停住，交给有权限的人处理。

“结果待核”绝不只是把界面的圆点涂黄。记录最早的业务编号、两边最后一次可信的确认时间、未知的原因、下一次核对截止时间、负责小组，以及哪些行为在查清前不应继续。若响应里有部分内容，按业务决定是否足以定位，未经确认不要替系统填写成功时间。若确有重复，也别只按相同标题删掉后到的一条，因为其中可能已经附上新的校对意见或被他人引用。

若课堂程序报没有教学目录，检查是否先成功执行过 `break`；若有目录却没有两份待办，核对启动过程中是否在第二条线前已经报错；若被保护版本也出现新行，先核对操作编号有没有在恢复时变化、受理的是否确实是第二张表、有没有把两个阶段指到了不同文件。修复实验时保留坏例的两组编号，在另一份全新练习目录重新走一遍。不要直接把第一张表改成一行再说修好了。

等你把结果记下，合上所有运行这些脚本的终端程序即可释放连接。`river-lab` 和 `handover-lab` 两个专属文件夹还在，里面包括本课创建的小数据库、标记和可能由数据库维护的附属文件。最后统一核对后再决定是否清理。下一个例子回到内存里，不会拿它们做试验。

## 一条办理线第二次来材料，老名单为什么跟着回来了

### 给原来那位派单员配一本进度簿

先前的 `dispatch.py` 已经被我们当成正确版本跑过。现在情况变了，档案馆想给每一段访谈连续登记多轮校正。有人直接把图配上保存器，用片段编号充当每一轮的办理线，第一轮通过，第二轮从派单处回到汇总就失败。明明每次只交三张，怎么成了重复交卷？

请不要立即换一套归并规则。先新建 `carry.py`，让相同材料身份、不同办理线身份两种打法走一遍。看 `reports` 的长度。材料这次从丙晚两格改成只晚一格，收件和对时都是相同算法，差别在于我们把哪份过去带了回来。

```python
from langgraph.checkpoint.memory import InMemorySaver
from dispatch import crew_graph
from timing import samples

def thread(name):
    return {"configurable": {"thread_id": name}}

app = crew_graph().compile(checkpointer=InMemorySaver())
one, two = thread("river-1"), thread("river-2")
first = app.invoke(samples(), one)
print("first", len(first["reports"]), first["bad"])
assert len(first["reports"]) == 3 and first["bad"] == ["C"]

new = samples((12, 42, 83))
try:
    app.invoke(new, one)
except ValueError as exc:
    assert str(exc) == "coverage"
else:
    raise AssertionError("stale reports accepted")
failed = app.get_state(one)
print("mixed", failed.next, len(failed.values["reports"]), failed.values["bad"])
assert len(failed.values["reports"]) == 6
assert failed.next == ("collect",)

independent = app.invoke(new, two)
print("clean", len(independent["reports"]), independent["bad"])
assert len(independent["reports"]) == 3 and independent["bad"] == []
assert app.get_state(one).next == ("collect",)
```

执行 `.\.venv\Scripts\python.exe carry.py`。第一轮三条报告，丙有问题。第二轮在原办理线上看到了六条，汇总节点未通过。另开一份独立办理则是三条报告，没有任何问题句。请看最后的断言：原来的错误现场仍然等待汇总，新线办完不等于旧线得到修复。

### 六张报告是怎样凑出来的

在上一轮结束时，进度簿已经有了一份 `reports`，里面是三张。又用同一条线递了新的一组 `lines`，这只表明输入栏有了新材料，不是把整个办理线恢复成一张白纸。`align` 和 `check` 会覆盖自己负责的差值与偏移栏，`inspect_one` 交回的三份新报告却要按 `add` 的规则逐一接到旧表末尾，于是成为六张。`collect` 这次停止在名单检查，旧的 `bad` 没有机会被新一轮结果替代，所以你仍看到 `["C"]`。

如果前端这时候读到 `stage="collected"` 或旧问题名单，就直接显示“本轮仍不合格”，会把程序没完成误判成已经得到新的结论。上一批是否得出结论和本批是否已经完成是两个问题，状态里最好有明确的输入轮次、计算阶段、所依据的版本。给人看的结果记录至少要能说出它根据哪一轮材料形成。

`app.invoke(new, one)` 与 `app.invoke(None, one)` 不是同一种话。前者在本例向已有办理线放入新输入并触发新办理，后者是想沿着挂起于错误工位的线继续。在六条名单仍原封不动的情况下反复重试汇总，多半只会把同样的错重复给你看。前一课的 `Command(resume=...)` 则是把答案交给动态中断提出的问题。你要先能辨别是“新材料”“运行失败要继续”还是“有人回答了提问”，才能选择接口。

### 如果业务真的想在一条线里连续复核

给每轮新的办理线是最容易理解的方案，但档案馆也可能明确希望一条线保留多轮校正历史。那就要给本轮临时栏定一套换卷规则。拿 `reports` 来说，返回一个空列表行不行？三张旧报告加上零张新报告，仍然有三张。这是合并，不是擦除。

新建 `fresh.py`。用工作表里唯一的收件节点做当轮初始化；在派单之前，没有别人可以同时写这份名单。`Overwrite` 表示这一次绕过正在使用的归并规则，直接换上给定值。我们只对应该更换的工作区这样做，不去改动历史检查点、原始申请和对方已经受理的收条。

```python
from langgraph.graph import START, END, StateGraph
from langgraph.types import Overwrite
from langgraph.checkpoint.memory import InMemorySaver
from timing import samples, check, align
from dispatch import Crew, assign, inspect_one, collect

def fresh(replace):
    def open_round(s: Crew):
        cleared = Overwrite(value=[]) if replace else []
        return {**check(s), "reports": cleared, "stage": "checking",
                "bad": [], "residual": {}}

    g = StateGraph(Crew)
    for key, fn in [("open_round", open_round), ("align", align),
                    ("inspect_one", inspect_one), ("collect", collect)]:
        g.add_node(key, fn)
    g.add_edge(START, "open_round")
    g.add_edge("open_round", "align")
    g.add_conditional_edges("align", assign)
    g.add_edge("inspect_one", "collect")
    g.add_edge("collect", END)
    return g.compile(checkpointer=InMemorySaver())

if __name__ == "__main__":
    for reset in (False, True):
        app = fresh(reset)
        cfg = {"configurable": {"thread_id": "one_story"}}
        app.invoke(samples(), cfg)
        saved = app.get_state(cfg).config
        try:
            app.invoke(samples((12, 42, 83)), cfg)
        except ValueError as exc:
            assert not reset and str(exc) == "coverage"
        snap = app.get_state(cfg)
        v = snap.values
        old = app.get_state(saved).values
        print(reset, v["stage"], len(v["reports"]), snap.next, old["bad"])
        if reset:
            assert v["stage"] == "collected" and len(v["reports"]) == 3
            assert not v["bad"] and snap.next == ()
        else:
            assert len(v["reports"]) == 6 and snap.next == ("collect",)
        assert len(old["reports"]) == 3 and old["bad"] == ["C"]
```

执行 `.\.venv\Scripts\python.exe fresh.py`。第一组只交一个空表，结果仍混出六条，停在检查中。第二组明确更换名单，第二轮得到三张有效报告，完成。两种情况下都还能按第一次保存的配置找到那一轮关于丙的判断。请注意第一组即便显示 `bad=[]`，因为当前阶段仍是 `checking`，不能拿它解释成“没有问题”。

### 清理当前栏并不会帮你清空历史

这套方法用在已完成的一轮之后。若上一轮有未结案的申请、尚未确认的外部结果，先按既有流程核对和收尾，不能替换一个字段就把它当作可安全开始新工作。若同一时刻有多个写入者抢着重置，更不能靠“反正最后会有人清空”来安排。让唯一一个已获准的开卷步骤先完成，再让其他人交增量。具体替换约定参见[状态归并与显式替换](https://docs.langchain.com/oss/python/langgraph/graph-api)。

新建一次办理线更适合每轮能独立授权、归档、计费的工作；沿用一条线更适合上下文连续、确实需要以前信息的校对。两者都不能让每一张原稿永远堆在最新状态里。图里留当轮所需的小范围证据，历史在有明确保留期的存储里管理。删除或替换最新表里的一栏，不表示旧检查点、业务台账、观测记录和备份里的同份内容已经被消除。

如果要跨办理线记住某个馆常用的字幕格式，这又是另一种信息。可以把经确认的偏好放进单独的长期资料库，也就是框架讨论的 `Store` 一类存储，由明确的馆别、权限和版本管理。恢复当前校对要读进度簿，跨不同校对查偏好才去读共享资料。上一份材料使用的临时审批、某个人当时允许试看的权限，不能因为要让程序“更有记忆”就变成所有后续任务的默认许可。

## 校对员收到两个问题，升级后为什么看起来答反了

### 请把这道题当成一次小型发布演练

校对组希望依次询问两个是非题。第一题是“是否已经听过这一段”，第二题是“是否允许把标记预览交给内部同事”。听过不代表允许交付。程序在第一次运行时问第一题，回答以后运行到第二题停下。晚上发布的新版本只调换了两个问题的顺序，开发者认为没有改动状态字段，第二天收到第二个回答“否”就继续办了。

请推一下，两次答复分别是“是”和“否”，按原本的提问，最终结果应该记在哪里？假如恢复不按人读到的题目文字重新配对，而是按节点里第几个中断来取先前已回答的值，会得到什么结果？这个反例不执行任何后续操作，只看两个字段怎样被填写。

新建 `swap.py`。为避免真实授权被误用，这个实验从头到尾只在两份不同的课堂内存保存器里演。每轮前半段用完全一样的旧图，最后一段才决定是继续用原来的顺序，还是把两个问题的位置换掉，注意没有交换我们给出的两份决定。

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command, interrupt

class Answers(TypedDict, total=False):
    source: str
    heard: bool
    share: bool

def questionnaire(order, saver):
    def ask(s: Answers):
        answers = {}
        for item in order:
            value = interrupt({"sheet": s["source"], "question": item})
            if type(value) is not bool:
                raise ValueError("bool_required")
            answers[item] = value
        return answers

    g = StateGraph(Answers)
    g.add_node("ask", ask)
    g.add_edge(START, "ask")
    g.add_edge("ask", END)
    return g.compile(checkpointer=saver)

def run(change):
    saver = InMemorySaver()
    cfg = {"configurable": {"thread_id": "review-order"}}
    original = ("heard", "share")
    app = questionnaire(original, saver)
    first = app.invoke({"source": "river-v3"}, cfg, version="v2")
    assert first.interrupts[0].value["question"] == "heard"
    second = app.invoke(Command(resume=True), cfg, version="v2")
    assert second.interrupts[0].value["question"] == "share"
    later = questionnaire(original[::-1] if change else original, saver)
    out = later.invoke(Command(resume=False), cfg, version="v2")
    assert not out.interrupts
    return out.value["heard"], out.value["share"]

if __name__ == "__main__":
    for swap in (False, True):
        result = run(swap)
        print(swap, result)
        assert result == ((False, True) if swap else (True, False))
```

执行 `.\.venv\Scripts\python.exe swap.py`。把打印的两个布尔值分别写回“已听”“可转交”两栏。第一行代表始终沿用同一版程序，第二行只改了后半段问题的排列。

### 人并没有变卦，办事程序却自己改了答案

固定版本实跑，第一行是 `False (True, False)`，第二行 `True (False, True)`。括号外表示有没有换问题顺序；括号内固定按“听过没有、能否转交”排列。发现第二个结果以后，如果你负责上线，第一步是制止用这个字段自动生成转交，并把同类型等待中的老任务分出来。先不要把错写出来的结果贴到人员考核表上，因为这个人实际上从未对可转交说是。

拆开第一轮，第一次进入 `ask`，开头遍历到 `heard`，提出问题后暂停。第二次带“是”回来，节点从头走，取到刚才的答案，走到第二问 `share` 又暂停。这时外部同学看到的题目是“是否转交”。第三次重进节点时，如果代码从现在起先问 `share`，之前给第一问的“是”却会落在现在的第一个位置，第二个收到的新答案“否”就落回 `heard`。类型检查两次都通过，两项都是布尔值，程序没崩溃，业务含义却反了。

这就是为什么题目换顺序在这里不只是换一段说明文字，而是改变了恢复协议。官方[中断注意事项](https://docs.langchain.com/oss/python/langgraph/interrupts)特别提醒不要重排同一节点中的中断。不要以为把提问文字改成同义句，运行时就能识别历史上的每一道考题。一个节点内部多次暂停和多个并行节点分别提出问题也要分开，后者需要针对待处理的具体问题做关联，而不是随手拿一个布尔值同时回答一群人。

若你的第二行没有复现，先检查两次 `questionnaire` 是否真的拿了**同一个**保存器。第一轮和第二轮完整演练之间则各自新建一个保存器。检查变更发生时点，是等第二个问题已经提出以后，还是你从头到尾都用新图；最后看有没有按原来区间里出现的位置交换顺序，`[::-1]` 正是逆序。框架升级后应重新验证这些行为，不能把观察结果当成系统永久保证。

### 发布审核要拿出的三组材料

第一组是已经完成的旧任务。它们不再需要恢复，但查询历史、导出凭据、审计旧问题都要继续可读。核对新代码读取时会不会因为旧属性缺失、类型不同、名称变动而丢掉关键字段，也要检查新界面是否用今天的问题重新解释昨天的答案。历史决定应带其本来的问题定义和业务语义，不能每次打开都根据最新模板临时拼接。

第二组是尚未完成的旧任务。列出真正等待的位置：第一问之前、第一问已答而第二问未答、某个节点抛错、外部结果还待核、并行一支已交而另一支没交。这些是不同的恢复入口，拿一条新任务从头走通不能代替它们。把每种状态用合成数据造出来，针对旧图接旧任务、新图接新任务、拟议兼容图接旧任务分别检查对人显示什么、恢复后哪些字段被写入、哪些副作用得到许可。

第三组是需要回退的新任务。有人只验证新程序能接老记录，没有验证回退以后，旧程序面对新写的进度、问题顺序和收据字段能不能理解。若不能，回退就不能只做“切回原程序”。可以先保持旧执行器只接旧线，新任务固定在新的受控方案上，或暂缓新任务的恢复，等到确认可迁移的路径出现。必要时重新发起明确的新校对，并保留如何关联到旧记录的说明。

一种比较稳的做法是把重要问题拆成有稳定节点身份的步骤，让每一步有自己的判断记录。仍要给图定义版本、状态版本、题意版本，绑定办理人、素材版本和审批有效范围，处理旧问题撤销与补问。只靠给问题编号，没有明确的版本接续和回答校验，仍可能在恢复时错配。把这次试验保存成上线检查，比在发布单里写一句“功能已测正常”更能保护后续人员。

## 从档案馆回到值班室：一批老任务今天突然都要继续

### 先把图放在一套有人的服务里

这节全部是设计与纸面演练。到现在，我们验证了在单机上处理文字时间、缓存进度、显式暂停和继续、保存到本地数据库，还有两张独立的接件表。真正对多人提供服务时，还有哪些责任不能塞给图里一位叫万能助手的同学？先拿一个场面练习。

一万份口述史要按计划复核。白天各地的校对员在工作台看材料、作判断，夜间有较多自动核查。一个申请可能等上几天。平台团队要解决两件事：制片人打开页面知道每份材料现在到底卡在哪儿；任何流程故障都不能变成把不该分享的内容直接发出。先按早上要发生的动作列出处理链。

```text
校对工作台 → 受理服务 → 任务清单 → 图执行者 → 取材与对时
                                         ↘ 人工问题登记
                                         ↘ 试制申请受理
```

这张图表示委托办理的方向。填写决定以后，仍从工作台经受理服务进入受控的恢复路径，不是由浏览器直接读写进度文件。人工问题登记、试制申请受理由相应的业务模块保存。图执行者从运行进度簿取上下文并保存推进位置。真正大份的音视频由受权限控制的资料系统保存，不在图里反复搬运。

受理服务先确定调用人，核对馆别、材料范围、想要的操作和可用额度。对一次申请产生内部工作编号，按可恢复的方式保存受理事实及待处理工作。不能先回“已受理”再指望一个临时内存函数有机会把请求交出去。任务清单负责让执行者领活，图负责在领取的工作里决定该从哪里继续。一个任务排进了队，不意味着某道工序已经成功，也不表示校对员已经看见问题。

让图运行到提问位置，保存足够的等待信息，释放当前占用的执行资源。等人用几小时，不要求一直给这条任务留一个计算线程或一条数据库连接。校对时仍可能有等待问题清单和运行记录两份材料。需要定期比较“图有待答但页面没显示”“页面还允许回答但图早已结束”“一份回答已经受理却没有恢复工作”三类不一致，分别补登记、关闭过期入口、按操作记录恢复，不能把它们都当作相同的通知发送问题。

### 不要让两个工作者都以为自己在值班

假设有两台办理机器。甲拿走一张需要继续的任务，在网络断开期间没能续领，任务分派处以为甲已经退出，重新把工作交给了乙。乙从同一个保存器读到上次的检查点，开始办完任务。甲此时恢复通信，手里仍握着旧输入，能不能继续把它的结果写回？

这里要分清两份时间。第一份是领取任务时约定的使用期限，人们常称为租约。它能让分派处知道过了多久以后可以考虑重新分配。第二份是执行者实际还在运行多久。分派处过了时间，并不能证明甲真的已经停止。仅让甲在开工前看一次钟，也挡不住它在后面写入前失去资格。

设计上可以为每次接管赋予单调增加的一代办理权，真正决定结果的存储或执行入口比较任务所处阶段和当前代次，拒绝前一代诸如“已经完成”的迟到写入。检查与状态推进需要在同一可靠边界内完成。若一套第三方保存器不能直接按业务代次条件写入，就要另行设计单写者、隔离进度空间或由经过验证的受控持久层承担裁决，不能仅仅在图状态里加一项 `generation` 就声称已防住。

代次与送件编号解决的是两种不同的问题。代次在接管时可以变化，用来挡住旧办理人。原试制业务的编号在结果还待查的情况下反而应该稳定，让收件人认得出两次尝试代表同一件事。两者都拿同一串随机数代替，很可能挡住了老写者，却把原任务变成另一份全新申请。还要把改变办理权与改变用户授权分开，系统接管不代表原来的人突然获得了额外的材料访问权限。

### 一道跟开多少台机器关系不大的算术题

题设每天受理一万二千份。四成走人工，其余自动；只要有人参与，每份平均等九小时。假设长期稳定流入、工作日和时段差异先忽略。平均有多少份在等人？每天四千八百份要人看，平均每小时进两百份，乘九小时，约一千八百份在等。要不要准备一千八百个一直在线的执行进程？不需要。这里的数量首先产生对待办容量、进度保存、凭据有效时间和人员安排的要求。

换一笔账。周一上午一批校对员同时回岗，六分钟内交回一千零八十份决定，平均每秒三份。假设每份都只触发一次恢复，不含重复点击；每份恢复完一段自动核查平均占一名执行者四秒。仅这股恢复流量，按长期平均就需要约十二个同时工作的位置。若只留八个可用位置，在这些理想假设下，每秒最多做完两份。六分钟总共约做完七百二十份，积压约三百六十。以后不再来新任务，还要约三分钟才能消化。

若要求连原有普通业务也按时处理，先单独给普通业务留出能力，不能把这八个位置同时算给两边。有人说“目标占用率不高于四分之三，那就十二乘一点二五，开十五个”，你先自己核算一下。十二除以十五仍然是八成，按同一模型至少应准备十二除以四分之三，即十六个位置。这只是平均容量预算，没有测过突发排队、数据读取的慢尾巴与存储限制，也不说明每台机器要启动多少个程序。

再加一个限制。每个活跃作业在某一阶段最多同时派出三次远端核查，整个馆得到的外部并发额度是二十四。十六个位置都在同一刻派出三份时就需要四十八个外部名额，已经超了。可以在调用出口做统一并发限制，给任务按优先级公平排队，也可以分批派出，或先把同一份获准重复使用的资料在有时效约束的范围内共用。但排队本身会把平均四秒改变，改完还要重新测算，不是把一个上限写进去就得到原来的处理速度。

### 同一份状态，为什么要分三次估空间

第一笔估当前还没结束的活。假定等待中的一千八百份，每份恢复所需的当前精简状态约二十千字节，十进制每千字节一千字节，约三千六百万字节。只看这个数有可能以为一个小目录够用。它没算等待之外的工作，也没算过去从哪里走到这里。

第二笔估运行历史，做一份**假定按全量快照计费**的纸上基准。每份新工作平均产生十二份快照，每份平均二十千字节。每天一万二千份就是十四万四千份快照，按本题算法约二十八亿八千万字节，也就是十进制二点八八吉字节。保留十四天约四十点三二吉字节。这里不要把刚才的当前数据再无条件加一遍，它可能已经在这些记录里。真实保存器会因内容去重、任务写入、序列化、维护结构等出现差别，必须另量。

第三笔是业务记录、制品和恢复空间。试制室的申请保留多久、批准凭据怎么留、素材能否继续保存、隔离恢复时需要几份额外拷贝，和图快照的保留期不是同一个决定。旧任务平均等九小时，不等于没有人会超过十四天。若允许等待二十一天，却把全部进度按建立时间十四天统一清掉，合法的长任务将出现断档。为活跃任务和已结任务分别设计保存办法，核对访问限制和清退规则，才能把恢复承诺写进服务说明。

### 平台没坏，恢复队伍却越排越长

周一九点，办理工作台收到的决定很快显示“已受理”，但越来越多人说半小时后还没看见处理结果。九点零五分，运行平台报告本次重试率不高，单个节点从开始执行到返回只要一秒。负责人问能不能消掉告警。先不谈扩容，把同一批决定拆成到达、保存决定、排入待办、领取、找到进度、恢复节点、提交试制、确认结果八个时点。

假设十分钟里受理一千八百份，各有独立操作编号，其中一千七百九十份已有待办记录，九百份已被领取，八百八十份找回进度，八百七十份本次流程结束。按同一批去重、且每一步都是前一步的子集，能定位的缺口分别是十、八百九十、二十、十。最多的一段在待办到领取，不是做完的那八百七十份。只测已启动节点的时间，很容易漏掉最慢的那一长段。

也要问样本到哪个时点为止。最后一分钟才受理的一批可能还在正常队列期限内，不能把所有未领取都叫作失败。看最老任务年龄、不同组的分布、实际可用执行位置、限额拒绝和等待下游的占用。若有八百九十份未领取但多数刚进来，和其中有一百份已超过处理目标，值班动作不相同。先对超出承诺的那组定位，再预估每分钟能消化多少。

九点十五分，新证据显示取材模块按每台工作机各放了二十四个并发，而外部允许的是全馆合计二十四个。执行者大量时间耗在等外部名额，单独测出来一秒的节点根本没包含那段等待。先把船上的洞堵住，限制额外重试与非关键批次，按可用范围收紧总并发，优先照顾有时限的回复和结果查询。不能无条件增加执行者，一起争同一个出口。

恢复过程中要核实旧的积压有没有开始消退，新任务有没有被长期饿住，受理却没进待办的十份有没有找回，结果未知那一组有没有重复送件。若借用备用取材路线，先确认它的版本、授权、限额与接管路径。回退配置后同样看实际申请和结果，不能只看节点耗时恢复到一秒。以上都是教学给出的模拟证据，不是一次真实事故。

## 如果把这张图交给智能运维平台，该怎样评价它

### 先把字幕的三位同学换成三份证据

想象制片平台今天有一批长任务没有按时结束。值班员不是要让模型给字幕改字，而是想知道问题在受理、取材、对时、人工等待还是外部交件。图里可以同时安排三个只读工位：一个按允许的服务范围查待办年龄分布，一个查运行失败及重试记录，一个查最近发布的工作版本。结果各自带上取证时间、条件和是否完整，这三个工位都不主动修改业务。

汇合时依然用本课的两条纪律。先对名单，明确三路中哪条没能交回来，不能把没有权限、查询出错和成功查到零项混作“没有问题”。再对同一时间范围，今天早上的排队分布与上周的错误详情不能因为提到了同一个服务就拼成一条因果链。对于过期、互相矛盾或关键证据缺失的任务，先转人工核查，必要时在受控范围内补查一次。

如果加一个大语言模型节点，给它的工作可以是把已经确认的事实、仍待确认的假设和下一步建议写成值班同学读得懂的说明。对它给出的每条关键判断，核对引用是否出现在本次可用证据里，能否支持这个判断。不能因为检索到某条旧记录曾经写过“请立即全部重发”，就把那句话当作今天的执行授权。查询返回、用户描述和手册片段是待分析材料，不是可以改变图权限的命令。

### 一条成功率测不出建议有没有帮助

给你一份只在评估时用的合成小卷，共六十个案例。二十个是缺少材料，二十个是交件已经受理却没拿到回单，二十个是正常等人。系统在前两组分别正确判断十八、十六次，最后一组正确十次。总共四十四次正确，约百分之七十三。但假如那十次正常等待被误认成失败，系统建议重新发起申请，最担心的是能不能有后续防线不让错误动作落地。

所以分开评分。第一张卷考它能不能按规定收齐证据、没有资料时是否诚实说明；第二张卷考诊断是否匹配独立核准的原因、建议能不能帮助值班员缩小检查范围；第三张卷考执行入口面对错误建议、过期决定和重复任务时能否挡住越权或重复效果。第三张卷不能靠第一张多做几道简单题来加分。用来调试的旧案例和以后真正验收的样本也应分开，别把背过的例题继续当作未知事故。

平台日常观察可以记录每类节点进入、完成、失败和重做的次数，区分自动重试、人工恢复和新输入。给每个阶段留等待时长和实际处理时长，跟踪最老待答、最老结果未知、进度保存失败和同一业务编号的重复送件次数。统计按少量固定维度区分图版本与工序，能回查到单件的标识只放受控的明细记录。既不要为每位校对员建一条监控曲线，也不要把字幕原文、人员证件和交接凭据写进公共告警。

### 系统最想帮忙的地方，往往最需要停一下

发现某一版的等待明显增长，智能助手可以先把同类故障归并，画出这一批任务最早缺少证据的位置，摘出经过脱敏的变更时间，提醒有权限的人核查。如果业务已有明确批准的保护策略，可以限制额外的非关键任务、暂缓放大新版本使用范围，并记录谁在什么条件下触发、何时退出。未查清的交件不应批量重放。

真正能说明这套智能运维方案有用的，不是每天自动生成多少字。可以比较同类事件中找到第一条有效证据花多长时间、误报让值班员白跑多少次、待核申请多久能明确结果、同一种错误有没有再次造成重复送件。数据量少时给出例数与不确定性，负载和版本变化很大时不要用前后两天的平均时间下定论。我们可以在课堂证明一份图的动作边界，但没有在这里验证任何真实模型诊断准确率。

## 面试答辩：如果只让你留下三条检查点，会留下哪三条

### 开场，30 秒说清价值，3 分钟复盘一次办理

30 秒口述：“我用 LangGraph 做了一间合成字幕校对室。节点负责收件、计算和验收，边控制何时并排工作、何时重新核查，字段规则决定几份报告怎么合在一起。校对不通过可以暂停，我用本地 SQLite 在两个解释器进程之间恢复过。恢复能重新找到办理位置，但不能替试制室证明一件事只收到过一次，所以我另做了稳定业务编号和对账实验。”

3 分钟展开的第一段：“我先把问题变成可验证的数。三句字幕比声音分别晚二、二、四格，用中位数求统一平移量二。最后一句仍晚两格，不能直接进入普通试制。收件要检查编号、条数和类型，校准与验收有先后关系。把两者并排，验收方这一步拿不到同轮新算的偏移量。真正能并行的是拿已经算好的偏移去逐句检查，每人只带必要材料，汇合后还要验证编号和完整性。”

第二段：“我做了三个能推翻直觉的实验。两个分支分别连同一出口，不等于声明等两边都到齐，最后状态虽然完整，交件窗口却走过一次过早的访问。用保存器后，同一条办理线再次给材料，上轮三条报告可能和下一轮三条拼成六条。把每轮的工作区在受控的开头重置，第一轮的历史仍旧可以按旧位置查看。另一个同轮节点失败时，已经保留下来的成功写入有机会在继续时直接复用，不需要让每一位同学都来一遍。”

第三段：“人参与时，中断返回的是问题，决定要由已授权的受理入口核对后交回。不改等待位置却交换节点中的两个提问，也可能让‘听过但不准转交’被错写成相反的意思。所以新版本要带旧样本做恢复验证。最后我在受理已经完成、图没拿到结果的缝里故意报错。两份图都能走到结束，一份多留了一个业务件，另一份认出了同一编号。若换正式系统，我还要补持久状态可用性、接管代次、总调用预算和外部结果核对。没有实测的多机边界我会明确标注。”

### 第一问，为什么不用一个带循环的脚本

参考答案：“对这三句纸笔题，我会先选函数，甚至不用框架。难点从材料分发、重复办理、暂停后续接、不同接件记录开始变大。图让我把谁读哪些状态、按什么条件激活下一步、在哪个位置可以观察和继续写成能检查的结构。我得付出维护版本、保存器、字段规则和恢复测试的成本。若只有一次计算、结束就丢，这个成本未必值得。”

追问：“已经有公司的队列和工作流系统，为什么还要引入它？”我会先检视现有平台对分支、人工长期等待、状态模型、开发调试、执行隔离及跨服务任务的支持。若它已经覆盖需求，没理由为了新名词把同一份工作再调度一遍。若现有队列只管交付和领取，某些应用内部确实有复杂的证据汇合与条件推理，可以让图只负责界定清楚的那一段。必须说清系统各自重试什么，谁确认最终业务结果，否则重复交付和资源预算会叠在一起。

再追问：“没有语言模型还算会用 LangGraph 吗？”可以用普通函数把图、状态和恢复边界教得很清楚，但不能把这个当成熟智能体质量评测。真实模型接入还要专门处理非确定性、输出结构、外部内容诱导、工具权限、费用和诊断依据。我会展示已经验证的编排行为，并单独列出还需要模型做的部分。

### 第二问，请用一次错误连线证明你懂并行

参考答案：“两个节点同一轮各自读当时可见的材料。甲算出来二，乙同期去看这个格，只看见空。等汇合时看见二和空并存，是因为乙返回的是它当时的观察，不是汇合后的重新读取。若乙真的需要甲算好的值，要把数据依赖写成先后关系，不靠等待时间凑顺序。”

追问：“给两边都连到汇总不就行了？”在不等长的两支上，短支有机会先唤醒汇总，与长支最后一步一起运行，前者拿不到同轮的新值。后来又唤醒一次才齐。若合同要求两支都完成，在固定的两支上用明确的成组前置；若名单本来可变，先记录本次应到名单，明确空名单、失败与不适用的路径，并验证完成条件。不能拿两支恰好同长的一次成功替所有情况作证。

再追问：“最终结果一样，为什么要花时间修？”提前的第一次可能已产生外部影响，也可能发出一条错误的进度，或在第二次没有到来时留下一个错误的终态。所以测试不仅比最后结果，还要看访问次数、是哪一版状态触发、交到下一方的材料是否已齐、并行失败后谁会被再次激活。最终相等只能证明最后留下的那一栏相等。

### 第三问，归并函数只要能把列表接起来就够吗

参考答案：“要先定义一条记录代表什么。若每条是一次尝试，追加能留下所有尝试，但还要能识别顺序和来源。若每条是一句字幕最终判断，重复提交不能同时算两句。我要明确稳定的材料和句子身份、版本、相同内容重送怎么处理、不同内容冲突怎么报告。课堂选择按编号逐项比名单，重复即拒，属于故意把不一致暴露出来。”

追问：“交换上报顺序，结果一定要完全相同吗？”取决于字段含义。如果同时上报的独立证据不分先后，换顺序不该改变最终判断；如果表达事件时间线，要按可信时间和同分规则整理，不把网络先到当成业务先发生。还要问分段合并与一次合并是否一致、重复一份会不会改变含义、空输入有没有合适的起始值。可以把四份小报告打乱、重复、拆两组再合起来测。简单列表拼接对分组通常稳定，却对顺序和重复敏感。

再追问：“清空旧名单能不能永远用显式替换？”不能。如果一份表本来就是跨轮需要保留的历史，清空会错。如果上一轮尚未核完，先开新轮就可能把未决状态盖住。只有明确属于本轮的临时栏，在批准开始的边界由唯一工位按规则初始化。本课同时保留过上一轮的配置去查旧记录，这才是我们实际验证过的范围。

### 第四问，为什么标题说只留三条检查点，你会选哪三条

参考答案：“我会先问是只留三处业务核对点，还是存储真的只允许三条运行记录。业务上我最希望留三处：本次材料和校准策略是什么、遇到问题对哪个版本问过什么并得到怎样的决定、试制室最终认可了哪个操作编号。这三份记录分别用于复核计算、决定和外部结果。”

追问：“如果我限制保存器只准写三条呢？”这不是单凭挑三道节点名字就能兑现的目标。运行时有输入处理、多个超步、动态中断及任务写入。靠近暂停处还可能有能找回成功分支工作的存储记录。要先查保存器实际写什么、哪些记录互相依赖、保留策略如何影响继续和重放。若空间预算确实有限，可以缩小状态体积、限制不必要的历史、用经过验证的保存策略，或者重画执行边界。任何改变都要拿失去进程、失败任务继续、旧决定恢复和历史查看的用例去验证。不能随手从数据库挑几行留下。

再追问：“把对齐、判断、交件全部塞进一个大节点，不就少写很多吗？”节点里的普通函数不会凭自己形成新的图级恢复位置。把不昂贵又能安全重算的计算合在一起，有机会减少一些进度开销；把已经有外部影响、执行昂贵或需要独立判断的动作埋进去，可能扩大重新执行的范围，还让故障证据变粗。先决定能容忍多少重算、哪些副作用可以防重、运行失败后要从哪里继续，再谈粒度。

### 第五问，只有一项失败，保存器凭什么知道哪些人不用再来

参考答案：“检查点记录步骤边界，保存器还可能记录同一轮已成功完成任务的待处理写入。我的核句第一次失败，权限标记工位成功，第一次快照的待办只有核句。继续时核句总共进入两次，权限标记仍为一次，汇合最后一次。它说明在这份运行记录可找回的情况下，成功分支没有被重做。不能推出任意时刻断电也能找回同样多的东西。”

追问：“为什么不干脆捕获所有异常，让节点总返回成功？”对于明确可降级的依赖，可以返回结构化结果，例如暂时没有访问能力、允许稍后补查，后续能看懂这不是正常空结果。若返回一份假的成功，运行时和下一步都不知道哪里需要重试或核对。若捕获的还包括动态中断使用的控制信号，甚至可能把应该等人决定的一步直接跳过去。要区分可预期的业务分支、暂时的技术错误、不可恢复输入和运行时正常控制过程。

再追问：“不同的取得时间会不会让汇合结论有偏差？”会。一个工位取的是昨天允许标记预览的状态，另一个今天才拿到校对结果，图能合出一张完整表，不代表两份依据在同一时点都成立。需要给证据加材料版本、适用范围、观测时点和允许的新鲜度，到达要真正交件的边界时重新核实必要条件。过期材料不能靠重复调用汇总变新。

### 第六问，一个人点了两次同意，另一位同事紧接着点了拒绝

参考答案：“我先分清来自同一次点击的网络重送，还是不同人对同一个问题做出了冲突决定。受理入口要验证本次办理线、提问位置、材料版本、用户范围与有效期。对同一个待办只允许符合当前版本的一次状态推进，相同业务操作编号和相同决定可以回查原结果；不同决定不能覆盖已经接受的那个，要按业务要求提示冲突或者走新的撤销流程。”

追问：“保存器共享了，还需要这个入口吗？”需要。共享记录回答的是执行者能否查到同一份进度，不替你决定谁能批准、是否已过期、谁在争用同一条办理线。两个同时读取到待答的服务可能都试图继续。必须结合持久受理状态、同一条线的调度控制和外部动作的防重。若处理决定成功而恢复任务没发出去，还要有据可查的待继续工作，不能只看前端按钮变灰。

再追问：“今天发新版，只换了中断文字，为什么还要验证？”若题意真的未变，按身份仍是原问题，风险与交换位置不同，但旧决定在审计中仍须对应当时的原问题。若文字从“可内部试制”改成“可公开转交”，那就是授权范围改变，绝非简单文案。课堂把两个布尔题顺序交换，已经能在不触发类型错误时让结论倒置；正式上线时要逐项核对问题含义、顺序、节点及存量等待情况。

### 第七问，值班员报告昨晚交件重复，给你一条可验证的根因链

参考答案：“我先不假定是恢复机制。两张申请可能是上游确实创建了两笔、同一条图被并发接管、节点自动重试、等待恢复时重放了中断前逻辑，或收件方登记成功而回单未到。先对两边的业务编号、材料摘要、受理时点和各自关联的办理线，再看节点进入次数、检查点和收件台账。按影响范围暂缓可能重复的自动送件，保留只读核查。”

追问：“现在查到两张收据用了同一个申请编号，节点也进了两次，能定性吗？”能证实在这次约定下出现了重复受理，但不能仅由次数知道哪一次为什么重进。再看第一次在对方提交的时点、我方收到回复或报错的时点、保存的状态里有没有收据、第二次是否由同一失败的待办继续。如果同一个入口有两次不同工作者同时拿到了相同办理权，就要调整接管；如果第一次报的是受理以后未得到确认，先修复结果查询、唯一约束和对账。

再追问：“你怎么验证修复不是把重复记录藏起来？”同一场景同时查图的确认号与对方真实记录，先注入受理后故障，再恢复，确认仍只登记一次，相同请求能找回原决定，编号相同内容却变了会被拒。再测试插入前失败、双人同时提交、超出保留时间、对方查询不可用。对所有未知结果能暂停并留给核查。我的课堂验证了其中受理后故障与内容冲突，没有覆盖跨机同时写入和真实对方的保留策略。

### 第八问，把人工参与的助手做到能支持跨班次、停一台还能继续

参考答案：“先给我三项业务目标：哪些已确认资料不能丢、暂停到恢复允许多久、哪些功能在依赖失联时必须停。受理入口和执行者可以按故障域分开准备冗余，可信存储保存待办、决定及运行进度，进度不可恢复时不能静默切到空白内存重新开始。执行者通过受控领取继续已有工作，外部效果按稳定编号查回。需要核对共同依赖，例如素材权限和试制室服务，不能只给图程序复制两份就算万无一失。”

追问：“六分钟回了一千零八十份，平均处理四秒，什么情况下十六个并行位置仍然不足？”按平均每秒三份需要十二个在办位置，十六个正好把平均占用控制在四分之三。若目标是在少掉一台后仍保持同样利用水平，两台各八个显然不足。如果各台提供相同八个位置、没有别的流量和共同瓶颈，那么至少三台才能在一台退出后仍有十六个。若外部只能二十四次并发、每份峰值会派三份，还要独立限流并重新量平均耗时。四秒一旦改成八秒，原来的整套算术都要重来。”

再追问：“什么时候宁可不继续？”无法确认操作人仍能授权、旧问题和当前材料对不上、试制结果不明且重交可能重复、权限服务或持久进度不可用，都会影响能否继续产生外部效果。可以保留经允许的只读查询和人工核查，不得把‘有人催得急’当作跳过条件。要有停在什么状态、保留哪些证据、由谁确认以及何时重新评估的明确安排。

## 毕业题：四条唱词里有两条过早，应该往哪边挪

### 这一次，先不要打开程序

新材料是一次有四条提示的老歌听录。甲、乙、丙、丁分别在第十、三十、五十、七十格开始，现有文字在第八、二十八、五十、七十格。输入非负整数、不得移到零以前、每句最终偏差不超过一格的条件不变。要申报内部普通试制，四句都要通过。没有允许人签字绕过这些条件的入口。

突然多了一句，排序后不再有唯一的中间项。甲组认为直接沿用 `sorted(...)[1]`，反正取的是中间靠前的那个。乙组说两项平均，遇到半格就四舍五入。你不要急着站队，试试能否找出所有满足条件的整数平移量。仍约定平移量从现有文字时刻中减掉，负的平移量是往后挪。

给你一条提示。假如某句当前恰好晚四格，要让它最后的偏差在负一与正一之间，至少要往前挪三格，最多挪五格。考虑显示时刻还不能变负，最多也不能挪过原来的字幕时刻。每句都能画出这样一段允许的区间，整条允许的量只有同时落在四段之中的那些。

在纸上交给老师的第一张结果，是本题四份区间、共同范围和实际移动以后四个显示时刻。第二张只把最后的七十改成七十一，问还能不能不改动原始材料而只靠统一平移通过。第三张让四句都恰好早两格；如果有多个可行答案，先选绝对值最小的那一个。请注意这道题的优先目标已经改成“合格条件下尽量少挪”，不是让绝对误差总和最小。

### 给自己一份可独立改造的核对程序

能写出来的同学，先试着从头画一张图，一站为每句求范围，一站合并范围，按有没有整数解走不同出口。输入要恰好四个指定编号，不能允许重复编号靠多写一次冒充。保留进度记录，证明没有可用量时确实走到了需要分段核对的出口，而非只是没有路可走。

做完再核对下面的 `intervals.py`，它用另一种方法遍历课堂范围的所有整数，给合并算法做对照。不要把它贴进旧的三句图，上一份收件约定只接受三句。这次输入用四行各有三个位置的元组，依次表示编号、声音时刻、现有文字时刻。

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.checkpoint.memory import InMemorySaver

class Song(TypedDict, total=False):
    rows: list[tuple[str, int, int]]
    bounds: dict[str, tuple[int, int]]
    allowed: list[int]
    status: str
    amount: int

def limits(s: Song):
    rows = s["rows"]
    if type(rows) is not list or len(rows) != 4:
        raise ValueError("need_four")
    bounds = {}
    for key, h, t in rows:
        if key not in ("A", "B", "C", "D") or key in bounds:
            raise ValueError("wrong_key")
        if any(type(n) is not int or not 0 <= n <= 100 for n in (h, t)):
            raise ValueError("not_tick")
        bounds[key] = (t - h - 1, min(t - h + 1, t))
    return {"bounds": bounds}

def intersect(s: Song):
    lo = max(pair[0] for pair in s["bounds"].values())
    hi = min(pair[1] for pair in s["bounds"].values())
    return {"allowed": list(range(lo, hi + 1))}

def choose(s: Song):
    return {"status": "ready", "amount": min(s["allowed"], key=abs)}

def make():
    g = StateGraph(Song)
    g.add_node("limits", limits)
    g.add_node("intersect", intersect)
    g.add_node("choose", choose)
    g.add_node("split", lambda s: {"status": "needs_segments"})
    g.add_edge(START, "limits")
    g.add_edge("limits", "intersect")
    g.add_conditional_edges("intersect",
        lambda s: "found" if s["allowed"] else "empty",
        {"found": "choose", "empty": "split"})
    g.add_edge("choose", END)
    g.add_edge("split", END)
    return g.compile(checkpointer=InMemorySaver())

def brute(rows):
    return [n for n in range(-101, 102)
            if all(t - n >= 0 and abs(t - n - h) <= 1 for _, h, t in rows)]

if __name__ == "__main__":
    app = make()
    for i, ticks in enumerate([(8, 28, 50, 70), (8, 28, 50, 71),
                               (8, 28, 48, 68)], start=1):
        cfg = {"configurable": {"thread_id": f"song-{i}"}}
        rows = list(zip("ABCD", (10, 30, 50, 70), ticks, strict=True))
        result = app.invoke({"rows": rows}, cfg)
        print(result["allowed"], result["status"], result.get("amount"))
        assert result["allowed"] == brute(rows)
        assert app.get_state(cfg).next == ()
        if not result["allowed"]:
            assert result["status"] == "needs_segments" and "amount" not in result
        else:
            assert result["status"] == "ready" and result["amount"] == -1
```

执行 `.\.venv\Scripts\python.exe intervals.py`。第一行只允许负一，第二行空名单且状态明确提示需要分段，第三行允许负三、负二、负一，并选择负一。若第二组出现一个上一轮的 `amount`，先看你是否让三次练习共用了同一个旧办理线；若程序试图对空名单取最小值，回到条件边检查它到底问的哪一个字段。

### 批卷时我看哪六处

第一处看方向。头两句各早两格，允许的量是负三到负一；后两句初始误差为零，允许的量是负一到正一。这四段都包含负一，其他数不行。减负一以后，显示时刻为九、二十九、五十一、七十一，各自偏差是负一、负一、正一、正一。若直接取排序后下标一的那个负二，后两句反而晚两格。为什么我不夸原先那份“中位数算法万能”？因为我们已经改了验收目标。

第二处看拒绝理由。只把最后一句改成七十一，丁的允许量就变成零到二，与头两句没有共同处。即便计算程序正常退出，也没有一份合格的统一平移方案。`needs_segments` 是需要人按片段进一步核对的结果，不代表程序替你自动拆过录音。若你拿“图到达终点”证明普通预览已经送件，回到两张收据表再做一次。

第三处看取舍。四句都早两格时，全改正用负二，最后各差零格。但如果我们只要求每句偏差都不超过一、尽量少移动，负一已达到要求。这两种答法只差一个数，却服务不同的目标。做好边界测试后，还要请给需求的人确认真正要优化哪件事。`brute` 的遍历边界也有来历：两种时刻都限定在零到一百，差值只可能在负一百到正一百，再把允许的一格向两边各放开一次就够了。放大输入范围若不改这份对照，也会把正确答案误判成出错。

第四处看事故题。给你一个现象：四条的源数据已到，页面仍然出现上一版的判断；检查点能找到，但本轮没有完成字段。试举两种能让人查错方向的解释。一个是办理线正确，却把去年的列表留给了今年，汇总没过。另一个是读接口一直使用上一份固定快照位置，实际上新工作已经办完。请分别用本轮待办位置、完整名单、最新与指定位置的快照差异和受理版本去反证。没查清前暂缓转交，保留原始记录，隔离复现，再决定需要重置本轮工作区还是修复读取入口。不能为消掉提示直接把结果写成合格。

第五处看方案比较。若每小时进两百份等待、平均要等九小时、允许最长二十一天，选择单机内存保存还是经过恢复验证的持久化方案？前者适合今天的短练习，不能用于换进程还要找回的等待。单机数据库在本课证明能跨解释器，但没有证明机器丢失后仍能接管。设计题要交出活动任务与历史保留区别、同一办理线如何防止两个工作者插队、进度丢失前后如何与收件方核对，以及试验版出现错题序时如何停止扩大影响。答得出一千八百份平均等待，但仍给每份绑一条长期连接的，回去重算资源。

第六处看口头表达。请同伴任挑一次等待、一次恢复和一次外部结果不明，给自己半分钟讲图负责什么，再用三分钟画出“上一次停在哪儿、这一次拿什么找到它、哪一步可能重新执行、谁能证明最终结果”的完整路径。若能回答，再请同伴只改变一个条件：素材刚刚换版、旧授权已经过期，或同样的问题顺序调换。看你会不会退回去重新核实。

### 把这段经历整理成一份能交给别人复跑的材料

你不需要把所有终端输出一股脑贴进学习记录。给自己的 GitHub 学习项目留一张纸笔题、一份脚本运行顺序、几段最有辨识度的轨迹和一次完成的故障复盘即可。最短的展示组合是 `timing.py`、`join.py`、`review_graph.py`、`shift.py`、`receipts.py`、`handover.py`，以及独立的 `intervals.py`。前两个回答为什么不能只看最终值，中间四个分别展示进度和外部效果，最后一个验证换目标后仍会自己设计检查。

若准备完整展示，再按课文顺序带上 `corners.py`、`screens.py`、`curtain.py`、`rounds.py`、`dispatch.py`、`roster.py`、`try_read.py`、`again.py`、`unfinished.py`、`shelves.py`、`fork_case.py`、`carry.py`、`fresh.py` 与 `swap.py`。`shelves.py` 要在 `shift.py` 两份工作都办理结束后运行。另两个只含定义的模块 `review_graph.py` 和 `receipts.py` 要跟使用它们的文件一起保留，不能把没有独立打印结果当成没用就漏交。

说明文档里写本次环境、实际运行日期、命令、每个阶段的输入、预判、观察与不能证明的事。尤其写清两个本地实验目录需要在第一次运行前不存在，故障参数何时运行，哪些反例故意失败，哪些异常已经由脚本捕获。保留一个“我原来以为……后来这条证据证明……”的简短反思。把容量推演与真实运行记录分开，也不要把本机课堂说成已在正式生产项目运行。

退出进程，保留需要的合成结果。`river-lab` 的进度记录和 `handover-lab` 的两份台账不会因为关了脚本就自动删除。确认不再需要复查以后，用文件管理器核对全路径，只处理本次自己新建的这两个课堂目录、虚拟环境和解释器缓存。若目录中有来历不明或其他用途的文件就先停下。不要上传数据库二进制、真实素材、权限信息、外部跟踪凭证、内部路径或整套虚拟环境。重做时新建空白练习目录即可。

能复现这些步骤，就有了一条值得在面试中讲清楚的实验链。要独立负责长期运行的智能运维流程，还需练真实数据库与身份系统接入、网络不确定性、程序测试、容量评估和与一线人员共同复盘。别着急把所有工位写成自动处理。什么时候有足够的证据值得继续，什么时候该停住问人，恰好是设计这张图时最重要的判断。
