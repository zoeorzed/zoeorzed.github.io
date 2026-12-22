(() => {
  'use strict';
  const {config,start,tick,capacity,scenarios}=window.KafkaLab;
  const $=id=>document.getElementById(id);
  const set=(id,value)=>$(id).textContent=value;
  const num=x=>x.toLocaleString('en-US');
  const sign=x=>(x>0?'+':'')+num(x);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fields=[
    ['rate','受理速率',0,1500,10,'笔/秒'],
    ['publish','发布上限',0,1500,10,'笔/秒'],
    ['speed','每线程消费上限',10,500,10,'笔/秒'],
    ['ms','单笔落库耗时',1,50,1,'ms'],
    ['workers','消费线程数',1,8,1,'个'],
    ['parts','分区数 · 改动重开',1,6,1,'个']
  ];
  let scenario,c,s,history,mark,running=false,timer;
  let queueScale, laneScale;
  const tracks=[...document.querySelectorAll('.track')];
  function play(value){
    clearInterval(timer);
    running=value;
    $('flow').classList.toggle('running',value);
    set('toggle',value?'暂停':'播放');
    if(value) timer=setInterval(()=>advance(1),1000);
  }
  function advance(n){
    for(let i=0;i<n;i++){
      s=tick(c,s);
      history.push([s.out,s.lag]);
      if(history.length>61) history.shift();
    }
    render();
    if((c.burst ? s.time>=30 : c.rate===0) && !s.out && !s.lag) play(false);
  }
  function save(){
    window.DeskProgress?.remember({scenario},'实验场景 · '+scenarios[scenario][0]);
  }
  function begin(){
    s=start(c);
    queueScale=laneScale=500;
    history=[[0,0]];
    mark=null;
    $('lanes').innerHTML=s.queues.map((_,i)=>`<div><span>P${i}</span><div class="meter"><i></i></div><b></b></div>`).join('');
    set('response','');
    sync();
    render();
  }
  function select(i,preview=true){
    play(false);
    scenario=i;
    c=config(i);
    [...$('presets').children].forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
    set('task',scenarios[i][2]);
    begin();
    if(preview){
      advance(5);
      play(!reduced.matches);
    }
    save();
  }
  function sync(){
    for(const [key,,min,max,,unit] of fields){
      const value=key==='rate' && c.burst ? (s.time<30?1110:0) : c[key];
      $(key).value=value;
      $(key).style.setProperty('--fill',100*(value-min)/(max-min)+'%');
      set(key+'Value',key==='rate'&&c.burst ? (s.time<30?'突发 · 30 s':'已停流') : num(value)+' '+unit);
    }
    $('blocked').checked=c.blocked;
    const workers=Math.min(c.parts,c.workers), active=workers-Number(c.blocked);
    set('capacity','理论消费上限　'+active+' × '+capacity(c)+' = '+num(active*capacity(c))+' 笔/秒。'+
      (c.workers>c.parts?(c.workers-c.parts)+' 个线程分不到分区。':c.blocked?'阻塞的线程无法处理分配给它的消息。':'按各线程满载估算。'));
    set('parallel',workers+' 个线程分到分区 · '+active+' 个可工作');
  }
  function graph(){
    const max=Math.max(1000,Math.ceil(Math.max(...history.flat())/500)*500);
    const width=Math.max(10,history.length-1);
    const left=s.time-history.length+1;
    set('scale',num(max));set('left',left+' s');set('right',left+width+' s');
    for(const [k,id] of ['outPath','lagPath'].entries()){
      $(id).setAttribute('d',history.map((v,i)=>(i?'L':'M')+(600*i/width)+' '+(111-v[k]*110/max)).join(' '));
    }
    const visible=mark!=null && mark>=left;
    $('marker').setAttribute('d',visible?'M'+600*(mark-left)/width+' 0V112':'');
    set('event',visible?mark+' s 调整':'');
  }
  function diagnose(){
    const summary='待发 '+sign(s.outDelta)+'，lag '+sign(s.lagDelta)+'。';
    if(!s.time) return ['开始实验','点播放，或每次走 1 秒，观察受理、投递和落库之间的差额。'];
    if(!s.out&&!s.lag) return [s.incoming?'本秒已全部处理':'在途订单已排空',
      '模型中累计受理与落库相等。实际排障还要查重复、漏单和预扣库存。'];
    if(s.outDelta>0 && s.lagDelta>0) return ['发布和消费都跟不上',summary+'先控制入口，再检查发送确认和数据库提交。只加快投递会把更多压力转到 Kafka。'];
    if(s.outDelta>0) return ['订单在 Redis 等待发布',summary+'受理量超过发布能力。先查发件箱最老记录和 Broker 确认耗时，增加消费线程无法加快投递。'];
    if(c.blocked && s.queues[0]) return ['P0 所在线程被阻塞',summary+'按分区和 offset 查连续失败记录，核对订单与预扣。勾选框可模拟故障修复后恢复处理。'];
    if(s.lagDelta>0) return ['Kafka 的待处理量上升',summary+(s.outDelta<0?'Redis 正在释放旧订单，消息可能只换了排队位置。':'')+
      (capacity(c)<c.speed?'先查事务、慢 SQL 和锁等待。试着降低落库耗时。':'检查线程处理速度与分区分配，再决定是否扩容。')];
    if(s.change<0) return ['正在消化旧订单',summary+'本秒落库比新受理多 '+num(-s.change)+' 笔。等两条线都回到零，再做对账。'];
    return ['旧积压仍在',summary+'流入和流出相等时，旧订单总量降不下来。检查卡住的环节，或暂停受理给它留出余量。'];
  }
  function render(){
    if(c.burst) sync();
    set('clock','T + '+s.time+' s');
    for(const key of ['accepted','out','lag','done']) set(key,num(s[key]));
    set('inRate','新收 '+num(s.incoming)+'/s');
    set('sent','发出 '+num(s.sent)+'/s');
    set('saved','提交 '+num(s.saved)+'/s');
    set('lagDelta','变化 '+sign(s.lagDelta)+'/s');
    set('change','在途 '+num(s.out+s.lag)+' 笔');
    tracks.forEach((el,i)=>{
      const rate=[s.incoming,s.sent,s.saved][i];
      el.classList.toggle('active',rate>0);
      el.style.setProperty('--period',(1.6-Math.min(1.25,rate/600))+'s');
    });
    while(queueScale<Math.max(s.out,s.lag)) queueScale*=2;
    while(laneScale<Math.max(...s.queues)) laneScale*=2;
    const max=laneScale;
    document.querySelectorAll('.buffer i').forEach((el,i)=>{
      el.style.width=100*(i?s.lag:s.out)/queueScale+'%';
      el.closest('.station').title='色条满格 '+num(queueScale)+' 笔';
    });
    set('readout','待发 '+num(s.out)+'　·　lag '+num(s.lag)+'　·　落库 '+num(s.saved)+'/s');
    s.queues.forEach((value,i)=>{
      const row=$('lanes').children[i], w=i%Math.min(c.parts,c.workers);
      row.classList.toggle('stuck',c.blocked && w===0);
      row.querySelector('i').style.width=value/max*100+'%';
      row.querySelector('b').textContent=(c.blocked&&w===0?'阻塞 · ':'')+num(value);
      row.title='分配给线程 '+(w+1)+'，条形满格 '+num(max)+' 笔';
    });
    graph();
    const [title,why]=diagnose();
    set('diagnosis',title); set('why',why);
  }
  function apply(message){
    mark=s.time;
    sync();
    advance(1);
    set('response',message+' 已推进 1 秒。');
  }
  function fix(){
    // Compare two futures starting at the exact same order counts.
    const before={...c};
    let action;
    if(c.blocked){c.blocked=false; action='假设修复 P0 失败原因并恢复重放';}
    else if(s.out && (!s.lag || s.outDelta>0) && c.publish<1500){
      c.publish=Math.min(1500,Math.max(c.publish+200,s.incoming+100));
      action='假设发布优化至 '+c.publish+' 笔/秒';
    } else if(s.lag && c.ms>2){c.ms=2; action='假设落库耗时降至 2 ms';}
    else if(s.lag && c.workers<c.parts){c.workers=c.parts; action='让每个分区分到一个线程';}
    else if(s.lag && c.speed<500){c.speed=500; action='假设线程上限升至 500 笔/秒';}
    else if(s.out+s.lag){ c.burst=false;c.rate=0;action='停止新增受理'; }
    else {set('response','还没有积压。切换到故障场景或先走几秒。');return;}
    let original=s;
    for(let t=0;t<10;t++) original=tick(before,original);
    play(false);mark=s.time;sync();advance(10);
    set('response',action+'。同一起点推演 10 秒，原设置剩 '+num(original.out+original.lag)+' 笔，调整后剩 '+num(s.out+s.lag)+' 笔。');
  }
  scenarios.forEach(([name],i)=>{
    const button=document.createElement('button');
    button.textContent=name;
    button.onclick=()=>select(i);
    $('presets').append(button);
  });
  $('controls').innerHTML=fields.map(([key,title,min,max,step])=>
    `<label for="${key}">${title}<output id="${key}Value" for="${key}"></output></label><input id="${key}" type="range" min="${min}" max="${max}" step="${step}">`).join('');
  for(const [key] of fields){
    $(key).oninput=()=>{
      c[key]=Number($(key).value);
      if(key==='rate') c.burst=false;
      if(key==='parts'){
        begin();
        set('response','分区布局已变化，已从零开始新实验。');
      }else{
        mark=s.time;
        sync();
        set('response','参数已更新，松开滑块后推进 1 秒。');
      }
    };
    $(key).onchange=()=>apply('已应用新设置。');
  }
  $('blocked').onchange=()=>{c.blocked=$('blocked').checked;apply(c.blocked?'P0 开始重试。':'已恢复处理。');};
  $('toggle').onclick=()=>play(!running);
  $('step').onclick=()=>{play(false);advance(1);};
  $('skip').onclick=()=>{play(false);advance(10);};
  $('cut').onclick=()=>{c.rate=0;c.burst=false;apply('入口已关闭，保留所有在途订单。');};
  $('fix').onclick=fix;
  $('reset').onclick=()=>select(scenario,false);
  document.addEventListener('visibilitychange',()=>{if(document.hidden) play(false);});
  [...$('answers').children].forEach((btn,i)=>btn.onclick=()=>{
    [...$('answers').children].forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    set('feedback',[
      '再想一步，3 秒内还会新增 900 笔。只有停流且能持续处理 300 笔/秒时，才会 3 秒清空。',
      '答对了。每秒净变化为 300 − 300 = 0。若落库提升到每秒 450 笔，900 ÷ (450 − 300) = 6 秒就能消化完。',
      '再算一下，每秒新来的 300 笔中，还要减去已完成的 300 笔。'
    ][i]);
  });
  const saved=window.DeskProgress?.initial?.scenario;
  select(new URLSearchParams(location.search).has('resume') && Number.isInteger(saved) && scenarios[saved]?saved:0);
})();
