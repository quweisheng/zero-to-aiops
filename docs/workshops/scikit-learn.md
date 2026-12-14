## 实战工作坊：给夜班留多少分钟，才不会把第二天的课挤掉

周五傍晚，一间网课制作室把刚录完的课程交给你。原始视频很大，要把它们加工成适合手机播放的版本，这道工序叫转码。等转码结束，老师才有机会检查画面、补字幕、安排第二天的发布。制作室的同学问：“我八点半回来取，够吗？”

你看了一眼历史记录，平均只要二十分钟。你刚想点头，值班长拦住你：“我问的是，十次里最好能有九次准时交。你刚才回答的是哪一个问题？”拿纸写下这两句话。能分清它们，你就已经迈过了今天第一道门槛。

今天我们用 scikit-learn 做一件和前面找异常不同的事。你给程序一批已知条件和实际用时，让它学出“遇到这样的新任务，应该预留多少分钟”。程序交回的是数值，不是正常或异常两个选项。根据已有例子预测一个数量，这类任务叫回归。它也可以用来估计备份完成时间、报告生成时间、自动巡检需要多长时间。别急着把这些任务搅进同一个模型，先跟我把一间制作室的账算明白。

### 先试着给一张预约单签字

桌上有十次同类型转码，单位都是分钟，已经从短到长排好：十、十、十、十、十、十二、十二、十二、二十、九十四。不要开电脑。你手里有四张预留单，上面分别写着十一、二十、三十、九十四。假设每晚只来一份任务，实际结束恰好等于预留时刻也算按时。哪张单的平均绝对偏差最小？哪张刚好保住九次？哪张能让这十次全部按时？

十个数合计二百，平均二十。取中间两项的平均，中位数是十一。预留十一只能准时交五次，预留二十能交九次，预留三十还是九次，预留九十四能交十次。平均数在这张小纸上恰巧和第九个数相同。把最后的九十四改成一百九十四，平均数就变成三十，第九个数仍是二十。你现在能看出，平均数没有负责保证第九次准时。

我再给一条计费规则。多留一分钟，设备等着下一位同学，记一分损失；少留一分钟，老师和下一位同学都得改安排，记九分损失。这个比例只是练习假设，真实业务要和排课、运营、设备负责人核对，不能把课堂分数写成公司实际成本。现在把表的右边遮住，自己算一次。

| 每次预留 | 多留合计 | 少留合计 | 绝对偏差合计 | 按一比九计的损失 |
|---|---:|---:|---:|---:|
| 十一 | 5 | 95 | 100 | 860 |
| 二十 | 74 | 74 | 148 | 740 |
| 三十 | 164 | 64 | 228 | 740 |
| 九十四 | 740 | 0 | 740 | 740 |

怎么核查第二行？给五个十分钟的任务各多留十分钟，给三个十二分钟的任务各多留八分钟，合在一起七十四。二十分钟那一单刚好，九十四分钟的一单少留七十四。两边都算一分，合计一百四十八；短缺算九分，合计七百四十。第一行的绝对偏差最小，在新规则下反而最贵。

看到后三行损失完全相同，有人以为表抄错了。你把二十分钟的预留单向后挪一分钟，已经能准时交的九个任务会各多等一分钟，增加九分。最后一单少欠一分钟，恰好省九分。从二十一直挪到九十四，账面都打平。如果我再告诉你，单次预留不能超过四十分钟，同分时取更省排班空间的方案，你才知道老师为什么选择二十。做机器学习时，光说“这个模型最优”常常还缺后面那句选择条件。

### 百分之九十究竟在哪一边

先按一种明确的选法办。把十个数排好，找一个尽量小的数，使得至少九成记录不超过它。这个位置上的数叫我们这一题采用的经验九十分位数，常写成 `P90`。经验的意思是只看手里的记录，不推断世上所有任务。十个样本选第九个。若改成十一条，九成是九点九条，不能拿半张单来充数，要选第十条。后面我们会专门演示默认插值为什么可能报出另一个数字。

“给所有节目留二十分钟”和“给这条新节目留二十分钟”也有区别。剪辑一段五分钟的课间操和一堂两小时的高清课，工作量可能完全不同。把全部节目揉成一堆求出来的是整体分位数。再问“在这类时长、分辨率、设备和队列条件下，九成大概能在多久以内结束”，才是条件分位数。这里的条件只能用接单那一刻已经知道的材料。

请你把今天交班时要说的话改一遍。不能说：“系统告诉我，这一条一定能在二十分钟内完成。”更稳妥的表达是：“按这些条件，模型给了二十分钟的建议。我们要用后续同类任务检查准时比例，超过预算时仍按排班规则处理。”一条任务最后只有按时和没按时两种事实，靠一次成功验证不了九成这个比例。

### 课堂路线：先留一张手写单，再给程序一张空白单

第一站我们用十个数验证计分和排序。第二站造一批带有接单时间和回执时间的课程，练习哪张纸能交给模型。第三站先请两位只看历史数字的同学试排。第四到六站学习一棵树怎么切分、一群树怎么修正，再请三方同场考试。第七站把未来回执混进去，再把计量单位改坏。第八、九站封卷验收，解释不同看板为什么说法相反。第十、十一站还要处理错发和容量问题。最后你要交一张有条件的上线意见，换到备份排程岗位再答一次。

本章是一套可独立运行的追加项目。前面八行异常检测器的 `model` 目录、逗号分隔的数据文件和模型包都用不到。也不要替换它们。每次卡住时只问三个问题：这一行代表谁？它是在什么时候做判断？有谁能证明材料在那个时候已经到齐？

## 第一站：请计算机给你的手写单判分

### 先把练习环境和公司电脑的其他任务分开

在个人电脑的可写位置新建一个空目录，比如 `night_class`。用代码编辑器打开这个目录，再在里面打开终端。下面给出普通 64 位 Windows 的 PowerShell 写法，Python 用常规三点十二版。不要在生产调度机上实验，也不需要管理员权限或显卡。没有解释器时先照[实验起步说明](../experiment-start.md)准备。安装软件包需要能访问批准的软件源，后面的训练只使用本地合成资料。

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install numpy==2.5.4 pandas==3.1.1 scikit-learn==1.9.1 scipy==1.18.1 joblib==1.6.0 threadpoolctl==3.8.0
.\.venv\Scripts\python.exe -m pip check
.\.venv\Scripts\python.exe -c "import sys,numpy,pandas,sklearn; print(sys.executable,numpy.__version__,pandas.__version__,sklearn.__version__)"
```

逐行执行，任何一步出错都先停下。第一行给这个项目建单独的环境。第二行只给刚才建的环境安装教学版本的库。其中 NumPy 帮我们算数组，pandas 管理有列名的表，scikit-learn 负责训练和评测，其他三个是这套工具会用到的计算和并行依赖。发行包叫 `scikit-learn`，导入时却叫 `sklearn`。第三行检查已安装依赖的声明是否兼容；最后一行要看到本目录内的解释器和三个版本号。

后文把 `.\.venv\Scripts\python.exe` 简写成 `python`。没有激活环境时，请把每个命令开头的 `python` 换成这个相对路径。用 Linux 或 macOS 的同学，先确认系统和处理器能安装这些版本，再用 `python3.12 -m venv .venv` 建环境，后续使用 `.venv/bin/python`。若报没有匹配版本，先看解释器版本、系统架构和软件源是否包含对应安装包，不要尝试关闭安全校验。可从 [scikit-learn 固定版本发布页](https://pypi.org/project/scikit-learn/1.9.1/)核对。我们使用的是已有的隔离环境，不把一次导入成功当作所有平台全新安装都已通过。

### 第一份程序：怎样分清“预留太少”和“留得太多”

在刚才的目录新建 `paper.py`，按原样保存。请先读 `y` 这一行，它就是你的十张纸。再看 `plan`，它把同一个预留值重复十次，和十个真实用时一一对应。我们暂时没有请任何模型来帮忙。先证明这把尺子能量准，再用它去比较同学们的成绩。

```python
import numpy as np
from sklearn.metrics import mean_absolute_error, mean_pinball_loss

y = np.array([10, 10, 10, 10, 10, 12, 12, 12, 20, 94], dtype=float)

def grade(actual, plan):
    actual, plan = np.asarray(actual, dtype=float), np.asarray(plan, dtype=float)
    if actual.ndim != 1 or actual.shape != plan.shape or not len(actual):
        raise ValueError("check count")
    if not np.isfinite(actual).all() or not np.isfinite(plan).all():
        raise ValueError("check finite")
    if (actual < 0).any() or (plan < 0).any():
        raise ValueError("negative minutes")
    spare = np.maximum(plan - actual, 0)
    late = np.maximum(actual - plan, 0)
    fee = (spare + 9 * late).mean()
    return {
        "n": len(actual),
        "cover": (actual <= plan).mean(),
        "mae": mean_absolute_error(actual, plan),
        "fee": fee,
        "pin": mean_pinball_loss(actual, plan, alpha=0.9),
    }

if __name__ == "__main__":
    for n in [11, 20, 30, 94]:
        g = grade(y, np.full(len(y), n))
        print(n, *(round(float(g[k]), 4) for k in ["cover", "mae", "fee", "pin"]))
    print(np.quantile(y, 0.9), np.quantile(y, 0.9, method="inverted_cdf"))
```

执行 `python paper.py`。前四行从左往右是预留分钟、按时比例、平均绝对误差、每单平均损失、最后一项是专门评价分位数的平均损失。最后一行另算两种分位数。

在相减之前特意用 `dtype=float` 转为浮点数。用时虽然从来不为负，两个用时的差却可能是负数。假如导入时用了只能表示零到二百五十五的无符号八位整数，直接拿二十减三十，数组计算可能绕回到二百四十六。请在文件末尾另起一行试 `print(grade(np.array([20], dtype=np.uint8), np.array([30], dtype=np.uint8)))`。正确结果是多留十分钟、没有迟交，`fee` 应为十。把这一行去掉再继续。

### 四个数字都对，才能确认你的计分程序和合同是同一回事

第一行应是 `11 0.5 10.0 86.0 8.6`，第二行是 `20 0.9 14.8 74.0 7.4`。如果你觉得纸上八百六十分怎么只剩八十六，留意纸上是十次合计，程序这里输出每单平均。比较两个不同大小的班次时，它们各有用途。想估整晚要付出的排班代价，不能漏掉这晚来了多少单。

`actual` 表示实际分钟，`plan` 表示预留分钟。两列相减，预留减实际为正的那部分叫空留，反过来为正的部分叫迟交。`np.maximum` 是逐格和零比，负的那边舍为零。为什么不直接累加带正负号的差？第二张单多留七十四、少留七十四，两者相消会让你以为每次都刚刚好。绝对值用来避免正负抵消，不对称损失则是再往前走一步，承认两种错误的代价不同。

`cover` 是覆盖率，本题指真实时长没有超过预留时长的比例。`mae` 是 Mean Absolute Error，平均绝对误差，单位仍是分钟。`fee` 是排班同学给出的那份一比九计分。`pin` 是平均分位数损失，也有人照着英文 Pinball Loss 称为弹球损失。你不必记住这个比喻，记住两边的斜率就够了。

假设要找九十分位数，`alpha=0.9`。每少留一分钟，分位数损失加零点九；每多留一分钟，加一减零点九，也就是零点一。把这条规则乘十，正好得到我们这次的一比九。因此四张单的 `fee` 都应该是 `pin` 的十倍。如果不是，先检查实际值和估计值有没有放反，随后检查是不是把目标分位数写成了零点一。对应接口说明见[分位数损失的参数与例子](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_pinball_loss.html)。

再给你一笔新合同，短缺每分钟四分，空留每分钟一分。找一个数，让它和剩下那部分的比正好是四比一，这个数是五分之四，也就是零点八。相同道理，如果短缺五分、空留两分，目标就变成七分之五。这个推导依赖每一分钟都按固定单价计算，且每张单可以分别计价。如果第一次迟交就要赔一整笔，或几张单会互相挤掉后面的安排，光改 `alpha` 不一定解决得了。

### 两种都叫九十分位，为什么有人报二十七点四

观察最后一行。左边可能打印一串很长的九，近似二十七点四，右边是二十。先别怀疑刚装的软件。第一种默认线性插值把十个已排序的值放在编号零到九的位置，取九乘零点九，得到八点一。八号格是二十，九号格是九十四，在它们之间往右走十分之一，就是二十加七点四。第二种 `inverted_cdf` 从累计比例反查第一个达到要求的位置，正是开场用的“至少九成且尽量小”的二十。

请把你刚才写的计分表拿过来。二十七点四同样落在那段损失不变的平路上，按时比例也是九成。若结算规定预留到整分钟，向上取整得到二十八，在本题仍然有九个准时，排班却比二十多占八分钟。团队对账时应记录样本范围、缺失处理、分位算法、是否加权及取整顺序。单独留下“取九十分位数”几个字，几个月后很难还原。可查 [NumPy 分位算法](https://numpy.org/doc/stable/reference/generated/numpy.quantile.html)，重点看 `method` 一栏。

## 第二站：从接单那一刻看世界

### 把一晚上的事画成三只钟

第一只钟在收到完整视频、元数据检查通过、准备接受排程时停下。此时你看得到视频时长、预先指定的转码规格、前面还有多少份任务，以及当班要交给哪类机器处理。第二只钟在转码结果已经交到内部验收目录时停下。第三只钟在耗时回执经过检查、可以拿来当训练答案时停下。现实中第三只钟可能慢上几小时甚至几天。

本题的目标从第一只钟算到第二只钟，包括排队和转码，不含上游上传与后续人工校对。第三只钟决定哪一天开始有资格拿这行记录教模型。如果你改用转码进程自身的运行时间，哪怕每一条日志记录都准确，也会把等待机器的时间漏掉，答不出老师何时能取到片子。

举一个带整点的例子。周一晚八点接收，八点十分开始处理，八点三十五完成，周三中午才有正式回执。转码执行二十五分钟，老师实际等了三十五分钟。周二交班时，系统也许能显示任务完成，却还不能以这张未复核的单据作为正式训练答案。只有当团队批准的证据真的到达，才能把“完成”变成可用于训练的标签。

如果后面回执写着“发生过一次重试”，拿这个字段来预测会不会更准确？很可能。但站在第一只钟的时刻，连第一次尝试都还没开始。程序能利用这种信息拿高分，你却无法把它交给当时的值班人。这就是目标泄漏的一种。即使用了处理流水线，也只会把这列未来信息稳定地送进去。今天我们要亲手让它发生一次。

### 准备一张可以完全重建的练习表

和之前的十张纸不同，接下来我们会自己制造一百二十天的节目。每天在同一时刻有六个制作小组提交一张任务单。把它们理解成六处可以独立接单的练习窗口。队列长度是各自接单前的快照，不是拿其他五张表排出来的顺序。我们没有在模拟一台真实机器如何同时处理六份工作，后面不能拿它测设备吞吐。

为了能从头重现，按天和小组固定编号。内部字段使用英文短名，别急着背。`day` 是从零开始的营业日，`desk` 是小组号，`job` 是这张任务的唯一标识。`clip` 是视频分钟数，`ahead` 是排在前面的任务数，`mode` 是目标画质，`pool` 是机器组。`ready` 是正式回执能进入训练的日期编号。`minutes` 是真实的接单到交付时长，`finish_log` 是完成后才有的一条记录。最后两列不允许当作接单时的已知条件。

在同一练习目录建立 `tickets.py`。前面学到的“把条件变成一行输入”在这里落到了四列。`INPUT` 只保留接单时打算使用的四项，其他列用于关联、训练答案、分割时段与查账。

```python
import numpy as np
import pandas as pd

INPUT = ["clip", "ahead", "mode", "pool"]

def make():
    rng = np.random.default_rng(206)
    rows = []
    for day in range(120):
        for desk in range(6):
            clip = int(rng.integers(8, 91))
            ahead = int(rng.integers(0, 6))
            mode = "fine" if rng.random() < 0.4 else "plain"
            pool = "west" if desk in (1, 4) else "east"
            factor = (0.45 if mode == "fine" else 0.22)
            factor *= 1.3 if pool == "west" else 1.0
            extra = 18 if rng.random() < 0.12 else 0
            minutes = int(np.ceil(2 + factor * clip + 3 * ahead
                                  + rng.uniform(0, 5) + extra))
            ready = day + (3 if extra else 1)
            rows.append({
                "job": f"d{day:03d}-{desk}", "day": day, "desk": desk,
                "clip": clip, "ahead": ahead, "mode": mode, "pool": pool,
                "minutes": minutes, "ready": ready, "finish_log": minutes * 60,
            })
    return pd.DataFrame(rows)

if __name__ == "__main__":
    data = make()
    print(data.shape, data["job"].nunique())
    print(data.head(3).to_string(index=False))
    print(data["ready"].sub(data["day"]).value_counts().sort_index())
```

执行 `python tickets.py`，第一行应看到七百二十行、十列、七百二十个不同的任务号。把前三行输出留在旁边，后面读漏答记录时还会回来取用。

### 请顺着第一行去读生成器，不要从头背语法

第一行 `d000-0` 表示第零天、零号小组。片长五十二分钟，排在它前面有五单，画质为精细档 `fine`，机器组是东侧 `east`。最终交付用了四十三分钟；到第一天这份回执才可取用。最后那格二千五百八十是四十三分钟换算成秒。先把它用纸盖上。如果今天是接单时刻，这一格根本还没有资格填值。

`default_rng(206)` 给随机数生成器设起点。在本次环境、相同的程序与调用顺序下就能重建这批纸条。`integers(8, 91)` 从八到九十里挑一个整数，右边的九十一不包含在内。`rng.random() < 0.4` 是用一次随机数决定是否落到精细画质，不是保证每五条必有两条。`plain` 指普通画质，`west` 只是另一批虚构机器，不能从地名推断真实机器速度。

我们给精细档较大的工作系数，再给西侧机器乘一点三。第一行暂不考虑额外任务，基础两分钟，加上五十二乘零点四五，再加上前面五单每单计三分钟，得到四十点四分钟。还会有不到五分钟的小扰动，最后向上取到整分钟，这就是 `np.ceil`。程序给出的四十三在预期范围里。若你把分和秒的换算提前做了一遍，这一行很容易偏出几十倍。

还有一小部分任务会多出十八分钟的工作，回执也会迟一些。用它模拟偶发复核或额外加工。它是在造数据时才知道的隐藏条件，不是接单现场可读的特征。课上我们知道答案怎么造，恰好可以反过来查模型到底学到了什么。真实业务没有老师递给你这个公式，必须通过后续观察去验证。

打印结果显示隔天能用的有六百五十条，三天后能用的有七十条。`sub` 让回执日减掉接单日，`value_counts` 分别数两种等待天数出现多少次，`sort_index` 让结果按等待天数排列。如果出现零天或负数，先停下来查你是否反过来做了减法，或者把完成时刻当作回执可用时刻。

### 先排一张不穿越时间的日程表

把第一天叫第零天只是为了让日号与程序相同。假设第六十天傍晚接新片之前封存一次训练副本，当天上午已经收到的正式回执可以使用。以前的任务按 `day < 60` 筛选，正式回执按 `ready <= 60` 筛选。前者排除今天的新任务，后者允许今天白天已经确认的旧任务。若你们实际在凌晨训练，回执中午才到，就不能沿用这个等号，要比较精确时间。

我们安排三轮练习。第一轮在第六十天封存，检查第六十到第六十九天接到的六十张单；第二轮在第七十天封存，检查接下来十天；第三轮在第八十天封存，检查第八十到第八十九天。等这些练习单的回执全部到齐，再决定选哪个方案。由于最慢要等三天，第八十九天的最后一张可能第九十二天才成熟。

最后一次独立考试从第九十六天开始，到第一百一十九天为止。第九十六天傍晚重新拟合一次选好的模型，之后不再根据考试成绩换参数。等到第一百二十二天的回执也齐了，才交最终成绩。第九十到九十五天不是凭空丢失，符合条件的部分可以进入最后一次训练，但它们不算之前三场练习的成绩。

新建 `calendar_lab.py`，不要取名为 `calendar.py`，它会挡住 Python 自带的同名模块。我们暂时把所有材料放在一张表里模拟历史回放，只允许训练助手从其中领出当时可以得到的一部分。下面返回的 `exam` 里虽然带着真实结果，但要一直把结果盖好，直到评分才用。

```python
from tickets import make

def split(data, at, days):
    earlier = data.loc[data["day"] < at]
    train = earlier.loc[earlier["ready"] <= at].copy()
    exam = data.loc[(data["day"] >= at) & (data["day"] < at + days)].copy()
    if not len(train) or len(exam) != days * 6:
        raise ValueError("missing days")
    if not data["job"].is_unique or set(train["job"]) & set(exam["job"]):
        raise ValueError("job overlap")
    if train["ready"].max() > at or train["day"].max() >= exam["day"].min():
        raise ValueError("future")
    return train, exam

if __name__ == "__main__":
    data = make()
    for start, duration in [(60, 10), (70, 10), (80, 10), (96, 24)]:
        a, b = split(data, start, duration)
        print(start, len(a), start * 6 - len(a), len(b), b["ready"].max())
```

执行 `python calendar_lab.py`。从左往右读：哪天封存、领走多少张训练单、有多少张旧单还没确认、考多少张、最晚哪天才能看完这批答案。

### 可用的回执少了四份，为什么不能先把这四份猜上

第一轮你会看到 `60 356 4 60 72`。过去六十天一共有三百六十张单，能拿来拟合的只有三百五十六张。谁被排除了？第六十天才能收到第三天回执的第五十七天任务仍在里面，最早也要第六十一天才回来的第五十八天慢单就要等一等。复查时可在循环里打印 `data.loc[(data["day"] < start) & (data["ready"] > start), ["job", "day", "ready"]]`，它只筛被挡在门外的旧单。

后面三行依次是 `70 417 3 60 80`、`80 480 0 60 92` 和 `96 576 0 144 122`。有两次恰好不缺回执，不代表过滤条件多余。只要第一轮那四张还没到，就不能从最后一次训练全部齐全反推每次都齐全。

这里有一个很值得讨论的代价。只取成熟的回执，最近两天留下来的往往偏快。因为我们的生成器刻意让多花十八分钟的任务晚两天才可用。规则没有把未来偷进来，却可能对最近几天形成选择偏差。你若特别看重最近几天，偏差还会更明显。一个可以比较的方案是只拿完整日期，把最近一两天的快单也先放一放。这样损失新鲜度，但不让同一天里只有快任务有发言权。是否划算，要拿后来的完整回执对比，不能拍脑袋。

`split` 里检查了整份输入的任务编号是否唯一，也检查了训练与验证有没有重叠。这里每天应有六个窗口，只核对总行数仍可能漏掉“第一天少一单，第二天多一单”的问题。我们在合成生成器里用固定的两层循环保证这一点；生产数据不能依赖这种好运。稍后要给它补一张逐日核验的考卷。

### 为什么不直接用现成的时间切分工具

scikit-learn 里有一个叫 `TimeSeriesSplit` 的工具，适合按排好的顺序让训练范围逐步增长，再用后面一段验证。若数据是一台设备间隔均匀的一分钟一条，预留几行空隙很好理解。本题一天有六张单，多张单的接单时间相同。留出两行和留出两天是两件事。再赶上一天跳过一个窗口、补来一张旧单，行号更不是时刻。

可以先把真正的营业日单独列出来，在日期这一级做切分，再回头取对应的行，最后还要根据各自回执的可用时刻过滤。另一种做法就是刚才的函数，直接把封存日写出来。选哪种方法并不重要，重要的是你能用一条记录证明它在那个时刻真的有资格出现在训练里。看看[按时间顺序分段的接口](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)，留意 `gap` 表示隔开的样本数量。

你还要注意另一种完全不同的问题：要求模型去一个从没接过单的新校区工作。把老校区按日期分开只能测已知范围内的时间变化，不能代表跨校区表现。若业务确实要拓展，应另外留出整组没有参与训练的校区，甚至同时留出新校区的未来时段。我们只有两类虚构机器，不把这次成绩宣传成任何地方都适用。

## 第三站：老师先请两位不会机器学习的同事上台

### 第一位每天都报一个数

如果你只看新模型报错多少分钟，你可能连它有没有帮忙都不知道。先定一个足够朴素、能从相同材料给出答案的做法。我们叫它基线，意思是至少要和它比较。第一位同事打开全部成熟回执，拿上一节规定的九十分位数，每条都报同样一个数。他不看画质，也不看前面还排了几个人。

第二位没有多学别的，只把片长分成三档。三十分钟及以下，三十以上到六十，六十以上。每档自己算历史九十分位数。若一档连二十条训练单也没有，就退回整体数字。二十是这道题自定的最少记录数，不是说凑满二十条就能准确估出所有尾部风险。请写下你的猜测：分档之后，哪一批任务可能减少空留？哪一批可能仍然经常迟交？

新建 `baseline.py`。`ceiling` 在这里指我们按排序取出的那条建议线，不是把数往上取整的函数。`band` 返回短、中、长三个档位的编号。`summarize` 每次都用前面核过的同一把尺子评分。

```python
import numpy as np
from tickets import make
from calendar_lab import split
from paper import grade

def ceiling(values):
    return float(np.quantile(values, 0.9, method="inverted_cdf"))

def band(clip):
    return np.searchsorted([30, 60], clip, side="left")

def basic(train, exam):
    common = ceiling(train["minutes"])
    limits = []
    for j in range(3):
        seen = train.loc[band(train["clip"]) == j, "minutes"]
        limits.append(ceiling(seen) if len(seen) >= 20 else common)
    return np.full(len(exam), common), np.array(limits)[band(exam["clip"])]

def summarize(tag, exam, plan):
    g = grade(exam["minutes"], plan)
    print(tag, g["n"], *(round(float(g[k]), 3)
                          for k in ["cover", "mae", "fee", "pin"]))

if __name__ == "__main__":
    print("levels", band([29, 30, 31, 60, 61]))
    train, exam = split(make(), 60, 10)
    flat, levels = basic(train, exam)
    print("minutes", flat[0], sorted(set(levels.tolist())))
    summarize("all", exam, flat)
    summarize("by length", exam, levels)
```

执行 `python baseline.py`，第一行应为 `[0 0 1 1 2]`。`searchsorted` 问的是，如果一串数已经排好，新的数字应插到哪一个位置。恰好和断点相等时，选左边插入，三十就属于零号档，六十属于一号档。

### 把表发下去：一位同学到底赢没赢

第一轮训练全报五十分钟。分档方案分别报三十一、四十二、五十九分钟。读 `sorted(set(levels.tolist()))` 时可别把这行当成“每档都考过”的证明，它只是把这批答案里出现过的数字去重再排序。两个档可能恰巧报同一个数，也可能某个档本轮根本没有样本。要检查各档覆盖，应该按实际输入档位逐一数记录。

整体方案六十单里准时五十三单，约百分之八十八点三，平均绝对误差十八点八一七，平均损失二十四点九五。分档后准时四十九单，约百分之八十一点七，平均绝对误差十二点九一七，平均损失约二十四点三八三。绝对误差明显缩小，损失略降，偏偏按时交付的单数少了四单。看见矛盾时请再读一遍计费规则。少交一分钟和少交四十分钟，在准时率里都只算一次迟到，计费却不同。

你现在有权问值班长一句：“九成是必须跨过去的红线，还是按一比九工作时希望达到的结果？”前者是一条约束，所有不够的方案都不能直接放行；后者是一种对代价的选择，还要观察在未知样本上实际做到多少。我们先和他约好：练习时用每单平均损失选出值得继续检查的候选；上线另查总覆盖、各机器组覆盖、长单迟到程度和预留总量。候选也可能一个都不能上。

### 把三个科目放在一张成绩单上

这里先给自己留一份验收约定。为了后面不看着答案改规则，最终回放中我们要求整体按时比例至少九成，东、西两组各自至少八成五，最严重一次缺口不得超过二十分钟，平均预留不得高于五十分钟。本题用未四舍五入的原始时长判断，派发前另算整分钟的版本。四条要求是虚构的教学约束，真业务必须把超时的损失、可支配的设备以及人工处理能力一起谈清楚。

为什么加最后一项？永远报两百分钟，也许成功率表格满是绿色，第二天的排课却已经没有空位。只看一列考核，算法就可能靠把问题转嫁给另一个部门拿到满分。先保留两个基线的原始成绩，后面每次换模型都要请他们回来同场考试。

## 第四站：请一棵树告诉我，它是怎样打听用时的

### 把你的预约单送进两个房间

想象一个刚入行的排班员，他只能问一句是非题。比如“片长是否不超过三十分钟？”回答是，去左屋；回答否，去右屋。每间屋里记录以往进过这间屋的真实用时，再把一个数交给下次进来的同学。问话的地方叫分裂节点，没有更多问题的屋子叫叶节点。不断用简单问题把任务送进更具体的屋子，这就是决策树。

现在给他四张很小的训练单。片长十、二十、五十、六十，对应用时五、七、二十、二十二。先不分屋，所有人都报平均十三点五。四个偏差是负八点五、负六点五、正六点五、正八点五。分别平方后合计二百二十九。把大的偏差放大，正负又不会互相抵消，这就是一种用来找切口的标准。

试试在二十和五十之间切。左屋用时五、七，报六，右屋二十、二十二，报二十一。四个偏差的平方合计只剩四。那在十和二十之间切呢？左屋只有一张，偏差是零；右屋七、二十、二十二，报四十九除以三，光最慢和最快之间的差就已经很大。继续算，三项偏差平方合计约一百三十二点六七。选择中间的切口更值得。

训练时从可用特征和可选切口里按定义找能改善目标的那一个。选好第一刀以后，下一刀在对应的小房间里接着找。它不等于在所有可能的整棵树中穷举出唯一最佳方案。若允许无限提问，可能把每张历史单独自放进一间屋，历史交得极漂亮，新来的同学却得不到可靠参照。

### 跑起来，看看机器把三十五分钟分到哪里

把下面内容保存为 `room.py`，运行 `python room.py`。我们先练一棵按平方误差划分的普通回归树，还没使用九成目标。`max_depth=1` 表示最多问一层问题。`random_state` 固定可控制的随机选择。输入套了两层方括号，因为每张训练单目前只有一个特征，仍然是一张四行一列的表。

```python
from sklearn.tree import DecisionTreeRegressor, export_text

x = [[10], [20], [50], [60]]
y = [5, 7, 20, 22]
tree = DecisionTreeRegressor(max_depth=1, random_state=27).fit(x, y)
print(export_text(tree, feature_names=["clip"]))
new = [[35], [36], [900]]
print("rooms", tree.apply(new))
print("forecast", tree.predict(new))
```

第一部分导出供人阅读的树，先找 `clip <= 35.00`，再看左右两个终点分别是六和二十一。第二部分是三个新任务进了哪间屋，最后一部分是它们拿到了多少分钟。三十五刚好进左屋；三十六进右屋；九百分钟那么长，竟然也只拿到了二十一分钟。

这道题让你看见两个边界。三十五是这四张训练单里中间两个片长的中点，并不代表现实机器过了三十五分钟会突然变慢。九百分钟已经远远超出训练经验，程序却仍能给一个普通数值。因为这棵树没有继续向右延长的直线，进入同一片叶子的任务就拿同一个答案。

换一项条件自己试试。把最后一个测试片长从九百改成九十，再改成六十一。结果还在右屋，无法据此说九十分钟的小课和九百分钟的长片需要一样长的工时。正确的处置是给输入范围设一条能看懂的边界，发现超出范围就转专门估算或人工核验。在课堂的批量程序里，我们会让这种单据触发拒绝，而不是把九百悄悄改成九十。

### 一个排班员总是漏看画质，那就再请人专门改偏差

第一棵树只会问片长，四个人各拿了六、六、二十一、二十一。实际分别是五、七、二十、二十二。用真实值减去暂定答案，得到负一、正一、负一、正一。叫下一位同学来时，先别让他重新预测原来的四个数，而是请他看哪些人拿多了、哪些人拿少了，给每人一张修正票。

如果恰好有一个已知条件能把四个偏差分开，比如第一、三条都是普通画质，第二、四条都是精细画质。下一位同学可以对普通画质的两张各减一，对精细画质各加一。这四个训练样本就全部答对了。若每次只接受一半修正，下一轮先得到五点五、六点五、二十点五、二十一点五。减小单次修正的幅度，就是学习率这个参数容易理解的一面。

把许多小树按顺序接到一个初始答案上，每一棵都根据当前还没解决好的部分继续改善，这类思路称为提升。梯度提升里的梯度可以先理解为“当前的答案往哪边改一点，损失会减小”。在平方误差这道简化题里，实际减预测能表示合适的调整方向和大小。换成前面的一比九规则就不能把这句话直接套过来。

### 少留一分钟和少留五十分钟，为什么第一张修正票写着同一个方向

假定现在少留一分钟，把预留再增加一点，损失就按每分钟零点九下降。即使现在少留五十分钟，小幅增加预留时也是按每分钟零点九下降。若已经多留，继续往上加就会按每分钟零点一增加损失。我们说的方向是当前位置附近的变化趋势，不是说迟交一分钟和五十分钟的总代价相同。

求九十分位数的梯度提升树会根据当前高估和低估的方向信息去找可以改善的一组样本，还要在得到的小区域内按对应损失求合适的修正量。这里的教学版本可以把叶子里的修正想成“看这间屋里真实值减当前预测所形成的那一串数，找相应分位的补偿”，再按学习率加到当前答案上。不能把每棵树都理解成重新报了一次原始分钟，也不能说所有被低估的任务最终一律增加零点九分钟。

真实接口叫 `GradientBoostingRegressor`，本课选 `loss="quantile"` 并设置 `alpha=0.9`。`loss` 决定按哪种标准改答案，`alpha` 定位希望学的分位点。若改成 `loss="squared_error"`，就算把 `alpha` 留在配置里，它也不能把平方误差变成第九十分位目标。接口可查[梯度提升回归器](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.GradientBoostingRegressor.html)。

## 第五站：一张只能在接单时填好的输入表

### 你来做入口值班员

片长应为八到九十之间的整分钟，前序任务数量应为零到五之间的整数。画质是普通或精细，机器组为东或西。这里把小数分钟挡在门外，是因为这批合成单已经在上游按统一规则转换成整分钟，不是因为视频不可能有三十点五分钟。你若遇到真实视频，先商量如何保留秒和小数，别在不知情时向下截断。

新建 `gate.py`。先把简单的输入检查和训练数据完整性检查分开。每次收到在线请求只需要输入检查，不要求它先带着自己的未来回执。整理历史训练卷时，还要确认每天的小组身份一一对应，不能拿总量相同来蒙混。

```python
import numpy as np
from pandas.api.types import is_integer_dtype
from tickets import INPUT, make

def features(frame):
    if not frame.columns.is_unique or list(frame.columns) != INPUT or frame.empty:
        raise ValueError("input columns")
    for col, low, high in [("clip", 8, 90), ("ahead", 0, 5)]:
        s = frame[col]
        if not is_integer_dtype(s) or s.isna().any() or not s.between(low, high).all():
            raise ValueError(col)
    for col, valid in [("mode", ["plain", "fine"]), ("pool", ["east", "west"])]:
        if not frame[col].isin(valid).all():
            raise ValueError(col)
    return frame

def history(frame):
    if not frame.columns.is_unique or not frame["job"].is_unique:
        raise ValueError("identity")
    expected = {(d, k) for d in range(120) for k in range(6)}
    if len(frame) != len(expected) or set(zip(frame.day, frame.desk)) != expected:
        raise ValueError("roster")
    for d, k, j in zip(frame.day, frame.desk, frame.job):
        if j != f"d{d:03d}-{k}":
            raise ValueError("identity")
    if not frame.ready.sub(frame.day).isin([1, 3]).all():
        raise ValueError("receipt")
    if frame.minutes.isna().any() or not np.isfinite(frame.minutes).all() or not frame.minutes.gt(0).all():
        raise ValueError("answer")
    features(frame[INPUT])
```

`frame` 是一张带列名的表。`columns.is_unique` 检查列名是不是各出现一次。`between` 是包括两端的范围检查；`isin` 看每格是不是约定清单内的成员。校验失败时抛出带字段名的错误，方便我们精确判断程序为什么不肯接单。

再把这段加到 `gate.py` 末尾，执行 `python gate.py`。每次只用副本改一项事实。最后重新核对原表，防止一次故障影响下一次判断。

```python
def rejected(fn, arg, reason):
    try:
        fn(arg)
    except ValueError as exc:
        if str(exc) != reason:
            raise
        print("refused", reason)
        return
    raise AssertionError("unexpected acceptance: " + reason)

if __name__ == "__main__":
    data = make()
    history(data)
    x = data[INPUT].iloc[:1].copy()
    rejected(features, x.assign(clip=900), "clip")
    rejected(features, x.assign(ahead=-1), "ahead")
    rejected(features, x.assign(pool="new"), "pool")
    rejected(features, x.assign(mode="FINE"), "mode")
    rejected(features, x.assign(finish_log=2580), "input columns")
    wrong = data.copy()
    wrong.loc[1, "day"] = 1
    rejected(history, wrong, "roster")
    wrong = data.copy()
    wrong.loc[5, "ready"] = 0
    rejected(history, wrong, "receipt")
    wrong = data.astype({"minutes": "Int64"})
    wrong.loc[0, "minutes"] = None
    rejected(history, wrong, "answer")
    history(data)
    print("ok", len(data))
```

正常情况下有八次拒绝，最后为 `ok 720`。如果有一项没有被拒绝，程序会给出 `unexpected acceptance`，意思是错误材料被放进来了。若程序说的是另一个原因，也不能算这一题通过。

最后一项把用时列换成允许缺值的整数列，再挖掉第一个答案。为什么要先用 `isna().any()` 查有没有缺失？可空列里的未知值参与比较，结果也可能是未知。`all()` 默认会略过它，其他行全部合格时，漏掉的一行竟不会阻止通过。后面的回单核对也采用先查空值、再查是否为有限数的顺序。

这里最值得保留的是第六项。我们把一号小组的第一张记录挪到第二天，总数仍是七百二十，任务编号仍然全都不同，但值班名单里已经有一个空位和一个重复位。把每天应到的六个小组全部写成一对一对的日号和组号，再与收到的组合作集合比较，立刻就能发现差异。这个检查不要求原表按日期排好。

也要看到检查没做到的事。若有人把两张片长都在合格范围内的单子互换了内容，入口很可能照样放行。若把机器批次的代号保留，实际设备换了另一代，字符串也还是原来的 `east`。检查格式和取值范围只是第一步，来源身份、正确的业务关联与版本仍需要额外证据。模型的输入要先做到诚实，模型才有机会给出可靠的估计。

### 把四列条件交给同一条处理流水线

你已经认识了片长和前序单数，它们本身是数字。两种画质和两类机器却是词。若给普通、精细、西区、东区分别随便排上一、二、三、四，一棵树就可能沿着随意安排的顺序切一刀。对机器组这种没有天然大小关系的类别，我们给每类单独开一只指示灯，属于这一类就写一，否则写零。这叫独热编码，英文是 One-Hot Encoding。

在这个例子里，两项数值原样通过，两组各两个指示灯，一共六格。用两盏灯表达东、西是不是浪费？确实可以在有明确前提的时候少留一格，不过这里两格更容易检查。若把一种已知类别删掉当默认基准，又把从没见过的机器也编码成全零，你就很难从改写后的结果分清它们。今天遇到未学过的类别直接报错，交人工查明来源。

编辑 `model_book.py`。我们把主动验证和编码职责分开：`features` 确保入场的是约定四列；`ColumnTransformer` 根据列名决定分别送到哪一站；`OneHotEncoder` 只在训练那部分学习究竟有哪些类别，遇到陌生类别明确报错；`Pipeline` 把这些步骤与最后的模型串起来。下节故障演练会故意绕开入场检查，本节先把正常路线跑通。

```python
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.pipeline import Pipeline
from tickets import make, INPUT
from calendar_lab import split
from gate import features, history
from baseline import summarize

def build(depth=2, trees=80, target="quantile"):
    prep = ColumnTransformer([
        ("num", "passthrough", ["clip", "ahead"]),
        ("tag", OneHotEncoder(handle_unknown="error", sparse_output=False),
         ["mode", "pool"]),
    ], remainder="drop")
    model = GradientBoostingRegressor(
        loss=target, alpha=0.9, n_estimators=trees,
        learning_rate=0.06, max_depth=depth, min_samples_leaf=10,
        random_state=71)
    return Pipeline([("prepare", prep), ("clock", model)])

def fit_plan(train, depth=2, trees=80, target="quantile"):
    x = features(train[INPUT])
    return build(depth, trees, target).fit(x, train["minutes"])

def forecast(machine, frame):
    return machine.predict(features(frame))

if __name__ == "__main__":
    data = make()
    history(data)
    train, exam = split(data, 60, 10)
    machine = fit_plan(train)
    prep = machine.named_steps["prepare"]
    first = exam[INPUT].iloc[:1]
    print(first.to_dict("records"))
    print(prep.get_feature_names_out())
    print(prep.transform(first))
    answer = forecast(machine, exam[INPUT])
    print(exam.job.iloc[0], round(answer[0], 3), exam.minutes.iloc[0])
    summarize("tree", exam, answer)
```

运行 `python model_book.py`。暂时盖住最后两行，先看第一张新预约单变成了哪几格。

第一张是二十七分钟，前面排了四份，精细画质，交给东区。`get_feature_names_out` 列出实际送给回归器的六格名称，两个下划线前面是我们给这一段改写步骤起的名字。`num__clip` 和 `num__ahead` 仍是片长与前序数量，接下来依次是精细、普通、东区、西区。本次得到 `[27, 4, 1, 0, 1, 0]`。下次如果类别换了名字或顺序，不要按记忆拿第三格当精细画质，请把名称和数值一起查。

`passthrough` 表示保留指定数值列，不在这里做缩放。`sparse_output=False` 让编码器直接输出易读的密集矩阵，适合本题这几格；如果把上百万个不同任务号都开成指示灯，一行里几乎全是零，仍然存下每一格就很浪费。更重要的是，新的任务号本来就没见过。单号适合查账，不适合在这里充当预测特征。

`remainder="drop"` 表示没有指派给变换器的列将被丢弃。我们的入场检查还要单独验证外部列名，原因是不能让上游把不该发送的资料先交到当前服务手里，再假装最后没用它就没问题。两个步骤各守一条边界。具体参数见[分列变换器](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html)与[独热编码器](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html)。

`fit_plan` 明确从历史训练表选出四列，真实分钟单独交给模型作答案。`forecast` 则要求外面已经整理好只含四列的预约单，不接收带答案的大表。`machine.named_steps` 可以按名字找回已经拟合好的中间步骤。要复查某一张单到底经过了怎样的改写，应该对这个现成的步骤调用 `transform`，不能在这一张上重新学习类别。

### 第一张就迟到，这个模型是不是彻底没用

再揭开刚才的最后两行。第一张模型建议约三十八点四八八分钟，实际用了四十八。就算排班向上取到三十九，也会少九分钟。请把这个错例抄下来。第一个例子恰好没猜准，会提醒我们始终用后面的整套考卷来判断。若把这一条偷偷删掉再对外发成绩，考卷就失去了原本的意义。

第一场六十张，模型检查下来按时比例只有八成，平均绝对误差约九点一九一，平均损失约二十三点二四三。相对按时长分档，平均损失又小了一点，覆盖反而再掉了一张。`alpha=0.9` 是训练时请它努力的方向，不是承诺每批六十张恰好有五十四张准时。接下来我们让所有方案参加三次考试，再按事先约定选。

## 第六站：三次考试可以讨论，最后一次必须封卷

### 先确定可以选什么，别等见到结果后临时增加选手

这里请来六个方案。前两位是整体和分档基线。第三位使用平方误差，作为估中间水平的对照。后三位分别使用一层四十棵树、两层八十棵树、三层一百二十棵树，都按九十分位目标学习。候选数量少，你可以对着成绩表一行一行核对。深度和棵数这次一起变，能比较方案，不能据此把变化单独归因到某一个参数。

`n_estimators` 是逐次补充多少棵树，`learning_rate` 相当于接受每轮修正的力度，`max_depth` 限制每棵树沿一条路径最多可以追问几次，`min_samples_leaf` 要求叶子里至少有多少训练样本。值太小，一张奇怪的纸条就可能享受一个专门房间；值太大，本来不同的长短节目也会被迫住在一起。增加棵数有可能改善拟合，也会增加训练和预测的工作量。

老师再加一个规则：每个方案都可以带一张固定的缓冲单，写零分钟、三分钟或六分钟。先拿相同的原始预估，再加缓冲。缓冲是排班政策，能调整空留与迟交，并没有让模型学会新的画质规律。这一共是十八个模型或规则与策略的组合。记住要把两个基线也给同样的机会，不能只允许新模型试三次。

我们用三轮合起来的一百八十张单比较。练习阶段保留两个名额：平均损失最小的一位，和通过那四条业务约束后平均损失最小的一位。若后一个名额空缺，就明确写“无合格者”。按平均损失、平均预留、方案名和缓冲分钟依次打破同分。独立考试只检查事先选好的两位和用来对照的原始基线，考试结果不能反过来决定哪一个版本才算原来选中的。

### 同一份成绩单上要留下原始预测

新建 `rounds.py`，以下两段依次放进这一个文件。第一段让每个方案在同一轮里获得自己的结果。注意为了公平，每一轮、每一个要学习的方案都会建立新的流水线，而不是把上一轮已经看过的模型继续往后传。`schedule` 是建议分钟，`truth` 是后来拿到的真实分钟，`start` 是这次预测所依据的封存日。

```python
import numpy as np
import pandas as pd
from tickets import INPUT, make
from gate import history
from calendar_lab import split
from baseline import basic
from model_book import fit_plan, forecast
from paper import grade

MODELS = {
    "average": (2, 80, "squared_error"),
    "small": (1, 40, "quantile"),
    "middle": (2, 80, "quantile"),
    "deep": (3, 120, "quantile"),
}

def candidates(data, start, days, include=None):
    train, exam = split(data, start, days)
    flat, lengths = basic(train, exam)
    forecasts = {"flat": flat, "bands": lengths}
    for tag, params in MODELS.items():
        if include is None or tag in include:
            model = fit_plan(train, *params)
            forecasts[tag] = forecast(model, exam[INPUT])
    out = []
    for tag, guess in forecasts.items():
        if include is None or tag in include:
            out.append(pd.DataFrame({
                "job": exam.job.to_numpy(), "pool": exam.pool.to_numpy(),
                "truth": exam.minutes.to_numpy(), "schedule": guess,
                "start": start, "tag": tag,
            }))
    return pd.concat(out, ignore_index=True)
```

这里把 `exam` 的列转成数组，是因为这些列来自同一份尚未重排的试卷，预测结果也按这张卷的行序返回。若换成另一个服务异步交回的记录，要靠任务号重新核对顺序。千万别因为今天能按位置拼起来，就把位置当成了编号。

第二段专管判分。`late` 只看迟交的分钟，`worst` 是最大缺口。机器组如果没有样本，这张卷不能替它背书，所以直接拒绝缺组的成绩单。判定用未经显示取整的值，输出时才保留三位小数。

```python
def score(rows, pad=0, whole=False):
    if not rows.job.is_unique or set(rows.pool) != {"east", "west"}:
        raise ValueError("check exam identity and groups")
    actual = rows.truth.to_numpy()
    plan = rows.schedule.to_numpy() + pad
    if whole:
        plan = np.ceil(plan)
    g = grade(actual, plan)
    ok = actual <= plan
    g["east"] = ok[rows.pool.to_numpy() == "east"].mean()
    g["west"] = ok[rows.pool.to_numpy() == "west"].mean()
    g["worst"] = np.maximum(actual - plan, 0).max()
    g["mean"] = plan.mean()
    g["admit"] = (g["cover"] >= 0.9 and min(g["east"], g["west"]) >= 0.85
                  and g["worst"] <= 20 and g["mean"] <= 50)
    return g

def rehearse(data):
    review = pd.concat([candidates(data, t, 10) for t in [60, 70, 80]],
                       ignore_index=True)
    results = []
    for tag, group in review.groupby("tag"):
        if len(group) != 180:
            raise ValueError("incomplete exam")
        for pad in [0, 3, 6]:
            results.append(dict(tag=tag, pad=pad, **score(group, pad)))
    return pd.DataFrame(results).sort_values(["fee", "mean", "tag", "pad"])

if __name__ == "__main__":
    data = make()
    history(data)
    table = rehearse(data)
    cols = ["tag", "pad", "fee", "mean", "cover", "east", "west", "worst", "admit"]
    print(table[cols].round(3).to_string(index=False))
```

执行 `python rounds.py`，应该看到十八行。第一行回答谁的平均损失最低；从上往下找到第一行最后一列为真的，才是同时满足四条约束的入围者。若整张表最后一列都是假，先把这个事实写下来，不要随便放宽一条门槛让作业好看。

### 我们遇到了一张并不讨喜的成绩单

本次运行最后一列十八次都是 `False`。损失最低的是 `middle` 加六分钟，平均损失约十八点五七一，平均预留约四十四点七四二分钟。它最坏的一次迟交约十三点三六一，没越过二十。可是整体覆盖只有约百分之八十七点二，东区九成，西区约百分之八十一点七。刚才想保的两道覆盖门槛，它都没守住。

不妨再看两个容易被选中的方案。第一，`small` 加六分钟，平均预留约四十九点八四，整体覆盖约百分之九十一点一，最差缺口约十三点三八五，似乎很不错。看西区，只有约百分之七十八点三。东区的样本数量是西区两倍，东区较高的覆盖把这件事遮住了。如果你负责西区值班，有权不同意用全局数字代替你这一组的交付体验。

第二，`flat` 加六分钟，整体覆盖约百分之九十三点三，西区刚好八成五，最严重的一次迟交十六分钟，看起来三个条件都满足。可它平均要占五十六点六六七分钟，超过我们承诺的五十分钟。它做到了多给时间，不能同时给回排程留出足够空间。说到这儿，考官要是追问“所以哪个上线”，你可以明确回答，当前这批没有通过全套约束的方案。

### 一百八十张单里，哪一场把分数拉了下去

接下来我们先不用最后的独立考卷。在现有三轮练习单上，给西区值班员一份能复核的明细。新建 `staff.py`，执行 `python staff.py`。这个程序还会替你回答一个问题：假如由最慢的那一小批导致最多迟交，仅看平均值能不能看出来？

```python
import pandas as pd
from rounds import make, candidates, score

data = make()
parts = [candidates(data, d, 10, {"middle"}) for d in [60, 70, 80]]
book = pd.concat(parts, ignore_index=True)
book["reserve"] = book.schedule + 6
book["late"] = (book.truth - book.reserve).clip(lower=0)
book["ok"] = book.late.eq(0)
by_shift = book.groupby(["start", "pool"]).agg(
    n=("job", "size"), ontime=("ok", "sum"),
    shortfall=("late", "sum"), worst=("late", "max"))
print(by_shift.round(2))
print(book.nlargest(3, "late")[["job", "pool", "truth", "reserve"]].round(2))
if len(book) != 180 or book.job.duplicated().any():
    raise AssertionError("check rows")
print("whole", score(book, 6, whole=True))
```

`clip(lower=0)` 在这里是把负的差改成零，表示我们只关心超出安排的分钟。不要和同名的片长列混在一起。`nlargest` 选出最大的几项。值班员要查的是那三张具体的预约单，所以保留了原始任务号，再转回来源看失败经过。

中间一轮东区四十单里三十九单按时，西区二十单里只有十四单按时。西区这轮的迟交合计约四十点三一分，另外两轮分别只有十点八六与八点九八分。把手指放在 `d076-4` 上，实际七十三，预留约五十九点六四。单是这一张就贡献了中间一轮西区短缺的将近三分之一。若能恢复到同样条件，先对这张单做一次完整追溯，再拿类似片长、画质、机器和排队条件但结果不同的几张作对照。

现在可以检查合成器的回执延迟了吗？作为事后复盘可以。去原表按编号找这张单，回执如果迟三天，说明造题时抽到了额外加工的那一支。作为预测条件仍然不行，接单时并不知道它以后要经历这件事。想把这个发现变成可用的改善，要看在接单前是否已有可获得的线索，比如素材检查结果；若检查本身也要时间，就得把花掉的时间算进总账。

最后一行向上取整后，整体准时比例是约八成八九，仍不足九成。西区从四十九张按时变成五十张，离六十张里面至少五十一张还差一张。取整甚至让损失稍降，却不能把不达标说成通过。把一张有效回执误关联给另一条记录，就有可能改变这个决定，所以要保留用于重算的逐单清单。

### 三次都考过西区，还有必要说样本太少吗

西区每一轮只有二十张单，一张从迟到改成按时，比例就抬高五个百分点。三个班合并之后，一张仍能改变约一点六七个百分点。若同一晚的多个任务受到同一台共享设备或同一套排班政策影响，六十张也未必等于六十次相互独立的观察。这份成绩应当带上分母、轮次和主要错例，不适合只写“预计以后表现为百分之八十一点六七”。

想给成绩附上波动范围，可以从保留整天关联的重抽样开始。把三十个考试日做成三十张卡，每张卡上都带当天所有六个任务。每次抽一张，抄下全部六行后把卡放回去，抽够三十次。这份新试卷可能有同一晚出现两次，也可能有某晚完全没有出现。重新算同一个方案在这份试卷上的成绩。重复许多次，就能观察成绩对这三十个夜班的组合有多敏感。

新建 `draw_days.py`，执行 `python draw_days.py`。它不修改模型，只用已经交回的成绩反复抽题。为了不写一千次循环，我们先按日压成三十行，再一次抽出一千份索引。`validate="one_to_one"` 要求每个编号在关联的两边都不重复。左连接以后还得检查有没有任何未匹配的日期。

```python
import numpy as np
import pandas as pd
from rounds import make, candidates

data = make()
book = pd.concat([candidates(data, d, 10, {"middle"}) for d in (60, 70, 80)])
book = book.merge(data[["job", "day"]], how="left", on="job",
                  validate="one_to_one")
if book.day.isna().any():
    raise ValueError("missing day")
book["ok"] = book.truth <= book.schedule + 6
west = book.loc[book.pool == "west"].groupby("day").ok.agg(["size", "sum"])
if len(west) != 30 or not west["size"].eq(2).all():
    raise ValueError("west roster")
rng = np.random.default_rng(72)
picks = rng.integers(0, len(west), size=(1000, len(west)))
rates = west["sum"].to_numpy()[picks].sum(axis=1) / 60
print("observed", west["sum"].sum(), "of", west["size"].sum())
print("range", np.quantile(rates, [0.05, 0.5, 0.95], method="inverted_cdf"))
print("passes", int((rates >= 0.85).sum()))
```

先试着读懂 `[picks]` 这一处。把三十天各自按时的西区单数按顺序排好，`picks` 中每个号码告诉你去取哪一天，取到的就可能是零、一或二。`axis=1` 要求横着把同一张试卷三十天的数字加起来。六十是每张重抽试卷都恰有三十天、每天西区都有两张单时的分母。若各天份数不同，必须把同时抽中的实际分母再相加。

本次观察到四十九比六十。重新组合的一千张卷里，按第五、第五十、第九十五百分位读取，约为百分之七十五、八十一点六七、八十八点三三。有二百九十五张达到西区八成五的要求。原来那个点估计在附近小幅变动，确实可能跨过决定线。

这不是说“真实上线有百分之二十九点五的概率成功”。我们只从已经看到的三十天里重复抽，没重训模型，没把新季节、新设备和跨天关联都模拟进去，而且这批卷还参与了方案筛选。如果连续几天受同一故障影响，按单日抽也会拆散这种联系。取连续多天一起抽、再另外留出新的真实月份，都是可以讨论的改进。重抽样提示你决策对样本有多敏感，它没给未来开保证书。

## 第七站：我把答案悄悄塞进表里，流水线拦不拦得住

### 三份考卷，只有一个地方不同

前两轮我们一直告诉你不要拿 `finish_log` 做输入。现在故意试一次。第一位按规矩做；第二位完全照搬历史回放，包括当时不可能有的完成记录；第三位用第二位训练好的东西，但接单现场没有这列数，只好填零。我们不会把这种填法当成解决方案，只用来复现一次离线很好、上线失效的错误。

为了让证据一眼看清，我们换一个可解释的模型。线性回归可以理解成给每列乘上一个系数，最后再加一个固定起点，希望通过这些数的组合让预测接近实际。列里如果藏着真实分钟乘六十，模型只要给它一个六十分之一的系数，就能答对所有题。我们不要求它必须在这次实验里恰好算出数学上完全精确的小数，只需要看看结果是不是接近这个值。

保存为 `leak.py`，执行 `python leak.py`。只使用第一场练习，最终考试的卷子仍然不用看。`make_pipeline` 是自动给步骤取名字的简便组合方式。为了不把“按不同目标优化”混进来，正确、错误两个方案都用同一种线性回归、同一轮拆分和同一个平均绝对误差。

```python
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.metrics import mean_absolute_error
from tickets import make
from calendar_lab import split

train, exam = split(make(), 60, 10)
for cheat in [False, True]:
    num = ["clip", "ahead"] + (["finish_log"] if cheat else [])
    cols = num + ["mode", "pool"]
    prep = ColumnTransformer([
        ("numbers", "passthrough", num),
        ("names", OneHotEncoder(drop="first", sparse_output=False),
         ["mode", "pool"])])
    machine = make_pipeline(prep, LinearRegression())
    machine.fit(train[cols], train.minutes)
    check = machine.predict(exam[cols])
    print("future", cheat, "mae", round(mean_absolute_error(exam.minutes, check), 5))
    if cheat:
        print("clock coefficient", round(machine[-1].coef_[2], 6))
        today = exam[cols].assign(finish_log=0)
        broken = machine.predict(today)
        print("fake online", round(mean_absolute_error(exam.minutes, broken), 5))
```

这里用 `drop="first"` 为每种分类变量留下一个基准类别，避免把常量起点和该组全部指示灯同时放进线性公式产生直接的重复关系。这个设置并没有开启忽略新类别。`machine[-1]` 取流水线最后一个对象，`coef_` 是拟合后得到的一排系数，第三格正好是我们故意加进去的那列。

运行结果应该看到，正常输入的平均绝对误差约五点七九六二三分钟。放入事后记录后，在显示的五位小数上误差变成零，系数约零点零一六六六七。再把这一列都填零，平均绝对误差反而约三十二点七一六六七分钟。模型非常认真地学会了从秒换回分钟，但并没有学会怎样预测尚未发生的事情。

还有一个会让人上当的比较。刚才正常线性回归的平均绝对误差五点八，比九十分位树第一轮的九点二还小，能否直接宣布前者更适合排班？不能。两种模型的目标不同，平均绝对误差偏爱靠近中间水平的结果。要拿到同样的练习范围，允许同样的缓冲政策，再用相同的损失、覆盖和时间预算比较。如果你现在决定加入新方案，记下决定时已经看过哪些数据，不许用最后一场考试结果去倒推一个“事先选好的”候选。

### 值班真正需要怎样修

先找到负责产出转码完成日志的系统，核对日志最早出现时间和我们的预测时间。确认这列是后来补齐的，就要停止它进入输入，不要拿一个近似数字替它蒙混过关。受污染的权重是在那列存在的情况下学出来的，删掉列名不重新训练不行；只把数填成零，也只是把离线满分变成线上无用。

回到 `model_book.py` 的四列入口重新训练，先复查转成的六格，再在原来三轮练习上复验。把 `gate.py` 中拒绝额外完成记录的试题留在下次改动都要跑的检查里。真实团队还要防止那列换个名字回来。为每列保存来源、可用时间、统计窗、单位和责任人，回放时只能拿当时看得到的快照。真正的修复不是从某一版逗号分隔文件里删掉一列，而是让过去和将来的接单路径使用同一份约定。

### 再放一个不需要答案的错误进去

主管说：“我们把片长从分钟换成秒了，名字没改。反正入口有检查。”你觉得七百二十张单会全部被拦住吗？本课最短八分钟，换成秒是四百八十，超过九十，这一批确实都能被挡住。但如果下一天接到一段一分钟的片头，上游发来六十，数字就落在合法区间里。检查范围不能证明单位。

反过来也危险。有人在接入时多除一次，把长片变成很小的数，新任务可能被拒绝，也可能恰好仍在范围。我们来做一个更贴近真实排障的例子：一个渠道报的是每段三十秒的段数，另一个渠道报的是分钟。四十个半分钟在真实世界只有二十分钟。两个值都在八到九十里面，入口完全有可能接受。

新建 `units.py`。按 `python units.py` 执行。我们故意选同一件事的两种表达，对错误输入和恢复后的输入都走同一套已训练好的程序。不要只看模型答了什么，先检查进入模型前片长到底是多少。

```python
import pandas as pd
from model_book import fit_plan, forecast, make, split

def normalize(count, unit):
    if type(count) is not int or count <= 0:
        raise ValueError("count")
    if unit == "minute":
        return count
    if unit == "half_minute" and count % 2 == 0:
        return count // 2
    raise ValueError("unsupported unit or fraction")

train, _ = split(make(), 60, 10)
machine = fit_plan(train)
form = pd.DataFrame([{"clip": 20, "ahead": 2, "mode": "fine", "pool": "west"}])
for name, number in [("normal", 20), ("mistake", 40),
                     ("fixed", normalize(40, "half_minute"))]:
    print(name, number, round(forecast(machine, form.assign(clip=number))[0], 4))
for count, unit in [(41, "half_minute"), (20, "unknown")]:
    try:
        normalize(count, unit)
    except ValueError as exc:
        print("refused", exc)
    else:
        raise AssertionError((count, unit))
```

这里只接受能准确还原成整分钟的半分钟段数。四十一段等于二十点五分钟，我们没有得到往上取还是往下取的授权，就让它明确退出。若真实合同允许小数分钟，需要连原来只收整数的校验一起调整，或由有权决定的上游按统一规则转换，不能在一个入口偷改。

正常二十分钟的输入得到约三十六点八零三三分钟。错把四十段当成四十分钟，建议约四十四点三三五九，恢复单位后又回到三十六点八零三三。模型没有报错，甚至三次都运行成功。你看见了这类故障的麻烦：它主要改变建议的内容，未必改变接口成功率。

这张对照单是在问“同一件事换个合法表达，结果应不应该相同”。再把前序任务数改成零、机器组改成东边，各自重复试验。若有一组错误输入和正确输入恰好走进相同的叶子，输出数字没变，仍应把转换前后的标准分钟数作为检查依据。我们想证明的是输入语义恢复，不是这一次模型碰巧没受影响。

## 第八站：交一张事先约好怎么评分的独立考卷

### 写一份简短的评审记录

现在可以开卷了。请先拿出一张空白纸，写下“目前不放行，继续观察中等深度、八十棵树、六分钟缓冲”。选择这个方案的理由是三场练习合计平均损失最低，不是它通过了全部要求。假设你后来在考卷里发现另一名同学有更好的办法，也要把它记成下一轮候选，不要重写这张纸。

我们的合成数据在一开始已经全部生成，技术上你当然随时能翻到最后一页。本节采用的是教学上的封卷做法：选型函数只接触前三场的训练和验证结果，没有拿最后一场的成绩调过参数。实际项目可以由独立评测方保管答案，发布候选和评测规则先登记，再揭开结果。反复拿同一批保留样本指导改进，它们其实就逐渐变成了开发用的练习卷。

建立 `final_round.py`。程序先核对本次环境能不能重现之前的候选。若拟合库、样本或版本变化导致胜者不同，先停下比较训练用哪份输入，不直接把别的方案名字换进去。我们也明确检查最后回执是否已经全部到了，防止拿一批偏快的样本做验收。

```python
from rounds import make, history, candidates, rehearse, score

def main(asof):
    data = make()
    history(data)
    development = rehearse(data)
    first = development.iloc[0]
    if (first.tag, first["pad"]) != ("middle", 6) or development.admit.any():
        raise ValueError("recheck the chosen plan")
    held = data.loc[data.day >= 96]
    if not held.ready.le(asof).all():
        raise ValueError("pending receipts")
    predictions = candidates(data, 96, 24, {"middle", "flat", "bands"})
    for name, block in predictions.groupby("tag"):
        if set(block.job) != set(held.job):
            raise ValueError("check exam jobs")
        pad = 6 if name == "middle" else 0
        for whole in [False, True]:
            g = score(block, pad, whole)
            print(name, whole, g["n"], bool(g["admit"]),
                  *(round(float(g[k]), 4)
                    for k in ["cover", "east", "west", "worst", "mean", "fee"]))

if __name__ == "__main__":
    main(122)
```

执行 `python final_round.py`。会有三对结果。每对的第一行不取整，第二行一律向上取整。前四列是方案、是否整分钟、考试单数和完整准入结论，后面依次为总体覆盖、东区覆盖、西区覆盖、最大缺口、平均预留和每单平均损失。

### 真实的课堂结果出乎意料，能否现在改口

原始分档方案的总体覆盖约为百分之九十二点三六，西区只有百分之八十一点二五，平均每单损失约二十一点四。原始整体方案总体约九成，西区同样只有百分之八十一点二五，最大缺口达到二十四分钟，平均预留五十一。两者都没有通过。它们的原始预约单本身都是整分钟，取整前后相同是预期结果。

中等方案加六分钟的原始输出这回在一百四十四单里按时交付一百三十八单，约百分之九十五点八三。东区九十六单里九十四单，西区四十八单里四十四单，最大缺口约十点三四四，平均预留约四十五点九二五。只按本次考卷上的四条门槛，程序给出的准入判断确实为真。要注意那一项在打印时排在第四列，后面还有具体数字。

取整后，按时的仍是一百三十八单，最大缺口降为十分钟，平均预留约四十六点三六一，每单损失反而从约十八点七零八增到十八点八八二。请你先解释，再翻回刚才纸上的一比九计费规则。预留向后移了几十秒，可能不足以让迟交任务变成按时，原本准时的许多任务却多留了一些空闲。这次没有改变多少人按时，确实改变了时间预算。

面试官问：“那你昨天说不放行，今天这张卷全过了，可以改成自动排班吗？”我会说，这一批考卷通过，可以据此建议继续做受控试用，但不能抹掉练习阶段西区的风险。考试只有二十四天，西区单量四十八，换掉四张按时单就会使覆盖降到四十比四十八，低于要求。还没有验证真实队列之间的干扰、生产输入变动、突发长片、模型服务故障或人工兜底。把“这份考试达标”和“可以接管排程”写到交班单的不同栏。

### 少等一天会怎样

在练习目录执行 `python -c "from final_round import main; main(121)"`。现在故意把核验日期提前一天，应该收到 `ValueError: pending receipts`。这是正常的拒绝，意思是还没等齐回执。再执行原来的 `python final_round.py`，确认用第一百二十二天可以重新出成绩。本次两个命令都只在内存中运行，不会改掉第一次的答案。

这道题有一个很好的面试追问。如果第一百二十二天仍有回执没到，自动等到第一百二十三天重试就足够了吗？先查有没有永久丢失、编号错乱、重复的回执，缺失是否集中在迟交单上。可以公布已经核实部分的分母与临时范围，但不能悄悄给丢失值补成按时。若历史条件根本无法还原，应明确写出缺口并安排补采，而不是让程序无限重试。

## 第九站：用一份手算的账，查出看板是在哪里把人骗过的

### 第一封值班邮件

下面换一组独立的人工材料，和上一站的合成成绩没有直接关系。新版在三个制作室逐步启用。周三下午，值班主管说：“总按时率上升了，组长却都说自己的任务更难准时交，模型到底有没有变好？”别急着看训练日志。请先把两个星期的原始分子和分母要回来，还要确定任务分类、回执成熟时间和是否排除了取消任务。

| 制作室 | 上周已按时 / 应核验 | 本周已按时 / 应核验 |
|---|---:|---:|
| 文稿课 | 19 / 20 | 90 / 100 |
| 实操课 | 32 / 40 | 30 / 40 |
| 多机位 | 60 / 100 | 11 / 20 |

先算总数。上周按时一百一十一单，总计一百六十；本周一百三十一单，总计也是一百六十。总覆盖从约百分之六十九点三八提高到约八十一点八八。但分开算，第一行从百分之九十五掉到九十，第二行从八十掉到七十五，第三行从六十掉到五十五。三个制作室都差了五个百分点。

老师现在把手放到“本周”那一列。你若让本周各组继续接上周那么多的任务，同时暂时假定各组按时率仍是本周的数，第一组二十单按时十八，第二组四十单按时三十，第三组一百单按时五十五。加起来是一百零三，除以一百六十，约百分之六十四点三八。按上周的任务配比，整体比上周低了五个百分点。真实总数上升，是因为更多任务转向了本来就容易按时的文稿课。

这不是证明新模型导致三个组变差。两周收到的内容、实际负载、机器和回执条件可能也变了。我们只是解释了总数和分组数字为什么能同时成立。下一步应拿同一组输入给两个版本各算一份建议，固定计分和数据可用条件，查它们对同类任务的预留有什么变化。还要问应用新建议后是否真的改变了任务执行顺序。只用后来真实发生的用时去给没执行过的另一套排班打分，未必能评估那套排班如果实际执行会出现什么结果。

### 第二封邮件：主管只看到平均误差

主管又发来两张纸。两套计划面对五笔实际用时全是三十分钟的任务。甲预留三十、三十、三十、三十、二十；乙预留三十二、三十二、三十二、三十二、三十二。算完后请在纸上写出两套计划的平均绝对误差、迟交几次、最大短缺和平均计费。

甲的偏差总和十，平均二，迟交一次，最差十，平均损失十八。乙的偏差总和也是十，平均也是二，没迟交，最大缺口零，平均损失二。同一个均值可以对应完全不同的代价。把这张纸递给只看模型平均误差的人，他就能理解为什么你还要汇报超时次数和最差缺口。

再加一个条件，今天的设备最多能为这五份任务预留一百五十分钟。甲合计一百四十，乙合计一百六十，乙又排不进去了。有人说那就把乙的每单都改成三十。这是看过结果才能轻松给出的方案。请把实际时长重新盖上，想清楚接单时究竟拿得到什么。如果手里只有模型预估和一个硬预算，你得先设定哪些单可以错峰，哪些需要人工确认，再讨论怎样排。

### 第三封邮件：任务根本没完成，怎样计算它的用时

再看一笔紧急订单。夜里八点接收，预留四十分钟，到九点还没结束。这时实际用时的下限已经是六十分钟。只要服务的定义没有改变，你就能知道它超过了预留，至少超了二十分钟。可你还不知道最终用时，若把它当成恰好六十分钟放入训练，就会系统性低估最慢的那一批。

只保留已经完成的任务也有问题。在九点那个截面，特别慢的单更容易被排除。因此要把“尚在执行”“已完成待回执”“无法取回结果”“已按约取消”单独记录。若任务只是因为观察时间到了还没结束，统计上常把这种只看到时间下限的资料叫右删失。这个“删”不要求你把记录删掉，而是提醒你最右端的确切结束时间暂时没看见。

本课的回归程序接收每行一个确定的真实用时，不能原样处理这种只知道下限的答案。可以等到规定的完整观察期后再归档，分别统计超时风险与已完成用时；长期存在大量未完成或失访记录时，另行评估能够处理删失数据的时间分析方法。先写清取消原因和结束定义，不要把异常取消强行归到按时完成。

## 第十站：模型一行都没改，换个递送顺序怎么就多出了七次迟交

### 开两扇窗，分别盯着题号和答案

请你扮演收卷老师。我让前排同学交上第一到第六十张卷，让批改员从最下面拿出来打分，再依次送到讲台。你把返回的第一个分数填到成绩册第一格，六十张一张不少，所有分数也都在合法范围里。学生会满意吗？第一名同学拿到的是第六十名同学的分数。更奇怪的是，教务处算出的全班平均分还完全正确。

我们的场景更危险。平均预留不变，但迟交分钟是同一张任务单的实际用时减去给**它**的预留。错发之后，短片拿了长片的时间，长片赶不上交付。现在请你画两列，左边写任务号，右边写分给它的分钟数。把右边从下往上念一遍，用这个顺序重新配对。先猜一次：全部反过来比正常差，是否意味着反过来时机器自己学坏了？

建一个 `handoff.py`，只用第六十天起的练习卷。程序让一个模型预测一次，后续实验都不再训练。我们要求每张单带上本次发卷的批号、任务号、单据修订号。真实业务里同一张单可能被顾客改两次，批号防止上次回信走错窗口，修订号防止把修改前的预留用到修改后。表中每个任务本批只发一次；多个修订并存时得另定唯一键和作废规则。

```python
import numpy as np
import pandas as pd
from rounds import make, candidates, score

def deliver(roster, replies):
    keys = ["batch", "job", "rev"]
    for frame in (roster, replies):
        if frame[keys].isna().any().any() or not frame.job.is_unique:
            raise ValueError("identity")
    matched = roster.merge(replies, on=keys, how="outer",
                           validate="one_to_one", indicator=True)
    if not matched["_merge"].eq("both").all():
        raise ValueError("unpaired")
    if matched.schedule.isna().any() or not np.isfinite(matched.schedule).all() or (matched.schedule < 0).any():
        raise ValueError("invalid time")
    return matched

if __name__ == "__main__":
    ref = candidates(make(), 60, 10, {"middle"})
    base = ref.assign(batch="A60", rev=1)
    roster = base[["batch", "job", "rev", "pool", "truth"]]
    replies = base[["batch", "job", "rev", "schedule"]].iloc[::-1].copy()
    wrong = roster.assign(schedule=replies.schedule.to_numpy())
    right = deliver(roster, replies)
    for sample in (base, wrong, right):
        g = score(sample, 6)
        print(sample.job.iloc[0], round(sample.schedule.iloc[0], 3),
              round(g["mean"], 3), round(g["cover"] * g["n"]),
              round(g["worst"], 3), round(g["fee"], 3))
    pd.testing.assert_series_equal(
        right.set_index("job").schedule.sort_index(),
        base.set_index("job").schedule.sort_index())
    previous = replies.copy()
    previous.loc[previous.index[0], "rev"] = 0
    blank = replies.astype({"schedule": "Float64"})
    blank.loc[blank.index[0], "schedule"] = pd.NA
    for example in [replies.iloc[1:], pd.concat([replies, replies.iloc[:1]]),
                    previous, replies.assign(batch="A59"),
                    replies.assign(schedule=np.inf), blank]:
        try:
            deliver(roster, example)
        except ValueError as ex:
            print("blocked", ex)
        else:
            raise AssertionError("should not deliver")
```

执行 `python handoff.py`。`iloc[::-1]` 只是按原来的倒序取出每行，题号和预留时间仍绑在一起。故意犯错的是 `to_numpy()` 这一处：拿走了预留时间，放弃了它和题号的联系。若你直接把带原行索引的一列赋回，表格库可能按索引自动对齐，反而重现不了这个错误。把这两个实验分开做，你会开始留意到底是哪一行丢了信息。

### 复盘小票上哪些数字足以定案

第一行是原始答案，第二行是错配，第三行是修复。第一单在加六分钟之前的预留值，从约三十八点四八八变成二十六点九六四，再回到三十八点四八八。后三列依次是按时单数、最严重的一次迟交和平均损失。平均预留三次均为四十四点三九五左右，按时数却是五十二、四十五、五十二。最大缺口从约九点二六八扩大到二十六点二二三，平均损失从约十八点八一四涨到三十七点九六八。平均值不报警，最严重的一单已经越过红线。

我们找到了足够证据吗？只凭这几个数字还不能确定所有任务都已送对。同一个预留值可能出现多次，两种不同配对也可能得到一样的损失。请跟着我拆开断言读：`set_index("job")` 把任务号变成每一项的名字，`sort_index()` 让双方按同一套名字排序，再逐项核对名字、类型和预测值。程序用的是表格库的数值比较规则，若要确认浮点值也逐位相同，可以再指定 `check_exact=True` 做严格比较。最终核对的是每一位同学的成绩，而非班级总分。

这里的 `merge` 像让两个登记员拿着名单一起点名。`on` 后的三个字段必须同时相符。选外连接 `outer` 保留只在一边出现的记录，`indicator` 多印一列来源，`both` 意味着两个人都念到了这一项。若改成只保留交集，漏交的最后一张卷会消失，剩下的记录看上去张张齐全。`one_to_one` 还让程序确认每一侧的组合键都不重复。我们先要求单侧任务号唯一，这是本实验更严格的发卷约定。

最后六次打印应该依次是未配对、身份重复、未配对、未配对、无效时间和无效时间。少一张、再发一张、拿旧修订、拿昨天的回单、拿无穷大的时间、少填一个小数用时都不许提交。它们是六种不同诱因，查日志时要把拒绝类别与批次、失败记录数对应起来。做完再次运行原文件，输出应相同。练习没有向外发过任何排班通知；真实服务需要在提交前再核对当前修订，同时确保重复交付不会再次占用机器。

再追一步：如果登记员自己忘记了最后一张，两份名单一样短，能发现吗？上面的函数不能。它只核对传入的名单与回执，连双方同时为空都不能当成一次有业务意义的通过。因此另存经过确认的原始发卷清单，事先登记预期任务集合，核对接收数、预期数、退回数和取消记录。若出题时本来就没有任务，应返回“无任务”，不给出百分之百覆盖。这个缺口由前面的 `history` 利用已知的合成花名册部分补上；千万不要在真实系统中假定永远每天六张单。

### 给刚入职的你一道值班选择题

你在十点半看到监控图：第一条是每分钟预测调用成功率，没有下跌；第二条是预留分钟的分布，与平时接近；第三条是用户投诉“明明小文件却要等到天亮”。同事建议马上用当天数据重新训练。请先问他一件事：如果把刚才错发的回执当训练材料，我们是在训练预测耗时的模型，还是在学习某次网络回信的顺序？

我的第一步是停掉受影响批次的自动落单，让系统继续登记请求。对已经写进排班表的记录单列清单，不能直接清空，因为有的机器已经开始工作。把出站时的任务版本、预测工作进程返回的对应关系和排班库实际写入的三元组放到一张经授权的对账单。若最早的差异在工作进程之前，查输入提取和单位；若预测结果也正确，入库时却交换了两张票，查合并和重试。查到号相同但版不同，优先看是否有延迟回包覆盖了新修订。

下一步只在隔离环境固定模型、输入和版本，分别让回包按顺序、倒序、少一份和重复一份。看错误是否只随回包次序出现。修复后放一小批只算不写的请求，比较每张任务的预测、已用容量和最终承诺。未开工的错单按经批准的修订流程更正；正在执行的单先核对实际进度，协调受影响的下一班，通知已经收到错误承诺的人。写入顺序修好不等于过去的通知已撤回。

### 这次排查里哪一步属于智能运维

只看模型误差，你得等到回执到齐才知道出错。配对不全、提交时修订过期、异常单位、同一批重复入库，都是立刻可以计算的信号。把这些计数和分母送到监控系统，日志只保留排查所需的经处理标识；调用追踪把入口、特征计算、推断、拼接、落单和通知串起来。等真实用时齐了，再按当时用了哪一版、是否降级、涉及哪组机器回填误差。这样第一次报警能告诉人“先别继续写”，第二轮证据才回答“究竟耽误了多少分钟”。

想把任务号直接当成图表上的一条系列吗？一天几十万张任务就会长出几十万条新线，而且每条只有很少几个点。面板用数量有限的拒绝原因、服务版本和区域分组，具体哪张任务出错通过受限记录查。监控也不能只画百分比：没有跑过校验的请求压根不会进拒绝数。至少并排画请求总量、实际校验量、通过量与落单量。遇到分母为零，先查流量是否正常、采集是否中断。

## 第十一站：把一本会算的练习册交给夜班

### 一秒钟能接多少单，从哪个数开始算

这里换成全国集中交卷的假设情景，暂时离开刚才每天六张单的小教室。数字只用于设计推演。高峰每秒一千张预约，一次可以成批交给同一份模型。在隔离环境假设每个工作进程按顺序处理，一次处理五十张，从取出一批已凑齐的任务到交出结果共七十五毫秒。每台机器只有一个这样的进程。有四台，要求坏掉一台后仍能顶过高峰。处理得过来吗？

请先写单位。七十五毫秒是零点零七五秒。一台每秒能处理约十三点三三个满批，每批五十张，相当于约六百六十七张。坏一台剩三台，理想上限每秒两千张。高峰一千张约占上限的一半。为什么我特别强调“满批”？如果每次只拿到五张且开销仍然七十五毫秒，相同三台每秒只能处理两百张，哪怕机器数量毫无变化，也会每秒多出八百张。小批的实际耗时未必相同，先量一张、五张、二十五张、五十张的曲线。不能用满批数据替一张张到来的顾客作保证。

现在约定从收到预约到给出建议只有一百五十毫秒。假设流量均匀，三台各自凑批，在一台上平均三毫秒来一张。第一张等到第五十张，要再等四十九个间隔，约一百四十七毫秒。即使没有排队，它再花七十五毫秒也已经超时。改成大家从一个入口取满批，相邻两张约一毫秒，第一张等待约四十九毫秒，加计算共一百二十四毫秒，留给校验、派发和回信的时间只有二十六毫秒。这还是均匀到达的理想情况，不能作为长尾延迟的承诺。

我会请同学设计一个开车规则：人数满了就走，没满也不能让第一位乘客等过约定时间。例如暂定最多等二十毫秒，先测每批实际能装多少张、等待最长的一批花了多久、下游落库有没有跟着变慢。若总预算扣掉排队与固定开销后已不足以推断，就拒绝新的即时承诺，按业务允许的方式转为稍后确认。不要在上游已经超时后无限积攒预测。一个有上限的队列加清晰的忙碌提示，往往比让用户不停刷新更稳妥。

### 四台都有副本，为什么发布时还是会一起退出

再算内存。假定一台机器给服务留出一千零二十四兆二进制字节，也就是一千零二十四个 `MiB`，每个是二的二十次方个字节。一个工作进程，解释器、库和基础数据占二百，模型占三百，忙时中间数组再占一百八十。旧进程独自运行共六百八十。为了不停机更新，在同一台上先起一个相同大小的新进程，即使新的还没处理业务，只额外算二百加三百，合起来也到了一千一百八十。

这里为便于手算假定没有共享，没有把操作系统其他开销算到这份预算里。共享的内存页有可能减少实际占用，序列化时的临时副本、展开的类别矩阵或内部线程池也可能增加峰值。请在冷启动、加载、预热、满载和旧任务排空的完整时间线上实测。只看稳定后的进程占用，容易错过十几秒的峰值。遇到内存不足导致进程退出，先查运行环境记录的退出原因和内存曲线，不能看见接口没响应就认定树太深。

一种替换办法是先把一台从接单名单里移走，确认在途任务已完成或可靠交接，再卸掉旧进程并启动新进程。新进程必须通过版本检查、几张有固定预期的样例和健康检查，才重新接单。一次动一台，旁边保留可以直接恢复的旧组合。刚才算过三台可以承受理想满批高峰；维护期间要是还坏一台只剩两台，就得另算真实批量和客户等待，必要时借临时机器或降低接单量。发布安排本身也占用了容灾余量。

### 一份模型，究竟要交多少样东西

假设夜班同事收到一个文件和一句话“把它换上”。他至少得知道文件由谁生成、对应哪次训练、接受哪些列和单位、返回什么数、是否已经含缓冲、用的什么运行环境、失败时怎样退回。我们让推断输出保留原始分位估计，是否再加六分钟、是否向上取整由策略版决定。少了这句，旧客户端和新服务都加一次，覆盖率也许更好看，机器却多空置了整整六分钟一单。

我会把训练脚本版本、数据快照标识和可用截止时间、特征合同、已拟合的整条流水线、运行依赖清单、排班策略和检查样例登记成一个可追溯的发布单元。两份文件恰好同名不说明内容相同。用摘要比对实际文件与受信发布记录，另验证来源、批准人和发布渠道。把摘要和文件同时放进任何人都能修改的共享目录，并不能证明来源。记录里不上传课程原片、学生姓名或带访问凭据的路径。

请阅读[官方模型保存与加载取舍](https://scikit-learn.org/stable/model_persistence.html)中关于基于 Python 对象序列化的提醒。保存对象不只是把一张数字表写入硬盘，用 `pickle` 或依赖它的格式恢复对象可能执行代码；不要为了判断陌生模型好坏而先加载它。需要这种格式时仅允许受信构建产物，限制推断身份的文件、网络和业务写入权限。若选择其他交换格式，也要先做算子支持、输入类型、输出偏差和资源限制验证。换格式不替你作安全担保。

版本升级时我会建另一套干净环境，按新环境重新构建或训练候选，保留原环境与原制品配套恢复。不要把“能打开文件”理解成跨版本支持。先过固定样例，再核对真实分布下经过授权的脱敏回放。差异特别小也要看任务是否刚好落在取整或准入边界。原来正好四十，新版变成四十点零零零零一，向上取整就会多占一分钟。允许数值误差与允许业务动作变化是两份协议。

## 面试答辩：如果明天就让你签排班表，你愿意签哪一栏

先把本章答案盖住，用纸画出六个格子：当时知道什么、想预留多久、有什么不用训练的办法、如何模拟未来、结果在哪里不稳定、上线后谁还能叫停。面试中你可以从任何一格开始，但要能走回相邻的格子。下面有些问题回到原课里的异常检测，考的是你能不能判断眼前究竟该做哪一类学习，而非把所有告警都交给一棵树。

### 第一轮：三十秒说清工作，再接受三分钟追问

**问题。** 你说用过 scikit-learn，具体做过哪件事？请先别说算法名字。

**三十秒示范。** 我在本地造了一批带时间的转码预约单，练习给夜班预留时间。少留一分钟的代价是多留一分钟的九倍，所以我比较的是迟交、空闲和区域覆盖。按真实能收到回执的日期练习三轮，没有方案全部过关。保留卷里最值得继续观察的方案能按时交一百三十八张，共一百四十四张。我愿意签这批离线结果，不会据此让程序直接改排班。

**面试官打断：你只会合成数据，有什么值得说？** 合成练习的长处是我知道每一列如何生成、哪些信息本不该出现，还能单独改变结果送达顺序。它能证明程序在一个设定好的问题里会不会乱用未来信息、会不会接收过期答案。它不能证明实际机器上的耗时规律，更不能告诉我真实用户愿意为迟交付多少钱。要补的是经过授权的历史截面、回执完整性和能代表高峰时段的现场评估。

**三分钟怎样展开？** 第一段讲决定和代价。在排班那一刻能看见片长、前面几份任务、画质和机器组，不能看见做完后才有的日志。先用历史统一报价和按片长分档两种简单规则，判断复杂方法到底多解决了什么。给机器看过去已经收齐回执的单子，要求它学出在相似条件下比较靠后的完工位置。模型报出的数字还要经过排班策略，分开记两者，才能判断究竟是谁留得多。

第二段讲检验。验证期把训练截止日往后移三次，每次只看后面十天。按天而非按单抽取观察波动，发现西区是风险点。模型加六分钟缓冲的方案平均损失最低，但是开发卷里的西区覆盖只有约百分之八十二，低于预设百分之八十五。单独封存的二十四天里，西区四十八单有四十四单按时。这给了进一步观察的理由，也说明仅凭一张报表不宜给稳定性下结论。

第三段讲你亲手制造的反例。我让预测回单倒过来返回，同样六十张单、同样平均预留，按时数从五十二掉到四十五。把批次、任务、修订三件事一起点名，修复后恢复到五十二。正式系统还要拿接收名单核对完整性，处理重试和已经写入的承诺。我先给出只读建议和人工放行入口，收齐真实结果后比较是否值得继续。若时间只够讲一个数字，就讲这个你能重跑的对照。

**怎么判断说好了？** 听众应该能复述你在什么时候作了什么决定，哪一个证据让你没有直接放行。若讲了三分钟，只留下“用了几个模型、准确率还不错”，就回到第一句去改。没有生产经历就明说演练，答得出局限比把练习包装成真实项目更经得起追问。

### 第二轮：估计器到底记住了什么

**问题。** 我把训练完成的对象换成同样参数的新对象，让它立刻去预测，结果为什么不一样？

**回答。** 写下树深和学习步幅，好比给两位老师各发一份相同的教学计划，还没给第二位看作业。构造对象时保存的是怎么学的设置；`fit` 才从训练表估出状态。这里的 `X` 每行是一项预约，每列是接单时条件，`y` 是与这一行对应的实际用时。编码器学过有哪些类别，提升模型学过起点和每棵修正树。一个没有拟合过的新对象缺少这些东西，通常会收到尚未拟合的错误，不能把它当一份空白但正确的排班表。

**追问：`transform`、`predict` 都把一张表变成另一组数，如何区分？** 前者转换表示，例如把画质和区域变成几个开关，后者把处理后的条件变成本题要用的分钟数。训练时先在训练行学习转换，再把转换结果交给最后一步；推断时复用已学状态，不应用新顾客更新编码表。统一的估计器接口让交叉验证能按不同候选重新建对象，用同一套方法切分、训练和比较。统一接口没有保证每个估计器都有所有方法，也没有保证默认的评分就是你的损失。

**追问：我在测试表上只做无监督的标准化，没有看答案，也算泄漏吗？** 若重新用测试批次的均值和波动决定换算尺度，你就让今天第一份请求借用了今晚才会出现的后续分布，还可能让训练和预测用上两个不同的刻度。训练时已决定的中心与尺度要复用。若业务原本就是收到整批后才能一起决定、允许使用整批信息，应明确定义任务边界，并按相同条件验证。关键是模拟作决定时真实可见的信息。

**再追问：全都放进流水线，还会出错吗？** 把完成日志提前并进输入、同一任务的多个版本分到训练和考试两边、拿最后一场反复挑参数，三者都可能发生在流水线外。把每一列标注为“从哪里来、何时生成、何时可查询、何时被更正”，再按真实时间复原。没有历史版本记录时，要么去掉该列，要么明确声明无法还原，不能靠当前数据库的一次查询证明旧时可见。

### 第三轮：你是要一个时间、一声警报，还是一张相似名单

**问题。** 业务说“帮我看看异常”，是不是先用无监督学习？

**回答。** 我会让他在三张纸上选一张。第一张填“这单留几分钟”，这是输出连续量的回归；第二张勾“按原定半小时能不能交”，若有可靠结果，可以按明确类别做监督分类；第三张圈“哪些请求不像过去，值得请人看”，缺少完整标签时可做异常排序。前两类能拿已知结果当老师，第三类往往先从输入结构找线索。若要把相近的事故分给同一小组阅读，还能做聚类，但一组相似并不代表它们有同一个根因。

**追问：同一张预约单，三种答案会冲突吗？** 一段很长的高清片按历史通常需要七十分钟。模型建议八十分钟；按三十分钟承诺会超时；它与其他长片又很相似，不一定是离群点。这三句都可以成立。反过来，一条来自新机器组的记录很少见，可能只花两分钟。它需要核对接入合同，不应仅因罕见就升级成重大事故。

**追问：想用均值聚类把工单分组，你怎么判断分得好不好？** 以 [K 均值聚类](https://scikit-learn.org/stable/modules/clustering.html#k-means)为例，给定组数后交替做两件事：把点分给较近的中心，再用各组成员的均值更新中心。若文件大小用字节、等待时间用秒，两者直接算距离，文件大小可能几乎决定全部分组。先了解业务上怎样才算相近，再选量纲、表示和权重。改变起点与样本日期看相似组合是否稳定，抽查同组是否真的能共用排查步骤。只看组内距离下降会偏爱更多组；每单自成一组距离很好看，值班员的阅读量却一点没少。

**再追问：为什么昨天第一组都是慢查询，今天第一组却成了网络错误？** 分组编号是这次训练给出的代号，不是永久业务标签。先按代表样本、中心特征与共同成员匹配两版，看是编号交换还是内容真变。如果自动派单直接绑定编号，哪怕聚类几乎没变也会派错。让业务规则引用经过复核的含义与版本，不拿原始组号充当稳定类别。

### 第四轮：没有多少真故障，为什么这片森林还能给东西排队

**问题。** 回到原课八行监控数据的例子。先认一次时间：如果原记录写的是东八区十点零五分，统一到协调世界时（UTC）后显示为 `02:05+00:00`，是同一瞬间，不要把它当成新增记录。没有哪个人提前圈出故障，孤立森林凭什么判断哪一行奇怪？

**回答。** 在纸上点十个点，九个靠得很近，一个远远落在右侧。闭眼在最大值和最小值之间画一条竖线，单独把右边那个留下来的机会很大。想让中间某个点也单独留在一间屋里，常常还得再分几次。孤立森林在不同抽样和随机切分下反复做这种分隔，综合一个点被隔离所需的路径长度。容易被单独分出来的样本值得先看。这解释了分数的直觉，并没有给它贴上“故障已确认”的标签。

**追问：原课里提到的两种分数和正负一究竟什么关系？** 请对照 [IsolationForest 接口说明](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.html)看方向。这个实现的 `score_samples` 值越低越异常，`decision_function` 在它的基础上减去拟合出的分界偏移。假设某行前者是负零点六二，偏移为负零点五零，相减得负零点一二，落在异常侧，`predict` 给负一。换成负零点四八，差为正零点零二，预测为正一。刚好等于零不在严格小于零的那侧。不同算法的分数要重新读定义，负零点一二也不是百分之十二的故障概率。

**追问：`contamination` 设成百分之五，今后每天必定有百分之五的告警吗？** 不会。显式比例用于根据训练样本分数确定分界，默认自动规则也不等于估出了你公司的真实事故率。分数并列、样本很少、后续分布变化都可能让实际标记比例偏离。保持相同训练样本和随机性，只改这个分界参数时，先比较原始分数与排序，再看有多少记录跨过了判定线。若值班人员只能审五十单，另设审核预算并跟踪预算外抽样，不要把“只能看五十单”说成“真实只有五十件异常”。

**追问：既然学不到真故障，怎样知道排序有用？** 留出不同班次的历史时段让值班员盲审，对比原规则和新排序在相同审核量内各发现多少件独立事件、提前了多久、误叫醒几次。同时抽看排名靠后的样本与没有成单的时段，否则只审核模型认定异常的对象，漏报几乎没有机会被发现。八行表只是帮你读懂接口，连一个班次的稳定性都证明不了。

### 第五轮：历史里有坏样本，还可以学“正常”吗

**问题。** 机房保留了半年指标，但中间有几次宕机，另有两周经过人工核验的稳定记录。你用哪一份？

**回答。** 先问是复查过去，还是监看未来。若目标是在杂糅的半年里找可疑点，是离群检测，得承认拟合材料混有异常。若想用相对可靠的正常基准检查新来的记录，是新颖性检测。后者可以从两周开始，但要查夜班、月结、大促和例行备份有没有覆盖。正常历史太窄，任何节日都可能被当作事故。两种任务不能因为都输出负一就用同一套验证。

**追问：局部离群因子为什么和前面的森林不一样？** 它把一个点周围的稠密程度和它近邻周围的情况比较。想象城中心人多、郊区人少，住在郊区的人彼此距离大，不代表每个人都住得异常偏僻。更可疑的是某个人离附近一群紧挨着的住户都很远。邻居数量定得太少容易受少数巧合影响，太多会把本应分开看的群体混到一起。距离还受单位影响，不能把毫秒和秒混在一列。

**再追问：为什么我的程序训练完找不到预测新行的方法？** 查 [离群与新颖性检测指南](https://scikit-learn.org/stable/modules/outlier_detection.html)和实际对象。`LocalOutlierFactor` 默认用于训练样本本身的离群识别，可用 `fit_predict`。要拿正常参考集去看以前没见过的新样本，应在建对象时明确 `novelty=True`，在参考集上拟合，再用相应接口看新数据。不要拿新颖性模式对训练集重新打分，期待与默认模式完全一样；邻域里谁能参与比较已经变了。

**再给你一条线索：一整排机器在同一分钟突然都变慢，局部比较却没有突出点。** 群体一起移动时，彼此仍然很像。我的补充检查是拿同一业务、同一时段的历史基线看整组移动，再看请求耗时、失败率和用户影响。若只有监控采集器换单位，业务侧证据可能并不支持真实退化。若依赖服务恰在同一分钟排队，下一步按调用链查共同依赖。检测器只负责提出值得核验的现象。

### 第六轮：准确率百分之九十九点九八，还能不能把系统撤掉

**问题。** 一万个时间窗里只有两个真的事故窗口。把每一行都报成正常，正确九千九百九十八行。你怎样说服只看准确率的人？

**回答。** 我会先问：昨天这两次事故，你愿意我哪一次都不通知吗？因为永远报正常，虽然准确率很高，真正事故被发现的比例为零。模型没发过告警，“发出去的告警中几次为真”没有分母，不能用一个好看的精确率替它辩护。评测软件若按约定填零，要同时列出分母为零和具体处理规则。

**面试官递来另一张表：现在报了十次，只有一次是真的。** 先确认每个窗口只有一个判断，正类就是事故。在这个假设下，十次中一真九假，还有一次真的没报，剩下九千九百八十九个正常窗口判断正确。精确率是一除以十，表示值班员接到十个通知有一个真的。召回率是一除以二，表示两个真事故窗口抓住一个。这时准确率变为百分之九十九点九，反而比从来不报低。别忘了把漏掉的那一次单独拿出来看影响。

**追问：漏一次损失一百，白叫一次损失二，换不换？** 只在这个玩具账本里，从来不报损失两百，第二种损失一百加十八，共一百一十八。它在这份账上便宜八十二。但如果九次误报都挤在两分钟内，把值班通道挤满，代价就不再是每次固定二。实际选阈值要在开发期列出一组可选点，对每个点同时核算成本、最大处理量和关键事故覆盖，然后在独立时段检验。

**追问：十次通知中有五次其实来自同一个故障。** 回到原始事件，约定同一服务、同一根因、间隔多久算一次、通知要在故障发生后多久内才算及时。按事件统计是否发现、第一次何时发现；按通知统计值班员被打扰了几次。一次事故连报五次可以只有一次有效发现和四次重复打扰。事件指标决定是否漏事，通知指标决定人能不能承受。不要在分子数事故，分母却数时间窗。

### 第七轮：你既然知道少留更贵，为什么不全按最长的留

**问题。** 你花这么多时间找分位数，直接给最长的九十四分钟不是也能拿到相同成本吗？

**回答。** 在开头那十张纸上确实如此。若我还没意识到这一点，说明我只记了一个公式，没把账算完。把预留从二十分钟提高一分钟，其余九张每张多一份空闲成本，最后一张少一份迟交分钟，省了九份，恰好抵消。一直移到九十四之前都保持平衡。超过九十四之后十张全在空等，每多留一分钟就多花十分。只看这一张练习纸的经验损失，最优答案有一整段。

**追问：既然同分，怎么选一个？** 先看还有什么约束。现在改变条件，假设这十张纸要放在同一天同一台机器上排，调度员只有五百分钟可排，十张各九十四需要九百四十分钟，单是在同一台机器上顺次执行就排不开。即使选二十也不能立即宣布可行，因为那张最长的单实际仍要九十四分钟，可能挤掉后面有固定开课时间的单子。预留总计、实际用时、结构性冲突、迟交最大值分别算。若同样损失下优先给下一班留空间，可以倾向较短的一端；若单次迟交不能超过二十分钟，就必须另加硬约束，事后核算时，那张九十四分钟的单至少要留七十四分钟才行。事先不知道谁最慢，若坚持给所有人同一个报价，就得至少留七十四乘十等于七百四十分钟，超出五百。这两项要求没有共同的统一报价。

**追问：条件分位数和你手里的十个数有什么关系？** 统一报价把所有预约混在一起找一个位置，条件分位数要在画质、片长等条件相近时问同一个问题。相似单不够，树就得让不同情况共用一些估计，未必保证每组都覆盖九成。学的是在给定条件下的一种位置，不是一个排程求解器。若把任务一股脑移入同一时间段会让系统争用，预测成立的工作条件也变了，需要模拟排队、试排并重新测量。

### 第八轮：昨天准，今天不准，要不要每天自动重训

**问题。** 输入分布变化是不是就说明模型坏了？

**回答。** 不一定。开学周突然多了很多长课，片长分布变了，模型在短片和长片上的估计都可能照旧有效。反过来，片长、画质和队列读数看起来一样，后台升级后相同作业多花二十分钟，这种变化光看输入就看不出来。要把入口变化、给定相似条件后的误差变化和最后业务损失分开监控。先排除单位换算、采集范围变化、回执迟到和混用两版策略。

**追问：既然真实答案要等三天，今晚能做什么？** 从已经知道的事实入手。检查收到的预约与承诺一一对应，输入缺失和新类别是否突增，预测值是否超出允许范围，队列中已经超出承诺的任务至少有多少。不能把仍在执行的单子当成按时。可以对异常机器组切回经验证的保守规则或人工审核，保留同一批次的新旧建议。对外明确已确认的影响下限和尚未收到的回执数量，约定何时更新。

**追问：我看这个库里有增量学习，能否每晚把最后一批数据喂进去？** 先查所选估计器及其前处理是否支持所需的更新方式。`partial_fit` 是有些对象提供的分批学习接口，不是所有模型都有。某些估计器的 `warm_start` 能在满足条件时沿用上次训练的状态，例如对这里的梯度提升模型增加新的树，不意味着旧树已经忘掉过时规律，也不保证等价于对滚动窗口从头拟合。一次调用普通 `fit` 通常又会重新学习。先列出希望保留多久的经验、迟到数据怎么补、标签更正后怎么撤销影响，再决定用分批学习还是重建整版。

**反问：上线后迟交变少，有没有可能是模型让数据本身变了？** 有。若调度员把最难的单转给专门设备，普通机器上的单自然变容易。若拒绝了长课，这些长课就没有实际完成用时。单看已接收任务，就会误把筛选效果当估计能力。要从最初到达的预约开始记接单、拒绝、转派、完成及原因；分开评估建议质量和调度策略。对于根本没有执行的另一套安排，不能编一个完成时间来作对照。

### 第九轮：服务还有三台，报警为什么还是红的

**问题。** 刚才算完每秒两千，为什么每秒一千也会排长队？

**回答。** 我先查那一千是什么。它可能是独立预约数，后端还收了重试、影子计算和重复调用；两千则是三台每次收满五十张、且只看计算阶段的理想数字。我要拿相同时间段的真实到达次数、批大小分布、等待分布、工作进程忙碌比例、超时重发、写入速度和最老任务年龄核对。机器空闲而批次迟迟凑不齐，优先调整等待策略；计算结束很快但数据库确认越来越慢，扩更多推断进程反而可能加重争用。

**追问：如果以每秒一千张涌入，三个进程暂时只能处理八百，故障持续两分钟，修好要多久？** 从空队列算，每秒新增二百张未处理，持续一百二十秒累积二万四千张。修复后若实测每秒能处理一千四百张，同时仍来一千张，每秒只能消化四百张旧单，至少还需六十秒。若只恢复到每秒一千，积压不会自行消失。这里假定没有取消、过期、重试和重复任务。真实恢复时先按业务检查哪些旧承诺仍有效，避免大批过时建议一起送到用户手里。

**追问：为了多跑一点，能否把所有并行参数都开满？** 一台机器上的服务进程、估计器内部并行任务和底层数学库的线程可能同时争用处理器。还要考虑参数是否真的用于当前这一步。增加并行数有时只会多占内存和增加调度开销。固定环境、数据、批量与流量，先测单进程，再一次只调一层，看吞吐、最慢一部分请求的耗时和内存峰值。把启动预热单列，否则首次加载时间会把结论带偏。

### 第十轮：模型包回退了，为什么工单还得开着

**问题。** 候选版本一上线，只有新接入的机器组频繁失败。上一版已恢复，值班长说现在可以关单。你怎么回答？

**回答。** 先按版本、机器组和时间列出总请求、拒绝、预测、写入、通知。若失败发生在类别检查之前，先看字段名和单位；若合同认可新机器组，但编码器没有见过它，查训练快照与发布时是否把配套转换器漏掉；若模型输出正确而策略二次加时，查调用双方的职责。旧版本也可能从来没有覆盖这个组。回退只说明换了版本，要拿新机器组的合法请求再试，确认得到业务允许的建议或明确的转交。

**追问：把未知类别一律忽略可以吗？** 编码器若配置为忽略，未见类别在对应的一组列上可能全是零。模型能继续算，不代表知道这台新机器的能力。若又省略了一列代表基准类别，光看这组编码还可能分不清未知和基准。只有业务允许、有足够验证并能监控未知比例时，才考虑受控降级。本实验故意在入口拒绝，让值班员看得见未覆盖范围。

**追问：自动化修复做到哪一步才合适？** 我可以自动比对版本、抽取经授权的最小证据、生成待核查清单、在不写业务数据的环境中重放，或按事先批准的策略限制新的错误承诺。已经向用户发送的安排、需要跨组迁移的正在运行作业、可能产生重复扣费的动作，另走有权限、有范围上限、可复核的处置流程。遇到操作超时先查询实际结果。关单时不仅附上一张绿色图，还要能解释故障时段每一批受影响工单去了哪里，哪些尚待补偿。

**最后的压力问：你哪一点没有做过？** 我只在本机用合成样本验证了计费、切分、拟合、错配及拦截。涉及多机排队的是在明确假设下算出来的，不是压测结果。要做生产验收，我还缺真实到达过程、并发争用、对外合同、值班权限、可验证的回退演练和完整回执。这样的回答留下了可继续讨论的计划，也保住了证据与推测的界线。

## 毕业考场：凌晨的备份窗口够不够用

### 第一张纸交给你，别急着去改程序

现在你值守的是文件备份服务。复制完成后还要校验数据能否读回，校验通过才算完成。一份任务的实际用时从获得机器开始算，包含复制和校验。五个夜晚各跑一份相同类型的任务，完整用时依次为十二、十八、二十一、二十四、四十分钟。现在少留一分钟损失四份，多留一分钟损失一份。主管要求统一报价，不许超过三十分钟。请你先写出建议，再看下文。

收到第二张纸：最慢的那晚在第二十五分钟时就被原监控记成了“传输结束”，完整的校验回执晚一天才归档。你在收齐传输日志后、最后一份校验结果到达前，要向主管报一版数字。你能说五次都顺利在三十分钟以内完成吗？能否把最后一份的二十五直接填入用时表？

收到第三张纸：今晚改为同一台机器顺次执行三份，零点开始，第一份最晚零点三十分交；第二份最早零点二十分启动、最晚一点整交；第三份最晚一点十五分交。没有并行能力，不计切换开销。先按二十四分钟的统一预留排一遍，再假设第一份真跑了四十分钟、第二和第三份各跑了二十四分钟。算出各自的实际开始、完成和违约分钟数。注意这里的违约是比固定交付时刻晚，未必等于比自己的预留多跑了多久。

### 对答案：先把钱、时间与证据拆开

少留四份、多留一份，目标位置是四除以五，也就是第八十分位。按把历史样本看成等权小票的办法，排好后第四张是二十四分钟。在二十四处，前三张多留十二、六、三分钟，第四张刚好，第五张少留十六分钟，代价是二十一加六十四，共八十五。选三十呢？前四张多留十八、十二、九、六，合计四十五，最后一张少留十分钟，代价四十，也是八十五。二十四到三十之间每往后挪一分钟都正好抵消。若只看这五张的损失和上限，选二十四给后续安排留出更多余地是合理的；它不是唯一同分项。

你若直接拿 `paper.py` 打分，仍在按九份赔付。请把计分逻辑另存为自己的备份练习，先换成四倍短缺，再把对应分位损失参数改为零点八。五张合计八十五，平均应是十七；相应的平均分位损失是三点四。还想训练时，训练目标、对照组、考卷和答辩里的代价也要一起改。只改最后一张报表，不会自动让模型学会新要求。

第二张纸缺的是交付凭据。前四份都在三十分钟以内，还未核实的第五份只知道传输完成，校验结果未知。此时可说完整回执四份、四份按时，按全部五份计最终按时比例可能在八成到十成之间。等完整回执来后才确认是四十分钟，最后比例八成。若将传输结束当成备份完成，最慢一份会被少算十五分钟；更糟糕的是校验如果失败，根本不能宣称备份可恢复。

第三张纸先按二十四分钟试排。计划分别是零点到零点二十四、零点二十四到零点四十八、零点四十八到一点十二。都满足固定时刻，第三份只剩三分钟余地。若选同分的三十分钟，最后一份排到一点三十，光看计划就晚了十五分钟。于是单个任务同分，在这个班次里却不再等价。

实际第一份零点四十分结束，晚十分钟。第二份接着做，到一点零四分，晚四分钟。第三份一点零四分才开始，到一点二十八分，晚十三分钟。三份相对合同共晚二十七分钟，而按各自用时与二十四分钟之差统计，只有第一份少留十六分钟。第二、三份自身用时毫无偏差，依然违约。请把这两行结果一起交给主管，这就是为什么我们不能拿每单独立计分的结果替代整夜排程验收。

### 交卷之前请换个同学来挑错

让同学把第二份最早启动改成零点三十五分，仍按二十四分钟预留试排。第一份按计划结束后要空等十一分钟，第二份到零点五十九分，第三份到一点二十三分，晚八分钟。第一份多用的十六分钟若有一部分落在空等里，对最后一份的影响也会不同。请再拿四十分钟的实际第一份试算，后两份的实际完成时刻并不改变。能够解释这十一分钟空档，才算理解“上一单多跑多久”和“下一单晚交多久”不是同一个量。

自评时给自己五次机会，每次只接受一种证据。一次是能手算两个同分方案，一次是能识别尚未到达的回执，一次是重建计划与实际两条时间线，一次是拿出程序拒绝错误材料的原始输出，最后一次是说清哪种承诺还需生产验证。第一项答错回到第一站，第二项答错回第二站，第三项答错重新画三根时间轴，第四项漏掉就重做第五和第十站，最后一项说不清则找同学扮演值班长再追问一次。靠背诵“使用分位回归”不能替代任何一项。

### 收好一份可以交给别人复跑的学习记录

在自己的 GitHub 练习仓库里放一份简短的复跑说明、环境版本、合成器、计分与校验脚本、三轮练习和封卷输出。把倒序错发的证据与修复后的逐单断言放在一起，另附一张你亲手算出的备份排程表。标明哪张是程序输出、哪张是推演、哪张题在当时还没有答案。不要提交虚拟环境、缓存、真实备份目录、模型来源凭据或单位日志。

交接检验很简单：请另一位同学在空目录只依靠你的说明运行，故意在第一百二十一天评分，解释拒绝原因，再把倒序错配的那个错误复现出来。最后让他把备份损失改回九份，看看你写的哪条检查会失败。若没有一条能发现，补上二十四分钟预留时平均成本应为十七的断言。结束后关闭实验终端和编辑器里占用环境的进程，保留自己的脚本和复盘材料。只在确认路径属于本次练习后，按需清理本次独立建立的虚拟环境。这里没有常驻服务、定时任务或需要到生产侧撤回的变更。
