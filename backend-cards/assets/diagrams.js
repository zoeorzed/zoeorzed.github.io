// Bespoke HTML/CSS micro-diagrams inspired by VibeHub's crisp visual cards.
const diagrams = {
  threadpool: () => `<div class="dgFlow">
    <div class="dgNode blue"><b>Core</b><small>核心线程</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode amber"><b>Queue</b><small>满再入队</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple"><b>Max</b><small>临时扩容</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode red"><b>Reject</b><small>拒绝策略</small></div>
  </div>`,

  cas: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill blue">内存 V=10</span><span class="dgArr">==</span><span class="dgPill green">预期 A=10</span><span class="dgArr">⇒</span><span class="dgPill solid">写入 B=11</span></div>
    <div class="dgHint">不相等则自旋重试 · 防 ABA 加版本号 Stamp</div>
  </div>`,

  aqs: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill solid">state = 1</span><span class="dgArr">←</span><span class="dgNode blue sm">Head</span><span class="dgArr">⇄</span><span class="dgNode sm">Node 1</span><span class="dgArr">⇄</span><span class="dgNode sm">Tail</span></div>
    <div class="dgHint">CAS 抢 state 失败 → 尾插 CLH 双向队列 park()</div>
  </div>`,

  threadlocal: () => `<div class="dgStack">
    <div class="dgRow sm"><span class="dgPill">Thread</span><span class="dgArr">→</span><span class="dgPill blue">Map</span><span class="dgArr">→</span><span class="dgPill red">Key(弱→null)</span><span class="dgArr">:</span><span class="dgPill amber">Val(强)</span></div>
    <div class="dgHint">finally { tl.remove() } 切断强引用防泄漏</div>
  </div>`,

  'jvm-heap': () => `<div class="dgStack">
    <div class="dgBar">
      <span class="seg blue" style="flex:5">Eden 8</span>
      <span class="seg green" style="flex:1.4">S0</span>
      <span class="seg green" style="flex:1.4">S1</span>
      <span class="seg amber" style="flex:4.2">Old 老年代</span>
    </div>
    <div class="dgHint">Minor GC 复制算法 · 年龄≥15 或大对象晋升老年代</div>
  </div>`,

  classloader: () => `<div class="dgFlow">
    <div class="dgNode sm"><b>App</b><small>应用类</small></div>
    <span class="dgArr">↑</span>
    <div class="dgNode blue sm"><b>Platform</b><small>扩展类</small></div>
    <span class="dgArr">↑</span>
    <div class="dgNode green sm"><b>Bootstrap</b><small>核心 rt/jmod</small></div>
  </div>`,

  g1: () => `<div class="dgStack">
    <div class="dgCells">
      <i class="cBlue">E</i><i class="cGreen">S</i><i class="cAmber">O</i><i class="cBlue">E</i><i class="cEmpty"></i><i class="cPurple">H</i>
      <i class="cAmber">O</i><i class="cEmpty"></i><i class="cBlue">E</i><i class="cAmber">O</i><i class="cGreen">S</i><i class="cEmpty"></i>
    </div>
    <div class="dgHint">等大 Region + RSet · 200ms 内优先回收高收益区</div>
  </div>`,

  bplus: () => `<div class="dgFlow">
    <div class="dgNode blue"><b>二级索引</b><small>name → id=42</small></div>
    <span class="dgArr">回表 →</span>
    <div class="dgNode green"><b>聚簇索引</b><small>id=42 → 整行</small></div>
  </div>`,

  mvcc: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill amber">trx 102</span><span class="dgArr">→</span><span class="dgPill green">trx 98 ✓</span><span class="dgArr">→</span><span class="dgPill">trx 80</span></div>
    <div class="dgHint">ReadView 沿 Undo 版本链匹配首个可见事务</div>
  </div>`,

  gaplock: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill">10</span><span class="dgBand red">Gap (10,20) 禁插</span><span class="dgPill blue">20 🔒</span><span class="dgPill">30</span></div>
    <div class="dgHint">Next-Key Lock = (10, 20] 锁住间隙防幻读</div>
  </div>`,

  'mysql-logs': () => `<div class="dgFlow">
    <div class="dgNode blue"><b>Redo</b><small>prepare</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple"><b>Binlog</b><small>落盘</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green"><b>Redo</b><small>commit</small></div>
  </div>`,

  'redis-fail': () => `<div class="dgCols3">
    <div class="dgMini red"><b>穿透</b><small>布隆+空值</small></div>
    <div class="dgMini amber"><b>击穿</b><small>互斥/逻辑过期</small></div>
    <div class="dgMini purple"><b>雪崩</b><small>随机 TTL</small></div>
  </div>`,

  skiplist: () => `<div class="dgStack">
    <div class="dgRow sm"><span class="dgPill purple">L2</span><span class="dgPill blue">10</span><span class="dgArr">————→</span><span class="dgPill blue">50</span></div>
    <div class="dgRow sm"><span class="dgPill">L0</span><span class="dgPill">10</span><span class="dgArr">→</span><span class="dgPill">24</span><span class="dgArr">→</span><span class="dgPill">37</span><span class="dgArr">→</span><span class="dgPill">50</span></div>
  </div>`,

  'redis-persist': () => `<div class="dgStack">
    <div class="dgBar">
      <span class="seg blue" style="flex:6">RDB 二进制快照</span>
      <span class="seg green" style="flex:4">AOF 增量命令</span>
    </div>
    <div class="dgHint">Redis 4.0+ 混合持久化：恢复快 + 最多丢 1s</div>
  </div>`,

  redlock: () => `<div class="dgFlow">
    <div class="dgNode blue"><b>SET NX PX</b><small>带 uuid 加锁</small></div>
    <span class="dgArr">⟳</span>
    <div class="dgNode green"><b>WatchDog</b><small>每 10s 续期</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode amber"><b>Lua DEL</b><small>防误删</small></div>
  </div>`,

  tcp: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill blue">Client</span><span class="dgArr">SYN →</span><span class="dgArr">← SYN+ACK</span><span class="dgArr">ACK →</span><span class="dgPill green">Server</span></div>
    <div class="dgHint">全双工断开需四次挥手 · TIME_WAIT 等 2MSL</div>
  </div>`,

  https: () => `<div class="dgStack">
    <div class="dgAlert green">🔒 https://api.karen.dev · TLS 1.3 + CA 证书</div>
    <div class="dgAlert red">⚠ http://old.site · 明文传输不安全</div>
  </div>`,

  'url-port': () => `<div class="dgStack">
    <div class="dgUrl">
      <span class="u1">https://</span><span class="u2">127.0.0.1</span><span class="u3">:8080</span><span class="u4">/docs</span><span class="u5">?v=2</span>
    </div>
    <div class="dgLegend"><i>协议</i><i>主机</i><i>端口</i><i>路径</i><i>参数</i></div>
  </div>`,

  'bean-life': () => `<div class="dgFlow">
    <div class="dgNode sm"><b>实例化</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode blue sm"><b>注入</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple sm"><b>Init/AOP</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>就绪</b></div>
  </div>`,

  'spring-cache': () => `<div class="dgCols3">
    <div class="dgMini green"><b>一级缓存</b><small>成品 Bean</small></div>
    <div class="dgMini blue"><b>二级缓存</b><small>早期代理</small></div>
    <div class="dgMini purple"><b>三级缓存</b><small>工厂提前造代理</small></div>
  </div>`,

  'spring-tx': () => `<div class="dgStack">
    <div class="dgAlert green">外部调用 → AOP Proxy → 开启事务 ✓</div>
    <div class="dgAlert red">this.innerTx() → 绕过代理 → 事务失效 ✕</div>
  </div>`,

  rag: () => `<div class="dgFlow">
    <div class="dgNode sm"><b>Query</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode blue sm"><b>向量+BM25</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple sm"><b>Rerank</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>LLM</b></div>
  </div>`,

  'agent-bounds': () => `<div class="dgCols3">
    <div class="dgMini blue"><b>舱壁隔离</b><small>独立线程池</small></div>
    <div class="dgMini amber"><b>超时取消</b><small>防慢工具拖垮</small></div>
    <div class="dgMini red"><b>P95 监控</b><small>排队/拒绝/恢复</small></div>
  </div>`,

  'agent-memory': () => `<div class="dgCols3">
    <div class="dgMini green"><b>短期窗口</b><small>Redis 近 N 轮</small></div>
    <div class="dgMini blue"><b>滚动摘要</b><small>压控 Token</small></div>
    <div class="dgMini purple"><b>长期记忆</b><small>向量按需召回</small></div>
  </div>`,

  sharding: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill blue">user_id % N</span><span class="dgArr">→</span><span class="dgPill green">DB 0..7</span><span class="dgArr">→</span><span class="dgPill amber">游标 id &lt; last</span></div>
    <div class="dgHint">基因法兼容订单号路由 · 游标分页避开跨片 OFFSET</div>
  </div>`,

  'cache-aside': () => `<div class="dgFlow">
    <div class="dgNode blue"><b>1. 更新 DB</b><small>写主库</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode amber"><b>2. 删缓存</b><small>懒加载</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green"><b>Binlog 兜底</b><small>失败重试</small></div>
  </div>`,

  volatile: () => `<div class="dgCols3">
    <div class="dgMini green"><b>可见性 ✓</b><small>刷主存/失效缓存</small></div>
    <div class="dgMini blue"><b>有序性 ✓</b><small>内存屏障禁重排</small></div>
    <div class="dgMini red"><b>原子性 ✕</b><small>i++ 仍需 CAS/锁</small></div>
  </div>`,

  vmem: () => `<div class="dgFlow">
    <div class="dgNode blue sm"><b>虚拟页</b><small>连续空间</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple sm"><b>TLB / 页表</b><small>缺页分配</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>物理页框</b><small>按需 RSS</small></div>
  </div>`,

  threads: () => `<div class="dgStack">
    <div class="dgRow"><span class="dgPill blue">10万虚拟线程</span><span class="dgArr">M:N 挂载 →</span><span class="dgPill green">少量平台线程</span></div>
    <div class="dgHint">遇阻塞 IO 自动 unmount · 避免 synchronized 钉住载体</div>
  </div>`,

  'kafka-order': () => `<div class="dgFlow">
    <div class="dgNode blue sm"><b>orderId 哈希</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple sm"><b>同 Partition</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>单队列 + 幂等</b></div>
  </div>`,

  'kafka-backlog': () => `<div class="dgFlow">
    <div class="dgNode red sm"><b>原 Topic</b><small>P 少积压</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode amber sm"><b>轻量转发</b><small>灌入 N×P</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>扩容消费</b><small>并行清仓</small></div>
  </div>`,

  'kafka-loss': () => `<div class="dgCols3">
    <div class="dgMini blue"><b>生产端</b><small>acks=all + 回调重试</small></div>
    <div class="dgMini purple"><b>Broker 副本</b><small>ISR≥2 · 禁 Unclean</small></div>
    <div class="dgMini green"><b>消费端</b><small>关自动提交 · 落库后 Commit</small></div>
  </div>`,

  outbox: () => `<div class="dgFlow">
    <div class="dgNode blue"><b>同本地事务</b><small>业务 + Outbox</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode amber"><b>轮询 / CDC</b><small>异步投 MQ</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green"><b>幂等消费</b><small>最终一致</small></div>
  </div>`,

  'fn-call': () => `<div class="dgFlow">
    <div class="dgNode sm"><b>Schema</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple sm"><b>tool_call</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode blue sm"><b>宿主执行</b></div>
    <span class="dgArr">→</span>
    <div class="dgNode green sm"><b>最终回答</b></div>
  </div>`,

  hashmap: () => `<div class="dgStack">
    <div class="dgFlow">
      <div class="dgNode blue"><b>数组桶</b><small>(n-1)&amp;h</small></div>
      <span class="dgArr">→</span>
      <div class="dgNode amber"><b>链表</b><small>≥8且表≥64</small></div>
      <span class="dgArr">→</span>
      <div class="dgNode purple"><b>红黑树</b><small>O(log n)</small></div>
    </div>
    <div class="dgHint">CHM JDK8：空桶 CAS 插入 · 冲突桶 synchronized 锁头节点</div>
  </div>`,

  'caffeine-l2': () => `<div class="dgStack">
    <div class="dgRow sm"><span class="dgPill green">Caffeine</span><span class="dgArr">→</span><span class="dgPill blue">Redis</span><span class="dgArr">→</span><span class="dgPill">MySQL</span></div>
    <div class="dgHint">先改库 → 删 Redis → Pub/Sub 或 MQ 广播清各节点本地缓存</div>
  </div>`,

  'rate-limit': () => `<div class="dgCols3">
    <div class="dgMini red"><b>滑动窗口</b><small>消临界突刺</small></div>
    <div class="dgMini blue"><b>漏桶</b><small>恒速平滑出</small></div>
    <div class="dgMini green"><b>令牌桶</b><small>允许短时突发</small></div>
  </div>`,

  'kafka-zerocopy': () => `<div class="dgFlow">
    <div class="dgNode blue"><b>顺序写</b><small>Append</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode purple"><b>PageCache</b><small>内核页缓存</small></div>
    <span class="dgArr">→</span>
    <div class="dgNode green"><b>sendfile</b><small>零拷贝直发</small></div>
  </div>`
}
