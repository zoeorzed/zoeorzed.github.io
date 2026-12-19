(() => {
  'use strict';
  const refs = {
    layout:['Azure AI Search · 版面与标题','https://learn.microsoft.com/en-us/azure/search/search-how-to-semantic-chunking'],
    parent:['Amazon Bedrock · 父子分块','https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html'],
    text:['Elasticsearch · 全文索引','https://www.elastic.co/docs/reference/elasticsearch/mapping-reference/text'],
    vector:['Qdrant · HNSW 与字段索引','https://qdrant.tech/documentation/indexing/'],
    hybrid:['Qdrant · 多路召回与融合','https://qdrant.tech/documentation/hybrid-queries/'],
    rrf:['Elasticsearch · 混合检索','https://www.elastic.co/docs/solutions/search/hybrid-search'],
    rerank:['Elasticsearch · 语义重排','https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/text-similarity-reranker-retriever'],
    eval:['Microsoft Foundry · 检索与生成评测','https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators'],
    split:['LangChain4j · 递归切分','https://github.com/langchain4j/langchain4j/blob/main/langchain4j/src/main/java/dev/langchain4j/data/document/splitter/DocumentSplitters.java']
  };
  // 每条数据独立描述项目事实、外部参照、建议与实验，不在页面请求用户知识库。
  const topics = [
    {
      id:'chunk', name:'文档切分', question:'同一段里有三套操作，应该从哪里切？',
      lead:'先看适用型号和系统版本，再检查长度。即使只有 320 个字符，也可能装着三个不同的答案。',
      figure:'一篇故障说明，三条处理分支', labels:['旧版整块','当前分支'],
      lanes:[
        [['D22 · 第 2 块','320 字符'],['三个分支放在一起','Android TV / Google TV / Capsule II'],['按整块召回','型号边界混在正文里']],
        [['识别适用范围','型号 + 系统 + 故障'],['分别建立知识块','每块带自己的条件和风险'],['命中 Google TV','保留该版本的完整说明']]
      ],
      rows:[
        ['递归切分','有','普通文本按段落、行、句子等逐级切。上限 500 字符，重叠最多 80。','LangChain4j 允许按字符或 Token 控制长度。','保留递归兜底。实测中文长句和无标点长段。'],
        ['PDF / Word','有','Marker 提取章节，正文超过 500 字符才在块内再切，最后加上章节路径。','Azure 用版面布局识别标题与正文，保留来源标识。','保留章节。给同一节的短碎片加合并条件。'],
        ['表格','部分','有 table_html 的块保留原表，不走普通长度限制。','表格依赖表头、单位和行列关系。','长表按行组拆，每组带表头、单位和页码。'],
        ['Markdown 标题','无','上传的 Markdown 与普通文本走同一条路径。','标题层级可以成为每块的来源路径。','解析标题树，代码块和列表优先保持完整。'],
        ['型号与版本','部分','建内存索引时识别行首型号和系统标签，表格保持整块。查询和改写合并都检查范围。','字段过滤只能区分已正确标注的检索单元。','补足同一句混写、固件版本区间和条件缺失时的追问。'],
        ['父子分块','无','分支记录 parent_id，尚未回填父块正文。','Bedrock 可用子块检索，返回父块补全背景。','长说明书试用。短 FAQ 一问一答即可。'],
        ['语义 / Agent 切分','无','没有按句向量变化或模型判断来划分主题。','两者分别依赖向量相似度和模型判断，增加入库成本。','无结构长文再做实验，先验证现有规则错在哪里。']
      ],
      source:'ProductScope.java · split / accepts · KnowledgeBaseService.java · publish / addParsedDocument',
      refs:['layout','split','parent'], check:'用已标注的多版本问题，分别统计正确分支覆盖率和错版本混入率。切分改变后按证据内容对齐，不能只比较旧块 ID。',
      quiz:'既然有 80 字符重叠，为什么还要拆版本？', answer:'重叠只缓解块边界的信息丢失。D22 的三个分支已经在一个块里，增加重叠不能把它们分开。'
    },
    {
      id:'index', name:'检索索引', question:'有了向量，为什么还要逐块扫描？',
      lead:'向量负责表示内容，索引负责缩小查找范围。项目能算相似度，查询时仍会遍历本地文档。',
      figure:'同一份资料，查询时要看多少块？',labels:['当前实现','可选索引'],
      lanes:[
        [['JSON 加载到内存','生成 BGE 或哈希向量'],['先检查范围','查 BM25 倒排表 / 余弦扫描'],['全量排序','选出分数靠前的块']],
        [['入库时建索引','词项 / 向量 / 版本字段'],['按条件找候选','倒排表 / HNSW 近邻图'],['合并候选','再取最相关的块']]
      ],
      rows:[
        ['词项检索','有','Bm25Index 在入库或更新快照时按空格和 2–3 字滑窗建「词 → 文档与词频」倒排表并预算长度惩罚。查询只对问题分词、按词查命中段；文档不变时只读，更新时整份重建切换。','Elasticsearch 把文本分析成词项，用倒排索引从词定位文档。','数据增长时压测索引重建耗时与内存，必要时评估领域分词器。'],
        ['向量表示','有','本地 BGE-small-zh-v1.5 生成 512 维向量。未安装时 auto 可用原 256 维哈希，普通容器默认轻量运行。','语义模型可以把字面不同、意思接近的表达映射到邻近位置。','用“开机卡住”和“停在启动画面”测试同义召回。'],
        ['近邻索引','无','向量侧采用内存全量精确扫描（等价于向量库里的 Flat 扫描，无近邻图加速结构）。可选写入 VectorStore 没有改变主查询路径。','Qdrant 可在图上近似找邻居，也可按数据规模选择扫描。','小库保留精确扫描。规模增长时对照 HNSW 的漏召、内存和耗时。'],
        ['字段过滤','部分','原问与改写按已识别范围过滤，未知和未标注的通用段仍可能入选。','Qdrant 可为结构化字段创建 payload 索引。','把可信的版本作为过滤条件。用户没说版本时避免猜测。']
      ],
      source:'KnowledgeBaseService.java · publish / search · Bm25Index.java · LocalRagModels.java · scripts/rag_infer.py',
      refs:['text','vector'], check:'用同一批向量，把全量精确搜索当基准，分别记录 ANN 的 Top K 重合率、P95 延迟、索引构建时间和内存。另测语义相关性。',
      quiz:'把哈希向量放进 HNSW，能解决同义词问题吗？',answer:'HNSW 加速在已有向量空间里找邻居。换语义模型才会改变向量所表达的含义，换模型后要重建文档向量。'
    },
    {
      id:'recall',name:'混合召回',question:'型号要精确，故障描述又可能换个说法，怎么一起找？',
      lead:'先让两路检索各自找证据，再决定怎么合并。加权分看差距，RRF 看名次，两者会选出不同的候选。',
      figure:'两路检索如何合成一张候选表',labels:['当前实现','RRF 备选'],
      lanes:[
        [['原问 + 改写','最多 4 个不同问法'],['每个问法单独打分','BM25 × 0.45 + 向量 × 0.55'],['跨问法按 ID 去重','先遇到的结果保留']],
        [['原问与版本条件','分别检索词项和语义'],['保留两份排名','每份取前 K 个候选'],['累加倒数名次分','交给重排器精排']]
      ],
      rows:[
        ['查询改写','有','原问加最多三条改写，并发检索。改写失败仍搜原问。','多路检索可以针对不同表示分别取候选。','改写时保留型号、系统和否定词，检查改写是否引入错误版本。'],
        ['候选规模','有','聊天链路取 3 条。每个问法先取 max(TopK, 5)，再过滤零分。','Qdrant 的 prefetch 可独立指定各路候选数量。','固定最终条数，比较扩大候选池的收益和延迟。'],
        ['结果融合','有','两路分别除以各自最大正分后加权。图中是配置默认值。','Elastic 和 Qdrant 支持 RRF，按排名合并，降低对分数尺度的依赖。','分数可校准时保留加权，同时在同一题集上试 RRF。'],
        ['跨问法去重','部分','putIfAbsent 按块 ID 保留先出现的候选。','同一证据在多份排名中出现，可以累积名次贡献。','单独比较保留首条、取最高分和按名次融合。']
      ],
      source:'KnowledgeToolManager.java · searchWithRewrite · KnowledgeBaseService.java · search · application.yml',
      refs:['rrf','hybrid'],check:'保持切分和重排不变，在重排前统计 Recall@K。把精确型号、同义表达和多条件问题分开看，比较不同候选预算。',
      quiz:'正确片段没有进入候选池，换更强的重排模型有用吗？',answer:'重排只能调整候选顺序。先核对入库、查询条件、各路候选、融合和截断位置，找到片段从哪里消失。'
    },
    {
      id:'rerank',name:'候选重排',question:'正确的块已经召回，重排模型看到了关键句吗？',
      lead:'39 个父块生成了 45 个检索段。超过 K 条才调重排器，默认 LLM 整组排序，也可切换本地 Cross-Encoder 或关闭重排。',
      figure:'同一批候选，两种排序方法',labels:['默认 LLM','可选本地'],
      lanes:[
        [['去重后的候选','数量大于 TopK 才重排'],['LLM 一次看一组','标题 + 动态 256 正文'],['按索引数组取结果','编号不足 K 则回退']],
        [['同一批候选','先保留版本与命中片段'],['逐对计算相关性','问题 × 每个候选的证据窗口'],['按相关性选 TopK','超时仍可回退到原排序']]
      ],
      rows:[
        ['触发条件','有','去重后数量不超过 TopK 就直接返回，保留合并顺序。','Elastic 的重排窗口决定拿多少条结果再打分。','先区分正常跳过、重排成功、异常回退。'],
        ['重排输入','有','两种模型共用动态 256。标题单列，正文取与原问相关的连续区间。','候选条数与单条可见字数是两个独立限制。','先试命中句前后文、完整短块，保留版本限制和风险提示。'],
        ['模型排序','有','Listwise 模式把整组交给 LLM，解析零基编号，过滤越界与重复。','可用专门的语义重排器对问题与候选分别打分。','固定同一批候选，对比原始混合分、LLM 和交叉编码器。'],
        ['失败回退','有','异常或有效编号不足 K 时整组按混合分回退，单独记失败计数。','重排属于额外的推理步骤，需要控制延迟与故障影响。','记录超时、无效输出、缺额率，评估用原排序补足的效果。']
      ],
      source:'CandidateRanker.java · rank / listwise · KnowledgeToolManager.java · searchWithRewrite',
      refs:['rerank'],check:'固定候选与窗口，分别统计 nDCG@3、回退原因、输入 Token 和 P95。',
      quiz:'日志里 reranked=false，就说明重排服务坏了吗？',answer:'候选不超过 TopK 时会正常跳过。结合候选数、fallback_used 和 error 判断是否发生重排异常。'
    },
    {
      id:'evidence',name:'证据窗口',question:'固定预算下，怎样让重排器看见关键句？',
      lead:'窗口控制每条候选交给重排器的正文范围。标题另附，最后返回完整检索段。用下方四道真实问题试一试，最后两道是反例。',
      figure:'第 11 题 · 标注“电噪声”从第 330 字符开始',labels:['固定 256','动态 256'],
      lanes:[
        [['从段首开始','原文 361 字符'],['截取前缀','第 1–256 字符'],['未覆盖','仍可能根据标题排对']],
        [['匹配不同词项','重复型号降权'],['选连续区间','第 95–350 字符'],['覆盖关键短语','入选后仍返回全文']]
      ],
      rows:[
        ['选窗','有','中文二、三元组和英文数字词项匹配。按不同词项加分，频繁出现的词降权，最高分相同时取先出现的范围。','服务于排序的文本截取与入库分段是两个步骤。','观察同义词改写、长距离条件和否定词丢失。'],
        ['边界','有','默认上限 256 个 UTF-16 单位，能容纳时保全命中句，再补两侧。短段保留全文，无匹配用前缀。','字符预算与模型 Token 限制不同。','保留固定 180、256、512 作为对照。'],
        ['证据可见','部分','20 题中动态 256 有 18 题完整包含标注。升级失败和添加设备两题没有完整覆盖。','可见性、排名和生成质量分别计分。','先检查标注位置，再看实际名次与答案引用。']
      ],
      source:'EvidenceWindow.java · select / scan · CandidateRanker.java · rank · RAG_RERANK_WINDOW=dynamic · RAG_DYNAMIC_CHARS=256',
      refs:['rerank'],check:'切换第 12 和 20 题，观察截断与跳过。切换到效果评测，区分可见性、回退和首位命中。',
      quiz:'选窗算法知道标注答案在哪里吗？',answer:'它只读取原问与当前候选。橙色标注用于评测和讲解，不参与选窗。'
    },
    {
      id:'context',name:'上下文组装',question:'命中了操作步骤，怎样把适用条件和风险一起带回来？',
      lead:'让小块负责定位，再根据同一版本、同一故障的父块补全信息。回填整本手册可能把刚排除的其他版本又带回来。',
      figure:'从一个命中点，回到一段完整证据',labels:['当前实现','父子检索'],
      lanes:[
        [['入选块','最多 3 条聊天结果'],['拼接完整内容','标题、相关度和可用来源'],['交给模型','同一块可能含多个版本']],
        [['命中子块','Google TV · 开机动画'],['按 parent_id 回查','限定同型号、版本与故障'],['父块去重后组装','适用条件 + 步骤 + 风险']]
      ],
      rows:[
        ['上下文来源','有','直接使用 SearchResult.content，不沿用动态 256 的截取范围。','Bedrock 的层级分块可用子块定位，再返回对应父块。','先把同版本、同故障作为一个父块，短 FAQ 直接返回。'],
        ['回填与去重','无','分支有父块标识，按段 ID 去重，尚未按父块回填。','多个子块可对应同一个父块，返回结果可能少于命中数。','按父 ID 合并，保留命中句位置，并限制总 Token。'],
        ['证据追踪','部分','有来源文件时附文件名、页码和续表表头来源页。','Azure 的索引投影保留子块与父文档关系。','为回答中的关键条件保留可回溯的子块和来源。'],
        ['条件缺失','部分','当前这段上下文组装逻辑直接拼接搜索结果。','同名产品可能对应不同版本，无法仅凭相关度判定。','信息不足时先询问系统版本，避免把多个分支揉成一个答案。']
      ],
      source:'EchoMindController.java 156–170、339–360 · KnowledgeBaseService.java 102–121 · SearchResult.java',
      refs:['parent','layout'],check:'在相同 Token 预算下对比只给子块、补相邻块和回填父块。看关键条件是否完整、是否混入错误版本、引用能否定位原句。',
      quiz:'三个子块都属于同一个父块，最后应拼三次吗？',answer:'只放一次父块，记录三个命中位置。其余预算优先给互补证据，必要时继续取候选。'
    },
    {
      id:'eval',name:'效果评测',question:'答案错了，怎么定位是哪一层出了问题？',
      lead:'同一道题，依次看候选、最终排名、模型输入和回答。每层都留下可对照的证据，才能判断下一步该改哪里。',
      figure:'把最终回答拆成可定位的中间结果',labels:['已有入口','建议补测'],
      lanes:[
        [['离线意图基线','检查分类与降级'],['应用评测','调用编排器和裁判模型'],['HTTP 场景复核','另查真实聊天路径']],
        [['冻结问题与证据','标注型号、条件和风险'],['记录候选和名次','重排前后分别打分'],['核对最终回答','版本、依据、延迟与成本']]
      ],
      rows:[
        ['意图基线','有','离线规则分类有独立的准确率和 Macro-F1。','检索评测用查询与证据相关性标注。','分清路由错误和检索遗漏，分别建表。'],
        ['召回完整度','有','新切分下，20 题混合召回 Recall@5，哈希 19/20，BGE 20/20。','每题 Recall@K = 前 K 条命中的相关证据数 ÷ 已标相关证据数。','对同一套证据标注测候选池，另列无答案题。'],
        ['排名质量','有','冻结每题 5 条候选，对照 4 种窗口和 2 种重排器。','Foundry 支持 nDCG 等排序指标，越相关的证据越靠前越好。','固定候选集，比较重排前后 nDCG@3 和首条正确率。'],
        ['回答有据','部分','已有 HTTP 场景与内容复核，可回到书桌评测台查看样例。','检索相关与回答有依据需要分别检查。','把漏风险、错版本和无依据扩写分别计数，保留可复核片段。'],
        ['运行代价','部分','已记录重排耗时、回退和 LLM 输入 Token，未测整条问答链路。','候选数量、模型次数和上下文长度都会改变成本。','固定并发与缓存条件，同步报告 P95、Token 和失败率。']
      ],
      source:'RagWindowExperiment.java · RagWindowReplay.java · scripts/rag_window_report.py · docs/rag-windows.md',
      refs:['eval'],check:'每次只改一个变量。用开发集调整参数，最后在未用于调参的保留集验证。记录样本量、版本、失败题和运行条件，避免把演示数字写进简历。',
      quiz:'排名指标变好，为什么客服答案仍可能出错？',answer:'重排只衡量相关材料是否靠前。还要检查风险句是否进入最终上下文、模型是否遵守版本边界，以及关键结论能否追溯到证据。'
    }
  ];
  function buildLabs({options,slider,group}){
    return {
      chunk:{
        title:'切开这段资料',controls:options('切分边界',['按原块','按适用范围']),
        draw: v => group(['Android TV','Google TV','Capsule II'],v?[1]:[0,1,2])+
          `<p>${v?'只选中 Google TV 分支。拆分时把版本名和风险提示一起写入新块。':'原块包含三条分支，长度没有触发 500 字符上限。试着切换到「按适用范围」。'}</p>`
      },
      index:{
        title:'查找词项 Google',controls:options('索引演示',['逐块扫描','倒排索引']),
        draw: v => group(['A · Android','B · Google','C · 音频','D · Google','E · 充电'],v?[1,3]:[0,1,2,3,4])+
          `<p>五块示例 · ${v?'入库时已按文档内容建好倒排表 Google → {B: 1, D: 1}。查询只对问题分词，直接查表只算 B、D，A/C/E 全部跳过；文档更新时随快照重建。':'依次检查 A 到 E，每次查询都要翻遍全部块，只有 B、D 含 Google。图中高亮的是本次需要检查的块。'}</p>`
      },
      recall:{
        title:'调节 BM25 权重',controls:slider('词项占比',0,100,45),
        draw: v => {
          const scores=[['A 型号匹配',1,.25],['B 同时匹配',.82,.80],['C 语义相近',.09,1]];
          const ranked=fn=>scores.map(([title,a,b])=>[title,fn(a,b)]).sort((a,b)=>b[1]-a[1]);
          const list=(name,values,n)=>`<div class="rank"><b>${name}</b>${values.map(([title,value])=>`<span>${title} <em>${value.toFixed(n)}</em></span>`).join('')}</div>`;
          const rank=(x,i)=>1+scores.filter(s=>s[i]>x).length;
          return list('加权分',ranked((a,b)=>(a*v+b*(100-v))/100),3)+list('RRF',ranked((a,b)=>1/(60+rank(a,1))+1/(60+rank(b,2))),5)+
            '<p>模拟两路归一化分数（词项 / 向量）　A 1 / 0.25　B 0.82 / 0.80　C 0.09 / 1。滑块只改变加权分。这里的 RRF 对每路累加 1 ÷（60 + 名次），保持原始排名就不会变。</p>';
        }
      },
      rerank:{
        title:'旧版固定前缀能看到多少？',controls:slider('正文上限',1,320,180),
        draw: v => `<div class="meter" style="--pct:${v/3.2}%"><i></i></div>
          <div class="ticks"><span>1</span><span>213 · 风险提示起点</span><span>320</span></div>
          <p>旧版 D22 未拆分时的反例 · ${v<213?'模型还看不到 Google TV 分支的风险提示。':v<222?'已看到风险提示开头，句子尚未完整。':v===222?'风险提示整句可见。':'风险提示整句可见，也开始出现另一款产品的内容。'} 正文还剩 ${320-v} 字符未展示。</p>`
      },
      evidence:window.RagWindows.lab(options),
      context:{
        title:'选择回填范围',controls:options('上下文范围',['只给子块','同版本父块','整篇文档']),
        draw:v=>group(['型号与前提','命中步骤','清除风险','其他型号'],[[1],[0,1,2],[0,1,2,3]][v])+
          `<p>模拟回填 · ${['命中步骤很精确，但前提与风险被拆到别处。','保留命中位置，并引入该版本的前提和风险。','材料更全，同时混入其他型号的处理方法。'][v]}</p>`
      },
      eval:{
        title:'改变候选数量 K',controls:slider('前 K 条',1,5,3),
        draw:v=>group(['1 · 正确步骤','2 · 其他版本','3 · 音频','4 · 风险提示','5 · 充电'],Array.from({length:v},(_,i)=>i))+
          `<p>模拟标注 · 相关证据在第 1、4 位。Recall@${v} = ${v<4?'1 / 2 = 50%。候选里少了风险提示。':'2 / 2 = 100%。还要检查两条证据是否一起进入最终回答。'}</p>`
      }
    };
  }
  function more(id,tree){
    if(id==='eval')return window.RagWindows.results()+'<div class="ew-links"><a href="#demo-evidence">▶ 播放窗口移动过程</a><a href="#evidence">换一道题验证 →</a></div>';
    if(id==='evidence'||id==='rerank')return window.RagWindows.jump;
    if(id==='chunk')return tree('图解 · 上传同一份手册，文件格式怎样改变切分路径？','知识库上传 · 先识别文件类型',[
      ['TXT / MD / JSON','提取正文，JSON 先解析为文档','递归切分，异常时固定 500 字符切开'],
      ['PDF / Word 正文','Marker 识别章节与内容块','块内超过 500 字符才递归切分，再拼回章节路径'],
      ['PDF / Word 表格','Marker 提取表头与行列','有 HTML 的表块整体保留，保存来源与表格元数据']
    ],'保存父块 → 按明确型号和系统拆分 → 构建倒排表和本地向量')+
      tree('图解 · 按标题切完，遇到长短不一的章节怎么办？','建议方案 · 先识别同一业务范围内的自然边界',[
        ['过短 · 单句说明','先看相邻块是不是同一节、同一版本','条件一致再合并，独立问答单独保留'],
        ['合适 · 完整问答','问题、限制和答案已经齐全','保留自然边界，不强求凑满长度'],
        ['过长 · 使用手册','先找子标题、步骤和段落','仍然太长再递归切，给长表单独分组']
      ],'补回标题、版本和来源 · 再检查实际模型的 Token 预算');
    if(id==='index')return tree('图解 · BM25 倒排表的词从哪来？查询时怎么比全量扫描省事？','入库 / 更新快照 · 词随文档内容生成，不是预置词典',[
      ['怎么切出词项','空格切英文、型号与错误码','中文用 2–3 字滑窗切分，零分词器依赖'],
      ['倒排表存什么','词 → { 文档 ID: 词频 tf } 与每段长度惩罚','文档不变时只读，更新时整份重建并原子切换'],
      ['查询怎么用','只对用户问题分词，不再反复切文档','按词 O(1) 取命中段与 df，无关段直接跳过']
    ],'BM25 算分结果与旧版完全一致 · 消除每次查询重复分词与嵌套扫全库');
    if(id==='context')return tree('图解 · Google TV 分支的子块怎样回到父块？','建议父块 P2 · Capsule 3 Laser / Google TV / 卡开机动画',[
      ['子块 C1','适用型号与前置条件','parent_id = P2'],
      ['子块 C2 · 命中','用户描述与处理步骤','parent_id = P2'],
      ['子块 C3','操作影响和风险提示','parent_id = P2']
    ],'C2 命中 → 找到 P2 → 带回三段证据 · 同一父块只放一次');
    return '';
  }
  window.showPractice({
    topics, refs, heading:'RAG 检索', buildLabs, more,
    describe:t=>({owner:'NexusOps',href:'project-flows.html#'+(['rerank','evidence'].includes(t.id)?'algorithm-rerank':'ai-rag')})
  });
})();
