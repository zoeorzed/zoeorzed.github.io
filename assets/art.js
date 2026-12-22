// Original pixel drawings. Integer SVG coordinates keep the edges sharp at any scale.
const art = (() => {
  const sprites = {
    timeline: [
      '    gggggggggggg    ',
      '  ggmmmmmmmmmmmmgg  ',
      '  gmllllllllllllmg  ',
      '  gmwwwmmmmmyyyymg  ',
      '  gmwwwmmmmmyyyymg  ',
      '  gmwwwmmmmmyyyymg  ',
      '  gmmwmmmmmmmwwmmg  ',
      '  gmmwmmmmmmwwmmmg  ',
      '  gmmwmmmmmwwmmmmg  ',
      '  gmmwwwwwwwmmmmmg  ',
      '  gmmwmmmmmmmmmmmg  ',
      '  gmwwwmmmmmmmmmmg  ',
      '  gmwwwmmmmmmmmmmg  ',
      '  gmwwwmmmmmmmmmmg  ',
      '  gmmmmmmmmmmmmmmg  ',
      '  gggggggggggggggg  '
    ],
    book: [
      '      gggggggggg    ',
      '    ggllllllllggg   ',
      '  gglmmmmmmmmggwg   ',
      ' ggmmmmmmmmggwwwg   ',
      ' gmmmmmmmggwwwggg   ',
      ' ggggggggwwwgggog   ',
      ' gwwwwwwwwgggoorg   ',
      ' ggggggggggooorrgg  ',
      '  rooooooooorrwwwr  ',
      '  rrrrrrrrrrwwwrrr  ',
      '  rwwwwwwwwwwrrggg  ',
      ' ggrrrrrrrrrrglggg  ',
      ' gmmmmmmmmmmggwwwg  ',
      ' gggggggggggwwwwgg  ',
      ' gwwoywwwwwwwwgg    ',
      ' gggoygggggggg      ',
      '    rr              '
    ],
    journal: [
      '   gggggggggggggg   ',
      '  gmmyyylllllllllg  ',
      '  gmmyyylllllllllg  ',
      '  gmmyyyllllwwwllg  ',
      '  gmmylyllllwwwllg  ',
      '  gmmllllllllllllg  ',
      '  gmmllllmmllllglg  ',
      '  gmmlllmmmmllgggg  ',
      '  gmmllmmmmmmggggg  ',
      '  gmmlmmmmmmgggggg  ',
      '  gmmmmmmmgggggggg  ',
      '  ggggggggggyygggg  ',
      '  gwwwwwwwwwyywwwg  ',
      '  gfffffffffyyfffg  ',
      '   gggggggggyyggg   ',
      '            yy      '
    ],
    calendar: [
      '     kk      kk    ',
      '    kwk     kwk    ',
      '  rrkwkrrrrrkwkrr  ',
      ' rookwkoooookwkoor ',
      ' roorkrooooorkroor ',
      ' rooooooooooooooor ',
      ' rrrrrrrrrrrrrrrrr ',
      ' rwwwwwwwwwwwwwwhr ',
      ' rwwwkkwwwkkkkwwhr ',
      ' rwwkkkwwwwwwkwwhr ',
      ' rwwwwkwwwwkkkwwhr ',
      ' rwwwwkwwwwwwkwwhr ',
      ' rwwwkkkwwkkkkwwhr ',
      ' rwwwwwwwwwwwwwwhr ',
      ' rhhhhhhhhhhhhhhhr ',
      '  rrrrrrrrrrrrrrr  '
    ],
    terminal: [
      '   pppppppppppppp   ',
      '  puuuuuuuuuuuuuvp  ',
      '  pukkkkkkkkkkkkvp  ',
      '  pukkkkkkkkkkkkvp  ',
      '  pukkuukkkkkkkkvp  ',
      '  pukkkuukkkkkkkvp  ',
      '  pukkkkuukkkkkkvp  ',
      '  pukkkuukkkkkkkvp  ',
      '  pukkuukkuuuukkkp  ',
      '  pukkkkkkkkkkkkvp  ',
      '  puuuuuuuuuuuyuvp  ',
      '  pvvvvvvvvvvvvvvp  ',
      '   pppppppppppppp   ',
      '       pvuvp        ',
      '     ppvvvvvpp      ',
      '    puuuuuuuuup     ',
      '    ppppppppppp     '
    ],
    wolf: [
      '   kk          kk   ',
      '  kbbk        kbbk  ',
      '  kbbbk      kbbbk  ',
      '  kbwbbkkkkkkbbwbk  ',
      '  kbwhbbbbbbbbhwbk  ',
      '  kbwbbbbbbbbbbwbk  ',
      '  kbbbbbbbbbbbbbbk  ',
      ' kbbbaabbbbbbaabbbk ',
      ' kbaawwabbbbawwaabk ',
      ' kbwwkkwabbawkkwwbk ',
      'kbwwwkkwwaawwkkwwwbk',
      ' kwhhwwwwwwwwwwhhwk ',
      ' kwawwwwkkkkwwwwawk ',
      '  kwwwwwwkkwwwwwwk  ',
      '   kkwwwwwwwwwwkk   ',
      '     kkaaaaaakk     ',
      '       kkkkkk       '
    ],
    amicus: [
      '   dd          dd   ',
      '  dttd        dttd  ',
      '  dtttd      dtttd  ',
      '  dtfttddddddttftd  ',
      '  dtfhtttttttthftd  ',
      '  dtfttttttttttftd  ',
      '  dttttttttttttttd  ',
      ' dtttffttttttfftttd ',
      ' dtffwwfttttfwwfftd ',
      ' dtwwddwfyyfwddwwtd ',
      'dtwwwddwwffwwddwwwtd',
      ' dwhhwwwwwwwwwwhhwd ',
      ' dwfwwwwddddwwwwfwd ',
      '  dwwwwwwddwwwwwwd  ',
      '   ddccwwwwwwccdd   ',
      '    dcccyyycccd     ',
      '      ddddddd       '
    ],
    curio: [
      '  rrrrrrrrrrrrrrrr  ',
      ' roooooooooooooooor ',
      ' rowwwwwwwwwwwwwwor ',
      ' rowwbbbbbbbbbbwwor ',
      ' rowwbbbaaaabbbwwor ',
      ' rowwbbaayyaabbwwor ',
      ' rowwbaayyyyaabwwor ',
      ' rowwbbaayyaabbwwor ',
      ' rowwbbbggggbbbwwor ',
      ' rowwbbgmmmmgbbwwor ',
      ' rowwbgmmmmmmgbwwor ',
      ' rowwwwwwwwwwwwwwor ',
      ' roooooooooooooooor ',
      '  rrrrrrrrrrrrrrrr  ',
      '      rr    rr      ',
      '    rrrr    rrrr    '
    ],
    cards: [
      '  kkkkkkkkkkkkkkkk  ',
      ' kbbbbbbbbbbbbbbbbk ',
      ' kbwwwwwwbbwwwwwwbk ',
      ' kbwaaaawbbwyyyywbk ',
      ' kbwaaaawbbwyyyywbk ',
      ' kbwwwwwwbbwwwwwwbk ',
      ' kbbbbbbbbbbbbbbbbk ',
      ' kbwwwwwwbbwwwwwwbk ',
      ' kbwllllwbbwaaaawbk ',
      ' kbwllllwbbwaaaawbk ',
      ' kbwwwwwwbbwwwwwwbk ',
      ' kbbbbbbbbbbbbbbbbk ',
      '  kkkkkkkkkkkkkkkk  ',
      '    kbbbbbbbbbbk    ',
      '     kkkkkkkkkk     '
    ]
  }
  const palette = { g:'#194c40', m:'#36a87c', l:'#97e1a8', w:'#fffcea', y:'#ffd467', o:'#ff9146',
    r:'#9b4125', k:'#243243', h:'#ffd0a5', p:'#453675', u:'#c8b5ff', v:'#8874dc', b:'#648cbb', a:'#b4d5ee',
    d:'#4a3428', t:'#967054', f:'#e5d3bc', c:'#a33b52' }

  function sprite(name) {
    const rows = Object.hasOwn(sprites,name) ? sprites[name] : sprites.book
    let svg = '<svg class="pixel" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges">'
    rows.forEach((row,y) => [...row].forEach((key,x) => {
      if (palette[key]) svg += '<rect x="'+ x +'" y="'+ (y+2) +'" width="1" height="1" fill="'+palette[key]+'"/>'
    }))
    return svg + '</svg>'
  }

  function landscape() {
    const width = 270, height = 72
    const canvas = Array.from({ length:height }, () => Array(width).fill(''))
    function box(x,y,w,h,c) {
      for (let j = Math.max(y,0); j < Math.min(y+h,height); j++) canvas[j].fill(c, Math.max(x,0), Math.min(x+w,width))
    }
    function ridge(pts,c,rough=1) {
      let i=1
      for (let x=0;x<width;x++) {
        if (x>pts[i][0]) i++
        const [a,b] = pts[i-1], [d,e] = pts[i]
        const y=Math.round(b+(e-b)*(x-a)/(d-a) + rough*(Math.sin(x*.46)+Math.sin(x*.95)*.45))
        box(x,y,1,height,c)
      }
    }
    function pine(x,y,h,shade,light) {
      box(x-1,y-4,2,5,shade)
      for (let i=0;i<h-2;i++) {
        const r = Math.max(0, Math.floor(i*.23 + (i%5)*.46)-1)
        box(x-r,y-h+i,r+1,1,light)
        if (r) box(x+1,y-h+i,r,1,shade)
        if (i%5===4) box(x-r,y-h+i,r*2+1,1,shade)
      }
    }
    for (let y=-8;y<=8;y++) {
      const r = Math.round(Math.sqrt(72-y*y))
      box(140-r,18+y,2*r+1,1,'sun')
    }
    for (const [x,y,w] of [[40,24,24],[105,12,20],[182,16,26],[221,9,14],[109,21,18],[161,19,13]]) {
      box(x,y,w,1,'cloud');box(x+4,y-2,w-8,2,'cloud');box(x+7,y-3,5,1,'cloud')
    }
    ridge([[0,56],[45,40],[80,24],[93,29],[107,21],[130,34],[157,25],[171,31],[197,20],[214,28],[238,20],[270,38]],'mist')
    ridge([[0,57],[55,44],[77,35],[102,40],[122,29],[145,41],[161,34],[180,39],[212,25],[240,34],[270,24]],'far')
    for(let x=0;x<width;x+=3) {
      const y=canvas.findIndex(row=>row[x]==='far')
      if (y>=0) pine(x,y+4,5+x%5,'far','far')
    }
    ridge([[0,56],[58,43],[78,45],[107,37],[127,45],[164,41],[215,36],[256,22],[270,29]],'hill')
    for(let x=7;x<width;x+=5) {
      const y=canvas.findIndex(row=>row[x]==='hill')
      if (y>=0) pine(x,y+4,7+(x%7),'hill','hill')
    }

    // Sheltered lake, reflected sunset, headlands and a beacon on the east shore.
    box(0,45,width,30,'lake')
    box(0,45,width,1,'glint')
    for(let i=0;i<46;i++) {
      box(44+(i*43)%180,46+i*7%25,2+(i%11),1,'water')
      box(131+(i*7)%17,46+i*5%19,2+i%6,1,'glint')
    }
    ridge([[0,51],[71,42],[87,50],[106,52],[125,60],[146,77],[184,79],[203,70],[217,65],[270,47]],'forest',.6)
    ridge([[0,57],[76,51],[103,59],[128,75],[158,75],[175,59],[193,51],[211,45],[245,50],[270,40]],'rock',.4)
    ridge([[0,53],[63,43],[72,45],[102,61],[127,79],[157,79],[179,61],[192,54],[213,49],[248,58],[270,42]],'meadow',.3)
    for(const [x,y,h] of [[61,49,20],[75,51,25],[86,55,17],[98,61,21],[111,67,15],[192,53,14],[198,52,18],[226,52,22],[234,52,27],[260,51,32]]) pine(x,y,h,'forest','pine')
    for(let y=0;y<25;y++) {
      const w=4+Math.floor(y/10), c=y>7&&y<14
      box(211-w,25+y,2*w+1,1,c?'tile':'cream')
      box(212,25+y,w,1,c?'roof':'stone')
    }
    box(210,44,3,6,'ink')
    box(210,29,2,3,'ink')
    box(210,39,2,2,'ink')
    box(204,24,15,2,'ink')
    box(206,17,11,7,'ink')
    box(207,18,9,6,'sun')
    box(209,18,1,6,'wood')
    box(213,18,1,6,'wood')
    box(210,10,2,5,'ink')
    for (let i=0;i<5;i++) {
      box(209-i,13+i,5+i*2,1,'tile')
      box(212,13+i,2+i,1,'roof')
    }
    box(204,17,15,1,'ink')
    box(220,46,14,7,'wood')
    box(222,46,6,7,'cream')
    box(224,49,2,4,'ink')
    box(230,48,2,2,'sun')
    for(let i=0;i<5;i++) box(223-i,41+i,8+i*2,1,i===4?'roof':'tile')
    for(let i=0;i<23;i++) box(211-i*2+Math.round(6*Math.sin(i*.4)),50+i,3+(i>>2),1,'path')
    for(const [x,y] of [[111,16],[118,11],[125,14],[171,22],[179,19]]) {
      box(x,y,2,1,'ink');box(x+2,y+1,1,1,'ink');box(x+3,y,2,1,'ink')
    }
    for(const [x,h] of [[53,28],[67,19],[85,33],[104,20],[124,10],[214,17],[228,21],[242,37],[254,49],[267,35]]) pine(x,74,h,'ink','forest')
    const paths = {}
    canvas.forEach((row,y) => {
      for(let x=0;x<width;) {
        const start=x, c=row[x++]
        while(row[x]===c) x++
        if(c) paths[c]=(paths[c]||'')+'M'+start+' '+y+'h'+(x-start)+'v1H'+start+'Z'
      }
    })
    return '<svg aria-hidden="true" viewBox="0 0 270 72" shape-rendering="crispEdges">'
      +'<defs><linearGradient id="beaconGrad" x1="1" y1=".5" x2="0" y2=".5"><stop offset="0%" stop-color="var(--beam)" stop-opacity=".55"/><stop offset="100%" stop-color="var(--beam)" stop-opacity="0"/></linearGradient>'
      +'<radialGradient id="beaconHalo"><stop offset="0%" stop-color="var(--beam)" stop-opacity=".65"/><stop offset="100%" stop-color="var(--beam)" stop-opacity="0"/></radialGradient></defs>'
      +Object.entries(paths).map(([c,d])=>'<path'+(c==='glint'?' class="glintPath"':'')+' fill="var(--'+c+')" d="'+d+'"/>').join('')
      +'<polygon class="beaconBeam" points="211,21 96,4 96,36" fill="url(#beaconGrad)" shape-rendering="auto"/>'
      +'<circle class="beaconGlow" cx="211" cy="21" r="17" fill="url(#beaconHalo)" shape-rendering="auto"/></svg>'
  }
  return { sprite, landscape }
})()
