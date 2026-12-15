window.DeskCourseIndex = [
  {
    "kind": "课程",
    "title": "HTTP · 引言：我电脑上明明好好的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@0",
    "terms": "HTTP 手机扫码后无法点单，电脑上能打开 从顾客手机发出的实际请求开始查",
    "topic": "HTTP · 00:00"
  },
  {
    "kind": "课程",
    "title": "前后端：一次点单的过程",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@40",
    "terms": "HTTP 前端呈现菜单并收集点单信息 后端判断库存、价格和订单规则 双方用请求与响应交换数据",
    "topic": "HTTP · 00:40"
  },
  {
    "kind": "课程",
    "title": "IP、域名和端口",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@82",
    "terms": "HTTP 手机的 localhost 指向手机自己 DNS 把域名解析到服务器地址 端口指向具体服务 HTTP 和 HTTPS 对应不同的连接方式 电脑能打开菜单，手机扫码却一直转圈",
    "topic": "HTTP · 01:22"
  },
  {
    "kind": "课程",
    "title": "监听地址与安全组",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@182",
    "terms": "HTTP 进程绑定哪一个网卡地址和端口 只监听回环地址时外部设备无法直连 云安全组、防火墙还要允许对应流量 换成服务器 IP，手机还是连不上",
    "topic": "HTTP · 03:02"
  },
  {
    "kind": "课程",
    "title": "CORS：浏览器为何拦截",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@254",
    "terms": "HTTP 同源要对照协议、主机和端口 区分服务端已收到请求和页面脚本可读响应 有些跨域请求要先通过预检 接口能请求到，网页还是读不到结果",
    "topic": "HTTP · 04:14"
  },
  {
    "kind": "课程",
    "title": "HTTP 消息与状态码",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@337",
    "terms": "HTTP 请求包含方法、目标、请求头和主体 响应看状态码、响应头和主体 用浏览器网络面板查实际接口 点单报错，怎么判断请求走到了哪里",
    "topic": "HTTP · 05:37"
  },
  {
    "kind": "课程",
    "title": "服务器与进程",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@495",
    "terms": "HTTP 机器为程序提供运行资源 监听端口的是正在运行的进程 先确认服务有没有启动及实际监听位置",
    "topic": "HTTP · 08:15"
  },
  {
    "kind": "课程",
    "title": "无状态与幂等",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@613",
    "terms": "HTTP HTTP 协议本身不会替应用记住会话 连续请求需要显式携带会话线索 重复提交要按业务效果判断幂等 点了两次提交，应该生成几笔订单",
    "topic": "HTTP · 10:13"
  },
  {
    "kind": "课程",
    "title": "总结：一条请求的一生",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#http@706",
    "terms": "HTTP 按域名解析、连到服务、发送消息、返回响应复述 每到一层先找能证明到达该层的证据",
    "topic": "HTTP · 11:46"
  },
  {
    "kind": "课程",
    "title": "MySQL · 引言：100 杯卖出 137 单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@0",
    "terms": "MySQL 用限量活动说明库存和订单为何需要对得上 沿一笔写入看单次失败和并发冲突",
    "topic": "MySQL · 00:00"
  },
  {
    "kind": "课程",
    "title": "表和 SQL：一笔下单改了什么",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@52",
    "terms": "MySQL 用库存表表示还可卖多少 用订单表表示已经成交哪些请求 区分查库存、扣库存与新增订单",
    "topic": "MySQL · 00:52"
  },
  {
    "kind": "课程",
    "title": "索引与 B+ 树：百万订单三步找到",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@107",
    "terms": "MySQL 有序索引缩小扫描范围 二级索引拿到主键后可能回表 覆盖索引可以减少取整行的次数",
    "topic": "MySQL · 01:47"
  },
  {
    "kind": "课程",
    "title": "索引失效：建了索引还全表扫描",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@344",
    "terms": "MySQL 看执行计划实际选了什么路径 检查过滤条件能否有效缩小范围 判断回表成本是否值得 建了索引，查询还是全表扫描",
    "topic": "MySQL · 05:44"
  },
  {
    "kind": "课程",
    "title": "事务与 undo log：扣了库存没记单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@441",
    "terms": "MySQL 扣库存和插订单在一个事务提交 失败要回滚同一批修改 undo 也用于构造旧版本 库存已经扣了，订单却没有记下来",
    "topic": "MySQL · 07:21"
  },
  {
    "kind": "课程",
    "title": "行锁与丢失更新：加了事务还超卖",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@508",
    "terms": "MySQL 两个请求可能都读到同一个旧库存 更新时带库存条件并检查受影响行数 避免拿旧值覆盖别人的更新 加了事务，100 杯还是卖出 137 单",
    "topic": "MySQL · 08:28"
  },
  {
    "kind": "课程",
    "title": "MVCC 与隔离级别：对账不用关门",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@656",
    "terms": "MySQL 一致性读按可见性规则挑选版本 不同隔离级别影响可见的变化 区分普通查询与加锁读 对账中还有顾客在下单，几次读的数据为什么会变",
    "topic": "MySQL · 10:56"
  },
  {
    "kind": "课程",
    "title": "redo与bin log：断电为什么不丢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@799",
    "terms": "MySQL Buffer Pool 里的脏页和写日志时机不同 redo 用于 InnoDB 崩溃恢复 binlog 用于复制等用途 协调两类记录涉及两阶段提交 断电时写入已经返回成功，重启后如何恢复",
    "topic": "MySQL · 13:19"
  },
  {
    "kind": "课程",
    "title": "主从复制：查的人太多",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@951",
    "terms": "MySQL 副本可以承担部分读请求 刚写完就要读到时考虑复制延迟",
    "topic": "MySQL · 15:51"
  },
  {
    "kind": "课程",
    "title": "总结：一图看懂一笔下单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#mysql@993",
    "terms": "MySQL 从业务 SQL 复述事务、行锁和日志各管哪一步 把读路径与写路径分开讲",
    "topic": "MySQL · 16:33"
  },
  {
    "kind": "课程",
    "title": "Redis · 引言：Redis 是什么",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@0",
    "terms": "Redis 从大量顾客同时查菜单引出快速读取 冰柜易取，仓库适合存放更多货",
    "topic": "Redis · 00:00"
  },
  {
    "kind": "课程",
    "title": "缓存：先问冰柜再去仓库",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@129",
    "terms": "Redis 命中时把缓存数据交给菜单 未命中再查数据库并回填 数据库改价后旧缓存可能继续存在，TTL 决定它何时过期 后台改价了，顾客还看到旧价格",
    "topic": "Redis · 02:09"
  },
  {
    "kind": "课程",
    "title": "数据类型：冰柜里的五种格子",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@192",
    "terms": "Redis String 存值，Hash 保存一组字段 List 看顺序，Set 做成员去重 ZSet 为成员附分值并排序",
    "topic": "Redis · 03:12"
  },
  {
    "kind": "课程",
    "title": "单线程：只有一个店员",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@283",
    "terms": "Redis 多数命令由主线程依次执行 I/O 多路复用照看许多连接 慢命令仍会拖慢后面的任务 Redis 响应忽然变慢，其他请求也在等",
    "topic": "Redis · 04:43"
  },
  {
    "kind": "课程",
    "title": "跳表与 rehash：冰柜怎么摆",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@374",
    "terms": "Redis 跳表用多层前进指针查有序位置 哈希扩容时可分批迁移，避免一次全搬",
    "topic": "Redis · 06:14"
  },
  {
    "kind": "课程",
    "title": "持久化：断电了会不会丢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@473",
    "terms": "Redis RDB 保存快照 AOF 按配置记录写操作 故障时能恢复到哪里取决于配置和时间点 断电后恢复数据，最后几条为什么没找回来",
    "topic": "Redis · 07:53"
  },
  {
    "kind": "课程",
    "title": "内存淘汰：冰柜满了怎么办",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@582",
    "terms": "Redis TTL 决定某个键何时过期 内存达到限制后，淘汰策略决定要不要赶走其他键 键还没到期，怎么已经不见了",
    "topic": "Redis · 09:42"
  },
  {
    "kind": "课程",
    "title": "穿透、击穿、雪崩：挤爆仓库",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@644",
    "terms": "Redis 查不存在的数据属于穿透 单个热点键过期引出击穿 大量键一起失效或缓存故障可能引出雪崩 周六菜单查询把数据库挤爆",
    "topic": "Redis · 10:44"
  },
  {
    "kind": "课程",
    "title": "主从与集群：一台不够用",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@734",
    "terms": "Redis 主从负责复制 哨兵负责监控和组织切换 集群再解决键在多个节点上的分布",
    "topic": "Redis · 12:14"
  },
  {
    "kind": "课程",
    "title": "总结：回到那个周六",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#redis@811",
    "terms": "Redis 先解释查询为什么可以更快 再说过期或故障时流量怎样回到数据库",
    "topic": "Redis · 13:31"
  },
  {
    "kind": "课程",
    "title": "登录与会话 · 引言：一分钱的芋泥波波",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@0",
    "terms": "登录与会话 系统把改价记在老板名下 进入正题前区分登录身份与动作是否获授权",
    "topic": "登录与会话 · 00:00"
  },
  {
    "kind": "课程",
    "title": "Cookie与Session：如何认出你",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@48",
    "terms": "登录与会话 浏览器可用 Cookie 携带会话标识 服务器用标识查 Session 恢复身份 会话内容与会话标识分别存放 登录后沿用了旧会话标识，为什么需要更换",
    "topic": "登录与会话 · 00:48"
  },
  {
    "kind": "课程",
    "title": "分布式Session：刷新就掉线",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@245",
    "terms": "登录与会话 只存在单个进程的会话切换实例后可能丢失 共享会话存储让多个实例按同一标识查身份 登录成功，刷新几次却掉线",
    "topic": "登录与会话 · 04:05"
  },
  {
    "kind": "课程",
    "title": "凭证被偷：XSS与CSRF",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@411",
    "terms": "登录与会话 脚本可读权限和浏览器自动携带凭证是不同边界 HttpOnly 限制脚本读取 Cookie 业务仍要处理跨站请求校验 浏览器携带了 Cookie，怎么判断提交动作是否可信",
    "topic": "登录与会话 · 06:51"
  },
  {
    "kind": "课程",
    "title": "Token与JWT：随身带凭证",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@569",
    "terms": "登录与会话 Token 是凭证泛称 JWT 是有明确结构的凭证 服务端验证签名、有效期和适用范围",
    "topic": "登录与会话 · 09:29"
  },
  {
    "kind": "课程",
    "title": "JWT的代价：难撤销难续期",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@755",
    "terms": "登录与会话 自包含凭证在过期前可继续有效 访问凭证和刷新凭证有不同职责 立即撤销通常要额外状态 用户退出后，旧访问凭证为什么可能仍然有效",
    "topic": "登录与会话 · 12:35"
  },
  {
    "kind": "课程",
    "title": "越权：真凭证也能盗用他人账号",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@951",
    "terms": "登录与会话 认证确定用户身份 业务层还要检查角色和订单归属 用自己的和他人的订单做两组校验 持有有效凭证，为什么还能看到不属于自己的订单",
    "topic": "登录与会话 · 15:51"
  },
  {
    "kind": "课程",
    "title": "撞库攻击与短信验证码",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@1135",
    "terms": "登录与会话 从异常登录尝试的频率和重复失败定位风险 为登录与验证码设置限频、有效期和重试边界",
    "topic": "登录与会话 · 18:55"
  },
  {
    "kind": "课程",
    "title": "密码存储：MD5为何不够安全",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@1319",
    "terms": "登录与会话 密码存储需要带盐和可控计算成本的专用方案 服务端按一致的验证流程核对输入 密码散列泄露后，哪些存储设计会拖慢猜测",
    "topic": "登录与会话 · 21:59"
  },
  {
    "kind": "课程",
    "title": "总结：一次登录的完整旅程",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login@1438",
    "terms": "登录与会话 把凭证签发、请求携带、服务端恢复身份、业务授权串起来 区分会话失效和权限拒绝",
    "topic": "登录与会话 · 23:58"
  },
  {
    "kind": "课程",
    "title": "扫码登录番外 · 引言：扫一下就进？",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login-p2@0",
    "terms": "扫码登录番外 手机已经登录，电脑还是未登录 想清楚电脑怎么知道手机已确认",
    "topic": "扫码登录番外 · 00:00"
  },
  {
    "kind": "课程",
    "title": "扫码登录：手机替电脑担保",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login-p2@20",
    "terms": "扫码登录番外 服务端给电脑创建短时有效的扫码请求 手机用已有登录状态确认本次请求 电脑通过长轮询等待服务端的状态变化 手机已经确认，电脑怎么知道可以登录",
    "topic": "扫码登录番外 · 00:20"
  },
  {
    "kind": "课程",
    "title": "QRLJacking：被借走的确认",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login-p2@130",
    "terms": "扫码登录番外 二维码来自哪里和手机最终确认的是哪个会话，都需要核对 确认页明确展示登录目标和操作意图 手机弹出登录确认，如何避免确认给错了对象",
    "topic": "扫码登录番外 · 02:10"
  },
  {
    "kind": "课程",
    "title": "一次领取：确认之后谁能领走会话",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#login-p2@235",
    "terms": "扫码登录番外 扫码确认与电脑领取会话分为两个阶段 领取绑定发起扫码请求的浏览器 状态需要有过期时间，并原子地标记为已领取 两次领取同时到达，哪一个能拿到会话",
    "topic": "扫码登录番外 · 03:55"
  },
  {
    "kind": "课程",
    "title": "MySQL 索引 · 引言：走了索引，为什么还慢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@0",
    "terms": "MySQL 索引 结果只返回一行，检查的候选却有几十万行 走索引后仍要看扫描成本 明明走了索引，返回一行为什么还慢",
    "topic": "MySQL 索引 · 00:00"
  },
  {
    "kind": "课程",
    "title": "B+树：排好序就能跳",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@52",
    "terms": "MySQL 索引 沿树找到范围起点 顺着叶子记录继续扫描 能否缩小范围取决于查询条件",
    "topic": "MySQL 索引 · 00:52"
  },
  {
    "kind": "课程",
    "title": "回表：索引只给了主键",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@195",
    "terms": "MySQL 索引 二级索引保存索引列和主键 读取索引之外的字段可能要按主键回表 用了二级索引，怎么还要再找一次数据",
    "topic": "MySQL 索引 · 03:15"
  },
  {
    "kind": "课程",
    "title": "联合索引：先店号后时间",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@328",
    "terms": "MySQL 索引 联合索引按列顺序排列 把门店过滤、时间范围和排序条件一起看 门店加时间范围的查询，联合索引怎么排",
    "topic": "MySQL 索引 · 05:28"
  },
  {
    "kind": "课程",
    "title": "覆盖索引：不用回表",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@466",
    "terms": "MySQL 索引 要查询的列能从同一个索引取得时，可以省掉回表 查询列变化可能改变覆盖情况",
    "topic": "MySQL 索引 · 07:46"
  },
  {
    "kind": "课程",
    "title": "优化器：建了索引它不用",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@516",
    "terms": "MySQL 索引 先看选中的访问路径和估计行数 用实际执行的扫描、排序和耗时核对 索引明明存在，优化器为什么不用",
    "topic": "MySQL 索引 · 08:36"
  },
  {
    "kind": "课程",
    "title": "深分页：越翻越慢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@784",
    "terms": "MySQL 索引 大 OFFSET 需要先跳过较多记录 对比用上一页最后一个排序位置继续查询 订单列表越往后翻越慢",
    "topic": "MySQL 索引 · 13:04"
  },
  {
    "kind": "课程",
    "title": "自增主键：表是一棵树",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@938",
    "terms": "MySQL 索引 InnoDB 聚簇索引组织整行数据 主键的顺序影响写入位置，主键宽度影响二级索引",
    "topic": "MySQL 索引 · 15:38"
  },
  {
    "kind": "课程",
    "title": "收尾：回到那个周六",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#index@1052",
    "terms": "MySQL 索引 从问题 SQL 开始检查过滤和排序 用同一批数据验证索引调整后的扫描量",
    "topic": "MySQL 索引 · 17:32"
  },
  {
    "kind": "课程",
    "title": "Kafka · 引言｜付一次钱，加了两次分",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@0",
    "terms": "Kafka 订单扣款与积分是两个业务结果 一次扣款出现两笔积分，引出重复处理",
    "topic": "Kafka · 00:00"
  },
  {
    "kind": "课程",
    "title": "消息与异步｜付款成功，还要陪谁等",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@38",
    "terms": "Kafka 把积分和通知交给后台执行 用户收到支付响应与后台执行完成的时间不同",
    "topic": "Kafka · 00:38"
  },
  {
    "kind": "课程",
    "title": "消费位点与幂等｜重来一次不能再加",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@154",
    "terms": "Kafka 业务提交后、位点提交前可能中断 重放时按事件或业务键去重 位点提前提交也可能漏处理 只付了一次钱，为什么加了两次积分",
    "topic": "Kafka · 02:34"
  },
  {
    "kind": "课程",
    "title": "消费组与分区｜一条记录各办各的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@350",
    "terms": "Kafka 同组消费者分担分区 不同组各自处理积分和通知 组内并发受分区等条件限制",
    "topic": "Kafka · 05:50"
  },
  {
    "kind": "课程",
    "title": "Outbox 与副本｜消息别弄丢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@456",
    "terms": "Kafka 数据库 Outbox 可以把业务记录和待投递事件同事务保存 中继负责把待投递事件送进 Kafka Kafka 副本保护写入后的记录 支付写库成功，发消息之前进程就挂了",
    "topic": "Kafka · 07:36"
  },
  {
    "kind": "课程",
    "title": "分区顺序｜退款后又显示付款",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@724",
    "terms": "Kafka 有序性在分区内定义 相关订单事件要考虑一致的分区键 消费并发和重试也会影响业务顺序 退了款，界面随后又显示已付款",
    "topic": "Kafka · 12:04"
  },
  {
    "kind": "课程",
    "title": "消费积压｜进度追完，活办完了吗",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@829",
    "terms": "Kafka 看消费者与生产端的位点差距 再核对待处理时间和实际业务结果 消费积压归零，业务真的都处理完了吗",
    "topic": "Kafka · 13:49"
  },
  {
    "kind": "课程",
    "title": "重试与死信｜失败了不丢也不乱发",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@955",
    "terms": "Kafka 对可恢复异常有限重试 保留无法处理的消息及错误原因 补处理前核对业务是否已完成 有条消息一直失败，后面的任务怎么处理",
    "topic": "Kafka · 15:55"
  },
  {
    "kind": "课程",
    "title": "批量与零拷贝｜发得快就等得少吗",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@1083",
    "terms": "Kafka 批量能降低每条消息的固定开销 等待凑批也可能增加单条延迟 零拷贝关注数据传输路径",
    "topic": "Kafka · 18:03"
  },
  {
    "kind": "课程",
    "title": "收尾｜别多送，也别漏掉",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#kafka@1285",
    "terms": "Kafka 复述生产前的 Outbox、Kafka 存储和消费后的业务幂等 分别说清哪里可能漏、哪里可能重",
    "topic": "Kafka · 21:25"
  },
  {
    "kind": "课程",
    "title": "TCP 与 HTTPS · 引言｜八家店同时点不了单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@0",
    "terms": "TCP 与 HTTPS SSL TLS 多家店同时受影响且应用没有发布 先确认请求是否成功建立安全连接",
    "topic": "TCP 与 HTTPS · 00:00"
  },
  {
    "kind": "课程",
    "title": "HTTPS｜证书过期就不认人",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@45",
    "terms": "TCP 与 HTTPS SSL TLS 客户端校验证书有效期和域名等条件 验证失败时应用接口可能未收到请求 八家门店一起点不了单，应用日志却没有请求",
    "topic": "TCP 与 HTTPS · 00:45"
  },
  {
    "kind": "课程",
    "title": "CA 与证书链｜谁来担保",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@181",
    "terms": "TCP 与 HTTPS SSL TLS 沿签发链查到客户端信任的根 核对证书匹配的域名、有效期与链条 证书没过期，浏览器为什么仍然不信任",
    "topic": "TCP 与 HTTPS · 03:01"
  },
  {
    "kind": "课程",
    "title": "TCP 三次握手｜先把线接通",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@312",
    "terms": "TCP 与 HTTPS SSL TLS 用 SYN、SYN-ACK、ACK 建立双方连接状态 连接建立后才在这条链路上送上层数据",
    "topic": "TCP 与 HTTPS · 05:12"
  },
  {
    "kind": "课程",
    "title": "TLS 握手｜认人、商量钥匙",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@449",
    "terms": "TCP 与 HTTPS SSL TLS 用证书验证服务端身份 协商参数并生成会话密钥 应用数据通过安全通道传输",
    "topic": "TCP 与 HTTPS · 07:29"
  },
  {
    "kind": "课程",
    "title": "可靠传输｜不丢，只是慢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@731",
    "terms": "TCP 与 HTTPS SSL TLS 重传和确认帮助保证可靠送达 流量控制与拥塞控制会影响何时发送 请求没有丢，响应为什么突然变慢",
    "topic": "TCP 与 HTTPS · 12:11"
  },
  {
    "kind": "课程",
    "title": "TIME_WAIT｜端口用完了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@866",
    "terms": "TCP 与 HTTPS SSL TLS 主动关闭的一侧通常会保留一段连接状态 大量短连接要关注可用端口和连接复用 机器 CPU 不忙，却建不了更多连接",
    "topic": "TCP 与 HTTPS · 14:26"
  },
  {
    "kind": "课程",
    "title": "长连接与HTTP/3｜少开几条线",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@1151",
    "terms": "TCP 与 HTTPS SSL TLS 复用连接减少建连开销 HTTP/3 使用 QUIC，与 TCP 上的 HTTPS 属于不同传输路径",
    "topic": "TCP 与 HTTPS · 19:11"
  },
  {
    "kind": "课程",
    "title": "收尾｜一单走完的全程",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#tcp-tls@1295",
    "terms": "TCP 与 HTTPS SSL TLS 串起 DNS、TCP、TLS、HTTP 和响应 证书失败时优先验证 TLS 入口",
    "topic": "TCP 与 HTTPS · 21:35"
  },
  {
    "kind": "课程",
    "title": "Redis 锁与秒杀 · 引言｜限一杯，他买了三杯",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@0",
    "terms": "Redis 锁与秒杀 抢购 用一个账号买到多杯引出并发失控 区分库存超卖和一人多单",
    "topic": "Redis 锁与秒杀 · 00:00"
  },
  {
    "kind": "课程",
    "title": "本地锁｜三台服务器各锁各的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@66",
    "terms": "Redis 锁与秒杀 抢购 单 JVM 的锁协调同一进程内线程 多台服务各有自己的锁，需要共同业务约束 明明加了锁，同一个账号还是买到三杯",
    "topic": "Redis 锁与秒杀 · 01:06"
  },
  {
    "kind": "课程",
    "title": "SETNX｜Redis分布式锁",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@239",
    "terms": "Redis 锁与秒杀 抢购 锁记录要同时表达排他性、持有者和过期时间 持有者退出后资源要能被重新获取",
    "topic": "Redis 锁与秒杀 · 03:59"
  },
  {
    "kind": "课程",
    "title": "锁过期与误删｜Lua原子释放",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@366",
    "terms": "Redis 锁与秒杀 抢购 旧持有者操作时锁可能已由别人获得 验证持有者与删除记录要原子执行 任务超时后结束，为什么可能删掉别人持有的锁",
    "topic": "Redis 锁与秒杀 · 06:06"
  },
  {
    "kind": "课程",
    "title": "看门狗续期｜没干完就续上",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@513",
    "terms": "Redis 锁与秒杀 抢购 任务仍持有锁时延长锁期限 考虑续期线程、进程停顿和外部连接的边界",
    "topic": "Redis 锁与秒杀 · 08:33"
  },
  {
    "kind": "课程",
    "title": "锁失效｜唯一索引兜底",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@585",
    "terms": "Redis 锁与秒杀 抢购 进程停顿或主从切换可能让两个实例继续写 数据库用用户与活动的唯一约束守住一人一单 用了分布式锁，为什么还要数据库唯一索引",
    "topic": "Redis 锁与秒杀 · 09:45"
  },
  {
    "kind": "课程",
    "title": "秒杀｜Lua扣库存不用锁",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@763",
    "terms": "Redis 锁与秒杀 抢购 Redis 脚本里一起判断库存、限购和扣减 扣库存、拿到单号、写成订单是不同状态 数据库写失败要核对恢复机制 Redis 说抢到了，为什么订单页可能还没出现",
    "topic": "Redis 锁与秒杀 · 12:43"
  },
  {
    "kind": "课程",
    "title": "收尾｜一人一杯",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#seckill@940",
    "terms": "Redis 锁与秒杀 抢购 分别说明缓存预扣、订单写入和数据库唯一性 用失败样本验证补偿有没有多扣或多返",
    "topic": "Redis 锁与秒杀 · 15:40"
  },
  {
    "kind": "课程",
    "title": "进程与线程 · 引言｜服务器闲着却下不了单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@0",
    "terms": "进程与线程 多线程 CPU 低与用户能下单是两件事 先判断请求在哪儿等待",
    "topic": "进程与线程 · 00:00"
  },
  {
    "kind": "课程",
    "title": "进程与阻塞｜一处卡住全店等",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@48",
    "terms": "进程与线程 多线程 进程有自己的地址空间和资源 等待数据库或外部接口也会占住处理路径 客户端超时后服务端可能仍在执行 CPU 明明很闲，顾客还是下不了单",
    "topic": "进程与线程 · 00:48"
  },
  {
    "kind": "课程",
    "title": "线程｜一个程序几个人干",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@332",
    "terms": "进程与线程 多线程 多线程可共用同一进程的资源 线程各自有栈和执行状态 共享状态仍需要协调",
    "topic": "进程与线程 · 05:32"
  },
  {
    "kind": "课程",
    "title": "并发与并行｜轮流上CPU",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@484",
    "terms": "进程与线程 多线程 并发是多个任务交错推进 并行是同一时刻同时执行 切换有开销",
    "topic": "进程与线程 · 08:04"
  },
  {
    "kind": "课程",
    "title": "线程安全｜竞态条件与锁",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@620",
    "terms": "进程与线程 多线程 把读、计算、写拆开看交错执行 锁保护临界区 再检查顺序与持锁时长 两名店员同时改库存，结果为什么少扣了一份",
    "topic": "进程与线程 · 10:20"
  },
  {
    "kind": "课程",
    "title": "线程池｜线程不是越多越好",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@816",
    "terms": "进程与线程 多线程 池控制并行执行量 忙时任务排进有限队列 队列满要有拒绝或降级策略 线程数量加了，接口怎么反而更慢",
    "topic": "进程与线程 · 13:36"
  },
  {
    "kind": "课程",
    "title": "协程与IO多路复用｜盯一万连接",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@1033",
    "terms": "进程与线程 多线程 用就绪事件照看多条连接 协程把等待和继续执行组织成易读流程 不要把 I/O 等待误当作 CPU 工作 大量连接大部分时间都在等，怎样看出瓶颈",
    "topic": "进程与线程 · 17:13"
  },
  {
    "kind": "课程",
    "title": "GIL与怎么选｜进程线程协程",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@1357",
    "terms": "进程与线程 多线程 按 CPU 密集或 I/O 密集选择模型 Python 的 GIL 会影响其线程并行计算",
    "topic": "进程与线程 · 22:37"
  },
  {
    "kind": "课程",
    "title": "收尾｜先看它在等什么",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#threads@1554",
    "terms": "进程与线程 多线程 对照 CPU、线程栈、队列与下游耗时 先定位瓶颈再扩容",
    "topic": "进程与线程 · 25:54"
  },
  {
    "kind": "课程",
    "title": "Nginx · 引言｜一点下单就是 502",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@0",
    "terms": "Nginx 扩容后仍收到网关错误 区分客户端、代理和上游实例",
    "topic": "Nginx · 00:00"
  },
  {
    "kind": "课程",
    "title": "反向代理｜门口那个接待员在干嘛",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@66",
    "terms": "Nginx 客户端访问统一入口 Nginx 和上游建立连接并转发 上游响应异常与等待超时要分别定位 一点下单就 502，应该先查哪里",
    "topic": "Nginx · 01:06"
  },
  {
    "kind": "课程",
    "title": "真实 IP｜后台怎么知道顾客是谁",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@239",
    "terms": "Nginx 应用直接看到的对端可能是代理 从可信代理提供的转发信息恢复客户端地址 后台日志为什么只显示代理的 IP",
    "topic": "Nginx · 03:59"
  },
  {
    "kind": "课程",
    "title": "负载均衡｜三台怎么分",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@413",
    "terms": "Nginx 对比轮询、权重和哈希的分配思路 扩容后核对各实例流量与耗时",
    "topic": "Nginx · 06:53"
  },
  {
    "kind": "课程",
    "title": "健康检查｜一台卡住了，门口知道吗",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@521",
    "terms": "Nginx 代理可根据请求失败判断上游异常 检查上游地址、连接失败还是响应超时 其中一台上游卡住了，为什么还有请求被分过去",
    "topic": "Nginx · 08:41"
  },
  {
    "kind": "课程",
    "title": "幂等｜自动重试，扣了两次钱",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@704",
    "terms": "Nginx 上游可能已经产生业务效果 代理超时不能证明写入失败 再次执行前要有业务幂等依据 网关超时自动重试，为什么扣了两次钱",
    "topic": "Nginx · 11:44"
  },
  {
    "kind": "课程",
    "title": "限流｜人太多时，门口怎么控量",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@949",
    "terms": "Nginx 考虑按接口或业务维度控制流量 对比排队和拒绝的影响 观察核心接口是否仍能完成 突然涌入大量顾客，怎么保护真正的下单流量",
    "topic": "Nginx · 15:49"
  },
  {
    "kind": "课程",
    "title": "收尾｜热搜这一天",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#nginx@1155",
    "terms": "Nginx 沿统一入口复述转发、分流及健康判断 把用户收到的错误与上游证据对应起来",
    "topic": "Nginx · 19:15"
  },
  {
    "kind": "课程",
    "title": "Docker · 引言｜换台电脑，字全成了方块",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@0",
    "terms": "Docker 程序换机器能启动，海报字体却消失 运行环境也会改变结果",
    "topic": "Docker · 00:00"
  },
  {
    "kind": "课程",
    "title": "环境｜我电脑上明明好好的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@38",
    "terms": "Docker 字体、运行时、系统库和配置都是依赖 把手工环境变成可重复构建 换机器后海报上的字全变成方块",
    "topic": "Docker · 00:38"
  },
  {
    "kind": "课程",
    "title": "镜像和容器｜把一圈东西一起带走",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@184",
    "terms": "Docker 镜像打包程序与运行环境 容器是从镜像启动的实例 同一个镜像可启动多个容器",
    "topic": "Docker · 03:04"
  },
  {
    "kind": "课程",
    "title": "分层｜改一个字，为什么要四分多钟",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@344",
    "terms": "Docker 构建指令及输入改变会影响缓存复用 将低频变动的依赖放在变化频繁的代码之前 改了一个字，为什么镜像又构建了好几分钟",
    "topic": "Docker · 05:44"
  },
  {
    "kind": "课程",
    "title": "隔离｜箱子是不是一台电脑",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@460",
    "terms": "Docker 容器依靠系统提供进程、网络和资源隔离 默认与宿主共享内核",
    "topic": "Docker · 07:40"
  },
  {
    "kind": "课程",
    "title": "资源限制｜海报吃内存，库被杀了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@592",
    "terms": "Docker 容器资源可能有限 超出内存约束时进程可能被终止 先看退出原因和内存曲线 海报生成吃内存，容器里的进程为什么被杀了",
    "topic": "Docker · 09:52"
  },
  {
    "kind": "课程",
    "title": "数据卷｜换个新箱子，照片全没了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@744",
    "terms": "Docker 容器可写层随实例变化 数据卷用于跨实例保留需要的文件 核对挂载点与写入路径 换了容器，生成的照片都去哪儿了",
    "topic": "Docker · 12:24"
  },
  {
    "kind": "课程",
    "title": "端口映射｜外面怎么进箱子",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@860",
    "terms": "Docker 区分宿主端口、容器端口与应用监听地址 端口映射把外部入口转到目标容器 容器里访问正常，宿主机为什么访问不了",
    "topic": "Docker · 14:20"
  },
  {
    "kind": "课程",
    "title": "收尾｜先装箱，再上机",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#docker@1025",
    "terms": "Docker 复述构建镜像、启动容器、开放入口和保存数据 验证迁移后环境及业务结果",
    "topic": "Docker · 17:05"
  },
  {
    "kind": "课程",
    "title": "Kubernetes · 引言｜一台机器坏了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@0",
    "terms": "Kubernetes K8s 容器编排 有副本的下单服务还能接单，单实例服务中断 需要把期望运行状态明确地写下来",
    "topic": "Kubernetes · 00:00"
  },
  {
    "kind": "课程",
    "title": "期望状态｜写下来，让它盯着",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@113",
    "terms": "Kubernetes K8s 容器编排 通过 Deployment 声明镜像版本和数量 实际 Pod 变少时，控制器尝试补足副本 一台机器坏了，为什么有的服务还能下单",
    "topic": "Kubernetes · 01:53"
  },
  {
    "kind": "课程",
    "title": "资源预约｜机器闲着却排不上",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@364",
    "terms": "Kubernetes K8s 容器编排 调度考虑资源请求和约束 总资源看起来有余，也可能没有满足要求的节点 节点看起来还很闲，Pod 怎么一直排不上",
    "topic": "Kubernetes · 06:04"
  },
  {
    "kind": "课程",
    "title": "Service｜换了地方怎么找",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@514",
    "terms": "Kubernetes K8s 容器编排 Pod 重建可以换地址 Service 为一组后端提供稳定入口 Pod 换了 IP，调用方去哪儿找它",
    "topic": "Kubernetes · 08:34"
  },
  {
    "kind": "课程",
    "title": "探针｜挂上了，就能接单吗",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@585",
    "terms": "Kubernetes K8s 容器编排 Readiness 决定能否进流量 Liveness 失败可触发重启 业务可用性还要靠实际请求验证 Pod 显示 Running，怎么还是不能接单",
    "topic": "Kubernetes · 09:45"
  },
  {
    "kind": "课程",
    "title": "滚动更新｜换新版不用停店",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@780",
    "terms": "Kubernetes K8s 容器编排 分批让新版就绪，再停用旧版 检查回滚路径和版本兼容性",
    "topic": "Kubernetes · 13:00"
  },
  {
    "kind": "课程",
    "title": "自动扩缩容｜人多了谁来加",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@965",
    "terms": "Kubernetes K8s 容器编排 HPA 根据配置的指标调整期望副本 外部依赖成了瓶颈时，增加应用实例未必解决问题 加了副本，订单怎么没变快",
    "topic": "Kubernetes · 16:05"
  },
  {
    "kind": "课程",
    "title": "核心组件｜总管自己是什么",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@1093",
    "terms": "Kubernetes K8s 容器编排 控制面保存和协调期望状态 节点运行容器并报告实际状态",
    "topic": "Kubernetes · 18:13"
  },
  {
    "kind": "课程",
    "title": "收尾｜它不管的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#k8s@1172",
    "terms": "Kubernetes K8s 容器编排 平台能补副本和管理流量 业务逻辑、数据库事务和依赖的正确性还要各自验证",
    "topic": "Kubernetes · 19:32"
  },
  {
    "kind": "课程",
    "title": "订单超时排障 · 引言｜Pod 全绿下不了单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@0",
    "terms": "订单超时排障 线上排障 下单故障 服务容器显示正常，顾客却一直等不到结果 从真实请求的结果出发",
    "topic": "订单超时排障 · 00:00"
  },
  {
    "kind": "课程",
    "title": "现象｜跟一笔失败的单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@39",
    "terms": "订单超时排障 线上排障 下单故障 复现一笔失败订单，记下状态码、耗时和请求号 拿正常请求作对照 Pod Running 只说明进程状态 Pod 全绿，为什么下单还是超时",
    "topic": "订单超时排障 · 00:39"
  },
  {
    "kind": "课程",
    "title": "分组｜把失败分组",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@129",
    "terms": "订单超时排障 线上排障 下单故障 按门店、状态码和耗时分组 缩小到受影响门店，再对照版本及发布时间 只有一批店失败，怎样缩小范围",
    "topic": "订单超时排障 · 02:09"
  },
  {
    "kind": "课程",
    "title": "定位｜拿请求号逐层找",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@281",
    "terms": "订单超时排障 线上排障 下单故障 用同一请求号对齐网关日志、应用日志与 Jaeger Trace 定位耗时长的环节，继续跟到 MySQL 操作 请求等了几十秒，时间花在哪一层",
    "topic": "订单超时排障 · 04:41"
  },
  {
    "kind": "课程",
    "title": "找源头｜锁在谁手里",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@369",
    "terms": "订单超时排障 线上排障 下单故障 查 MySQL 的等待事务和阻塞事务 对应它们执行的语句 继续追查持锁不提交的原因 MySQL 执行卡住，怎么知道谁堵住了谁",
    "topic": "订单超时排障 · 06:09"
  },
  {
    "kind": "课程",
    "title": "止损｜带着证据交接",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@475",
    "terms": "订单超时排障 线上排障 下单故障 带上影响范围、锁等待关系和风险，和负责方确认止损 记录临时操作，让后续结果能对照 发现持锁事务后，怎样先恢复接单",
    "topic": "订单超时排障 · 07:55"
  },
  {
    "kind": "课程",
    "title": "复验｜用新单复验",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@572",
    "terms": "订单超时排障 线上排障 下单故障 重新下单，对照成功响应和新请求号 核对订单数据、库存与同期指标 页面显示恢复，怎么证明订单真的成功",
    "topic": "订单超时排障 · 09:32"
  },
  {
    "kind": "课程",
    "title": "修复与边界｜修完重演一遍",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@668",
    "terms": "订单超时排障 线上排障 下单故障 把等外部接口的操作移到事务外并设置超时 重放同类故障，核对同步时间与剩余影响 止损后为什么还要重演一次故障",
    "topic": "订单超时排障 · 11:08"
  },
  {
    "kind": "课程",
    "title": "复盘｜版本对照",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@768",
    "terms": "订单超时排障 线上排障 下单故障 区分故障版、临时恢复和根因修复 保留对照样本与观察结果",
    "topic": "订单超时排障 · 12:48"
  },
  {
    "kind": "课程",
    "title": "深一层｜缓解、死锁与收尾",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#incident@800",
    "terms": "订单超时排障 线上排障 下单故障 失败更快只能说明等待时间缩短 区分长事务锁等待与互相等待的死锁 以新单和数据核对作为恢复证据 请求失败得更快，等于问题解决了吗",
    "topic": "订单超时排障 · 13:20"
  },
  {
    "kind": "课程",
    "title": "引言｜加到十二份也没用",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@0",
    "terms": "分库分表 先沿写入路径找瓶颈 分清应用副本和订单数据",
    "topic": "分库分表 · 00:00"
  },
  {
    "kind": "课程",
    "title": "主库｜为什么只有一台能写",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@43",
    "terms": "分库分表 认清主库 同一份数据要处理写入冲突，备份恢复也要时间",
    "topic": "分库分表 · 00:43"
  },
  {
    "kind": "课程",
    "title": "读写分离｜刚付款却查不到",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@99",
    "terms": "分库分表 主从复制 写后读一致性 位点 读写分离 垂直拆分 把读请求分流 主从异步复制有延迟，刚付款可回主库读或等从库追到指定位点",
    "topic": "分库分表 · 01:39"
  },
  {
    "kind": "课程",
    "title": "水平拆分｜按什么拆订单",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@287",
    "terms": "分库分表 选分片键 按会员号定位固定槽，再从槽定位库，兼顾写入分散和按会员查单",
    "topic": "分库分表 · 04:47"
  },
  {
    "kind": "课程",
    "title": "分布式 ID｜订单号撞了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@420",
    "terms": "分库分表 分布式 ID 雪花算法 Snowflake 时钟回拨 统一发号 雪花算法要分配唯一机器号，处理序号用尽和时钟回拨",
    "topic": "分库分表 · 07:00"
  },
  {
    "kind": "课程",
    "title": "跨库查询｜只有单号去哪找",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@573",
    "terms": "分库分表 从单号找库 缺少分片键会造成查询扩散，可查路由表或在新单号中编码槽号",
    "topic": "分库分表 · 09:33"
  },
  {
    "kind": "课程",
    "title": "双写一致性｜漏写了一行",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@723",
    "terms": "分库分表 修补双写缺口 先写路由再写订单，查不到时兜底并报警，定时对账避开在途订单",
    "topic": "分库分表 · 12:03"
  },
  {
    "kind": "课程",
    "title": "扩容｜边下单边搬到五个库",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@922",
    "terms": "分库分表 按槽迁移 逐槽冻结、复制、核对再切换映射，大槽先复制再短暂停写追平",
    "topic": "分库分表 · 15:22"
  },
  {
    "kind": "课程",
    "title": "跨分片分页｜翻到后面很慢",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@1044",
    "terms": "分库分表 深分页 游标分页 用游标续翻 按时间和单号确定唯一顺序，比较实际扫描行数，游标适合连续翻页",
    "topic": "分库分表 · 17:24"
  },
  {
    "kind": "课程",
    "title": "不该分｜什么时候别拆",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#sharding@1132",
    "terms": "分库分表 先判断是否值得拆 先看查询、索引、归档与单机余量，按实际瓶颈决定是否分库",
    "topic": "分库分表 · 18:52"
  },
  {
    "kind": "课程",
    "title": "引言｜还在运行却都失败",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@0",
    "terms": "JVM 与垃圾回收 追踪兑换失败 重启后先保存现场，比较每天回收后的最低占用",
    "topic": "JVM 与垃圾回收 · 00:00"
  },
  {
    "kind": "课程",
    "title": "内存区域｜heap 是哪块",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@72",
    "terms": "JVM 与垃圾回收 JVM 内存区域 堆栈 元空间 分清内存区域 线程各有栈，实例放在共享堆，类的元数据还占元空间",
    "topic": "JVM 与垃圾回收 · 01:12"
  },
  {
    "kind": "课程",
    "title": "可达性分析｜谁算用完了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@228",
    "terms": "JVM 与垃圾回收 GC Roots 循环引用 弱引用 沿引用找对象 从 GC Roots 做可达性分析，互相引用的对象也能一起回收",
    "topic": "JVM 与垃圾回收 · 03:48"
  },
  {
    "kind": "课程",
    "title": "回收算法｜为什么要停",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@369",
    "terms": "JVM 与垃圾回收 STW 标记清除 标记整理 复制算法 Full GC 读懂停顿 标记清除留碎片，复制要预留空间，标记整理要移动对象并更新引用",
    "topic": "JVM 与垃圾回收 · 06:09"
  },
  {
    "kind": "课程",
    "title": "分代｜新生代和老年代",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@533",
    "terms": "JVM 与垃圾回收 Minor GC Survivor Eden 晋升 比较新老年代 新对象先进 Eden，幸存对象在两个 Survivor 区间复制，满足条件后晋升老年代",
    "topic": "JVM 与垃圾回收 · 08:53"
  },
  {
    "kind": "课程",
    "title": "垃圾回收器｜G1 和 ZGC",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@712",
    "terms": "JVM 与垃圾回收 G1 ZGC Allocation Stall 比较回收器 G1 按区域选取回收目标，ZGC 并发搬移，低停顿时仍可能发生分配等待",
    "topic": "JVM 与垃圾回收 · 11:52"
  },
  {
    "kind": "课程",
    "title": "内存泄漏｜谁攥着不放",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@856",
    "terms": "JVM 与垃圾回收 堆快照 Heap Dump OOM 内存泄漏 ConcurrentHashMap 追到静态表 用 MAT 支配树定位内存泄漏，防重只记请求号与单号，限制数量并设置过期",
    "topic": "JVM 与垃圾回收 · 14:16"
  },
  {
    "kind": "课程",
    "title": "调优｜内存要不要加",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@1063",
    "terms": "JVM 与垃圾回收 容器 OOMKilled ExitCode 137 给堆外留空间 结合回收后存活量、停顿和容器上限决定是否调大 -Xmx",
    "topic": "JVM 与垃圾回收 · 17:43"
  },
  {
    "kind": "课程",
    "title": "收尾｜看谷底",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#jvm@1199",
    "terms": "JVM 与垃圾回收 监控谷底 观察回收后的占用是否持续上升，验证修复能否跨过会员日",
    "topic": "JVM 与垃圾回收 · 19:59"
  },
  {
    "kind": "课程",
    "title": "引言｜同一堆小票，两遍两个数",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@0",
    "terms": "Java 并发：锁与线程池 复现少算 同一批小票先单线程对账，再比较多线程结果",
    "topic": "Java 并发：锁与线程池 · 00:00"
  },
  {
    "kind": "课程",
    "title": "线程安全｜杯子在哪一步丢的",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@49",
    "terms": "Java 并发：锁与线程池 volatile 可见性 原子性 拆开读改写 竞态条件会丢更新，volatile 提供可见性，复合累加还需要原子性",
    "topic": "Java 并发：锁与线程池 · 00:49"
  },
  {
    "kind": "课程",
    "title": "synchronized｜锁谁",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@287",
    "terms": "Java 并发：锁与线程池 找对锁对象 synchronized 实例方法锁当前对象，共享计数要用同一把锁，慢查询移到锁外",
    "topic": "Java 并发：锁与线程池 · 04:47"
  },
  {
    "kind": "课程",
    "title": "CAS｜不上锁行不行",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@469",
    "terms": "Java 并发：锁与线程池 ABA 比较交换 AtomicLong LongAdder 比较后再交换 CAS 失败就重读重试，AtomicLong 适合单值更新，高竞争计数可分散到 LongAdder",
    "topic": "Java 并发：锁与线程池 · 07:49"
  },
  {
    "kind": "课程",
    "title": "Lock｜点了三下全卡住",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@617",
    "terms": "Java 并发：锁与线程池 ReentrantLock tryLock jstack BLOCKED 控制结算入口 用 jstack 查阻塞对象，ReentrantLock.tryLock 可快速返回，成功拿锁后在 finally 释放",
    "topic": "Java 并发：锁与线程池 · 10:17"
  },
  {
    "kind": "课程",
    "title": "AQS｜锁里面怎么排队",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@822",
    "terms": "Java 并发：锁与线程池 公平锁 非公平锁 CountDownLatch park unpark 跟踪等待队列 AQS 用状态和队列组织获取与唤醒，重入计次数，公平策略影响谁先拿到锁",
    "topic": "Java 并发：锁与线程池 · 13:42"
  },
  {
    "kind": "课程",
    "title": "线程池｜内存还是满了",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@1025",
    "terms": "Java 并发：锁与线程池 有界线程池 ThreadPoolExecutor CallerRunsPolicy DiscardPolicy 拒绝策略 限制任务积压 线程池七个参数要一起看，先用核心线程、再排队、队满扩容，饱和后执行拒绝策略",
    "topic": "Java 并发：锁与线程池 · 17:05"
  },
  {
    "kind": "课程",
    "title": "收尾｜一张图串起来",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#concurrency@1292",
    "terms": "Java 并发：锁与线程池 串起并发工具 区分进程内同步和多实例之间的协调",
    "topic": "Java 并发：锁与线程池 · 21:32"
  },
  {
    "kind": "课程",
    "title": "开场｜两个数",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@0",
    "terms": "操作系统内存：虚拟内存到写时复制 核对被杀进程 先查内核日志，把进程的虚拟地址空间与实际驻留量分开",
    "topic": "操作系统内存：虚拟内存到写时复制 · 00:00"
  },
  {
    "kind": "课程",
    "title": "虚拟内存｜同一个地址，两个数",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@51",
    "terms": "操作系统内存：虚拟内存到写时复制 虚拟内存 物理内存 堆 栈 VIRT RES 区分虚拟与物理地址 每个进程有自己的地址空间，线程共享堆、各用各的栈",
    "topic": "操作系统内存：虚拟内存到写时复制 · 00:51"
  },
  {
    "kind": "课程",
    "title": "页表｜一本对照表",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@253",
    "terms": "操作系统内存：虚拟内存到写时复制 分页 多级页表 TLB 地址翻译 按页翻译地址 按 4 KiB 分页，用页号查多级页表，保留页内偏移，TLB 缓存近期映射",
    "topic": "操作系统内存：虚拟内存到写时复制 · 04:13"
  },
  {
    "kind": "课程",
    "title": "缺页｜写到哪页，给哪页",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@460",
    "terms": "操作系统内存：虚拟内存到写时复制 按需分配 缺页异常 段错误 看首次写入 合法范围内缺页可按需分配，再重试指令，越界访问可能触发段错误",
    "topic": "操作系统内存：虚拟内存到写时复制 · 07:40"
  },
  {
    "kind": "课程",
    "title": "内存不够｜先答应，再挑一个杀",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@625",
    "terms": "操作系统内存：虚拟内存到写时复制 交换空间 swap LRU 页面置换 抖动 观察系统回收 超额分配 overcommit 允许先申请，内存紧张时回收、换页，仍不足时可能触发 OOM Killer",
    "topic": "操作系统内存：虚拟内存到写时复制 · 10:25"
  },
  {
    "kind": "课程",
    "title": "分配器｜还给柜台，不等于还给机器",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@816",
    "terms": "操作系统内存：虚拟内存到写时复制 内存碎片 内存泄漏 brk mmap 区分释放与归还 malloc 分配器可保留空闲块，区分碎片与泄漏，导出改为分批查询并写文件",
    "topic": "操作系统内存：虚拟内存到写时复制 · 13:36"
  },
  {
    "kind": "课程",
    "title": "写时复制｜多开四份，多不多占",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@1006",
    "terms": "操作系统内存：虚拟内存到写时复制 写时复制 COW Copy on Write 预加载 RSS PSS Redis RDB 快照 fork 沿页表看写时复制 fork 后共享页，写入才复制。用 PSS 分摊共享页，避免把各进程的 RSS 直接相加",
    "topic": "操作系统内存：虚拟内存到写时复制 · 16:46"
  },
  {
    "kind": "课程",
    "title": "收尾｜那还升不升",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#memory@1187",
    "terms": "操作系统内存：虚拟内存到写时复制 再判断是否升级 先降导出峰值，再看常驻占用与机器余量",
    "topic": "操作系统内存：虚拟内存到写时复制 · 19:47"
  },
  {
    "kind": "课程",
    "title": "单体架构、服务与微服务",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@0",
    "terms": "微服务 单体架构 服务拆分 独立部署 会员日反复加载 60 万条名单，积分和下单一起停了。单体开十二份仍要整套换版，按业务分工后可单独运行、发布。",
    "topic": "微服务 · 00:00"
  },
  {
    "kind": "课程",
    "title": "同步与异步",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@337",
    "terms": "微服务 同步 异步 后台任务 积分抵扣 留杯要等库存确认。赠分能记待办稍后送，积分抵钱却得先确认扣成，再按约定收款。",
    "topic": "微服务 · 05:37"
  },
  {
    "kind": "课程",
    "title": "本地事务与幂等",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@564",
    "terms": "微服务 本地事务 幂等 本地消息表 消息防重 下单把付款状态和送分待办放在同一笔本地事务里。积分端把奖励明细与余额一起改，重复送达按原单核对。",
    "topic": "微服务 · 09:24"
  },
  {
    "kind": "课程",
    "title": "服务拆分边界与远程调用 RPC",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@798",
    "terms": "微服务 限界上下文 业务能力 分布式单体 RPC 序列化 gRPC Protobuf HTTP/2 库存负责检查和占杯，下单按约定传门店、饮料、杯数与订单号。RPC 隔着网络，重试仍沿用同一个号。",
    "topic": "微服务 · 13:18"
  },
  {
    "kind": "课程",
    "title": "分布式事务与补偿",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@1103",
    "terms": "微服务 分布式事务 补偿 幂等重试 订单写入失败，库存已经占杯。关掉原单，确认没收钱、没扣分，再按原笔释放，未完成的补偿留待重办。",
    "topic": "微服务 · 18:23"
  },
  {
    "kind": "课程",
    "title": "服务注册与发现、优雅下线",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@1189",
    "terms": "微服务 服务注册与发现 客户端发现 负载均衡 优雅下线 Spring Cloud LoadBalancer 实例向 Nacos 注册，调用方订阅并查询名单，自己选址。下线先注销，等流量改道，停接新活，办完在手请求再关。",
    "topic": "微服务 · 19:49"
  },
  {
    "kind": "课程",
    "title": "超时与熔断",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@1478",
    "terms": "微服务 读超时 熔断 故障隔离 读超时限制等回复的时间。连续失败先熔断，稍后放少量试探请求。超时的原单仍须核实。",
    "topic": "微服务 · 24:38"
  },
  {
    "kind": "课程",
    "title": "配置中心与网关",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@1553",
    "terms": "微服务 配置中心 灰度发布 回滚 OpenFeign 网关 身份认证 权限 配置中心发出通知，还要确认 OpenFeign 刷新了实际超时。网关负责路由、验身份和限流，后端还要核对订单归属。",
    "topic": "微服务 · 25:53"
  },
  {
    "kind": "课程",
    "title": "CAP 与注册中心集群",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@1784",
    "terms": "微服务 CAP 一致性 可用性 分区容错性 注册中心集群 ZooKeeper Nacos 多数派 分区时，一边已确认的改动，另一边可能还看不见。对照 ZooKeeper 和 Nacos 的实测，区分临时地址与持久登记。",
    "topic": "微服务 · 29:44"
  },
  {
    "kind": "课程",
    "title": "拆分的取舍",
    "area": "奶茶店的后端链路",
    "href": "learn/tea-backend.html#microservices@2063",
    "terms": "微服务 微服务拆分成本 单体架构 团队边界 对账 积分组常换活动，独立发布有收益。菜单和下单仍由同组维护，留在一起。漏分还得按原单交接、核对与补发。",
    "topic": "微服务 · 34:23"
  },
  {
    "kind": "课程",
    "title": "Spring 从请求到容器",
    "area": "学懂基础",
    "href": "learn/spring-basics.html",
    "terms": "Spring Controller IoC DI Bean 依赖注入 AOP Spring 事务 拦截器",
    "topic": ""
  },
  {
    "kind": "课程",
    "title": "Spring 与 Redis 的请求链路",
    "area": "Spring 与 Redis 请求实验室",
    "href": "learn/spring-redis.html#overview",
    "terms": "Java Spring Redis 登录态 HTTP 请求缓存 秒杀 总览",
    "topic": ""
  },
  {
    "kind": "课程",
    "title": "登录态实验：token 有效和失效",
    "area": "Spring 与 Redis 请求实验室",
    "href": "learn/spring-redis.html?demo=login",
    "terms": "Redis 登录 token 拦截器 401 ThreadLocal Session UserHolder",
    "topic": ""
  },
  {
    "kind": "课程",
    "title": "按场景做请求实验",
    "area": "Spring 与 Redis 请求实验室",
    "href": "learn/spring-redis.html#lab",
    "terms": "商铺缓存 摘要 Lua Redis MySQL 秒杀 库存 事务",
    "topic": ""
  },
  {
    "kind": "课程",
    "title": "请求实验的概念索引",
    "area": "Spring 与 Redis 请求实验室",
    "href": "learn/spring-redis.html#concepts",
    "terms": "Redis Spring Bean MVC TTL cache 线程身份 AOP 动态代理",
    "topic": ""
  }
];
