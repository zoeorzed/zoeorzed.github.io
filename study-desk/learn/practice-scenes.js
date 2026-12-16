(() => {
  'use strict';
  // 动画帧由输入与步号直接计算，拖回任意一步和从头播放的结果一致。
  const stat=(title,body,foot)=>`<section class="sim-track"><h3>${title}</h3><div class="picture">${body}</div><p>${foot}</p></section>`;
  const tiles=(list,active=[],done=[])=>`<div class="tiles">${list.map((x,i)=>`<span class="${active.includes(i)?'hot':done.includes(i)?'seen':''}">${x}</span>`).join('')}</div>`;
  const bar=(name,value,max,tag,offset=0)=>`<div class="run"><span>${name}</span><div><i style="margin-left:${100*offset/max}%;width:${100*value/max}%"></i></div><b>${tag}</b></div>`;
  const ranks=rows=>`<div class="scoreboard">${rows.map(([name,note,w],i)=>`<div data-key="${name}"><i style="width:${w}%"></i><b>${i+1}　${name}</b><span>${note}</span></div>`).join('')}</div>`;
  const scene=(title,intro,steps,draw,lesson)=>({title,intro,steps,draw,lesson});
  // 路径可跳步、停留或回退。箭头表示转移，当前节点由状态序列给出。
  function flow(title,intro,steps,rows,lesson){
    return scene(title,intro,steps,i=>rows.map(([name,nodes,positions,notes])=>{
      const now=positions[i];
      const lane=`<div class="station-list">${nodes.map((x,j)=>`<div class="${now===j?'hot':positions.slice(0,i).includes(j)?'seen':''}"><i ${now===j?'data-key="cursor"':''}>${j+1}</i><b>${x}</b></div>`).join('')}</div>`;
      return stat(name,lane,notes[i]);
    }).join(''),lesson);
  }
  const scenes={};
  scenes.chunk=scene('长度还没超限，为什么已经该切了？','D22 的第 2 块有 320 字符，包含三个产品分支。下方色条按业务分支示意，不按字数缩放。',
    ['读入同一段手册','检查长度与边界','查询 Google TV','对比交给模型的内容'],i=>{
      const names=['Android TV','Google TV','Capsule II'];
      return [false,true].map(split=>{
        const separate=split&&i>=1;
        const cells=names.map((s,j)=>`<span class="${i>1&&(j===1||!split)?'hot':i===3?'faded':''}">${s}</span>`).join('');
        return stat(split?'按版本拆分 · 候选':'当前 D22 · 整块索引',`<div class="segments ${separate?'split':''}">${cells}</div>`,
          (split?['先识别每条说明的适用版本。','形成三个可独立召回的块。','只匹配 Google TV 分支。','带回本版本的条件、步骤与风险。']:['同一个解析块。','320 小于 500，单靠长度不会再切。','命中其中一句，取回整块。','三个分支都在，模型还要辨认版本。'])[i]);
      }).join('');
    },'结构划分解决适用范围，长度上限控制单块体积。短 FAQ 已自洽时可以直接保留。');

  // 图中的查询点和向量均为二维玩具数据，图边和簇分配预先指定。
  const points=[[32,31],[48,74],[29,112],[92,36],[109,83],[122,117],[182,35],[207,68],[187,106],[248,41],[253,96],[281,65]];
  const q=[229,78], distance=j=>Math.hypot(points[j][0]-q[0],points[j][1]-q[1]);
  function mapFrame(i,k){
    const trails=[ [[],[0,1,2],[3,4,5],[6,7,8],[9,10,11],[]],
      [[],[0],[6],[7,9],[8,10],[]], [[],[],[6,7,8],[9,10],[11],[]] ];
    const visited=trails[k].slice(0,i+1).flat(),fresh=trails[k][i];
    const best=visited.slice().sort((a,b)=>distance(a)-distance(b))[0];
    const edge=(a,b,hot)=>`<line x1="${points[a][0]}" y1="${points[a][1]}" x2="${points[b][0]}" y2="${points[b][1]}" stroke="${hot?'var(--tone)':'var(--line)'}" stroke-width="${hot?2.5:1.3}"/>`;
    const graph=k===1?[[0,6],[0,1],[1,2],[1,4],[4,5],[4,3],[4,7],[6,7],[6,9],[7,8],[7,10],[9,11],[10,11]].map(([a,b])=>edge(a,b,visited.includes(a)&&visited.includes(b))).join(''):'';
    const clusters=k===2?[[72,77],[230,76]].map(([x,y],j)=>`<ellipse cx="${x}" cy="${y}" rx="74" ry="65" fill="${j&&i?'var(--tint)':'none'}" stroke="var(--tone)" stroke-dasharray="4 4"/><path d="M${x-5},${y}h10m-5,-5v10" stroke="var(--tone)" stroke-width="2"/>`).join(''):'';
    const dots=points.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="${fresh.includes(j)?7:5}" fill="${visited.includes(j)?'var(--tone)':'var(--line)'}"/>${best===j?`<circle cx="${x}" cy="${y}" r="11" stroke="var(--tone)" stroke-width="2" fill="none"/>`:''}`).join('');
    const notes=[['按顺序访问全部向量。','扫描左侧第一批。','不跳过远处向量。','右侧发现更近的点。','已经比较全部 12 个点。','精确结果可作为近似检索的基准。'],
      ['上层跨区，下层查邻居。','从左侧入口出发。','沿上层长边接近查询点。','下沉到局部邻接图。','继续扩展候选邻居。','示例找对了，搜索宽度低时也可能漏。'],
      ['离线把向量分给两个簇。','查询先比较两个中心（十字）。','只探测右侧簇。','比较簇内原始向量。','右侧共六个候选。','少探测能省计算，也可能错过边界点。']];
    return stat(['全量扫描 · 当前方式','HNSW · 分层图','IVF-Flat · 分区'][k],`<svg viewBox="0 0 308 150" aria-hidden="true">${clusters}${graph}${dots}<path d="M229 70l8 8-8 8-8-8z" fill="var(--risk)"/></svg><b>已看 ${visited.length} / 12 个数据点</b>`,notes[k][i]);
  }
  scenes.index=scene('同一个查询点，三种索引怎样找邻居？','菱形是查询，圆环标出已见的最近点。用二维欧氏距离说明访问路径，计数不含簇中心和建图成本。项目实际用余弦相似度。',
    ['读入 12 个向量','从哪里开始找','跨区还是逐点查','进入局部范围','更新最近点','核对答案与代价'],i=>[0,1,2].map(k=>mapFrame(i,k)).join(''),
    'HNSW 在上层跳到附近，再沿下层的边找邻居。IVF-Flat 先选最近的簇中心，再扫描选中簇内的原始向量。两种方法都可能漏掉最近点，访问数不代表实测速度。IVF-PQ 还会分段压缩向量，节省内存的同时引入量化误差。');
  scenes.recall=scene('分数高一次，还是两路都靠前？','固定候选 A、B、C、D。左侧按项目默认权重融合，右侧按 RRF 排名融合。分数为模拟归一化输入。',
    ['先看词项分','再看向量分','合并两路贡献','按合并结果降序'],i=>{
      const data=[['A',1,.12],['B',.64,.68],['C',.37,1],['D',.43,.56]];
      const place=(n,j)=>1+data.filter(r=>r[j]>n).length;
      return [false,true].map(rrf=>{
        const all=data.map(([key,x,y])=>{
          const a=place(x,1),b=place(y,2);
          const score=rrf?1/(60+a)+1/(60+b):.45*x+.55*y;
          return [key,i===0?(rrf?'词项第 '+a:x.toFixed(2)):i===1?(rrf?`第 ${a} / 第 ${b}`:`${x.toFixed(2)} / ${y.toFixed(2)}`):score.toFixed(rrf?5:3),100*(i===0?(rrf?1/a:x):i===1?(rrf?1/b:y):score*(rrf?30:1)),score];
        });
        if(i===3)all.sort((a,b)=>b[3]-a[3]);
        return stat(rrf?'RRF · 按名次':'加权和 · 按分数',ranks(all),rrf?'取 1 / (60 + 词项名次) 与 1 / (60 + 向量名次) 之和。':'0.45 × 词项分 + 0.55 × 向量分。');
      }).join('');
    },'本例 C 的向量高分让它在加权下领先，B 两路都排第二，靠稳定名次赢得 RRF。要用自己的题集判断哪种更合适。');
  scenes.rerank=scene('把候选一起排，还是分别打分？','同一个问题要找 Google TV 的操作。A 是其他版本，B 是目标版本，C 是通用说明。为便于对比，示例 TopK 取 2，模型输出是预设值。',
    ['初排给出 A、B、C','准备模型输入','读取排序信号','调整候选位置','保留前两条'],i=>{
      const list=[['A','其他版本',.12],['B','目标版本',.94],['C','通用说明',.55]];
      return [true,false].map(whole=>{
        const rows=list.slice();
        if(i>2)rows.sort((x,y)=>y[2]-x[2]);
        const board=ranks(rows.slice(0,i===4?2:3).map(([a,b,c])=>[a,i<1?b:i===1?(whole?'组内编号 '+(a.charCodeAt(0)-65):'问题 × '+a):whole?'原编号 '+(a.charCodeAt(0)-65):c.toFixed(2),!whole&&i>1?100*c:0]));
        return stat(whole?'当前 · LLM Listwise':'备选 · Cross-Encoder',board,(whole?
          ['候选多于 K，触发整组排序。','一个提示包含问题及三段编号文本。','假设模型输出 [1, 2, 0]。','按零基编号映射，并排除越界与重复项。','选 B、C。无有效编号时回退混合分。']:
          ['使用相同候选。','构造三个问题与片段对，可批量推理。','分别得到相关性分数。','按分数从高到低排序。','同样选 B、C，代价要实测。'])[i]);
      }).join('');
    },'Listwise 描述候选如何共同参与排序，Cross-Encoder 描述成对输入如何编码。这里比较两种具体用法，批量打分不等于逐条网络调用。');
  scenes.context=flow('小块检索后，要不要拿回整节？','用户问某一版本的操作步骤。示例把条件、步骤和风险分成同一父节下的三个片段。',['开始检索','命中步骤','决定回填范围','组装模型输入'],[
    ['直接返回命中块',['检索子块','命中 C2','交给模型'],[0,1,1,2],['查找与问题最接近的子块。','只有操作步骤相关度最高。','不再扩大范围。','输入短，可能漏掉前提。']],
    ['按父块回填',['检索子块','命中 C2','回查父节','交给模型'],[0,1,2,3],['同一批子块。','同样命中 C2。','按父 ID 找到 C1 至 C3。','带回前提和风险，增加输入成本。']]
  ],'父块边界应先按适用范围确定。多个命中指向同一父块时只回填一次。');
  scenes.eval=scene('召回率相同，证据顺序就一样好吗？','两份结果只有两条相关证据，条件相关度为 1，核心步骤为 2，噪声为 0。按位置累积得分。',['标注三条证据','查看第一名','查看前两名','查看前三名'],i=>{
    const gain=(r,j)=>(2**r-1)/Math.log2(j+2);
    return [[2,1,0],[0,1,2]].map((a,n)=>{
      const dcg=a.slice(0,i).reduce((s,r,j)=>s+gain(r,j),0),ideal=[2,1,0].slice(0,i).reduce((s,r,j)=>s+gain(r,j),0);
      return stat(n?'结果 B · 核心证据靠后':'结果 A · 核心证据靠前',tiles(a.map(x=>['噪声','条件','步骤'][x]),a.flatMap((x,j)=>j<i?[j]:[])),i?`Recall@${i} = ${a.slice(0,i).filter(Boolean).length}/2　nDCG@${i} = ${(dcg/ideal).toFixed(3)}`:'高亮表示已经看到的前 K 条。');
    }).join('');
  },'Recall 统计找齐了多少。这里的 nDCG 对第 j 名给 (2^相关度 − 1) / log₂(j + 1) 的贡献，再除以理想排序的累计值，越靠前越重要。');
  scenes.route=flow('一个复合问题，该派谁来处理？','输入是“登录闪退，还重复扣款”。假设两个领域均达标。比较固定分发、动态协调和工具反馈循环。',['识别目标','第一次执行','读到新信息','处理第二件事','结束条件'],[
    ['当前 · Router',['分类','技术 + 账务','汇总','校验'],[0,1,2,2,3],['领域评分决定分支。','两个分支一起启动。','收集分支结果。','两件事都应出现在汇总中。','回答交给复核器。']],
    ['Supervisor',['协调者','技术','账务','完成'],[0,1,0,2,3],['协调者根据状态分配任务。','先派技术领域。','协调者检查还有哪些未完成。','再指派账务领域。','检查目标与步数上限。']],
    ['ReAct 循环',['判断','工具调用','观察','结束'],[0,1,2,1,3],['确定需要哪些信息。','调用故障查询。','收到结果，判断还缺账务依据。','按需再查账务。','依据充分后结束。']]
  ],'Router 适合已知分工。Supervisor 决定谁接下一步，ReAct 让执行者根据观察选动作，两者可以组合。Plan-and-Execute 则先列出计划再执行。');
  scenes.parallel=scene('两项独立任务，为什么并行仍会超时？','技术需要 300 ms，账务需要 700 ms。两路共享 800 ms 预算，示例不计调度开销。',['提交任务','300 ms','600 ms','700 ms','800 ms · 截止'],i=>{
    const time=[0,300,600,700,800][i];
    return [300,0].map(start=>{
      const a=Math.min(300,time),b=Math.min(700,Math.max(0,time-start));
      return stat(start?'串行 · 账务等技术完成':'并行 · 假设两线程可用',bar('技术',a,800,a+' ms')+bar('账务',b,800,b+' ms',start),
        b===700?'两条分支均已完成。':i===4?'账务还差 200 ms，返回局部结果。':`剩余预算 ${800-time} ms。`);
    }).join('');
  },'并行分支仍需等待线程。若队列已满，任务甚至没有执行机会。两次独立的 800 ms 等待与一个共享截止时间也不同。');
  scenes.scope=flow('跨会话取回的订单，能填入当前问题吗？','同一用户在会话甲问过 A001，在新会话乙只说“它到哪了”。',['甲提供订单号','写入历史','乙发起追问','组装当前事实'],[
    ['仅按用户混用 · 反例',['甲 · A001','用户历史','乙 · 追问','沿用 A001'],[0,1,2,3],['识别 A001。','记录最近一笔。','缺少当前订单号。','误把旧订单当作本轮目标。']],
    ['当前 · 按会话取事实',['甲 · A001','甲的上下文','乙 · 追问','目标待确认'],[0,1,2,3],['同一笔订单。','近期消息与摘要按会话分开。','乙没有可补全的实体。','不引入甲的订单，建议追问。']]
  ],'画像或情节召回只说明能取到数据。哪些能放入提示词，需要按用途和会话边界决定。');
  scenes.compress=scene('摘要在生成时，另一条消息进来了','用 6 条消息、保留最近 2 条缩小演示。实际项目默认达到 15 条尝试压缩，保留最近 5 条。',['拍快照','总结 1～4','新消息 7 到达','检查快照','提交或放弃'],i=>{
    return [false,true].map(guard=>{
      const list=i<2?[1,2,3,4,5,6]:!guard&&i===4?[6,7]:[1,2,3,4,5,6,7];
      return stat(guard?'当前 · 先比较再裁剪':'直接裁剪 · 反例',tiles(list.map(String),i===1?[0,1,2,3]:i>=2?[list.length-1]:[]),
        i<3?['从左到右由旧到新。','模型在 Redis 外生成摘要。','旧快照里没有消息 7。'][i]:guard?(i===3?'长度 7 ≠ 6，检测到并发变化。':'拒绝提交，七条原文仍在。'):(i===3?'未校验，仍按保留两条执行。':'只剩 6、7。消息 5 既没总结也不在列表。'));
    }).join('');
  },'只检查长度也可能漏掉同长度替换，所以项目还逐条比较快照内容。');
  const visits=['A','A','A','B','C','D','A'];
  function policy(name,n){
    const live=new Map();let hits=0,last='';
    for(const [time,key] of visits.slice(0,n).entries()){
      const old=live.get(key);
      if(old){hits++;last=`${key} 命中`;}
      else{
        last=`${key} 未命中`;
        if(live.size===3){
          const [drop]=[...live].sort(([,a],[,b])=>(name==='LFU'?a.freq-b.freq:0)||a.time-b.time)[0];
          live.delete(drop); last+=`，淘汰 ${drop}`;
        }
      }
      live.set(key,{time,freq:(old?.freq||0)+1});
    }
    const ordered=[...live].sort(([,a],[,b])=>b.time-a.time);
    const body=`<div class="slots">${ordered.map(([key,x])=>`<b data-key="${key}" class="${key===visits[n-1]?'hot':''}">${key}<small>${x.freq} 次</small></b>`).join('')}${'<b>空</b>'.repeat(3-ordered.length)}</div>`;
    return stat(name==='LRU'?'当前策略 · LRU':'对比 · LFU',body,`${last||'缓存初始为空'} · 累计命中 ${hits} 次`);
  }
  scenes.local=scene('最近用过和最常用，谁会留下来？','缓存容量缩为 3，不计过期。左侧为最近访问，LFU 同频时淘汰更久未用的键。访问顺序 A → A → A → B → C → D → A。',['准备空缓存',...visits.map((x,i)=>`第 ${i+1} 次访问 · ${x}`)],i=>policy('LRU',i)+policy('LFU',i),
    '插入 D 时，LRU 淘汰最久没用的 A，LFU 淘汰低频且更旧的 B。W-TinyLFU 还用小窗口接收新项，再以近期频率估计决定是否进入主缓存。');
  scenes.shop=flow('同一份商铺详情过期，读请求要等多久？','旧详情 V1，数据库已变为 V2。只比较缓存过期，不模拟主动删除。',['过期前','读请求到达','重建尚未完成','重建完成','下一次查询'],[
    ['物理过期 + 同步回源',['缓存 V1','键已消失','等数据库','返回 V2'],[0,1,2,3,3],['直接读 V1。','TTL 到期无法复用。','请求等待数据库。','写入并返回新值。','后续读到 V2。']],
    ['当前 · 逻辑过期',['缓存 V1','返回 V1','后台重建','缓存 V2'],[0,1,2,3,3],['直接读 V1。','判断时间已过，本次先读旧值。','后台拿锁并复查。','更新完成，不改变已返回的响应。','新请求读到 V2。']]
  ],'逻辑过期用短时陈旧换取更快响应。对扣减库存等写决策不能直接依赖旧缓存。');
  const arrivals=[900,950,1010,1080,1510,2040];
  function admit(type,n){
    const accepted=[];let tokens=2,last=0,next=0;
    const result=arrivals.slice(0,n).map(t=>{
      tokens=Math.min(2,tokens+(t-last)/500); last=t;
      const keep=type===0?accepted.filter(x=>Math.floor(x/1000)===Math.floor(t/1000)).length<2:
        type===1?accepted.filter(x=>x>t-1000).length<2:type===2?tokens>=1:true;
      if(!keep)return '拒';
      accepted.push(t);tokens--;
      if(type!==3)return '放';
      const out=Math.max(t,next);next=out+500;
      return out===t?'发':`等${out-t}`;
    });
    return stat(['固定窗口','精确滑动窗口','令牌桶','排队式漏桶'][type],
      tiles([...result,...arrivals.slice(n).map(()=>'·')],n?[n-1]:[]),
      ['每整秒重置，最多放 2 次。','回看最近 1000 ms，最多放 2 次。','桶容量 2，连续补充 2 个令牌 / 秒。','假设队列足够，每 500 ms 发一项。等候时间单位为 ms。'][type]);
  }
  scenes.capacity=scene('卡在整秒边界的一波请求，谁能通过？','请求依次在 900、950、1010、1080、1510、2040 ms 到达。每格对应一次到达。四种都是入口候选方案，项目当前是执行池隔离。',['起点 · 令牌已满',...arrivals.map(t=>`${t} ms · 新请求`)],i=>[0,1,2,3].map(t=>admit(t,i)).join(''),
    '固定窗口可能在交界处放行四次。滑窗按最近一秒判断，令牌桶看余额，排队式漏桶把突发转换为等待。实际队列也应设上限。');
  scenes.breaker=scene('间歇性出错，连续失败和窗口比例有何区别？','同一段故障序列。左侧连续失败 5 次打开，右侧满 5 次后失败率达到 60% 即打开。只比较首次触发。',['初始关闭','失败','失败','成功','失败','失败','下一次请求'],i=>[false,true].map(windowed=>{
    const seq=['败','败','成','败','败',windowed?'拦':'败'];
    const n=[0,1,2,0,1,2,3][i],failures=[0,1,2,2,3,4,4][i];
    return stat(windowed?'备选 · 最近 5 次':'当前 · 连续失败',tiles(seq.map((x,j)=>j<i?x:'·'),i?[i-1]:[]),
      windowed?i>=5?'OPEN · 4 / 5 失败，下一次被拦截':`CLOSED · 样本 ${i}/5，已失败 ${failures} 次`:`CLOSED · 连续失败 ${n} / 5 次`);
  }).join(''),'成功会清零连续计数。窗口保留最近一段时间的失败，也要设最小样本量，避免少量请求误触发。');
  scenes.metrics=scene('同一批延迟，怎么算出两个 P95？','构造 20 个响应，18 个为 100 ms，最后两个为 620、900 ms。另用 200、500、1000 ms 三个累计桶模拟经典直方图。',['18 个快响应','加入 620 ms','加入 900 ms','取第 19 个样本','桶内线性插值'],i=>{
    const n=18+Math.min(i,2);
    return stat('批次排序 · 最近秩',`<div class="samples">${Array.from({length:20},(_,j)=>`<i style="height:${j===18?62:j===19?90:10}%;opacity:${j<n?1:.15}" class="${j===18&&i>=3?'target':''}"></i>`).join('')}</div>`,
      i<3?`已收到 ${n} 个样本。`:'⌈20 × 0.95⌉ = 19，真实样本为 620 ms。')+
      stat('累计桶 · 估算分位数',bar('≤ 200',18,20,18)+bar('≤ 500',18,20,18)+bar('≤ 1000',n,20,n),
      i<3?'横条是累计个数，不能直接相加。':i===3?'目标落在 (500, 1000] 的两个样本之间。':'500 + (19 − 18) / 2 × 500 = 750 ms。');
  },'估算值取决于桶边界。这里刻意使用同一批样本，真实看板还受滚动窗口影响。项目历史演练数据见「源码与练习」。');
  scenes.trace=scene('并行分支是相加，还是看最长路径？','同一条链路先查资料 100 ms，再并行处理技术 300 ms 和账务 500 ms，最后复核 100 ms。',['开始查资料','并行分发','技术完成','账务完成','复核完成'],i=>{
    const time=[0,100,400,600,700][i];
    const spans=[['检索',0,100],['技术',100,300],['账务',100,500],['复核',600,100]];
    const actual=spans.map(([name,start,d])=>[name,start,Math.min(d,Math.max(0,time-start))]);
    const sum=actual.reduce((s,a)=>s+a[2],0);
    return stat('仅把阶段耗时相加',bar('累加',sum,1000,sum+' ms')+bar('实际',time,1000,time+' ms'),`重复计算了 ${sum-time} ms 的重叠区间。`)+
      stat('按 Span 开始时间排列',actual.map(([a,b,c])=>bar(a,c,700,c+' ms',b)).join(''),'关键路径经过检索、账务和复核。');
  },'Trace 的价值在于还原父子关系与时间重叠。项目已有本地请求轨迹，图中完整 Span 时间线是补充观测方案。');
  scenes.reserve=scene('两个人抢最后一张券，谁能成功？','对照错误的先读后写与两种可用控制方式。设 A 先到，B 紧随其后。数据库方案还需业务唯一键兜底。',['初始库存为 1','A 发起请求','B 也到达','完成扣减','核对结果'],i=>{
    const names=['拆开读写 · 反例','当前 · Redis Lua','数据库条件更新'];
    const states=[
      [['待处理','读取 1','已读 1','写回 0','错误放行'],['待处理','待处理','读取 1','写回 0','错误放行']],
      [['待处理','脚本开始','写事件并扣减','受理','已受理'],['待处理','待处理','等待脚本','读到 0','库存不足']],
      [['待处理','锁定并扣减','待提交','提交成功','已扣减'],['待处理','待处理','等待行锁','条件不成立','影响 0 行']]];
    return names.map((name,k)=>stat(name,`<div class="duo">${states[k].map((values,j)=>`<div class="${i>j?'hot':''}"><b>${j?'B':'A'}</b><span>${values[i]}</span></div>`).join('')}</div>`,
      i<4?['两次读写间有竞争窗口。','其他请求不能插入脚本内部。','UPDATE 限定 stock > 0。'][k]:['库存显示 0，却放行了两人。','只有 A 受理，尚待落库。','只有 A 更新成功。'][k])).join('');
  },'先读再写即使库存数字没变成负数，也可能多发一份资格。Lua 只覆盖 Redis 内的原子步骤，数据库仍要复查。');
  scenes.receipt=scene('同一笔订单，两个响应完成点','假设前置校验与预扣共 10 ms，异步队列等待 200 ms，最终写入再花 30 ms。同步方案省去消息等待。',['开始','10 ms','40 ms','210 ms','240 ms'],i=>{
    const t=[0,10,40,210,240][i];
    return [[10,240],[40,40]].map(([response,commit],n)=>stat(n?'对照 · 同步提交':'当前 · 先受理后落库',
      bar('接口',Math.min(t,response),240,Math.min(t,response)+' ms')+bar('完成',Math.min(t,commit),240,Math.min(t,commit)+' ms'),
      t>=commit?'数据库已提交。':t>=response?'用户拿到订单号，尚未完成落库。':'请求仍在处理。')).join('');
  },'快速受理和更早完成是两个目标。对比时同时看吞吐、完成 P95、未完成数和用户能否查到最终结果。');
  scenes.outbox=flow('扣了库存，进程在消息发送前退出','假设 Redis 预扣数据仍在，故障点发生在第一次发送之前。对比直接双写与当前的 Redis Outbox。',['开始请求','预扣库存','进程退出','应用恢复','检查消费者'],[
    ['直接双写 · 反例',['预扣','待调用发送','重启','缺少事件'],[0,1,1,2,3],['准备扣减。','发送意图只在进程内。','消息尚未发出。','没有待发记录可扫描。','库存变少，订单消息缺失。']],
    ['当前 · Redis Outbox',['Lua 预扣','保存待发','发布重试','消费落库'],[0,1,1,2,3],['预扣与留事件同一次脚本。','脚本已完成，待发记录可见。','Redis 仍有待发事件。','发布器扫描，确认后删除。','消费侧按订单号幂等落库。']]
  ],'若故障点换成确认后、删除前，重试可能造成重复。数据库 Outbox 把事件和业务更新放在同一个数据库事务，原子边界不同。');
  scenes.replay=flow('第二个业务步骤失败，怎样收尾？','同一故障，三种语义。假设已确定下游业务拒绝。项目按重试与核对处理，另外两列是可选的跨服务协议。',['开始订单','占用一份库存','下游明确拒绝','处理失败','检查遗留状态'],[
    ['当前 · 重试与核对',['预扣并留事件','投递','消费异常','待核对'],[0,1,2,2,3],['Redis 预扣。','事件交给 Kafka。','订单事务失败。','固定退避继续重试。','长期失败可能阻塞，需要核对。']],
    ['TCC · 预留资源',['Try','等待决议','Cancel','解除冻结'],[0,1,1,2,3],['Try 检查与冻结。','暂不完成最终扣减。','无法进入 Confirm。','协调者发起取消。','释放预留，取消接口要幂等。']],
    ['Saga · 业务补偿',['提交本地事务','下一步','反向补偿','核对结果'],[0,1,1,2,3],['第一步已提交。','开始下游事务。','后续步骤失败。','执行语义相反的业务动作。','补偿也可能失败，要能重试。']]
  ],'TCC 成功时 Confirm，失败时 Cancel。Saga 的补偿是新业务操作。若只有确认超时而结果未知，先查明状态，不能直接补库存。');
  window.PracticeScenes=scenes;
})();
