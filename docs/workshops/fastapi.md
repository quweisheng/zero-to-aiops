## 实战工作坊：地图校样只改了一行，为什么制版室把整册退了回来

### 星期一早上，桌上有一张没签字的修改单

市里的地图资料室要重印一册公开展览用的街区索引。每次出样太费纸，制版员想先在电脑上检查页码、勘误文字和校样状态。我们来写一个很小的服务，给两种人用：编辑交修改单，校对员查看校样。办公室里还有一位值班工程师，他需要知道校样卡在哪一步，但不应在运行日志里看见全部编辑意见。

先从一件谁都能做的事开始。拿张纸，在左上角写“七号图册，第四版”。下面写“起始页十二，末页十八，页眉写旧城，备注写待复核”。最后给自己画三个方框，分别叫收到材料、检查通过、已交给校对员。今天我们要学的，是看懂为什么这三个框不能拿一支笔一次勾完。

这里不需要地图专业知识。所有图册、人员和页码都虚构，不读取地图文件，不连接打印机，也不向任何系统提交真改动。用纸推演以后，我们会新建一间只存在于本机程序里的制版室。里面有真的 FastAPI 路由、依赖、校验、错误处理和响应发送过程，只有图册和外部业务部件用小道具代替。

### 第一轮改稿，纸上先出现四种不同的结果

假设每张修改单都独自从第四版开始。第一张只写“页眉改成南岸”，第二张只写“备注清空”，第三张只写“起始页改到二十”，第四张写“起始页改到二十，末页改到二十四”。规矩是页码必须是一至九十九的整数，从小到大或相等，同一段不超过十页。页眉不允许空，备注可以没有。

请先做两件事。把每张单子贴到第四版旁边，抄出改完后的整份资料。再圈出你要退回的单子。不要用后来的修改帮前面补救。

第一张改完，备注仍然是待复核。第二张改完，页眉仍是旧城，备注却没有了。第三张只看二十这个数完全合法，和旧末页十八凑到一起就颠倒了。第四张同时改变两个数，二十到二十四一共五页，可以接受。逐字段检查都可能放过第三张，按“改一格就检查一次”又可能把第四张拒之门外。

这四张纸比很多接口说明书更有用。因为第一张和第二张逼我们说清“没提”和“主动清空”有什么不同；第三张和第四张逼我们决定，什么时候检查整本册子的约束。现在把程序先放在一边，同事又来递第五张修改单，署名是另一位编辑，右上角写的还是第四版。第一张如果已经正式通过，他是否有权覆盖新页眉？这又是一个仅靠字段类型不能回答的问题。

### 这次我们沿什么路线查

第一次走进来，只练会读一封请求、得到一张回单、从错误里找到缺的那格。第二次接收部分修改，要学会先保留原来没动的字段，再判断最终结果能否成立。第三次沿着一份校样离开服务器的方向追过去：谁领材料，谁负责归还，为什么处理函数已经结束，校对员却可能连第一页都没见到。

最后把两位编辑真的安排在同一个程序里，同时读到第四版，制造一次不用靠运气就会出现的覆盖。那时再谈并发、回退、报警和容量，都会有具体的对象。要是你以前只在浏览器的文档页点过按钮，先记一句：FastAPI 可以把一组 Python 函数组织成接收和回复请求的应用，给谁改什么、在哪里确认改动，一定要由自己的规则说明白。

## 把制版室开在自己的电脑里

### 没有终端经验，先认门牌和办公桌

这里的程序用 Python 写。第一次见函数、字典或者缩进时，可以打开[Python 课](../foundation/python.md)看定义函数、导入模块和异常那几节，不用先背完语言。终端是可以输入命令的窗口，当前目录是执行命令时程序从哪里找文件。最容易卡住的不是写装饰器，而是把程序存在桌面，却在另一个项目的终端里找它。

这次路线统一用六十四位 Windows、PowerShell 和常规六十四位 Python 3.14。为了和前文练习分开，我们不用同名的 `main.py`，也不共用虚拟环境。找一个你自己能写入、没有业务文件的练习父目录，用编辑器打开该目录并新建终端。准备几百兆可用磁盘空间，首次安装需要访问组织允许的软件包源。安装好以后，本课的主实验只在本进程内调用，不需要空出八千端口，不需要启动上文的开发服务。

先运行下面三行。第一行显示当前位置，第二行确认所选解释器版本，第三行检查接下来要用的名字是否已被占用。

```powershell
Get-Location
py -3.14 --version
Test-Path -LiteralPath .\maproom
```

请确认你认得当前路径，第二行能显示 `Python 3.14` 开头的版本号，第三行是 `False`。找不到 `py` 或没有这个版本时，先到[实验起步](../experiment-start.md)确认安装；不要为了这门课卸载其他项目用的解释器。最后一行若已经是真，换一处新的练习父目录，不要清空旧的同名目录。下面分步建立课堂文件夹和专属的虚拟环境。

```powershell
New-Item -ItemType Directory -Name maproom -ErrorAction Stop
Set-Location -LiteralPath .\maproom -ErrorAction Stop
py -3.14 -m venv .venv
if ($LASTEXITCODE -ne 0) { throw '虚拟环境未建好，请先停下。' }
```

`-m venv` 让所选解释器运行创建虚拟环境的工具。`.venv` 像是给这间制版室单独配的一只工具箱。以后每次都直接点名里面的解释器，不要求运行激活脚本，不要修改机器的脚本执行策略。看到红色错误先停在当前步骤，查是否有写入权限、磁盘是否足够，以及实际位置有没有进到刚才的目录。

### 给每一个工具安排一件能查验的事情

下面固定的是本课重现实验使用的几项直接依赖，不代表它们始终适合作为生产最新组合。`fastapi` 负责把函数、参数声明、依赖和处理结果装成接口；`starlette` 提供底层的应用与响应工具；`pydantic` 负责把送来的值按声明检查并整理成对象；`httpx` 是测试时借用的调用工具；`uvicorn` 是最后选修练习里负责在本机接收网络请求的服务器。主线不必启动它。

```powershell
.\.venv\Scripts\python.exe -m pip install --only-binary=:all: fastapi==0.162.4 starlette==1.10.0 pydantic==2.14.3 httpx==0.28.1 uvicorn==0.56.0
if ($LASTEXITCODE -ne 0) { throw '安装失败，不进入课堂程序。' }
.\.venv\Scripts\python.exe -m pip check
.\.venv\Scripts\python.exe -c "import sys, fastapi, starlette, pydantic, httpx, uvicorn; print(sys.version.split()[0], fastapi.__version__, starlette.__version__, pydantic.__version__, httpx.__version__, uvicorn.__version__)"
```

`pip` 是这里用的安装工具。两个等号是指定确切版本，`--only-binary=:all:` 要求可直接安装的构建包，不让初学者先绕去搭编译环境。`pip check` 应提示未发现依赖冲突，最后一行顺次打印解释器和五项工具的版本。工作坊实跑的解释器是 3.14.5。若组织镜像缺包，核对版本与系统架构，按要求申请可用源；不要关闭证书校验，也不把一个安装到一半的目录混进正式项目。若要完整重现环境，再执行 `.\.venv\Scripts\python.exe -m pip freeze`，把本课环境的完整版本清单核对后保留到自己的记录里。

用这套组合导入 `TestClient` 时可能看见 `StarletteDeprecationWarning`，提示使用当前 `httpx` 适配的方式将被淘汰。这和下文故意制造的业务错误不同。先看程序是否继续、断言是否通过，再把这条提醒和实际版本一起记录。我们固定它是为了给今天的行为找一个明确参照，不是鼓励长期压住警告。接新版本要读[测试客户端说明](https://starlette.dev/testclient/)并单独跑本课的交接、错误和流式用例。

### 四条约定能帮你省掉半小时

后面每个文件都保存在 `maproom`，和 `.venv` 平级，使用普通的 UTF-8 文本编码，别把围栏、命令行提示或输出一并贴进去。扩展名要是 `.py`，不是 `.py.txt`。别把自己的文件叫 `fastapi.py` 或 `httpx.py`，否则导入时可能先找到自己。章节之间保留已经创建的文件，有的会被下一节当作模块使用。每段命令从这一目录执行，退出程序后再进入下一段。

每个主实验的校样和计数都在内存里，程序正常结束即释放。看到 `AssertionError` 表示某种实际结果没通过练习预先写下的检查，保留最早出错的位置再看本节的说明。执行示例请按文中普通模式运行，不要用会跳过断言的优化选项。断言是我们给测试判卷用的，不负责真实用户的授权或输入拦截。

## 基础实验：从一张纸找到处理它的函数

### 柜台小测：三个七，是不是同一个七

编辑问“能帮我查七号吗”，你总要问清是七号图册、只看第七页，还是第七次校对。网络请求也有不同的放置位置。今天约定图册号放在地址路径里，因为它决定要看哪本。只看其中哪些页，放在问号后面的查询部分。谁送来的这批材料，另用请求头标注桌号，便于核对。桌号只供课堂观察，自己填上校对桌三个字可不代表你有校对权限。

`GET` 是超文本传输协议里请求读取的动作。`/books/7?page=12&page=15` 这行地址读成“取七号图册，只看第十二、第十五页”。问号开始的是附加条件，`&` 连接两个条件，同名条件出现两次。这里允许页面不连续，按来单顺序列出；不提页码就看全部。我们先不画页面，直接在程序里扮演这个来敲门的人。

新建 `shelf.py`。先找最后一个缩进块，那里既有五次正常或故意填错的调用，也有对接口说明的检查。再回到上面找谁接它们。预判一下，第七号图册存在但第七页不属于这份校样时，错误会从哪儿来？

```python
from typing import Annotated
from fastapi import APIRouter, FastAPI, Header, HTTPException, Query
from fastapi.testclient import TestClient

app = FastAPI()
books = APIRouter(prefix="/books")
seen = []

@books.get("/today")
async def today():
    return {"books": [7]}

@books.get("/{book_id}")
async def select_pages(
    book_id: int,
    page: Annotated[list[int] | None, Query()] = None,
    x_desk: Annotated[str, Header()] = "visitor",
):
    seen.append((book_id, page))
    if book_id != 7:
        raise HTTPException(404, "no_book")
    pages = list(range(12, 19)) if page is None else page
    if not all(12 <= p <= 18 for p in pages):
        raise HTTPException(422, "outside_proof")
    return {"book": book_id, "pages": pages, "desk": x_desk}

app.include_router(books)

if __name__ == "__main__":
    with TestClient(app) as c:
        for path, want in [
            ("/books/today", 200),
            ("/books/7?page=15&page=12", 200),
            ("/books/7?page=abc", 422),
            ("/books/7?page=7", 422),
            ("/books/8", 404),
        ]:
            r = c.get(path, headers={"X-Desk": "A7"})
            print(path, r.status_code, len(seen), r.json())
            assert r.status_code == want
        assert seen == [(7, [15, 12]), (7, [7]), (8, None)]
        assert c.post("/books/7").status_code == 405
        spec = c.get("/openapi.json").json()
        op = spec["paths"]["/books/{book_id}"]["get"]
        places = sorted((p["name"], p["in"]) for p in op["parameters"])
        print(places)
        assert places == [("book_id", "path"), ("page", "query"),
                          ("x-desk", "header")]
```

执行 `.\.venv\Scripts\python.exe shelf.py`。每次看一行，先读地址，再读状态码，第三个数是到那一刻为止进过选页函数几次，最后才看返回的内容。`seen` 是我们故意放在入口的铅笔记号，只记合成数据。输出太长先把最后的详情折起来，你应该能写下这样一张表。

|发出去的材料|状态码|累计进过选页函数|是谁决定的结果|
|---|---:|---:|---|
|今天有哪些图册|200|0|另一个函数直接答了|
|先看十五再看十二|200|1|选页函数看见已转换的整数列表|
|只看字母组成的页码|422|1|请求参数没法按整数检查，选页函数未执行|
|只看第七页|422|2|整数没问题，由业务函数认定越界|
|看八号图册|404|3|地址结构匹配，函数里没找到这本|

最后还有一个不打印但很有用的断言。`POST` 是另一种动作，发到已经声明读取的七号地址，这里会得到方法不允许的 `405`。如果你误把自己余下所有请求都写成提交动作，改再多次页码也不会变成正常读取。

### 跟着第二行把代码倒着念一遍

`c.get` 用测试客户端发出读取请求。这个客户端让应用在测试进程里按网络应用的约定接收消息，没开网络端口。`with` 管理进入和退出，后面会亲眼看到这两步的价值。`r.status_code` 是状态码，`r.json()` 把回复里的结构化文本读成可以在 Python 里访问的列表、字典等对象。这份文本格式叫 JSON，简单理解就是用约定好的符号把一组有名字的值写下来，换一种语言的程序也能按规则读。

收到请求，应用先找路由。`APIRouter` 是把同一类地址组织起来的路由器，前缀 `prefix` 让这两项都从 `/books` 开始。写在函数正上方的 `@books.get` 是装饰器，意思是把哪种动作、哪条地址交给下面这个函数。花括号里的 `book_id` 是要从路径取出的名字。最后 `include_router` 把这一组交给应用。只写路由器没把它接进去，测试找不到对应地址，应先看接口清单，不必怀疑图册没放进数据库。

处理函数的参数像是分拣表。`int` 指整数；`list[int]` 表示一串整数；中间的竖线加 `None` 允许这里没有值。`Annotated` 把普通类型和框架需要的附加说明放到一起，`Query()` 明确从查询部分取这串数，后面的 `= None` 才是没填时的默认值。只说允许为空，不写默认值，不等于允许省略。一旦收到 `page=`，这就不是没填，而是送来一个空字符串，要走整数检查。

另一个参数 `Header()` 规定去请求头找。变量名里的下划线默认会对应头名里的连字符，因此程序写 `x_desk`，测试写 `X-Desk`，无需传一项叫 `x_desk` 的查询参数。请在原有断言之后、仍在 `with` 内同一缩进处，单独加一行 `assert c.get("/books/7?x_desk=B").json()["desk"] == "visitor"`，不要改原来的请求循环。重新运行，函数这次没有收到请求头，使用默认桌号 `visitor`。注意这里没有禁止多余的查询条件，拼错 `page` 也可能照样成功，却回给你整段。对影响筛选范围的接口，先明确是否应当拒绝未知条件，并单独为错别字写测试。

`async def` 表明这是个异步函数，运行时可以在明确的等候点把执行机会让给别的工作。我们这段没什么需要等候的，不会仅凭这两个词就让一段很慢的计算自动跑到别处。函数内 `range(12, 19)` 不含末尾的十九，`all` 问每个页码是否都在校样里。业务上决定退单时用 `raise HTTPException`，也就是抛出一份交由框架转成错误回复的说明，不能写成把异常对象当成普通结果返回。

### 为什么两个错误同为四二二，检修人却不同

看字母那行，错误详情里的 `loc` 表示位置，靠前的 `query` 指查询条件，`page` 是参数名，后面的数字指列表中从零开始的下标。若请求是 `?page=12&page=abc`，出错的是第二项，下标是一。再看越界那行，`detail` 只是一段我们自己写的业务代号。遇到前一种先查发出请求的组件是不是把页码和章节名混在一起；后一种要去核对编辑看的版本和当前页码范围，有时两边整数都没填错。

最后那几行去读 `OpenAPI`，也就是机器可读的接口说明。`paths` 下面按地址和动作找到读取图册的操作，`parameters` 列出它的参数，`in` 表示从哪里取。断言不仅检查参数名字，还检查位置。如果有人说“只是重构了一下，前端不用改”，不妨先比较这张表，再拿旧请求重放。表里不会自动列出今天只有七号有库存，也不能代替手写的业务用例。

这个练习的一个限制值得现在记下：选页函数没进，不等于请求期间没有其他代码做事。路由前可以有统一处理逻辑，选页前还可以有人领材料。先把这张三次入场的表收好，等学会依赖再回来改判。

## 说明书里明明有这条路，为什么敲不开门

### 让“今天”误闯图册号窗口

在办公室里，写着“任意来件”的篮子如果摆在专用收件箱前，前台可能把写着“今天”的信也顺手扔进去。路由有个相似的地方：只要前面有对本次路径和动作都匹配的规则，就不能指望后面那条看起来更具体的规则来救场。

新建 `doors.py`，三间制版室用的是同一组处理函数，只改变地址的登记方式。先别修改上一个文件。想一想，`book_id: int` 已经说了要整数，为什么还有可能拦住“今天”？

```python
from fastapi import FastAPI
from fastapi.testclient import TestClient
from shelf import today, select_pages

def room(mode):
    app = FastAPI()
    path = "/books/{book_id:int}" if mode == "narrow" else "/books/{book_id}"
    pairs = [(path, select_pages), ("/books/today", today)]
    if mode == "first":
        pairs.reverse()
    for path, handler in pairs:
        app.add_api_route(path, handler, methods=["GET"])
    return app

if __name__ == "__main__":
    for mode, want in [
        ("wide", [422, 422, 200]),
        ("first", [200, 422, 200]),
        ("narrow", [200, 404, 200]),
    ]:
        with TestClient(room(mode)) as c:
            paths = c.get("/openapi.json").json()["paths"]
            assert "/books/today" in paths
            got = [c.get("/books/" + key).status_code
                   for key in ["today", "east", "7"]]
            print(mode, got)
            assert got == want
```

执行 `.\.venv\Scripts\python.exe doors.py`。每个列表从左到右依次是今天、英文单词、数字七。第一间 `wide` 表示入口较宽，结果是四二二、四二二、成功。第二间 `first` 把专门的地址移到前面，第一列变成成功。第三间 `narrow` 从入口收紧，第一列也成功，可第二列变成了四零四。每间都能在说明里查到今天的地址。

这次没有写装饰器，改用 `add_api_route` 逐条登记路径、处理函数、允许的动作，便于只改一次顺序。普通花括号先接住一段路径，然后才按函数参数的要求转成整数。`today` 落到这一步已经被选中，转换失败不会倒退到候选名单里换一个函数。`{book_id:int}` 里的冒号则把整数形式的限制前移到路径匹配阶段。英文单词过不了这道门，又没有别的匹配，得到未找到路由的四零四。

你现在已经遇见两种四零四。上节八号经过了选页逻辑，业务上没找到；这里的英文单词连对应逻辑也没进。检索日志时，应先区分匹配到的路由模板、实际进入的处理阶段，再追查数据。别把地址里每个图册号、每个错别字都当成一个监控标签；陌生路径集合可以用统一的未匹配桶计数，必要时在受控的诊断记录里按请求标识回查。

### 两个修法对老客户并不等价

我如果只问“今天能不能用了”，后两间都合格。可老编辑软件一直把图册号格式不对识别成四二二，弹出“请输入数字”；碰到四零四就删掉本地的快捷入口。改成第三间，旧软件发送 `east` 时会做出完全不同的动作。如果原有约定是按第二间处理，先把固定门牌排在通用门牌前，并加一条顺序回归测试，风险可能更小。

进一步想一想，负号、前导零、末尾斜线、历史别名是不是都归一个版本来解释？路径转换器只认它实现的那一套写法，并不会完整继承你以为整数具有的全部含义。拿旧版本已有的合法集和拒绝集逐项跑，别只测一个 `7`。可以对照[路径顺序与转换器](https://starlette.dev/routing/)和[FastAPI 路径参数](https://fastapi.tiangolo.com/tutorial/path-params/)看两个阶段各管什么。

排这个故障要清理的不是缓存。退出 `doors.py`，三份路由表随进程消失；下一步仍然导入我们需要的原始函数。若第一间没出现预期错误，打印实际传给 `add_api_route` 的顺序，查是否无意中把两个模式都反转了。若连导入都失败，先单独跑 `shelf.py`，确认两个文件确实在同一目录、文件末尾的测试仍放在 `if __name__ == "__main__"` 下。这个条件让文件只有被当作主程序执行时才跑自己的测试。

## 修改单外面有没有信封，会改变谁能读懂它

### 同一支笔写了两个函数，旧软件已经不能用了

编辑刚学会发送 `{"title":"南岸"}`。开发者为了把改动原因也记下来，给函数签名加了一个可选的正文参数，心想“可选的东西不填就好”。先别同意，试试旧请求。下面 `Body` 指请求正文，`BaseModel` 是一份用字段名和类型描述材料的模型。在今天这套写法里，模型参数默认从正文取；简单的字符串参数如果没有路径同名占位或别的来源声明，通常会从查询部分取。

新建 `envelope.py`。我们把三种候选合同临时分配到三个不同地址，便于同时比较，不是在教生产接口同时开放这三个版本。

```python
from typing import Annotated
from fastapi import Body, FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel

app = FastAPI()

class Label(BaseModel):
    title: str

@app.post("/plain")
async def plain(sheet: Label, reason: str | None = None):
    return [sheet.title, reason]

@app.post("/wrapped")
async def wrapped(sheet: Annotated[Label, Body(embed=True)]):
    return [sheet.title, None]

@app.post("/pair")
async def pair(sheet: Label, reason: Annotated[str | None, Body()] = None):
    return [sheet.title, reason]

if __name__ == "__main__":
    flat = {"title": "南岸"}
    nested = {"sheet": flat}
    with TestClient(app) as c:
        for path, data, want in [
            ("/plain", flat, 200),
            ("/wrapped", flat, 422),
            ("/wrapped", nested, 200),
            ("/pair", flat, 422),
            ("/pair", nested, 200),
            ("/pair", {**nested, "reason": "重印"}, 200),
        ]:
            r = c.post(path, json=data)
            print(path, r.status_code, r.json())
            assert r.status_code == want
        r = c.post("/plain", json={**flat, "reason": "重印"})
        assert r.json() == ["南岸", None]
        r = c.post("/plain?reason=reprint", json=flat)
        assert r.json() == ["南岸", "reprint"]
```

执行 `.\.venv\Scripts\python.exe envelope.py`。看六行的状态码应该是成功、失败、成功、失败、成功、成功。尤其注意第四行。没有交改动原因本身合法，可两个正文参数需要先按各自的名字拆开。应用在外层找 `sheet` 这只信封，原来的平铺结构没有它。第五行仍然没给原因，只给图册加了这层，立刻能用。第二、三行则说明即使只有一个模型，主动指定 `embed=True` 也会要求它在外层有自己的名字。

`json=data` 是让测试客户端把字典按约定的文本格式送入正文，相应标明内容类型。`{**nested, "reason": "重印"}` 中的两颗星把旧字典里的条目展开，接着增加一个同层的原因。外层写错了，里头的标题再正确也不能自动把层次补回来。读错误位置时，`body` 指正文，紧跟着 `sheet` 就是标出了缺失的那一层。

### 更隐蔽的失败会返回成功

观察结尾的两个断言。第一个只往正文塞了原因，程序确实返回南岸，却把原因回成了空值。我们既没有在 `Label` 中声明这个字段，也没有要求拒绝多余字段，模型默认忽略了这项。另一方面 `plain` 函数单独声明的原因是从查询部分来的。它没收到，所以用了默认值。第二个断言将一个合成的英文原因放在正确的位置，才能看见它回来。

这条实验不是建议把真实编辑意见往地址栏搬。查询条件可能被浏览器历史和网关日志保留。若按业务要求原因要随修改单一起收，比较平滑的做法是给平铺模型本身增加一个默认可省略的原因字段，保留旧正文形状；若有更大变更需求，再设计明确的新合同并安排迁移期。要是给原本宽松的模型加“拒绝多余字段”，历史上夹带无关信息的客户端也可能突然报错，先盘点约定和实际调用。

测试时别只写“状态码是两百”。至少再断言原因是否被接收、有没有记错字段、旧客户端没有的新项会得到什么结果。接口说明里看 `requestBody` 下的内容类型和 `schema`，即正文结构约定；若看见 `$ref`，按引用去定义区找真实的字段、必填项和嵌套关系。可以拿[多正文参数的官方例子](https://fastapi.tiangolo.com/tutorial/body-multiple-params/)和这三份外包装对照。自己复印一组时，如果返回了成功却少一个值，先画出程序在地址、信封和正文里各找过什么，再回去改模型。

## 给第四版动笔之前，怎样保存“没说过”的证据

### 找一张废纸，把两种表格分开画

完整的校样必须随时能读。把页眉撕掉或者把末页变成空，它就不再是合格校样。修改单却不需要每项都填，写一句“备注删掉”足够交代来意。所以我们先不接网络请求，专门写两种 Python 对象。第一种 `Sheet` 描述一页完整的资料，第二种 `Correction` 描述这次要求动哪些格子。

新建 `edition.py`。前半定义规矩，后半 `merge` 表示把动过的格子铺在旧表上。末尾故意做一次不安全的抄写，观察它究竟检查了什么。程序只用本课的虚拟数据。

```python
from typing import Annotated, Self
from pydantic import BaseModel, ConfigDict, Field, ValidationError, model_validator

Page = Annotated[int, Field(ge=1, le=99)]
Heading = Annotated[str, Field(min_length=1, max_length=16)]
Memo = Annotated[str, Field(max_length=40)]

class Form(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid",
                              str_strip_whitespace=True, frozen=True)

class Sheet(Form):
    first: Page
    last: Page
    title: Heading
    note: Memo | None

    @model_validator(mode="after")
    def ordered(self) -> Self:
        if not 1 <= self.last - self.first + 1 <= 10:
            raise ValueError("bad_span")
        return self

class Correction(Form):
    first: Page | None = None
    last: Page | None = None
    title: Heading | None = None
    note: Memo | None = None

base = Sheet(first=12, last=18, title="旧城", note="待复核")

def merge(old: Sheet, change: Correction) -> Sheet:
    delta = change.model_dump(exclude_unset=True)
    return Sheet.model_validate({**old.model_dump(), **delta})

if __name__ == "__main__":
    absent, cleared = Correction(), Correction(note=None)
    assert absent.note is None and cleared.note is None
    for row in [absent, cleared, Correction(title=" 南岸 ")]:
        print(row.model_fields_set, row.model_dump(exclude_unset=True))
    assert not cleared.model_dump(exclude_none=True)
    assert not cleared.model_dump(exclude_defaults=True)
    assert merge(base, absent) == base
    assert merge(base, cleared).note is None
    assert merge(base, Correction(title=" 南岸 ")).note == "待复核"

    copied = base.model_copy(update={"first": 20})
    print("copied", copied.first, copied.last)
    assert copied.first > copied.last
    try:
        merge(base, Correction(first=20))
    except ValidationError as e:
        print("checked", e.errors()[0]["type"])
    else:
        raise AssertionError("bad_span slipped through")
    assert merge(base, Correction(first=20, last=24)).last == 24
```

执行 `.\.venv\Scripts\python.exe edition.py`。前两行分别以空集合 `set()` 和只含 `note` 的集合开头，旁边是空字典和 `{'note': None}`。第三行标题的两端没有空格。倒数第二行居然能打印 `copied 20 18`，最后一行才是 `checked value_error`。全段没有抛到终端的异常是对的，因为我们预先写好程序接住了这次应该出现的拒绝。若末行变成 `bad_span slipped through`，先查完整表格还有没有经过 `model_validate`，再核对页数公式。

### 从第一列到最后一列读规则

`Page` 不是替图册新造了个数字系统，而是给重复用到的整数范围起个短名字。`Field` 给这格附约束；`ge` 是大于或等于，`le` 是小于或等于。`Heading` 要求标题至少一个字符，最多十六个。`Memo` 最多四十个。这些是课堂合同里的字符串长度，不等于打印出来占几个字宽。涉及排版还要用实际字体、换行和渲染结果复核，不能向排版员承诺十六个字符肯定装得下。

`Form` 把共用规则集中起来，下面的两类表格继承这些规则。`strict=True` 让这里的页码按整数严格检查，正文里带引号的 `"20"` 不是数值二十；`extra="forbid"` 让错拼或没声明的字段报错，编辑不能擅自塞进一个表示通过审批的字段。`str_strip_whitespace` 去掉首尾空白，纯空格标题不再能混过最短长度检查。`frozen=True` 阻止普通的字段重新赋值，让我们习惯于产生一个新版本。以后若字段里装了一份可变列表，外层禁止赋值不代表列表内容也变成了只读。

`Sheet.note` 看起来也允许 `None`，但它没有默认值，创建完整对象时仍要求你说明这格是什么，可以明确说没有备注。修改单恰好相反，所有字段都能不交。这么设计还有个代价：单看修改单，显式把标题写成空值也会先过关，合入整表时才会被拒绝。要把这种两级约束写入接口说明和错误示例，不能只展示一张自动生成的参数表就让编辑猜。

`model_validator` 是检查整张表的钩子；`mode="after"` 表示在各字段先通过后再检查组合。`self` 是这次组成的新表，成功要返回这个对象，`Self` 是这类返回值的类型说明。页数为什么加一？十二到十二也要印一页。请试算本次若只把末页改成二十一，十二到二十一恰好十页，允许；改成二十二就越界。若有人只写 `last - first <= 10`，不但会多放进一页，还会让倒序的负数通过。

### 空值后面有一串脚印

第一行和第二行对象的 `note` 属性看起来都是 `None`，只取属性值就没法分辨来意。`model_fields_set` 记录对象上明确设置过的字段。`model_dump` 负责按指定规则导出字典，`exclude_unset=True` 表示不交出未设置的那些。这里每次都用刚收到的、未被二次加工的修改单。若先把所有默认值都导出来再造一个新对象，第二次构造很可能把原来没交过的字段也当成显式设置了。

为什么不换成 `exclude_none` 呢？它只看值是不是空，连编辑明确要求的清空也抹掉了。`exclude_defaults` 比较的是和默认值是否相等，在备注默认就是空的情况下会犯同样的错。举个迁移例子：下一版如果加一个“是否带插页”的开关，默认关闭，编辑可能恰好想把原来打开的开关恢复成关闭。按默认值丢字段，也会错过这条明明白白的指令。

### 复印一份和验收一份不是同一个动作

`model_copy(update=...)` 接收给定的新值，今天这条复印路径不会替你把这些更新重新按整套规则验一遍。第四版是真的、修改单上的二十也是真的，复印品却出现了二十到十八。即使一开始就把对象设为禁止赋值，也阻止不了一份不合法的新拷贝。读[FastAPI 部分更新示例](https://fastapi.tiangolo.com/tutorial/body-updates/)要分清它示范的场景，再看 [Pydantic 对模型复制的约定](https://docs.pydantic.dev/latest/api/base_model/#pydantic.BaseModel.model_copy)，别把示例默认的信任条件顺手带回自己的项目。

我们这里有跨字段约束，所以使用普通字典展开，旧值先放，明确要求修改的值后放，重名位置以后者为准。最后把这份字典当作新的外部材料，交给 `Sheet.model_validate`。故意用字典，是因为把已经构造好的同类模型直接传回去，能否重新检查还与实例再验证配置有关。无论收到的字段各自多可信，这一步要证明的是拼在一起还能不能成立。

再补一个边界：这是一张平表。哪天标题变成分中文、英文两个子项的字典，旧值有两种文字，新单只带中文，上面的展开会替换整个标题项，不能自动保留英文。子对象、列表元素、显式删除都得重新约定。能在纸上说清每一种变化，你才有资格决定是合并一层、合并多层，还是只允许整组替换。

## 现在让编辑真的交一次修改单

### 一次成功究竟承诺了什么

还记得开头的三个方框吗？这一步只承诺修改单通过检查，程序里这张表已经换了。我们没有磁盘存档，没有通知校对员，进程结束就回到第四版。为避免误会，先把今天这张收条定下来：回给编辑图册号、当前版号、首末页和页眉。不在这张公共回单里附上内部备注。空单拒绝；提交了明确字段、但改完和当前信息相同，则正常回原版号，不制造空白修订。

`PATCH` 是这里表示对现有资源做部分修改的动作。今天的正文是我们约定的字段对象，不是任意标准补丁格式的完整实现。要求编辑另外用 `X-Revision` 请求头说清根据哪一版改，里面放正整数的文本形式。如果服务器已经是另一版，拒绝这次写入并让编辑先对照。用 `409` 表达这项自定义的状态冲突，没有在这里实现其他预条件协议。

新建 `desk.py`。这次先找处理函数上下的两个出口：拒绝时抛出的错误和成功时交给响应模型的字典。把每个错误旁边都画一根线，确认它们发生在换旧表之前。

```python
from typing import Annotated
from fastapi import FastAPI, Header, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel, ValidationError
from edition import Correction, Heading, Page, base, merge

class Receipt(BaseModel):
    book: int
    revision: int
    first: Page
    last: Page
    title: Heading

def make_app():
    app = FastAPI()
    app.state.record = (4, base)

    @app.patch("/books/{book_id}", response_model=Receipt)
    async def patch(
        book_id: int, change: Correction,
        x_revision: Annotated[int, Header(ge=1)],
    ):
        if book_id != 7:
            raise HTTPException(404, "no_book")
        rev, old = app.state.record
        if rev != x_revision:
            raise HTTPException(409, "refresh_first")
        if not change.model_fields_set:
            raise HTTPException(422, "no_change_requested")
        try:
            new = merge(old, change)
        except ValidationError as exc:
            raise HTTPException(422, "invalid_combination") from exc
        if new != old:
            rev += 1
            app.state.record = (rev, new)
        return {"book": book_id, "revision": rev, **new.model_dump()}

    return app

def send(c, data, rev=4):
    headers = {} if rev is None else {"X-Revision": str(rev)}
    return c.patch("/books/7", headers=headers, json=data)

if __name__ == "__main__":
    for data, expected, want_rev in [
        ({"title": "南岸"}, 200, 5),
        ({"note": None}, 200, 5),
        ({"first": 20}, 422, 4),
        ({"first": 20, "last": 24}, 200, 5),
        ({}, 422, 4),
        ({"title": "旧城"}, 200, 4),
        ({"title": None}, 422, 4),
        ({"title": "  "}, 422, 4),
        ({"last": "21"}, 422, 4),
        ({"revision": 40}, 422, 4),
    ]:
        app = make_app()
        with TestClient(app) as c:
            r = send(c, data)
            current, sheet = app.state.record
            print(data, r.status_code, current, sheet.note)
            assert (r.status_code, current) == (expected, want_rev)
            if expected == 200:
                assert "note" not in r.json()
                assert r.json()["revision"] == current
            if current == 4:
                assert sheet == base
            assert sheet.note == (None if "note" in data else "待复核")

    app = make_app()
    with TestClient(app) as c:
        assert send(c, {"title": "南岸"}, None).status_code == 422
        assert send(c, {"title": "南岸"}).status_code == 200
        assert send(c, {"note": None}).status_code == 409
        assert app.state.record[1].note == "待复核"
        assert send(c, {"note": None}, 5).status_code == 200
        rev, doc = app.state.record
        print("final", rev, doc)
        assert (rev, doc.title, doc.note) == (6, "南岸", None)
```

执行 `.\.venv\Scripts\python.exe desk.py`，先只看最上面的四行。每行左边是请求，后面依次是退单与否、版号、内存里的备注。第一行通过到第五版，备注还在；第二行第五版备注已经空；第三行退回而且仍在第四版；第四行通过到第五版。这和我们最初的四张纸应该逐格相同。下面几行特别看一下同名页眉仍在第四版、空白标题没混进来、编辑不能在正文擅改版号。最后一行才是同一份数据上发生的连续交接，结束在第六版。

### 为什么不把应用一放在文件开头就用到底

`make_app()` 是创建应用的函数。先给它一个应用对象，`app.state` 是框架留给应用放自己数据的地方；我们用 `record` 存一对值，左边版号，右边校样。每建一个应用，都会装入第四版作为初态。完整表的字段在这个例子里也都不会被原地修改。于是十张单的对照可以相互独立，最后再故意只建一个应用来试连续改稿。

如果把创建应用移到循环外，第二张单会基于过期的第四版交进来。它可能不是备注处理有问题，而是你先让第一张单改了环境。一条失败用例单跑能过、跟着一批用例跑就错时，先查是不是在共用进程级对象、测试替身、时间或者环境变量。遇到这类问题，反复调整执行顺序只会把真正的依赖藏得更深。

`send` 是测试帮手，负责把版号放到对的位置。`headers={}` 表示根本不送这个请求头，和送一个字符序列 `None` 不是一回事。请求头天然以文字传入，`Header(ge=1)` 让程序先按整数转换，再查至少为一。它和正文里严格整数的约定不同。先原样发出一条旧合同的请求，再分别去掉头、送零、送旧号，能观察到“缺材料”“值不合规”“合法但过时”三种不同原因。

### 两层拒绝和一层还没处理的危险

框架会先检查能否构成 `Correction`。例如拼写错误和文字页码会在这里受阻。进了函数，才有机会在记录存在、版号一致、有明确改动的条件下进行合并。这里只在调用 `merge` 的小范围里接住预期的 `ValidationError`，把这份合成表在整体验收时遇到的问题映射为固定代号。`from exc` 让程序内部仍有错误关系可追踪，不等于可以把包含完整原始输入的异常栈倒进面向所有人的日志。

为什么不写个大口袋把所有异常都回成“用户填错”？存储连接故障、程序写错字段名、响应组装缺项，都不该让编辑反复改标题。即使同为校验异常，假如真实数据源可能已经损坏，也要先在读取边界检查旧表自身，坏老数据隔离上报；确认旧表合规、问题确由候选改动造成，再认定是来单错误。这节初态来自已经检查过的对象，因此才可以做上面的简化。

最后还缺少一项关键保证。在这一小段处理函数中，检查版本和改记录之间没有交还执行权的等候点；这不足以向外部承诺跨线程、跨进程或跨数据库连接的并发正确。不要用最后那串先成功再冲突的断言证明两位编辑同时动笔也没事。我们后面会给两人安排一个明确的同时读完时刻，让这件事暴露出来。

## 故障注入：成功回单里多了一句内部批注

### 把前一节没打印的回单摊开

编辑说：“我明明看见你在最后返回了整个字典，为什么我的回单上没有备注？”很好，这说明他在跟着你走数据路径。上节 `return` 后面的展开确实把内部字段都带到了函数出口。但是在一般返回值这条路上，函数出口和网络出口还隔着一步。`response_model=Receipt` 是告诉 FastAPI，正常回复需要整理成收条形状。

咱们动一次很像真实改造的手术。一位同学想多塞一个回单来源标志，索性亲手创建一份带请求回复头的完整响应。还有一位同学只给框架提供的响应对象加一个头，交回原来的字典。谁改动后的回单仍符合约定？再加一份漏填页眉的回单，看看谁收到报错。

新建 `window.py`。文件里的 `note` 仍是那句虚构的“待复核”，不要替换成真实内部资料。`/raw` 和 `/bad` 是只供测试的两个反例，不要把它们接进线上应用。

```python
from fastapi import FastAPI, Response
from fastapi.exceptions import ResponseValidationError
from fastapi.responses import JSONResponse
from fastapi.testclient import TestClient
from desk import Receipt
from edition import base

app = FastAPI()

def row():
    return {"book": 7, "revision": 4, **base.model_dump()}

@app.get("/normal", response_model=Receipt)
async def normal(response: Response):
    response.headers["X-Window"] = "north"
    return row()

@app.get("/raw", response_model=Receipt)
async def raw():
    return JSONResponse(row(), headers={"X-Window": "south"})

@app.get("/bad", response_model=Receipt)
async def bad():
    item = row()
    del item["title"]
    return item

if __name__ == "__main__":
    with TestClient(app) as c:
        for path, has_note in [("/normal", False), ("/raw", True)]:
            r = c.get(path)
            print(path, r.status_code, r.headers["X-Window"], sorted(r.json()))
            assert r.status_code == 200
            assert ("note" in r.json()) == has_note
        spec = c.get("/openapi.json").json()["paths"]
        def contract(path):
            ok = spec[path]["get"]["responses"]["200"]
            return ok["content"]["application/json"]["schema"]
        assert contract("/normal") == contract("/raw")
        try:
            c.get("/bad")
        except ResponseValidationError as exc:
            print("raised", exc.errors()[0]["loc"])
        else:
            raise AssertionError("missing field did not fail")
    with TestClient(app, raise_server_exceptions=False) as c:
        r = c.get("/bad")
        print("observed", r.status_code)
        assert r.status_code == 500
```

执行 `.\.venv\Scripts\python.exe window.py`。第一行是北窗、两百，没有 `note`；第二行是南窗、两百，却出现了 `note`。两份说明书在成功响应结构上长得一样。第三行显示错误位置指向回复里的 `title`。最后一行是五百。现在试着向一个不写程序的人解释：为什么说明相同、状态相同，最后却要对其中一个柜台停用这项改动？

### 先问这张纸交回来时，是原料还是封好的成品

北窗拿到的 `response` 可以先写上一些附加信息。它最终交回的仍是普通字典，框架会对照返回模型整理内容，按这次定义的模型保留该给的字段。收条的模型没有采用上节修改单的“多一个字段也不行”策略，所以这里多带的内部备注被滤掉。若你改变了输出模型的额外字段策略，也需要重新验证会拒绝、忽略还是放行。

南窗亲自创建 `JSONResponse`，这是已经组装好的响应对象。框架可以把它直接交出去，不再经由普通返回值的模型检查与整理。你看到 `response_model` 还写在函数上方，自动生成的成功说明也还在，但这不代表运行时有第二个人替你拆封重装。对照[返回模型的处理](https://fastapi.tiangolo.com/tutorial/response-model/)和[直接返回响应对象](https://fastapi.tiangolo.com/advanced/response-directly/)，把两条路分开记。

更稳妥的做法是让手里的原料本来就尽量少。如果这个读取接口只需要三项业务数据，就向存储请求那几项，按允许公开的字段构造回应。普通回复再配上清楚的输出模型；确实需要自己封装时，也要先从内部对象明确构造对外对象，核对可见字段，按正确方式转换成能编码的值，然后才交给响应类。尤其当内部数据含日期、金额或自定义类型时，不要以为整个对象随手放进字典就一定能变成合法的回复。

把北窗那一段换到南窗，改成接受 `response: Response`，写头、返回普通字典，再把南窗预期的 `True` 改成 `False`。先单独改预期而不改实现，确认断言会红；改完再跑到绿色。为了防止下次新增别的内部字段又漏出去，正式合同测试可以直接比较返回键的完整集合，连同嵌套对象的键一起检查。只盯一个叫备注的字段，挡不住另一个新名字从旁边经过。

### 为什么最后一次要换一个测试客户端

坏回单缺少必须的标题，属于服务器没履约。编辑根本没有提交一个标题，我们不能叫他回去把读取请求的标题补上。默认测试客户端会把应用抛出的异常重新交给测试代码，所以第一轮我们能直接抓到 `ResponseValidationError`，去看它指的是哪部分。把 `raise_server_exceptions` 设为假，测试的重点才变成客户端在这套默认错误处理下能看见什么状态。这是两种取证视角，设置成假没有修好服务器，生产也不该为了让前端“看清楚”就公开内部异常详情。

再仔细想一次。如果这个缺项发生在上节写入函数中，记录已经换成了第五版，到发送回单时才出错。编辑只得到了五百，能不能认定修改没发生？不能。应该先按图册、版本、经授权可见的修改凭据查当前状态；若设计允许重复提交，要有可追溯的操作编号和相应的确认机制。只把“捕获错误，统一重试三次”写进工具，可能把一次回单失误升级成多次业务动作。

遇到真有内部内容从南窗流出的事故，也不要只发布修复就宣布结束。先收窄或停掉这条回复路径，保留最少必要的处置证据，由有权限的人员按版本、调用方、时间段排查哪些响应带了额外字段，再核查代理留存、错误采集和二次导出的范围。例子只说明两种返回方式会产生不同内容，并没有证明任何真实用户读到过真实资料。

## 同一张修改单，两个工位为什么只领到一个流水号

### 从“谁要这块材料”理解依赖

校对员拿到一张纸之前，需要签收员给出流水号，复核员还要把这个号印在附件角上。若两个岗位各领一张号码，事后可能找不到同一次办理的全部记录。你当然能在每个处理函数里自己写“先领号，把号给两人，等两条记录回来”。可十个窗口这样抄十遍，漏掉一次怎么办？

FastAPI 的依赖处理给了另一个组织办法。用 `Depends` 声明自己需要谁提供什么。等应用真的接到请求，框架会去执行这些提供者，把结果传给需要它的参数；提供者自己还能继续声明它需要谁。这个关系叫依赖图。图上一个名字有两条连线，到底开几次工，不妨给它配一个计数器。

新建 `tickets.py`。下图从结果往材料读：两支都需要取号。代码中 `ticket` 是取号，`sign` 是签收，`review` 是复核，`joint` 是最后装订。这个编号仅为课堂显示执行次数，一重启就丢，不是能够发给客户的业务编号。

```text
                       装订
                  ↙            ↘
              签收                复核
                  ↘            ↙
                     取同一种号
```

```python
from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

app = FastAPI()
issued = []

async def ticket():
    issued.append(len(issued) + 1)
    return issued[-1]

async def sign(number: Annotated[int, Depends(ticket)]):
    return f"S{number}"

async def review(number: Annotated[int, Depends(ticket)]):
    return f"R{number}"

@app.get("/joint")
async def joint(
    signed: Annotated[str, Depends(sign)],
    reviewed: Annotated[str, Depends(review)],
):
    return [signed, reviewed]

@app.get("/pair")
async def pair(
    first: Annotated[int, Depends(ticket)],
    another: Annotated[int, Depends(ticket, use_cache=False)],
):
    return [first, another]

async def fixed():
    return 90

if __name__ == "__main__":
    with TestClient(app) as c:
        assert c.get("/joint").json() == ["S1", "R1"]
        assert c.get("/joint").json() == ["S2", "R2"]
        assert c.get("/pair").json() == [3, 4]
        print("before", issued)
        app.dependency_overrides[ticket] = fixed
        try:
            assert c.get("/joint").json() == ["S90", "R90"]
            print("during", issued)
        finally:
            app.dependency_overrides.pop(ticket)
        assert c.get("/joint").json() == ["S5", "R5"]
        print("after", issued)
```

执行 `.\.venv\Scripts\python.exe tickets.py`。前两次装订各用一个号，一次是两边都用一，另一次两边都用二。接下来第三、第四号在同一次访问 `/pair` 时被领走。第一行记录到四，第二行仍到四，最后一行到五。如果第一轮复核已经是二，先看两支引用的是不是同一个提供者，第二支是否无意间要求每次重取。

### 一次办理里复用，不是全办公室永久共用

`Depends(ticket)` 里面放的是函数本身，不是 `ticket()`。如果把小括号也写上，代码加载时就尝试调用它，得到的值或者等待执行的对象未必还是框架能按请求调用的提供者。把这两种形式分清，后面做测试替换就不容易拿错东西。

两支依赖指向同一个提供者，在本例的默认条件下，第二次需要它时会取出本次请求已经算过的结果，称为请求内复用。下一次请求有自己的一份记录，因此不是人人都拿一号。`issued` 则是我们放在程序层面的列表，它故意横跨多次请求来统计，和框架本次办理使用的记录不是同一层。换一张纸，把这两个生命期分别标出来。

`use_cache=False` 是在这个依赖声明点要求不要拿现成结果，故而本例第二次另领一个。不要把它理解成“清空所有依赖”或“让原有中间件下次也取新值”。你可以保留第一支为默认、第二支设为重新领取，再接第三支默认领取，打印结果核对当前版本到底复用了什么。若业务正确性取决于两个岗位一定拿到哪个历史号码，明确生成、传递那个编号，比让别人从依赖解析顺序去猜要可靠。

当这个结果换成一个可修改的对象时，再问自己一句：签收员改动里面的列表，复核员会不会看见？共享对象很可能就是同一份；依赖机制不会自动替每个下游都深拷贝。只读的身份范围、这次办理的标识可以适合共用。两个需要互相隔离的草稿不能靠“我在另一个函数里”就获得隔离。

### 临时找同学扮演一次取号员

`dependency_overrides` 是应用上供测试用的替换表，左边拿原提供者作键，右边是替身函数。这位同学每次都答九十，没有碰原来的计数器；测试同时证明两条分支都收到了九十，真实计数没有前进。`try` 表示试着完成这个区间的检查，`finally` 表示离开时不管断言通过没有，都做还原。课堂应用从空替换表开始，所以去掉这个键就够了；嵌套测试还要恢复前一层的值。

你可以把替换故意写错成 `app.dependency_overrides[sign] = fixed`，并把对应的清理改成 `app.dependency_overrides.pop(sign)`，免得清理错误掩盖前面的失败。把 `try` 里的请求断言那一行换成同缩进的 `actual = c.get("/joint").json()`，然后在它下面依次加两行同样缩进的 `print(actual)` 和 `assert actual == ["S90", "R90"]`。重新运行，会看到 `[90, 'R5']` 然后断言失败。签收直接交回数字，复核仍去原来的取号员那里领到第五号。测试替换的边界变了。恢复原文件后，最后一行应该重新到五。应用里的这张表可能为多个同时间运行的测试共享，别一边在同一应用上并发发请求一边改替换表，更不能给真实应用加一个公开入口让人切换替身。

生产代码若让认证依赖的替身无条件通过，这份测试最多证明鉴权以后的业务逻辑会不会工作，没证明真实调用者有资格看图册。要另有一组不绕过授权的集成检查，覆盖未登录、没这本的权限、跨单位、授权过期和正常访问。拿[子依赖及同次请求内的复用](https://fastapi.tiangolo.com/tutorial/dependencies/sub-dependencies/)与[测试时替换依赖](https://fastapi.tiangolo.com/advanced/testing-dependencies/)对照看，这两个便利工具一个管运行中怎么拿材料，一个管测试时请谁来演。

## 先开总门，还是先给每张单借一本样册

### 练习前先给三种东西标上归还时间

印刷室有一座放样册的柜子，早上开门前要把它搬出来，下班才收回。柜里的每本样册也有借还记录，每次办完单就要还。编辑送来的标题是这一次的，既不用等下班，也不必把它留在下一次请求能摸到的地方。把这三样分别贴在“应用”“本次使用”“局部变量”下面，先别急着写程序。

在实际应用里，柜子可以对应一组反复使用的外部连接，借出的样册可以对应从这组连接临时借到的一条。建立和关闭许多连接常需要时间，适合在应用启动时准备好；具体哪次办理正在读什么数据、有没有尚未结束的修改，却不能随便和别的请求混用。

新建 `cupboard.py`。每个事件都在 `events` 里留一个短名字，这像把摄像头对准柜门，但没有录下编辑的正文。我们的故障包括借到样册后遇到业务拒绝、材料校验没过、连正文也拆不开，以及开门检查失败。请先预测哪几种失败会看见“借”和“还”成对出现。

```python
from contextlib import asynccontextmanager
from typing import Annotated
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.testclient import TestClient
from edition import Correction

def make_room(broken=False):
    events = []

    @asynccontextmanager
    async def opening(app: FastAPI):
        events.append("open")
        app.state.ready = False
        try:
            if broken:
                raise RuntimeError("missing_inventory")
            app.state.ready = True
            yield
        finally:
            app.state.ready = False
            events.append("close")

    room = FastAPI(lifespan=opening)

    async def borrow(request: Request):
        if not request.app.state.ready:
            raise HTTPException(503, "not_ready")
        events.append("borrow")
        try:
            yield 7
        finally:
            events.append("return")

    @room.post("/proof")
    async def proof(item: Correction, book: Annotated[int, Depends(borrow)]):
        events.append("check")
        if item.title == "封存":
            raise HTTPException(409, "on_hold")
        return {"book": book}

    return room, events

if __name__ == "__main__":
    room, events = make_room()
    with TestClient(room) as c:
        assert events == ["open"]
        cases = [
            ({"json": {"title": "试印"}}, 200, ["borrow", "check", "return"]),
            ({"json": {"title": "封存"}}, 409, ["borrow", "check", "return"]),
            ({"json": {"title": " "}}, 422, ["borrow", "return"]),
            ({"content": b"{", "headers": {"Content-Type": "application/json"}},
             422, []),
        ]
        for kwargs, status, want in cases:
            start = len(events)
            r = c.post("/proof", **kwargs)
            print(r.status_code, events[start:])
            assert (r.status_code, events[start:]) == (status, want)
    assert events[-1] == "close" and not room.state.ready
    print("all", events)

    failed, history = make_room(broken=True)
    try:
        with TestClient(failed):
            raise AssertionError("unexpected startup")
    except RuntimeError as exc:
        assert str(exc) == "missing_inventory"
    print("failed", history)
    assert history == ["open", "close"] and not failed.state.ready
```

执行 `.\.venv\Scripts\python.exe cupboard.py`。前两次一进一出都经过检查，第三次只有借还，第四次什么都没借。`all` 这一行最外面只有一次 `open` 和一次 `close`。`failed` 只有开门尝试和收尾这两个动作，没有处理任何校样。应用只用这些列表作证据，测试退出无需去真实系统归还任何东西。

### 两处写着交出去，交出去的是什么

`asynccontextmanager` 是标准库提供的一种写法，把异步函数包成一个能进入、能离开的管理区间。这里 `lifespan=opening` 让应用在接受办理之前先走到第一次 `yield`，暂停，把中间这段时间交给正在运行的服务；服务停机时再继续做退出工作。这次没有返回具体材料，因为应用准备状态写在 `app.state` 上。要同时建立多项资源，可以按形成依赖的顺序逐一领用，失败时只释放已经领到的东西，通常按相反顺序退出。

再看下面的 `borrow`。这是依赖函数，框架已经能管理它，所以没有额外给它套一个上下文装饰器。`Request` 表示本次请求，`request.app` 指它所属的应用。借到样册才到 `yield 7`，把七这个课堂代号交给需要的参数。处理正常结束或者沿异常路径退出时，`finally` 在本次受管理的退出中负责归还。两个 `yield` 写法相似，包围的时间却不同。纸上画一条最长的横线表示开业，再画三条短线表示三次领用，不要把长线画在每次短线之内。

为什么故障开门也有一次 `close`？我们让错误发生在 `try` 里面，开门期间产生的准备工作也能走收尾。若在 `try` 前面已经悄悄领了两项东西，第三项失败，不能把后面的 `finally` 当成全自动保管员。还有进程被强制结束、机器宕机等情形，正常退出代码可能根本没有机会执行。真实资源需各自的失效、超时和回收策略，不能靠内存列表承诺永久归还。

### 第三、第四次都是四二二，系统开销却不一样

第三次的正文是完整的结构化文本，字段值不符合标题要求。这个接口上的取样依赖不需要等标题合格才解析。它已经领过样册，处理函数还没进去就发现材料不能用，最终仍需归还。第四次我们明确按结构化正文的类型发出单个左花括号，连一份完整对象都拆不出来，入口解析阶段就停下了。`content` 用于直接送字节，开头的 `b` 表示我们发的是原始字节；如果仍用 `json=` 包好那一个字符，测试客户端会帮你把它编码成合法的字符串，故障就变了。

观察到这个顺序，只能回答这套版本、这条路由、这组声明的实际情况。不要写出“所有参数一定在所有依赖之前验完”这种口诀。若业务要求只有材料合规才允许领昂贵资源，可以让真正执行领用的逻辑依赖已检查的模型，或在明确检查通过后再进入受控的借用区间。改完要用同样的两组坏请求测领用计数。更重要的是别在依赖解析初期做已经扣款、确认改版等无法轻易撤销的动作。

`events[start:]` 取列表从记号到现在新增的片段，便于把同一个应用里不同请求的轨迹拆开。这里请求按顺序一个个发，才能这么记；并发后区间会交叠，就要在事件上带请求关联号。在真实日志里这个号用于查具体事情，不能直接把每个不同的号都作为统计系统的一条新曲线。

### 排查一份只在测试环境打不开的柜子

若报的是找不到 `ready` 属性，先查测试有没有用 `with TestClient(room) as c` 进入管理区间。只创建客户端不能据此认定开门逻辑已经运行。第二步查创建的应用和测试时传进去的是不是同一份。第三步才查初始化到底报了什么错。线上启动失败时，如果柜子是必需资源，应阻止该实例接业务，保留上一个健康版本；不要在异常分支硬写一句“已经就绪”。

这里的新式入口和前文可能看到的旧式启动钩子不能想当然地叠加。使用 `lifespan` 后，按[应用生命周期说明](https://fastapi.tiangolo.com/advanced/events/)把需要保留的准备和释放责任逐项迁到同一方案，核对启动一次、失败收尾和正常退出。应用被托管成子应用或服务器没有为它执行生命周期协议时也应单独验证。一次本机进入、退出成功，不能代替目标运行方式的检查。

## 还没印第一页，借来的样册竟然已经还了

### 为什么要换一台观察仪器

我们之前只看回单，偶尔再听处理函数说它来过。现在校对员要一边收到校样一边处理，制版室不能一次把所有内容都堆进内存。每准备好一页，就先交一页。`StreamingResponse` 即流式响应，能接收一个陆续产生内容的对象。处理函数把这个对象交出去时，里面的内容不一定已经算过。

先做个游戏。你把样册借到手，又交给同桌一张纸条写着“稍后按样册逐页抄写”。老师看到你交了纸条就立刻把样册收回去。请问同桌什么时候发现做不下去？交纸条的时候几乎一切正常，第一次照着抄时才发现缺东西。我们要验证的就是这个时间差。

要把两件事分开，得观察应用和服务器之间的交接。`ASGI` 全称 `Asynchronous Server Gateway Interface`，异步服务器网关接口。简单说，它规定应用运行时能从服务器接收什么消息，能把哪些消息送回去。这里用一个很薄的观察层套在应用外面。它只记回复动作，原样交给下一站，不拆校样、不保存正文。

新建 `press.py`。先看 `Watch`，再看三个模式用的同一个借还函数。`request` 这行让样册留到这次请求的响应处理阶段用；`function` 这行要求在处理函数完成后、发送响应之前结束依赖；`copy` 也早还，但归还前已把需要的小份材料抄完。我们特意不把模式写成外部用户传来的参数。

```python
from typing import Annotated
from fastapi import Depends, FastAPI
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient

class Watch:
    def __init__(self, app, log):
        self.app, self.log = app, log

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            await self.app(scope, receive, send)
            return

        async def note(message):
            await send(message)
            if message["type"] == "http.response.start":
                self.log.append(f"start:{message['status']}")
            elif message["type"] == "http.response.body":
                size = len(message.get("body", b""))
                flag = "more" if message.get("more_body", False) else "end"
                self.log.append(f"{flag}:{size}")
        await self.app(scope, receive, note)

def make_press(mode):
    app = FastAPI()
    log = []

    async def loan():
        slip = {"open": True}
        log.append("lend")
        try:
            yield slip
        finally:
            slip["open"] = False
            log.append("return")

    def read(slip, page):
        if not slip["open"]:
            log.append("closed")
            raise RuntimeError("loan_closed")
        log.append(f"read:{page}")
        return f"{page}\n".encode("ascii")

    lifetime = "request" if mode == "request" else "function"

    @app.get("/sheets")
    async def sheets(slip: Annotated[dict, Depends(loan, scope=lifetime)]):
        pages = (12, 13)
        saved = [read(slip, p) for p in pages] if mode == "copy" else None

        async def produce():
            for i, p in enumerate(pages):
                yield saved[i] if saved is not None else read(slip, p)

        log.append("hand")
        return StreamingResponse(produce(), media_type="text/plain")

    return Watch(app, log), log

if __name__ == "__main__":
    for mode in ("request", "function", "copy"):
        press, events = make_press(mode)
        with TestClient(press) as c:
            try:
                r = c.get("/sheets")
            except RuntimeError as exc:
                assert mode == "function" and str(exc) == "loan_closed"
            else:
                assert mode != "function"
                assert r.status_code == 200 and r.content == b"12\n13\n"
        print(mode, events)
        if mode == "request":
            assert events.index("end:0") < events.index("return")
        elif mode == "function":
            assert events == ["lend", "hand", "return", "start:200", "closed"]
        else:
            assert events.index("read:13") < events.index("return")
            assert events.index("return") < events.index("start:200")
```

执行 `.\.venv\Scripts\python.exe press.py`。如果暂时看不懂类的写法，先圈出输出中每条线的 `return`、`read:12` 和 `start:200`。下面让我们一段段翻译这些记号。

### 第一次，样册留到最后才还

`lend` 表示借出。`hand` 表示处理函数已经准备好交出响应。紧接着 `start:200` 这条记录说明应用已向下一站交出带成功状态的响应开头。注意，此刻样册还没读。然后 `read:12` 才真的去读第十二页，`more:3` 交出三字节，并指出后面还有消息。我们没传图片，只传两位数字加一个换行，以此模拟已制好的一页。下一页同样三字节。`end:0` 是最后再发一条无正文、标示结束的消息。最后才 `return` 归还。

这里有两种不同层面的 `yield`，别把它们混了。`loan` 的一次交出对应一份资源，从领到还围住一次使用。`produce` 可以在循环里交出很多块，对应一段段实际正文。`produce()` 被调用时先得到能够逐次提供内容的对象，真正开始要第一块时，循环中的读取才执行。你也可以用空白纸演：一位同学负责借还，一位负责照页码抄，第三位一遍遍问“还有下一张吗”，请他们边做边把各自的时间写下来。

### 第二次，送出去一张开头，正文没有交完

`function` 路线在 `hand` 后立刻出现了 `return`。发送响应开头时样册已经归还，第一次向它索取页码才看到 `closed`。这就是为什么程序能同时记录成功开头和一次抛错。这条轨迹没有 `end:0`，也没完成我们的两页内容断言。如果只靠调用次数和成功状态统计服务质量，这类丢页很可能被忽略。

再给你一个问题：此时在发生错误的地方抛出 `HTTPException(500, ...)`，就能把先前发出的成功改写成五百吗？应用不能指望在同一次回复上重来一遍。接手的服务器是否已把开头刷给网络，又是另一层问题。不同服务器和中间节点可能使外部表现成为提前断开、收到不完整内容，或其他错误。务必说清你看见哪一层，不要拿应用交过一次状态的证据宣布浏览器完整收到了两页。

需要在发出开头前就确定能否开始时，先完成授权、存在性和必要的读前检查；如果必须先读第一块才知道能否打开，可将有界的首块读取提前，明确处理空结果和首块失败。把第一块读出来也不能保证后面每次都能读出。后续要有可辨认的完成条件或独立的交付确认，这次少一页就不能让下游把整份校样标为已验收。

### 第三次，提前抄完再还，代价去了哪里

`copy` 这行的两个 `read` 都在 `hand` 之前，因为列表在处理函数里立刻构造。借用时间可以缩短到实际取材那一小段。响应生成器读的是准备好的字节，不再读已经归还的样册。`return` 没晚一点发生，错误反而消失了。你要修的是使用和归还的相对位置，不是把整个程序所有的归还动作统一拖到最后。

两页纯文本先抄下来几乎没负担，但假设每份实际材料要四十兆字节，同时有一百份都这样抄，光这些材料的量级就是四千兆字节，还没算原始数据、临时对象、发送缓冲和其他开销。反过来，若每份回复都从头到尾占着一条珍贵的数据库连接，慢速接收者拖上几十秒，整间制版室可能很快借不出任何东西。

可以考虑按固定版本先把大份内容制到独立的临时制品区，只在制作阶段借数据库资源，分发时使用有界读取，按任务和权限控制制品的有效期；也可以按批短借，每批都能证明读到的是同一版。如果业务要整份绝对一致，却在每批之间重新读取最新记录，借用问题解决了，内容可能拼成一份从来没有存在过的版本。知道用什么版本组织数据，和知道选哪个依赖范围一样重要。

### 把黑盒盖子拿起来看一下

`Watch` 的实例因为定义了 `__call__`，可以像函数一样被调用。应用接到的三个参数中，`scope` 是本次交互的上下文，`receive` 用于取得传进来的消息，`send` 用于交出回复。碰到非普通网页请求的上下文，例如启动关停，直接原样转交。若漏掉这条旁路，观察器本身就可能阻止应用启动，这种错误和样册是否打开无关。

`note` 包了一层发送函数。我们特意先等待下游 `send` 返回，再记本次交接；若发送本身就抛错，这个成功交接记号不会出现。`http.response.start` 表示回复开头，`http.response.body` 表示一块正文，`more_body` 为真表示还有后续。这里没有额外尾部字段，最后一块不再表示有后续就是这条实验线路里的消息结束。`end:0` 的零是这次具体发送方式产生的长度，别把零字节当作所有实现都必须发送的唯一结束标志。

`scope` 在另一处出现时意义完全不同。`Depends(loan, scope=...)` 里的词是在定资源借用覆盖哪个区间，而不是刚才那份消息上下文。还要留意长时间使用的外层依赖若收尾时需要用内层借到的东西，就不能让内层早早归还。把每个依赖的领、用、还单独画出来，沿实际依赖检查内外层次。不同年代的教程在流式响应期间的退出时机上有过差异，本课固定版本用的是 `request` 和 `function` 两个选项。请对照[带交接的依赖](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)和[消息协议中回复开头及正文的定义](https://asgi.readthedocs.io/en/latest/specs/www.html)，再在目标环境重跑这三条线。

如果你的代码在路由声明处就提示不接受范围参数，先核对 `fastapi.__version__` 和解释器路径；若第二条线没有故障，检查是否把两种情况下的读取都提到了处理函数里；若观察器报它收到了没料到的消息，优先看非网页请求旁路有没有写反。如果都符合条件仍有差异，保留实际的三条轨迹和依赖清单再分析。退出程序，测试客户端关闭，课堂里的借条随函数局部对象一起释放，无需改任何公网服务器。

## 后台通知失败了，前台凭什么还显示成功

### 请同一位观察员再值一次班

校对员提出新需求：“交接完，把这件事记在公告栏，顺便给我一张领件提醒。”两件事都不影响前台领到正常的校样回单。业务上先按允许偶尔漏掉的便利提醒来处理，不需要真正访问通知系统。假设有人却把第二件当成“校对员已经确认接件”的唯一证据，下面的事故就会让值班人员很难解释。

`BackgroundTasks` 是可在返回回复后由应用进程接着做的任务集合。`add_task` 用来登记稍后调用哪个函数及其参数，登记动作本身不会在另一台机器留下一张持久化任务单。先预测同一份回复上登记的两件事，第一件失败后，第二件会不会接着做。

新建 `notice.py`，沿用刚才的观察器。我们只传一个演示用布尔值表示是否让公告栏故障，不传仍然依赖借条的对象。真实应用不能让外部用户任意控制故障注入。

```python
from fastapi import BackgroundTasks, FastAPI
from fastapi.testclient import TestClient
from press import Watch

def counter(fail):
    app = FastAPI()
    log = []

    async def board():
        log.append("board")
        if fail:
            raise RuntimeError("board_failed")

    async def remind():
        log.append("remind")

    @app.post("/handoff")
    async def handoff(tasks: BackgroundTasks):
        tasks.add_task(board)
        tasks.add_task(remind)
        log.append("scheduled")
        return {"ok": True}

    return Watch(app, log), log

if __name__ == "__main__":
    for fail, propagate in [(False, True), (True, True), (True, False)]:
        app, log = counter(fail)
        with TestClient(app, raise_server_exceptions=propagate) as c:
            try:
                r = c.post("/handoff")
            except RuntimeError as exc:
                assert fail and propagate and str(exc) == "board_failed"
                report = "raised"
            else:
                assert not (fail and propagate)
                assert r.status_code == 200 and r.json() == {"ok": True}
                report = "received"
        print(report, log)
        assert log[:3] == ["scheduled", "start:200", "end:11"]
        assert log[3:] == (["board"] if fail else ["board", "remind"])
```

执行 `.\.venv\Scripts\python.exe notice.py`。三行都先登记、再交出两百开头和十一字节的完整正文。正常这一行，公告栏和提醒都执行。第二行打印 `raised`，意思是测试调用收到重新抛出的异常，只看见公告栏。第三行也只看见公告栏，却打印 `received`，测试端拿到了那张写着成功的回单。运行结果里第二件没做，不是同时开始后恰好慢一点。按这里[后台任务的执行规则](https://starlette.dev/background/)，同一组按顺序执行，前一件抛错，后面的不会继续。

### 怎么向老师解释这份“十一字节”的证据

`{"ok":true}` 在这里没有额外空格，按当前编码一个字符一字节，一共十一。上节的流式路径将两页拆开，最后用了空内容表示结束；这一节普通回复一条消息就交完内容，`end:11` 同时说明有数据和结束。能把这两个实验串起来，就不会因为监控只认最后一包长度为零而漏记普通请求。

测试把长度也钉住，是为了让你看到具体消息。正式业务合同若只约定结构化对象，通常不该因多了一个无关紧要的空格就判定合同破裂。可以把断言换成先检查消息是否结束，再分别按业务语义解析正文。迁移版本时，若只有字节数发生变化，先查序列化差异；如果 `board` 开始排在结束消息之前，就需要进一步核对实际执行路径。

### 三个看起来合理、其实回答了不同问题的指标

如果记录处理函数走到返回行的次数，就知道有多少次把工作交给了响应对象。记录最后一条正文成功交给下一站的次数，可以区分上一节那种没交完的情况。记录提醒完成次数，才接近校对员关心的提醒有没有产生。三项指标都不能单独证明对方已经读完。哪怕提醒发送成功，对方有没有确认也要另外定义。

这条故障要怎么修，取决于提醒的分量。如果两件都是非关键便利服务，可以为两件分别设计失败隔离、次数上限和独立的失败记录，确保一件发生可处理异常不会无声吞掉另一件；不要粗暴捕获所有异常再记成成功。如果第二件必须建立在第一件完成之上，反而不能强行继续，要明确记录哪个前置步骤阻塞、由谁补办。若交件合规要求是任何一件都不能丢，这个进程内工具就不适合做唯一承诺点。

把题改一下：所有图册的修订必须有能恢复的交接记录。此时可以在同一个可靠的存储事务里写入新版号、修订内容和一条待交接记录，一起成功或一起不生效。事务就是把一组存储操作当作一个整体确认的边界。负责转交的独立工作者按记录取任务，成功后登记结果；遇到可恢复错误按限制稍后再试，超过上限进入人工核对。若外部系统事实上已经收到、而本地没记下确认，中途重试可能再次投递，所以还得用稳定的交接编号让接收方识别重复，或在不能识别时先查询再人工处理。

这里有个很实用的口头检查：你说“放后台就行”，请同学在流程图上的任意两步之间画一把剪刀，问那里如果进程退出，下一次启动时究竟能从哪条记录知道还欠哪件事。回答不出，就不要在接口说明里写“必达”。

## 选修实测：不用猜网络快慢，也能判断客户端先拿到什么

### 先把“等两秒看谁快”换成一道有闸门的题

在前面的测试里，`c.post` 返回时，连后台任务的错误我们都拿到了。编辑却说，自己的客户端在后台任务做完之前就已经显示成功。两边谁说了假话？有一种直接的查证办法：安排后台任务必须等程序发出允许才完成，测试客户端拿到回复之前我们绝不放行。如果客户端已经拿到正文，闸门仍然关着，自然能证明拿到回复无需等待这件后台工作结束。

这段只适合获准在本机回环地址短暂开启测试监听的环境。`127.0.0.1` 是只绕回自己这台机器的地址，端口交给系统临时分配。它不是网络隔离沙箱，同机其他程序也可能访问，故没有业务材料、写文件动作和外部服务调用。不允许开监听就跳过，前面的进程内实验仍成立。不要把地址改成监听所有网卡，也不要为这个实验修改防火墙、代理策略或关闭别人的服务。

新建 `loopback.py`。这一段不导入现场应用，独自开一个最小应用。它会自己启动和停掉一个测试服务器，所有等候都有上限。先看 `allow.set()` 在哪儿，再看谁必须等到那一行才有机会完成。

```python
import asyncio
import socket
import httpx
import uvicorn
from fastapi import BackgroundTasks, FastAPI

async def main():
    app = FastAPI()
    waiting, allow, done = asyncio.Event(), asyncio.Event(), asyncio.Event()

    async def work():
        waiting.set()
        await asyncio.wait_for(allow.wait(), timeout=10)
        done.set()

    @app.post("/card")
    async def card(tasks: BackgroundTasks):
        tasks.add_task(work)
        return {"card": 7}

    config = uvicorn.Config(app, host="127.0.0.1", port=0, access_log=False,
                            log_level="error", timeout_graceful_shutdown=3)
    server = uvicorn.Server(config)
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        address, port = sock.getsockname()
        serving = asyncio.create_task(server.serve(sockets=[sock]))
        try:
            async with asyncio.timeout(5):
                while not server.started:
                    if serving.done():
                        await serving
                        raise RuntimeError("startup_failed")
                    await asyncio.sleep(0.02)

            async with httpx.AsyncClient(trust_env=False, timeout=3) as c:
                r = await c.post(f"http://{address}:{port}/card")
                await asyncio.wait_for(waiting.wait(), timeout=2)
                print("reply", r.status_code, r.json(), done.is_set())
                assert r.status_code == 200 and r.json() == {"card": 7}
                assert not done.is_set() and not allow.is_set()
                allow.set()
                await asyncio.wait_for(done.wait(), timeout=2)
                print("finished", done.is_set())
        finally:
            allow.set()
            server.should_exit = True
            await asyncio.wait_for(serving, timeout=8)
    print("stopped", serving.done())

if __name__ == "__main__":
    asyncio.run(main())
```

执行 `.\.venv\Scripts\python.exe loopback.py`。预期第一行是 `reply 200 {'card': 7} False`，第二行 `finished True`，最后 `stopped True`。第一行至少说明三件事同时成立：本机调用方已得到完整的七号回单，后台函数确实已进入过等候位置，放行信号尚未发出，所以后台完成标记仍为假。不能从这里说后台函数一定在客户端之后才开始运行，我们限制的是它什么时候能完成。

### 沿程序走，哪些东西真的碰到了网络

`asyncio.run` 启动一次事件循环，可以把它想象成一个按就绪情况安排许多等候者先后运行的调度员。`Event` 是一盏最初熄灭的小灯，`set` 点亮灯，`wait` 等着灯亮，`is_set` 只看一眼当前亮不亮。`waiting` 说明后台已经来到等候处，`allow` 决定是否能放行，`done` 记录已经完成。我们用它们协调同一个事件循环里的工作，不是拿它们当跨机器的锁。

`socket` 是申请网络端点的工具。`AF_INET` 在这里选择第四版互联网地址，`SOCK_STREAM` 使用可靠的字节流通信。端口填零让系统选一个现在能分配的值，`getsockname` 读回这次实际绑定的地址与端口。为什么不先找一个看起来空的端口、关掉探测工具、再让服务器去抢？两步之间端口可能已被其他程序占用。这里把已绑定的端点直接交给服务器，留到最后一起关闭。

`create_task` 安排服务和调用者在同一个循环里交替前进。启动阶段的短暂停顿只是让出执行机会并检查服务器是否已经启动，有明确的五秒总上限；它不参与判断业务到底谁先完成。`AsyncClient` 是能在等候网络时让出执行机会的客户端，使用完整的本机地址，没有安装进程内的传输替身。`trust_env=False` 只在这份本机测试客户端里不自动继承代理等环境设置，避免把合成回环请求误交给外部代理；它不会修改系统环境。

`finally` 再次放行，防止前面的检查失败时后台一直等不到信号。`should_exit` 通知测试服务器进入退出流程。`timeout_graceful_shutdown` 给服务内部的收尾等候设了限制，外围再限制等待任务结束的时间，测试脚本不会因为一个普通的未完成事件无期限挂住。`with` 负责离开时关闭本次创建的套接字。可对照 [Uvicorn 运行与退出行为](https://uvicorn.dev/server-behavior/)看为什么正常停机要考虑仍在做的工作。

若在绑定处见到权限错误，保留错误并跳过选修；若在启动检查超时，先看 `serving` 是否提前结束和服务器最早报错；若是 `waiting` 超时，核对注册的任务及路径是否到达，别把超时上限当作性能基准。实验后确认看见停止标志且终端返回，不要为了清理一个教学程序去终止机器上全部同名解释器。

### 该信测试客户端，还是信真实客户端

前面第一个测例的测试调用需要等测试传输层跑完这次应用调用，因此它能向测试者暴露回复交完以后才抛出的异常。在这里，实际网络调用只需要收到完整回复就能继续，服务器端运行的工作仍可处于等待状态。两个工具没有互相否定，它们各自观察的完成条件不同。如果把本节等候程序照搬到一个必须等应用返回才交还控制权的测试客户端里，再打算等调用回来才放行，就会形成相互等待。

本机回环仍然没有覆盖真实代理缓冲、跨网段连接、身份系统和多实例路由。写实验报告时请分三列：“函数返回的时刻”“最后正文交给传输层的时刻”“调用者读完正文的时刻”。找不到某一列的证据就写没有测量，别把其他两列之一替填进去。

## 两位编辑都没填错，为什么其中一张修改单消失了

### 先让两个人一定读到同一版

回到第五张修改单。甲想把页眉改成南岸，乙只想清掉备注。他们本来可以按先后两次合法修改完成工作。现在假设读取存储、核对材料需要等候，甲已经拿到第四版还没写回，乙也拿到了同一份旧表。甲和乙都见到了“当前第四版”，两张单各自都合法。如果最后各自把手里那整张纸放回柜子，会留下几张修改？

在白板上先抄两份。甲的候选是“第五版，南岸，待复核”。乙的候选是“第五版，旧城，备注已清空”。无论谁在最后关上柜门，都没有一份“南岸，备注已清空”。这叫丢失更新：系统答应了两个写入，后来交回的老底稿却把另一项已经答应的修改擦掉了。

新建 `race.py`，再次借用 `edition.py`。这次用一个有两个到场名额的集合点 `Barrier(2)`。每个人都先读完记录、形成候选，然后必须等双方都到齐，才准进入最后写入的步骤。用这个办法，故障不依赖机器是快是慢。请仔细看两次版本判断分别发生在哪里。

```python
import asyncio
from typing import Annotated
import httpx
from fastapi import FastAPI, Header, HTTPException
from pydantic import ValidationError
from edition import Correction, base, merge

async def exercise(protect):
    app = FastAPI()
    app.state.record = (4, base)
    both = asyncio.Barrier(2)
    pen = asyncio.Lock()
    snapshots = []

    @app.patch("/proof/7")
    async def revise(change: Correction, x_revision: Annotated[int, Header()]):
        rev, old = app.state.record
        if rev != x_revision:
            raise HTTPException(409, "stale_at_read")
        try:
            new = merge(old, change)
        except ValidationError as exc:
            raise HTTPException(422, "bad_sheet") from exc
        snapshots.append(rev)
        if rev == 4:
            await both.wait()
        async with pen:
            if protect and app.state.record[0] != rev:
                raise HTTPException(409, "stale_at_write")
            app.state.record = (rev + 1, new)
        return {"revision": rev + 1}

    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as c:
        async def submit(data, rev=4):
            return await c.patch("/proof/7", json=data,
                                 headers={"X-Revision": str(rev)})

        changes = [{"title": "南岸"}, {"note": None}]
        replies = await asyncio.wait_for(
            asyncio.gather(*(submit(x) for x in changes)), timeout=5)
        codes = [r.status_code for r in replies]
        rev, doc = app.state.record
        print("protect", protect, snapshots, codes, rev, doc.title, doc.note)
        assert snapshots == [4, 4] and rev == 5
        assert (doc.title, doc.note) in {("南岸", "待复核"), ("旧城", None)}
        if not protect:
            assert codes == [200, 200]
            return
        assert sorted(codes) == [200, 409]
        losing = codes.index(409)
        assert replies[losing].json()["detail"] == "stale_at_write"
        key = next(iter(changes[losing]))
        assert getattr(doc, key) == getattr(base, key)
        again = await submit(changes[losing], rev)
        assert again.status_code == 200
        rev, doc = app.state.record
        print("checked again", rev, doc.title, doc.note)
        assert (rev, doc.title, doc.note) == (6, "南岸", None)

if __name__ == "__main__":
    asyncio.run(exercise(False))
    asyncio.run(exercise(True))
```

执行 `.\.venv\Scripts\python.exe race.py`。第一行的快照一定是两个四，状态都是两百，最终版号只是五，内容只实现了一人的意图。第二行仍读到两个四，结果一份成功、一份冲突，最终也是第五版。第三行重新核对后成功，变成第六版，南岸，备注为空。不要为了得到和别人一样的截图，规定必须是甲先通过。课堂要验证的是不管谁先写，另一份都不能被悄悄当成已经处理。

### 为什么明明两次都用了锁，仍有一次错

`asyncio.Lock` 像一支只能由同一个事件循环里的一位办理者拿着的笔。`async with pen` 表示拿到笔才进这段，离开再放下。错误版也拿笔，却只是把“先后用笔的秩序”管好了，并没有查后面那个人拿的是不是已经过时的资料。甲乙即使老老实实排着队把各自的整张候选纸放回去，丢失更新照样存在。

正确版在拿到笔以后对照柜里此刻的版号和生成候选时看到的版号，发现不同就退回。谁通过这次最终对照，谁在同一段受保护的区间内写入新版本。把判断放在锁外面，再在拿笔后不加检查地直接写，同样会出问题。所有写入口必须遵守这一套约束，不能让另一个管理员工具拿着另一支笔绕行。

能不能从拿笔开始一路读到存完？可以改变算法，让读、校验、写都在同一把恰当的锁保护下，但要注意临界区长度。临界区就是那段必须排除别人同时参与的代码。如果一路拿着笔等外部系统十秒，其他改动也得等。更不要在本实验里把集合点放在锁里面：第一人拿笔等第二人到场，第二人偏偏拿不到笔，谁也没法通过。外层的五秒上限会帮你暴露相互等待，不会解决它。

### 开始自己写并发测试时，最容易漏掉的三行

`ASGITransport(app=app)` 让调用程序直接按应用接口协议交材料，不查外部地址。`base_url` 在这里给相对路径提供一个完整的地址外形，`http://test` 只是占位名，不能删掉进程内传输配置后还指望它留在本地。这个异步客户端本身不会自动替应用运行启动和退出流程。所以本节在当前异步函数内显式创建所有所需状态，没有借用 `cupboard.py` 的启动逻辑。要测真实启动资源，可另配生命周期管理并验证它确已执行，参见[异步测试官方说明](https://fastapi.tiangolo.com/advanced/async-tests/)。

`gather` 安排两次调用一起向前进行，返回结果按交给它的顺序排列，不是按谁先结束排列。因此 `codes.index(409)` 能找回原来那一份被拒的改动；不是看第一行输出里哪个位置排在前面就判定谁先到达。`wait_for` 在预定事件没有发生时让测试结束并暴露超时。如果调试时只提交了一张单，或者其中一张输入类型出错，剩下一位可能在等永远不会到来的第二人。先看快照里已有几个四，再查两个请求是否都有机会走到集合点。

`next(iter(...))` 是取出本例这份单子中唯一的字段名，`getattr` 按名字查看字段值。只有当这项在第五版和原来的第四版里仍然相同，我们才在这个特制例子里把它重新提交。此处明确知道两人没有改同一格，改动又不相互制约。若两人都改标题，旧标题已不同，就不能用新版号代替对方同意；要让编辑对照差异重新确认。

甚至不碰同一格也会相互制约。甲从十二到十八中把开始改成十七，乙把结尾改成十五。单独应用都成立，一起就不成立。所以确认能够重放的一项，还得对最新整张校样重新做组合检查。只比较列名不同就自动合并，依旧绕过了本课最开始那四张纸。为了把变量压到最少，`race.py` 只针对这两份确有改动的合法输入演示丢失更新，未复刻 `desk.py` 的空单、无变化和回单合同，不能整个替换前面的接口。

### 生产反例：有两把各自合格的笔

把第二个检查当成投产方案之前，我们还得救一下这个过于理想的教室。现在有两个独立的处理进程，内存不相通。我们不用真的启动两个外部服务，只要建两间彼此独立的制版室，就能证明“各管一份第四版”不是一个全局真相。

新建 `islands.py`，用两个 `make_app` 和两位本地测试调用者。故意不用并发，哪怕甲把所有事都做完，乙才动笔，也能看见问题。

```python
from fastapi.testclient import TestClient
from desk import make_app, send

left, right = make_app(), make_app()
with TestClient(left) as a, TestClient(right) as b:
    x = send(a, {"title": "南岸"})
    y = send(b, {"note": None})
    assert x.status_code == y.status_code == 200
    assert x.json()["revision"] == y.json()["revision"] == 5
    print("A", left.state.record)
    print("B", right.state.record)
    assert left.state.record != right.state.record
    assert send(b, {"title": "西岸"}, 4).status_code == 409
```

执行 `.\.venv\Scripts\python.exe islands.py`，左右两边都是五，一边南岸仍待复核，另一边旧城却已清空。右边还会拒绝随后来的一张第四版旧单，说明单间的版本检查能正常发挥作用，只是检查的范围不对。本次没有启动真实多进程调度器，也没有证明某种负载分配恰好怎样落到两间房。证明的是只要存在两个独立真相，分别通过检查就不能推出全局通过了一次。

### 把最后那支笔放在哪儿

要把校样交给共享存储负责。在支持条件写的存储里，把“单位属于本次允许的范围、图册号相符、版本等于刚才所见”和“写入完整候选并把版本加一”交给一次受保障的存储操作来裁决。对象标识应有合适的唯一约束；在关系数据库里要结合具体事务和受影响行数语义。真实场景还要把业务状态条件一起带上，比如已经封存的图册不得再改。

只更新了一条符合条件的目标且事务最终确认，才能把这个版本对外认作成功。零条不一定都是版本冲突，也可能目标已移除、租户不匹配或已经封存；按允许的可见范围做后续查证，不能借错误提示暴露别人的图册。存储层明确的并发错误和连接断开导致的结果不明也要分开：前者可能按规则重试整段事务，后者应先核对操作凭据。不要只看一行代码没报错、数据库还没确认，就把回单交出去。

去掉本节测试时只需关闭脚本和测试客户端，集合点和锁不会离开进程。项目里不能把 `Barrier(2)` 放进真实处理路径等凑够两位客户。这个道具只负责在测试中复现过去偶发的次序，正确修复必须在没有道具的时候也能守住版本约束。

## 生产桌面演练：印得出来，为什么排队的人越来越多

### 一张有意少给信息的值班单

以下数字全部是纸面推演，不是刚才在电脑上量到的吞吐量。周三上午换了一版制版服务。新功能让校对员边看边读，不必等生成整份校样。发布时，研发同学检查了处理函数的平均耗时，比以前更短。十分钟后，普通读图册的编辑开始说“转圈半天”。值班群里第一句话是“肯定上游慢，应用两百率很高”。你接班，先问哪三个问题？

我会问，所谓两百率把收到成功开头还是完成整份回复计为成功？最慢的请求在哪个阶段等，进入处理函数之前还是返回响应之后？读单页和看连续校样有没有争用同一组资源？这三问刚好用上之前的领用记录、消息观察器和时间段。先不扩进程，不重启，不去在线系统里改连接上限。

补充材料到了。新旧两版都在接少量校样流量，有一个相对可比的分组。旧版对每条查询先读完必要的轻量资料，归还连接，再整理回复；新版为了每页都能临时取数，拿着同一条连接一边读一边发。观察员画出一份慢请求：开头在开始后三十毫秒交出，最后内容在十二秒以后才交完。连接借用时间接近十二秒。普通页面本身的查询耗时分布没有明显变化，借连接却要多等好几秒。

到这儿只能说“连接被占得更久，可能让另一类请求等待”。还不能断言到底是网络、生成内容还是查询间隙让它拖长。下一份证据应把连续两次读取的间隔分解成等数据库、执行计算、等发送机会和其他等待。比较同一版、同类图册、相近大小、相近时段的正常和异常请求，避免拿一张小图和一份长册直接比。

### 把连接当成借书证，先算一遍再讨论参数

纸面设定一间实例里只有一个服务进程，这个进程的连接池最多同时借二十四条，不允许额外超借。为了不混淆单位，这里一个实例指部署的一份运行副本，一个进程指操作系统中执行应用的一份程序。实际一个副本能开多个服务进程，下一题再改。先把一个进程想成一间图书馆，柜台只有二十四张同时可用的借书证。

在一段能维持稳定的老版本业务里，每秒平均办完八十次普通读取，每次持证零点零五秒。平均需要八十乘零点零五，也就是四张证。可以不用记公式，想象在一分钟里办完四千八百次，累计占用二百四十张证秒，平均到六十秒就是四张证一直被占着。注意是实际借到以后到归还之间的时间，不含排队时间。

现在希望每秒额外完成两份连续校样，每份平均拿着一张证十二秒，光这一项就需要二十四张，加普通读取共二十八张。柜台只有二十四张证，不可能在这些假设下稳定兑现这个需求。这个二十八是想达到的处理量所需要的平均占用，不能说监控里一定已经看见二十八条连接。系统受限以后，会出现排队、拒绝、超时或吞吐量降低，观测到的在借数可能一直贴着二十四。

保留普通读取平均四张证的占用，剩余二十张全部给持续十二秒的校样，最乐观也只约每秒一点六七份，还没有为突发、慢尾巴和清理波动留空隙。若平均持有时间短到四秒，同样两份每秒约用八张，加普通读取平均十二张，算术上有了余地。这个结论不等于延迟目标一定达标。有人同时集中过来、个别连接迟迟不还、外部存储自己到顶，仍然可能出现长尾。要用接近业务分布的隔离压测验证。

有同学提出“把第九十九百分位的十二秒乘以请求数，是不是更保守？”如果十二秒是把耗时从小到大排列后约百分之九十九不超过的位置，它不是平均值。拿它乘平均速率可以构造一种假设性的压力场景，但无法由此算出平均并发，也推不出并发的第九十九百分位。容量报告里把平均假设、最坏约束和压测分位数分别写，别把三个概念合并成一条精确结论。

### 加进程以前，先算数据库最多会收到几双手

第二份题单不沿用刚才的一进程布局。现在有四个副本，每个副本开两个独立进程，每个进程各有最多二十四条的池。配置允许的连接总量就是四乘二乘二十四，得到一百九十二。这个数是应用池上限之和，不是此刻已经打开的连接数。如果数据库允许这组应用最多使用二百条，另外为其他系统及维护预留的额度已从中扣除，那么平时看起来勉强装得下。

现在要滚动升级。为保持可用，短时间多起一个副本，旧副本仍在处理请求。五乘二乘二十四是二百四十，已经超出二百。即使理论上把每个池调到二十，十个进程也正好顶格，没有给额外重连、等待退出的旧实例、计划外扩容或其他工作进程留余量。先对照实际连接归属和部署期间旧进程是否及时退出。还要核实池有无额外溢出连接、一个进程有几个独立池、后台工作者是否共用同一总预算。

回答“增加进程是不是能解决”时，先指出瓶颈。如果受限于单个进程内的阻塞工作，合理拆分有机会改进；如果所有进程争抢同一个数据库，而慢消费使借用时间拉长，加进程可能让数据库面临更多连接和更大排队。反过来，减小连接池虽然保护了下游，却会把等待推回应用。需要给获取连接、执行查询、整份办理分别设有意义的时限和拒绝策略，把剩余时间传给后续步骤，别让每一层都重新获得完整预算。

### 四个不同假设，怎样各找一条能推翻它的证据

第一种，程序根本没还。看领用与归还的差额，还要看观察窗口两边仍在进行的请求。窗口内借出一百次、归还九十五次，若开始时还有十次在办，结束时应有十五次在办，不能直接说泄漏五条。把入口暂停在隔离副本，等受限时长的测试请求正常结束，看在借数能否回到可解释的基线；再单独走业务拒绝、首块失败和中途取消的路径。

第二种，程序还了，不过要等校对员读得差不多。用合成材料在获准的测试环境分别安排快速、受控慢速接收者，固定页数和查询方案。比较持有时间是否随发送等待增长，借用是否在发送结束后才回落。如果两类接收者的提交到发送耗时都差不多，反而取每一页的查询时间翻了十倍，就要把重点转回数据访问。

第三种，某个处理函数用同步工具长时间占住事件循环。看同一进程里不需要借连接的极轻请求是否也受到拖累，检查运行时的调度延迟和采样栈，定位是否在执行连续计算或同步等待。轻请求不受影响不能自动证明没有阻塞，可能请求落到另一个进程。需要按进程和时间对齐，再单独换成同功能的非阻塞实现或受限的卸载方式复测。

第四种，办公软件一次点击实际发了好几次。对照入口请求数、经过脱敏的操作标识、应用处理数和实际生成的不同任务数。网关重试、用户重复点击、客户端超时重发都可能放大需求，单看版本刚好上线不能排除这些因素。先控制无条件重试与并发提交，核对一项业务动作最终留下几次结果，再谈增加存储能力。

### 这次怎么止损，怎样知道可以回来

假定证据支持第二种，变更范围是新版连续取页。第一步暂停扩大新版本，限制这项高占用功能同时开始的数量，为普通读取保留能力。可以按授权和既有容量切回已经验证过的旧版轻量读取流程。如果旧版会一次性把整本大图装入内存，要先限制可回切的材料大小，不能为了救连接把所有机器改成内存不足。无法接收的大任务明确告知稍后再办，已经接收的要按记录继续跟进。

第二步区分三种校样。还没开始的，不再送入故障流程。已经在送且能安全完成的，给出有界的排空时间。超过时间或记录显示交接不完整的，按交付编号列清单，核对真实结果、旧版是否还能提供同一份内容，再安排重新制样或者人工确认。这里切换应用版本不能替代未交完内容的修复，更不会自动撤销已经确认的编辑修改。

第三步在隔离环境验证修复，用固定版本预先取出有界内容、分离制样与交接，或控制短批次借用。重新跑前面的借还轨迹，另外加入长册、慢速接收、短连断开、发布排空和连接预算紧张的测试。选择一小部分允许的请求先启用，同时留一份可比对照。事先跟业务方约定完整交接比例、普通读取的等待目标、资源余量和观察时段；任一关键指标越界就按计划退回安全路径。

最后请值班同学写一段可以交班的话：“我们确认新版校样在发送期间持有连接，借用时长显著增加，普通读取主要等在领用处。暂缓扩大该版本后，等待恢复到约定范围。尚未确认的有几份长册的实际收件情况，当前由校对组核对。下一步是验证拆分取材后的内存开销和发布期间的总连接占用。”纸面推演时没有真正量到这些结果，应把这段标为演示，不要在真实报告里照抄其中的确认结论。

## 怎样把应用里的线索交给智能运维平台

### 不要让一条“调用成功”堵住后面所有问题

现在请你扮演平台同学。手头有函数返回、回复开头、回复结束、后台提醒四类线索，平台要做的是在多条看似无关的告警里找出需要先处理的事情。智能运维也叫 `AIOps`，这里要用的是它把运行证据关联起来、支持判断和执行受控操作的能力。最早的工作往往很朴素：先让系统讲清楚每个数究竟数的是谁。

拿一百次进入制版任务举例。两次没有交出回复开头，剩下九十八次都交出成功开头，其中三次没有交完整份正文。另有四次在回复已完成后，公告栏失败，提醒没有执行。假设这组请求都已经走到最终状态，来源可比，没有重复计数，且仅对完成正文的任务执行提醒，其他提醒均完成。你怎么报成功率？

站在请求起点看，有九十八次交了成功开头，有九十五次交完正文，有九十一次完成提醒。站在已经开始交正文的那九十八次看，随后没交完的比例是三除以九十八。站在需要执行提醒的九十五次看，未能完成提醒的比例是四除以九十五。若把最后一个分母换成实际进入提醒函数的次数，这四次因为根本没进去，可能从你的失败统计里全部消失。能不能讲清分母，比把小数写到四位更重要。

### 一张任务卡和三类观察记录

第一类是统计数和分布。对办理入口、成功开头、正文结束、归还异常、提醒已登记、提醒已确认分别建立能解释的计数。把路径归纳为 `/books/{book_id}` 这类模板，可用版本分组、有限的办理类型和结果类别观察误差。借用等待、持有时长、发送持续时间要分别量，至少能看出慢尾巴和当前在办数量。不把每本图册、每条用户文本、每一个未知路径都展开成标签。

第二类是单件事情的过程记录。在授权范围内保留经过限制的关联标识、当前阶段、结果类别、所属版本和必要的时间。外部传入的字符串可能重复或不可信，应有内部可控的关联方式，必要时经边界映射。不要把正文、认证材料、原始异常中的输入和整份图片放进统一检索。告警通知里的链接也要经过权限检查，不能让一个报警群直接变成所有校样的阅读室。

第三类是跨服务的跟踪。有人称它为链路追踪，可以想成在调用图上给每段工作贴上时间条。入口、借连接、检查候选、写版本、生成正文、转交提醒各有自己的时间和结果。后台任务可能在主回复之后继续，独立工作者还可能在另一个进程里运行，适合通过受控的业务编号和追踪关系关联，不应误画成客户一直在等它。采样留下的几条长链能支持诊断，不能仅凭被选中的样本比例宣布全站失败率。

### 为什么不能拿两条曲线直接相减就报警

上午十点零分五十九秒有十份开始发送，十点零一分后才陆续完成。若只按分钟用开始次数减结束次数，前一分钟像是丢失十份，下一分钟又像是凭空多出了十份。可以同时维护尚未完成工作的数量和最长等待时间；需要精确的完成比例时，按进入同一时段的一批任务，等允许完成的时间过去，再看哪些仍无最终记录。对还没等够的任务单独标成进行中。

若不同进程在中途重启，自己的统计也可能重置。一次退出没有留下结束事件，究竟是断流、正常完成后记录丢失，还是观察器没继续工作？单靠差值说不清。用实际业务交付清单、调用方确认和进程变更记录核对缺口。只有观测覆盖也正常，才能把“没看见成功”升级成有依据的失败判断，不能让记录系统自己出故障就触发整批重新制版。

让平台负责的第一件自动工作可以很小：发现某个版本的长册结束比例下降，同时持有时长上升，就按版本归拢提醒，附上同期对照、最近发布和借还样本，提示值班人员排查。若证据缺了一段，明确标注缺失。自动停止扩大试用范围应有提前批准的策略、作用范围、时限和恢复条件。涉及改图册、重复投递、切换共享存储或关闭任务时，必须按业务权限和核对结果办，不能让一个相关性分数替人签字。

## 面试答辩：不背框架清单，拿一次改版经得起追问

### 第一场，为什么这个服务需要 FastAPI

面试官：“编辑改个标题，写个脚本读文件也能办。你用这个框架到底换来了什么？”

30 秒口述：“如果只有我自己改一份离线材料，脚本很好。现在多位编辑用不同软件访问同一套规则，需要共同的地址、输入检查、错误表示和回单。FastAPI 可以把路径、参数、依赖和返回形状与 Python 函数绑在一起，生成可供前后端对照的说明。哪些人能改、最新版本由谁裁决、当机后能否找回已改的内容，还得由权限和存储设计负责。”

3 分钟展开：“我会先把业务整理成两种不同的材料：完整校样，和只列改动的修改单。请求进来要先选到正确地址，拆出图册号、提交依据版号和要改的字段。如果头里少了版号或者正文有错误字段，就给出能定位原因的请求错误，不让错误字段悄悄作废。依赖提供办理者身份和工作范围，存储查询也要限定到该办理者可访问的图册。”

“拿到可信旧表后，我只提取本次明确设置的字段。显式清空备注是有意义的指令，不能把它同没给备注混在一起。把整份候选重新检查，确保页序和页数都成立。版本号在读取、写回两个时点的意义不同，我会让共享存储在写回时原子检查当前版本。成功要看事务确认，冲突时向用户说明需要重新对照，结果不明的情况按操作编号查证。”

“对外用明确的收条模型，内部备注不属于该视图。测试时既看自动说明也检查原始响应，因为直接交出去的响应对象可能跳过一般返回模型那条路径。把结果交到网络和校对员完成接件是两种承诺。如果必须可靠交接，就让待办与修订一起持久化，工作者独立转交。上线观察版本冲突、借用等待、正文交付与迟迟没确认的任务，不能只盯状态码。”

追问：“为什么不给所有项目都换上这套组合？”先问已有服务的语言、维护团队、现有合同、主要瓶颈和迁移代价。一个已有成熟授权、事务、可观测性和稳定客户端的服务，仅为了自动文档而全面重写，得先证明收益超过兼容及运维成本。能从新接口或隔离模块验证，就不要把技术偏好说成业务必须。

### 第二场，接口越写越多，怎样防止一次改名伤到旧客户

面试官：“我把函数参数 `sheet` 换成中文意思更准确的英文变量，算内部重构吗？”

参考回答：“先查名字有没有暴露到协议里。单个不嵌套的模型参数，外层没有这个包装键，改内部局部名可能不改输入形状；多个正文参数或者要求嵌入时，参数的对外名字可能就是信封的键。查询条件、请求头、路径占位和别名也要检查。别只比较 Python 函数能不能互相调用。”

追问：“自动说明比较一样，是否就能发布？”不够。`doors.py` 里今天的地址一直写进说明，却可能先被通用路由接住；`window.py` 里两个成功结构相同，实际输出却有内部备注之差。我要把说明差异、旧调用者的实际输入回放、典型错误返回和敏感字段不出现的检查分开做。外部会用说明生成客户端时，还得核对操作标识、可选与可空的差别，至少重新生成一份代表性客户端跑兼容用例。

再追问：“旧客户端已经有的错误用法也要保留吗？”先区分已经承诺的行为、偶然被接受的行为和会导致越权或数据损失的行为。普通格式变化可以统计调用面、通知迁移、并行接受定义清楚的两种形状，再按计划停止旧版。涉及错误放行或额外泄露的路径，不能为了兼容继续暴露；先限影响，明确安全替代与恢复办法。两种格式同时出现且互相矛盾时应明确拒绝，不能临时按字段顺序猜。

### 第三场，回答类型、校验和状态的边界

面试官：“输入既有严格类型，又有冻结设置，为何还要做一次整表检查？”

参考回答：“严格类型解决这个数是不是整数，字段范围解决这个数本身能不能拿来当页码，整表规则解决这些数放在同一份资料里是否成立。冻结限制普通赋值，不检查你用可信更新路径构造的那份新拷贝。第四版是十二到十八，起始改二十作为单个数合法，复印后得到二十到十八，整表才会拒绝。我会从明确提交的字段重新构造普通数据，再走完整模型。”

追问：“前端也检查页序，那后端能不能省掉？”前端有助于马上提示，不能代表所有发请求的程序。更关键的是它看到的可能是旧表。后端要针对真实候选检查，写回时还需确认依据版本没有改变。跨表的唯一性、库存式的总量约束等，要在足以覆盖全部参与者的存储边界保证。一个进程里的模型没有能力替所有写入者作证。

再追问：“旧表本身坏了，仍然给四二二吗？”要把读取旧表、输入材料、构造候选、输出收条分成可识别的步骤。坏旧表和程序生成的坏收条属于服务内部问题，按故障处理而非让编辑反复提交。对编辑给受控说明和关联编号，对内部记录故障阶段、受影响版本与脱敏原因，必要时暂缓该类写入并用可信修订记录恢复。

### 第四场，两种异步写法到底让出了什么

面试官：“在 `async def` 里面调用普通同步读库函数会怎样？普通 `def` 的路由不是也能工作吗？”

参考回答：“一个事件循环要照看许多正在等待的请求。异步函数只有在执行到能真正暂停的等待处时，才有机会让调度员去做其他事。普通阻塞函数被我直接调用，不会因为外面写了异步就自动搬走。FastAPI 负责调用的普通同步路径函数和普通同步依赖通常会送到线程池运行，这和我自己在异步函数里直接调用工具函数不同。”

追问：“那全部换成同步函数是不是最稳？”同步库不能立即替换时，走受控线程池有其价值，但线程池也有额度，用满了请求仍会排队，还可能和其他需要线程的工作争用。要测排队时间、实际运行时长、下游连接上限和取消后的资源占用。若底层提供成熟的异步驱动，可以让大量等待中的工作不必各占一条运行线程；下游能同时处理多少却不由这个语法决定。

再追问：“图像运算重怎么办？”先做测量，区分是读远端、解码、纯语言层循环还是本地计算库内部并行。对较长的计算，常把在线受理与受资源限制的独立计算工作者拆开，约束同时进行的数量、内存和时限。不要盲目给每个进程、每个计算库都开最大并行度。若任务很短且要严格同步返回，还得对照跨进程传输和排队成本，不能看到计算就固定回答上队列。官方关于[异步函数与普通函数如何被调用](https://fastapi.tiangolo.com/async/)能帮你校对前半段，性能结论仍需要自己的测量。

### 第五场，资源到底在哪个时刻才该归还

面试官：“有同事说连接越早还越好，直接把所有依赖都设成函数级，你如何评审？”

参考回答：“我先列出每个借用者最后一次用资源的位置。只在处理函数里做完校验、拿到独立的小对象，后面不再触碰连接，提早还很有价值。若返回的是之后才开始迭代的内容，函数返回不代表最后一次读取。`press.py` 里的故障顺序就是借出、交出响应对象、归还、发两百开头、再读发现关闭。先找最后一次使用，再选生命周期。”

追问：“那数据库提交放进依赖完成时不是很省事？”如果客户端得到成功的含义是事务已经确认，就不能让可能发生在正文交完以后的收尾承担唯一的最终确认。明确把确认放在可以处理失败并决定回复的阶段，必要时在确认前先检查将交付的成功对象能否正确构造，且异常路径能按存储规则回滚。资源清理与业务提交不是一回事。即便先确认成功，后续发送仍可能失败，客户端还需要能查到本次实际结果。

再追问：“后台任务能不能继续使用刚才那条连接？”我不依赖某个版本恰好表现出的先后次序。把任务所需的不可变编号和必要版本交出去，让它按自身权限和生命周期重新领资源，并核对实际状态。对于必须处理某一版的工作，只传图册号再读最新一版也不合格。若要保留不可变的修订内容，应由受控存储维护历史版本。

### 第六场，两个编辑都说自己成功，如何让调查有结论

面试官：“同一时间有两张第五版回单，你会先查哪里？”

参考回答：“先确认是否同一单位、同一本图册、同一个修订序列。我们的合同允许无变化请求返回原版本，因此两张同版号回单不一定错。再查是否同一业务动作重发、两次是否都宣称发生了有效变化、各自的依据版号与最终确认记录、回复由哪个实例发出。如果是两个不同有效修改都声称从第四版产出第五版，就要追共享存储的条件写和有没有旁路。”

追问：“怀疑并发，怎么不用线上流量证明？”让两次提交在读完旧值后同一处集合，确保两个候选都基于第四版。错误版即便最后排队写，也会两次成功而只留下一个候选。修复后断言一成一冲、未通过的必须是写回时版本不符、最终只前进一步。另建两个独立应用实例，各自从同一初态修改，看进程内约束是否仅在各自范围发挥作用。最后还得在与生产一致的隔离存储上验证真正的条件更新及错误路径，内存脚本不能替代它。

再追问：“网络超时后重试却收到冲突，是否说明第一次没写？”恰好相反，第一次完全可能已写成功，也可能别人先改。客户端给一次业务操作稳定的标识，服务端在授权范围内核对其对应的请求内容和最终版本。相同标识绑定了不同内容应拒绝，不能错误复用别人的结果。结果未知时先查确认记录，再决定是否允许重试，而不是自动用最新版本号重发旧单。

### 第七场，把一百次调用讲成一份能采取行动的事故报告

面试官：“看板成功率百分之九十八，校对部门只确认了九十一次，能不能说明有七份在网络中丢失？”

参考回答：“先对齐时段、单位和完成定义。按前面的合成样本，九十八是交了成功开头，九十五是正文交完，九十一是提醒完成。差距里三次停在发送过程中，四次停在后台公告栏。提醒完成也还不等于对方确认阅读。若业务另报九十一次人工确认，必须用同批任务标识核对是不是同九十一件，不能因为数字相等就视为同一批。”

追问：“只有十分钟，怎么分工？”一人按版本和办理类型定位新旧差异，确认受影响入口及观察器是否异常；一人对齐存储里已确认、待转交和允许运行的任务，冻结不明结果的重复发送；一人核实最近变更和可用回退路径。对值班负责人先说明确认的范围、仍未知的环节、当前止损及下次报信时间。只有收集到了每层证据，才为对应团队明确提出验证请求。

再追问：“为什么不按计数差自动重投七次？”计数不能指出哪七件、哪些材料今天还被允许送、哪些已经到达但确认丢失。按标识和状态核对，已提交但待转交的按既定策略补办，结果未知的先查证，内容不完整的要按同版重制，权限已经撤销的不能照旧发送。重复投递本身也应有防重和审计。

### 第八场，设计一间允许停一台服务器的制版室

面试官：“现有一个进程，要扩成允许单实例停机的服务。你从哪一层开始画？”

参考回答：“先问要守住的业务事实。已经确认的校样版本不能在切实例后消失，允许的接件延迟和已经开始的长任务怎么处理也要写明。入口把新请求分给健康的应用实例，实例不把唯一修订记录留在内存里。共享存储负责版本裁决、操作结果及可靠转交意图，独立工作者按编号处理。大制品按不可变版本和权限存取。切走一个应用实例前停接新任务，让在途请求有界排空，回收超时工作时要能区分已经产生的外部结果。”

追问：“画两个应用方框就高可用了吗？”不够。入口、存储、转交路径、制品区和身份服务可能各自形成单点。要知道失去其中一项后哪些功能仍可提供，哪些一定要拒绝。例如可以在已经明确允许时读取一个已确认的公开历史版本，却不能在写入主存储失联时让两间办公室各自改同一本。存储故障转移还得确认已提交版本是否可能回退、旧写入者是否被隔离、恢复后怎么核账。具体方案取决于选用的存储及业务允许的数据损失和恢复时间。

再追问：“上线新版要加页码字段，旧程序又不认识，如何退？”先确定旧版读取新记录会忽略这个字段、拒绝整条，还是整表覆盖时把它抹去。我们本课有禁止额外字段的模型，不能假定旧版自然兼容。可以先引入向后兼容的存储结构和读取适配，保留旧值表达，再逐批切换写入与读取；迁移有进度和一致性核对，保留回退窗口。直到确认不会再有旧写入者、旧任务和旧导出程序依赖原格式，才讨论移除。若新语义已经无法无损投回旧格式，停止新写入或前向修复比盲目切旧应用更稳妥。

### 第九场，请你现场删掉一半测试

面试官：“时间只够保留几类测试，你会留哪些？不要回答全都重要。”

参考回答：“预先按会不会让用户丢改动、看到不该看的内容、得到假的交接成功排序。先留下几组跑得很快的纯模型例子，包括省略、清空、跨页约束和边界十页；再保留一组由旧客户端调用的接口测试，检查参数位置、状态、公开字段和授权拒绝；留一个能稳定出现的并发次序和一项能证明资源不会提前归还的消息级用例。上线前必须另有对目标存储及运行方式的集成检查。”

追问：“本机回环为什么不排第一？”因为它覆盖的是测试传输替身无法完全证明的客户端与后台完成先后，代价和环境要求更高。若这次变更是返回处理时机、服务器版本或者网络层，我会调整优先级，把它和真实代理配置下的专项测试提上来。若只是增加标题长度约束，首先证明旧输入、边界值、错误位置、历史数据读取与新合同能兼容。删减要根据这次变更的危险路径做，不靠一个固定测试层级表。

再追问：“能用一句话说出自己没有测到什么吗？”可以：“我在固定版本的本机环境验证了框架分拣、模型约束、依赖退出、回复消息、并发交错和一条本机网络路径；没有实测多实例数据库提交、真实身份系统、代理缓冲、灾备切换和生产容量。”能把自己的证据停在哪儿说清楚，往往比把所有测试都叫作端到端更可信。

## 毕业题：把一份河岸索引交给下一班，不许沿用旧答案

### 第一张考卷，只给你纸和笔

现在接手十六号图册，第八版，页眉“北岸”，从三十一页到三十八页，备注为“河名待核”。沿用课堂的页数、空值、无变化和拒绝规则。甲要求起始改成三十七；乙要求末页改成三十五；丙什么都不改，只想明确清空备注；丁希望只把末页调到四十；戊的单上写“页眉为空、备注为空”。每张先单独基于第八版验收。

在纸上填五行：来单明确提了哪些格子，能否形成修改单对象，合入后能否得到合法整表，当前版本应该变成几，用户能从公开收条看到什么。第六行自己设计一个比最大合法长度多一页的反例。标题没有写、标题写了空值、标题只有空格，也请用三行分别解释。

第二轮只让甲、乙同时办，持有的版号相同。假设系统能够拒绝写入过时的候选，且这两人都愿意对照新版本。你能不能像 `race.py` 那样让两个结果最终一起成立？再加一份不影响页码的清备注请求，应该从哪一版开始办？请分清检查失败和版本冲突的先后。

### 第二张考卷，只给你一段交接记录

校对员拿到一份共四页的试印任务，约定每页恰好交一个非空内容块。监测记录按顺序显示：领到样册、交出响应对象、发送成功开头、读第一页、交第一块且还有后续、读第二页、交第二块且还有后续、开始读第三页、出现读取超时、归还样册。没有最后结束消息，提醒状态未知。第二天有人说：“能看见归还，说明整单成功，可以从第四页开始续印。”

请单独写一段给校对组的结论和一段给程序组的查证计划。各自回答：能确认什么，还不能确认什么，先停止哪项危险操作，需要谁拿哪份记录再决定。把前面过早归还样册那次和这次相比，哪一个时间顺序足以让你先放下原来的假设？

### 第三张考卷，把自己的判断变成可运行检查

先建 `exam.py`，只从 `edition.py` 导入表格与合并函数。可以先合上答案写出这三段：构造新的旧表；把每张独立来单转换成候选；把甲乙两种提交顺序都走一遍。下面是校对程序，做完再用它对照。“通过”只指这份程序检查的候选表，不涉及存储版本和服务权限，别把纸面上的第八版偷偷当成已经加入了这个脚本的并发约束。

```python
from pydantic import ValidationError
from edition import Sheet, Correction, merge

original = Sheet(first=31, last=38, title="北岸", note="河名待核")
a = {"first": 37}
b = {"last": 35}

def mark(old, fields):
    try:
        change = Correction(**fields)
    except ValidationError:
        return "form", old
    try:
        proposed = merge(old, change)
    except ValidationError:
        return "sheet", old
    return "ready", proposed

if __name__ == "__main__":
    for fields, expected in [
        (a, "ready"), (b, "ready"), ({"note": None}, "ready"),
        ({"last": 40}, "ready"),
        ({"title": None, "note": None}, "sheet"),
        ({"last": 41}, "sheet"), ({"title": " "}, "form"),
    ]:
        stage, result = mark(original, fields)
        print(fields, stage, result)
        assert stage == expected
        if expected != "ready":
            assert result == original
    for left, right in [(a, b), (b, a)]:
        stage, draft = mark(original, left)
        assert stage == "ready"
        stage, held = mark(draft, right)
        assert stage == "sheet" and held == draft
        stage, final = mark(held, {"note": None})
        assert stage == "ready" and final.note is None
        print("kept", final.first, final.last, final.note)
```

执行 `.\.venv\Scripts\python.exe exam.py`。`ready` 是候选就绪，`form` 表示连修改单都不合格，`sheet` 表示拼成整表时才被拒绝。最后两行 `kept` 应当分别保留三十七到三十八、三十一到三十五，两份备注都清空。若第二次组合没有退回，查 `mark` 第二次收到的是第一次通过的 `draft`，还是又拿回了最初那张 `original`。许多“组合测试”只是不小心把两次孤立测试重做了一遍。

### 老师的批注与给下一班的交付

独立验收时，甲、乙、丙、丁都能改到第九版。甲剩两页，乙剩五页；丙不动页眉页码，内部备注清了，公开回单上仍不应多出一栏备注；丁是三十一到四十，正好十页。这里戊的两个“空”按显式空值提交，能进入修改单模型，但完整页眉不允许为空，整单不生效，原备注也不许顺带清掉。末页四十一是十一页，仍在第八版。标题省略保留原值，明确提交空值在合入时退，纯空格先被修剪再在修改单阶段退。

同时办理时，先被确认的一项把版本推进到九，另一个原来拿的八不再有效，应收到冲突。即便换成第九版再检查，也会拼出三十七到三十五，必须按整表错误拒绝。不能把冲突、重新对照、重新检查这三步挤成一句“自动重试成功”。丙在核对现有备注和改动意图后，基于第九版授权提交，可以完成到第十版。要让甲乙的意图都落实，必须请人重新决定有效的页码区间，程序不能替他们对调首末页。

第二张卷子，只能确认应用向下一个环节交过两个内容块，读第三页时出现了超时，随后出现归还。归还在故障之后，和上一回在第一次读取之前已经还掉的直接证据不同。不能据此排除其他资源故障，也不能证明对方已经收到哪两页。先不要标成交接完成、不要直接从第四页续印、不要贸然补发提醒。核对同一版的接收确认、应用读取记录、发送错误和已经产生的制品；如果没有可信的分段确认与续接协议，按业务规则重新准备一份完整、同版、可核对的校样。

交作业时，给自己的 GitHub 学习仓库留下一份最小可运行的程序和实验说明。说明文件写清实际日期、系统、依赖版本、从哪个文件开始、哪些命令依赖同目录的旧模块。把失败版和修复版的观察轨迹并排放，至少保留一份明确输入、预期、实测、解释和复测记录。把纸上的容量计算、事故判断、尚未实测的存储设计单独放到推演笔记，不要拿它们当成真实项目业绩。

全部脚本退出后，确认没有本次测试服务仍在监听。只保留合成数据与自己审核过的源码和记录，不提交虚拟环境、解释器缓存、机器绝对路径、组织镜像地址、真实票据和内部图册。以后要重做，按清单在新的个人练习目录重建环境即可；不再需要本次工具箱时，先在文件管理器确认是这个练习的 `maproom` 文件夹，只清理其中可重建的 `.venv` 和缓存，不动其他项目。

最后把修改单、校样、回单三张纸摊在别人面前，请他随意指出一处“看起来成功”的地方。你能不能说清这处成功由谁决定、还缺哪一层证据、如果下一步失败要保留什么？若能，再去做真实数据库、身份系统和代理环境下的专项练习。大厂面试还会单独考编程、网络、系统设计和你真正承担过的故障处理。今天这间制版室给你的，是可以亲自复现并经得住核对的一小段经验。
