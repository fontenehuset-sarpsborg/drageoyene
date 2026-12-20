// Shared vector sprite for the arena. The same artwork is used on spells,
// targeting rings and team cards. Keep the controls' text in the host UI.
// Mount defs once in the document. Keep it at zero size, since display:none
// on an ancestor disables gradient paint servers in Chromium and WebKit.
const ink='#101c39'
const ramps={
  gold:['ffffe5','ffe969','ffac24','bc5007'],
  metal:['fff','d9fff9','73cfff','5983c6'],
  flame:['ffef4c','ff9d0b','ff4117','be0d36'],
  heat:['fffdec','fff24e','ffac04'],
  ruby:['ffbb75','ff574c','eb205d','9f0b4c'],
  tide:['bfffff','41f6fd','2198ef','2347a5'],
  foam:['fff','adfff8','39d8ff'],
  sprout:['f3ff98','b3f52e','51cd28','098261'],
  fern:['a0f587','43c741','00845c'],
  flash:['fffde5','fff77b','ffcf13','ff7800'],
  ash:['fff4e4','ebdffd','a0a3cc','625b92'],
  shade:['c1adf8','8360cb','3d2f7c','151633'],
  night:['b0afff','755cef','4c2799','2f1853'],
  soul:['ffffff','7fffee','3bddff','5570f0'],
  prism:['ffe4c5','ff8af5','c143f4','7533ac']
}

function gradient([key,colors]){
  const stops=colors.map((hex,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="#'+hex+'"/>')
  return '<linearGradient id="a5-paint-'+key+'" x1="36%" y1="0%" x2="56%" y2="100%">'+stops.join('')+'</linearGradient>'
}

const color=k=>Object.hasOwn(ramps,k)?'url(#a5-paint-'+k+') #'+ramps[k][1]:k
const paint=(fill,edge,width)=>'fill="'+color(fill)+'" stroke="'+(edge?color(edge):'none')+'" stroke-width="'+width+'"'
const path=(d,fill,edge,width=3.2)=>'<path d="'+d+'" '+paint(fill,edge,width)+'/>'
const line=(d,edge,width=2)=>path(d,'none',edge,width)
const disk=(x,y,r,fill,edge,width=3.2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+paint(fill,edge,width)+'/>'
const mirror=parts=>parts+'<g transform="translate(64 0) scale(-1 1)">'+parts+'</g>'
const star=(x,y,r,fill='#fff')=>'<g transform="translate('+x+' '+y+') scale('+(r/8)+')">'+path('M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z',fill)+'</g>'

const art={
  attack:
    path('M13 51L9 47L21 34L30 43L17 55Z','night',ink)+
    line('M12 46L18 51M16 42L22 47','#ffcf5a',2.5)+
    disk(10,54,6.8,'gold',ink)+disk(10,54,3,'tide','#643c42',1.5)+
    path('M17 34L42 9L60 4L55 22L30 47Z','metal',ink)+
    path('M21 34L43 11L57 7L23 40Z','#fff')+
    path('M24 40L57 7L50 21L29 44Z','#5380c0')+
    path('M30 38L57 7L50 21Z','#9ce5ff')+
    path('M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z','gold',ink)+
    line('M13 30L18 30L21 34M31 43L34 46','#fffbd2',2.3)+
    path('M17 40L18 33L26 31L33 38L31 46L24 47Z','gold','#41243e',2.3)+
    path('M20 39L25 34L30 39L25 44Z','tide','#304878',1.7)+
    star(43,13,7.5),

  mark:
    disk(32,32,24,'ruby',ink)+
    disk(32,32,18,'metal','#93223e',1.7)+
    disk(32,32,12,'ruby','#5b2241',2)+
    disk(32,32,5,'flash')+
    line('M20 15Q25 11 34 11M45 48L48 45','#ffecc5',2.5)+
    [0,90,180,270].map(a=>'<g transform="rotate('+a+' 32 32)">'+
      path('M27 4L37 4L35 14L32 21L29 14Z','gold',ink,2.8)+
      path('M29 6L32 6V16Z','#fff')+'</g>').join(''),

  fire:
    path('M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z','flame',ink)+
    path('M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z','#fff399')+
    path('M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z','heat')+
    path('M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z','#fffde1')+
    path('M12 11Q9 14 10 21Q18 17 17 8Z','heat',ink,2.4),

  water:
    path('M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z','tide',ink)+
    path('M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z','#e7fffe')+
    path('M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z','foam')+
    path('M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z','#fff')+
    line('M23 28Q19 32 19 36','#fff',5.6)+
    disk(26,22,2.2,'#fff')+star(43,39,6),

  nature:
    path('M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z','sprout',ink)+
    path('M16 45Q37 25 52 13Q42 60 16 45Z','fern')+
    path('M13 38C16 17 37 19 52 9Q11 15 13 38Z','#fff6a9')+
    path('M8 58Q16 33 48 15Q23 36 12 58Z','#fff1a2','#194e44',1.8)+
    path('M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z','#fff698')+
    star(41,14,6.4),

  electric:
    path('M35 4H56L39 24H57L14 61L24 38H6Z','gold',ink,3.8)+
    path('M36 7H49L29 29H46L20 53L28 35H12Z','flash')+
    path('M36 7H49L40 10L12 35Z','#fff')+
    path('M31 30L46 28L22 50Z','#ffffae')+
    path('M14 11L21 10L17 18L10 21Z','heat',ink,2)+
    path('M44 48L53 43L51 52L41 56Z','heat',ink,2),

  smoke:
    path('M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z','ash',ink)+
    path('M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z','#fff')+
    path('M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z','#fffaf1')+
    path('M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z','#68669f')+
    path('M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z','#fff')+
    path('M26 51Q39 53 45 48Q45 53 26 51Z','#d1dbff'),

  dark:
    path('M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z','shade',ink)+
    path('M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z','#c1ecff')+
    path('M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z','soul')+
    path('M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z','soul',ink,2.6)+
    star(43,20,7.5)+star(54,31,4)+star(22,46,5.8),

  // Embertail. A phoenix rises from a four-pronged flame.
  ember:
    mirror(path('M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z','flame',ink,3)+
      path('M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z','heat'))+
    path('M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z','flame',ink,2.8)+
    path('M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z','heat')+
    path('M32 19L37 21L35 23Z',ink)+star(32,42,7),

  // Reedwing. The spring pours out around the healing sigil.
  brook:
    path('M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z','tide',ink)+
    mirror(path('M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z','tide',ink,2.5)+
      path('M7 28Q13 33 21 29L25 44Q11 40 7 28Z','foam')+
      path('M11 47Q22 51 29 46L30 53Q17 54 11 47Z','#caffff'))+
    path('M25 11H39V22H49V35H39V46H25V35H15V22H25Z','foam','#124680',3)+
    path('M28 14H36V25H46V30H18V25H28Z','#fff')+star(20,14,6,'#e8fff8'),

  // Mossback. A pointed leaf grows over a thick brass rampart.
  fern:
    path('M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z','gold',ink,3.8)+
    path('M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z','fern','#503736',2.8)+
    path('M32 12L50 20Q45 42 32 53Z','#116959')+
    path('M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z','sprout','#154f42',2.5)+
    path('M32 15Q30 26 32 43Q22 25 32 15Z','#fffcc2')+
    mirror(path('M16 27Q19 36 30 40Q25 32 16 27Z','#cfff69'))+
    line('M9 16L30 7M55 16L53 27','#fff7d0',2.4)+star(16,14,6),

  // Voltclaw. Forked lightning splits a blue storm cloud.
  voltclaw:
    path('M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z','shade',ink)+
    path('M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z','metal')+
    path('M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z','gold',ink,3)+
    path('M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z','flash')+
    path('M29 15L35 14L27 29L22 29Z','#fff')+star(33,31,8),

  // Ashdrift. A cloud of ash crosses the eye.
  ashdrift:
    path('M3 31C18 6 46 6 61 31Q31 63 3 31Z','ash',ink)+
    disk(32,29,15,'shade',ink,2.5)+disk(32,29,8,'#2c2043')+
    path('M8 28Q28 14 54 25Q28 5 8 28Z','#fff3cf')+
    star(27,23,6.5)+
    path('M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z','ash',ink,3)+
    path('M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z','#fff')+
    path('M16 48Q37 50 46 45Q39 53 16 48Z','#f7eefe'),

  // Cinderwing. A blazing stone overtakes a trail of cinders.
  cinderwing:
    path('M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z','flame',ink)+
    path('M9 36L29 17L24 30L55 11L35 40L13 52Z','heat')+
    path('M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z','shade','#712136',2.5)+
    path('M9 43L13 33L24 30L19 39Z','ruby')+
    path('M24 31L33 36L28 43L21 39Z','#ffc255')+
    path('M8 43L18 40L23 53L13 52Z','#6d2745')+
    line('M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41','#ff9734',2.3)+
    path('M45 49L60 31L53 52L43 57Z','flame',ink,2.6)+
    path('M7 17L22 6L10 24L5 24Z','heat',ink,2.5)+star(26,30,6),

  // Duskfire. A glowing core is just visible beneath obsidian.
  duskfire:
    path('M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z','ruby',ink,3.6)+
    path('M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z','heat')+
    path('M17 43L32 20L47 43L43 53L32 61L20 54Z','shade',ink,2.8)+
    path('M32 23L32 45L18 43Z','prism')+
    path('M32 23L46 43L32 46Z','#3e214f')+
    path('M20 45L32 46L33 58Z','#5e3479')+
    path('M32 23L31 42L27 43Z','#ffbac3')+star(28,32,6),

  // Nightveil. A crest of ghost flame wraps around the ward.
  nightveil:
    path('M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z','soul',ink,3.5)+
    path('M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z','night','#274579',2.5)+
    path('M32 14L49 19Q46 41 32 52Z','#251e4e')+
    path('M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z','soul')+
    path('M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z','#fff')+
    mirror(path('M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z','soul',ink,2.5))+
    star(15,17,6),

  // Wraith. Two silent eyes peer out through the moon's shadow.
  wraith:
    path('M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z','night',ink)+
    path('M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z','soul')+
    path('M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z','prism',ink,2)+
    path('M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z','shade',ink,2.8)+
    path('M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z','prism')+
    path('M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z','soul',ink,1.8)+
    star(35,26,6),

  // Nightbolt. A lightning blade parts two night wings.
  nightbolt:
    mirror(path('M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z','night',ink)+
      path('M7 15Q13 25 29 25L30 34Q16 31 7 15Z','prism')+
      path('M10 25Q20 34 29 34L28 40Q14 34 10 25Z','#a387ff'))+
    path('M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z','flash',ink,3.4)+
    path('M33 7L44 6L27 29L21 35Z','#fff')+
    path('M27 48L32 34L41 28Z','#fffabd')+
    star(33,21,6),

  // Umbracrown. A dark lunar disc crosses the solar corona.
  umbra:
    path('M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z','flash',ink,3)+
    disk(32,32,21,'gold','#ae4c2e',1.5)+
    disk(32,32,18.5,'prism','#fff3ad',2.3)+
    disk(34,30,16,'#2a154b')+
    path('M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z','#f3c4ff')+
    path('M15 34Q23 56 46 47Q22 62 15 34Z','#fff3b2')+
    path('M32 21L38 31L32 42L26 31Z','prism','#fdf3b4',1.8)+
    path('M32 23L32 33L27 31Z','#fff9df')+star(18,46,8)+star(45,16,5),

  // Signature spells. Match the shape to the action even at reserve size.
  'sig-ember':
    path('M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z','flame',ink)+
    path('M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z','heat')+
    path('M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z','shade',ink)+
    path('M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z','#612449')+
    path('M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z','flame','#7f1a39',2)+
    path('M20 32Q31 28 44 32L35 35L32 47L29 35Z','#fff899')+
    mirror(disk(8,28,3.8,'heat',ink,2)),

  'sig-brook':
    path('M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z','tide',ink)+
    path('M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z','#fff')+
    [14,32,50].map(x=>'<g transform="translate('+x+' '+(x===32?3:0)+')">'+
      path('M0 42Q-11 54 0 57Q11 55 0 42Z','foam',ink,2.6)+'</g>').join('')+
    path('M25 5H39V16H50V30H39V41H25V30H14V16H25Z','fern','#073c52',3.4)+
    path('M28 8H36V19H47V25H36V37H28V25H17V19H28Z','#eefff6'),

  'sig-fern':
    path('M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z','sprout',ink)+
    mirror(path('M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z','#fffbbe'))+
    path('M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z','fern','#123341',3)+
    path('M32 15L48 25Q46 44 32 54Z','#17574f')+
    path('M32 12L44 40L32 35L20 40Z','gold','#15403f',2.6)+
    path('M32 15V31L23 36Z','#fffbd3')+star(32,44,5),

  'sig-voltclaw':
    disk(32,32,22,'night',ink)+
    mirror(path('M20 5L3 36L13 34L9 54L25 25L15 28Z','gold',ink,3)+
      path('M17 14L7 33L14 32L19 29L11 31Z','#fffdeb'))+
    path('M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z','flash',ink,3)+
    path('M32 15L35 29L47 28L32 34L18 28L28 28Z','#ffffd2')+
    star(32,32,7)+disk(32,56,3.6,'flash',ink,2),

  'sig-ashdrift':
    path('M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z','ash',ink)+
    path('M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z','#fff')+
    path('M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z','sprout',ink)+
    mirror(path('M17 29L29 33Q29 42 22 41Q15 41 17 29Z','#332151'))+
    path('M32 37L36 45H28Z','#332151')+
    line('M27 51V56M37 51V56',ink,2.8)+
    path('M18 26Q22 15 40 18Q25 19 18 26Z','#ffffce'),

  'sig-cinderwing':
    path('M3 37Q6 12 42 3L24 18L30 18Z','flame',ink)+
    path('M26 61Q52 60 61 22L45 40L46 34Z','flame',ink)+
    path('M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z','flame',ink,3.5)+
    path('M8 55L26 32L25 38L54 13Q34 46 8 55Z','heat')+
    path('M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z','#fff581')+
    star(34,32,8),

  'sig-duskfire':
    path('M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z','ruby',ink,3)+
    path('M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z','heat')+
    path('M32 17L47 32L32 49L17 32Z','night','#761637',3)+
    path('M32 19L31 34L19 32ZM44 32L34 35L32 46Z','prism')+
    path('M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z','#fff5a2')+star(32,32,9),

  'sig-nightveil':
    path('M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z','night',ink)+
    path('M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z','soul')+
    path('M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z','#231744')+
    path('M31 27L47 29Q46 43 31 27Z','#84fff7')+
    path('M56 32L51 33L55 36Z','#a1fff9')+
    path('M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z','soul',ink,2.5)+
    star(42,31,5),

  'sig-wraith':
    [0,60,120,180,240,300].map(a=>'<g transform="rotate('+a+' 32 32)">'+
      path('M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z','soul',ink,2.7)+
      path('M32 5L32 27L29 21L25 16L32 19L29 11Z','#f6ffff')+'</g>').join('')+
    path('M32 18L44 25V39L32 46L20 39V25Z','tide','#1e3d72',3)+
    path('M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z','#fff'),

  'sig-nightbolt':
    path('M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z','night',ink)+
    path('M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z','#ce98ff')+
    path('M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z','flash',ink,3.5)+
    path('M30 12L57 30L43 34L20 37L31 27L48 32Z','#fffbde')+
    path('M46 35L27 51L36 37Z','#ff9421')+star(50,31,7),

  'sig-umbra':
    mirror(path('M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z','prism',ink)+
      path('M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z','#6037ae'))+
    path('M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z','ruby',ink,3)+
    path('M17 30Q18 19 28 26Q20 24 17 30Z','#fff0ce')+
    path('M17 8L27 12L32 3L37 12L47 8L42 19H22Z','gold',ink,2.7)+
    path('M21 49L32 55L43 49L32 61Z','gold',ink,2.6)+star(32,33,8,'#fff6d6')
}

export const defs='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none">'+
  '<defs>'+Object.entries(ramps).map(gradient).join('')+
  Object.entries(art).map(([id,body])=>'<g id="a5-icon-'+id+'" stroke-linecap="round" stroke-linejoin="round">'+body+'</g>').join('')+
  '</defs></svg>'

export function icon(key){
  const id=String(key).toLowerCase()
  if(!Object.hasOwn(art,id))return ''
  return '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+id+'"/></svg>'
}
