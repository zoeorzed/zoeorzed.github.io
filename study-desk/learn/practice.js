(() => {
  'use strict';
  const {chapters,areas,references}=window.PracticeData;
  const params=new URLSearchParams(location.search);
  const project=part=>part.owner||'nexus';
  const names={nexus:'NexusOps',yajian:'雅鉴生活志'};
  const link=(c,p)=> c.id==='rag' ? 'rag-compare.html' : `practice.html?topic=${c.id}#${p.id}`;
  const current=chapters.find(c=>c.id===params.get('topic')&&c.id!=='rag');
  const previous=window.DeskProgress?.initial?.topic;
  const findPart=id=>chapters.flatMap(c=>c.parts.map(p=>({c,p}))).find(x=>x.p.id&&x.p.id===id);
  const jump=findPart(previous);
  if(!current && params.get('resume')==='1' && previous){
    const {mode,from}=window.DeskProgress.initial;
    const target=new URL(jump?link(jump.c,jump.p):'rag-compare.html',location.href);
    target.searchParams.set('continue','1');
    if(['nexus','yajian'].includes(from))target.searchParams.set('from',from);
    target.hash=(['demo','select'].includes(mode)?mode+'-':'')+previous;
    location.replace(target.href);
    return;
  }
  const byId=id=>document.getElementById(id);
  const icons={
    rag:'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M15 15l6 6 M7 8h6 M7 11h4',
    agent:'M9 3h6v5H9z M12 8v4 M5 16v-4h14v4 M2 16h6v5H2z M16 16h6v5h-6z',
    memory:'M3 4h18v13H9l-5 4v-4H3z M7 9h10 M7 12h6',
    cache:'M3 6q9-6 18 0v12q-9 6-18 0z M3 6q9 6 18 0 M3 12q9 6 18 0',
    guard:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 12l3 3 5-6',
    observe:'M2 12h5l3-8 4 16 3-8h5',
    sale:'M13 2L4 14h7l-1 8 10-12h-8z',
    consistency:'M4 9a8 8 0 0 1 14-3l2 3 M20 4v5h-5 M20 15a8 8 0 0 1-14 3l-2-3 M4 20v-5h5 M9 12l2 2 4-4'
  };
  function directory(){
    byId('directory').hidden=false;
    const choices=[...byId('filters').querySelectorAll('button')];
    const select=filter=>{
      for(const button of choices) button.setAttribute('aria-pressed',String(button.value===filter));
      byId('kafka-lab').hidden=filter==='nexus';
      let total=0;
      byId('catalogue').innerHTML=areas.map(([name,hint],i)=>{
        const rows=chapters.filter(c=>c.area===i).map(c=>{
          const parts=c.parts.filter(p=>!filter||project(p)===filter);
          if(!parts.length)return '';
          total++;
          const owners=[...new Set(parts.map(project))];
          const page=c.id==='rag'?'rag-compare.html':'practice.html?topic='+c.id;
          const query=filter?(c.id==='rag'?'?':'&')+'from='+filter:'';
          const href=page+query+'#select-'+(parts[0].id||'chunk');
          const subtitle=parts.length>2 ? parts.map(p=>p.name).join(' → ') : parts.map(p=>p.name).join('　/　');
          return `<a class="chapter-link" href="${href}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[c.id]}"/></svg>
            <div><b>${c.name}</b><small>${subtitle}</small></div>
            <span class="by-project">${owners.map(o=>names[o]).join(' · ')}</span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>`;
        }).join('');
        return rows?`<section class="shelf"><div class="shelf-head"><small>0${i+1}</small><h2>${name}</h2><p>${hint}</p></div><div>${rows}</div></section>`:'';
      }).join('');
      byId('total').textContent=`${total} 个专题`;
    };
    const restore=()=>select(choices.find(b=>b.value===location.hash.slice(1))?.value||'');
    for(const button of choices) button.addEventListener('click',()=>{
      if(button.value!==location.hash.slice(1))location.hash=button.value;
      else restore();
    });
    window.addEventListener('hashchange',restore);
    restore();
  }
  if(!current){directory();return;}
  byId('topic').hidden=false;
  byId('directory-link').hidden=false;
  byId('crumb').textContent=areas[current.area][0]+'　/　项目与工业实践';
  byId('title').textContent=current.name;
  byId('case-text').textContent=current.example;
  const bar=(title,n,max,txt,alert=false)=>`<div class="measure"><b>${title}</b><span><i class="${alert?'warn':''}" style="width:${Math.min(100,n/max*100)}%"></i></span><strong>${txt}</strong></div>`;
  const custom={
    parallel:v=>bar('技术',300,1400,'300 ms')+bar('账务',v,1400,v+' ms',v>800)+bar('共享预算',800,1400,'800 ms')+
      `<p>模拟两路同时启动，无排队。${v>800?'账务超时，保留技术回答并提示账务未完成。':'两路均按时完成，汇总两份结果。'} 预算是本例设定值。</p>`,
    ttl:v=>bar('写入后',v,420,v+' 秒',v>120&&v<=300)+bar('缓存期限',300,420,'300 秒')+
      `<p>假设同一进程，第 120 秒发布新索引。${v<120?'更新尚未发生，命中原始候选。':v<=300?'代次已经切换，旧条目虽未过期，新查询也不会再使用它。':'初始条目已超时。新代次条目的有效期从各自写入时算起。'}</p>`,
    pool:v=>{
      const running=Math.min(v,8),queued=Math.max(0,Math.min(v-8,32)),rejected=v-running-queued;
      return bar('执行',running,8,running+' / 8')+bar('排队',queued,32,queued+' / 32')+bar('被拒绝',rejected,15,rejected+' 项',true)+
        '<p>单批任务演示，假设初始空闲。前 8 项执行，再容纳 32 项等待，更多任务触发拒绝。三条横条分别以各自的最大演示值为满格。</p>';
    },
    latency:v=>bar('收到受理',10,2010,'10 ms')+bar('提交完成',v+10,2010,(10+v)+' ms')+
      `<p>模拟单笔订单，从请求发出开始计时。异步阶段增加 ${v} ms，接口耗时保持不变。这两个时刻的差值包含投递、等待和事务执行。</p>`,
    drill:v=>{
      const [p95,timeout,reject,peak]=[[3.017,0,0,4.28],[6.064,9,9,6.93],[4.110,0,0,4.87]][v];
      return bar('批次 P95',p95,8,p95.toFixed(3)+' 秒')+bar('曲线峰值',peak,8,peak.toFixed(2)+' 秒')+
        `<p>HTTP 200 共 24 / 24　·　超时 ${timeout} 次　·　拒绝 ${reject} 次。${['基线的批次 P95 已略高于 3 秒，不能把它当成达标线。','单线程和短预算同时生效。计数增加，HTTP 仍然全部返回 200。','本批次执行异常归零，但尾延迟仍要排查。'][v]}</p>`;
    }
  };
  function buildLabs({options,slider,group}){
    return Object.fromEntries(current.parts.map(({id,lab})=>{
      if(lab.kind)return [id,{title:lab.title,controls:lab.range?slider(...lab.range):options(lab.title,lab.choices),draw:custom[lab.kind]}];
      const [title,choices,items,states,notes]=lab;
      return [id,{title,controls:options(title,choices),draw:i=>group(items,states[i])+`<p>情境演示 · ${notes[i]}</p>`}];
    }));
  }
  function more(id){
    return id==='metrics'?`<details class="tree"><summary>展开历史 Grafana 看板 · 故障与恢复</summary>
      <p>截图对应滚动窗口。点击可查看原图，响应批次口径见上方切换实验。</p>
      ${['fault','recovery'].map((stage,i)=>`<a class="chart" href="observability/grafana-${stage}.png" target="_blank" rel="noopener">${i?'恢复默认配置':'故障注入'} ↗<img loading="lazy" src="observability/grafana-${stage}.png" alt="${i?'恢复':'故障'}阶段的 Grafana 历史看板"></a>`).join('')}</details>`:'';
  }
  window.showPractice({topics:current.parts,refs:references,heading:current.name,buildLabs,more,
    describe(part){
      const owner=project(part);
      const href=`project-flows.html?project=${owner}&module=${part.module}#technology-modules`;
      byId('flow-link').href=href;
      byId('project-name').textContent=names[owner]+'　·　案例';
      byId('footnote').textContent=names[owner]+' · 2026-12-18 源码与评测核对　/　演示不修改项目或业务数据';
      return {owner:names[owner],href};
    }
  });
})();
