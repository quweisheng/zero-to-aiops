## 实战工作坊：两件包裹走过同样四站，为什么只有一条扫描记录要复核

### 老师先请你当几分钟值班员

这座虚构的分拣中心没有摄像头数据可用。每件练习包裹装上输送带后，各站会写一条短消息。值班同事把两件包裹各自走过的站点按设备给的次序抄在纸上，问你哪条值得追。

```text
甲   IN  READ  MASS  OUT
乙   IN  MASS  READ  OUT
```

先挡住下面的答案。`IN` 是进入分拣段，`READ` 是读到条码，`MASS` 是记录称重结果，`OUT` 是离开分拣段。课上规定，称重结果要挂到刚读到的条码上。没有读码记录就先出现了称重记录，可能发生了什么？是秤坏了，还是消息没按原顺序到？凭这四个词能决定停掉整条线吗？

甲符合预期，乙值得复核。你现在知道的是**乙的记录与约定顺序不一致**。可能是读码消息晚到，可能是同一条消息重放，也可能是两件包裹被拼到了一条路径里。仅凭这行文字，连真实设备动作是否反过来都不能确定。这个实验要交付的是复核线索，既不控制设备，也不自动改写订单，更不替工作人员决定包裹去了哪里。

小林提议：“每分钟数一下每种消息出现几次，不就能找异常吗？”请你把上面的甲乙分别写成四个计数。两行都是一、一、一、一。假如后面那位同事只能看这四格，不论他背了多少本教材，都没法对完全相同的输入稳定给出两个不同的答案。新手最容易把这个问题当作“模型不够聪明”。实际上，是我们交给他的纸条已经丢了证据。

### 一句话看懂这堂课

TensorFlow 在这里做两件相连的事：把长短不一的文字记录变成保留局部顺序的数字，再让一套可保存、可复查的计算在新进程里重做判断。先学会亲手把一条记录变成数字，再解释机器从哪些数字中学到了什么。不会求导也能从第一张纸条开始。

实话要说在前头。只判断这两站的先后，写条明确规则就够了。我们特意选择有确定答案的小问题，是为了让你能独立判卷，把“代码没有报错”“与答案相符”“比现有规则更值得用”分成三件事。如果最后发现模型没有赢过规则，敢在验收单上写“保留规则”，是这次练习的好结果。

下面所有文字都是我们自己编的测试记录。后面说的“真值”指按课堂约定给出的标准答案，不是仓库员工确认过的真实事故。把这条路径迁到智能运维里，可以把四个动作换成任务接收、登记、写结果、结束。被打乱的顺序同样可能来自采集、排序、处理或关联。那时要靠请求链路、变更记录和源端序号继续找原因。

### 多一站以后，先把老师的判卷规则写清楚

允许一条名为 `HOLD` 的消息，意思是短暂停留。读码和称重这对动作之前、之后各允许停留一次，也可以各自不停；两动作中间不允许插入停留。整行只能有一对核心动作，头尾仍是进入和离开。先按这个小约定做题，别把它当成真实物流业通用流程。

| 交过来的记录 | 应走哪条路 | 为什么 |
| --- | --- | --- |
| `IN READ MASS OUT` | 常规，编号零 | 读码在先，两个动作靠在一起 |
| `IN HOLD MASS READ OUT` | 复核，编号一 | 前面停过一次并不改变先后 |
| `IN HOLD READ MASS HOLD OUT` | 常规，编号零 | 两侧都可以停一次 |
| `IN READ HOLD MASS OUT` | 不评分 | 停留插进核心动作之间，超出这版约定 |
| `IN READ NEW OUT` | 不评分 | `NEW` 不是登记过的词，先查消息版本 |
| 空白 | 不评分 | 没有足够证据，不能用常规代替 |

注意后面三行。如果你把“看不懂”也标成一，突然来了一个新站点，整批正常业务都可能被算成流程异常；若标成零，监控曲线会在采集坏掉那天突然好看。我们会留一个单独的状态给它们，让数据治理和值班复核各看自己应该接的单。

第一道练习：不写程序，列出所有满足格式的记录。提示，前侧停不停有两种可能，后侧也有两种，再考虑核心动作的两种次序。合计八条，常规和复核各四条。先在纸上把两侧都停的两条折起来，剩下六条给模型练习。折起来的两条用于查“前后各见过一次，合起来还会吗”。因为设计者早知道全部规则，这叫组合检验，不叫未见过的真实业务测试。

### 先认识工作台上的四样东西

一条记录先用一整个字符串存，双引号里的空格也是内容。把多条记录放进方括号，用逗号分开，就成了 Python 的列表。一对引号中间空着代表一条空记录；一对方括号中间空着则代表根本没交记录。两者会触发不同检查。`print` 负责把中间量印出来，`assert` 则是判卷人：后面的条件不成立就停。运行时不要加会关闭这类检查的 `-O` 优化开关，生产入参校验也不能只靠这种断言。

`Tensor`，中文叫张量，在这里可以先理解为每格类型一致、各个方向有明确长度的数据。`tf` 是我们给 TensorFlow 取的短名字。`tf.string` 表示格子里存的是字节串，可以装文字，而不是已经算好的数。`tf.constant` 把普通列表装成内容固定的张量。`shape` 是它的形状：三条记录放成一列清单是 `[3]`，每条记录里面有几个空格并不会让它多出一维。

单次送进来的一组记录叫批次。处理一组通常可以分摊启动计算的开销；但组多大要看内存和等待时间。最后一个词是进程。每次按本课命令启动一次 Python，都像换一位刚进门的值班员，上一位脑中记住的数字不会跟着过来。你需要留到下一个实验的，是本课的小程序文件和明确保存的制品。

可以照着这条路线查官方资料，不用在第一天读完所有页面。想知道每条记录如何保留边界，先看[不等长张量的行分隔表示](https://www.tensorflow.org/guide/ragged_tensor)；给站名编号时翻到 [StringLookup 的保留位置和词表](https://keras.io/api/layers/preprocessing_layers/categorical/string_lookup/)；当改了设置却没生效时看[函数的追踪和执行](https://www.tensorflow.org/guide/function)；最后让新进程认出入口，查 [SavedModel 的调用签名](https://www.tensorflow.org/guide/saved_model)。在线文档可能指向更新发布版，本课把包版本和实际输出单列，不能只根据页面最上方的版本号推断自己的机器。

## 基础实验：让一条空记录在名单上保留自己的位置

### 在一个干净的文件夹里开工

选一个自己的、可写的短路径，在其中新建一个从未用过的文件夹，譬如 `scan-class`。用编辑器打开这个文件夹，打开 PowerShell 并用 `Get-Location` 确认它显示的是刚才的位置。以下所有小程序都保存在这里，用 UTF-8 文本编码，确认文件名没有多出来的 `.txt` 后缀。不要叫 `tensorflow.py` 或 `keras.py`，否则程序可能先找到你的同名文件。

下面以六十四位 Windows、Python 三点十二、普通中央处理器为例。先看 `py -0p`，缺这版解释器就先按本章环境说明准备，或者明确用已安装且受支持的解释器完整路径替换 `py -3.12`。这与前面使用三点十三的练习是两个独立目录，选三点十二是为了给出另一组复核过的环境。[此版发布文件](https://pypi.org/project/tensorflow/2.21.0/)中可以查到对应的 Windows 安装包，文件名中的 `cp312` 对应这版标准 Python，`win_amd64` 表示适用的系统与处理器架构，不要求某个特定品牌的处理器。

```powershell
py -3.12 -m venv .venv
if ($LASTEXITCODE -ne 0) { throw '没有建好本课环境' }
.\.venv\Scripts\python.exe -m pip install --only-binary=:all: tensorflow==2.21.0
if ($LASTEXITCODE -ne 0) { throw '安装没有完成' }
.\.venv\Scripts\python.exe -m pip check
if ($LASTEXITCODE -ne 0) { throw '依赖声明有冲突' }
```

第一步给本目录建一套独立的包环境，第二步只用这套环境的包管理器安装指定版本，要求使用现成的二进制发行包，第三步检查依赖声明能不能彼此满足。每步单独执行，看到停止提示就先解决，别沿用上次别的窗口里的成功结果。主包下载就有数百兆，预留解压和依赖空间。需要按单位规定走批准的软件源和网络，不要关闭证书检查去绕过下载错误。

安装成功不表示动态库能加载。把下面整段保存成 `studio.py`。它既是第一支探针，也是后面小程序共用的开场白。

```python
import os
import sys
from pathlib import Path

os.environ["KERAS_HOME"] = str(Path.cwd() / ".class-keras")
os.environ["KERAS_BACKEND"] = "tensorflow"
os.environ["TF_NUM_INTRAOP_THREADS"] = "1"
os.environ["TF_NUM_INTEROP_THREADS"] = "1"

import tensorflow as tf

if __name__ == "__main__":
    print(sys.version.split()[0], tf.__version__, tf.keras.__version__)
    print("CPU", len(tf.config.list_physical_devices("CPU")))
    lines = tf.constant(["IN READ MASS OUT", "", "IN HOLD MASS READ OUT"])
    rows = tf.strings.split(lines)
    print("shape", lines.shape, rows.shape)
    print("words", rows.flat_values.numpy().tolist())
    print("edges", rows.row_splits.numpy().tolist())
    print("lengths", rows.row_lengths().numpy().tolist())
    assert rows.row_splits.numpy().tolist() == [0, 4, 4, 9]
    assert rows.row_lengths().numpy().tolist() == [4, 0, 5]
```

```powershell
.\.venv\Scripts\python.exe -B -X utf8 studio.py
```

此后每次说“运行某文件”，都把最后的文件名换成所指文件，保留这条命令的前半段。`-B` 让本次运行不写 Python 字节码缓存，`-X utf8` 让解释器使用统一文本编码。每次看到报错或 `$LASTEXITCODE` 不为零先停。以后别的文件会用 `from studio import tf` 导入同一个名字；这时只会做上面的环境准备和导入，不会再执行 `if` 下面这场点名。

### 翻过来核对名单，不只看最后一行

我这里的版本行读作 `3.12.16 2.21.0 3.16.0`，依次是 Python、TensorFlow、Keras；`CPU 1` 表示发现一个可见的中央处理器设备，不表示只有一个计算核心。开头把 Keras 的配置目录放在本课目录，把它的计算后端指定为 TensorFlow，再给算子内部和算子之间的线程并行度各设一。这是为了让小实验少占资源，不是限制整个进程永远只有一个线程，更不是给生产服务器的调优建议。

我看到的形状是 `(3,) (3, None)`。最初三个格子里各放一行字，拆完还是三行，只是各行能装不同数量的词。`None` 在这里不是缺失值，而是说第二个方向没有统一的固定长度。`tf.strings.split` 不给分隔符时，这组普通空格按连续空白切开，首尾空格不算站点。若给了明确的分隔符，相邻两个分隔符之间可能留下空字符串，详见[字符串拆分示例](https://www.tensorflow.org/api_docs/python/tf/strings/split)。不要在不了解采集协议时随手换参数。

`RaggedTensor` 常译为不规则张量。本例可以拿一条长纸带和几个书签来理解。`flat_values` 是一整条纸带，九个词，印出来前面的 `b` 表示它们是字节串。`row_splits` 是书签，本次为零、四、四、九。每条记录从一枚书签开始，停在下一枚书签之前，位置从零数。第一条取零到三；第二条从四开始，又必须在四之前停，正好什么都不取；第三条取四到八。`row_lengths()` 是用相邻书签相减，得到四、零、五。`numpy()` 在这里把即时执行的结果交给 Python 一侧查看，`tolist()` 再转成普通列表，方便和手算比较。

如果把空行扔掉，虽然九个词一个不少，第三件就会冒充第二件。生产里往往是第二件的真实标签被拿去给第三件打分，这种错并不一定触发程序异常。现在换个输入试着口算：三行变成空、四个词、空。书签应为零、零、四、四。第一枚必须是零，相邻书签可以相等不能倒退，最后一枚要等于纸带长度，书签数是行数加一。这样就有了四个比“屏幕上出现一堆英文”有用得多的检查条件。

### 第一个反例：平铺后抓邻居，凭空多出一段路

存成 `bridge.py` 并运行。`zip` 会把两个列表同一位置的内容拿出来配对，`[1:]` 表示从第二项开始取到末尾。先预言，九个词写成一长行有几个相邻对，分成原来三行又有几个？哪一对消失了？

```python
from studio import tf

r = tf.strings.split(tf.constant(["IN READ MASS OUT", "", "IN HOLD MASS READ OUT"]))
v = r.flat_values.numpy().tolist()
wrong = list(zip(v, v[1:]))
good = [(a, b) for row in r.to_list() for a, b in zip(row, row[1:])]
print(len(wrong), len(good), wrong[3])
assert len(wrong) == 8 and len(good) == 7
assert (b"OUT", b"IN") in wrong and (b"OUT", b"IN") not in good
for lines, edges in [(["", "IN READ MASS OUT", ""], [0, 0, 4, 4]),
                     (["   ", ""], [0, 0, 0])]:
    s = tf.strings.split(tf.constant(lines))
    assert s.row_splits.numpy().tolist() == edges
    assert edges[-1] == len(s.flat_values)
print(tf.strings.split(["IN  READ"]).to_list())
print(tf.strings.split(["IN  READ"], sep=" ").to_list())
```

你应当能指着 `8 7 (b'OUT', b'IN')` 说出多的那一对是谁的。答案是谁的都不是。第一件的离开与第三件的进入不是同一件的连续动作。中间空行不含词，纸带会直接跳过去。最后两行中，第一行只有两项，第二行应在中间多一项 `b''`。如果看到两个答案相同，先确认输入里确实是两个普通空格，不是编辑器替你合成了一个。

小林问：“是不是每切开一行就要少一对？”试试五行，只有第二、第五行非空。平铺时只会跨这两个非空块接出一对，绝不是四对。纸带非空时，平铺的相邻对总量等于词数减一；各行正确总量等于词数减非空行数。相减以后，假的相邻对数量是非空行数减一。所有行都空时单列，两个总量都是零。把这条算术写进自己的排查卡，能快速判断一套处理是否把多个对象接在了一起。

若在导入阶段就停了，先用同一条解释器命令加 `-m pip show tensorflow` 看版本和位置，检查是否误用了系统环境或当前目录的同名文件。若报动态库加载错误，按[官方安装页的 Windows 条件](https://www.tensorflow.org/install/pip)核对处理器架构与运行库。我的环境还会提示原生 Windows 无该版图形处理器加速，以及底层数学库采用不同运算次序可能产生细微差异。这两条不解释书签算错，整数断言必须全部通过。上面两个实验只需退出进程即可收回内存，保留 `studio.py` 给下一步。

## 给每个站名发号码，先问零号和一号发给谁

### 把“为了排齐补的空格”和“没听说过的站”分开

读码的字母怎么交给擅长算术的模型呢？最省事的办法是做一张按次序排列的词表。大家约好读码三号、称重四号，下一次看见同样的词还去同一个抽屉。号码是一把开抽屉的钥匙，不代表单价、距离或者严重程度。不要因为四减三等于一，就断言读码和称重只隔一秒。

如果要临时把所有行铺成六列，四个词的记录就要补两个位置。这些位置留给零号，意味着“这里根本没动作”。另一种情形是纸上明明有一个词，我们却没有登记过它，给它一号。官方资料把词表之外叫 `Out Of Vocabulary`，常缩写为 `OOV`。这个词确实占了一个位置。假如把它也标成零，又把所有零跳过去，`READ NEW MASS` 就可能悄悄变成 `READ MASS`，一段看不懂的记录反而像合格品。

`StringLookup` 是 Keras 里把完整词条换成号码的层。它不负责替我们发现句子中词的边界，也不会替我们决定字母大小写能否等价。看它的参数：`vocabulary` 按给定顺序登记业务词；`mask_token=""` 指定空串是留空标志；`num_oov_indices=1` 给未知词留一格；`output_mode="int"` 说明我们只要整数编号。在这组具体设置下，普通词从二号开始。换掉参数，特别是取消留空标志，不能再直接沿用这个结论。

### 手写号码，再看程序有没有偷换位置

在同一个目录建 `lexicon.py`。`WORDS` 表示业务词表，`WIDTH` 是一行最多几个词，`BASE` 是所有编号加起来的种类数。函数先写在上面，最下面的小测只在直接运行这份文件时执行。

```python
from studio import tf

WORDS = ("IN", "READ", "MASS", "OUT", "HOLD")
WIDTH = 6
BASE = len(WORDS) + 2

def dictionary(words=WORDS):
    return tf.keras.layers.StringLookup(
        vocabulary=list(words), mask_token="", num_oov_indices=1,
        output_mode="int"
    )

if __name__ == "__main__":
    look = dictionary()
    print(look.get_vocabulary())
    r = tf.strings.split(["IN READ MASS OUT", "IN HOLD MASS READ OUT",
                          "IN read MASS OUT", ""])
    dense = r.to_tensor(default_value="", shape=[None, WIDTH])
    ids = look(dense)
    print(ids.dtype, ids.numpy().tolist())
    assert look.vocabulary_size() == BASE
    assert ids.numpy().tolist() == [
        [2,3,4,5,0,0], [2,6,4,3,5,0], [2,1,4,5,0,0], [0]*6
    ]
    print("actual lengths", r.row_lengths().numpy().tolist())
    long = tf.strings.split(["IN HOLD READ MASS HOLD OUT NEW"])
    short = long.to_tensor(default_value="", shape=[None, WIDTH])
    print("cut", long.row_lengths().numpy().tolist(), short.numpy().tolist())
    assert short.numpy().tolist() == [[b"IN",b"HOLD",b"READ",b"MASS",b"HOLD",b"OUT"]]
```

执行 `.\.venv\Scripts\python.exe -B -X utf8 lexicon.py`。先找打印出来的整张词表，从零开始读。最前面两项分别应是空串和 `[UNK]`，后者是这一层给未知项用的显示名字。于是进入二、读码三、称重四、离开五、停留六。第一行里的两个零来自扩成六列；第二行的六是真实的停留；第三行的 `read` 改成了小写，没有命中词表，变成一，不影响原长度仍为四；最后一行全零，原长度为零。

`to_tensor` 把不等长张量变成每行同宽的普通张量，`default_value` 说明差几个就拿什么补，`shape=[None, WIDTH]` 表示行数随这一批走、每行列数固定。这里埋着一个危险的细节。请你先说出最后一条七词记录为什么应该被拒绝，再去看 `cut` 的输出。限制成六列以后，它会把末尾的陌生词丢掉，剩下的恰好是一条合法路径。这是有意留下的故障注入。若先裁再验，连审计最后六个号码的同事都发现不了。

### 给这个故障写一张可发现它的测试单

取两条只有末尾不同的输入：第一条就是 `cut` 打印的六个词，第二条在末尾接一个 `NEW`。分别记录原长度、铺平后的数组和是否受理。对照组长度六，应受理；变式长度七，应退回。两份铺平数组一模一样，所以**任何只拿铺平数组做校验的办法都注定无法同时答对**。这比“以后多小心一点”更能推动同事修改接口：得让原长度或原始合法性一起往下走。

是不是把六改成七就解决了？只能让今天这个样本不再撞墙，明天八个词同样会越界。真正该做的是先确定服务接受的格式和大小，保留足够证据，再转换成后续层需要的形状。另一面也要想：请求已经大到耗尽内存，等拆完再数词也来不及。课上只喂自己构造的小字符串；接网络时，第一道大小限制必须在接收和解析那一侧。稍后我们会同时演示这两种限制各保护什么。

如果第一张词表从一开始就不对，先查是否把 `[UNK]` 当成普通站重复写进 `WORDS`，再查留空位置配置。若小写也能匹配，排查上一步是不是做过统一大写。大小写合并只有在消息协议明确表示等价时才可做。实验结束，错误裁剪留在本文件末尾作为反例即可；后面导入时不执行它。

## 当一条不合格记录混进好记录，怎样只退它一条

### 先约定收条，不要先写判断句

工作台上有两张叠在一起的单子。第一张由收件人写：这条记录能不能进模型，不能的话，卡在哪一步？第二张才由模型写：在可以解释的记录里，谁更像要复核的那类？为了让两个人不抢着用零和一，先把第一张单子标上 `reason`，也就是收件原因，后面给模型决策另取名字。你看见一个零，要先看它写在哪张纸上。

收件的判断次序如下。原词数不在四到六之间，记原因一；词数合适但有未知词，记二；站名都认识、长度也合适，排列却不属于这次约定，记三；其余记零表示受理。这里故意只报最先挡住的原因。若一行同时太长且有陌生词，报的是长度而不是陌生词。因此原因二的数量不能用于估计“全站首次出现过多少个词表外的词”。想回答后一个问题要专门计数，不要反用这个优先级。

小林觉得没必要分这么细：“看不懂就让它报错，调用的人自然会修。”你先想想，一批里有六十四条，只有一条被设备多打了一个词。如果整批都扔回去，六十三条本来能及时核对的记录也要等。若重试程序只会原样再交一次，就可能让同一块坏数据反复占用整个通道。我们用一项固定位置的原因码退单，既不打乱其余位置，也让上游知道该修哪条。

### 读懂这一行格式说明，画出允许走的岔路

把各行的词用一个普通空格重新拼起来，写成下面这条形式。它用一种描述文字形状的小语言，叫正则表达式。我们的目的只是确认整行符合有限的几种写法，不用它来猜异常的概率。

```text
IN (HOLD )?(READ MASS|MASS READ)( HOLD)? OUT
```

圆括号把一段绑成一个整体。问号表示前面那段整体可以出现零次或一次。竖线左右只能选一种。看仔细，前面的停留后面带空格，后面的停留前面带空格。拿掉两段可选项，就剩 `IN`、一段核心动作、`OUT`，各段之间恰好一个空格。`regex_full_match` 不是问“有没有这么一截”，而是问整行是否合得上；末尾多写一站不能靠中间一段匹配蒙混过关。

现在老师问一个不大客气的问题：“都知道整行长什么样了，还训练什么？”非常好。只要愿意再写一行判断，把读码和称重谁在前直接返回，就能解决这份小题。课堂刻意让两种顺序都过第一关，只把“这条是否属于题目范围”交给格式检查。我们不会把格式检查命中的哪条支路当输入，更不会把人工标准答案直接塞给模型。稍后要和这条便宜的明文规则正面比较。

### 第一次交付能区分问题归属的入口

新建 `intake.py`。第一遍只看底下的六行记录，用铅笔在每行旁写一个原因码。第二遍从上面往下，将你脑中的每一次判断与程序里的同名量对应。

```python
from studio import tf
from lexicon import WIDTH, dictionary

FORM = r"IN (HOLD )?(READ MASS|MASS READ)( HOLD)? OUT"

def receive(lines, lookup):
    rows = tf.strings.split(lines)
    lengths = tf.cast(rows.row_lengths(), tf.int32)
    outside = (lengths < 4) | (lengths > WIDTH)
    words = rows.to_tensor(default_value="", shape=[None, WIDTH])
    ids = tf.cast(lookup(words), tf.int32)
    unknown = tf.reduce_any(ids == 1, axis=1)
    canonical = tf.strings.reduce_join(rows, axis=1, separator=" ")
    allowed = tf.strings.regex_full_match(canonical, FORM)
    reason = tf.where(outside, 1,
                      tf.where(unknown, 2, tf.where(allowed, 0, 3)))
    return ids, lengths, reason

if __name__ == "__main__":
    look = dictionary()
    text = ["IN HOLD READ MASS HOLD OUT", "IN HOLD READ MASS HOLD OUT NEW",
            "IN READ NEW OUT", "", "IN READ HOLD MASS OUT",
            "  IN   MASS READ OUT "]
    ids, lengths, why = receive(tf.constant(text), look)
    print("words", lengths.numpy().tolist())
    print("reason", why.numpy().tolist())
    assert why.numpy().tolist() == [0, 1, 2, 1, 3, 0]
    assert bool(tf.reduce_all(ids[0] == ids[1]))
    for i, line in enumerate(text):
        x, n, code = receive(tf.constant([line]), look)
        tf.debugging.assert_equal(x[0], ids[i])
        tf.debugging.assert_equal(n[0], lengths[i])
        tf.debugging.assert_equal(code[0], why[i])
    print("single == batch", len(text))
```

运行 `intake.py`，应得到词数六、七、四、零、五、四，原因零、一、二、一、三、零，最后显示六条逐一检查相符。为什么这里反而要断言前两行裁剪结果完全一样？因为我们想证明即便错误保留下来的是一份以假乱真的数组，收件人也能从裁剪之前的证据把它找出来。只测试七个全是陌生词的记录，反而不容易揪出这个漏洞。

### 从一条手算记录回到整批运算

看 `lengths`。原本书签和查表结果可能是六十四位整数，我们用 `tf.cast` 显式换成三十二位，便于后面同其他索引参数一起运算。这一步依赖小输入保证。真实接收端先有大小上限，不能让任意长度先转成较窄的整数再判断。`outside` 是和每条记录一一对应的真或假；竖线在这里表示两个条件任一成立，左右括号让比较先于合并。这里要同时处理多条，Python 只期待一个真假的 `or` 并不适用。

`ids == 1` 会给每个格子一个判断，六行六列。`reduce_any` 把一排判断折成一个：横着看一行，是否至少有一个未知词。`axis=1` 表示沿第二个方向折叠，因为方向从零开始编号。请你刻意改成零试一次。现在按列检查，只要第三列中有一个未知词，就把第三列标出来。这个批次偏偏也是六行，折完居然仍有六个数；更巧的是，本例第三条恰好在第三列出错。一次跑通不能证明方向对了。

要拆穿这个巧合，看后面的单条复跑。单独拿一条时，沿错方向会留下六个列判断；由于形状兼容时较短数组可能自动扩展，程序未必在你以为会停的地方停。至少第三条的首列不是一，却需要报未知，逐条对比应失败。把方向改回一，复测六条通过。如果想让检查更早、更明确，再在 `unknown` 赋值之后加 `tf.debugging.assert_equal(tf.shape(unknown), tf.shape(lengths))`，并补一批两条输入。两条对六列不再是正方形，错误不容易混过去。

`reduce_join` 是将同一行的词按约定拼回去；它用的仍是保有原始长度的 `rows`。`tf.where` 的三个位置是条件、满足时取什么、不满足时取什么。你可以从最里面往外读：格式好则零否则三；有陌生词改成二；超长或过短再压成一。别把它理解为只有选中的那段才会计算。上面的张量操作都要先有自己的合法输入，所以即使将来选择了拒绝，也不能在另一分支里随意访问不存在的列。

### 哪些错误不能只退一条

小林拿来一个整数矩阵，说里面已经写好站号。这个入口答应接收的是“一组字符串”，不知道这张矩阵用了哪版词表，不应该在里面挑几行看起来像的继续走。还有一类情况是根本没拿到任何消息、批次身份丢了、模型不可用，或计算结果出现非有限数。这些关系到整批可信程度，后面会拒绝本次调用，由上层转到明确的替代路径。不要把两类错误都报成“某条业务路径有点异常”。

现在把故障收回：`axis` 还原，去掉你刻意加错的测试，保留正常版文件。如果只能交一张结果图，选同时显示原始长度、原因和逐条等价的那张。它能说明正确结果没有被别的行污染。仅截一张打印了六个号码的图，别人无从判断你到底守住了哪条约定。

## 让模型看见顺序：把相邻两站装进一张乘法表

### 先算三张小票

我们已给五个业务站编过号，连上留空和未知，共七种号码。拿一张有七行七列的纸，横行表示从哪一站来，竖列表示接着到哪一站。两个方向都从零开始数。收到一对相邻站，就在对应的格子里画一笔。对每件包裹另发一张纸。这里的“相邻”只看这件包裹相邻两条记录，不代表两个设备在地理上接近。

把这张纸沿行接成一条带，头一行占位置零到六，第二行占七到十三。于是某个格子的位置就是“出发编号乘七，加到达编号”。为什么不能乘六？因为每行最后一个编号就是六，乘六会让零到六和一到零都写在第六格，两个本来不同的动作共用一个位置。乘七就不撞了。反过来，拿位置整除七得到起点，余数是终点。这个办法只在两侧编号都是零到六的前提下成立。

先算甲。二、三、四、五对应三张小票：二到三写十七，三到四写二十五，四到五写三十三。乙是二、四、三、五，对应十八、三十一、二十六。请看中间那对，读码跟称重写在二十五号，称重跟读码写在三十一号。你刚把先后关系变成两个不同的输入格。这两个格子没有任何天然的好坏；谁值得复核，要看稍后交来的答案。

再算一条前后都停的乙。二、六、四、三、六、五，对应二十、四十六、三十一、二十七、四十七。没有十七、十八这样的起步证据，也没有最后直接走到离开站的那张票，中间的三十一还在。为什么把这一对留给最后检查？模型若只记住“进来直接称重”或“读码直接出去”，两侧同时加一站就可能露馅。

### 把小票交给张量，最难的是看清三个方向

先用两行甲乙做一遍。查表后每行六个号码，最后两个是留空；去掉末列当作五个出发点，去掉首列当作五个到达点。第一行配成二到三、三到四、四到五、五到零、零到零。后两对只因补齐才出现，不能记账。真正能记几对？长度四就记三对，五记四对，六记五对。不合格的整行记零对。这个决定要跟原长度一起算，不能只检查出发点是不是零，否则五到零仍会漏进去。

`sequence_mask` 是按长度做一排“计不计”的开关。给它三和上限五，会得到真、真、真、假、假；给它零会得到五个假。下面把真假直接做成一和零，便于相乘。这种用来限制哪些位置有效的小表就叫掩码。它没有神奇的自动作用：算出来却没有乘回去，对结果毫无影响。完整形状约定可以对照 [TensorFlow 的序列掩码说明](https://www.tensorflow.org/api_docs/python/tf/sequence_mask)。

`one_hot` 中文常叫独热编码。好比把写着二十五的票递给一排四十九盏灯，只有二十五号灯会亮。现在有两个包裹，每件五个候选相邻对，每对四十九盏灯，形状就是 `[2,5,49]`。掩码原先只有 `[2,5]`，每个开关要同时管住自己这对的四十九盏灯，所以在末尾添一个方向变成 `[2,5,1]`。相乘时长度一可以按规则扩展到四十九，叫广播。最后把中间的五排灯沿同一个编号相加，得到每件一份四十九格的计数单。

小心方向。我们是把五个候选对的票数加起来，去掉的是第二个方向，不是四十九盏灯。假如你对最里面一排灯求和，只能知道身边有几张票，可能再次把甲乙变成一样。还要知道，位置落到范围外时，独热编码可能给全零而不是替你报错。详见[独热编码的越界示例](https://www.tensorflow.org/api_docs/python/tf/one_hot)。下面给测试加一条票数守恒的检查。

### 第一版特征程序

把 `features.py` 放进同一目录。`edge_counts` 输出的是按编号存的计数，`stations` 留着给只数单站的同学用。后者只对受理记录作公平比较，所以即便一行里有熟悉的站，只要这一整行被拒绝，也不给它记票。

```python
from studio import tf
from lexicon import BASE, WIDTH, dictionary
from intake import receive

def edge_counts(ids, lengths, reason):
    pair = ids[:, :-1] * BASE + ids[:, 1:]
    count = tf.where(reason == 0, lengths - 1, 0)
    mask = tf.sequence_mask(count, maxlen=WIDTH-1, dtype=tf.float32)
    lamps = tf.one_hot(pair, depth=BASE*BASE)
    return tf.reduce_sum(lamps * mask[:, :, None], axis=1)

def stations(ids, lengths, reason):
    n = tf.where(reason == 0, lengths, 0)
    keep = tf.sequence_mask(n, maxlen=WIDTH, dtype=tf.float32)
    return tf.reduce_sum(tf.one_hot(ids, BASE) * keep[:, :, None], axis=1)

if __name__ == "__main__":
    lines = tf.constant(["IN READ MASS OUT", "IN MASS READ OUT",
                         "IN HOLD MASS READ HOLD OUT", "IN READ NEW OUT", ""])
    args = receive(lines, dictionary())
    bag, edges = stations(*args), edge_counts(*args)
    tf.debugging.assert_equal(bag[0], bag[1])
    print("bag", bag[0].numpy().tolist())
    print("shape", edges.shape)
    for row in edges.numpy().tolist():
        print([i for i, n in enumerate(row) if n])
    tf.debugging.assert_equal(tf.reduce_sum(edges, axis=1), [3.,3.,5.,0.,0.])
    assert float(edges[0,25]) == float(edges[1,31]) == 1.
    assert float(edges[0,31]) == float(edges[1,25]) == 0.
```

运行 `features.py`，单站表前两项都是零，接着四个一，末尾又为零；两条不同顺序的记录给出相同的表。相邻表形状应为五行四十九列，前两行非零位置依次是 `[17,25,33]` 和 `[18,26,31]`，第三行为 `[20,27,31,46,47]`，末两行都是空列表。刚才我们给乙手算明明是十八、三十一、二十六，为什么打印倒成了十八、二十六、三十一？

`enumerate` 在这里沿整张表从小编号检查到大编号，看到有票才报出编号，输出的顺序是抽屉次序，**不是当时投票的次序**。两张同号票也只会报一次编号。真正的票数还要看那一格的值，或把整行所有数加起来。`args` 装着号码、长度和原因三份东西，`*args` 是把它们依次展开传给函数。若调用时把长度和原因换了位置，同样可能不报类型错，票数守恒却会被破坏。

### 老师故意让你输一局：能看见相邻关系，能恢复整条路吗

给一张不参加本课评分的草稿纸，写甲路线“甲站、乙站、甲站、丙站、甲站”，乙路线“甲站、丙站、甲站、乙站、甲站”。两条路线的第一站、最后一站、站点计数都一样。更有意思的是，两张相邻表上都是甲到乙、乙到甲、甲到丙、丙到甲各一票。我们保住了局部方向，却没有保住两个小圈谁先走完。

有人说：“给表后面接更多层，让它推理出来。”你可以把两份一样的表递给他，反问：“你还能从哪一格读出第一个圈？”在输入完全相同、没有别的信息时，确定性的计算只能给出相同结果。若真实任务关心先绕了哪个圈，可以额外保留步号，把前两站单列，或者让模型直接按次序读每一步。选择哪种方式取决于允许的长度、成本、标签和要区分的反例。

那我们的八条是否也撞在一起了？光检查最初甲乙不够，下一步会亲手造齐八条，让一个不调用上述张量函数的程序逐格判卷。这里的两圈故意违反收件规则，只用来说明表示本身有上限。别拿两行被拒绝后都变成零的结果当作这个反例的证明。

## 用两份不同做法的答案检查同一个输入

### 让判卷员独立写八条路径

新建 `book.py`。这里不用正则表达式生成题目，不请词表层告诉我们标准编号。老师把八条明文和五个号码分别写下来，另一边才让模型入口去处理。两边能从同一份自然语言约定算出同样结果，比把程序输出抄回程序当答案强。它们仍可能共同误读老师的约定，所以将来上线还需要业务人员核对这份明文。

```python
from studio import tf
from lexicon import dictionary
from intake import receive
from features import edge_counts, stations

TRAIN = [
    ("IN READ MASS OUT", 0), ("IN MASS READ OUT", 1),
    ("IN HOLD READ MASS OUT", 0), ("IN HOLD MASS READ OUT", 1),
    ("IN READ MASS HOLD OUT", 0), ("IN MASS READ HOLD OUT", 1)
]
CHECK = [
    ("IN HOLD READ MASS HOLD OUT", 0), ("IN HOLD MASS READ HOLD OUT", 1)
]
CODE = {"IN": 2, "READ": 3, "MASS": 4, "OUT": 5, "HOLD": 6}

def tally(line):
    steps = [CODE[w] for w in line.split()]
    sheet = [0.] * 49
    for a, b in zip(steps, steps[1:]):
        sheet[7*a+b] += 1.
    return sheet

def facts(exam, make=edge_counts):
    lines = tf.constant([s for s, _ in exam])
    y = tf.constant([[float(v)] for _, v in exam])
    data = receive(lines, dictionary())
    tf.debugging.assert_equal(data[2], tf.zeros_like(data[2]))
    return make(*data), y

if __name__ == "__main__":
    exam = TRAIN + CHECK
    assert len(set(s for s, _ in exam)) == 8
    edges, y = facts(exam)
    bag, _ = facts(exam, stations)
    tf.debugging.assert_equal(edges, [tally(s) for s, _ in exam])
    for s, label in exam:
        assert int(s.split().index("MASS") < s.split().index("READ")) == label
    for sheet in (bag, edges):
        patterns = {tuple(row) for row in sheet.numpy().tolist()}
        used = tf.reduce_sum(tf.cast(tf.reduce_any(sheet > 0, axis=0), tf.int32))
        print("patterns", len(patterns), "columns", int(used))
    print("labels", y.shape)
```

运行 `book.py` 前猜一猜，八条路径里只数单站能得到几种不同的表？同样都停一次，一次在开头、一次在后面，计数能区分吗？如果你的第一反应是四种，重新数一下：停零次、一次、两次，正好三种。有了相邻表则能区分全部八种。你应该看到两行 `patterns` 分别是三和八，`columns` 分别是五和十二，最后标签形状 `(8, 1)`。我们会用一列小数和后面模型的一列输出对齐。

为什么只有十二列有用？画一张图。进入可以直接去读码、称重、停留，共三种；停留可以去读码、称重或离开，也是三种；读码可以去称重、离开或停留，称重也有对称的三种。离开后不再走。合计十二。四十九格里剩下的三十七格，这份题不会留下任何票。后面模型若学到那里有个很重的权重，得追问它怎么来的。是初值，还是用了别的题？不要一见大权重就把那条边列为“事故高发”。

### 为什么标签是八行一列，而不是只有八个格子

一维清单写成 `[8]`，八行一列写成 `[8,1]`。看起来里面都有八个数，直接逐项做差时却可能得到完全不同的事情。拿两个数试：把列 `[[0],[1]]` 减一维清单 `[0,1]`。按最右边对齐，清单像横着写在最上面的一排，结果是两行两列，第一行零和负一，第二行一和零。两个本该完全一致的答案居然有一半位置不相同。

这跟前面沿错方向的问题不一样。那次是把列当作一条记录，这次是把每条预测和每个答案都比了一遍。下一支程序会故意让这个错误发生，做成一张看得见的错表。完整的高级接口有时会帮你调整末尾多出来的一维，但自己做差、比较、加权时不要赌它每次都替你处理。拿到两个张量就先问：“第几个方向是同一件东西？”

### 从八条好记录扩到一批故意改坏的记录

老师还不放心。好样本都对，坏样本也会如约回到自己的位置吗？另建 `drill.py`。给每条合法记录在每个位置做四类改变：拿掉一个词，改成一个陌生词，重复一次，或换成另一个已知词。同一种改动若遇到不同上下文，答案可能完全不同。删掉的是停留就可能仍然合法，重复一次读码则不再受理。独立判卷员只查结果是否还在八条明文里，不调用生产那套格式判断。

```python
from studio import tf
from book import TRAIN, CHECK, CODE, tally
from lexicon import dictionary
from intake import receive
from features import edge_counts

def damage():
    for line, _ in TRAIN + CHECK:
        w = line.split()
        for i, old in enumerate(w):
            for patch in ([], ["NEW"], [old, old],
                          *([k] for k in CODE if k != old)):
                yield " ".join(w[:i] + patch + w[i+1:])

def expected(line):
    w = line.split()
    if not 4 <= len(w) <= 6:
        return 1
    if any(k not in CODE for k in w):
        return 2
    return 0 if " ".join(w) in dict(TRAIN + CHECK) else 3

if __name__ == "__main__":
    sample = list(damage())
    counts = [0, 0, 0, 0]
    lookup = dictionary()
    for start in range(0, len(sample), 16):
        part = sample[start:start+16]
        want = [expected(s) for s in part]
        got = receive(tf.constant(part), lookup)
        tf.debugging.assert_equal(got[2], want)
        tf.debugging.assert_equal(edge_counts(*got),
            [tally(s) if r == 0 else [0.]*49 for s, r in zip(part, want)])
        for r in want:
            counts[r] += 1
    print("edits", len(sample), "unique", len(set(sample)), "reasons", counts)
    assert len(sample) == 280
    a = tf.constant([[0.], [1.]])
    b = tf.constant([0., 1.])
    print("wrong", (a-b).numpy().tolist())
    print("right", (a-b[:,None]).numpy().tolist())
```

先不要一口气按运行。`yield` 的意思是从一台造题机一次交出一条变体，`list` 才把它们全部收集起来。每个词有删除、陌生、重复各一种，换成另一个合法词有四种，合计七种。八条记录共四十个词，乘七应得到二百八十份改动。十六份一批，最后一批还有八份。若你算出每批都是十六份，很可能已经把最后八次测试遗漏了。

运行 `drill.py`。我这里得到二百八十次操作、二百二十八条互不相同的文字，四个原因的次数依次为八、二十、四十、二百一十二。我们来独立算出这四个数。每一次删掉原本允许的停留都变回另一条合法记录，一共八次。带四个词的两条再删一个就太短，有八次；带六个词的两条重复一个就太长，有十二次，合为二十。把四十个原位置各改成陌生词一次，长度不变，收件原因都是二。剩下的二百一十二次都是认识字但排列不对。

如果这四类次数相同，能断言算法对吗？还不能。把两件的原因互相换掉，合计仍然可以相同。这个程序逐项对照原因，还把应当有的四十九格一起对照，拒绝项整行预期都是零。最后两行应见到一张有两个非零位置的方表，以及一列全零。两类错误对因果判断有不同影响：前者可能把别人的标签贴上去，后者可能让每个人的预测都被拿去同全班比较。

为什么二百八十次修改只得到二百二十八条不同记录？试着从各自只停一次的两张常规单上都删掉那一次停留，两条结果正好相同。由不同的编辑过程得到同一句话，可以检查程序是否意外记住上一批状态，却不能把它们宣传成同样多种独立场景。你还没碰到大小写混合、不可见分隔符、多处同时变化和上游重复合并，尤其没有覆盖网络输入。测试范围应如实写到记录里。

## 让机器自己给票定分，老师先算第一步

### 一层网络到底做了几件事

你手里现在有四十九个抽屉。假设每个抽屉的票各有一个价格，允许正，也允许负。每个抽屉的票数乘以自己的价钱，全部相加，再加一笔固定底价。这就是只有一个输出的 `Dense` 全连接层在没有额外激活函数时所做的事。叫它全连接，是说每个输入位置都有一条通向这个输出的系数，不是说每条路线都经过了所有站点。

四十九个价格放在 `kernel`，也就是权重矩阵。这里有四十九行一列。一个固定底价存成 `bias`，即偏置。把一批六张单的计数表排成六行四十九列，分别与这列价格做乘加，得到六行一列，底价加在每一行上。每张单得到的这个实数叫原始分，二分类的语境里也叫 `logit`。这一步的结果可以小于零，也可以大于一。

要把原始分换成便于阅读的零到一之间的数，使用一条叫 `sigmoid` 的曲线。原始分为零时正好一半；正一约为零点七三，负一约为零点二七。正数越大越靠近一，负得越多越靠近零。这里把它叫复核分。教学数据是人工配平，且答案由设计规则决定，千万别把零点七三读成“现场有百分之七十三概率发生损失”。

最初所有价格和底价都设零。小林问：“网络不是都要随机初始化吗？”很多有多个相同隐藏单元的网络若全部从相同参数出发，单元可能持续收到相同的更新，失去分工机会。这里仅有一个输出，没有那层对称问题。不同抽屉收到不同票，本身就会带来不同的调整。这么做是为了让你从白纸算到第一步，别照搬到多层网络。

### 谁给哪位同学扣分

模型先投复核分，再揭开每行标准答案。答案是一，分越低扣得越重；答案是零，分越高扣得越重。我们用二元交叉熵做扣分规则。对答案一，把复核分当作给正确方的份额；答案零，拿一减复核分做这份额。份额为一半时，每条约扣零点六九三；如果正确方只拿到一成，约扣二点三零三。想知道这两个数怎么来，计算器找自然对数键，对正确份额取自然对数再换成正负相反的数。

程序用 `BinaryCrossentropy(from_logits=True)`。意思是你交原始分，让损失函数在内部用合适的数值形式算扣分。若先在这一层末尾放一条曲线把原始分变成复核分，却仍然告诉它“拿到的是原始分”，就混淆了两个量。在某些调用路径里框架可能发现前面的激活并作保护，不能把纠错寄托在这种实现细节上。这里让输出始终是原始分，只有给人查看、做判断时才另外转成复核分，参见 [Keras 的二元交叉熵参数](https://keras.io/api/losses/probabilistic_losses/)。

我们选的损失和这条曲线配合，有一个方便初学者的结论：一张票对所在抽屉价格的扣分变化率，等于“复核分减去正确答案，再乘这个抽屉的票数”。多条记录这次取平均。变化率就是梯度对应的那一格，表示价格稍往上拨，平均损失往哪边、变化多快。梯度为正，说明往上拨会使损失增加，所以通常要往下拨；负的反过来。公式不必背，下面会拿计算机实际记录的变化率验证。

先拿二十五号抽屉算。六条练习单里有三条读码在先，每条向这个抽屉投一票，正确答案都是零，当前复核分都是一半。三次各贡献正二分之一，另外三条没有这张票，贡献零。相加除以六得到正四分之一。注意，除的是**六条练习单**，不是只有这个抽屉有票的三条。三十一号恰好相反，梯度负四分之一。底价每行都会有，前三对各自相消，合计零。

### 跟着纸上的第一笔看懂自动微分

用最朴素的随机梯度下降优化器，英文名 `Stochastic Gradient Descent`，缩写 `SGD`。这里每一步特意把手中六条全用上，不抽样；工具名里带着“随机”，不表示每一步必然只用一条。步长即学习率设为一，先也不用惯性。于是更新后的二十五号是负四分之一，三十一号是正四分之一。进入直接到读码出现两次，且都是常规，十七号的价格应变成负六分之一。

新建 `train_head.py`。`new_head` 造一个打分器，`learn` 管一轮轮调整。令 `GradientTape` 记录当前权重如何经过乘加和损失运算，`gradient` 再沿记录向回计算每个权重的梯度。`apply_gradients` 把每个梯度与它原本的参数成对交给优化器。我们不对站名求导，词表是固定的；需要改变的是从票数到得分这段。

```python
from studio import tf
from book import TRAIN, CHECK, facts
from features import edge_counts, stations

def new_head(size):
    return tf.keras.layers.Dense(1, kernel_initializer="zeros",
                                 bias_initializer="zeros")

def learn(encode=edge_counts, turns=12):
    x, y = facts(TRAIN, encode)
    head = new_head(x.shape[1])
    head.build(x.shape)
    cost = tf.keras.losses.BinaryCrossentropy(from_logits=True)
    opt = tf.keras.optimizers.SGD(learning_rate=1.)
    history = []
    for i in range(turns):
        with tf.GradientTape() as tape:
            raw = head(x)
            tf.debugging.assert_equal(tf.shape(raw), tf.shape(y))
            value = cost(y, raw)
        params = head.trainable_variables
        grad = tape.gradient(value, params)
        if any(g is None for g in grad):
            raise RuntimeError("missing gradient")
        for g in grad:
            tf.debugging.assert_all_finite(g, "bad gradient")
        history.append(float(value))
        if i == 0 and encode is edge_counts:
            tf.debugging.assert_near(tf.gather(grad[0][:,0], [17,25,31]),
                                     [1./6., .25, -.25])
            tf.debugging.assert_near(grad[1], [0.])
        opt.apply_gradients(zip(grad, params))
    history.append(float(cost(y, head(x))))
    return head, history

if __name__ == "__main__":
    for make in (stations, edge_counts):
        head, history = learn(make)
        print(make.__name__, [round(v, 6) for v in history[::6]])
        for exam in (TRAIN, CHECK):
            x, y = facts(exam, make)
            p = tf.math.sigmoid(head(x))
            print([round(v, 4) for v in p[:,0].numpy().tolist()])
            if make is edge_counts:
                tf.debugging.assert_equal(p > .5, y > .5)
            else:
                tf.debugging.assert_near(p, tf.fill(tf.shape(y), .5))
    first, _ = learn(turns=1)
    x, _ = facts(TRAIN)
    print("after one", first(x)[:,0].numpy().tolist())
    tf.debugging.assert_near(first(x)[:2,0], [-7./12., 7./12.])
```

读这段时不妨把手指放在 `with` 那一行。不是只要程序里出现过一条求导指令，它就能回忆所有历史。这里在记录范围内从参数计算出得分，再用得分和标准答案算损失。取出梯度时才离开记录范围。模型变量第一次算分前已经创建好，`build` 看到输入的末维就知道要建多少行价格。等会儿我们会刻意让一条连接断开，看“没有梯度”和“算出零”在屏幕上的区别。

### 跑完以后，读懂一次没有进步的训练

运行 `train_head.py`。在这套处理器和版本上，单站版开始、第六步后、第十二步后都约为零点六九三一四七，六条练习单和两条组合题全给一半。相邻版三次平均损失依次约为零点六九三一四七、零点一五零三二一、零点零七九八六三。最后两道题复核分约为零点一一七三和零点八八二七，按严格大于一半判断，两条都对。浮点末位允许细微变化，不可以把方向反过来也算环境差异。

小林一看第一组就慌了：“模型冻住了，赶快把学习率加大！”别动。单站表把同一对题变成一模一样的输入，而这两条的正确答案恰好一正一负。初始复核分一半，对每个价格产生的推动都等大反向。在这个特定的整批、零初值方案里，合起来正好为零。把零乘上一百仍是零。拆成一条一条更新时，价格有可能暂时动起来，但同一份输入仍不能同时答对两个相反的要求。

再看看最后一行 `after one`。只走一步的第一件，原始分约负零点五八三三。能否全部手算出来？进入到读码的票变成负六分之一，读码到称重负四分之一，称重到离开也出现两次，负六分之一；再加零底价，正好负十二分之七。前面停过一次时，进入到停留正反各有一条，相消为零；停留到读码只出现一次，负十二分之一；加上其余两张票，合计负二分之一。反向题的符号恰好相反。

先比较你的答案和程序里的第一步，再去比较最后一行损失。若第一步大了六倍，优先查损失是相加还是平均；若只有某一个编号的符号反过来，先查词表和标准答案。如果所有梯度正常却没有一步变化，确认优化器拿的是本层变量而非新建的另一个打分器，查是否在每轮开头把价格重置。不要在只知道“损失不降”的时候同时改学习率、加层、换数据，这会让后来的人无法还原原因。

### 梯度会有三种不同的“没动”

新建 `wires.py`。这次不用整个模型，只给一位值班员一只可调整的旋钮。`tf.Variable` 表示可以保留并修改的值。第一遍有连接、但当前位置刚好平；第二遍故意断开；第三遍只把一段从计算记录带到 Python 里绕了一下。先猜后两种在屏幕上有没有区别。

```python
from studio import tf

w = tf.Variable(2.)
with tf.GradientTape() as t:
    flat = (w - 2.) ** 2
z = t.gradient(flat, w)
with tf.GradientTape() as t:
    cut = tf.stop_gradient(w * 3.) + 1.
lost = t.gradient(cut, w)
with tf.GradientTape() as t:
    copy = tf.constant(float((w * 3.).numpy())) + 1.
gone = t.gradient(copy, w)
print("flat cut copy", float(z), lost, gone)
assert float(z) == 0. and lost is None and gone is None

with tf.GradientTape() as t:
    live = w * 3. + 1.
slope = t.gradient(live, w)
print("repair", float(live), float(slope))
assert float(live) == float(cut) == float(copy) == 7.
assert float(slope) == 3.

v = tf.constant(2.)
with tf.GradientTape() as t:
    t.watch(v)
    answer = 3. * v + 1.
assert float(t.gradient(answer, v)) == 3.
```

运行 `wires.py`。第一行末尾应该是 `0.0 None None`。第一个零表示程序知道旋钮怎么连着损失，只是现在往两边拨都从最低处起步，恰好没有一阶斜率。`stop_gradient` 刻意让后面的变化不沿这条连接传回来，第二个结果表示没有通向旋钮的梯度。第三次则是让张量把数字交给 Python，再拿这个数字建了一个新常量，从新常量往回找不见原旋钮。后两次不能靠“用零替代所有缺失梯度”修好。

更值得记的是第二行，`repair 7.0 3.0`。刚才断开的两条路径，朝前算的答案也都是七。若只查模型输出和损失是否正常，它们完全可以过关。现在加一项梯度检查，立刻把这三条路分开。最后普通浮点常量在参与计算前显式 `watch`，意思是请记录器也看住这个来源。可训练变量通常自动受到关注，普通张量不能默认这样假设，参照[自动微分指南的监视范围](https://www.tensorflow.org/guide/autodiff)。

什么时候反而要主动断开？想象有一个旧打分器只负责给新同学出参考题，我们只希望新同学改笔记。若两人都参加了可微运算，明确把参考答案当作不往旧打分器回传的值，就可能是设计要求。这时要记录哪些变量本应有梯度，哪些有意没有。上个文件里的“缺任一梯度就停止”是为这一层完全参与学习的练习定的验收条件，不能不加区分套到所有网络上。

## 值班员改了复核线，为什么同一条记录时好时坏

### 把即时执行和追踪执行摆在同一张桌上

前面取出原始分、打印名单时，基本是在即时执行：写一条张量操作，能直接看见这一刻的结果。现在要把若干步连在一起，多次处理新输入，甚至把程序送到另一个进程。TensorFlow 提供 `tf.function`，可以把一段合适的计算追踪成图。图像一张工序图，记着哪个操作需要谁的结果，哪些输入由这次调用者提供，以及要读哪些已存在的资源。

以下只做纸上推演：同一份复核分零点六，旧规则严格大于零点五就复核，新规则严格大于零点八才复核。值班员把代码外面的浮点数改成零点八。下一次只来一条，仍然报复核；再下一次来了两条，同样的分却回到常规。有人怀疑分拣系统把两条混起来了，有人怀疑请求去了两个版本。其实只要一个进程、一份函数，也可能做出这样的现象。

问题在“追踪”和“执行”不是一回事。追踪时 Python 拿到代表输入的符号，走一遍函数体，把需要的张量操作记下来。如果那次读到的是 Python 环境里的普通小数，比较操作可能把当时的值写成图里的常量。以后若复用这张图，只改变外面的 Python 数值不会自动替换里面的常量。输入形状不再匹配而需要另一张图时，新追踪却可能读到新的数。两份图并存，旧形状还会走回旧入口。

### 故障注入：一件、两件、再回到一件

建 `traces.py`。代码里用 `@` 把普通函数交给 TensorFlow 管理。`drafts` 是记录画了几张工序图的草稿本，并非统计业务请求的计数器。先看 `flags` 会有几次输出，再看第一次和最后一次是否相同。

```python
from studio import tf

bar = .5
drafts = []

@tf.function
def stale(score):
    drafts.append((tuple(score.shape), bar))
    return score > bar

one = tf.constant([.6])
two = tf.constant([.6, .6])
flags = [stale(one).numpy().tolist()]
bar = .8
for s in (one, two, one):
    flags.append(stale(s).numpy().tolist())
print("stale", flags)
print("drafts", drafts)
assert flags == [[True], [True], [False, False], [True]]
assert len(drafts) == 2

gate = tf.Variable(.5, trainable=False)
calls = tf.Variable(0, trainable=False)
traces = []

@tf.function(input_signature=[tf.TensorSpec([None], tf.float32)])
def current(scores):
    traces.append(tuple(scores.shape))
    calls.assign_add(1)
    tf.print("run", tf.size(scores), "at", gate)
    return scores > gate

fixed = [current(one).numpy().tolist()]
gate.assign(.8)
for s in (one, two, one):
    fixed.append(current(s).numpy().tolist())
print("fixed", fixed)
print("graphs and runs", len(traces), int(calls))
assert fixed == [[True], [False], [False, False], [False]]
assert len(traces) == 1 and int(calls) == 4
try:
    current(tf.constant([[.6]]))
except (TypeError, ValueError):
    print("wrong rank rejected")
else:
    raise AssertionError("rank accepted")
```

运行 `traces.py`。开头的旧函数实际调用四次，`drafts` 应当只添了两笔，形状一和形状二，旁边分别留下零点五与零点八。看第四次，分已没变，阈值变量名也没变，函数却重用了那张仍拿零点五比较的旧图。注意实验用的是没有指定输入签名的普通默认追踪设置，不能推导“任何函数只要批长改变必然重画”。

### 三处不同的修补，别让一个漂亮数字掩盖另两处

`TensorSpec` 是给张量写一张规格卡。`[None]` 要求输入只有一个方向，长度可变；`tf.float32` 要求每个格子是三十二位浮点数。`input_signature` 是整份入口清单。这样一条和两条可以共用图，却不会把一个有两层括号的表也当成一维进来。这个修补针对多余追踪。单独做它，外部普通小数的旧值反而可能一直被复用，绝不会自动修好阈值更新。

第二处是把阈值做成不可训练的 `tf.Variable`，让图里保留对它的读取，之后用 `assign` 修改原来那份值。不要用同名新对象替换它再期望旧图改读新对象。现在第一次输出真，后三次全是假。不可训练表示不希望优化器因为训练损失去调整复核线，并非任何人都不能改。正式发布课上我们会用更简单的办法：把批准的阈值定在本次交付包里，改变时重出版本。运行时动态改阈值还要处理多个进程何时生效的问题。

第三处是用 `assign_add` 给图内的计数变量累加一，同时让 `tf.print` 在运行时打印。最终是一张图、四次执行。普通 Python 追加列表只在追踪时发生，不是可靠的生产计数；这里故意留下当探针。普通打印与图内打印可能使用不同输出通道，屏幕上下次序未必就是代码顺序。核对次数和最终结果，别因为某条运行打印先出现就判断第一次已经执行两回。

最后还有一种办法，每次调用把本次批准的阈值当成另一个浮点张量参数。这样比较用到的数由请求明确带来，容易回放“当时在什么条件下得到这个结论”。代价是上层要保护谁能提供这个参数、如何验证范围和版本。不要把任意外部调用者传来的数直接当作运维政策。将经常变化的值显式传入，和允许任何人临时改写处理规则，是两件事。

### 如何排查并不总是慢的第一批

想象你接到一条反馈：“每天开班第一批慢，偶尔中午来了大批也慢。”先别把追踪当作既定原因。用同一进程、同一份已加载权重、相同长度的一组输入连续执行，分开记录导入、加载、第一次运行、之后每次运行。再只换批长，不改词序内容，查看已准备的具体调用形式是否增加。官方把对应某种输入约束的一份图和调用方式称作 `ConcreteFunction`，可以先看函数的 `pretty_printed_concrete_signatures()`，中文可理解为“列出目前能看到的具体签名”。

若同一个进程里同一形状只有第一次明显慢，进一步区分建图、资源初始化和首次计算。如果每次换大小变慢而签名数也在增加，值得查追踪；若签名一直不变，先量总词数、输入字节、查表与模型计算时间。两批同为三十二条，一批都是四个词，一批是长串坏数据，签名可以一样，解析成本仍相差很大。若连固定输入也每次像冷启动，查是不是在请求处理函数里每次都重新建模型或新建被装饰的函数。

还有一条容易走偏的路。把所有维度和类型限制去掉，追踪警告少了，错误记录却能走得更深。你真正想保留的是“单条输入的含义稳定、有效批量可以变化”。检查运行时间要标明取结果的位置；若运行环境会将操作排队，光量到任务发出就停止计时，得到的不一定是输出可用的耗时。我们的计数程序没做基准测试，不用四次打印推断每秒能处理多少件。

## 从模型旁边站起来，把整道题交给下一个进程

### 收件、计算、封回执，各守哪条约定

你可以只把训练好的打分器交出去，叫每个使用方先替你做查表和相邻计数。这样模型只收数字，方便替换性能较好的计算引擎。麻烦在于，三个不同小组都得清楚五个词用哪版编号、哪一格是留空、哪一格是未知、非法记录怎么退。只要有一个人把编号反过来，后面的乘加仍然顺利完成，这比立刻报错更难查。

第二个选择是把拆词、查表、格式检查、相邻计数和打分放进同一份计算里，交付的入口就收一列原始字符串。好处是有一处能重跑完整流程；代价是接收方必须支持里面的文字处理和查表操作，不能因为算术层能在某个设备上运行，就假设整套计算都能在那里运行。这次选第二条路。我们只验证本机同版 TensorFlow 在新进程读回，不声称任何其他运行环境已经兼容。

先在纸上画好回执。每行仍在原位置；`reason` 是前面四种收件原因；`review` 是是否建议复核，零常规、一复核、负一不评分；`score` 是复核分，拒绝时填负一，避免长得像有效的常规分。负一只是本课对外约定的占位，不是可以参加平均的概率。接收方先按原因分流，禁止把“不是复核”直接算成“常规”。更严格的业务接口也可不用特殊数字，显式返回“未评分”和缺省分数字段。

这里另立两个整批条件：一批一到六十四条，每条最多九十六个字节。第一项约束工作量，第二项约束进入分词的每条内容。`tf.strings.length` 这里按 `BYTE` 计字节，不是人眼读出的字数。六个英文词远远用不满九十六字节，可你刚见过连续空格会被折叠，一长串空格甚至能在分词后只剩几个词。它们已经占用的接收和解析开销不会凭空消失。整批限制与单行格式退回要有不同的处理方式。

### 只把通过的行交给打分器

卖个关子：六条单里只有第一条和最后一条受理。模型该拿六行，还是两行？这次我们坚持只交两行。先按 `reason` 找到零号行的位置，拎出这两条计算，再把结果放回第一和最后的位置。这样不必让一条无效记录靠全零输入去问模型。全零输入本来仍然有底价，把它的输出误当作有效分数，是不少线上误报的来源。

建 `counter.py`。`tf.Module` 像一只装好组件并能追踪它们的箱子，把词表和打分器作为它的成员。函数上那张规格卡只接受一列字符串，入口名字固定叫 `lines`。第一次读只追着列号 `take` 向下找，再回头看整批检查。

```python
from studio import tf
from lexicon import dictionary, WORDS
from intake import receive
from features import edge_counts

class Counter(tf.Module):
    def __init__(self, head, words=WORDS):
        super().__init__()
        self.head = head
        self.lookup = dictionary(words)

    @tf.function(input_signature=[tf.TensorSpec([None], tf.string, name="lines")])
    def serve(self, lines):
        n = tf.size(lines)
        check = [
            tf.debugging.assert_greater(n, 0, message="empty batch"),
            tf.debugging.assert_less_equal(n, 64, message="too many rows"),
            tf.debugging.assert_less_equal(
                tf.strings.length(lines, unit="BYTE"), 96, message="too many bytes")
        ]
        with tf.control_dependencies(check):
            safe = tf.identity(lines)
        ids, lengths, reason = receive(safe, self.lookup)
        take = tf.where(reason == 0)
        x = edge_counts(ids, lengths, reason)
        picked = tf.gather(x, take[:,0])
        z = tf.debugging.assert_all_finite(self.head(picked), "invalid logit")
        p = tf.math.sigmoid(z[:,0])
        score = tf.tensor_scatter_nd_update(tf.fill([n], -1.), take, p)
        review = tf.where(reason == 0, tf.cast(score > .5, tf.int32), -1)
        return {"reason": reason, "score": score, "review": review}

if __name__ == "__main__":
    from train_head import learn
    desk = Counter(learn()[0])
    r = desk.serve(tf.constant(["", "IN READ MASS OUT", "IN READ NEW OUT",
                                "IN MASS READ OUT", "IN READ HOLD MASS OUT"]))
    for k, v in r.items():
        print(k, v.numpy().tolist())
    tf.debugging.assert_equal(r["review"], [-1,0,-1,1,-1])
    all_bad = desk.serve(tf.constant(["", "IN READ NEW OUT"]))
    tf.debugging.assert_equal(all_bad["score"], [-1.,-1.])
    print("all rejected kept their slots")
```

执行 `counter.py`。五行原因应该是 `[1,0,2,0,3]`，建议是 `[-1,0,-1,1,-1]`。第二个位置常规、第四个位置复核，这两条分分别约为零点零六和零点九四，其余严格为负一。不要忘记最后一行，所有输入都无法受理的情况也要保留两个位置；它和没有任何输入是不同的调用。

### 教你沿着位置单走一遍，再故意让整批失败

这里只有一个参数的 `tf.where` 不再是上面那种“条件、甲、乙”三选项写法。它返回真值所在的坐标，本例是 `[[1],[3]]`。外层两行代表两条入选记录，内层各有一列，是因为原条件只有一个方向。`take[:,0]` 取出一列，变成 `[1,3]`。`gather` 按这一列从五行计数表里取走两行，前后顺序没变。得到的两个分送进 `tensor_scatter_nd_update`，意思是按坐标把新值填到指定位置。底板用 `fill` 造出来，原先五个位置都是负一。

如果你直接把两条分返回，再让上游按第五条以前的序号拼起来，空白行就可能领走第二件的分。这个错和最开始把纸带上的空位置撕掉，本质完全相同，只是现在它发生在算完分之后。要查这种错误，可以在一批最前面插一条注定被拒绝的空行。后面的合格记录只能整体平移一格，各自的分和建议都不能变。做完这一条再试打乱顺序，按已知对照放回原位，应能得到同样结论。

`control_dependencies` 和里面的 `identity` 是为了把检查顺序写进图。后者把原输入原样交给后续计算，但要等前面的检查通过。图执行不必照 Python 文件的行号逐行进行，重要的先后关系要通过依赖表达。这里的上限仍不是接入网关：输入已经成为本进程里的张量才有机会检查。若外面有网络，要在分配大数组之前另外限制请求体、解压大小、等待队列和并发。

新建 `limits.py`。有几种错误是故意要得到的，用 `try` 接住特定类型并核对原因。若根本没报错，就主动让实验失败。最后只在这支脚本的内存里把打分器底价换成无穷，看看“复核分还在零和一之间”能不能单独发现问题。

```python
from studio import tf
from train_head import learn
from counter import Counter

head, _ = learn()
desk = Counter(head)
line = "IN READ MASS OUT"
at_limit = line.ljust(96)
def call(lines):
    return desk.serve(tf.constant(lines, dtype=tf.string))

def reject(lines, tag):
    try:
        call(lines)
    except tf.errors.InvalidArgumentError as exc:
        if tag not in str(exc):
            raise
        print("blocked", tag)
    else:
        raise AssertionError(tag)

base = call([at_limit] * 64)
assert base["review"].numpy().tolist() == [0] * 64
reject([], "empty batch")
reject([line] * 65, "too many rows")
reject([line, at_limit + " "], "too many bytes")

old = tf.identity(head.bias)
try:
    head.bias.assign([float("inf")])
    print("after sigmoid", float(tf.math.sigmoid(head.bias)[0]))
    reject([line], "invalid logit")
finally:
    head.bias.assign(old)
tf.debugging.assert_near(base["score"], call([at_limit] * 64)["score"])
print("restored", len(base["score"]))
```

`ljust(96)` 把这条全用单字节字符写的记录在右边补空格到九十六个字符，正好也是九十六字节。第一批故意同时踩在两道上限上，仍应得到六十四个常规。后面试空批、多一条、多一字节，分别被整批拦下。第三个坏批里其实包含一条好记录。记住这里的处理与合法大小内的格式异常不同，调用者不能假设服务会返回一个空分给超限对象，再把其余照常接走。

还有第四次必须被拦下。正无穷经过这条曲线可能直接显示成一，输出看上去像特别肯定，原始分其实早就坏了。`assert_all_finite` 在压到零和一之间以前检查全部原始分，发现无穷或者非数就停止。`finally` 则保证这一段退出时尝试把原先的偏置还给模型；正常验收必须看见恢复后的分在容差内匹配原来的六十四条。这种改权重只用本次进程新建的玩具模型，不能拿运行中的服务练手。

运行 `limits.py` 时，终端可能打印几段检查失败的英文，先核对是这四个预期原因、末尾有 `restored 64`，且进程成功结束。如果程序停在第一个未预期的错误，不能拿前面的某个 `blocked` 当作已经完成全部回收。本次实验不保存受污染的权重。下一支程序会重新训练一次，包装成可供另一个进程检查的版本。

## 交接实验：重新开一个进程，禁止再借训练器帮忙

### 先想一条有区分力的坏改动

若把十七号和十八号的价格互换，某些没经过这两条边的路径还会答对。若把词表中的读码、称重整个交换位置呢？同一条常规输入进入查表以后，变成原来复核那条的号码，凡是含读码或称重的相邻票都会跟着换位。进入到停留、停留到离开这两对不受影响。反过来同样成立。现在八条路径分成四对，彼此变装，应该八条全部翻转。

请你再想一个更隐蔽的问题。假设两个版本都收这八条，监控只看“不认识的词有多少、需要复核的有多少、分数最高最低是多少”。交换后这三项能看见异常吗？未知词依旧没有，复核总数仍是四，甚至整批分数排序后仍是同一组。我们要保存的不是无身份的分布，而是**每一条原始记录应该得到哪一张回执**。因此本次既留正确包，也故意造一份对照错包，检验下位同学的验收程序到底有没有用。

### 只在新的教学子目录里导出

在当前实验目录新建 `send.py` 文件。它会创建新的 `parcels` 目录，里面有 `good`、`swapped` 两份供比较的计算包，还有一份 `cases.json`。后者是一张用结构化文字写的题单，里面的括号、双引号和字段名交给程序去写，不要手输浮点末位。`mkdir` 没有开启允许同名目录选项，目的就是遇到旧目录立即停；若上次失败，保留原因，在本课新的独立副本里换一套不存在的输出路径再试。不能把两次产生的半套文件凑成一份。

```python
import json
from pathlib import Path
from studio import tf
from book import TRAIN, CHECK
from counter import Counter
from train_head import learn

root = Path("parcels")
root.mkdir()
head, _ = learn()
correct = Counter(head)
wrong = Counter(head, ("IN", "MASS", "READ", "OUT", "HOLD"))
accepted = TRAIN + CHECK
lines = [s for s, _ in accepted] + ["", "IN READ NEW OUT",
                                    "IN READ HOLD MASS OUT"]
batch = tf.constant(lines)
out = correct.serve(batch)
marks = [label for _, label in accepted] + [-1]*3
reasons = [0]*8 + [1, 2, 3]
tf.debugging.assert_equal(out["review"], marks)
tf.debugging.assert_equal(out["reason"], reasons)
for name, obj in (("good", correct), ("swapped", wrong)):
    entry = obj.serve.get_concrete_function()
    tf.saved_model.save(obj, str(root/name),
                        signatures={"serving_default": entry})
    print("sent", name)
card = dict(lines=lines, review=marks, reason=reasons,
            score=out["score"].numpy().tolist())
with (root/"cases.json").open("x", encoding="utf-8") as f:
    json.dump(card, f, ensure_ascii=False, allow_nan=False)
print("written", len(lines))
```

执行 `.\.venv\Scripts\python.exe -B -X utf8 send.py`。应看见两次 `sent`、一次 `written 11`，还要确认最后退出状态正常。`get_concrete_function` 取出与输入规格配好的具体入口，`signatures` 是告诉接收方用哪个公开名字来找它。我们显式指定 `serving_default`，不是推测框架一定会自动给自定义模块配好任意想要的名字。对照[官方自定义模块签名示例](https://www.tensorflow.org/guide/saved_model#specifying_signatures_during_export)，注意公开入口名和里面输入字段名是两个不同层次。

`tf.saved_model.save` 会保存这份对象可追踪的资源和被导出的计算。这里我们需要的不只是最后一列价格，还包括文字处理、词表资源和回执生成。若保存时提示某个资源没有被追踪，先检查是不是只在局部建了一张查找表，让函数捕获它，却没有把它挂在能被保存的对象上。修复后重新向新的空输出位置完整导出；不要只把缺少的某个文件从别的版本复制过来。

为什么题单里的 `review` 不直接从正确包复制？八条写在出题人纸上的常规与复核可以独立核对，三条故障原因也由人明确写出。分数不同，它依赖本次训练的具体数值，我们只能拿已验证的导出前结果作为这次“运输后有没有变化”的参照。这两个来源要分开说。否则一个从训练开始就答反的模型，保存前后照样能自己证明自己。

### 收件人只有工作台、包和题单

下面保存为 `open_box.py`。先关闭上一次 Python 进程，新开这次运行。代码不导入收件规则、特征函数、词表定义或训练器。仅允许加载自己在这个独立目录中亲手导出的两份合成制品，不从聊天、网盘或陌生仓库随便加载别人的模型。能带计算图的文件不能按普通图片或文本看待。

```python
import json
from pathlib import Path
from studio import tf

root = Path("parcels")
card = json.loads((root/"cases.json").read_text(encoding="utf-8"))
lines = tf.constant(card["lines"])
wanted = tf.constant(card["review"], tf.int32)
base = tf.constant(card["score"], tf.float32)
assert len(card["lines"]) == 11

def open_entry(which):
    box = tf.saved_model.load(str(root/which))
    entry = box.signatures["serving_default"]
    args, kwargs = entry.structured_input_signature
    assert len(args) == 0 and set(kwargs) == {"lines"}
    spec = kwargs["lines"]
    assert spec.dtype == tf.string and spec.shape.as_list() == [None]
    return box, entry

def read(entry, data):
    res = entry(lines=data)
    assert set(res) == {"reason", "score", "review"}
    for k, v in res.items():
        assert v.dtype == (tf.float32 if k == "score" else tf.int32)
        tf.debugging.assert_equal(tf.shape(v), tf.shape(data))
    tf.debugging.assert_all_finite(res["score"], "not finite")
    return res

good, serve = open_entry("good")
old = read(serve, lines)
tf.debugging.assert_equal(old["review"], wanted)
tf.debugging.assert_equal(old["reason"], card["reason"])
tf.debugging.assert_near(old["score"], base, atol=1e-6, rtol=1e-5)
print("same after reload", len(base))
for i in range(len(base)):
    single = read(serve, lines[i:i+1])
    for k, v in single.items():
        if k == "score":
            tf.debugging.assert_near(v, base[i:i+1], atol=1e-6, rtol=1e-5)
        else:
            tf.debugging.assert_equal(v, old[k][i:i+1])

bad, changed = open_entry("swapped")
new = read(changed, lines)
tf.debugging.assert_equal(new["reason"], old["reason"])
tf.debugging.assert_near(tf.sort(new["score"]), tf.sort(base),
                         atol=1e-6, rtol=1e-5)
flip = tf.where(new["review"] != wanted)[:,0].numpy().tolist()
print("flipped", flip)
assert flip == list(range(8))
again = read(serve, tf.reverse(lines, [0]))
tf.debugging.assert_equal(tf.reverse(again["review"], [0]), wanted)
tf.debugging.assert_near(tf.reverse(again["score"], [0]), base,
                         atol=1e-6, rtol=1e-5)
print("good reversed order passed")
```

运行 `.\.venv\Scripts\python.exe -B -X utf8 open_box.py`。这次成功的标志看上去很奇怪：先报告十一条保存重载相符，然后明确指出零到七这八条在错包里全部翻转，最后正确包反序调用通过。要是连错包也全通过，反而应该停下查你到底加载了哪个目录。

### 按三张单排查“昨天还能读，今天不一样了”

第一张是入口单。先看 `signatures` 里真有相应的公开名，再看 `structured_input_signature` 的两个部分：位置参数和按名字传入的参数。本例加载后的这一入口要求一个叫 `lines` 的命名参数，形状为长度可变的一维字符串。若读出来只有别的名字，先找实际包版本和导出代码，不能随便挑第一个入口。输入能过还不够，三个输出的名字、每个位置的类型和条数都要核对，不能依赖字典刚好按某个顺序打印。

第二张是逐行计算单。原因和建议都是离散选择，必须完全一致；分数经过浮点乘加，允许足够小的绝对或相对差异。`atol` 是绝对容差，这里取百万分之一；`rtol` 是相对容差，这里取十万分之一，和参照值大小有关。接近零时只拿相对误差衡量可能苛刻，比较大时只看固定的绝对误差又失去比例。两者都只是本课所选范围。实际发布还要拿靠近业务决策线的样本检查：数值差距很小也可能从一侧跨到另一侧。

第三张是对照单。把只有一条的调用与整批同一行比较，能查出按批归一、广播或位置错位；反过来重排再还原，能尝试找出依赖到达先后的状态。把词表换掉却不改权重，能排掉“打分器参数变化才会改结果”的错误猜想。最后重用原来的正确入口，验证读入另一个包没有意外把第一个入口也一起改坏。这里故意让 `open_entry` 同时交回加载的模块和入口，并用两个不同名字保留模块，明确资源在使用期间仍由谁持有。

你可能觉得已经能批准上线了。还差很多。两次加载用的是同款本机运行时，没有网络序列化、没有独立服务的算子兼容检查、没有并发流量、没有权限变更。若接下来换成 TensorFlow Serving，要在目标版本验证字符串输入、查表资源、默认签名、错误映射和批处理；若换成只跑数值计算的轻量设备，就要重新决定哪些工序放在外面，并对拆分处的每个数字再做同类检查。`.keras`、训练检查点和这里用的可调用计算包各有目标，不要把能完成其中一次读回，当成另外两种也兼容。

## 进阶实验：一张单上的四十九盏灯，换成真实词表要占几间仓库

### 听清“这一对只会亮一盏”意味着什么

小林学会了相邻表，第二天就想把词表扩成五百个不同的事件代号。先别开机器。我们记包含保留位的编号总数为 `V`，一行最多 `L` 个动作，一批 `B` 条。刚才的灯阵中，每个候选相邻位置都要给每种有向组合留一格，格数约为 `B × (L−1) × V × V`。如果用三十二位浮点数，每格四个字节。请你先算本课最大批的这一个中间量。

六十四条、每条五对、每对四十九格，一共一万五千六百八十格，六万二千七百二十字节。这里说的是一个理论中间数组的元素净容量，不是整个进程内存。运算库可能优化实现，也可能还需要别的中间数组，模型状态、输入、计算图、临时分配和运行时自身都没包括。真的要定机器规格要测实际峰值。

换一个规模：总编号五百一十二，长度上限六十五，批量六十四。每个位置二十六万二千一百四十四盏，整批有四千零九十六个位置，合起来十亿七千三百七十四万一千八百二十四格。乘四正好是四个二进制吉字节，英文记作 `GiB`，每个代表二的三十次方字节。这还没有第二次计算。课堂不去实际分配这张表；已经知道每个位置最多点亮一盏，该换个问法了。

### 如果只要分数，为什么非要把表全画出来

每张票最终都会乘上对应格子的价格。比如第一条常规单走过十七、二十五、三十三三个位置，原先是先做一张四十九格表，再拿整表乘价格。现在直接拿三张票去找十七、二十五、三十三号价格，相加后补一次底价，结果应当一样。若一格有两张票，就拿两次同样的价格，仍与“先记二再乘一次”相符。

这一变换有条件。后面必须是本课这样的线性计分，或者能证明新的求和与原计算相等。假如原来先把重复票合并成“来过没来过”，两张票也只算一次；又或者先给整表做按行缩放、经过多层非线性计算，就不能不加证明地直接求价格和。需要解释每种票出现几次的页面，也不能从一个总分里恢复整张表。

新建 `light.py`。这次保留老师批改过的原计算做对照，只为已经学好的这一层写另一种**推理**算法。不去分配前面那张大表。看 `tf.gather`，这回按票号取的是一维价格表，不是刚才取整行样本的用法。`keep` 仍然负责取消补齐的位置。

```python
from studio import tf
from lexicon import BASE, WIDTH, dictionary
from book import TRAIN, CHECK
from drill import damage
from intake import receive
from train_head import learn
from features import edge_counts

def sum_prices(head, ids, lengths, reason):
    codes = ids[:, :-1]*BASE + ids[:, 1:]
    keep = tf.sequence_mask(tf.where(reason == 0, lengths-1, 0),
                            maxlen=WIDTH-1, dtype=tf.float32)
    costs = tf.gather(head.kernel[:,0], codes)
    return tf.reduce_sum(costs * keep, axis=1) + head.bias[0]

if __name__ == "__main__":
    strings = [s for s, _ in TRAIN + CHECK] + list(damage())
    layer, _ = learn()
    lookup = dictionary()
    layer.bias.assign([.125])
    accepted = matched = 0
    for start in range(0, len(strings), 32):
        data = receive(tf.constant(strings[start:start+32]), lookup)
        v1 = layer(edge_counts(*data))[:,0]
        v2 = sum_prices(layer, *data)
        tf.debugging.assert_near(v1, v2, atol=1e-6, rtol=1e-5)
        ok = data[2] == 0
        a = tf.where(ok, tf.cast(v1 > 0, tf.int32), -1)
        b = tf.where(ok, tf.cast(v2 > 0, tf.int32), -1)
        tf.debugging.assert_equal(a, b)
        accepted += int(tf.reduce_sum(tf.cast(ok, tf.int32)))
        matched += int(tf.size(b))
    print("compared", matched, "accepted", accepted)
    assert matched == 288 and accepted == 16
    print("theoretical bytes", 64*5*7**2*4, 64*64*512**2*4)
```

运行 `light.py`。应报告二百八十八条计算逐一相符，真正受理的只有十六条，理论容量分别是 `62720` 和 `4294967296` 字节。为什么明明原始合法文字只有八种，现在却受理了十六次？因为又把前面删除停留后重新合格的八次操作加了进来。这里是为了检验两套计算等价重复使用了练习题，不能声称又新增了一份有独立预测能力的考卷。

为什么故意把底价改成八分之一？小林的第一版忘记加底价了。偏巧这套成对数据练出来的底价非常接近零，即使漏加也可能过容差。这次人为放一笔非零值，就能把“根本没加”“每张票都加了一遍”和“每行只加一次”区分开。此处的底价只用于验证算术，不保存，不当作前一个包的线上政策。进程结束即收回，原有导出目录不受影响。

### 这个替换究竟省掉了什么，又没省掉什么

只按票号取值，主要中间价目数组随批量和候选相邻对数增长，不必为每对先铺一张覆盖全部组合的表。可刚才的权重里仍然给每个可能的组合留一个价格，数量仍随词表规模的平方增长。假如很多事件代号在真实业务里根本不会相遇，可能只登记允许出现的组合；未登记组合再单独设策略。另一件事是查表访问和矩阵乘加适合的硬件可能不同，理论上少存一张数组，不等于任何批量下都更快。

若要把这个替换拿到训练阶段，还要比梯度是什么结构、重复票的更新是否合并、优化器如何处理没出现过的权重，以及恢复时有没有相同的状态。仅从两百八十八次前向比较得不出下一步更新也相同。此处也没有测时间。下一次实验可以固定批量、长度、词表、线程、预热与取回结果的方式，在同一运行环境反复交替两种实现，再把中位数、慢端耗时和内存峰值一起报告。千万别为了演示这个优化，在自己的电脑上先建一张明知装不下的表。

## 纸面值班：八点以后，复核数没涨，为什么有人报“结果像发给了隔壁”

### 先把一条路径是怎么拼出来的讲明白

下面换到一张假想的值班台。前面的程序收到的是已经排序好的一行文字，生产采集往往是各处各发一条独立消息。我们要先把“同一件东西的记录”找齐，按可解释的顺序拼成一行。模型看不到这一步里的猜测。只要最后确实出现了那四个熟词，它就可能非常认真地对一条拼错的路径评分。

拿一张纸分出五栏：处理单元、业务批号、分拣段内的行程号、源端序号、动作。假设同一批号的包裹可能返工多次，如果只用批号合并，首次进入和第二次离开就有可能装进一条记录。所以用“处理单元、业务批号、行程号”三项共同标记一趟。源端序号由有权给整段编次序的记录方提供。若实际只有各站自己的一串号码，不能拿甲站的第十号和乙站的第九号直接排序。

为了让你亲手排一遍，下面四条有共同的行程身份。左边是分析系统收到了什么的时刻，第二栏是我们在本题中信任的段内序号。

| 收到时刻 | 序号 | 动作 | 备注 |
| --- | ---: | --- | --- |
| 08:01:00 | 1 | `IN` | 新一趟 |
| 08:01:02 | 3 | `MASS` | 称重结果先发到 |
| 08:01:03 | 4 | `OUT` | 本段声明最后序号为四 |
| 08:01:06 | 2 | `READ` | 读码事件后到 |

只按到达顺序，前三条凑不够四个词；等来了第四条，离开又出现在中间。若有人自作主张把离开移到最后，得到的是先称重后读码，一条假复核。在这道约定明确的题里，应等到已知的一到四全部收齐，按源端序号得到进入、读码、称重、离开，走常规。这一段根本没有改过模型。你在看模型分之前，至少要能独立还原两套次序的差别。

等待也得有边界。题中若从看到声明最后序号起只肯再等两秒，八点零一分零五秒时证据还缺第二条。合理的回执是“到期未齐，等待补正”，不能悄悄宣布常规。下一秒读码到达后进入受控补正流程，产生明确的新修订，关联旧结果并记录更正时间。这个决定和“出现在消息里的时间戳谁先谁后”不是一回事。若源端时钟不准、序号重置或两个来源冲突，先确认状态能否可靠重建。

### 如何区分迟到、重复和两个互相矛盾的事实

请你给上表加三种情况。第一种，序号三的称重消息在八点零一分零四秒又发了一次，内容标识和原来一样。重复投递不应变成又一次称重。第二种，序号三来了两份内容，一份称重、一份读码。此时缺的不是模型能力，而是哪个事实可信。保留两个受控证据标记冲突，不按到达先后强行覆盖。第三种，另一趟恰好也从一开始编号，这次必须先按行程拆开，光靠序号去重会删掉另一趟的真实动作。

这三类计算在哪儿保留状态？建议明确分工。上游的行程拼装器知道已收到哪些序号、终止声明、截止时间和最后处理的修订；计算服务只拿已经形成的快照，带上本次输入与指定版本。输出写到复核记录时，按行程和修订检查这次判决是否已经处理过。遇到超时，先查同一次处理有没有被接收，再决定重算。重复求一次分值通常没有直接副作用，重复给人派两张工单却会造成真实的工作负担。

假设值班人已经处理了旧工单，而现在新修订从复核变成常规。简单删除旧记录会同时删掉他当时做决定的依据。更好的方式是保留原修订，在新记录上写明纠正哪一笔、为何纠正，通知受影响的处理人。自动通知也要关联原单并防止重复。重新算完分只是更正工作的开头，这和在练习里把 `score` 数组重写一次有很大区别。

### 一次分布看起来漂亮的发布事故

接下来单独开一件事故题，不把上表直接当成这件事的原因。八点整有一组新版计算实例开始接少量请求。八点零五，值班员发现新旧版本通过率接近，耗时也没有明显差异。八点十分，两名复核人员指出收到的常规样本与旧记录对不上。负责人问：“数量都没变，要不要再等一小时，让数据多一点？”你只有五分钟提交第一份建议。

第一分钟先停继续扩大新版占比，保留旧版已经验证的正常路径。因为怀疑的是发给谁的结论被调换，等一小时可能积累更多误派和漏派。对来自新版的结果暂停自动分单，交批准的规则或人工临时复核；先记录实例、模型包、词表版本、请求范围和时间。若旧版本身也有疑点，不要把“切回去”当作万能记号，应按不依赖此次模型的保守路径接管。

第二分钟找一对能够反驳猜想的输入。拿相同的、已经得到使用许可的合成甲乙，送到各个实际版本的只读核验入口，记录每条回执。若一个版本把前后都停的样本也成对答反，先查它收到的原始文字是否已经被改。如果两边进入口的字节不同，沿分拣拼装和转发继续向前找；如果字节相同，去看它们拆出的词与编号。这一步就能把问题缩到模型内部或更靠前的一段。

第三分钟保持输入不动，把路径拆成四列诊断：词表编号、相邻票、原始分、建议。若编号先出现差别，核对发布清单和实际载入的查表对象，查有没有在收到新消息后重新统计词频并编号。若编号相同而票不同，查跨行、掩码和编号基数。若票相同而原始分不同，查权重与底价。若分相同而建议不同，查阈值、比较符和服务外转发。每一层要留下第一处差异，不要求长期记录所有业务原文。

第四分钟拆开两个常被混淆的数字。假设这段时间有一千次请求，四十次在超时后重发，已确认都对应其中四十个原始请求，而且其余没有重复。那么最多有九百六十个不同的请求标识，不是已经证实九百六十趟行程受影响：一批请求里可能有多趟，同一趟也可能多次求分。再用不同的行程修订去找哪些实际生成了工单、哪些原本应该复核却没进来。未获得关联信息的部分单独报告，不补成零。

第五分钟交付暂时结论。比如：“我们在新版合成探针确认两种顺序的词表编号对调；同一份完整输入在旧版正确。当前已暂停新版自动派发，旧版合成回执通过。实际受影响的独立行程仍在按修订核对，特别查漏派。下一次更新时间、负责核验的人和恢复门槛如下。”若目前只有两位人员的口头反馈，则第一句只能写“发现差异，正在复现”，不能把课堂错包直接套成真实事故原因。

### 改包的时候，哪些东西必须一起回去

有人建议临时在外面把常规和复核两个数字互换。请你先拿三条拒绝记录问他怎么处理，再问原始分怎么办。就算这次恰好所有合法题都成对翻转，若下次另一版多了一条只走一站的路径，临时颠倒判决可能创造新的错。更稳妥的是让构建环节重新固定词表次序，校验它与训练时的有序清单，再生成一份新版本，和上个可用版本走同一套验证。

发布单里同时锁住拆分和大小写规则、有序词表、保留编号、最大长度、权重、底价、复核线、拒绝含义与运行时。词表排序尤其要保留次序。把词表先按字母排序再计算校验摘要，正好会掩盖这次故障。想象两张点名册里有相同的五个人，但他们的工位换过；你只检查“今天这五个人都来了”是不够的。校验摘要还要与事先可信的发布记录匹配，不能拿一个来源不明的包和随包附送的说明互证。

回退后，先入一组未取用真实业务内容的正反探针和拒绝样本，再确认实际流量已经不再发往问题实例。核对待处理队列里有没有带着旧修订迟到的新结果，避免它在回退完成后重新覆盖。恢复放量要分批看结果一致、异常拒绝、请求等待、复核积压和人工回访。即使技术指标已恢复，受影响工单的通知与补正也要另外验收。

## 设计课：机器装得下，人能接得住吗

### 高峰期别拿每天的平均值排班

我们仍然在纸上推演。下面给的时间和吞吐是假想的目标环境测量单，用于练习算容量，与前面电脑运行几秒的记录无关。假设合格与不合格路径合在一起，高峰每秒有三千条；另留百分之二十给有限重试和短时增长。单副本在同样词数分布、相同检查规则、已完成预热的情况下，每秒最多处理六百条。为了给慢请求和临时流量留空间，正常设计只用这个数的四分之三。现在问需要几份副本。

先把单位写在算式旁边。每秒三千条乘一点二，规划负荷是每秒三千六百条。每份副本采用每秒四百五十条作为设计上限，正好需要八份都有能力接活。如果只考虑坏掉一份后仍要顶住，至少九份。别忽略题目里的“条”，试验报告若写的是每秒六百**批**，还需要当时每批有多少条、等待多久，不能把批数跟行数直接相除。

第二问，把九份分别放进三个独立故障区，每区三份。一旦其中一个区断开，还剩六份，合计每秒两千七百条，连三千条现有峰值都撑不住。要在失去任意一区后仍有八份，若均分三区，至少每区四份、总计十二份。这个算式假定其他区有余量接到流量，入口、词表依赖和输出通路也都可用。十二份都依赖同一个不可用的登记服务，数字再漂亮也没有高可用。

第三问，十二份里正好有两份在换版，又同时失去另一区四份，剩下只有六份。你要么按这种组合故障额外留容量，要么明确换版期间的暂停条件、单次不可用的数量、是否能先启动并验好新副本再停止旧的，以及突发时哪些工作先降级。不能一份预算既承诺容灾又拿去做升级，再默认两个时段从不重叠。

### 一批六十四条只是上限，等满可能毁掉时延

延迟要求换个单位：从一条已组装好的路径进入评分，到回执被可靠接收，百分之九十五的样本要在一百二十毫秒内完成。这是一个样本群体的分位数目标，不是保证每条都在一百二十毫秒内完成；不含前面等待设备消息收齐的那几秒。业务若关心从进站到结论可见的全过程，那几秒必须另计且不能藏起来。

假设一份副本分到每秒二百五十条，近似均匀到达，那么相邻间隔约四毫秒。从一批首条等到第六十四条，中间六十三个间隔，大约二百五十二毫秒。模型运算还没开始，第一条的目标就很悬。若改成最多等十二毫秒，凑够或到期就发，这个节奏下可能只凑到四条左右。原来那张每秒六百条的测量单若只测了满批，根本不能直接用来给这次方案配副本。

这里有个反常识的结果：不调整组批方式就增加副本，单副本分到的流量更少，平均批量更小。有时每秒总能力并不像纸上那样随副本数成比例增长。先确认在哪里组批、按什么版本分组、超时从什么时候开始算、一批里最早的请求等了多久。把实际的小批分布放回压测，再谈扩容。不要让本已超时的请求因凑大批继续排在新请求前面。

你可以先给自己分预算，譬如等待十二毫秒，解析检查二十，模型段三十，回执和传输三十，留二十八毫秒吸收变化。合起来是一百二十毫秒。这只是分配目标的草图。每一段各自的第九十五百分位不能直接相加当成真实端到端的第九十五百分位。不同的请求可能在不同段慢，要有同一条处理的起止时间，再对完整延迟排序。失败和放弃的记录也要另报，否则只算幸存的快请求，曲线会误导你。

### 排队的另一头坐着真正的同事

现在换成白班实际观察的一分钟。送来三千条成行记录，其中六十条格式异常，合格的两千九百四十条里有四十九条建议复核。有人写“复核率四十九除以三千”；有人写“除以两千九百四十”。两者都能有用途。前者是每条到达记录造成多少复核工作，后者是模型在有资格评分的记录中提出复核的比例。还要单报六十条未评分，因为它们可能正集中在某条发生问题的线路。

假设只有三人值班，每人每分钟能完成九次核实，合计每分钟二十七件。若每条建议都产生一份独立工单，四十九件进、二十七件出，一分钟净积压二十二件。连续半小时就是六百六十件。即便这时新任务完全停止，按原速度也需要二十四分多钟才消化完。这个窗口是另一组小规模假设，别拿开头每秒三千条的峰值和这段每分钟三千条混算。

怎样缓解？先查同一行程的重试、同一变更引起的大量相似线索，按可追溯规则合并重复工作，保留每条原始关联。再把必须立即确认、可批量核验、只做后续数据修正的责任分开。若要调整复核线，除了算工单减少几张，也要拿已有可信复核结果看会漏掉谁。尤其不能用“只核实入选的四十九条”来证明未入选的两千多条都没问题。要有经批准的未入选抽样方法，报告抽样范围和仍然未知的部分。

### 开机、自检、先旁听，再决定交给谁

把新包放在旁路，接收同样的已批准输入，但不创建真实工单。这叫影子比较。先查正反顺序、长度边界和未知词样本，再按线路、设备消息版本、班次分组看新旧决策不一致的方向。每个受控实例先在实际运行环境完成预热和业务自检，记录自己真正载入的版本，才允许接首批调用。只看进程存在、端口能连，不足以发现我们刚才那份错包。

如果要逐步启用，优先保证同一趟行程及其修订能追到同一套决策来源。先在小范围启用，约定哪种差异会停：固定探针反向、未知词随某个设备版本集中上升、原始分无效、复核队列预计超时，都需要各自负责人的处置。阈值要依据实际基线和业务约定制定，不能把练习的数字当成通用标准。彻底停模型时，现场能否继续走原有登记流程，必须先演练。

控制访问也要能落实到数据项。业务方只交经过批准的短动作序列，不需要真实条码、电话或地址；训练角色读匿名化快照，不能直接改发布版本；计算角色只读指定制品，不能自行学习新词或回写真实标签；下游只接受来自批准调用方的结果，并核对修订是否仍有效。长期统计按有限的原因、版本、区域分组，单件身份放在受限的短期诊断链路里。把每个条码都当成一个监控分组，既可能泄露信息，也会使指标条数失控。

回到最初的决定：这八种路径有一条便宜、完备、能直接说明理由的规则。模型若只是照着它学一遍，增加了制品、计算和维护，没增加新的判断能力。我的课堂验收结论是保留规则作为这个问题的首选，让学到的系统作为验证表示与交付的练习。如果另有经过人工确认的复杂场景，简单规则无法稳定排序，再带着明确的比较标准重新立题。

## 面试答辩：请把每个结论讲到能被反驳

### 第一轮：请从你亲手做过的事情开始

面试官：“只有 30 秒，别给我背组件名。你用 TensorFlow 看到了什么？”

可以这样答：“我用合成的分拣记录做过一个顺序复核练习。读码、称重反过来，站点数没变，单站计数版只能给成对记录同一个分。我把相邻方向保留下来，拿六条练习、两条组合检查，再把文字处理和模型一起导出。故意对调两个站的编号后，八条合格题全反，分数分布却完全一样。所以我做交付验收会按原始输入逐条对照。”

面试官：“再给你 3 分钟。别跳过你怎么知道哪里错的。”

“首先我给一趟已排好序的记录发一个位置。格式不合格也保留位置和退回原因，不能跳过后把别人的分贴上来。我用两条在六列里看上去完全相同的记录测试：一条原本就六个词，一条尾巴多一个词。如果先裁再验就分不出来，所以原长度要和压成定宽的号码一起保留。”

“第二，我从纸面独立列出八条合法记录。一套普通程序按相邻编号记账，另一套张量计算使用掩码，保证补齐的部分不投票。对于一层线性打分器，我还手算了第一步的两个相反梯度，和记录器实测比对。后来改用按编号直接取价格的办法，在小样本和修改题上同时检查原始分及决策。只证明了这层推理的等价性，没有测到生产吞吐。”

“第三，我把训练器和交付入口分开，在新进程读取两份计算包。两份都能读，只有一份能通过逐项复核。我会把有序词表、权重、输入限制和判决约定一起做成版本，把对照错包用作验收程序的反例。真实业务还得核对设备序号、迟到和人工记录。这个小问题本身有精确规则，没证据表明要用模型替换它。”

追问：“这里哪一段是你没有做过的？”可以直接说：“我跑过本机张量、训练和新进程加载，没做过现场设备对接、多副本压测或真正的分单。前面的容量数字是题设，不是我从线上测得的。”若你只做了纸面部分，就把运行描述同样改成推演。能说清证据边界，比用上线术语包装一段练习更耐问。

### 第二轮：不规则张量、补齐和稀疏表示怎么选

面试官：“表格里有很多空位，为什么不用一个数组从头补到尾？”

回答：“先问空是什么意思。不同记录本来就有不同长度时，用一条纸带和行界标就能保留顺序和空行。要交给要求定宽的层，可以在确认长度上限以后补到统一宽度，保留原始长度或掩码。若是一个坐标空间很大的特征表，其中绝大多数位置本就为零，那是另一类问题，可能适合只保存有值的坐标、对应值及整体形状。最后选哪种还要看后续算子能否直接接收、转换要花多少，以及真实长度分布。”

追问：“空行到底有没有成本？”有。平铺的词里不占任何位置，但本例的行界标里仍要为它保留相邻相等的两个界限。固定总行数时，通常要保留行数加一枚书签。若改成只为每个存在的值附行号，全空的最后几行就不能仅从最大行号推回，要另保留总行数。判断一种表示适不适合，看哪些信息能从中恢复，不是只数目前存下多少个词。

追问：“能把一条超长记录切成两段分别送吗？”可以重新设计分段协议，保留同一趟身份、步号、段间重叠、末段标记和最终合并规则。但这里每条都要求独立进入与离开，硬切以后两条可能都不合法。即使只是数相邻对，切缝处的那一对也会丢，若重叠过多又可能多算。先画出五个词在第二个词后切开的例子，再决定要保留哪一个边界状态，不能把“切段”当成无损的通用办法。

### 第三轮：你凭什么说一次训练确实学了东西

面试官：“你的模型效果漂亮，会不会只是你写了个格式规则，把答案都透给它了？”

回答：“格式入口明确允许两种相反次序，只负责判定这张单属于我能解释的八种之一。在合格集上，原因码全是零，不可能靠这个码分开两类。我把成对输入放在同一批，只有核心顺序变化。若表示只保留计数，每一对进来的数字都一样；保留有向相邻票后才能区分。我还看了第一步的权重变化与留出的双停留组合。这说明打分器确实从含有顺序的输入里学出了区分，但我不能声称它发现了新的物流规律，因为造题人已经定义了答案。”

追问：“那你再换四张题训练一次，怎么选才更有挑战？”可以故意让训练中“是否先停一下”和复核标签总是同时变化，再拿只换核心动作、保持停留方式不变的记录测试。若准确率下降，说明模型可能依赖了伴随信号。要进一步确认，可以分别去掉起止相关的票、保留核心票再比较，或者只留下起止相关的票，看各自还能做什么。不能只凭某一张票的绝对权重大就声称找到了唯一理由。

追问：“八条全对能不能给业务承诺万分之一漏报？”不能。这里枚举完整的是我们规定的八种文本，没覆盖真实设备噪声、消息合并、未知版本、人为回填或标签错误。八条可以证明这一次固定输入上的确定结果，不是抽取了足够多独立的真实事故。现场承诺必须定义漏报分母、采样机制、标签成熟时间、置信要求和异常分组，另行验证。

### 第四轮：自动微分是不是把每个价格挨个改一遍

面试官：“既然你能算变化率，框架是不是每个系数分别加一点、减一点，跑很多次试出来的？”

回答：“这类两侧试一点是数值近似，适合给少量参数做独立核验。这里的梯度记录器会记录参与求导的运算及需要的中间信息，从一个标量损失沿计算关系向回应用链式法则，把各条路对同一参数的贡献合起来。一张票重用了同一价格多次，相应路径的影响也得累加。这样不用为每个系数各跑两次完整前向，但要承担记录和保留中间结果的成本。”

追问：“把计算损失的语句挪到记录范围外，原始分明明没变，为什么求不回去？”求导针对的是来源和目标之间被记录的关系，不能只看目标最后存了几块几毛。损失如果在范围外新算，记录带里可能没有目标连接到原始分的那一步。先检查参数是否在记录时受关注，模型前向、变换和损失是否都在记录范围内，中途有没有转换成普通数或显式截断。最后看是无连接、有效的零，还是溢出的非有限数。

追问：“想从同一条记录带求每层梯度，可以轮流调很多次吗？”通常把所有目标参数组成列表，一次拿回对应结果。非持久记录带通常在一次求梯度后释放相关资源。要对同一次前向反复问不同目标时，可以考虑持久记录带，及时释放并评估内存；或者重新跑一遍受控前向，注意随机层和状态更新会不会让两次问题不再相同。先明确需要哪几个导数，别为了方便让每一轮都无限保留历史。

### 第五轮：从一次编译争论讲清楚图、资源和普通变量

面试官：“给函数加了装饰器，是不是整个 Python 程序已经变成不依赖环境的机器码？”

回答：“不能这样说。这里做的是按输入约束追踪适用的张量计算，得到可复用的具体图。Python 的一些工作在追踪时执行，有些合适的控制流程可转换成图中的控制流程，另一些不能这样处理。图仍需要目标运行时支持里面的操作与资源。进一步的编译加速是另一项选择，不能把图里能跑的字符串处理自动算作所有加速目标都支持。”

追问：“你用列表统计追踪次数，为什么不把它当线上请求数？”因为执行复用的图时没有理由再回到那条 Python 追加语句。我的四次调用里，旧函数只追加两次，带输入规格的函数一次。计请求需要在可靠的请求边界记录实际进入和结束；图里的累加器也只能证明某个资源发生了更新，不能替代跨进程、重试去重后的业务统计。

追问：“能不能在图外改一个阈值，就让所有副本立刻生效？”普通变量改了不一定进入旧图，给本进程的资源赋值也不等于其他进程同步读到了同一数。若允许动态调整，先确定谁能改、配置版本、生效时间、每次计算读哪个快照、失败时沿用旧值还是退回。若一趟需要一致判断，应固定该次处理的策略版本，在日志中记录实际使用值。不能拿一台机器的探针代表整组都更新完了。

### 第六轮：给两个运行时，你怎么选交付边界

面试官：“机房甲只允许一份完整的模型包，机房乙只能接收数字数组。必须维护两份训练代码吗？”

回答：“未必。可以保留一套训练和一份受审核的输入约定，再针对需要提供不同的交付入口。甲用带字符串处理、词表和打分的入口；乙在外层按同版约定产生数值表，再把它交给打分层。我要保留一组原始文字、预期原因、预期数字表和最后分数，既能逐层比，又能做两个入口之间的端到端对照。拒绝项在乙处如何保留行位置，也要写进外层约定。维护成本主要增加在适配和兼容性测试，不必然发生在训练器。”

追问：“乙把读码和称重两个编号交换了，只在模型里换两个价格能救回来吗？”不能只换两格。进入到读码、称重到离开、停留到两者、两者到停留，以及两者之间的方向都会变。若确实只是纯粹的编号置换，理论上可以按同一置换同时重排价格矩阵的行列。给定旧位置的起点、终点，要找到新编号下同一对象对应的位置。实际处理先恢复一致的词表更便于审计；任何迁移都得经过完整对照，尤其要查未知和留空有没有一起移位。

追问：“如果词表多一个词，前面所有词的编号没变，旧位置还能直接用吗？”连在末尾加词也要重算。读码到称重原来是三乘七加四，等于二十五；总数变八，仍然是三到四，位置已经变成二十八。权重矩阵宽度、能解释的路径、是否允许新词和回退兼容都要一起考虑。对从没学过的组合，也要明确交给规则、留待训练还是直接拒绝，不能靠默认零价假装模型已经见过它。

### 第七轮：问的是权重恢复还是业务恢复

面试官：“我的打分器能重新加载了，你为什么还叫我演练恢复？”

回答：“要先问恢复到哪一步。加载后能算出相同分，证明推理的一种路径。若目标是继续训练，还要确认参数、优化器、步数、学习率进度和下一个要读的样本；如果是恢复业务服务，要确认正在使用的词表、签名、阈值、依赖和未完成的行程记录。它们的恢复负责人和验收条件不同。拿到一个文件不能替三种目的同时签字。”

追问：“你这套训练里没有随机抽样，也没有惯性，只存价格能接着练吗？”对本例的确定性整批、恒定步长、无额外累积状态的更新，在输入和实现不变时，从相同权重和偏置重新做下一次数学更新是有希望一致的。仍要知道当前已走几步，确认没错过变更的训练数据。换成随步长调整学习率、每步带历史统计的优化器或随机层，就不能靠这次简单条件作推断。我会用一条不中断的参照训练，和中途保存、独立进程恢复的训练比较下一步的输入、损失和所有更新后的参数。

追问：“整个评分服务回退后，前几分钟重复写的复核单会自动消失吗？”不会。计算包只能决定下一次按什么逻辑运行，已经写入别处的状态不在这个包里。复核单需要按行程修订、模型版本、生成时间和处理状态单独追踪。已经人工处理的记录不能直接抹去，应标明补正并通知相关方；尚在队列的结果要阻止过期版本覆盖较新修订。业务恢复包含这份补偿单，不止是服务端点重新响应。

### 第八轮：如何判断性能问题到底在文字还是数值计算

面试官：“请求变慢，团队想给推理集群换更快的计算卡。你支持吗？”

回答：“先量从收到输入到可用回执的完整过程。固定一批安全合成数据，把加载和预热分开，分别测文字拆分与查表、相邻票生成、数值打分和输出。再固定词数只改批量、固定批量只改词数，比较要处理的候选位置、真正入选行数、峰值内存和慢端等待。能拿到性能剖析记录时看各算子实际在哪个设备运行，输入是否在不同设备间往返。如果主要开销是等组批或文字处理，一列乘加换卡未必改变结论。”

追问：“同样六十四条，今天未受理的更多，为什么运行时间没减一半？”本实现只在打分器前拣出有效行。拆词、查词表、判断原因、生成固定宽度相邻表仍会为全部行做，拒绝项通过掩码把票清掉，并不会因此自动跳过前面的计算。若希望早筛，要调整处理顺序，只对符合条件的行建表，再重建输出位置。应测一下多出来的筛选与拷贝代价，检查全拒绝和全正常时会不会反而更慢。

追问：“可以先牺牲一点数值精度换吞吐吗？”得先确认瓶颈、目标硬件和能受益的运算。站号、位置、来源序号是离散信息，不能为了省空间随意用低精度近似存。对打分层采用较低浮点精度时，独立评估非有限值、数值容差、接近阈值的翻转以及真实吞吐。若涉及训练还要检查较小梯度能否保留、是否需要缩放，不能拿一次前向相近就保证更新长期相同。

### 第九轮：成功率百分之百，为什么你还说监控不完整

面试官：“请求都成功返回了。给我三条额外的监控算式，每条都说清分母。”

回答：“第一条，已接收的合规大小批次中，非零收件原因的行数除以总行数，看格式退回；被整批拒绝的请求另按全部到达请求计数。第二条，受理并成功评分的行里，建议复核的行数除以这些已得到有效决策的行数，分版本、分消息来源看。第三条，在已有可信人工结果、完成对应观察期的真实复核目标里，被模型漏掉的数量除以同范围的全部真实复核目标数。若只查入选者，这第三个分母根本不全，必须报告无法直接计算。没有样本的窗口标为无数据。”

追问：“这三张图都差不多，你怎么发现两口抽屉换了？”前两张是粗粒度统计，第三张往往来得晚。预先保留带明确身份的正反探针，按实例和版本核对整张回执；在批准范围内对同一份真实快照比较两版逐条差异，拆成由常规转复核和由复核转常规。两个方向各有四件，净变化是零，实际却有八件分歧。这正是对照错包提醒我们的事。

追问：“人工结果三天后才回来，今天怎么比较？”今天可以报告入口质量、版本覆盖、处理延迟、探针、同输入分歧以及工单积压。模型质量另选已满三天且应收回执已核对的行程群体，按当时使用的版本关联，单列迟到、冲突和未完成的部分。不能用今天发出的全部工单与今天刚回来的任意结果硬除，也不能把人工没有回答自动写成同意。

### 第十轮：请用一次反方陈述结束

面试官：“你花这么久研究框架，最后却要用规则。给我一个你愿意改主意的条件。”

回答：“如果面对的是大量允许顺序、重试模式和来源组合，单靠人工规则给出的候选过多，而有一批在决策时可见的观测和之后独立核实的结果，我会重新定义目标：在相同人工复核能力下，尽早找到更多真正需要处理的行程。先把当前规则和一个便宜的统计方法作为对照。把同一事故涉及的重试与修订放在一起，按可用时间留出新时段和新来源，比较单位人时找到的有效问题、关键漏报和等待。模型只负责候选排序，明确的权限和硬性要求仍由规则把关。”

追问：“新模型确实排得更好，能马上让它把低分记录全部丢掉吗？”不能。先保留原有必查路径和独立抽查，检查排序变化有没有集中漏掉某个来源，尤其是近来刚换协议的站点。让新分只在同样批准的候选里旁听，再逐步影响有限范围的排序。停止条件包括关键探针走反、重要问题迟迟没进复核、输入拒绝集中上升，以及工作量超过承接能力。可恢复的不是一套漂亮得分，而是上一套确认有效的处理次序和当时尚未完成的任务。

## 毕业题：两个巡检任务都做完了，为什么交接人还要问哪一个先做

### 第一封委托，请先交一张说理纸

虚构一个只产生记录的运维演练。控制台收到一份巡检任务，`DESK` 表示回到工作台，`INDEX` 表示查看目录摘要，`QUEUE` 表示查看队列摘要。两种摘要都要看，每看完一种都回到工作台。这次只核对记录次序，不真的访问任何系统。演练约定先看目录摘要再看队列摘要为常规，相反次序列入复核；只有这两种完整路径可以评分。

```text
甲  DESK INDEX DESK QUEUE DESK
乙  DESK QUEUE DESK INDEX DESK
丙  DESK INDEX DESK QUEUE DESK QUEUE
丁  DESK INDEX DESK NEW DESK
戊  DESK INDEX DESK INDEX DESK
己  空行
```

给自己十五分钟，先不要看答案。任务一，写下两条合格记录的相邻表，证明不管原来那一层打分器重新训练多少轮，也不可能仅凭这种表答对两条。任务二，只准多给打分器一个数，请你提一种不会偷看最终人工判断的输入，并说明何时可得到。任务三，每条保留原位置和收件原因，空、超长、重复、陌生四种情况不能被判成常规。格式拒绝优先次序沿用本课，但有效长度改为恰好五个词。

再出一道计算题。新词表仍给留空和未知保留零、一，普通词按工作台、目录、队列三者的顺序发号。一个同学把目录到工作台的票写在二十三号，另一个写十七号。谁对？若准备同时接一批三十二条、每行五词，沿用每格四字节的相邻灯阵，元素净容量多少？这张题单上有没有足够证据让你把旧包改名后直接交付？

### 老师只看你能否指出丢证据的那一步

工作台二号，目录三号，队列四号，总编号数是五。目录回工作台这张票位于三乘五加二，十七号。二十三号沿用了前一题的七格行宽。两条路径都是工作台到目录、目录回工作台、工作台到队列、队列回工作台各一次，非零位置按数值从小到大是十三、十四、十七、二十二。开头和结尾也完全相同。相邻表在这里确实丢掉了两个小圈的先后，所以换优化器、加训练轮数或再加一层网络都不能找回已经丢掉的信息。

你可以保留第一个离开工作台去的站，或在第一圈结束时保留“首先拜访的是目录还是队列”这个输入。下面示例选第二个词的编号。它在第二条动作消息得到确认时可用，但是否满足完整格式，要等整趟记录结束后才能判断。这里编号仅用来查身份，不按大小打分。若将来要提前判断未结束的记录，样本定义、能看见的字段与未收齐处理方式必须重拟。不能拿本题用过整段合法性检查后的结果，冒充第二条消息一到就有的预警能力。

计算题为三十二条、每条四对、每对二十五格、每格四字节，共一万二千八百字节。这和旧包的四十九格输入并不相容。更关键的是，新动作和新目标都变了，旧词表认不出新名字。即使把尺寸补成一样，也没有业务含义上的对应。可以复用的只有实验方法、表示检查和单批等价测试。

### 写一个能亲自推翻原方案的对照程序

请先写自己的版本。下面的 `relay.py` 是一份可运行的对照答案，只有受理行上的小规则，不再训练网络。这样你能看见“新输入足够区分”和“训练出一套值得采用的模型”确实是两件事。

```python
from studio import tf

look = tf.keras.layers.StringLookup(
    vocabulary=["DESK", "INDEX", "QUEUE"], mask_token="", num_oov_indices=1)
pattern = r"DESK (INDEX DESK QUEUE|QUEUE DESK INDEX) DESK"

def read(seq):
    words = tf.strings.split(tf.constant(seq))
    n = words.row_lengths()
    ids = tf.cast(look(words.to_tensor(default_value="", shape=[None,5])), tf.int32)
    raw = tf.strings.reduce_join(words, axis=1, separator=" ")
    bad = tf.reduce_any(ids == 1, axis=1)
    ok = tf.strings.regex_full_match(raw, pattern)
    reason = tf.where(n != 5, 1, tf.where(bad, 2, tf.where(ok, 0, 3)))
    edges = ids[:,:-1]*5 + ids[:,1:]
    table = tf.reduce_sum(tf.one_hot(edges, 25), axis=1)
    valid = reason == 0
    table = tf.where(valid[:,None], table, tf.zeros_like(table))
    first = tf.where(valid, ids[:,1], -1)
    review = tf.where(valid, tf.cast(first == 4, tf.int32), -1)
    return reason, table, first, review

cases = ["DESK INDEX DESK QUEUE DESK", "DESK QUEUE DESK INDEX DESK",
         "DESK INDEX DESK QUEUE DESK QUEUE", "DESK INDEX DESK NEW DESK",
         "DESK INDEX DESK INDEX DESK", ""]
r, hist, first, y = read(cases)
print("reason", r.numpy().tolist())
print("first", first.numpy().tolist())
print("review", y.numpy().tolist())
tf.debugging.assert_equal(r, [0,0,1,2,3,1])
tf.debugging.assert_equal(hist[0], hist[1])
tf.debugging.assert_equal(tf.cast(tf.where(hist[0] > 0)[:,0], tf.int32),
                          [13,14,17,22])
tf.debugging.assert_equal(first, [3,4,-1,-1,-1,-1])
tf.debugging.assert_equal(y, [0,1,-1,-1,-1,-1])
for i, s in enumerate(cases):
    for row, batch in zip(read([s]), (r,hist,first,y)):
        tf.debugging.assert_equal(row[0], batch[i])
for back, batch in zip(read(cases[::-1]), (r,hist,first,y)):
    tf.debugging.assert_equal(tf.reverse(back, [0]), batch)
print("checked", len(cases), "bytes", 32*4*25*4)
```

运行 `relay.py`。原因零、零、一、二、三、一；新增的格子是三、四、负一、负一、负一、负一；建议只有第二条是复核，第一条常规，其余负一。末尾应为 `checked 6 bytes 12800`。如果两条合格记录的相邻表反倒不相同，先看是不是把位置也编进了相邻编号。这样做也可能解决任务，但已经改变了你要反驳的旧方案，不能用它证明旧方案可用。

加一道变式：只改练习文件副本。把丙的最后一个词从 `QUEUE` 换成 `NEW`，还是六个词。受理原因应保持一，因为先查原始长度。再把丁的 `NEW` 改成 `QUEUE`，丁变成甲，应同时改变原因、第一站和建议。试着先只改输入，看到旧断言失败，再写出新答案、单独跑这两条并恢复原文件。若只改第一个失败的断言就急着宣布修好，可能漏掉另外两列仍不一致。

### 如何给自己的作业打分

先把手算纸交给同学，让他不用你的程序也能还原四个抽屉、两个首站和三类退回。若他只看到“因为顺序不同”，却说不出哪种数字表示把顺序弄丢，这一关回到那两张相邻表。再让他把题目打乱、分成单条、在开头插空行；如果同一行跟不同邻居一起提交时结果会变，就回到收件位置与按哪个方向统计。

然后让他扮演审核人，递来一份只写“合格记录全部答对”的验收报告。要求补上被退回的数量、原因、错误包是否被识别、合成题与真实标签的区别。再让他问一句：“加了那一格以后何必用模型？”你能解释本次只需要规则，以及何时值得评估模型，才算通过取舍题。仅答出程序里的六个数字，还不能证明这条线会在真实现场正常工作。

最后整理自己的 GitHub 学习证据。建议先放一页按实际顺序重跑的说明：从 `studio.py`、`bridge.py` 看行界，到 `lexicon.py`、`intake.py`、`features.py`、`book.py` 和 `drill.py` 看入口与逐格对照；接着 `train_head.py`、`wires.py`、`traces.py` 解释参数和图；再用 `counter.py`、`limits.py`、`send.py`、`open_box.py` 检查交接；最后是 `light.py` 和 `relay.py` 的替换与迁移。只提交自己核过的短脚本、必要依赖说明、合成回执和批改笔记。保留第一次猜错的理由、怎样发现、修好后哪条反例仍能保护你。

这些程序完成即退出，没有启动服务。`parcels` 下刻意放着一个会答反的练习包，绝不允许送进模型仓库的发布区。先确认自己的工作目录，保存需要的笔记；不再复跑时可在文件管理器中单独归档或清理本次独立练习目录。不要提交虚拟环境、Keras 个人配置、真实运单、生产日志或模型包。交接记录最后分三栏：本机实际跑过、按题设手算、尚未验证。能把这三栏写清楚，下一位同学才知道从哪里接着做。
