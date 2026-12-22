// One tick represents a second. Each record belongs to exactly one stage.
(function (scope) {
  'use strict';
  const base = {rate:300, publish:450, parts:3, workers:3, speed:200, ms:5, blocked:false};
  const scenarios = [
    ['发布慢', {publish:120}, '只加消费者，Redis 里的待发订单会减少吗？'],
    ['数据库慢', {ms:20}, '把单笔落库从 20 ms 调到 10 ms，再降到 5 ms。哪次能消掉旧积压？'],
    ['分区阻塞', {blocked:true}, '观察 P0 和其他分区。加到 6 个消费者后，失败的订单能通过吗？'],
    ['突发流量', {burst:true}, '把历史受理总量均摊到 30 秒。停流后，哪条队列还在增长？'],
    ['平稳运行', {rate:90}, '逐渐提高受理速率，找出第一段开始排队的位置。']
  ];
  function config(index) { return {...base, ...scenarios[index][1]}; }
  function start(c) {
    return {time:0, accepted:0, out:0, lag:0, done:0, sent:0, saved:0, incoming:0,
      queues:Array(c.parts).fill(0), cursor:0, change:0, outDelta:0, lagDelta:0};
  }
  const capacity = c => Math.min(c.speed, Math.floor(1000/c.ms));
  function tick(c,s) {
    const t=s.time, p=c.parts, n=Math.min(p,c.workers);
    const incoming=c.burst ? Math.floor(33312*Math.min(t+1,30)/30)-Math.floor(33312*Math.min(t,30)/30) : c.rate;
    const sent=Math.min(s.out+incoming,c.publish);
    const out=s.out+incoming-sent;
    const queues=s.queues.map((q,i)=>q+Math.floor(sent/p)+Number((i+p-s.cursor)%p < sent%p));
    // Round-robin assignment. Split a worker's budget fairly, recycling unused shares.
    for(let w=0;w<n;w++){
      if(c.blocked && w===0) continue;
      let left=capacity(c);
      const assigned=[];
      for(let i=w;i<p;i+=n) assigned.push(i);
      while(left>0){
        const busy=assigned.filter(i=>queues[i]>0);
        if(!busy.length) break;
        const share=Math.max(1,Math.floor(left/busy.length));
        for(let i=0;i<busy.length && left;i++){
          const k=busy[(i+t)%busy.length], take=Math.min(left,share,queues[k]);
          left-=take;
          queues[k]-=take;
        }
      }
    }
    const lag=queues.reduce((sum,x)=>sum+x,0), saved=s.lag+sent-lag;
    return {time:t+1, accepted:s.accepted+incoming, out, lag, done:s.done+saved,
      sent,saved,incoming,queues,cursor:(s.cursor+sent)%p,change:incoming-saved,
      outDelta:out-s.out, lagDelta:lag-s.lag};
  }
  const model={scenarios,config,start,capacity,tick};
  if(typeof module==='object' && module.exports) module.exports=model;
  else scope.KafkaLab=model;
})(globalThis);
