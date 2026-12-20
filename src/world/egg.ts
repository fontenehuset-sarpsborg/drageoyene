import {book,getLook} from '../lab/bloodline/spec'

// The crest recalls a dragon's tail, wings or signature ability. The shell
// itself borrows the same pigments as the model so it also reads at a glance.
const crests:Record<string,string>={
 Fire:'M1 -26Q19 -14 13 -4L20 -7Q25 16 2 23Q9 15 -2 1Q-2 11 -9 15L-7 22Q-27 11 -17 -9L-11 -2Q-2 -8 1 -26Z',
 Water:'M-24 12Q-15 13 -10 -3C-1 -32 25 -21 24 -7Q16 -16 10 -8C0 6 21 11 24 3C20 25 -10 24 -24 12Z',
 Nature:'M-12 19Q-34 -13 20 -23Q27 18 -5 20L9 -9Z',
 Dark:'M10 -22C-25 -27 -33 19 -2 23Q16 25 23 6C3 21 -18 -11 10 -22ZM11 -16L14 -7L22 -4L14 -1L11 7L8 -1L0 -4L8 -7Z',
 Electric:'M3 -24L20 -24L5 -6L19 -6L-10 25L-4 4H-20Z',
 Ice:'M0 -26L8 -6L22 -13L12 6L20 10L3 23L4 4L0 -8L-4 4L-3 23L-20 10L-12 6L-22 -13L-8 -6Z',
 Smoke:'M-21 21Q-4 15 -17 4C-35 -18 9 -34 19 -12C29 12 0 22 -7 4C-10 -7 6 -8 5 2Q15 -1 9 -9C1 -17 -17 -8 -8 5Q4 23 -21 21Z',
 Storm:'M-24 16C-22 -3 6 1 12 -11Q15 -20 4 -14Q17 -31 24 -14C29 1 -6 -1 -24 16ZM-14 21Q-1 4 23 4Q21 16 10 20Q15 8 -14 21Z',
 Earth:'M0 -23L22 -11L19 9L0 24L-19 9L-22 -11ZM0 -11L-11 -5L0 11L11 -5Z',
 Light:'M0 -26L6 -7L23 0L6 7L0 26L-6 7L-23 0L-6 -7Z',
 crown:'M-23 -14L-10 -4L0 -22L10 -4L23 -14L17 12H-17ZM-16 16H16L15 21H-15Z',
 bud:'M0 -24Q16 -14 5 4Q14 -12 23 -11Q23 9 6 14L0 22L-6 14Q-23 9 -23 -11Q-14 -12 -5 4Q-16 -14 0 -24Z',
 bell:'M-22 13Q-15 8 -15 -1Q-15 -15 -5 -16C-5 -27 5 -27 5 -16Q15 -15 15 -1Q15 8 22 13ZM-6 17H6Q0 30 -6 17Z',
 sun:'M0 -25L6 -13L18 -18L13 -6L25 0L13 6L18 18L6 13L0 25L-6 13L-18 18L-13 6L-25 0L-13 -6L-18 -18L-6 -13ZM0 -8A8 8 0 1 1 0 8A8 8 0 1 1 0 -8Z',
 droplet:'M0 -24C-9 -9 -19 -5 -18 6C-17 28 17 28 18 6Q19 -4 0 -24ZM-4 -5Q-11 7 -2 14Q-20 10 -4 -5Z',
 moth:'M0 -5Q-7 -19 -24 -21Q-26 -4 -15 2Q-25 8 -16 19Q-6 22 0 9Q6 22 16 19Q25 8 15 2Q26 -4 24 -21Q7 -19 0 -5ZM-17 -12L-6 -3L-17 -5ZM17 -12L17 -5L6 -3Z',
 burr:'M-21 -4Q-20 -14 -6 -15Q-4 -19 -9 -23L1 -24L5 -16Q19 -14 21 -4ZM-17 0H17Q18 15 0 23Q-18 15 -17 0Z',
 fox:'M-22 -22L-8 -13L8 -13L22 -22L18 -1L22 8L0 23L-22 8L-18 -1ZM-15 -3L-6 1L-3 9L-12 5ZM15 -3L12 5L3 9L6 1Z',
 hook:'M-7 -20H7L3 0Q6 16 15 1L9 0L21 -14Q27 17 6 22Q-14 23 -10 -4L-19 -1Z',
 feather:'M-18 21L-12 10Q-16 -19 20 -24L17 -10L6 -6L16 -5L11 6L-5 12L7 -8Z',
 comet:'M24 -23L16 -3Q16 17 0 18L-23 22L-11 9L-23 9L-1 -11L-1 -3ZM3 -3A8 8 0 1 0 4 -3Z',
 sprout:'M-2 22L-4 7Q-25 9 -23 -10Q-8 -10 0 1Q-1 -20 23 -22Q25 1 5 3L3 22Z',
 thorn:'M-14 22L-22 6L-15 8L-22 -7L-13 -3Q-13 -21 0 -22Q13 -21 13 -3L22 -7L15 8L22 6L14 22ZM0 -12L-5 -1L0 13L5 -1Z',
 fang:'M-23 -20L-2 -12L-7 20Q-24 5 -23 -20ZM23 -20L2 -12L7 20Q24 5 23 -20Z',
 paw:'M-14 12Q0 -16 14 12Q19 24 0 19Q-19 24 -14 12ZM-18 -9A5 7 0 1 0-17 -9ZM-7 -21A5 7 0 1 0-6 -21ZM6 -21A5 7 0 1 0 7 -21ZM18 -9A5 7 0 1 0 19 -9Z'
}
const seals:Record<string,string>={
 cinderwing:'feather',wraith:'Smoke',sunburst:'sun',tempest:'Storm',nightbolt:'Electric',
 brine:'Electric',briar:'bud',umbra:'crown',cinder:'Earth',opal:'droplet',aurora:'Light',
 star:'Light',sunroot:'sprout',skytide:'Storm',jade:'Nature',sprig:'sprout',flint:'fang',
 coral:'bell',acorn:'burr',orchid:'bud',comet:'comet',eclipse:'Dark',dew:'droplet',soot:'paw',
 thimble:'thorn',nettle:'Electric',moth:'moth',bell:'bell',hook:'hook',fox:'fox',lace:'Dark',
 rime:'fang',dawn:'feather',solstice:'sun'
}
const gleam='M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10Z'
const shell='M160 20C126 20 99 73 99 107C99 144 124 166 160 166C196 166 221 144 221 107C221 73 194 20 160 20Z'
const split='M97 72L117 61L129 70L145 57L157 67L180 51L187 66L205 58L224 75'
const both=(art:string)=>art+'<g transform="translate(320) scale(-1 1)">'+art+'</g>'
const star=(x:number,y:number,r:number,c='#fff6ac')=>`<path transform="translate(${x} ${y}) scale(${r/10})" d="${gleam}" fill="${c}"/>`

export function nestIcon():string{
 return `<svg class="nestIcon" viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke="#13294a" stroke-linejoin="round" stroke-width="3.3">
  <path fill="#4aaf84" d="M26 56Q5 53 4 31Q16 32 23 42M38 56Q59 53 60 31Q48 32 41 42"/>
  <path fill="#ffac26" d="M32 4C17 4 4 49 32 49C60 49 47 4 32 4Z"/>
  <path fill="#ffe380" stroke="none" d="M34 6C25 3 17 19 17 32Q31 34 34 6Z"/>
  <path fill="#fffbdc" stroke-width="2" d="M32 14L36 24L44 27L36 31L32 39L28 31L20 27L28 24Z"/>
  <path fill="#cb6d1e" d="M6 40Q32 49 58 40Q55 58 32 59Q9 58 6 40Z"/>
  <path fill="none" stroke="#ffdc6a" d="M11 45Q31 56 52 46M16 51Q31 45 48 51"/>
  <path fill="#60f8ec" stroke-width="2.5" d="M32 41L40 49L32 58L24 49Z"/>
 </svg>`
}

export function eggArt(id:string,stage:number,uid:string='egg'):string{
 if(!Object.hasOwn(book,id))id='ember'
 const s=getLook(id),d=book[id]
 const symbol=crests[seals[id]||d.elements[0]]
 const k=Math.max(0,Math.min(4,Math.floor(stage)||0))
 const key='nest-'+uid.replace(/[^a-zA-Z0-9_-]/g,'_')+'-'
 const ink='#142645'
 const ref=(name:string)=>'url(#'+key+name+')'
 const use=(name:string,transform='')=>`<use href="#${key+name}" transform="${transform}"/>`
 const grad=(name:string,colors:string[],radial=false)=>{
   const tag=radial?'radialGradient':'linearGradient'
   const axis=radial?'cx="30%" cy="22%" r="79%"':'x1="0" x2="0" y1="0" y2="1"'
   const stops=colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')
   return `<${tag} id="${key+name}" ${axis}>${stops}</${tag}>`
 }
 const gold=ref('gold'),reed=ref('reed'),lime=ref('frond'),paint=ref('paint'),fire=ref('fire')
 const halo=ref('halo')
 const defs=`<defs>
   ${grad('gold',['#ffffbf','#ffd360','#e98a1f','#a04618','#ffb332'])}
   ${grad('reed',['#ffdf70','#db8327','#87371a','#501f20'])}
   ${grad('frond',['#cbf672','#69c459','#158572','#085667'])}
   ${grad('paint',[s.belly,s.light,s.main,s.shadow,s.ink],true)}
   ${grad('fire',['#ffffff',s.glow,s.accent])}
   <radialGradient id="${key}halo"><stop stop-color="#fff8b3"/><stop offset=".45" stop-color="${s.glow}" stop-opacity=".58"/><stop offset="1" stop-color="${s.accent}" stop-opacity="0"/></radialGradient>
   <clipPath id="${key}shell"><path d="${shell}"/></clipPath>
   <clipPath id="${key}lid"><path d="${split}V0H97Z"/></clipPath>
   <clipPath id="${key}cup"><path d="${split}V176H97Z"/></clipPath>
   <g id="${key}leaf">
    <path fill="${lime}" d="M0 0Q-27 -1 -35 -41Q-4 -39 0 0Z" stroke="${ink}" stroke-width="2.4"/>
    <path fill="#b9ff87" opacity=".64" d="M0 0L-30 -36Q-7 -26 0 0Z"/>
    <path fill="none" stroke="#156957" stroke-width="1.4" d="M0 0L-30 -36M-7 -9L-18 -12M-16 -20L-18 -28"/>
   </g>
  </defs>`
 const shore=`<ellipse fill="${halo}" opacity="${.37+.145*k}" cx="160" cy="99" rx="142" ry="102"/>
  <ellipse cx="160" cy="175" rx="148" ry="28" fill="#2bdbe5" opacity=".19"/>
  <ellipse cx="160" cy="177" rx="124" ry="19" fill="#001335" opacity=".48"/>
  <g stroke="#71fff0" fill="none" stroke-width="1.8" opacity=".8">
   <path d="M49 158C-18 170 16 191 91 197M109 201Q174 208 230 199M251 194C316 187 331 168 268 159"/>
   <path d="M13 159L29 158M36 182L60 185M261 182L298 174M241 202L252 201M274 157L298 159"/>
  </g>${both(
    use('leaf','translate(82 158) rotate(-35) scale(1.21)')+
    use('leaf','translate(93 157) rotate(18) scale(1.38)')+
    use('leaf','translate(111 153) rotate(50) scale(.94 1.24)')+
    use('leaf','translate(80 161) rotate(-5) scale(1.11)')+
    '<path fill="#ffd143" stroke="#743019" stroke-width="2" d="M66 123Q49 120 48 108Q65 107 66 123Z"/>'
  )}
  <ellipse cx="160" cy="149" rx="98" ry="28" fill="${reed}" stroke="${ink}" stroke-width="4"/>
  <ellipse cx="160" cy="148" rx="88" ry="20" fill="#662820" stroke="#ffda75" stroke-width="2.7"/>
  <ellipse cx="160" cy="150" rx="78" ry="15" fill="${halo}"/>`
 // Broad swept side markings repeat the element along the egg's curvature.
 const flank={
   Electric:'M93 71L125 90L109 91L128 116L95 100Z',
   Storm:'M90 91Q125 58 127 94Q114 77 98 109Q121 92 123 109Q99 106 94 143Z',
   Water:'M94 63Q124 77 112 95Q109 82 102 90Q100 116 127 102Q113 129 94 106Z',
   Nature:'M94 45Q114 55 118 83Q104 78 94 69M94 88Q120 90 123 116Q102 114 94 88Z',
   Fire:'M93 49Q118 65 113 89Q120 88 121 77Q131 109 94 120Q111 92 93 81Z',
   Smoke:'M93 79Q122 60 122 88Q122 103 112 95Q122 77 106 84Q100 99 124 113Q97 122 93 96Z',
   Dark:'M90 57L120 79L115 88L92 79M96 87L124 107L118 115L92 101Z',
   Ice:'M94 63L113 77L106 90L95 79M95 85L125 102L114 117L94 109Z',
   Earth:'M92 63L116 72L116 91L92 81M92 89L120 98L124 115L92 106Z',
   Light:'M93 82L106 76L110 63L114 77L123 85L112 89L106 109L102 89Z'
 }[d.elements[1]||d.elements[0]]
 const stars=Array.from({length:s.tier+1},(_,i)=>{
   const dx=(i-s.tier/2)*11
   return star(160+dx,42+dx*dx/100,5)
 }).join('')
 const egg=`<path d="${shell}" fill="${paint}" stroke="${ink}" stroke-width="4"/>
  <g clip-path="${ref('shell')}">
   <path fill="${s.accent}" opacity=".6" d="M88 40Q160 86 232 40V48Q160 98 88 48ZM89 100Q160 172 231 100V183H89Z"/>
   ${both(`<path fill="${s.membrane}" opacity=".86" stroke="${s.ink}" stroke-width="1.7" d="${flank}"/>
    <path d="M105 101Q114 113 126 119L121 131L109 125Z" fill="${s.light}"/>
    <circle cx="122" cy="76" r="3.2" fill="${s.glow}"/>`)}
   <path d="M84 91Q107 122 135 124L160 139L185 124Q213 122 236 91L239 141L160 158L81 146Z" fill="${s.ink}" opacity=".89"/>
   <path d="M89 103Q120 136 160 137Q200 136 231 103L215 136L160 155L105 136Z" fill="${gold}"/>
   <path d="M110 98Q111 41 154 23C101 25 86 111 117 135Z" fill="#fffed2" opacity=".24"/>
   <path d="M173 23Q215 66 204 113Q200 138 157 157Q227 155 229 104L200 31Z" fill="#0e1f57" opacity=".24"/>
   <path d="M187 34Q212 55 217 99" fill="none" stroke="${s.glow}" opacity=".56" stroke-width="3.5"/>
  </g>
  ${stars}
  <g transform="translate(159 97)">
   <path d="M0 -37L14 -27L28 -23L32 4L22 24L0 36L-22 24L-32 4L-28 -23L-14 -27Z" fill="${gold}" stroke="${s.ink}" stroke-width="2.8"/>
   <circle r="27.6" fill="${s.shadow}" stroke="#fff9b1" stroke-width="1.8"/>
   <circle r="24" fill="${s.ink}" opacity=".7"/>
   <path d="${symbol}" fill-rule="evenodd" fill="${fire}" stroke="${s.ink}" stroke-width="1.35" transform="scale(.89)"/>
   <path d="M-26 -2Q-21 -26 2 -26Q-21 -23 -26 -2" fill="#fff" opacity=".54"/>
  </g>
  <path d="M121 56Q131 35 146 34Q151 39 140 45Q132 51 126 58Z" fill="#fffdf4" opacity=".84"/>
  <circle cx="119" cy="64" r="3.1" fill="#fff" opacity=".83"/>
  ${star(184,71,6,'#fff')}`
 const fracture=k===1?'M101 71L117 61L129 70L145 57':split+'M129 70L131 83L123 94M180 51L177 40L186 34M187 66L195 89L189 99'
 const cracks=`<g fill="none" clip-path="${ref('shell')}">
   <path d="${fracture}" stroke="${s.ink}" stroke-width="${3+k}"/>
   <path d="${fracture}" stroke="#ffbd32" opacity=".44" stroke-width="${5+k}"/>
   <path d="${fracture}" stroke="#fffbd5" stroke-width="${1+k}"/>
  </g>`
 const half=`<path d="M69 139Q92 103 134 131L129 167L76 160Z" fill="${s.ink}" stroke="${s.glow}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124L126 163Q85 174 65 122Z" fill="${paint}" stroke="${s.ink}" stroke-width="3"/>
   <path d="M65 122L80 136L95 118L105 141L130 124" stroke="#fff4ae" fill="none" stroke-width="3"/>
   <path d="M80 146L111 153L122 146L120 166H97Z" fill="${gold}"/>`
 const subject=k===4?both(half):k===3?
   `<defs><g id="${key}body">${egg+cracks}</g></defs>
    <path d="M105 67Q159 8 216 62L217 84Q160 118 103 86Z" fill="#ffe686"/>
    <g clip-path="${ref('cup')}">${use('body')}</g>
    <g transform="translate(0 -13) rotate(-7 160 60)" clip-path="${ref('lid')}">${use('body')}</g>
    <path d="${split}" clip-path="${ref('shell')}" fill="none" stroke="#fffce9" stroke-width="4"/>`:
   egg+(k?cracks:'')
 // Two opposing arcs meet at each link in the front braid.
 const links=Array.from({length:14},(_,i)=>{
   const x=(i-6.5)*13.2,y=170-x*x*.0026
   return `<g transform="translate(${160+x} ${y}) rotate(${-.30*x})">
    <path d="M-12 -8Q-5 -14 11 4L8 9Q2 -1 -12 -3Z" fill="${reed}" stroke="#703010" stroke-width="1.6"/>
    <path d="M-12 7Q-9 -3 8 -7L11 -3Q-2 1 -7 10Z" fill="${gold}" stroke="#793619" stroke-width="1.5"/>
   </g>`
 }).join('')
 const front=`<path d="M62 144Q156 191 258 144L235 180Q160 206 85 180Z" fill="${reed}" stroke="${ink}" stroke-width="4"/>
  <path d="M68 148Q160 186 252 148M81 174Q160 197 239 174" stroke="#ffbc44" stroke-width="4" fill="none"/>
  ${links}
  ${both(use('leaf','translate(108 178) rotate(-54) scale(.85)')+
    use('leaf','translate(97 178) rotate(-76) scale(.69)')+
    '<path d="M160 177Q118 192 94 168Q108 191 144 190L160 187Z" fill="'+gold+'" stroke="#632618" stroke-width="1.7"/>')}
  <path fill="${gold}" stroke="#59211d" stroke-width="2.5" d="M160 155L170 166L184 173L160 197L136 173L150 166Z"/>
  <path fill="${s.shadow}" stroke="#fff19b" stroke-width="1.3" d="M160 162L175 174L160 191L145 174Z"/>
  <path fill="${fire}" d="M160 164L169 173L160 187L151 173Z"/>
  ${star(160,172,8,'#fff')}`
 const light=k<2?'':Array.from({length:k===4?16:9},(_,i)=>{
   const angle=(i%2?1:-1)*(23+i*5)
   return `<path transform="rotate(${angle} 160 104)" d="M157 73L${146+i%3*4} ${4+i*2}L164 60Z" fill="${s.glow}" opacity="${.055*k}"/>`
 }).join('')
 const flecks=([ [64,67],[255,96],[224,32],[90,48],[245,59],[77,103],[132,21],[280,114],[53,90],[195,15] ]).slice(0,2+2*k).map(([x,y],i)=>
   star(x,y,i%2?5:8,i%3?s.glow:'#fff')+star(x+9,y+8,3,'#fff')).join('')
 const chips=k<3?'':[[90,70,-18],[231,77,39],[201,26,-12],[65,90,19],[255,48,52],[105,31,-42]]
   .slice(0,k===4?6:2).map(([x,y,r])=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M-6 -7L5 -2L1 9L-5 5Z" fill="${paint}" stroke="${s.glow}" stroke-width="1.6"/>`).join('')
 return `<svg class="nurseryEgg" viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
  ${defs+shore+light+subject+front+flecks+chips}
 </svg>`
}

