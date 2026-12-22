(() => {
  'use strict';
  const entries = window.DeskStudyIndex ?? [];
  const originalQuestions = entries.filter(entry => entry.kind === '面试原题');
  const originalById = new Map(originalQuestions.map(entry => [entry.id, entry]));
  const questionsKey = 'study-desk.v2.original-question-reviews';
  const projectsKey = 'project-chain-learning-v2';
  const mapReviewsKey = 'study-desk.v2.interview-map-reviews';
  const byId = id => document.getElementById(id);
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) ?? {}; } catch { return {}; }
  }
  let inMemory = {};
  const reviews = () => ({...read(questionsKey), ...inMemory});
  function update(id, patch) {
    const next = reviews();
    next[id] = {...next[id], ...patch};
    try {
      localStorage.setItem(questionsKey, JSON.stringify(next));
      inMemory = {};
      return true;
    } catch {
      inMemory[id] = next[id];
      return false;
    }
  }

  const dateFormat=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'});
  const day=(time=Date.now())=>dateFormat.format(new Date(time));
  const validDay=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value+'T00:00:00+08:00'))&&day(Date.parse(value+'T00:00:00+08:00'))===value;
  const addDays=(value,count)=>day(Date.parse(value+'T00:00:00+08:00')+count*86400000);
  const ratings=['again','hint','good'];
  function sanitizeReview(value){
    if(!value||typeof value!=='object'||!validDay(value.lastDay)||!validDay(value.dueDay)||value.dueDay<value.lastDay||!ratings.includes(value.rating))return null;
    const activity=Array.isArray(value.activity)?value.activity.filter(validDay).slice(-7):[];
    return {activity,lastDay:value.lastDay,dueDay:value.dueDay,rating:value.rating,streak:Math.max(0,Math.min(4,Number.isInteger(value.streak)?value.streak:0)),attempts:Math.max(1,Math.min(100000,Number.isInteger(value.attempts)?value.attempts:1)),history:Array.isArray(value.history)?value.history.filter(item=>item&&validDay(item.day)&&ratings.includes(item.rating)).slice(-20).map(item=>({day:item.day,rating:item.rating})):[]};
  }
  function rate(previous,rating,today=day()){
    if(!ratings.includes(rating)||!validDay(today))throw new Error('Invalid review rating');
    const old=sanitizeReview(previous);
    let streak=0;
    if(rating==='good')streak=old?.rating==='good'?Math.min(4,old.streak+(old.lastDay<today?1:0)):1;
    if(rating==='good')streak=Math.max(1,streak);
    const interval=rating==='good'?[1,3,7,14][streak-1]:1;
    const activity=[...new Set([...(old?.activity||[]),...(old?.history||[]).map(x=>x.day),old?.lastDay,today])]
      .filter(date=>date && date>=addDays(today,-6) && date<=today).sort();
    return {activity,lastDay:today,dueDay:addDays(today,interval),rating,streak,attempts:(old?.attempts||0)+1,history:[...(old?.history||[]),{day:today,rating}].slice(-20)};
  }

  function recapReviewStats(today) {
    const stored = reviews();
    const records = new Map();
    let practicedToday = 0;
    let mastered = 0;
    let dueCount = 0;
    for (const {id} of originalQuestions) {
      const record = sanitizeReview(stored[id]?.review);
      if (!record) continue;
      records.set(id, record);
      if (record.lastDay === today || record.history.some(item => item.day === today)) practicedToday++;
      if (record.rating === 'good') mastered++;
      if (record.dueDay <= today) dueCount++;
    }
    return {records, practicedToday, mastered, dueCount};
  }

  const clean = text => String(text ?? '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const order = {'面试原题':0, '项目原理':1, '评测证据':2, '项目题库':3, '考点地图':4, '课程':5, '面试准备':6};
  const byEntryId = new Map(entries.filter(item => item.id).map(item => [item.id, item]));
  const studyRoutes = {
    nexusops: [
      ['项目介绍','A03'], ['整体架构','n-stack'], ['核心链路','n-request'],
      ['闭卷复述','练习 20 道简历追问','learn/project-flows.html?practice=resume#interview']
    ],
    雅鉴生活志: [
      ['项目介绍','A14'], ['秒杀下单','y-seckill'], ['热点缓存','y-shop-cache'],
      ['一致性','y-cache-consistency'], ['压测核对','y-order-reconcile']
    ],
    rag: [
      ['完整链路','N05'], ['混合检索','n-hybrid'], ['候选重排','practice-rerank'],
      ['评测指标','n-rag-eval'], ['失败回退','n-rag-fallback']
    ]
  };
  const routeAliases = new Map([['echomindjava','nexusops'], ['echomind','nexusops'], ['雅鉴','雅鉴生活志']]);
  const searchable = [...entries, ...(window.DeskCourseIndex ?? [])].map(entry => ({
    entry,
    title: clean(entry.title),
    keywords: clean([entry.area, entry.topic, entry.terms].join(' ')),
    text: clean([entry.title, entry.area, entry.topic, entry.terms, entry.kind, ...((entry.related ?? []).map(item=>item.title))].join(' '))
  }));
  function search(text) {
    const tokens = text.trim().split(/\s+/).map(clean).filter(Boolean);
    if (!tokens.length) return [];
    const matching = searchable.filter(item => tokens.every(token => item.text.includes(token)));
    const rank = item => tokens.every(token => item.title.includes(token)) ? 0
      : tokens.every(token => item.keywords.includes(token)) ? 1 : 2;
    return matching.sort((a,b) => rank(a) - rank(b) || order[a.entry.kind] - order[b.entry.kind]).map(item => item.entry);
  }

  const obstacles = {concept:'原理没想通',recall:'细节想不起来',speech:'表达不顺',example:'缺项目例子'};
  function renderWeakTopics(today,records) {
    const box=byId('weak-topics');
    if(!box)return;
    const groups=new Map();
    const days=Array.from({length:7},(_,i)=>addDays(today,i-6));
    const counts=days.map(()=>0);
    const saved=reviews();
    let recent=0, needsWork=0;
    for(const entry of originalQuestions){
      const record=records.get(entry.id);
      if(!record)continue;
      const practiced=new Set([record.lastDay,...record.activity,...record.history.map(h=>h.day)]);
      if(days.some(date=>practiced.has(date)))recent++;
      days.forEach((date,i)=>{if(practiced.has(date))counts[i]++;});
      const topic=entry.topic||'其他真题';
      if(!groups.has(topic))groups.set(topic,{topic,practiced:0,weak:[]});
      const group=groups.get(topic);
      group.practiced++;
      if(record.rating==='good')continue;
      needsWork++;
      group.weak.push({entry,record,reason:saved[entry.id]?.obstacle});
    }
    byId('weak-title').textContent=records.size
      ? '真题薄弱点　·　近 7 天练过 '+recent+' 题，当前 '+needsWork+' 题待加强'
      : '真题薄弱点与近 7 天复盘';
    const content=byId('weak-body');
    const openGroups=new Set([...content.querySelectorAll('details[open]')].map(d=>d.dataset.topic));
    content.replaceChildren();
    const chart=node('div','','week-activity');
    days.forEach((date,i)=>{
      const col=node('div');
      const bar=node('i');
      bar.style.height=(counts[i]*50/Math.max(1,...counts))+'px';
      col.append(node('b',String(counts[i])),bar,node('small',i===6?'今天':date.slice(5).replace('-','/')));
      chart.append(col);
    });
    content.append(chart,node('p','按北京时间逐日统计自评过的真题，同一天重复练习只计一题。下方按每题最近一次自评归类，未练题不参与。'));
    if(!needsWork){
      const link=node('a',records.size?'最近自评都能独立讲清，继续选题 →':'先选一道真题，复述并自评 →');
      link.href='learn/interview-recap.html#question-search';
      content.append(link);
      return;
    }
    const sorted=[...groups.values()].filter(g=>g.weak.length).sort((a,b)=>b.weak.length-a.weak.length);
    for(const {topic,weak,practiced} of sorted){
      const section=node('details');
      section.dataset.topic=topic;
      section.open=openGroups.has(topic);
      const summary=node('summary');
      const meter=node('span','','weak-meter');
      const fill=node('i');
      fill.style.width=100*weak.length/practiced+'%';
      meter.append(fill);
      summary.append(node('b',topic),meter,node('span',weak.length+' / '+practiced+' 题待加强'));
      section.append(summary);
      weak.sort((a,b)=>Number(a.record.rating==='hint')-Number(b.record.rating==='hint')||a.record.dueDay.localeCompare(b.record.dueDay));
      for(const {entry,record,reason} of weak){
        const row=node('a');
        row.href=originalPracticeHref(entry);
        const label=record.rating==='again'?'卡住了':'需要提示';
        const tag=Object.hasOwn(obstacles,reason)?' · '+obstacles[reason]:'';
        const due=record.dueDay<=today?'已到期':record.dueDay.slice(5)+' 复习';
        row.append(node('span',entry.title),node('small',label+tag+' · '+due+' →'));
        section.append(row);
      }
      content.append(section);
    }
  }

  function reviewQueue(today = day()) {
    const original = reviews();
    const project = read(projectsKey).interview ?? {};
    const mapReviews = read(mapReviewsKey);
    const seenMapIds = new Set();
    const queued = entries.flatMap(entry => {
      if (!['面试原题','项目题库','考点地图'].includes(entry.kind)) return [];
      const raw = entry.kind === '面试原题' ? original[entry.id]?.review
        : entry.kind === '考点地图' ? mapReviews[entry.id]?.review
        : project.reviews?.[entry.id];
      if (entry.kind === '考点地图') seenMapIds.add(entry.id);
      const record = sanitizeReview(raw);
      const legacy = entry.kind === '项目题库' && ['review','done'].includes(project.progress?.[entry.id]);
      if (!record && !legacy) return [];
      return [{entry, dueDay: record?.dueDay ?? today}];
    });
    for (const [id, data] of Object.entries(mapReviews)) {
      if (seenMapIds.has(id)) continue;
      const record = sanitizeReview(data?.review);
      if (!record) continue;
      queued.push({
        entry: {
          id,
          title: data.title || id,
          kind: '考点地图',
          href: `learn/interview-map.html?question=${encodeURIComponent(id)}`,
          area: '考点地图 · 导图精修',
          topic: data.topic || ''
        },
        dueDay: record.dueDay
      });
    }
    return queued.sort((a,b) => a.dueDay.localeCompare(b.dueDay) || order[a.entry.kind] - order[b.entry.kind]);
  }

  function resultItem(entry, practice = false) {
    const item = node('li');
    const link = node('a', entry.title);
    link.href = practice && entry.kind === '面试原题'
      ? originalPracticeHref(entry)
      : entry.href;
    item.append(node('span', entry.kind, 'desk-study-label'), link,
      node('small', [entry.area, entry.topic].filter(Boolean).join(' · ')));
    return item;
  }

  function originalPracticeHref(entry) {
    return `learn/interview-recap.html?practice=${encodeURIComponent(entry.id)}#${entry.id}`;
  }

  function setToday(due) {
    const today = byId('desk-today');
    const resume = byId('resume');
    const review = byId('due-primary');
    const hasResume = !resume.hidden;
    const next = due[0]?.entry;
    const hasReview = Boolean(next);
    today.hidden = !hasResume && !hasReview;
    byId('welcome-lesson').hidden = !today.hidden;
    today.querySelector('.today-grid').toggleAttribute('data-single',hasResume !== hasReview);
    resume.toggleAttribute('data-primary',hasResume && !hasReview);
    review.toggleAttribute('data-primary',hasReview);
    review.hidden = !hasReview;
    if (next) {
      byId('due-label').textContent = `${due.length} 道题到期`;
      byId('due-title').textContent = next.title;
      review.href = next.kind === '面试原题' ? originalPracticeHref(next) : next.href;
    }
  }

  function cardsDeepLink(text, fallbackCat = '') {
    const isFile = location.protocol === 'file:';
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const samePort = !isFile && location.pathname.startsWith('/study-desk/');
    if (!isFile && !isLocal && !samePort) return null;
    const raw = String(text ?? '').toLowerCase();
    let cat = fallbackCat;
    if (!cat) {
      if (/redis|缓存|雪崩|穿透|击穿|lua|持久化|跳表|布隆|双写/.test(raw)) cat = 'Redis';
      else if (/mysql|mvcc|innodb|索引|回表|事务|锁|b\+树|分库分表|深分页/.test(raw)) cat = 'MySQL';
      else if (/jvm|gc|垃圾回收|类加载|oom|堆/.test(raw)) cat = 'JVM';
      else if (/虚拟内存|页表|缺页|进程|协程|虚拟线程|loom|cow|cgroup/.test(raw)) cat = '操作系统';
      else if (/kafka|mq|消息队列|outbox|本地消息表|死信|幂等消费|最终一致/.test(raw)) cat = '分布式与消息';
      else if (/线程|并发|synchronized|aqs|volatile|cas|线程池|死锁|jmm/.test(raw)) cat = 'Java 与并发';
      else if (/http|tcp|udp|tls|https|三次握手|四次挥手|网络|socket|nginx/.test(raw)) cat = '网络与 HTTP';
      else if (/spring|ioc|aop|bean|事务传播|拦截器|mybatis/.test(raw)) cat = 'Spring';
      else if (/rag|agent|llm|大模型|prompt|向量|重排|rerank|function|mcp|评测|可观测/.test(raw)) cat = 'AI 与 Agent';
    }
    const inLearn = /\/learn\//i.test(location.pathname);
    const base = samePort
      ? '/backend-cards/'
      : (isFile ? (inLearn ? '../../../backend-cards/index.html' : '../../backend-cards/index.html') : 'http://127.0.0.1:4177/');
    const qs = cat ? `?cat=${encodeURIComponent(cat)}` : '';
    return {
      href: base + qs,
      label: cat ? `去概念卡速查「${cat}」 ↗` : '去概念卡 30 秒速查 ↗'
    };
  }

  function topicPath(matches, queryText = '') {
    const key = clean(queryText);
    const route = studyRoutes[routeAliases.get(key) || key];
    if (Array.isArray(route)) {
      const steps = route.map(([label, id, href]) => {
        if (href) return [label, id, href];
        const entry = byEntryId.get(id);
        return entry && [label, entry.title, entry.href];
      }).filter(Boolean);
      const card = cardsDeepLink(queryText);
      if (card?.href.includes('?cat=')) steps.push(['概念卡',card.label,card.href]);
      return steps;
    }
    const original = matches.find(entry=>entry.kind==='面试原题' && entry.related?.length);
    if (!original) return [];
    const related = original.related[0];
    const relatedLabel = ['评测证据','图解字典'].includes(related.kind) ? related.kind : '项目实现';
    const steps = [
      ['现场问题', original.title, original.href],
      [relatedLabel,related.title,related.href],
      ['闭卷复述','自己答一遍',originalPracticeHref(original)]
    ];
    const queryHit = queryText ? cardsDeepLink(queryText) : null;
    const cardLink = (queryHit && queryHit.href.includes('?cat='))
      ? queryHit
      : cardsDeepLink([original.title, original.area, original.topic, original.terms].join(' '));
    if (cardLink) steps.push(['概念卡', cardLink.label, cardLink.href]);
    return steps;
  }

  function renderTopicPath(steps) {
    const section = byId('desk-topic-path');
    section.hidden = !steps.length;
    section.querySelector('ol').replaceChildren(...steps.map(([label,title,href])=>{
      const item = node('li');
      const link = node('a',title);
      link.href = href;
      item.append(node('b',label),link);
      return item;
    }));
  }

  function searchGroup(kind, items) {
    const group = node('li', '', 'desk-result-group');
    group.append(node('h3', `${kind} · ${items.length}`));
    const list = rows => {
      const ul = node('ul', '', 'desk-study-list');
      ul.append(...rows.map(entry => resultItem(entry)));
      return ul;
    };
    group.append(list(items.slice(0,3)));
    if (items.length > 3) {
      const rest = node('details');
      const summary = node('summary');
      const label = () => {
        summary.textContent = rest.open ? `收起其余${kind}` : `展开其余 ${items.length - 3} 条${kind}`;
      };
      label();
      rest.addEventListener('toggle', label);
      rest.append(summary, list(items.slice(3)));
      group.append(rest);
    }
    return group;
  }

  function setupHome(input) {
    const results = byId('desk-search-results');
    const resultStatus = byId('desk-search-status');
    const reviewList = byId('desk-review-list');
    const reviewStatus = byId('desk-review-status');
    function renderSearch() {
      const hasQuery = Boolean(clean(input.value));
      const matches = hasQuery ? search(input.value) : [];
      const steps = topicPath(matches, input.value);
      renderTopicPath(steps);
      const listed = matches.filter(entry=>!steps.some(([, ,href])=>href===entry.href));
      const groups = new Map();
      for (const entry of listed) {
        if (!groups.has(entry.kind)) groups.set(entry.kind, []);
        groups.get(entry.kind).push(entry);
      }
      const priority = ['面试原题','项目题库','考点地图','项目原理','评测证据','课程','面试准备'];
      const rankKind = k => { const i = priority.indexOf(k); return i < 0 ? priority.length : i; };
      results.replaceChildren(...[...groups].sort(([a],[b]) => rankKind(a) - rankKind(b))
        .map(([kind,items]) => searchGroup(kind,items)));
      results.hidden = !listed.length;
      resultStatus.textContent = !hasQuery ? (originalQuestions.length ? '可查面试原题、项目实现、评测证据和课程章节。' : '可查课程和学习章节。')
        : !matches.length ? '没有匹配的条目，试试更短的关键词。'
        : `找到 ${matches.length} 条。${listed.length < matches.length ? '路线中的匹配项不再重复列出。' : ''}`;
    }
    function renderReview() {
      const today = day();
      const queue = reviewQueue(today);
      const due = queue.filter(item => item.dueDay <= today);
      reviewList.replaceChildren(...due.slice(0,3).map(({entry}) => resultItem(entry, true)));
      reviewList.hidden = !due.length;
      reviewStatus.textContent = due.length ? `${due.length} 道到期，先练 ${Math.min(due.length,3)} 道。`
        : queue.length ? `今天的复述已完成。下一道预计 ${queue[0].dueDay} 到期。`
        : originalQuestions.length ? '从真实面试复盘选一道题，自评后这里会显示下次复述。' : '从题库开始复述。记录自评后，这里会显示下次复述。';
      setToday(due);
      renderRecapSummary(today);
    }
    function renderRecapSummary(today) {
      const totalEl = byId('recap-total');
      if (!totalEl) return;
      const total = originalQuestions.length;
      const {records, mastered, dueCount} = recapReviewStats(today);
      renderWeakTopics(today,records);
      const practiced = records.size;
      totalEl.textContent = String(total);
      const goodEl = byId('recap-good');
      const dueEl = byId('recap-due');
      const ratioEl = byId('recap-progress-text');
      const barEl = byId('recap-progress-bar');
      if (goodEl) goodEl.textContent = String(mastered);
      if (dueEl) dueEl.textContent = String(dueCount);
      if (ratioEl) ratioEl.textContent = `已练 ${practiced} / ${total} 题`;
      if (barEl) barEl.style.width = `${total ? (practiced / total) * 100 : 0}%`;
    }
    const searchKey = 'study-desk.v2.search-query';
    function saveQuery() {
      try {
        if (input.value) sessionStorage.setItem(searchKey, input.value);
        else sessionStorage.removeItem(searchKey);
      } catch { /* The current page still works. */ }
    }
    const url = new URL(location.href);
    const requestedQuery = url.searchParams.get('q');
    if (requestedQuery !== null) {
      input.value = requestedQuery;
      saveQuery();
      url.searchParams.delete('q');
      try { history.replaceState(history.state, '', url.href); } catch { /* Some local files restrict history changes. */ }
    } else {
      try { input.value = sessionStorage.getItem(searchKey) ?? input.value; } catch {}
    }
    input.addEventListener('input', () => {
      saveQuery();
      renderSearch();
    });
    document.addEventListener('keydown', event => {
      if (event.isComposing) return;
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName);
      if (event.key === '/' && !typing && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
      } else if (event.key === 'Escape' && (event.target === input || (input.value && !typing && !event.target.isContentEditable))) {
        event.preventDefault();
        input.value = '';
        saveQuery();
        input.blur();
        renderSearch();
      }
    });
    document.addEventListener('desk:resume', renderReview);
    window.addEventListener('pageshow', () => { renderSearch(); renderReview(); });
    window.addEventListener('storage', event => {
      if (event.key === null || [questionsKey,projectsKey,mapReviewsKey].includes(event.key)) renderReview();
    });
    renderSearch();
    renderReview();
  }

  function setupRecap(panel) {
    const layout = byId('question-practice');
    const title = byId('desk-oral-title');
    const meta = byId('desk-oral-meta');
    const draft = byId('desk-oral-draft');
    const answer = byId('desk-oral-answer');
    const reveal = byId('desk-oral-reveal');
    const ratingsPanel = byId('desk-oral-rating');
    const status = byId('desk-oral-status');
    const close = byId('desk-oral-close');
    const next = byId('desk-oral-next');
    const oralEvidence = byId('desk-oral-evidence');
    const listSummary = byId('recap-review-summary');
    const oralSummary = byId('desk-oral-summary');
    const progress = byId('recap-review-progress');
    const timer = byId('desk-oral-timer');
    const timerToggle = byId('desk-oral-timer-toggle');
    const timerReset = byId('desk-oral-timer-reset');
    const cards = new Map();
    const completed = new Set();
    const ratingLabels = {unseen:'未练', again:'卡住了', hint:'需提示', good:'已掌握'};
    let selected;
    let graded = false;
    let elapsed = 0;
    let startedAt = null;
    let timerTick;

    const dateText = record => record ? `下次复述 ${record.dueDay}` : '';
    const timerTime = () => elapsed + (startedAt === null ? 0 : performance.now() - startedAt);
    function renderTimer() {
      const seconds = Math.floor(timerTime() / 1000);
      const text = [Math.floor(seconds / 60), seconds % 60].map(part => String(part).padStart(2,'0')).join(':');
      if (timer.textContent !== text) timer.textContent = text;
    }
    function pauseTimer() {
      if (startedAt === null) return;
      elapsed = timerTime();
      startedAt = null;
      clearInterval(timerTick);
      timerToggle.textContent = '继续计时';
      renderTimer();
    }
    function startTimer() {
      startedAt = performance.now();
      timerToggle.textContent = '暂停计时';
      timerTick = setInterval(renderTimer,200);
      renderTimer();
    }
    function evidenceItem({kind, title, href}) {
      const row = node('li');
      const link = node('a', title);
      link.href = '../' + href;
      link.dataset.studyKind = kind;
      row.append(node('span', kind, 'desk-study-label'), link);
      return row;
    }
    function rememberQuestion({id, title}) {
      window.DeskProgress?.remember({questionId: id}, `真题复盘 · ${title}`);
    }
    function openQuestion(id) {
      const question = byId(id);
      const entry = originalById.get(id);
      if (!question || !entry) return;
      if (question.open) rememberQuestion(entry);
      else question.open = true;
      question.scrollIntoView({block:'start'});
    }
    const obstacle=byId('desk-obstacle');
    for(const [key,label] of Object.entries(obstacles))obstacle.add(new Option(label,key));
    function practice(id) {
      const entry = originalById.get(id);
      const card = cards.get(id);
      if (!entry || !card) return;
      const saved = reviews()[id];
      selected = entry;
      graded = false;
      rememberQuestion(entry);
      title.textContent = entry.title;
      meta.textContent = [entry.area, dateText(sanitizeReview(saved?.review))].filter(Boolean).join(' · ');
      draft.value = saved?.draft ?? '';
      obstacle.value='';
      answer.replaceChildren(...card.content.map(item => item.cloneNode(true)));
      const dictionary = (entry.related ?? []).filter(item => item.kind === '图解字典');
      const items = dictionary.map(evidenceItem);
      const cardLink = cardsDeepLink([entry.title, entry.area, entry.topic, entry.terms].join(' '));
      if (cardLink) {
        const row = node('li');
        const link = node('a', cardLink.label);
        link.href = cardLink.href;
        row.append(node('span', '概念卡', 'desk-study-label'), link);
        items.push(row);
      }
      oralEvidence.replaceChildren(...items);
      oralEvidence.hidden = !items.length;
      answer.hidden = true;
      ratingsPanel.hidden = true;
      reveal.hidden = false;
      next.hidden = true;
      close.textContent = '回到题目';
      status.textContent = '';
      panel.hidden = false;
      layout.hidden = true;
      pauseTimer();
      elapsed = 0;
      timerToggle.disabled = timerReset.disabled = false;
      startTimer();
      title.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    }
    function nextQuestion() {
      const current = orderedQuestions.findIndex(question => question.id === selected.id);
      const queue = [...orderedQuestions.slice(current + 1), ...orderedQuestions.slice(0,current)]
        .filter(question => !question.hidden && !completed.has(question.id));
      return queue.find(question => question.dataset.reviewState !== 'good' || question.hasAttribute('data-review-due')) ?? queue[0];
    }
    function renderReviewState() {
      const today = day();
      const {records, practicedToday, mastered, dueCount} = recapReviewStats(today);
      for (const [id, {question, badge, dueBadge, dateLabel}] of cards) {
        const record = records.get(id);
        const state = record?.rating ?? 'unseen';
        const due = Boolean(record && record.dueDay <= today);
        question.dataset.reviewState = state;
        question.toggleAttribute('data-review-due', due);
        badge.textContent = ratingLabels[state];
        dueBadge.hidden = !due;
        dateLabel.textContent = dateText(record);
      }
      const summary = `今日已练 ${practicedToday} 题 · 总进度 ${records.size} / ${originalQuestions.length} · 已掌握 ${mastered} · 到期 ${dueCount}`;
      if (listSummary.textContent !== summary) listSummary.textContent = summary;
      oralSummary.textContent = summary;
      progress.max = originalQuestions.length || 1;
      progress.value = records.size;
      document.dispatchEvent(new Event('desk:review-updated'));
      if (graded) {
        next.hidden = !nextQuestion();
        close.textContent = cards.get(selected.id).question.hidden ? '回到筛选结果' : '回到题目';
      }
    }
    for (const entry of originalQuestions) {
      const {id,related} = entry;
      const question = byId(id);
      const body = question?.querySelector('.question-body');
      if (!body) continue;
      question.addEventListener('toggle', () => {
        if (question.open) rememberQuestion(entry);
      });
      const content = [...body.children];
      const badges = node('span', '', 'question-badges');
      const badge = node('span', '', 'question-review-badge');
      const dueBadge = node('span', '待复述', 'question-due-badge');
      badges.append(badge, dueBadge);
      question.querySelector('.question-title').after(badges);
      const actions = node('div', '', 'desk-study-actions');
      const button = node('button', '复述这题');
      button.type = 'button';
      button.addEventListener('click', () => {
        completed.clear();
        practice(id);
      });
      const dateLabel = node('small');
      dateLabel.id = `review-date-${id}`;
      cards.set(id, {question, content, badge, dueBadge, dateLabel});
      actions.append(button, dateLabel);
      const folded = node('details', '', 'desk-recap-answer');
      const comparison = node('div', '', 'desk-answer-grid');
      comparison.append(...content);
      folded.append(node('summary','查看现场回答与参考答法'), comparison);
      body.prepend(actions, folded);
      if (related?.length) {
        const evidence = node('ul', '', 'desk-study-evidence');
        evidence.append(...related.map(evidenceItem));
        body.append(evidence);
      }
    }

    const orderedQuestions = [...layout.querySelectorAll('.question')].filter(question => cards.has(question.id));
    renderReviewState();
    timerToggle.addEventListener('click', () => {
      if (startedAt === null) startTimer();
      else pauseTimer();
    });
    timerReset.addEventListener('click', () => {
      elapsed = 0;
      if (startedAt !== null) startedAt = performance.now();
      renderTimer();
    });
    draft.addEventListener('input', () => {
      if (selected) update(selected.id, {draft: draft.value});
    });
    reveal.addEventListener('click', () => {
      pauseTimer();
      timerToggle.disabled = timerReset.disabled = true;
      timerToggle.textContent = '已停止计时';
      answer.hidden = false;
      ratingsPanel.hidden = false;
      reveal.hidden = true;
      ratingsPanel.querySelector('button').focus({preventScroll:true});
    });
    ratingsPanel.addEventListener('click', event => {
      const rating = event.target.closest('button[data-rating]')?.dataset.rating;
      if (!selected || ratingsPanel.hidden || !ratings.includes(rating)) return;
      const id = selected.id;
      const review = rate(reviews()[id]?.review, rating);
      const saved = update(id, {review, draft: draft.value, obstacle:rating==='good'?'':obstacle.value});
      rememberQuestion(selected);
      completed.add(id);
      graded = true;
      status.textContent = saved ? `已记录。下次复述 ${review.dueDay}。` : '已记录到当前页面。浏览器存储不可用。';
      meta.textContent = [selected.area, dateText(review)].filter(Boolean).join(' · ');
      ratingsPanel.hidden = true;
      renderReviewState();
      if (next.hidden) status.textContent += ' 本轮筛选结果已练完。';
      (next.hidden ? close : next).focus({preventScroll:true});
    });
    next.addEventListener('click', () => {
      const question = nextQuestion();
      if (question) practice(question.id);
    });
    function closePractice() {
      pauseTimer();
      graded = false;
      panel.hidden = true;
      layout.hidden = false;
    }
    close.addEventListener('click', () => {
      const id = selected?.id;
      closePractice();
      if (cards.get(id)?.question.hidden) {
        byId('result-count').focus();
        return;
      }
      openQuestion(id);
      byId(id)?.querySelector('summary')?.focus({preventScroll:true});
    });

    const syncQuestion = () => {
      if (!panel.hidden) closePractice();
      openQuestion(location.hash.slice(1));
    };
    const params = new URLSearchParams(location.search);
    const practiceId = params.get('practice');
    const resumeId = params.get('resume') === '1' ? window.DeskProgress?.initial?.questionId : null;
    window.addEventListener('hashchange', syncQuestion);
    window.addEventListener('pageshow', renderReviewState);
    window.addEventListener('pagehide', pauseTimer);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) renderReviewState();
    });
    window.addEventListener('storage', event => {
      if (event.key === null || event.key === questionsKey) renderReviewState();
    });
    if (originalById.has(practiceId)) practice(practiceId);
    else if (location.hash) requestAnimationFrame(syncQuestion);
    else if (originalById.has(resumeId)) requestAnimationFrame(() => openQuestion(resumeId));
  }

  const siteNav = byId('site-nav');
  if (siteNav && !siteNav.childElementCount) {
    const isFile = location.protocol === 'file:';
    const isLocal = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const samePort = !isFile && location.pathname.startsWith('/study-desk/');
    if (isFile || isLocal || samePort) {
      const links = samePort ? [
        { label: '总览', href: '/' },
        { label: '书桌', href: './index.html', current: true },
        { label: '概念卡', href: '/backend-cards/' },
        { label: '陈列馆', href: '/curio-gallery/' },
        { label: '时间轴', href: '/project-timeline/' }
      ] : [
        { label: '总览', href: isFile ? '../../personal-hub/index.html' : 'http://127.0.0.1:4174/' },
        { label: '书桌', href: './index.html', current: true },
        { label: '概念卡', href: isFile ? '../../backend-cards/index.html' : 'http://127.0.0.1:4177/' },
        { label: '陈列馆', href: isFile ? '../../curio-gallery/index.html' : 'http://127.0.0.1:4176/' },
        { label: '时间轴', href: isFile ? '../../project-timeline/index.html' : 'http://127.0.0.1:4173/' }
      ];
      siteNav.innerHTML = links.map(l => l.current
        ? `<a href="${l.href}" aria-current="page">${l.label}</a>`
        : `<a href="${l.href}">${l.label}</a>`).join('');
      siteNav.hidden = false;
    }
  }

  if (byId('desk-question-search')) setupHome(byId('desk-question-search'));
  if (byId('desk-oral-practice')) setupRecap(byId('desk-oral-practice'));
})();
