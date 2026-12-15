// Original pixel drawings matching Personal Hub's crisp integer SVG aesthetic.
const art = (() => {
  const sprites = {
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
    ]
  }
  const palette = {
    g:'#194c40', m:'#36a87c', l:'#97e1a8', w:'#fffcea', y:'#ffd467', o:'#ff9146',
    r:'#9b4125', k:'#243243', h:'#ffd0a5', b:'#648cbb', a:'#b4d5ee',
    d:'#4a3428', t:'#967054', f:'#e5d3bc', c:'#a33b52'
  }

  function sprite(name, cls='pixel') {
    const rows = Object.hasOwn(sprites, name) ? sprites[name] : sprites.curio
    let svg = `<svg class="${cls}" viewBox="0 0 20 20" aria-hidden="true" shape-rendering="crispEdges">`
    rows.forEach((row, y) => [...row].forEach((key, x) => {
      if (palette[key]) svg += `<rect x="${x}" y="${y+2}" width="1" height="1" fill="${palette[key]}"/>`
    }))
    return svg + '</svg>'
  }

  function beaconScene() {
    return `<svg class="sceneSvg" viewBox="0 0 240 112" aria-hidden="true">
      <defs>
        <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--sky)"/>
          <stop offset="100%" stop-color="var(--mist)"/>
        </linearGradient>
        <linearGradient id="cBeam" x1="1" y1=".5" x2="0" y2=".5">
          <stop offset="0%" stop-color="var(--beam)" stop-opacity=".7"/>
          <stop offset="100%" stop-color="var(--beam)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="240" height="112" fill="url(#cSky)"/>
      <circle cx="62" cy="34" r="14" fill="var(--sun)" opacity=".92"/>
      <path d="M0 78 L46 46 L94 64 L144 40 L196 58 L240 44 L240 112 L0 112 Z" fill="var(--far)"/>
      <path d="M0 84 L58 60 L122 76 L176 54 L240 70 L240 112 L0 112 Z" fill="var(--hill)"/>
      <rect y="76" width="240" height="36" fill="var(--lake)"/>
      <rect y="76" width="240" height="2" fill="var(--glint)" opacity=".75"/>
      <rect x="44" y="84" width="38" height="2" rx="1" fill="var(--glint)" opacity=".65"/>
      <rect x="52" y="92" width="22" height="2" rx="1" fill="var(--glint)" opacity=".45"/>
      <rect x="130" y="88" width="44" height="2" rx="1" fill="var(--water)" opacity=".7"/>
      <path d="M150 78 Q186 64 240 72 L240 112 L134 112 Z" fill="var(--forest)"/>
      <polygon points="184,38 78,16 78,54" fill="url(#cBeam)" class="sceneBeam"/>
      <rect x="179" y="42" width="10" height="32" fill="var(--cream)"/>
      <rect x="179" y="50" width="10" height="7" fill="var(--tile)"/>
      <rect x="176" y="34" width="16" height="8" rx="1" fill="var(--ink)"/>
      <rect x="179" y="35" width="10" height="6" fill="var(--sun)"/>
      <polygon points="175,34 184,24 193,34" fill="var(--tile)"/>
      <rect x="195" y="62" width="18" height="12" fill="var(--cream)"/>
      <polygon points="193,62 204,54 215,62" fill="var(--roof)"/>
      <rect x="202" y="66" width="4" height="8" fill="var(--ink)"/>
      <polygon points="164,86 171,62 178,86" fill="var(--pine)"/>
      <polygon points="216,86 224,56 232,86" fill="var(--pine)"/>
    </svg>`
  }

  const presets = [
    { id: 'wolf', label: 'Lance 像素立绘', bg: 'linear-gradient(135deg, color-mix(in srgb, #2966a8 16%, var(--soft)), var(--sky))', render: () => sprite('wolf', 'presetPixel') },
    { id: 'amicus', label: 'Amicus 像素立绘', bg: 'linear-gradient(135deg, color-mix(in srgb, #b95019 16%, var(--soft)), color-mix(in srgb, var(--sun) 26%, var(--paper)))', render: () => sprite('amicus', 'presetPixel') },
    { id: 'beacon', label: '湖畔灯塔微景', bg: 'var(--sky)', render: beaconScene, full: true },
    { id: 'curio', label: '展厅星光画框', bg: 'linear-gradient(135deg, var(--pale), var(--soft))', render: () => sprite('curio', 'presetPixel') }
  ]

  function preset(id) {
    return presets.find(p => p.id === id) || presets[0]
  }

  return { sprite, presets, preset }
})()
