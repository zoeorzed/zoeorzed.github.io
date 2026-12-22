// Original pixel drawings. Integer SVG coordinates keep the edges sharp at any scale.
const pixels = (() => {
  const sprites = {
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
    ],
    vault: [
      '   rrrrrrrrrrrrrr   ',
      '  roooooooooooooor  ',
      ' rroooooooooooooorr ',
      ' rryyyyyyyyyyyyyyrr ',
      ' rrooooooyyooooooor ',
      ' rrrrrrrrrrrrrrrrrr ',
      ' roooooooyyooooooor ',
      ' rooooooykkyoooooor ',
      ' roooooooyyooooooor ',
      ' roooooooooooooooor ',
      ' rhhhhhhhhhhhhhhhhr ',
      ' roooooooooooooooor ',
      ' roooooooooooooooor ',
      '  rrrrrrrrrrrrrrrr  ',
      '   rr          rr   '
    ],
    mirror: [
      '     pppppppppp     ',
      '   ppuuuuuuuuuupp   ',
      '  puuaaaaaaaaaauup  ',
      '  puawwaaaaaaaauup  ',
      '  puawaaayaaaaauup  ',
      '  puaaaayyyaaaauup  ',
      '  puaaaaayaaaaauup  ',
      '  puaaaaaaaawwauup  ',
      '  puaaaaaaaaaaauup  ',
      '  puuaaaaaaaaaauup  ',
      '   ppuuuuuuuuuupp   ',
      '     pppppppppp     ',
      '        pvvp        ',
      '      ppvvvvpp      ',
      '     pppppppppp     '
    ]
  }
  const palette = { g:'#194c40', m:'#36a87c', l:'#97e1a8', w:'#fffcea', y:'#ffd467', o:'#ff9146',
    r:'#9b4125', k:'#243243', h:'#ffd0a5', p:'#453675', u:'#c8b5ff', v:'#8874dc', b:'#648cbb', a:'#b4d5ee' }

  function sprite(name) {
    const rows = Object.hasOwn(sprites,name) ? sprites[name] : sprites.book
    let svg = '<svg class="pixel" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges">'
    rows.forEach((row,y) => [...row].forEach((key,x) => {
      if (palette[key]) svg += '<rect x="'+ x +'" y="'+ (y+2) +'" width="1" height="1" fill="'+palette[key]+'"/>'
    }))
    return svg + '</svg>'
  }

  function landscape() {
    const width = 270, height = 56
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
      box(153-r,17+y,2*r+1,1,'sun')
    }
    for (const [x,y,w] of [[40,24,24],[105,12,20],[182,16,26],[221,9,14],[119,21,18],[161,19,13]]) {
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
    ridge([[0,57],[70,51],[95,45],[125,49],[153,46],[186,41],[223,45],[270,33]],'meadow',.35)
    for(const [x,y,h] of [[69,51,17],[84,48,23],[94,48,15],[110,48,18],[118,49,11],[174,44,14],[215,44,24],[227,46,33],[244,40,22]]) pine(x,y,h,'forest','pine')
    // The little log cabin and the footpath.
    box(187,33,18,10,'wood');box(188,34,8,8,'wall')
    box(201,25,3,7,'wood');box(200,24,5,2,'roof')
    for(let i=0;i<8;i++) {
      box(192-i,26+i,12+i*2,1,'roof')
      box(192-i,26+i,11+i*2,1,'tile')
      box(192-i,26+i,1+i*2,1,'roof')
      if(i>1) box(194-i,26+i,2*i-3,1,'wall')
    }
    box(191,32,3,2,'wood');box(191,37,3,6,'wood')
    box(198,36,2,3,'sun');box(201,36,2,3,'sun')
    for(let i=0;i<14;i++) box(191-Math.round(i*1.9+Math.sin(i*.65)*3),43+i,3+Math.floor(i*.55),1,'path')
    ridge([[0,58],[74,55],[104,51],[138,55],[151,57],[174,59],[201,50],[236,45],[270,40]],'pine',.45)
    for(const [x,y,h] of [[58,57,19],[95,58,17],[103,56,26],[125,57,13],[222,55,21],[240,51,36],[253,50,25],[266,53,39]]) pine(x,y,h,'ink','forest')
    for(const [x,y] of [[128,12],[134,8],[143,10]]) {
      box(x,y,2,1,'ink');box(x+2,y+1,1,1,'ink');box(x+3,y,2,1,'ink')
    }
    const paths = {}
    canvas.forEach((row,y) => {
      for(let x=0;x<width;) {
        const start=x, c=row[x++]
        while(row[x]===c) x++
        if(c) paths[c]=(paths[c]||'')+'M'+start+' '+y+'h'+(x-start)+'v1H'+start+'Z'
      }
    })
    return '<svg viewBox="0 0 270 56" shape-rendering="crispEdges">'+Object.entries(paths)
      .map(([c,d])=>'<path fill="var(--'+c+')" d="'+d+'"/>').join('')+'</svg>'
  }
  return { sprite, landscape }
})()
