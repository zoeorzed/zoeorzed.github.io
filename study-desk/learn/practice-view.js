'use strict';
// 两个入口共用对照表、流程图、实验控件和续学逻辑。
window.showPractice = function({topics, refs, heading, buildLabs, more, describe}){

  const from=new URLSearchParams(location.search).get('from');
  const directory=['nexus','yajian'].includes(from)?'practice.html#'+from:'practice.html';
  document.querySelector('.homebar a[href="practice.html"]').href=directory;
  const firstFromProject = topics.findIndex(t => (t.owner || 'nexus') === from);
  const steps = document.querySelector('#steps');
  const lesson = document.querySelector('#lesson');
  const number = n => String(n+1).padStart(2,'0');
  const mark = {'有':'✓','部分':'◐','无':'×','待测':'?'};
  const label = {'有':'已实现','部分':'部分支持','无':'未实现','待测':'待验证'};
  const link = t => `#${t.id}`;

  function diagram(t) {
    return t.lanes.map((nodes,i)=>`<div class="lane ${i?'alt':''}">
      <strong>${t.labels[i]}</strong>${nodes.map(([title,detail])=>`<div class="node"><b>${title}</b><small>${detail}</small></div>`).join('')}</div>`).join('');
  }
  function row([name,state,now,ref,next]){
    return `<tr><th scope="row">${name}<small data-state="${state}"><span aria-hidden="true">${mark[state]}</span> ${label[state]}</small></th>
      <td data-label="当前项目">${now}</td><td data-label="工业实践">${ref}</td><td data-label="优化建议">${next}</td></tr>`;
  }
  const options = (name,items) => `<div role="group" aria-label="${name}" class="choices">${items.map((s,i)=>`<button type="button" value="${i}" aria-pressed="${!i}">${s}</button>`).join('')}</div>`;
  const slider = (name,min,max,value) => `<label>${name} <input type="range" min="${min}" max="${max}" value="${value}"><output></output></label>`;
  const group = (items,active) => `<div class="strips">${items.map((s,i)=>`<span class="${active.includes(i)?'lit':''}">${s}</span>`).join('')}</div>`;
  const labs = buildLabs({options,slider,group});
  function activateLab(id){
    const lab = labs[id];
    const el = lesson.querySelector('.lab');
    el.innerHTML=`<div class="controls"><h3>${lab.title}</h3>${lab.controls}</div><div class="demo" aria-live="polite"></div>`;
    const draw = v => { el.querySelector('.demo').innerHTML=lab.draw(v); };
    const input = el.querySelector('input');
    if(input){
      const update=()=>{
        el.querySelector('output').textContent=input.value+(id==='recall'?'%':'');
        draw(Number(input.value));
      };
      input.addEventListener('input',update);
      update();
    } else {
      const buttons=el.querySelectorAll('button');
      buttons.forEach(b=>b.addEventListener('click',()=>{
        buttons.forEach(other=>other.setAttribute('aria-pressed',String(b===other)));
        draw(Number(b.value));
      }));
      draw(0);
    }
  }
  // 用同一棵树说明两种关系：按文件格式分流、按父块收拢子证据。
  function tree(title,root,branches,result){
    return `<details class="tree"><summary>${title}</summary>
      <div class="trunk">${root}</div>
      <div class="fork">${branches.map(([label,...nodes])=>`<div class="branch"><b>${label}</b>
        ${nodes.map(node=>`<span>${node}</span>`).join('')}</div>`).join('')}</div>
      <div class="trunk">${result}</div></details>`;
  }
  let dispose=null,first=true;
  const modes=document.createElement('nav');
  modes.className='view-switch';
  modes.setAttribute('aria-label','专题视图');
  steps.before(modes);
  function render(){
    dispose?.();dispose=null;
    const progress=window.DeskProgress?.initial||{};
    const resume=first&&new URLSearchParams(location.search).get('resume')==='1';
    const anchor=location.hash.slice(1)||(resume&&progress.topic)||topics[0].id;
    const part=anchor.replace(/^(demo|select)-/,'');
    const i=Math.max(0,topics.findIndex(t=>t.id===part)),t=topics[i];
    const mode=anchor.startsWith('demo-')?'demo':anchor.startsWith('select-')?'select':'practice';
    const prefix=mode==='practice'?'':mode+'-';
    const modeNames={select:'技术选型',demo:'原理动画',practice:'源码与练习'};
    const {owner,href}=describe(t);
    modes.innerHTML=Object.entries(modeNames).map(([key,title])=>
      `<a href="#${key==='practice'?'':key+'-'}${t.id}" ${key===mode?'aria-current="page"':''}>${title}</a>`).join('');
    steps.hidden=mode==='select';
    steps.innerHTML=topics.map((x,n)=>`<a href="#${prefix}${x.id}" ${n===i?'aria-current="step"':''}><small>${number(n)}</small>${x.name}</a>`).join('');
    const title=modeNames[mode]+(mode==='select'?'':` · ${t.name}`);
    document.title=`${title} · ${heading} · 学习书桌`;
    const remember=frame=>window.DeskProgress?.remember({topic:t.id,mode,frame,from},`${heading} · ${title}`);
    const start=first&&(resume||new URLSearchParams(location.search).get('continue')==='1')&&progress.topic===t.id?progress.frame:0;
    first=false;
    if(mode==='select'){
      lesson.innerHTML=window.PracticeModes.overview(topics,t,heading,prefix+t.id);
      remember(0);return;
    }
    if(mode==='demo'){
      lesson.innerHTML=window.PracticeModes.motion(t,refs,href,prefix+t.id,i,topics.length,topics[i+1]);
      dispose=window.PracticeModes.player(lesson.querySelector('.movie'),t.id,remember,start);
      return;
    }
    const previous = i === firstFromProject ? null : topics[i-1];
    const next = topics[i+1];
    lesson.innerHTML=`
      <section class="chapter" id="${t.id}">
        <h2 id="question" tabindex="-1">${t.question}</h2><p>${t.lead}</p>
        <figure><figcaption>${t.figure}</figcaption>${diagram(t)}
          <div class="lab"></div>
        </figure>
        ${more(t.id,tree)}
      </section>
      <section class="compare">
        <h2>${t.name}能力对照</h2>
        <table aria-label="${t.name}能力对照">
          <thead><tr><th scope="col">能力</th><th scope="col">当前项目 · ${owner}</th><th scope="col">工业实践参考</th><th scope="col">建议怎么改</th></tr></thead>
          <tbody>${t.rows.map(row).join('')}</tbody>
        </table>
        <div class="verify"><h3>怎么验证</h3><p>${t.check}</p></div>
        ${window.practiceOral(t)}
        <details><summary>面试追问　${t.quiz}</summary><p>${t.answer}</p></details>
      </section>
      <section class="sources">
        <h3>回到实现</h3><p>${t.source}</p>
        <div><a href="${href}">项目源码链路 →</a>
        ${owner==='NexusOps'?'<a href="project-evaluation.html#cases">查看评测样例 →</a>':''}</div>
        <h3>公开资料</h3><div>${t.refs.map(key=>`<a href="${refs[key][1]}" target="_blank" rel="noopener noreferrer">${refs[key][0]} ↗</a>`).join('')}</div>
      </section>
      <nav class="paging" aria-label="相邻环节">
        ${previous?`<a href="${link(previous)}">← ${previous.name}</a>`:`<a href="${directory}">← 专题目录</a>`}
        ${next?`<a href="${link(next)}">下一步 · ${next.name} →</a>`:previous?`<a href="${directory}">专题目录 →</a>`:''}
      </nav>`;
    activateLab(t.id);
    remember(0);
  }
  render();
  window.addEventListener('hashchange',()=>{
    render();
    modes.scrollIntoView({block:'start'});
    lesson.querySelector('h2').focus({preventScroll:true});
  });
};
