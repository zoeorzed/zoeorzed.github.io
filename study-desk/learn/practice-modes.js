(() => {
  'use strict';
  const choices=window.PracticeChoices, scenes=window.PracticeScenes;
  const find=(host,s)=>host.querySelector(s);
  // 每次切换分节先清掉旧的计时器，避免后台播放或覆盖续学进度。
  function player(host,id,remember,start){
    const data=scenes[id],max=data.steps.length-1;
    let cursor=Number.isInteger(start)?Math.min(max,Math.max(0,start)):0,timer=0;
    host.innerHTML=`<div class="player">
      <div class="caption"><strong></strong><span>${data.label||'原理示意 · 非实测'}</span></div>
      <div class="tracks"></div>
      <div class="transport">
        <button type="button" data-do="toggle"></button>
        <button type="button" data-do="prev">上一步</button>
        <input type="range" min="0" max="${max}" step="1" aria-label="动画进度">
        <output></output>
        <button type="button" data-do="next">下一步</button>
        <button type="button" data-do="reset">重置</button>
        <select aria-label="播放速度"><option value="3600">0.5×</option><option value="1800" selected>1×</option><option value="900">2×</option></select>
      </div>
    </div>
    <div class="takeaway"><h3>观察重点</h3><p>${data.lesson}</p></div>`;
    const grid=find(host,'.tracks'),slider=find(host,'input'),speed=find(host,'select');
    const button=name=>find(host,`[data-do="${name}"]`);
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    function controls(){
      button('prev').disabled=cursor===0;
      button('next').disabled=cursor===max;
      button('toggle').textContent=timer?'Ⅱ 暂停':cursor===max?'↻ 重播':'▶ 播放';
      slider.value=cursor;
      slider.setAttribute('aria-valuetext',`${cursor+1} / ${max+1} · ${data.steps[cursor]}`);
      find(host,'output').textContent=`${cursor+1} / ${max+1}`;
    }
    function stop(){
      clearInterval(timer);timer=0;controls();
    }
    function draw(n,animate=true){
      cursor=n;
      if(n===max)stop();
      const widths=Array.from(grid.children,card=>Array.from(card.querySelectorAll('.run i'),bar=>bar.getBoundingClientRect().width));
      const old=Array.from(grid.children,card=>new Map(Array.from(card.querySelectorAll('[data-key]'),e=>[e.dataset.key,e.getBoundingClientRect()])));
      find(host,'.caption strong').textContent=`第 ${cursor+1} 步　${data.steps[cursor]}`;
      grid.innerHTML=data.draw(cursor);
      grid.dataset.count=grid.childElementCount;
      if(animate&&!reduce.matches&&grid.animate){
        Array.from(grid.children).forEach((card,k)=>{
          for(const item of card.querySelectorAll('[data-key]')){
            const before=old[k]?.get(item.dataset.key),after=item.getBoundingClientRect();
            const from=before?`translate(${before.left-after.left}px,${before.top-after.top}px)`:'scale(.75)';
            item.animate([{transform:from},{transform:'none'}],{duration:id==='evidence'?740:410,easing:'ease-out'});
          }
          card.querySelectorAll('.run i').forEach((bar,j)=>{
            const width=bar.getBoundingClientRect().width;
            if(width)bar.animate([{transform:'scaleX('+((widths[k]?.[j]||0)/width)+')'},{transform:'scaleX(1)'}],{duration:400,easing:'ease-out'});
          });
          for(const bar of card.querySelectorAll('.scoreboard i,.samples i.target')){
            bar.animate([{opacity:.25},{opacity:1}],{duration:360});
          }
          for(const item of card.querySelectorAll('.hot,svg circle[r="7"],svg line[stroke-width="2.5"]')){
            item.animate([{opacity:.28},{opacity:1}],{duration:470});
          }
        });
      }
      controls();
      remember(cursor);
    }
    function play(){
      if(cursor===max)draw(0);
      timer=setInterval(()=>draw(cursor+1),Number(speed.value));controls();
    }
    button('toggle').onclick=()=>timer?stop():play();
    button('prev').onclick=()=>{stop();draw(Math.max(0,cursor-1));};
    button('next').onclick=()=>{stop();draw(Math.min(max,cursor+1));};
    button('reset').onclick=()=>{stop();draw(0);};
    slider.oninput=()=>{const target=Number(slider.value);stop();draw(target,false);};
    speed.onchange=()=>{if(timer){stop();play();}};
    const pauseHidden=()=>{if(document.hidden)stop();};
    document.addEventListener('visibilitychange',pauseHidden);
    window.addEventListener('pagehide',stop);
    draw(cursor,false);
    return ()=>{stop();document.removeEventListener('visibilitychange',pauseHidden);window.removeEventListener('pagehide',stop);};
  }
  function overview(topics,selected,heading,id){
    // 将入口放在本段演示直接讲解的决策点上。
    const focusRow={chunk:1,index:2,recall:2,compress:1,metrics:1,replay:1};
    const groups=selected.id==='shop'?[selected,...topics.filter(t=>t!==selected)]:topics;
    const entries=groups.map(t=>choices[t.id].map(([item,current,reason,other,when],i)=>`<tr class="${i===0?'group-first':''}">
      <th scope="row"><b>${item}</b>${i===(focusRow[t.id]??0)?`<a href="#demo-${t.id}">▶ ${t.name}</a>`:''}</th>
      <td data-label="当前选型"><strong>${current}</strong><p>${reason}</p></td>
      <td data-label="备选方案">${other}</td>
      <td data-label="切换条件">${when}</td>
    </tr>`).join('') + `<tr class="oral-row"><td colspan="4">${window.practiceOral(t)}</td></tr>`).join('');
    return `<section id="${id}" class="decision-section">
      <div class="choice-head"><h2 tabindex="-1" id="question">${heading}怎么选？</h2>
        <a class="start-demo" href="#demo-${selected.id}">▶ 演示${selected.name}</a>
      </div>
      <p>当前选型来自项目源码。取舍与切换条件是分析建议，点每组的播放入口可对照同一份输入。</p>
      <table class="choice-table" aria-label="${heading}技术选型">
        <thead><tr><th scope="col">决策点</th><th scope="col">当前选型与取舍</th><th scope="col">备选方案</th><th scope="col">什么时候考虑换</th></tr></thead>
        <tbody>${entries}</tbody>
      </table>
      <details class="proof"><summary>源码定位与验证方法</summary>
        ${groups.map(t=>`<div><a href="#${t.id}">${t.name} · 看源码与练习 →</a><p>${t.source}</p><p>${t.check}</p></div>`).join('')}
      </details>
    </section>`;
  }
  function motion(t,refs,href,id,position,total,next){
    const demo=scenes[t.id],links=[...(window.ChoiceSources[t.id]||[]),...t.refs.map(key=>refs[key])];
    return `<section class="decision-section" id="${id}">
      <h2 tabindex="-1" id="question">${demo.title}</h2><p>${demo.intro}</p>
      <div class="movie"></div>${demo.supplement||''}
      <details class="proof"><summary>选型理由与验证方法</summary>
        ${choices[t.id].map(([item,current,reason,other,when])=>`<div><h3>${item} · ${current}</h3><p>${reason}</p><p>可对照 ${other}。${when}</p></div>`).join('')}
        <div><h3>怎么验证</h3><p>${t.check}</p></div>
      </details>
      ${window.practiceOral(t)}
      <details class="proof"><summary>面试追问　${t.quiz}</summary><p>${t.answer}</p></details>
      <section class="sources"><h3>源码与资料</h3><p>${t.source}</p><div><a href="${href}">项目源码链路 →</a>
        ${links.map(([name,url])=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ↗</a>`).join('')}</div>
      </section>
      <nav class="paging" aria-label="演示导航"><a href="#${t.id}">对应练习 →</a>
      ${position+1<total?`<a href="#demo-${next.id}">下一段 · ${next.name} →</a>`:`<a href="#select-${t.id}">回看选型表 ↑</a>`}</nav>
    </section>`;
  }
  window.PracticeModes={overview,motion,player};
})();
