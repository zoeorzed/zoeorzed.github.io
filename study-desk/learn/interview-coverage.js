// Source chart labels, percentages, and structured mindmap exercise cards for offline practice.
const coverageTracks = {
  backend: {
    title: "后端开发",
    broad: [
      ["threads","并发与线程",25.5,"pool deadline volatile sync-aqs alt-print pool-sizing m1-n43 m1-n55 m1-n68 m1-n30 m1-n51 login"],
      ["java","Java / JVM / Spring",23.6,"hashmap gc jvm-mem springmvc g1 boot springtx gcdiag lru-cache sliding-window reverse-list m5-n8 m5-n16 m2-n41 m0-n24"],
      ["sql","MySQL 与 SQL",22.9,"explain mvcc mysql-lock mysql-logs mysql-deep-page index sql-topn springtx m7-n25 m7-n39 m7-n61 m7-n75 m7-n78 m7-n79"],
      ["redis","Redis 与缓存",22.3,"cache lock seckill redis-persist caffeine-l2 rate-limit leaderboard m8-n41 m8-n96 m8-n99 m8-n71 m8-n107 m8-n110"],
      ["distributed","分布式与消息队列",22.3,"outbox jmeter kafka-fast seckill-million m9-n37 m9-n40 m9-n42 m9-n21 m9-n18 m5-n26 m8-n39"],
      ["systems","网络、系统与安全",11.6,"tcp-handshake tcp-wave sse login m3-n67 m3-n26 m4-n43 m4-n34 m0-n48 agent-doc-access"]
    ],
    fine: [
      ["atomic","并发锁与原子性",8.5,"volatile sync-aqs alt-print lock seckill m1-n55 m1-n68 m8-n107 m8-n110"],
      ["mq","消息队列与消费",5.9,"outbox kafka-fast m9-n40 m9-n37 m9-n42 m9-n21 jmeter"],
      ["indexes","索引与慢 SQL",5.7,"explain index mysql-deep-page sql-topn m7-n39 m7-n61 m7-n25 m7-n26"],
      ["pool","线程池",5.5,"pool deadline pool-sizing m1-n40 m1-n42 m1-n43 m1-n51"],
      ["hot-cache","缓存一致性与热点",5.5,"cache redis-persist caffeine-l2 m8-n41 m8-n43 m8-n96 m8-n99"],
      ["isolation","事务隔离与 MVCC",3.9,"mvcc mysql-lock m7-n75 m7-n77 m7-n78 m7-n79"]
    ]
  },
  agent: {
    title: "AI Agent",
    broad: [
      ["orchestration","Agent 架构与编排",28.6,"routing m10-n22 m10-n30 m10-n41"],
      ["retrieval","RAG 与检索",28.6,"rag m10-n76 m10-n80 m10-n73 m10-n63 m10-n68 agent-doc-access"],
      ["tools","工具调用 / MCP / Skills",20.2,"tools m10-n10 m10-n56 m10-n53 m10-n58"],
      ["evaluation","评测与可靠性",15.8,"m10-n84 routing m10-n86 m10-n48 m10-n41"],
      ["prompt","Prompt 与模型应用",13.7,"m10-n7 m10-n18 m10-n78 m10-n1"],
      ["context","记忆与上下文",9.6,"memory m10-n36 m10-n38 m10-n1"]
    ],
    fine: [
      ["protocol","工具调用与协议",12.4,"m10-n56 m10-n10 tools m10-n58"],
      ["reranking","混合召回与重排",9.9,"rag m10-n76 m10-n80 m10-n70"],
      ["patterns","编排框架与范式",9.9,"m10-n30 m10-n22 routing m10-n41"],
      ["compression","会话记忆与压缩",6.5,"memory m10-n36 m10-n38"],
      ["metrics","评测集与指标",5.6,"m10-n84 routing m10-n86 m10-n70"],
      ["chunking","切片与知识更新",2.8,"m10-n73 m10-n63 m10-n65 m10-n68"]
    ]
  }
};

// Structured mind map node cards (deduplicated: m7-n74 merged into m7-n75, m8-n98 merged into m8-n96).
const coverageNodeCards = {
  "m1-n43": {
    topic: "线程池主要参数",
    categories: ["Java 并发"],
    title: "核心线程 2、最大线程 4，队列容量 1。前两个线程都忙，后续三项任务依次到达会怎样？",
    flow: ["先比核心线程数", "再看工作队列余量", "队满扩容至最大后拒绝"],
    response: {
      lead: "假设前两项任务都不结束，第 3 个入队，第 4、5 个依次触发创建非核心线程；若再来第 6 个才会触发拒绝策略。",
      points: [
        ["入队优先于扩容", "核心线程已满 2 个时，第 3 个任务先进入容量为 1 的阻塞队列，此时总线程数仍为 2。"],
        ["队满触发扩容", "第 4、5 个任务发现队列已满且线程数未到 4，分别新建非核心线程直接执行，达到最大线程数 4。"]
      ]
    },
    followups: [
      ["第 4 个任务是先执行，还是比队列里的第 3 个任务晚执行？", "通常会先执行。第 4 个任务直接交给新建的非核心线程运行，而第 3 个任务还在队列里等某个工作线程空出来再去取。"]
    ],
    scope: "能按“核心→队列→最大→拒绝”顺序推演每个任务的去向，不把“先扩容”和“先入队”说反。",
    studyLinks: [
      ["图解字典", "有界线程池与拒绝策略", "tea-backend.html#concurrency@1025"],
      ["项目题库", "线程池七个参数与执行顺序", "project-flows.html?question=c-thread-pool#interview"]
    ]
  },
  "m1-n55": {
    topic: "锁对象与临界区",
    categories: ["Java 并发"],
    title: "两个线程各自锁住不同对象，能保护同一份共享库存吗？",
    flow: ["确认共享状态", "检查锁对象是否同一把", "判断临界区能否互斥"],
    response: {
      lead: "不能。锁住不同对象时两个线程可以同时进入临界区，共享库存的读改写仍会交错导致超卖或少扣。",
      points: [
        ["互斥前提", "synchronized 的互斥建立在竞争同一个 Monitor 对象之上，各锁各的等于没有互斥。"],
        ["常见误区", "实例方法锁 this、静态方法锁 Class 对象，或多实例各自 new 一把锁，都会导致保护失效。"]
      ]
    },
    followups: [
      ["用 String 常量或业务订单号做锁对象有什么风险？", "不同业务如果恰好共用常量池里的同一字符串会误互斥；而每次 new String(\"order_1\") 又是不同对象会锁不住。单机按 key 锁需用统一锁表，跨实例则用分布式锁或数据库条件更新。"]
    ],
    scope: "讲清 Monitor 归属，并能区分单 JVM 锁与多实例共享资源的边界。",
    studyLinks: [
      ["图解字典", "synchronized 锁谁", "tea-backend.html#concurrency@287"],
      ["图解字典", "本地锁与多台服务器", "tea-backend.html#seckill@66"]
    ]
  },
  "m1-n68": {
    topic: "CAS 与 ABA",
    categories: ["Java 并发"],
    title: "CAS 看到值还是 A，能证明期间没有其他线程修改过它吗？",
    flow: ["回顾 CAS 比较条件", "构造 A→B→A 时序", "说明版本戳解法"],
    response: {
      lead: "不能。期间可能经历过 A→B→A 的变化，这就是经典的 ABA 问题。",
      points: [
        ["为什么察觉不到", "普通 CAS 只核对当前值是否等于预期值 A，不记录历史变更次数。"],
        ["如何规避", "给值配单调递增的版本号或时间戳（如 AtomicStampedReference），把值和版本一起做原子比较更新。"]
      ]
    },
    followups: [
      ["单纯做计数器加一，ABA 会出问题吗？什么场景会出事？", "纯数值累加通常不敏感；但在无锁链表/栈复用节点地址、或业务状态机（如余额扣了又充回原值）场景，ABA 可能导致引用错乱或跳过状态校验。"]
    ],
    scope: "能举出一个 ABA 时序例子，并说明除了 ABA 外 CAS 还有高竞争自旋开销和单变量限制。",
    studyLinks: [
      ["图解字典", "CAS 重试与 ABA", "tea-backend.html#concurrency@469"]
    ]
  },
  "m1-n30": {
    topic: "Java 内存模型 JMM",
    categories: ["Java 并发"],
    title: "生产者先写数据再写 volatile 标志，消费者看到新标志后为什么能读到数据？",
    flow: ["写出两端程序顺序", "连接 volatile 写读边", "用传递性推出可见性"],
    response: {
      lead: "靠 JMM 的 happens-before 规则与传递性保证，生产者写入标志前的所有写操作对看到新标志的消费者都可见。",
      points: [
        ["三条规则串联", "线程内“写数据 happens-before 写 volatile”，跨线程“写 volatile happens-before 读 volatile”，消费者内“读 volatile happens-before 读数据”。"],
        ["禁止关键重排", "volatile 写之前的操作不会重排到写之后，读之后的操作不会重排到读之前，防止标志提前暴露。"]
      ]
    },
    followups: [
      ["如果标志不是 volatile，只是普通 boolean，消费者可能遇到哪两种异常？", "一是消费者可能一直读到工作内存/寄存器里的旧缓存值死循环；二是即使读到 true，因为指令重排也可能读到尚未初始化完的数据。"]
    ],
    scope: "能用三条 happens-before 规则把安全发布串完整，而不是只背“加了内存屏障”。",
    studyLinks: [
      ["图解字典", "线程安全与 volatile", "tea-backend.html#concurrency@49"],
      ["项目题库", "volatile、synchronized 与原子类", "project-flows.html?question=c-volatile#interview"]
    ]
  },
  "m1-n51": {
    topic: "拒绝策略与反压",
    categories: ["Java 并发"],
    title: "提交线程是 HTTP 工作线程，选择 CallerRunsPolicy 会把压力移到哪里？",
    flow: ["识别调用者线程身份", "分析任务回退执行影响", "对比降级与反压取舍"],
    response: {
      lead: "压力会直接反压到 Tomcat 等 HTTP 工作线程，导致入口线程被慢任务占住，甚至拖慢其他正常接口。",
      points: [
        ["执行路径转移", "线程池未关闭且饱和时，CallerRunsPolicy 会让提交任务的线程亲自同步跑完该任务。"],
        ["级联阻塞风险", "若任务耗时较长（如调外部模型或慢 IO），HTTP 线程池很快被打满，全局接口排队超时。"]
      ]
    },
    followups: [
      ["那什么时候反而适合用 CallerRunsPolicy？", "异步批量消费线程（如 MQ 消费者或离线任务分发线程）本身只服务这一类任务，反压刚好能自然降低拉取速度而不影响在线 HTTP 入口。"]
    ],
    scope: "对比 AbortPolicy、CallerRunsPolicy、DiscardPolicy 在在线接口和后台批处理中的不同后果。",
    studyLinks: [
      ["图解字典", "有界线程池与拒绝策略", "tea-backend.html#concurrency@1025"],
      ["项目题库", "为什么不让请求线程直接执行", "project-flows.html?question=n-thread-pool#interview"]
    ]
  },
  "m5-n8": {
    topic: "Spring Bean 线程安全",
    categories: ["Spring", "Java 并发"],
    title: "一个单例 Service 把“当前用户”写在实例字段里，两个并发请求会怎样？",
    flow: ["确认 Bean 默认作用域", "模拟两请求交替读写字段", "给出无状态改法"],
    response: {
      lead: "两个并发请求共享同一个实例字段，会互相覆盖，导致 A 用户的请求误拿到 B 用户的身份或数据。",
      points: [
        ["单例共享状态", "Spring Bean 默认是 singleton，全容器只有一个对象实例，成员变量被所有请求线程共享。"],
        ["正确隔离方式", "保持 Service 无状态，用户身份通过方法参数传递，或在请求入口放进 ThreadLocal 并在请求结束时清理。"]
      ]
    },
    followups: [
      ["把 Service 改成 prototype 作用域能彻底解决吗？如果它被注入到单例 Controller 里呢？", "不能直接解决。单例 Controller 只在启动时注入一次 prototype Bean，之后每次请求用的还是同一个对象；必须改为方法参数、ThreadLocal，或使用 ObjectProvider/ScopedProxy。"]
    ],
    scope: "能区分无状态依赖注入字段（如 Mapper/其他 Service）与可变请求态字段。",
    studyLinks: [
      ["学懂基础", "Spring 从请求到容器", "spring-basics.html"],
      ["项目题库", "单例 Bean 的字段安全吗", "project-flows.html?question=c-ioc#interview"]
    ]
  },
  "m5-n16": {
    topic: "Spring AOP 与自调用",
    categories: ["Spring"],
    title: "同一个 Service 内 this.save() 调用带事务注解的方法，会经过 Spring 代理吗？",
    flow: ["定位调用发起对象", "判断是否经过代理入口", "说明常见修复手段"],
    response: {
      lead: "默认动态代理模式下不会经过 Spring 代理，内层 @Transactional（以及其他 AOP 切面）不会新触发。",
      points: [
        ["绕过代理原因", "this 指向的是目标原始对象而不是容器生成的代理对象，方法调用直接留在类内部。"],
        ["影响与解法", "若外层已有事务则沿用外层，若外层无事务或内层需要 REQUIRES_NEW 就会失效。通常拆到独立 Bean，或通过注入自身代理/TransactionTemplate 解决。"]
      ]
    },
    followups: [
      ["除了同类自调用，还有哪些常见原因会导致 @Transactional 不按预期回滚？", "方法不是 public、异常被 try-catch 吞掉未重新抛出、抛出的是 checked 异常且未配 rollbackFor、或者底层数据库引擎不支持事务（如 MyISAM）。"]
    ],
    scope: "把“不经过代理”和“异常规则不匹配”两类事务失效分清楚。",
    studyLinks: [
      ["真实复盘", "Spring 事务失效有哪些场景", "interview-recap.html#N03"],
      ["项目题库", "同类自调用与事务代理", "project-flows.html?question=y-tx-proxy#interview"]
    ]
  },
  "m2-n41": {
    topic: "OOM 与内存泄漏",
    categories: ["JVM", "性能排查"],
    title: "堆回收后仍不断上涨，怎样区分正常业务留存与内存泄漏？",
    flow: ["对齐相同流量窗口", "观察每次 GC 后谷底", "抓堆快照查支配树"],
    response: {
      lead: "核心看相同负载下每次 Full GC / Mixed GC 后的“堆占用谷底”是否单调抬升，再用 Heap Dump 核对对象持有链。",
      points: [
        ["趋势区分", "正常业务留存会随流量回落而下降，或稳定在缓存上限；内存泄漏则是回收后基线持续爬升，最终触发 OOM。"],
        ["根因定位", "导出堆转储（Heap Dump），用 MAT 看 Dominator Tree（支配树）和到 GC Roots 的引用路径，确认对象是否超出业务生命周期仍被静态集合、ThreadLocal 或缓存强引用。"]
      ]
    },
    followups: [
      ["容器里 Java 进程没报 Java heap space 就直接退出码 137，可能是什么问题？", "往往是进程总常驻内存（堆 + 元空间 + 线程栈 + 直接内存 + 代码缓存）超过了容器 cgroup 内存上限，被宿主机 Linux OOM Killer 杀掉，而不仅仅是堆内泄漏。"]
    ],
    scope: "回答排查题时记住“看谷底曲线 → 抓 Heap Dump → 查 GC Roots 引用链 → 给缓存设上限和过期”。",
    studyLinks: [
      ["图解字典", "内存泄漏与堆快照排查", "tea-backend.html#jvm@856"],
      ["图解字典", "容器 OOMKilled 与堆上限", "tea-backend.html#jvm@1063"]
    ]
  },
  "m0-n24": {
    topic: "hashCode 与 equals",
    categories: ["集合与算法"],
    title: "两个 UserKey 满足 a.equals(b)，它们的 hashCode 必须相同吗？反过来呢？",
    flow: ["明确 Object 通用约定", "正向与反向分别回答", "联系 HashMap 查找后果"],
    response: {
      lead: "equals 为 true 时 hashCode 必须相同；反过来 hashCode 相同，equals 不一定为 true。",
      points: [
        ["为什么正向必须成立", "HashMap/HashSet 先用 hashCode 定位桶，再用 equals 对比键。若只重写 equals 不重写 hashCode，逻辑相等的两个对象可能落到不同桶，get 会查不到。"],
        ["为什么反向不要求", "哈希值空间有限（32 位 int），不同对象发生哈希碰撞是正常现象，桶内再通过 equals 精确区分。"]
      ]
    },
    followups: [
      ["为什么建议用不可变对象做 HashMap 的 key？", "如果对象放入 Map 后修改了参与 hashCode 计算的字段，再次查询会算出新桶位置，既取不到原值也删不掉，容易造成隐蔽的内存泄漏。"]
    ],
    scope: "结合 HashMap 的定位逻辑把两条契约讲透，而不是死背口诀。",
    studyLinks: [
      ["项目题库", "==、equals 与 hashCode 关系", "project-flows.html?question=c-equals#interview"]
    ]
  },
  "m7-n25": {
    topic: "回表查询",
    categories: ["MySQL"],
    title: "按手机号筛用户，只返回 id 和同时返回用户简介，为什么读页数可能差很多？",
    flow: ["区分聚簇与二级索引", "对比两 SQL 所需列", "计算随机回表 IO"],
    response: {
      lead: "只查 id 可以直接走手机号二级索引完成覆盖查询；加查简介则要拿到主键 id 后逐行回表查聚簇索引，随机读页数大幅增加。",
      points: [
        ["二级索引叶子内容", "InnoDB 二级索引叶子节点只存索引列和主键值，不存整行数据。"],
        ["回表放大代价", "命中行越多，按主键回到聚簇索引做随机 IO 的页数越多；严重时优化器甚至会放弃二级索引改为全表扫描。"]
      ]
    },
    followups: [
      ["怎么在 EXPLAIN 里一眼看出某条 SQL 避开了回表？", "查看 Extra 列是否出现 Using index（且没有 Using where 回表过滤或仅在索引列过滤），表示引擎直接从索引树取完了所需字段。"]
    ],
    scope: "能画清二级索引叶子节点存什么、聚簇索引叶子节点存什么，以及回表发生在哪一步。",
    studyLinks: [
      ["图解字典", "回表：索引只给了主键", "tea-backend.html#index@195"],
      ["图解字典", "覆盖索引：不用回表", "tea-backend.html#index@466"]
    ]
  },
  "m7-n39": {
    topic: "定位慢 SQL",
    categories: ["MySQL", "性能排查"],
    title: "用户说订单查询偶尔超过两秒，拿到哪个具体样本后再改索引？",
    flow: ["收集慢日志与真实参数", "区分锁等待与扫描慢", "用真实样本跑执行计划"],
    response: {
      lead: "先拿到对应时段的具体慢 SQL 样本、真实绑定参数、执行耗时与扫描行数，并确认不是锁等待，再分析是否建索引。",
      points: [
        ["排查样本来源", "查慢查询日志、Performance Schema 或链路追踪（如 TraceId），避免只看平均耗时被“偶尔慢”掩盖。"],
        ["排除非索引原因", "“偶尔超过两秒”常见诱因还包括行锁/元数据锁等待、数据倾斜（大客户订单极多）或 Buffer Pool 抖动，不能盲目加索引。"]
      ]
    },
    followups: [
      ["为什么同一个 SQL 模板，普通用户 10ms，大客户却要 3 秒？", "数据倾斜会导致不同参数命中的行数差几个数量级，或者优化器对高基数参数选了回表/全表不同的执行计划。必须带大客户真实参数跑 EXPLAIN。"]
    ],
    scope: "强调“先拿证据（慢日志 + 真实参数 + 锁状态）再动手改索引”，避免上来就背索引失效八股。",
    studyLinks: [
      ["图解字典", "优化器与执行计划排查", "tea-backend.html#index@516"],
      ["图解字典", "MySQL 锁等待排查", "tea-backend.html#incident@369"]
    ]
  },
  "m7-n61": {
    topic: "EXPLAIN 与实测偏差",
    categories: ["MySQL", "性能排查"],
    title: "EXPLAIN 的 rows 是 100，生产却扫描了几十万行，下一步怎么核对？",
    flow: ["区分估算与实际执行", "用 EXPLAIN ANALYZE 核验", "检查统计信息与过滤下推"],
    response: {
      lead: "普通 EXPLAIN 的 rows 是基于抽样统计的估算值；下一步用可控只读查询跑 EXPLAIN ANALYZE，并核对表统计信息与真实参数分布。",
      points: [
        ["找真实扫描量", "EXPLAIN ANALYZE 会实际执行并输出每一步的 actual rows、loops 和真实耗时，能看清是内层循环放大还是单步估算失真。"],
        ["查统计与倾斜", "大量增删后统计信息过期（可用 ANALYZE TABLE 更新），或高度数据倾斜、隐式类型转换/范围条件后置过滤，都会让估算与实测差出几个数量级。"]
      ]
    },
    followups: [
      ["生产环境能直接对慢写 SQL 或超大表跑 EXPLAIN ANALYZE 吗？", "要非常谨慎。EXPLAIN ANALYZE 会真实执行查询并消耗 IO/CPU，应先在只读从库或仿真数据上对 SELECT 样本执行，避免直接压垮主库。"]
    ],
    scope: "明确普通 EXPLAIN 是优化器估算，实测要结合 EXPLAIN ANALYZE、慢日志 Rows_examined 和真实参数。",
    studyLinks: [
      ["图解字典", "优化器：建了索引它不用", "tea-backend.html#index@516"],
      ["项目题库", "慢 SQL 与 EXPLAIN 核对", "project-flows.html?question=c-explain#interview"]
    ]
  },
  "m7-n75": {
    topic: "隔离级别与读取类型",
    categories: ["MySQL"],
    title: "两次读之间其他事务已提交。讨论隔离级别前，为什么还要问读的是普通 SELECT 还是 FOR UPDATE？",
    flow: ["区分快照读与当前读", "对照 RC/RR 下的表现", "点明加锁与等待差异"],
    response: {
      lead: "普通 SELECT 走 MVCC 快照读，FOR UPDATE 走加锁当前读，两者的可见性规则和阻塞行为完全不同。",
      points: [
        ["普通一致性读", "按隔离级别使用 Read View 快照（RC 每次新建、RR 复用首次），不加行锁，读到的是版本链上可见的历史版本。"],
        ["加锁当前读", "SELECT ... FOR UPDATE / UPDATE / DELETE 会读取最新已提交版本并加行锁（RR 下还可能加 Next-Key Lock），遇到未提交修改会阻塞等待。"]
      ]
    },
    followups: [
      ["在 RR 级别下，先普通 SELECT 看到旧值，随后 UPDATE 同一行，更新的是旧值还是别人刚提交的新值？", "更新的是最新已提交的值，因为 UPDATE 属于当前读；而且本事务更新后，该行的最新版本的 trx_id 变成当前事务，之后本事务再普通 SELECT 也会看到更新后的新值。"]
    ],
    scope: "面试被问不可重复读、幻读或隔离级别时，第一句话就先区分快照读和当前读。",
    studyLinks: [
      ["图解字典", "MVCC 与隔离级别", "tea-backend.html#mysql@656"],
      ["项目题库", "RC、RR 与 MVCC 详解", "project-flows.html?question=c-mvcc#interview"]
    ]
  },
  "m7-n78": {
    topic: "Undo 版本链",
    categories: ["MySQL"],
    title: "当前行已经更新过三次，旧事务为什么仍可能看到之前的值？",
    flow: ["指出隐藏列 trx_id 和 roll_pointer", "沿 undo 日志回溯历史", "说明长事务对 purge 的影响"],
    response: {
      lead: "InnoDB 每行记录都保留最近修改它的事务 ID 和指向 undo log 的回滚指针，旧事务沿版本链回溯即可重建当时可见的行版本。",
      points: [
        ["版本链结构", "每次更新把旧数据写入 undo log，并用 roll_pointer 串成单向链表，形成多个历史版本。"],
        ["可见性与清理", "旧事务拿自己的 Read View 顺着链表往前找第一个可见版本；只要还有活跃读视图可能用到旧版本，后台 purge 线程就不能回收这段 undo 空间。"]
      ]
    },
    followups: [
      ["undo log 除了支持 MVCC，还有什么核心作用？", "事务回滚（Rollback）。当事务执行失败或显式回滚时，InnoDB 也是依据 undo log 把修改还原回事务开始前的状态。"]
    ],
    scope: "能把 trx_id、roll_pointer、undo log 和 purge 清理串成一条完整链路。",
    studyLinks: [
      ["图解字典", "事务与 undo log", "tea-backend.html#mysql@441"],
      ["图解字典", "MVCC 与隔离级别", "tea-backend.html#mysql@656"]
    ]
  },
  "m7-n79": {
    topic: "Read View 可见性判断",
    categories: ["MySQL"],
    title: "某行最新版本由快照建立时仍活跃的另一个事务写入，普通快照读如何得到可见的值？",
    flow: ["列出 Read View 四个核心字段", "判断写入事务 ID 是否可见", "不可见则沿版本链前移"],
    response: {
      lead: "Read View 判定该写入事务处于活跃集合中（不可见），于是沿 undo 版本链向前查找，直到命中第一个可见版本。",
      points: [
        ["核心判断规则", "Read View 记录活跃事务集合 m_ids、最小活跃事务 min_trx_id、下一个待分配事务 max_trx_id 和当前事务 creator_trx_id。"],
        ["逐版本比对", "若版本 trx_id 等于自己或小于 min_trx_id 则可见；若大于等于 max_trx_id 或落在 m_ids 中则不可见，继续沿 roll_pointer 往前找；找不到则返回该行不存在。"]
      ]
    },
    followups: [
      ["RC 和 RR 在 Read View 上的唯一核心差别是什么？", "生成时机不同：RC（读已提交）在每次普通 SELECT 时重新生成一份 Read View；RR（可重复读）只在事务第一次普通 SELECT 时生成一次，后续复用。"]
    ],
    scope: "能说清 Read View 的四个边界值以及 RC/RR 只是“生成时机不同”。",
    studyLinks: [
      ["图解字典", "MVCC 与隔离级别", "tea-backend.html#mysql@656"]
    ]
  },
  "m8-n41": {
    topic: "缓存双写一致性",
    categories: ["Redis", "MySQL"],
    title: "先改库再删缓存，删缓存失败时会出现什么，怎样让系统自行恢复？",
    flow: ["分析故障后数据状态", "给出兜底 TTL 与重试", "说明基于 Binlog 的解耦方案"],
    response: {
      lead: "数据库已是新值而缓存仍是旧值，后续读请求会持续命中脏缓存；需靠“短 TTL 兜底 + 失败重试 / 订阅 Binlog 异步删缓存”自愈。",
      points: [
        ["轻量重试", "把删除失败的 key 写入本地消息表或 MQ 异步重试，同时给缓存设置合理 TTL 限制最坏不一致窗口，并监控重试积压。"],
        ["解耦进阶", "通过 Canal 等组件订阅 MySQL Binlog 变更事件异步删除缓存，把删缓存从主业务链路剥离并保证至少一次送达。"]
      ]
    },
    followups: [
      ["为什么 Cache Aside 通常选“先改库再删缓存”，而不是“先删缓存再改库”？", "先删缓存后，在更新数据库尚未提交的窗口里，并发读请求很容易把旧值重新回填进缓存，导致脏数据长期留存；先改库再删缓存的并发乱序窗口要小得多。"]
    ],
    scope: "说明“缓存一致通常是最终一致”，强一致场景应直接读库或串行化加锁，而不是指望异步删缓存。",
    studyLinks: [
      ["图解字典", "旁路缓存与旧值窗口", "tea-backend.html#redis@129"],
      ["项目题库", "Cache Aside 一致性边界", "project-flows.html?question=c-cache-consistency&answer=1#interview"]
    ]
  },
  "m8-n96": {
    topic: "热 Key 与分片瓶颈",
    categories: ["Redis", "系统设计"],
    title: "一个活动首页 key 流量极高，给 Redis Cluster 增加分片就能均摊它吗？",
    flow: ["说明 Hash Slot 路由规则", "指出单 key 热点无法靠扩分片解决", "给出本地缓存与拆分方案"],
    response: {
      lead: "不能。Redis Cluster 按 key 计算 CRC16 映射到单个固定槽位，增加分片无法把同一个 key 的流量分摊出去。",
      points: [
        ["根本原因", "同一个 key 始终落在同一主分片上，再多分片也只有那一台节点扛流量，甚至打满单机网卡或单线程 CPU。"],
        ["治理手段", "读多写少场景在应用层加短 TTL 本地缓存（如 Caffeine）挡掉绝大部分流量；或使用读写分离副本、按业务拆分多个子 key（如加随机后缀副本）并评估更新一致性成本。"]
      ]
    },
    followups: [
      ["怎么提前发现线上出现了热 Key？", "可以通过 Redis 4.0+ 的 `redis-cli --hotkeys`（需 LFU 策略）、代理层/客户端采样统计（如滑动窗口计数），或监控单个分片 CPU 与出入口带宽异常飙升。"]
    ],
    scope: "先点破“单 key 落单槽”的本质，再按“本地缓存 / 多副本 key / 监控发现”三步答完整。",
    studyLinks: [
      ["图解字典", "主从与集群分片", "tea-backend.html#redis@734"],
      ["真实复盘", "热点缓存怎么治理", "interview-recap.html#A19"]
    ]
  },
  "m8-n99": {
    topic: "热点 Key 并发重建",
    categories: ["Redis"],
    title: "并发重建热门键时，有个工作者在写回前失去了重建资格，怎样避免旧值覆盖更新结果？",
    flow: ["模拟慢重建与新更新交错", "指出仅靠抢锁的盲区", "加上版本校验或更新共锁"],
    response: {
      lead: "不能只靠入口互斥锁，写回缓存时还需核对数据版本/时间戳或锁所有权，阻止迟到的旧重建覆盖新写入。",
      points: [
        ["交错风险", "工作者 A 读库拿到旧快照后发生 GC 停顿或锁过期，期间数据库更新并删了缓存，A 醒来再 SET 就会把旧数据盖回去。"],
        ["防护措施", "用 Lua 脚本校验版本号/逻辑时间戳（仅新版本覆盖旧版本），或让更新与重建共用同一把分布式锁并确保锁生命周期覆盖完整写入与删除。"]
      ]
    },
    followups: [
      ["如果不改写入逻辑，只把逻辑过期的后台重建改成单线程串行，能防住业务写接口的覆盖吗？", "不能。单线程只串行化了重建之间，如果业务写接口（改库删缓存）不和重建互斥、也不做版本比对，两者依然可能交错。"]
    ],
    scope: "结合雅鉴生活志的商铺共锁与版本号校验对比两种思路的适用边界。",
    studyLinks: [
      ["图解字典", "缓存穿透、击穿和雪崩", "tea-backend.html#redis@644"],
      ["项目题库", "更新与重建为何用同一把锁", "project-flows.html?question=y-shop-cache#interview"]
    ]
  },
  "m8-n71": {
    topic: "Redis 内存淘汰策略",
    categories: ["Redis"],
    title: "maxmemory 已满，策略是 volatile-lru，库里却没有带 TTL 的 key，再写会怎样？",
    flow: ["确认 volatile 策略候选集", "判断无候选时的行为", "给出策略选型建议"],
    response: {
      lead: "会像 noeviction 一样拒绝需要额外内存的写命令并直接返回 OOM 错误，读命令和删除命令仍可执行。",
      points: [
        ["候选集为空", "volatile-lru 只在设置了过期时间的 key 里挑选近似最久未使用的键，库里全是永不过期 key 时无键可淘。"],
        ["排查与选型", "纯缓存场景常用 allkeys-lru / allkeys-lfu；混存持久数据与缓存数据时，务必给缓存键统一设 TTL 并监控内存水位。"]
      ]
    },
    followups: [
      ["LRU 和 LFU 在热点缓存场景有什么区别？", "LRU 按最近访问时间淘汰，偶发批量扫描容易把真正的热点挤掉；LFU 结合访问频率与时间衰减，能更稳地保住高频热 Key。"]
    ],
    scope: "分清“到期删除（惰性+定期）”和“内存满淘汰（eviction）”两套完全不同的机制。",
    studyLinks: [
      ["图解字典", "内存淘汰：冰柜满了怎么办", "tea-backend.html#redis@582"]
    ]
  },
  "m8-n107": {
    topic: "分布式锁 SET NX 与租期",
    categories: ["Redis", "Java 并发"],
    title: "先 SETNX 成功再 EXPIRE，若进程在两条命令之间退出，锁会怎样？",
    flow: ["指出非原子两步的风险", "给出单命令加锁语法", "补齐原子释放条件"],
    response: {
      lead: "锁会变成没有过期时间的死锁，后续所有实例都无法再获取这把锁，直到人工介入删除。",
      points: [
        ["原子加锁", "单实例用 `SET lockKey uniqueValue NX PX 30000` 把占锁、绑定唯一持有者标识和设租期合为一条原子命令。"],
        ["原子释放", "释放锁时用 Lua 脚本先比对 value 是否等于自己的唯一标识再 DEL，防止任务超时后误删别人刚拿到的锁。"]
      ]
    },
    followups: [
      ["如果把 unlock 拆成先 GET 判断再 DEL，不写 Lua 会出什么问题？", "GET 返回相等后、DEL 执行前，如果恰好锁到期且被线程 B 抢走，线程 A 接下来的 DEL 依然会把 B 的锁删掉。"]
    ],
    scope: "加锁三要素（互斥 NX、防死锁 PX、唯一归属 value）和解锁两要素（验归属 + Lua 原子删）一次讲全。",
    studyLinks: [
      ["图解字典", "SETNX 分布式锁", "tea-backend.html#seckill@239"],
      ["图解字典", "锁过期与 Lua 原子释放", "tea-backend.html#seckill@366"]
    ]
  },
  "m8-n110": {
    topic: "分布式锁续期与失锁边界",
    categories: ["Redis", "系统设计"],
    title: "持锁线程长时间暂停，续租线程也错过截止时间。恢复后还能仅凭旧锁继续写吗？",
    flow: ["还原 STW/网络分区失锁", "解释锁只能降并发不能强兜底", "给出资源端护栏方案"],
    response: {
      lead: "不能。此时锁可能已被别的实例抢走，持锁线程恢复后继续写会破坏并发安全，必须由资源端提供最终兜底。",
      points: [
        ["看门狗的局限", "Full GC 长停顿、宿主机挂起或网络隔离都会让续租失效；应用侧看到“曾经拿过锁”不等于此刻仍拥有排他权。"],
        ["资源端护栏", "对资金/库存等关键写操作，需配合单调递增的 fencing token、数据库唯一索引、乐观锁版本号或状态机条件更新（如 stock > 0）做最后防线。"]
      ]
    },
    followups: [
      ["Redis 主从异步复制模式下，主节点刚加锁成功就宕机，也会发生双持锁吗？", "会的。锁还没同步到从节点就触发主从切换，新主节点没有这把锁，另一个客户端就能再次加锁。所以分布式锁用于防重复降冲突，数据正确性仍要靠数据库约束兜底。"]
    ],
    scope: "把“锁降低并发冲突”和“数据库约束保证最终正确”分清，这是面试官最看重的工程边界感。",
    studyLinks: [
      ["图解字典", "看门狗续期与锁失效兜底", "tea-backend.html#seckill@513"],
      ["图解字典", "锁失效：唯一索引兜底", "tea-backend.html#seckill@585"]
    ]
  },
  "m9-n37": {
    topic: "MQ 端到端可靠性",
    categories: ["Kafka"],
    title: "生产者拿到发送确认，就能向用户保证优惠券肯定已到账吗？",
    flow: ["拆分生产、存储、消费三段", "定位每段可能丢失的点", "说明业务状态核对"],
    response: {
      lead: "不能。发送确认只证明消息到了 Broker 约定阶段，离“消费落库、优惠券真正到账”还有好几道环节。",
      points: [
        ["Broker 与复制边界", "要看 acks（如 all）、min.insync.replicas 和刷盘策略，否则副本未同步前宕机仍可能丢消息。"],
        ["消费与落库边界", "消费端若自动提交位点早于写库、或写库失败未重试/进死信，消息都会“消失”。最终是否到账应以数据库发券记录为准。"]
      ]
    },
    followups: [
      ["生产者发消息之前，本地事务刚提交完进程就挂了怎么防丢？", "使用本地消息表（Outbox）：业务写入和待发事件放在同一个数据库事务里提交，后台中继定时扫描未确认事件投递到 Kafka，配合消费端幂等。"]
    ],
    scope: "回答 MQ 不丢消息一定要按“生产前（Outbox）→ 发送（acks）→ Broker（副本）→ 消费（手动提交）”四段拆解。",
    studyLinks: [
      ["图解字典", "Outbox 与副本", "tea-backend.html#kafka@456"],
      ["项目题库", "Kafka 丢失与重复边界", "project-flows.html?question=c-kafka-semantics#interview"]
    ]
  },
  "m9-n40": {
    topic: "消费幂等与位点提交",
    categories: ["Kafka", "MySQL"],
    title: "数据库写入成功后、提交消费进度前进程宕机，重启后如何避免重复发券？",
    flow: ["确认至少一次投递前提", "在业务事务内建唯一幂等键", "写库成功后再提交位点"],
    response: {
      lead: "在数据库里用业务唯一键把发券记录和防重校验绑在同一个本地事务中，重复投递命中唯一键时直接幂等返回并提交位点。",
      points: [
        ["为什么不能只靠查再插", "并发或重投时先 SELECT 再 INSERT 存在竞态窗口，必须靠唯一索引（如 user_id + activity_id 或 event_id）做硬兜底。"],
        ["提交顺序", "关闭自动提交，确保“业务事务提交成功 → 手动提交 offset”，宁可重投靠幂等消化，也不提前提交导致漏单。"]
      ]
    },
    followups: [
      ["如果把防重键只存在 Redis 里（SETNX），没有落 MySQL 唯一索引，会有什么隐患？", "Redis 宕机丢数据或 key 过期后，迟到的重投消息就会穿透防重逻辑；且跨 Redis 与 MySQL 两步操作本身不原子。"]
    ],
    scope: "核心记住：MQ 场景下重复消费是常态，幂等键必须和业务状态同库同事务。",
    studyLinks: [
      ["图解字典", "消费位点与幂等", "tea-backend.html#kafka@154"],
      ["真实复盘", "消息怎么防重", "interview-recap.html#N37"]
    ]
  },
  "m9-n42": {
    topic: "Kafka 消费积压排查",
    categories: ["Kafka", "性能排查"],
    title: "Kafka 消费积压一直涨，增加消费者后仍没有改善，先检查什么？",
    flow: ["核对分区数与消费者数", "定位单条消费瓶颈", "给出应急削峰方案"],
    response: {
      lead: "先看消费组里消费者数量是否已经超过分区数，再排查单条消费耗时是不是卡在数据库、外部接口或单个热点分区。",
      points: [
        ["分区并行上限", "同一消费组内，一个分区同一时刻只能被一个消费者拉取；分区只有 4 个时，开到 8 个消费者多出来的 4 个只会空转。"],
        ["下游瓶颈与应急", "若下游 DB/RPC 慢导致单条耗时高，盲目加消费并发只会压垮下游。应先优化批量写/慢 SQL；若确实是分区不够，可临时转发到更多分区的应急 Topic 扩容消费。"]
      ]
    },
    followups: [
      ["消费端为了提速，拉到一批消息后直接丢进异步线程池就马上提交 offset，会出什么问题？", "如果线程池里任务失败或进程宕机，offset 已经提交了，这批消息就彻底丢失。必须等整批任务落库确认后再推进位点。"]
    ],
    scope: "按“分区并行度 → 单条耗时/下游瓶颈 → 热点分区/毒丸消息重试卡死”三步定位。",
    studyLinks: [
      ["图解字典", "消费组与分区", "tea-backend.html#kafka@350"],
      ["图解字典", "消费积压排查", "tea-backend.html#kafka@829"]
    ]
  },
  "m9-n21": {
    topic: "Kafka 事务边界",
    categories: ["Kafka"],
    title: "Kafka 消费、转换并写回另一个 topic，事务还能顺便保证外部 MySQL 更新只发生一次吗？",
    flow: ["界定 Kafka 事务覆盖范围", "识别跨系统外部写入", "补充幂等或 Outbox 设计"],
    response: {
      lead: "不能。Kafka 事务只保证“输出到 Kafka 的消息”和“消费位点提交”在 Kafka 内部原子生效，无法把外部 MySQL 纳入同一个事务。",
      points: [
        ["Kafka 内部精确一次", "Consume-Transform-Produce 全在 Kafka 内时，配合幂等生产者和 read_committed 隔离级别可实现端到端精确一次。"],
        ["跨库如何保证", "一旦涉及 MySQL 写库，两阶段之间仍可能崩溃；必须通过 MySQL 业务唯一键幂等，或把消费位点与业务数据同事务落库来保证不重复生效。"]
      ]
    },
    followups: [
      ["那 Kafka 的生产者幂等（enable.idempotence）能防止业务重复提交吗？", "不能。它只保证单分区单会话内网络重试不产生重复消息；如果是上游业务重试发了两次请求，或生产者重启换了 PID，消费端依然会收到两条业务重复消息。"]
    ],
    scope: "切忌把“Kafka 事务”吹成“跨 MySQL 分布式强事务”，明确它的边界恰恰是加分点。",
    studyLinks: [
      ["项目题库", "Kafka 语义与 MySQL 写入边界", "project-flows.html?question=c-kafka-semantics#interview"]
    ]
  },
  "m9-n18": {
    topic: "TCC 分布式事务异常",
    categories: ["系统设计", "Kafka"],
    title: "预留库存的 TCC 流程收到两次 Cancel，怎样避免把库存加回两次？",
    flow: ["建立事务状态控制表", "识别幂等/空回滚/悬挂", "按状态机执行释放"],
    response: {
      lead: "用事务控制表按全局事务号（XID）记录 Try/Confirm/Cancel 状态，Cancel 只在状态为“已 Try 且未 Cancel”时释放预留库存。",
      points: [
        ["幂等防重", "第一次 Cancel 成功把状态更新为 CANCELED；第二次收到同 XID 的 Cancel 直接命中终态返回成功，不再加回库存。"],
        ["空回滚与防悬挂", "若 Try 还没到就先收到 Cancel（空回滚），需插入 CANCELED 记录而不释放库存；之后迟到的 Try 查到已有 CANCELED 记录直接拒绝，防止资源永久悬挂。"]
      ]
    },
    followups: [
      ["相比 TCC，为什么大多数常规电商业务更倾向“本地消息表 + 最终一致”？", "TCC 对业务代码侵入极强，每个服务都要手写 Try/Confirm/Cancel 三个接口并处理空回滚与悬挂，只适合对资金/库存冻结有强隔离需求的少数核心链路。"]
    ],
    scope: "聊 TCC 必答三个异常：幂等、空回滚、防悬挂，用一张事务状态表统一串起来。",
    studyLinks: [
      ["图解字典", "分布式事务与补偿", "tea-backend.html#microservices@1103"]
    ]
  },
  "m5-n26": {
    topic: "微服务远程调用边界",
    categories: ["Spring", "系统设计"],
    title: "原来的一次本地方法调用拆成跨服务调用后，要新增考虑哪种失败？",
    flow: ["对比进程内与跨网络调用", "列举超时/部分失败/重试", "落到幂等与熔断降级"],
    response: {
      lead: "最大的变化是出现“不确定状态”：网络超时、部分失败、对端重试和雪崩级联，调用方无法仅凭超时判断对端到底执行成功没有。",
      points: [
        ["超时与幂等", "必须显式设置连接和读超时；对于会改状态的写接口，重试前必须具备业务幂等键，避免超时自动重试造成重复扣款或重复下单。"],
        ["隔离与降级", "下游变慢会拖垮上游线程池，需要做超时预算控制、线程池/信号量隔离、熔断快速失败以及降级兜底。"]
      ]
    },
    followups: [
      ["既然拆微服务引入这么多复杂度，什么情况下反而应该先保持单体？", "团队规模小、业务边界还不稳定、单机或垂直扩容远未到瓶颈时，过早拆分只会把本地调用变成分布式事务和跨团队联调成本。"]
    ],
    scope: "能结合“超时不等于失败”和“拆分的成本收益”两面来说。",
    studyLinks: [
      ["图解字典", "超时与熔断", "tea-backend.html#microservices@1478"],
      ["图解字典", "服务拆分边界与 RPC", "tea-backend.html#microservices@798"]
    ]
  },
  "m8-n39": {
    topic: "缓存故障限流降级",
    categories: ["Redis", "系统设计"],
    title: "Redis 故障导致所有查询转向数据库，限流应放在哪里？",
    flow: ["区分入口流量与回源流量", "按数据库承受力设上限", "区分核心与非核心降级"],
    response: {
      lead: "优先在“缓存回源数据库”的入口处做并发/QPS 限流与超时控制，同时在网关或服务入口按业务优先级对非核心读请求降级。",
      points: [
        ["保护最脆弱资源", "限流阈值应按数据库压测可承受连接数和 QPS 设定，避免全部回源把主库打死导致写入交易也瘫痪。"],
        ["分级兜底", "核心高频只读数据可保留一层极短 TTL 的本地缓存或兜底静态快照；非核心推荐/统计接口直接降级返回空列表或友好提示，并禁止无界重试。"]
      ]
    },
    followups: [
      ["限流放在网关层和放在应用回源层，各自防的是什么？", "网关层按总 QPS/IP 挡掉外部突发流量和恶意刷接口；应用回源层（如单飞合并 + 信号量/熔断）精准保护下游数据库，即便总流量不大但缓存全失效时也能兜住底。"]
    ],
    scope: "记住雪崩治理三板斧：多级缓存（本地兜底）+ 回源限流熔断 + 禁止放大重试。",
    studyLinks: [
      ["图解字典", "穿透、击穿、雪崩", "tea-backend.html#redis@644"],
      ["图解字典", "Nginx 入口限流", "tea-backend.html#nginx@949"]
    ]
  },
  "m3-n67": {
    topic: "HTTPS 证书与主机名校验",
    categories: ["计算机网络"],
    title: "浏览器建立 TLS 连接时，为什么既要检查证书链又要核对访问的主机名？",
    flow: ["说明证书链证明可信签发", "说明主机名防止张冠李戴", "补充有效期与吊销检查"],
    response: {
      lead: "证书链证明“这张证书是受信任机构发的真证件”，主机名校验证明“这张证件确实属于你正在访问的那个域名”。",
      points: [
        ["缺证书链的风险", "攻击者可以自己签发一张写着目标域名的假证书完成中间人攻击，浏览器必须沿中间 CA 逐级验签到本地受信任的根 CA。"],
        ["缺主机名校验的风险", "攻击者完全可以合法申请自己域名 evil.com 的正规 CA 证书，如果客户端不核对 SAN/CN 主机名，就会把合法他站证书误当目标站。"]
      ]
    },
    followups: [
      ["TLS 握手完成后，传输业务数据用的是非对称加密还是对称加密？为什么？", "对称加密（如 AES-GCM）。非对称加密计算开销大，只在握手阶段用于身份验证和协商会话密钥；后续大数据量通信用对称加密兼顾安全与性能。"]
    ],
    scope: "把“认证身份（证书链+域名）”“防篡改”“协商对称密钥”三件事分开讲清楚。",
    studyLinks: [
      ["图解字典", "CA 与证书链", "tea-backend.html#tcp-tls@181"],
      ["图解字典", "TLS 握手流程", "tea-backend.html#tcp-tls@449"]
    ]
  },
  "m3-n26": {
    topic: "TCP 累计确认与可靠传输",
    categories: ["计算机网络"],
    title: "接收方累计确认到字节序号 N，通常表明它下一步在等哪个字节？",
    flow: ["解释累计确认含义", "指出 ACK=N 的精确语义", "补充乱序到达与 SACK"],
    response: {
      lead: "表明接收方已经连续收齐了 N 之前的所有字节，下一步期望收到的字节序号就是 N。",
      points: [
        ["累计确认语义", "ACK=N 代表字节 0..(N-1) 均已完整落袋，即使中途丢了前一个 ACK，只要后面的 ACK 到达也能一并确认。"],
        ["乱序与 SACK", "ACK=N 本身不能证明 N 之后的字节都没到；若后面已有乱序分段到达，接收方会重复发送 ACK=N（触发快速重传），或借助 SACK 告知已收到的非连续区间。"]
      ]
    },
    followups: [
      ["快速重传为什么常以收到 3 次重复 ACK 作为触发条件，而不是 1 次？", "网络中数据包偶尔轻微乱序就会产生 1～2 次重复 ACK，等 3 次重复 ACK 能在“尽快发现真丢包”和“避免乱序误重传”之间取得平衡。"]
    ],
    scope: "区分“按字节编号”和“按包编号”，并能连带讲出超时重传、快速重传和 SACK。",
    studyLinks: [
      ["图解字典", "TCP 可靠传输与重传", "tea-backend.html#tcp-tls@731"]
    ]
  },
  "m4-n43": {
    topic: "I/O 多路复用",
    categories: ["计算机网络", "性能排查"],
    title: "一个线程要处理很多空闲连接，怎样避免逐个阻塞读取？",
    flow: ["指出一连接一线程的代价", "引入事件就绪通知机制", "说明非阻塞读写循环"],
    response: {
      lead: "把连接设为非阻塞并注册到 I/O 多路复用器（如 Linux epoll），让内核统一等待哪批连接就绪，线程只处理真正有读写事件的连接。",
      points: [
        ["避免空等与线程爆炸", "海量空闲连接如果采用阻塞读，要么一连接一线程吃光栈内存和切换开销，要么单线程卡死在第一个无数据的连接上。"],
        ["应用侧边界", "就绪只表示“现在尝试读/写不会阻塞”，单次读可能只拿到半包或 EAGAIN，应用需配合缓冲区循环处理拆包粘包。"]
      ]
    },
    followups: [
      ["epoll 相比 select/poll，在连接数达到上万但活跃连接很少时快在哪里？", "select/poll 每次调用都要把全量 fd 集合拷贝进内核并 O(N) 线性扫描；epoll 在内核维护红黑树和就绪链表，只返回真正活跃的事件集合，活跃少时接近 O(活跃数)。"]
    ],
    scope: "结合 Redis 单线程事件循环或 Netty Reactor 举例，面试官会立刻觉得你理解落地。",
    studyLinks: [
      ["图解字典", "协程与 I/O 多路复用", "tea-backend.html#threads@1033"],
      ["项目题库", "阻塞、非阻塞与 I/O 多路复用", "project-flows.html?question=c-os-io#interview"]
    ]
  },
  "m4-n34": {
    topic: "死锁条件与破除",
    categories: ["Java 并发", "性能排查"],
    title: "两个线程分别先拿 A 和 B，再互相等另一把锁。怎么改能消除这种循环等待？",
    flow: ["对照死锁四个必要条件", "破坏循环等待（统一加锁顺序）", "补充超时回退与排查命令"],
    response: {
      lead: "最直接的做法是破坏“循环等待”条件：约定所有代码路径都按全局统一顺序（例如先锁 ID 小的再锁 ID 大的）获取 A 和 B。",
      points: [
        ["固定锁序", "比如转账业务按账户 ID 升序加锁，两线程就不会出现“你占 A 等 B、我占 B 等 A”的环路。"],
        ["超时退让", "也可以用 ReentrantLock.tryLock(timeout) 拿不到第二把锁时释放第一把并随机退避重试，避免活锁。"]
      ]
    },
    followups: [
      ["线上服务疑似死锁卡死，怎么用命令快速确认是哪两行代码互相锁住了？", "先用 `jps` 找到进程 PID，再执行 `jstack <pid>`，JVM 会在线程栈末尾直接标出 `Found one Java-level deadlock`，精确列出互相等待的线程、持有的锁对象和代码行号。"]
    ],
    scope: "先说四个必要条件，再重点讲“统一加锁顺序 + tryLock 超时 + jstack 排查”三件套。",
    studyLinks: [
      ["图解字典", "ReentrantLock、tryLock 与 jstack", "tea-backend.html#concurrency@617"]
    ]
  },
  "m0-n48": {
    topic: "BIO、NIO、AIO 区别",
    categories: ["计算机网络", "Java 并发"],
    title: "一个线程负责许多空闲 TCP 连接，BIO、使用 Selector 的 NIO 和 AIO 在等待读取时各有什么区别？",
    flow: ["拆解等待数据与拷贝数据两阶段", "逐一对比三种模型", "区分“就绪”与“完成”"],
    response: {
      lead: "BIO 同步阻塞占死线程；NIO 靠 Selector 等待“就绪”后再由线程自己非阻塞读；AIO 把读请求交给内核，等数据拷贝“完成”后回调通知。",
      points: [
        ["BIO vs NIO", "BIO 在无数据时阻塞当前线程；NIO 将非阻塞 Channel 注册到 Selector，一个线程轮询就绪事件，自己从内核缓冲区读取数据（同步非阻塞）。"],
        ["NIO vs AIO", "NIO 通知的是“可读/可写（就绪）”，AIO 通知的是“已经读完放到用户缓冲区（完成）”。Linux 网络栈上 epoll 成熟高效，Java 服务端（如 Netty）主流仍采用 NIO。"]
      ]
    },
    followups: [
      ["既然 NIO 线程自己还要做 read 拷贝，为什么大家仍称它高性能？", "网络服务的瓶颈主要是海量连接在“等对端发数据”的漫长空闲期；NIO 用少量线程托管数万连接，省去了海量线程的内存和上下文切换开销。"]
    ],
    scope: "用“就绪通知 vs 完成通知”一句话切中 NIO 和 AIO 的本质区别。",
    studyLinks: [
      ["图解字典", "协程与 I/O 多路复用", "tea-backend.html#threads@1033"],
      ["项目题库", "阻塞、非阻塞与 I/O 多路复用", "project-flows.html?question=c-os-io#interview"]
    ]
  },
  "m7-n26": {
    topic: "覆盖索引",
    categories: ["MySQL"],
    title: "orders 的辅助索引是 (user_id, status)，主键是 id。按 user_id 查 id 和 status，还必须回表取列吗？",
    flow: ["写出辅助索引叶子包含的列", "比对 SELECT 所需字段", "说明加列后的变化"],
    response: {
      lead: "不需要回表。该辅助索引叶子节点天然存有 (user_id, status, id)，查询所需列全部被索引覆盖。",
      points: [
        ["覆盖索引生效条件", "InnoDB 所有二级索引叶子都自带主键值，所以查 user_id、status、id 都能直接从索引页返回。"],
        ["何时退化回表", "只要 SELECT 里多加一个索引外字段（例如 amount 或用 SELECT *），就需要按 id 回聚簇索引取整行；实际路径仍以 EXPLAIN 为准。"]
      ]
    },
    followups: [
      ["深分页 `LIMIT 100000, 20` 怎么利用覆盖索引优化？", "先用覆盖索引子查询只查出目标 20 行的主键 id（跳过 10 万行时不回表），再把这 20 个 id 回表 JOIN 取完整列，或者干脆改用基于上次最大 id 的游标分页。"]
    ],
    scope: "能自然延伸到“为什么生产禁止无脑 SELECT *”以及“延迟关联优化深分页”。",
    studyLinks: [
      ["图解字典", "覆盖索引：不用回表", "tea-backend.html#index@466"],
      ["图解字典", "深分页：越翻越慢", "tea-backend.html#index@784"]
    ]
  },
  "m1-n40": {
    topic: "线程池入队与扩容顺序",
    categories: ["Java 并发"],
    title: "线程池的核心线程都忙，队列还能放一个任务。新任务会立即新建非核心线程吗？",
    flow: ["检查核心线程是否已满", "判断工作队列是否可入队", "明确扩容触发门槛"],
    response: {
      lead: "不会。标准 ThreadPoolExecutor 达到 corePoolSize 后优先入队，只有入队失败（队列满了）才会尝试新建非核心线程。",
      points: [
        ["设计意图", "创建销毁线程有操作系统开销，优先用队列缓冲能避免短时抖动频繁创建线程。"],
        ["队列选型陷阱", "如果用了默认无界的 LinkedBlockingQueue，队列永远不会满，maximumPoolSize 实际上形同虚设。"]
      ]
    },
    followups: [
      ["Tomcat 或 Dubbo 某些场景为什么会魔改线程池，让它“先扩容到最大线程再入队”？", "Web 请求更在意低延迟，如果队列很长，任务排队等待会让接口 RT 飙升；通过重写队列 offer() 在未到最大线程时返回 false，可实现先扩容扛峰值再排队。"]
    ],
    scope: "记住标准 JDK 顺序是“核心→队列→最大→拒绝”，并能解释无界队列导致最大线程失效的坑。",
    studyLinks: [
      ["图解字典", "有界线程池与拒绝策略", "tea-backend.html#concurrency@1025"]
    ]
  },
  "m1-n42": {
    topic: "线程池空闲核心线程判断",
    categories: ["Java 并发"],
    title: "池里有 4 个工作线程，其中 1 个空闲，corePoolSize 为 4。提交任务时是先尝试入队，还是增建线程？",
    flow: ["看源码判断指标 workerCount", "对比 corePoolSize", "说明空闲线程如何接活"],
    response: {
      lead: "先尝试入队，不会增建线程；紧接着那个空闲工作线程会从队列里把任务取走执行。",
      points: [
        ["判断口径", "ThreadPoolExecutor 判断的是当前已创建的工作线程总数 workerCount（包含空闲线程），而不是“正在忙的线程数”。"],
        ["协作流转", "workerCount 已等于 4，因此走 workQueue.offer(task)；原本阻塞在 queue.take() 上的空闲线程被唤醒后立刻消费。"]
      ]
    },
    followups: [
      ["核心线程空闲久了默认会被回收吗？如果希望回收怎么配？", "默认不会，核心线程会阻塞在 take() 上常驻等待；调用 `allowCoreThreadTimeOut(true)` 并设置 keepAliveTime > 0 后，空闲超时的核心线程也会被回收。"]
    ],
    scope: "这是一个高频细节坑：记清比较对象是总工作线程数 workerCount，不是活跃任务数。",
    studyLinks: [
      ["图解字典", "有界线程池与拒绝策略", "tea-backend.html#concurrency@1025"]
    ]
  },
  "m8-n43": {
    topic: "缓存更新写路径",
    categories: ["Redis", "MySQL"],
    title: "先更新数据库再删除缓存时，删缓存失败会留下什么状态？",
    flow: ["对比库与缓存两端值", "评估影响时长", "说明重试与兜底机制"],
    response: {
      lead: "数据库已落新值，但缓存里仍保留旧值，在缓存过期或被重新删除前，读流量都会看到过期数据。",
      points: [
        ["为什么选删缓存而不是更新缓存", "更新缓存容易在并发写时发生“后写先覆盖”导致脏值，且对冷数据做了无用计算；删除属于惰性加载，下次读再回填。"],
        ["失败兜底", "删除失败可投递异步重试队列或订阅 Binlog 补删，同时必设合理 TTL 兜底，并告警持续失败。"]
      ]
    },
    followups: [
      ["如果业务上强要求用户改完资料立刻刷新就能看到最新值，有什么简单有效的做法？", "写后给该用户或该次请求加短时“强制读主库/跳过缓存”标记，或在同一把分布式锁内完成提交与删缓存并在删失败时报错重试。"]
    ],
    scope: "把“为何删不改”“删失败的状态”“怎么自愈”三句话连贯讲出来。",
    studyLinks: [
      ["图解字典", "旁路缓存读写路径", "tea-backend.html#redis@129"],
      ["项目题库", "商铺更新与删缓存边界", "project-flows.html?question=y-cache-consistency&answer=1#interview"]
    ]
  },
  "m7-n77": {
    topic: "长事务与 Undo 膨胀",
    categories: ["MySQL", "性能排查"],
    title: "InnoDB 中一笔很久未结束的只读事务，为什么也可能让 undo 空间增长？",
    flow: ["定位只读事务持有的 Read View", "关联 purge 清理门槛", "指出空间与查询性能后果"],
    response: {
      lead: "因为这个只读事务一直握着很老的 Read View，其他事务之后产生的所有行更新历史版本都不能被 purge 回收，导致 undo 表空间持续膨胀。",
      points: [
        ["为什么只读也会拖累", "InnoDB 必须保留“任何活跃 Read View 仍可能回溯到的旧版本”，哪怕这个事务自己一行都没改。"],
        ["连锁后果", "undo 体积暴涨占用磁盘，同时热行的版本链拉得很长，连带拖慢其他查询的可见性遍历。排查可查 `information_schema.innodb_trx`。"]
      ]
    },
    followups: [
      ["除了只读长事务，代码里还有什么常见写法会不知不觉制造长事务？", "把 HTTP 外部接口调用、大模型调用、文件上传或复杂导出放进了 `@Transactional` 方法内部，导致数据库连接和事务挂起几十秒。"]
    ],
    scope: "结合线上排障习惯：查 `innodb_trx` 找长事务、绝不把 RPC/IO 放进数据库事务。",
    studyLinks: [
      ["图解字典", "事务与 undo log", "tea-backend.html#mysql@441"],
      ["图解字典", "把外部接口移到事务外", "tea-backend.html#incident@668"]
    ]
  },
  "m10-n22": {
    topic: "Agent 循环边界",
    categories: ["AI 应用"],
    title: "差旅行程助手既要查余票又要按预算调整方案，哪里需要 Agent 循环？",
    flow: ["识别动态依赖步骤", "说明思考-行动-观察闭环", "加上预算与轮数护栏"],
    response: {
      lead: "在“查余票/酒店价格 → 发现超预算或无票 → 调整日期/换车次再查”的动态试错环节需要 Agent 循环。",
      points: [
        ["循环如何推进", "程序把工具返回的真实价格与余票作为 Observation 写回状态，模型据此决定继续调工具换方案，还是条件满足直接输出最终行程。"],
        ["工程护栏", "必须限制最大循环轮数、总超时、单次工具调用白名单和预算上限，防止模型死循环或越权下单。"]
      ]
    },
    followups: [
      ["如果每一步路径都是完全固定的（比如先查天气再查高铁再汇总），还需要自主 Agent 循环吗？", "不需要。固定路径直接用确定性工作流（Workflow/DAG）编排，更省 token、延迟更稳、失败更容易定位和回归。"]
    ],
    scope: "能讲清“何时用确定性 Workflow，何时需要 ReAct/Agent 循环”的选型分界线。",
    studyLinks: [
      ["项目题库", "受控工作流与自主 Agent 差异", "project-flows.html?question=n-workflow#interview"]
    ]
  },
  "m10-n30": {
    topic: "确定性流程 vs 模型自治",
    categories: ["AI 应用", "系统设计"],
    title: "已有固定审批流程，但查询资料可能要尝试几次，哪些步骤写死，哪些交给模型？",
    flow: ["划定刚性合规边界", "隔离弹性探索子步骤", "设计交接契约与超时"],
    response: {
      lead: "权限校验、审批条件、状态流转与最终提交全部用确定性代码写死；只把“多轮资料检索与信息归纳”作为受限子步骤交给模型。",
      points: [
        ["写死部分", "涉及资金、权限、合规规则和最终落库动作绝不能靠 Prompt 保证，必须由服务端代码和状态机强约束。"],
        ["交给模型部分", "在限定工具集、最大步数和超时的沙箱内，让模型根据检索结果调整关键词或补查材料，拿到结构化证据或超时后交回主流程。"]
      ]
    },
    followups: [
      ["模型查完资料输出审批建议，如果把“同意/拒绝”按钮直接交给模型自动点，最大风险是什么？", "一是幻觉或漏看例外条款导致错误放行；二是文档里可能藏着间接提示词注入（Prompt Injection），诱导模型绕过审批规则。高风险动作必须人工确认或代码强校验。"]
    ],
    scope: "突出工程原则：确定性控制流管安全与边界，LLM 只负责非结构化理解与探索。",
    studyLinks: [
      ["项目题库", "受控工作流设计", "project-flows.html?question=n-workflow#interview"],
      ["项目题库", "模型能自己完成写库吗", "project-flows.html?question=y-tool-boundary#interview"]
    ]
  },
  "m10-n41": {
    topic: "Agent 死循环治理",
    categories: ["AI 应用", "性能排查"],
    title: "Agent 重复查同一订单直到超时，只在提示词里写“别重复”够吗？",
    flow: ["指出 Prompt 约束不可靠", "在执行层做轨迹去重与限次", "沉淀失败轨迹进回归集"],
    response: {
      lead: "不够。提示词只是软引导，必须在执行层做硬护栏：记录动作与参数、拦截重复无进展调用，并强制设置步数和总超时上限。",
      points: [
        ["执行层护栏", "对（工具名 + 规范化参数）做重复检测，若连续两次拿到相同结果或空结果，主动阻断重复调用并反馈提示让模型收尾或转人工。"],
        ["回归闭环", "把这次超时轨迹（输入、工具序列、返回）保存成回归用例，修改后验证能在限定步数内优雅退出并返回已知信息。"]
      ]
    },
    followups: [
      ["如果第二次调用参数没变，但是为了轮询一个异步任务状态呢？", "那属于合法重试，应该由服务端工具内部封装轮询间隔与次数上限，或者对可轮询工具单独豁免重复拦截并限制总等待预算，而不是放任模型无限重调。"]
    ],
    scope: "记住 AI 工程铁律：可靠性靠执行层代码护栏和回归测试，不靠多写几句“千万不要”。",
    studyLinks: [
      ["项目题库", "超时控制与部分失败处理", "project-flows.html?question=n-agent-time#interview"],
      ["项目题库", "Bad case 闭环与回归", "project-flows.html?question=c-eval-iteration&answer=1#interview"]
    ]
  },
  "m10-n76": {
    topic: "混合检索融合",
    categories: ["AI 应用"],
    title: "查故障码 E102 时向量检索混入许多相似故障，怎样利用关键词一路的结果？",
    flow: ["对比词法与语义各自强项", "说明多路召回与融合方式", "用标注样本验证 TopK"],
    response: {
      lead: "并行走关键词检索（如 BM25）和向量检索，用关键词精准锁住 E102 等专有词项，再通过 RRF 或加权融合加精排把正确文档推到前列。",
      points: [
        ["双路互补", "稠密向量擅长语义改写，但对错误码、订单前缀、型号这类精确字面信号不敏感；BM25 对精确词项权重极高。"],
        ["融合与精排", "两路分别召回后按文档 ID 去重，可用 RRF（倒数排名融合）避开分数量纲不一致的问题，再交给 Reranker 精排，并用错误码评测集检验 Top3 命中率。"]
      ]
    },
    followups: [
      ["为什么 RRF（Reciprocal Rank Fusion）比直接把 BM25 分数和向量余弦相似度相加更稳？", "因为 BM25 分数没有固定上界，而余弦相似度一般在 0～1，直接相加容易被某一路量纲淹没；RRF 只看各路名次 `1/(k+rank)`，免去了复杂的分数归一化调参。"]
    ],
    scope: "既能讲通用混合检索（BM25 + Dense + RRF/Rerank），也能如实对照自己项目里的融合实现。",
    studyLinks: [
      ["真实复盘", "BM25 与哈希向量分数怎么融合", "interview-recap.html#N12"],
      ["项目题库", "项目混合检索实现", "project-flows.html?question=n-hybrid#interview"]
    ]
  },
  "m10-n80": {
    topic: "召回与重排分工",
    categories: ["AI 应用"],
    title: "正确段落没出现在前 50 个召回候选中，把重排模型换强会解决吗？",
    flow: ["明确重排的输入上限", "按链路回溯漏召回根因", "说明正确优化顺序"],
    response: {
      lead: "不会解决。重排只能对召回送进来的候选重新打分排序，无法无中生有变出没召回的段落。",
      points: [
        ["先保召回上限", "证据未进前 50 时，应优先排查文档是否成功解析入库、切分是否把上下文拆碎、过滤条件是否过严、查询改写是否偏题，或扩大多路召回规模。"],
        ["再提排序精度", "只有当 Recall@50 已经把正确证据捞进来了，但排在第 20 位进不了 Top5 上下文时，增强或微调重排模型才能产生直接收益。"]
      ]
    },
    followups: [
      ["为什么不干脆取消召回阶段，直接拿重排模型把知识库里几万条文档全算一遍？", "Cross-Encoder 重排需要把查询和每条文档拼接进模型做深度交互，计算量随文档数线性暴涨，延迟和算力完全不可接受；所以必须先用倒排/向量索引毫秒级粗筛。"]
    ],
    scope: "把“召回决定上限，重排决定精度”讲透，面试排障 RAG 答错时这是第一分水岭。",
    studyLinks: [
      ["真实复盘", "重排用什么算法、失败怎么办", "interview-recap.html#N13"],
      ["项目原理", "重排算法与回退链路", "project-flows.html#algorithm-rerank"]
    ]
  },
  "m10-n73": {
    topic: "文档切分与上下文完整性",
    categories: ["AI 应用"],
    title: "制度文档把适用对象放在标题，把例外写在下一段，固定长度切分会出什么问题？",
    flow: ["模拟定长切分断层", "指出丢失前提与例外后果", "给出结构化切分改法"],
    response: {
      lead: "命中的文本块会丢失标题里的适用范围或漏掉下一段的例外条款，模型看似“有证据”，却给出错误结论。",
      points: [
        ["典型截断坑", "固定字数硬切经常把“仅限 VIP 用户”留在上一块，把“特价商品除外”切进下一块，单独检索中间条款就会张冠李戴。"],
        ["改进做法", "按标题层级和段落边界做语义/结构切分，为每个 chunk 注入标题路径（Breadcrumb）元数据，必要时做小块检索 + 返回父块（Parent Document Retrieval）或相邻窗口扩展。"]
      ]
    },
    followups: [
      ["增大 chunk_size 和 chunk_overlap 能彻底解决吗？有什么代价？", "只能缓解部分相邻边界截断。块太大反而会稀释向量语义、引入无关噪声并挤占上下文窗口；结合标题路径和父子块检索更稳妥。"]
    ],
    scope: "能结合具体文档（如表格、制度、FAQ）讲清切分策略和评测验证方式。",
    studyLinks: [
      ["真实复盘", "文档怎么切分，是直接定长吗", "interview-recap.html#N08"],
      ["项目题库", "切片大小与重叠评测", "project-flows.html?question=n-chunk#interview"]
    ]
  },
  "m10-n63": {
    topic: "RAG 知识库更新排查",
    categories: ["AI 应用", "性能排查"],
    title: "知识库刚替换新退款政策，问答还在引用旧条款，按什么顺序排查？",
    flow: ["查入库索引与旧版本下线", "查检索缓存是否命中旧结果", "查召回与最终 Prompt 原文"],
    response: {
      lead: "按“索引状态 → 缓存失效 → 召回过滤 → 送模原文”四步排查，先确认旧条款还在不在索引或缓存里。",
      points: [
        ["数据与缓存层", "确认新文档已完成解析、切分、向量化并切换生效，旧文档切片已物理删除或被版本号/状态元数据过滤；同时检查检索缓存和语义缓存是否已按知识库版本号失效。"],
        ["在线链路层", "用原问题跑一次 Trace，看实际召回的 TopK 里是新块还是旧块；若送入模型的已经是新条款却答出旧数字，则排查系统提示词硬编码或模型预训练先验干扰。"]
      ]
    },
    followups: [
      ["怎么设计检索缓存，避免每次更新一篇文档就清空整个知识库缓存？", "给知识库或文档集合维护递增版本戳（如 kb_version / tenant_version）拼进缓存 key，或按文档/业务域分桶失效；大改时切版本号即可瞬间逻辑失效且无清理风暴。"]
    ],
    scope: "把离线入库、在线缓存和版本过滤三处常见残留点全部覆盖到。",
    studyLinks: [
      ["项目题库", "检索缓存与知识更新", "project-flows.html?question=n-cache#interview"]
    ]
  },
  "m10-n68": {
    topic: "Embedding 模型一致性",
    categories: ["AI 应用"],
    title: "离线文档向量用模型 A，线上查询换成同维度模型 B，能够直接复用旧索引吗？",
    flow: ["区分维度相同与空间对齐", "解释混用导致的后果", "给出平滑迁移步骤"],
    response: {
      lead: "不能。向量维度相同不代表语义空间对齐，不同模型编码出的向量坐标系完全不同，算出来的余弦相似度毫无意义。",
      points: [
        ["空间不兼容", "哪怕都是 1024 维，模型 A 的“退款”和模型 B 的“退款”落在完全不同的方向，直接混查会让召回质量雪崩。"],
        ["正确切换流程", "切换 Embedding 模型必须新建索引、用新模型全量重算文档向量并完成评测回归，再灰度切流下线旧索引（双写双索引平滑过渡）。"]
      ]
    },
    followups: [
      ["同一款非对称检索模型（如 BGE / E5），文档入库和用户提问时还需要注意什么？", "许多模型要求对查询和文档加不同指令前缀（例如 `query: ` 和 `passage: `），且两端归一化（L2 normalize）方式必须保持一致，漏加前缀会明显拉低召回。"]
    ],
    scope: "不仅要答“不能复用”，还要补上“新建索引双跑灰度切换”的工程上线方案。",
    studyLinks: [
      ["真实复盘", "向量化用什么模型、具体怎么做", "interview-recap.html#N10"]
    ]
  },
  "m10-n10": {
    topic: "Function Calling 执行边界",
    categories: ["AI 应用"],
    title: "模型给出一次查询订单的工具调用，接口是否已经执行，应用下一步做什么？",
    flow: ["明确模型只输出结构化意图", "应用校验权限与参数", "执行后回传 tool 消息"],
    response: {
      lead: "接口还没有执行。模型只返回了工具名和 JSON 参数意图，必须由服务端应用校验后真正调用，再把结果回传给模型。",
      points: [
        ["安全校验必不可少", "应用先检查工具是否在允许白名单内、参数格式是否合法、以及当前登录用户是否有权查该订单（防水平越权）。"],
        ["闭环回传", "执行业务接口拿到真实结果后，以 `tool` 角色关联对应的 `tool_call_id` 拼回对话，再发给模型生成面向用户的自然语言答复。"]
      ]
    },
    followups: [
      ["如果模型一次返回了两个工具调用，回传结果时怎样让模型知道哪段结果对应哪个调用？", "每个调用请求都带唯一 `tool_call_id`，应用在回传每条 `tool` 角色消息时必须原样附上对应的 `tool_call_id` 才能一一配对。"]
    ],
    scope: "能画出“用户请求 → 模型返回 tool_calls → 服务端鉴权执行 → 回传 tool_call_id 结果 → 最终回答”四段报文。",
    studyLinks: [
      ["真实复盘", "Function Calling 原理", "interview-recap.html#N18"],
      ["项目原理", "Function Calling 四段报文", "project-flows.html?project=yajian&module=tools#technology-modules"]
    ]
  },
  "m10-n56": {
    topic: "MCP 协议与职责划分",
    categories: ["AI 应用"],
    title: "新增一个支持 MCP 的订单查询服务后，谁决定何时调用它，谁真正执行查询？",
    flow: ["拆分 Host/Client/Server 三角色", "明确决策权与执行权", "补充鉴权归属"],
    response: {
      lead: "由宿主应用（Host）结合模型输出决定何时调用，MCP Client 负责按标准协议发请求，MCP Server 真正执行订单查询。",
      points: [
        ["三层分工", "MCP Server 暴露工具列表（Schema）并执行底层逻辑；Host 通过 MCP Client 动态发现工具并注入给模型，模型给出调用意图后由 Host 编排触发。"],
        ["权限不能外包给模型", "MCP 只统一了连接和工具发现协议，订单访问权限与用户身份校验仍必须由宿主和服务端强执行。"]
      ]
    },
    followups: [
      ["MCP 和 Function Calling 是替代关系吗？", "不是替代而是上下层配合：Function Calling 是模型输出“我要调哪个工具”的能力，MCP 是客户端与外部工具服务之间标准化通信与发现的协议（类似 USB-C 接口）。"]
    ],
    scope: "用“决策在 Host+模型、通信靠 MCP Client、执行在 MCP Server”一句话定调。",
    studyLinks: [
      ["项目题库", "Function Calling、MCP、Skill 关系", "project-flows.html?question=c-agent#interview"]
    ]
  },
  "m10-n53": {
    topic: "Agent Skills 封装边界",
    categories: ["AI 应用"],
    title: "每月都要生成相同口径的经营报告，把哪些内容做成可复用 Skill 更合适？",
    flow: ["区分稳定流程与变化参数", "分离知识规范与底层取数", "明确验收与例外处理"],
    response: {
      lead: "把稳定的“口径定义、执行步骤、异常处理和输出模板”沉淀成 Skill，把每次变化的月份/业务线作为输入参数，把取数与计算交给确定性工具。",
      points: [
        ["放进 Skill 的内容", "数据源清单、核心指标公式口径、缺失值处理规范、报告结构模板以及一份标准验收样例。"],
        ["不放进 Skill 的内容", "不要把具体某月写死，也不要让模型靠心算汇总大表，真实查库和算术交给 SQL/脚本工具完成。"]
      ]
    },
    followups: [
      ["Skill 和 MCP Tool 最核心的区别是什么？", "Tool/MCP 偏原子能力（查库、发请求、读文件），Skill 偏标准作业流程（SOP）与领域经验指导，教会 Agent 按什么顺序、什么口径组合调用这些工具。"]
    ],
    scope: "结合自己实际写过或用过的 Skill 说明“按需加载指令 + 组合底层工具”的价值。",
    studyLinks: [
      ["真实复盘", "平常会自己写 Skill 吗", "interview-recap.html#A23"],
      ["项目题库", "Function Calling、MCP、Skill 关系", "project-flows.html?question=c-agent#interview"]
    ]
  },
  "m10-n58": {
    topic: "AI 工具调用分层排障",
    categories: ["AI 应用", "性能排查"],
    title: "聊天页面知道有一个库存工具，却无法成功查询，如何分层定位？",
    flow: ["查模型与编排层", "查协议通信与参数层", "查后端能力与鉴权层"],
    response: {
      lead: "按“模型编排层 → 协议传输层（Client/Server） → 后端业务与鉴权层”三层逐段看 Trace 日志，快速收敛故障点。",
      points: [
        ["编排与协议层", "先看模型到底有没有产出正确的 tool_call 及必填参数；再看 MCP/HTTP 请求是否发出、是否超时或报 Schema 校验错误。"],
        ["业务与权限层", "最后看后端服务日志是否收到请求、用户身份/Token 是否透传失败返回 401/403，或下游数据库查询异常。"]
      ]
    },
    followups: [
      ["为了能一眼看清卡在哪一层，你在系统里应该记录哪些关键 Trace 字段？", "按统一 requestId 串联：用户原问题、注入的工具列表版本、模型原始 tool_call 参数、工具执行耗时与状态码/错误栈、以及最终组装的上下文摘要。"]
    ],
    scope: "把分层排查和可观测 Trace 结合起来答，不要只说“看报错日志”。",
    studyLinks: [
      ["真实复盘", "运行追踪用什么技术栈", "interview-recap.html#N26"],
      ["项目原理", "运行追踪与监控链路", "project-flows.html#algorithm-metrics"]
    ]
  },
  "m10-n84": {
    topic: "检索评测指标 Hit@K 与 Recall@K",
    categories: ["AI 应用"],
    title: "某题有四个标注相关段落，前三个检索结果只含其中一个，Hit@3 和 Recall@3 各是多少？",
    flow: ["套用 Hit@K 存在性定义", "套用 Recall@K 覆盖比例定义", "补充检索与生成指标分离"],
    response: {
      lead: "Hit@3 是 1（前三项至少命中了一个相关段落），Recall@3 是 1/4 = 0.25（4 个相关段落只找回了 1 个）。",
      points: [
        ["口径区别", "Hit@K 关注“有没有捞到至少一条”，适合单证据事实问答；Recall@K 关注“全不全”，适合需要综合多段规则的复杂问答。"],
        ["局限提醒", "多题汇总要交代样本量和宏/微平均方式；且这两个指标只衡量检索，不能直接说明最终回答没有幻觉。"]
      ]
    },
    followups: [
      ["如果正确段落排在第 1 位和排在第 3 位，Hit@3 和 Recall@3 都一样，什么指标能区分排序先后？", "MRR（平均倒数排名，第 1 位得 1、第 3 位得 1/3）和 NDCG@K（综合相关性等级与位置折损），更适合衡量重排模型的收益。"]
    ],
    scope: "手算一次 Hit@K、Recall@K 和 MRR，面试被问到评测指标时能当场报出公式和例子。",
    studyLinks: [
      ["项目题库", "怎样证明 RAG 改动有效", "project-flows.html?question=n-rag-eval#interview"]
    ]
  },
  "m10-n86": {
    topic: "回答忠实度与幻觉定位",
    categories: ["AI 应用"],
    title: "检索到了正确合同，回答却新增了原文没有的违约金，应该记为什么失败？",
    flow: ["区分检索失败与生成失败", "定性为忠实度（Faithfulness）问题", "拆解断言逐条核验"],
    response: {
      lead: "属于生成侧的“忠实度（Faithfulness）失败 / 幻觉”，而不是检索失败。",
      points: [
        ["分离评估维度", "先把“检索有没有把正确证据送进来（Context Recall）”和“回答里的每条断言是否都能从证据推出（Faithfulness）”分开统计。"],
        ["治理与复核", "把模型输出拆成原子断言逐条对照原文，收紧系统提示词（严禁补充原文外条款、强制附引用），并在评测集里对数值/金额/条款做重点规则或 LLM-as-a-Judge 复核。"]
      ]
    },
    followups: [
      ["用 LLM-as-a-Judge 判忠实度时，怎么防止“裁判模型自己也产生幻觉”？", "把待检原文和断言成对喂给更强或异构的模型，要求它输出原句引用再给二元结论，同时定期做人工抽检核对裁判与人工的一致率。"]
    ],
    scope: "能清楚区分 Context Recall（找没找到）、Faithfulness（编没编造）和 Answer Relevance（答没答偏）。",
    studyLinks: [
      ["真实复盘", "用什么标准判回答质量", "interview-recap.html#N32"],
      ["评测证据", "12 条合并请求内容复核案例", "project-evaluation.html#cases"]
    ]
  },
  "m10-n48": {
    topic: "RAG 错题归因实验",
    categories: ["AI 应用", "性能排查"],
    title: "同一轮 RAG 问答答错，怎么判断是检索没找到还是生成没用好材料？",
    flow: ["先查实际送模上下文", "做“注入黄金证据”对照实验", "按归因决定改检索还是改生成"],
    response: {
      lead: "先核对送入模型的 TopK 是否包含标注证据，再做“固定喂入正确证据重跑生成”的控制变量实验。",
      points: [
        ["归因到检索", "如果上下文里缺关键证据，手动补入正确段落后模型立刻答对，说明瓶颈在切分、召回或重排。"],
        ["归因到生成", "如果正确证据早已在上下文中但模型仍答错（漏看、混淆或胡编），就重点排查上下文过长导致 Lost in the Middle、Prompt 冲突或模型能力边界。"]
      ]
    },
    followups: [
      ["在你的项目里，碰到这类错题，能给出一个真实的定位例子吗？", "比如复合请求中“闪退 + 昨天多扣款”，先看 Trace 确认两个分支实际拿到的输入与召回证据，发现日期实体误绑导致账务/技术混淆，隔离输入后再复跑验证。"]
    ],
    scope: "控制变量法（注入黄金上下文）是 RAG 排障最干净的面试答法。",
    studyLinks: [
      ["项目题库", "答错排查与证据对照", "project-flows.html?question=n-evidence#interview"],
      ["评测证据", "闪退加多扣款复核证据", "project-evaluation.html?case=compound_crash_charge&run=second#cases"]
    ]
  },
  "m10-n7": {
    topic: "结构化输出与业务校验",
    categories: ["AI 应用"],
    title: "模型返回的 JSON 能解析，但把金额从 12.50 元写成了 1250 元，怎样发现？",
    flow: ["指出 Schema 校验的盲区", "统一字段单位与精度约定", "加服务端业务与源数据核对"],
    response: {
      lead: "JSON Schema 只能校验语法和字段类型，发现不了“元/分换算错”或数值幻觉，必须叠加明确单位定义与服务端业务校验。",
      points: [
        ["契约防歧义", "字段命名直接带单位（如 `amountCents` 整数分或 `amountYuan` 字符串保留两位小数），避免模型自行猜测单位。"],
        ["权威源核对", "涉及金额、单号、库存等关键字段，不能直接采信模型提取值落库，必须和原始凭证、数据库权威记录或合理区间做二次核对，异常则拦截确认。"]
      ]
    },
    followups: [
      ["为什么金融金额在 JSON 里经常传字符串或整数“分”，而不用浮点 number？", "IEEE 754 浮点数存在二进制精度误差（如 0.1 + 0.2），在模型生成、序列化和跨语言解析时容易出现微小偏差；整数分或定点数字符串最稳妥。"]
    ],
    scope: "核心原则：结构化输出保格式，业务代码保事实与安全。",
    studyLinks: [
      ["项目题库", "预约后端字段校验与幂等", "project-flows.html?question=y-res-validation#interview"]
    ]
  },
  "m10-n18": {
    topic: "RAG、Prompt 与微调选型",
    categories: ["AI 应用", "系统设计"],
    title: "客服要按最新退货政策作答，并统一答复格式，哪些问题适合检索，哪些适合微调？",
    flow: ["拆解“知识时效性”与“行为风格”", "给知识走 RAG、格式先 Prompt", "说明何时才上微调"],
    response: {
      lead: "高频变化且需要可追溯出处的退货政策走 RAG；稳定的话术风格和格式先用 Prompt + Few-shot，仅在规模大、成本/延迟敏感或复杂格式稳不住时考虑微调。",
      points: [
        ["为什么政策不靠微调", "退货政策随时更新，微调不仅训练部署慢，还难以精确遗忘旧条款、且无法给出可核查的原文引用。"],
        ["渐进演进路线", "先用 RAG + 清晰系统提示词/示例跑通评测基线；若大批量调用中提示词过长导致推理贵或小模型遵循不了复杂指令，再用高质量标注数据微调行为而非硬塞事实。"]
      ]
    },
    followups: [
      ["如果把 RAG 和微调结合，各自应该负责什么？", "微调让小模型更擅长“读懂检索片段、按规范引用、没依据时拒答”，RAG 负责实时注入最新外部事实，两者互补而不是互斥。"]
    ],
    scope: "记住选型口诀：变动的知识用 RAG，固定的风格/任务模式先 Prompt 再微调。",
    studyLinks: [
      ["项目题库", "RAG、提示词与微调分工", "project-flows.html?question=c-rag#interview"]
    ]
  },
  "m10-n78": {
    topic: "多轮查询改写边界",
    categories: ["AI 应用"],
    title: "将“它多久过期”改写成独立查询时，怎么防止模型凭空指定“它”指哪个产品？",
    flow: ["检查上下文实体是否唯一", "多实体歧义时保留原问或澄清", "用歧义样本做回归校验"],
    response: {
      lead: "只在对话历史里存在唯一明确指代时才补全实体；遇到多个候选产品或历史里压根没提过时，禁止猜词，改为追问澄清或双路检索。",
      points: [
        ["约束改写范围", "给改写器明确约束“只能使用对话中已出现的实体，禁止引入新名词”，同时在检索时保留原查询与改写查询一起召回。"],
        ["歧义处理与回归", "若前文同时聊过优惠券和会员卡，检测到多实体歧义时先向用户确认，并用多实体指代样例做专门回归防误改。"]
      ]
    },
    followups: [
      ["查询改写如果调外部 LLM 超时或失败了，主链路怎么办？", "直接降级用用户原始问题检索，保证问答链路不因改写器故障而整体不可用。"]
    ],
    scope: "把“防止过度改写引入幻觉实体”和“改写失败降级”一并答出来。",
    studyLinks: [
      ["真实复盘", "改写、召回、去重和重排流程", "interview-recap.html#A04c"],
      ["项目题库", "追问省略实体如何补全", "project-flows.html?question=n-entity#interview"]
    ]
  },
  "m10-n1": {
    topic: "上下文窗口与 Token 预算",
    categories: ["AI 应用"],
    title: "模型输入还没处理完就提示超出上下文窗口，为什么直接按中文字符数裁剪不可靠？",
    flow: ["区分字符数与 Token 映射", "盘点所有隐藏占用项", "按预算分级裁剪上下文"],
    response: {
      lead: "模型窗口按 tokenizer 切出的 token 计数，不同模型中文、代码、JSON 的字符/token 比例差异很大，且系统提示词、工具定义和输出预算都要一并算进去。",
      points: [
        ["为什么按字数会超", "一段带转义符的 JSON、代码或生僻字可能 1 个字符拆成 2～3 个 token；此外 System Prompt、Function Schema 和预留的 max_tokens 输出空间往往被忽略。"],
        ["可靠预算管理", "使用对应模型的 tokenizer 估算并留足安全余量，按优先级裁剪：保留系统指令与当前问题，压缩旧历史为摘要，截断过长工具返回。"]
      ]
    },
    followups: [
      ["即使没有超出最大上下文窗口，把几十万 token 的历史全塞进去就没有问题吗？", "不行。延迟和费用会大幅上涨，而且容易触发中间信息遗忘（Lost in the Middle）和旧话题干扰，导致回答准确度反而下降。"]
    ],
    scope: "算清总窗口 = System + Tools + History + Retrieved Docs + User Input + Output Reserve。",
    studyLinks: [
      ["项目题库", "分层会话记忆如何控长度", "project-flows.html?question=n-memory-types#interview"]
    ]
  },
  "m10-n36": {
    topic: "Agent 上下文工程与压缩",
    categories: ["AI 应用"],
    title: "Agent 第五轮时塞入所有工具原文，成本升高且回答偏题，怎么压缩上下文？",
    flow: ["识别噪声占比最大的工具输出", "原文外置、上下文留摘要与引用", "验证压缩不丢关键事实"],
    response: {
      lead: "不要把每轮工具的完整大报文堆进历史；把长原文留在外部存储，上下文只保留当前目标、用户约束、精简摘要和可回查的引用 ID。",
      points: [
        ["分层瘦身", "工具返回的大段日志或列表先做字段裁剪/结构化提取，历史轮次的旧工具结果折叠为一句结论（保留单号、金额、错误码等关键实体）。"],
        ["防信息丢失", "需要核对细节时允许按引用 ID 按需重取，并用真实多轮样本验证压缩后关键约束有没有被丢掉。"]
      ]
    },
    followups: [
      ["如果每轮都在最前面修改 System Prompt 或反复改动历史前缀，对推理成本有什么影响？", "会破坏大模型的 Prefix Cache（KV Cache 复用），导致每轮都重新计算全部输入 token；应尽量保持前缀稳定，只把压缩或增量放在可变尾部或固定检查点。"]
    ],
    scope: "能讲出“外置原文 + 结构化摘录 + 保护 Prefix Cache”三层工程意识。",
    studyLinks: [
      ["真实复盘", "压缩旧消息怎么保证关键内容不丢", "interview-recap.html#N23"]
    ]
  },
  "m10-n38": {
    topic: "短期状态与长期记忆隔离",
    categories: ["AI 应用"],
    title: "用户这次临时改了出发城市，是否应直接覆盖长期记忆里的常住城市？",
    flow: ["区分本轮任务态与稳定画像", "制定长期记忆写入规则", "防止一次性例外污染后续"],
    response: {
      lead: "不应该直接覆盖。这次的出发城市属于“当前会话的临时任务约束”，常住城市属于“长期用户画像”，两层记忆必须隔离。",
      points: [
        ["优先级规则", "本轮规划时临时约束覆盖长期默认值，但只作用于当前会话状态（Working Memory），不写回长期画像。"],
        ["长期更新门槛", "长期记忆只在用户明确表达长期变更（如“我搬到深圳了”）、或多次行为达到置信阈值时才更新，并保留来源与更新时间便于纠错。"]
      ]
    },
    followups: [
      ["如果长期记忆里存错了一条事实，系统怎么让它不至于永久误导用户？", "给每条记忆记录来源、时间戳和置信度，支持用户在对话中显式更正或删除，并对时效性强的偏好设置衰减或复核机制。"]
    ],
    scope: "清晰区分 Working Memory（本轮状态）、Episodic Memory（过往事件）和 Semantic/Profile（稳定画像）。",
    studyLinks: [
      ["项目题库", "近期消息、摘要、画像与情节记忆分工", "project-flows.html?question=n-memory-types#interview"]
    ]
  },
  "m10-n70": {
    topic: "近似向量索引 ANN 验证",
    categories: ["AI 应用"],
    title: "近似向量索引查得快，怎么验证省下的时间有没有损失重要候选？",
    flow: ["构造精确近邻基线", "测量 Recall@K 与 P95 延迟", "端到端回归业务问答"],
    response: {
      lead: "在同一批向量上以暴力精确检索（Flat/Exact kNN）为真值，离线测 ANN 索引的近邻召回率 Recall@K 和延迟曲线，再跑业务标注集验证。",
      points: [
        ["量化索引损耗", "抽代表性查询，对比 HNSW/IVF 等近似索引与精确扫描 TopK 的重合率，调整 `efSearch` / `nprobe` 参数在召回率（如 >=95%）和 P95 延迟间找平衡。"],
        ["业务闭环核对", "向量近邻召回高不等于业务答对，还需结合元数据过滤（Pre-filter 可能导致召回骤降）在真实问答评测集上确认端到端命中率。"]
      ]
    },
    followups: [
      ["向量检索同时带租户/权限过滤时，先过滤还是先搜向量再过滤（Post-filter）有什么坑？", "Post-filter 先取 TopK 再按权限剔除，如果该用户有权限的文档占比很小，过滤后可能一条不剩；带强权限过滤时通常需要 Pre-filter 或支持过滤感知的图索引遍历。"]
    ],
    scope: "能讲清 HNSW/IVF 调参权衡（efSearch/nprobe）和带过滤条件时的召回衰减问题。",
    studyLinks: [
      ["真实复盘", "向量检索用什么索引", "interview-recap.html#N14"]
    ]
  },
  "m10-n65": {
    topic: "文档入库链路核验",
    categories: ["AI 应用", "性能排查"],
    title: "一份 PDF 能在知识库里按文件名搜到，为什么正文问题仍可能答不准？",
    flow: ["区分元信息登记与正文解析", "检查扫描件/表格/多栏解析质量", "抽查切片并端到端试搜"],
    response: {
      lead: "按文件名搜到只说明文件元信息入了库，正文可能根本没提取出来，或者在解析、表格还原、切分建索引环节出了错。",
      points: [
        ["常见解析坑", "扫描版 PDF 没有走 OCR 会抽出空文本；复杂表格、跨页段落或双栏排版直接抽纯文本会导致行列错位、数字和表头分离。"],
        ["排查验证步骤", "直接抽查索引库里该文档的实际 chunk 文本和页码，确认正文完整且语义可读，再用一条真实正文问题验证能否召回该片段。"]
      ]
    },
    followups: [
      ["遇到 PDF 里的跨页参数表，通常怎么处理才能让 RAG 答准？", "优先用版面识别/表格解析工具还原成 Markdown 表格或结构化行描述（每行带上表头列名和文档标题），避免纯文本按行截断丢失列对应关系。"]
    ],
    scope: "记住：RAG 线上很多“答不准”不是大模型笨，而是文档解析（Garbage In）阶段就坏了。",
    studyLinks: [
      ["真实复盘", "遇到 PDF 表格怎么向量化", "interview-recap.html#N07"]
    ]
  }
};
