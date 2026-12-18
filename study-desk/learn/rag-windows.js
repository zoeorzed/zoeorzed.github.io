(() => {
  'use strict';
  // Persisted measurements only. A window is [offset, offset + size), displayed as 1-based inclusive.
  const cases = [
  {
    "id": 11,
    "query": "Space One Pro 插线听音乐，边充电边有杂音怎么办？",
    "term": "电噪声",
    "pos": 329,
    "n": 361,
    "offset": 94,
    "note": "固定 256 读不到第 330–332 字符的「电噪声」。动态窗口把起点后移 94 个字符，读取第 95–350 字符，完整覆盖了标注。"
  },
  {
    "id": 14,
    "query": "Google TV 上 U 盘是 exFAT，选什么播放器？",
    "term": "MX Player",
    "pos": 357,
    "n": 486,
    "offset": 130,
    "note": "播放器名称「MX Player」在第 358–366 字符，超出了固定 256 的范围。动态窗口后移 130 个字符，读取第 131–386 字符，能看到完整名称。"
  },
  {
    "id": 12,
    "query": "Space One Pro App 更新总是失败，怎么清理再试？",
    "term": "清理 soundcore 缓存",
    "pos": 408,
    "n": 439,
    "offset": 155,
    "note": "「清理 soundcore 缓存」在长段末尾的第 409–423 字符。动态窗口覆盖第 156–411 字符，右边界截断了这条操作，只留下「清理」和一个空格。"
  },
  {
    "id": 20,
    "query": "蓝牙明明连上了，怎么在手机应用里手动添加这副耳机？",
    "term": "Add Devices",
    "pos": 142,
    "n": 439,
    "offset": 172,
    "note": "中文问句里的「手动添加」与英文菜单「Add Devices」没有词面匹配。后文的「手机应用」等中文词把窗口起点拉到第 173 字符，越过了第 143 字符开始的标注。"
  }
];
  const rows = [
  {
    "visible": 12,
    "fail": 4,
    "tokens": 10690,
    "exposed": 18,
    "covered": 41,
    "complete": 18,
    "llmFirst": 19,
    "llmGain": "0.9815",
    "llmMs": 975,
    "crossFirst": 15,
    "crossGain": "0.9012",
    "crossMs": 414
  },
  {
    "visible": 15,
    "fail": 5,
    "tokens": 13263,
    "exposed": 33,
    "covered": 44,
    "complete": 20,
    "llmFirst": 19,
    "llmGain": "0.9815",
    "llmMs": 697,
    "crossFirst": 16,
    "crossGain": "0.9262",
    "crossMs": 539
  },
  {
    "visible": 20,
    "fail": 5,
    "tokens": 17117,
    "exposed": 53,
    "covered": 47,
    "complete": 20,
    "llmFirst": 18,
    "llmGain": "0.9631",
    "llmMs": 591,
    "crossFirst": 18,
    "crossGain": "0.9565",
    "crossMs": 868
  },
  {
    "visible": 18,
    "fail": 4,
    "tokens": 13603,
    "exposed": 51,
    "covered": 48,
    "complete": 21,
    "llmFirst": 19,
    "llmGain": "0.9815",
    "llmMs": 616,
    "crossFirst": 18,
    "crossGain": "0.9565",
    "crossMs": 613
  }
];
  const modes=['固定 180','固定 256','固定 512','动态 256'];
  const pct=(v,n)=>`${100*v/n}%`;
  function illustration(sample,animationStep){
    const step=animationStep ?? 5;
    const {query,n,term,pos,offset,id}=sample;
    const lengths=[180,256,512,256];
    const bars=lengths.map((size,k)=>{
      const dynamic=k===3;
      const start=dynamic && step>=4?offset:0;
      const end=Math.min(n,start+size);
      const seen=start<=pos && end>=pos+term.length;
      const shown=step>0 && (step>=2||k===1||dynamic);
      return `<div class="ew-row ${dynamic?'ew-current':''} ${shown?'':'ew-muted'}">
        <b>${modes[k]}</b>
        <div class="ew-track">
          <span class="ew-slice" data-key="slice${k}" style="left:${pct(start,n)};width:${pct(end-start,n)}"></span>
          <i style="left:${pct(pos,n)};width:${pct(term.length,n)}"></i>
        </div>
        <span class="ew-range">${start+1}–${end}</span>
        <strong class="${seen?'ew-yes':'ew-no'}">${!shown?'待对比':dynamic&&step<4?'待定位':seen?'✓ 可见':'未覆盖'}</strong>
      </div>`;
    }).join('');
    const notes=[
      '先看原文。橙色竖线标出评测人员标注的证据，算法拿不到这个答案。',
      '给固定窗口和动态窗口同样的 256 字符预算。先把它们放在段首。',
      '固定窗口只改变长度。512 的上限超过段长，整段都能参加排序。',
      '用“充电”“杂音”等查询词扫描全文，未命中的词不计分。按不同词项的覆盖打分，重复出现的型号降低权重。',
      '取高分区间，尽量保留完整命中句，再补前后文。本例起点后移 94 个字符。',
      '重排看见了“电噪声”。如果这条证据入选，生成回答时仍读取完整的 361 字符。'
    ];
    const note=animationStep == null ? sample.note : notes[step];
    return `<div class="ew-board">
      <div class="ew-query"><small>第 ${id} 题</small><b>${query}</b></div>
      <div class="ew-key"><span>原文共 ${n} 字符</span><span><i></i>标注「${term}」从第 ${pos+1} 字符开始</span></div>
      ${bars}
      <div class="ew-note" aria-live="polite">${note}</div>
    </div>`;
  }
  function results() {
    const table=(head,body)=>`<table class="ew-table"><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map((cells,i)=>`<tr ${i===3?'class="ew-default"':''}><th scope="row">${modes[i]}${i===3?' · 默认':''}</th>${cells.map((c,j)=>`<td data-label="${head[j+1]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return `<section class="ew-report">
      <h3>四种证据窗口的实测结果</h3>
      <p>2026-12-18 · 每题固定 5 条候选，轮换四种窗口。两种重排器的前三命中均为 20/20。可见性只看重排输入是否包含标注，排名按返回的完整段判断。</p>
      ${table(['正文窗口','标注可见','LLM 首位','本地首位','LLM 回退','输入 Token'],rows.map(r=>[r.visible+'/20',r.llmFirst+'/20',r.crossFirst+'/20',r.fail+'/20',r.tokens.toLocaleString('en-US')]))}
      <p><b>同样 256 字符</b>　动态窗口让重排器多看到 3 题的标注，本地首位命中多 2 题。相比固定 512，动态方案少用 20.5% 的 LLM 输入 Token。若关键条件跨句或词面不同，保留全文更稳妥。</p>
      <details><summary>排序质量、延迟与回退怎么读？</summary>
        ${table(['正文窗口','LLM nDCG@3','本地 nDCG@3','LLM P95','本地 P95'],rows.map(r=>[r.llmGain,r.crossGain,r.llmMs+' ms',r.crossMs+' ms']))}
        <p>DeepSeek Flash 关闭思考，BGE-reranker-base 用本地 CPU INT8。80 次 HTTP 均成功，18 次有效编号不足 3 条，按融合分回退。表中包含回退，四组都成功重排的 11 题里，首位命中依次为 11、11、10、11。</p>
        <p>nDCG@3 越高，目标通常越靠前。单轮 20 个耗时取第 19 小值作为 P95，仅含选窗与排序。两组运行时间有重叠，不能据此推断线上并发速度。</p>
      </details>
      <details><summary>多条件题 · 24 题的 53 条事实找齐了吗？</summary>
        ${table(['正文窗口','窗口可见','前三覆盖','条件全齐'],rows.map(r=>[r.exposed+'/53',r.covered+'/53',r.complete+'/24']))}
        <p>独立回放 2026-10-29 历史候选，只跑本地 Cross-Encoder。动态比固定 512 多找齐一道 H20，手动梯形校正和 HDMI 输入两个要求同时覆盖。旧候选池和上面的 20 道题不同。</p>
      </details>
      <p class="ew-source">来源 · EchoMindJava / docs/rag-windows.md 和 evaluation/results/2026-12-18-rag-windows-*.json。开发样本只衡量检索组件，不能推导最终回答准确率。</p>
    </section>`;
  }
  const jump=`<div class="ew-links"><a href="#demo-evidence">▶ 播放窗口移动过程</a><a href="#evidence">换一道题验证 →</a><a href="#eval">四种窗口实测 →</a></div>`;
  window.PracticeScenes.evidence={
    title:'同样 256 字符，窗口移到哪里？',
    label:'第 11 题 · 真实位置回放',
    intro:'蓝色是固定前缀，绿色是动态窗口。按播放观察窗口右移，橙色标注的位置始终不变。',
    steps:['定位原文中的证据','对齐两个 256 字符窗口','比较三种固定长度','按问题寻找相关区间','动态窗口向右移动','把入选段交给生成模型'],
    draw:step=>illustration(cases[0],step),
    lesson:'相同的预算可以读到不同的内容。固定 256 止于第 256 字符，动态 256 读取第 95–350 字符，覆盖了第 330 字符开始的关键短语。',
    supplement:`<div class="ew-links"><a href="#evidence">试试窗口漏掉证据的反例 →</a><a href="#eval">查看四种窗口的实测数据 →</a></div>`
  };
  window.RagWindows={results,jump,lab:options=>({
    title:'切换实测样例，对比标注是否完整',
    controls:options('选择问题',['充电杂音','U 盘播放','升级失败','添加设备']),
    draw:i=>illustration(cases[i])
  })};
})();
