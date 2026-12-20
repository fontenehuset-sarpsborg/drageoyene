// Layer over the lagoon. The cut of the grass and the inlay on the
// basalt share the same shallow arc, leaving a broad, quiet landing area.
let serial=0
export function roost():string{
 const key='roost-'+(++serial)+'-'
 const url=(name:string)=>'url(#'+key+name+')'
 const use=(name:string,x:number,y:number,a=0,w=1,h=w)=>
   `<use href="#${key+name}" transform="translate(${x} ${y}) rotate(${a}) scale(${w} ${h})"/>`
 const mirror=(art:string)=>`<g transform="translate(600) scale(-1 1)">${art}</g>`
 const brass=url('brass'),leaf=url('leaf'),fern=url('fern')
 const defs=`<defs>
  <linearGradient id="${key}basalt" x2="0" y2="1">
   <stop stop-color="#497289"/><stop offset=".54" stop-color="#255872"/><stop offset="1" stop-color="#163e57"/>
  </linearGradient>
  <linearGradient id="${key}brass" x2=".07" y2="1">
   <stop stop-color="#fffab4"/><stop offset=".28" stop-color="#ffda63"/><stop offset=".56" stop-color="#df892a"/>
   <stop offset=".76" stop-color="#ffc94c"/><stop offset="1" stop-color="#9b4b1c"/>
  </linearGradient>
  <radialGradient id="${key}meadow" cx=".46" cy=".38" r=".63">
   <stop stop-color="#e7f38b"/><stop offset=".46" stop-color="#b4dd61"/><stop offset=".8" stop-color="#77c654"/>
   <stop offset="1" stop-color="#3c9f56"/>
  </radialGradient>
  <linearGradient id="${key}moss" x2="0" y2="1">
   <stop stop-color="#75b138"/><stop offset=".49" stop-color="#3e944b"/><stop offset="1" stop-color="#13584f"/>
  </linearGradient>
  <linearGradient id="${key}leaf" x1=".3" y1="0" x2=".7" y2="1">
   <stop stop-color="#bfe956"/><stop offset=".36" stop-color="#69cd49"/><stop offset=".65" stop-color="#23a765"/>
   <stop offset="1" stop-color="#067574"/>
  </linearGradient>
  <linearGradient id="${key}fern" x1=".2" y1="0" x2=".9" y2="1">
   <stop stop-color="#d8ef67"/><stop offset=".46" stop-color="#68c54d"/><stop offset="1" stop-color="#207d62"/>
  </linearGradient>
  <radialGradient id="${key}glow">
   <stop stop-color="#fff7a1"/><stop offset=".36" stop-color="#ffe76d" stop-opacity=".5"/>
   <stop offset="1" stop-color="#fff377" stop-opacity="0"/>
  </radialGradient>
  <g id="${key}blade">
   <path fill="${leaf}" stroke="#105359" stroke-width="2.5"
    d="M0 0C-23 -6 -19 -40 -4 -59Q-1 -43 9 -34L5 -32L12 -29Q18 -10 0 0Z"/>
   <path fill="#e2ff87" opacity=".42" d="M-4 -54Q-11 -23 0 -3Q-26 -23 -4 -54"/>
   <path stroke="#38944e" fill="none" stroke-width="1.5" d="M0 -1Q-8 -17 -5 -43M-3 -11L-12 -18M-4 -19L6 -26"/>
  </g>
  <g id="${key}frond">
   <path d="M0 0Q-4 -33 -39 -50Q-28 -24 0 0Z" fill="#146654"/>
   <path d="M0 0Q-18 -31 -39 -50Q-4 -42 0 0Z" fill="${fern}"/>
   <path d="M-4 -7Q-22 -22 -30 -24Q-29 -13 -4 -7M-10 -16Q-29 -31 -37 -32Q-34 -22 -10 -16M-20 -28Q-36 -39 -44 -39Q-40 -32 -20 -28M-26 -36Q-37 -47 -47 -46Q-39 -38 -26 -36" fill="${fern}" stroke="#206c51" stroke-width="1.4"/>
   <path d="M-6 -10Q0 -32 -7 -39Q-14 -33 -6 -10M-14 -23Q-11 -45 -20 -48Q-23 -40 -14 -23M-24 -33Q-24 -53 -32 -55Q-31 -44 -24 -33M-34 -43Q-40 -59 -53 -56Q-45 -48 -34 -43" fill="${fern}" stroke="#227c52" stroke-width="1.4"/>
   <path stroke="#caf087" stroke-width="1.4" fill="none" d="M0 0Q-17 -31 -41 -50"/>
  </g>
  <g id="${key}flower">
   ${Array.from({length:5},(_,i)=>`<path transform="rotate(${72*i})" d="M0 1C-14 -9 -3 -17 0 -13C6 -18 12 -7 0 1Z" fill="currentColor" stroke="#783b32" stroke-width="1.2"/>`).join('')}
   <circle r="6" fill="#eb7225"/><circle cy="-1.8" r="4.5" fill="#ffdc45"/><circle cx="-1" cy="-3" r="1.7" fill="#fffcd7"/>
  </g>
  <path id="${key}grass" fill="#d9f776" d="M0 0L-9 -7Q-5 -7 -2 -4L-3 -12Q1 -10 2 -5L8 -8L5 -1Z"/>
  <g id="${key}spark">
   <circle r="13" fill="${url('glow')}"/>
   <path d="M0 -7Q1 -1 6 0Q1 1 0 7Q-1 1 -6 0Q-1 -1 0 -7Z" fill="#fffbd7"/>
  </g>
 </defs>`
 const canopy=`<path d="M-8 65Q15 44 39 27T124 -9" stroke="#573b31" stroke-width="7" fill="none"/>
  <path d="M-8 61Q15 40 39 25T124 -11" stroke="#bc8642" stroke-width="2.5" fill="none"/>
  ${use('blade',12,43,167,1.07)}${use('blade',39,25,147,.85,1.12)}
  ${use('blade',66,11,122,.9,1.01)}${use('blade',101,0,106,.72,.84)}
  <path d="M8 2Q31 45 69 24Q48 -2 8 2Z" fill="#0d7471" stroke="#15535c" stroke-width="2"/>
  ${use('blade',-8,-6,133,1.35,1.14)}${use('blade',50,-6,112,1.08,1)}
  <g color="#ff7c67">${use('flower',33,18,-17,.82)}${use('flower',48,9,12,.49)}</g>`
 const grove=`${use('blade',18,225,0,1.38,1.73)}${use('blade',21,239,50,1.14,1.22)}
  ${use('frond',33,227,57,.97,1.23)}${use('blade',40,219,66,.77,1.03)}
  ${use('blade',77,210,49,.6,.66)}${use('blade',74,215,82,.61,.73)}
  ${use('frond',30,237,38,1.34,1.6)}`
 const framing='<g transform="scale(.89 .86)">'+canopy+'</g>'+mirror(`<g transform="translate(-12 4) scale(.86 .93)">${canopy}</g>`)
   +grove+mirror(`<g transform="translate(-8 -6) scale(.95 1.04)">${grove}</g>`)
 const edge=`<path fill="${url('basalt')}" d="M0 243H600V320H0Z"/>
  <path fill="#153952" opacity=".76" d="M0 298L45 266L61 304L106 288L134 320H0M166 320L183 297L214 320M425 320L441 299L454 320M492 320L529 289L541 311L568 276L600 296V320"/>
  <path fill="#6bb6bc" opacity=".4" d="M58 318L79 291L105 286L90 308ZM158 319L194 298L168 319ZM482 320L506 307L529 290L507 319ZM550 302L567 277L570 288Z"/>
  <path d="M-10 267Q300 333 610 267" stroke="#112f4a" stroke-width="14" fill="none"/>
  <path d="M-10 267Q300 333 610 267" stroke="${brass}" stroke-width="9" fill="none"/>
  <path d="M-10 266Q300 332 610 266" stroke="#ffec92" stroke-width="2" fill="none"/>`
 const scroll=`<path d="M303 298C225 298 207 323 164 309C145 302 164 286 174 297C181 307 164 309 163 300M273 301Q237 318 209 312M160 307Q147 298 122 298Q130 312 160 307" fill="none" stroke="${brass}" stroke-width="4.2"/>
  <path fill="#ffde6c" d="M294 304Q272 322 251 317Q263 307 294 304M112 294L122 297L109 300L101 295Z"/>`
 const brooch=`<path fill="${brass}" stroke="#683d29" stroke-width="2" d="M300 288L327 301L300 319L273 301Z"/>
  <path d="M300 293L317 301L300 313L283 301Z" fill="#146475" stroke="#ffe99b" stroke-width="2"/>
  <path fill="#36ecb2" d="M300 295L311 302L300 309L289 302Z"/>
  <path fill="#eaffbf" d="M300 295L311 302L300 301L289 302Z"/>`
 const turf=`<path fill="${url('moss')}" stroke="#17594f" stroke-width="3"
   d="M-5 215Q261 161 605 215V268Q584 277 554 272Q531 292 501 283Q475 296 452 289Q423 300 385 292Q365 305 335 297Q280 307 251 296Q225 301 196 291Q160 300 128 285Q104 295 76 279Q46 286 28 270Q14 274 -5 266Z"/>
  <path fill="${url('meadow')}" stroke="#96e04d" stroke-width="2.7"
   d="M-8 225Q49 202 122 201Q148 192 189 195Q218 189 265 192Q306 186 336 192Q363 189 400 194Q445 191 483 200Q543 200 608 225V254Q573 269 530 265Q493 281 439 277Q402 291 345 285Q299 293 246 285Q194 290 155 277Q111 279 75 265Q15 264 -8 248Z"/>
  <path fill="#ecffad" opacity=".7" d="M40 215Q166 184 304 192Q445 192 553 214Q323 183 40 215Z"/>
  <path fill="#ffffb3" opacity=".32" d="M124 220Q201 197 401 209Q239 204 124 220M343 219Q407 215 463 231Q414 221 343 219"/>
  <path fill="#479f4c" opacity=".23" d="M4 248Q70 276 168 265Q222 285 339 278Q466 273 497 258Q516 267 600 249Q571 266 528 265Q493 281 439 277Q402 291 345 285Q299 293 246 285Q194 290 155 277Q111 279 75 265Q15 264 4 248Z"/>
  ${[[83,220,1],[126,206,.8],[164,211,.5],[229,196,.76],[268,206,.44],[360,203,.6],[443,207,.56],[488,211,.75],[532,219,.91],[114,265,.73],[198,279,.62],[277,281,.45],[415,276,.67],[503,268,.92]].map(([x,y,s])=>use('grass',x,y,0,s)).join('')}
  <path d="M160 209h7m11 0h16m110 -6h19m10 1h7m94 7h18m-42 4h8M142 264h17m62 4h7m158 0h19m58 -6h8" fill="none" stroke="#ffffb7" stroke-width="3" opacity=".54"/>
`
 const border=(color:string)=>`${use('blade',1,280,37,1.29,1.5)}${use('frond',8,293,82,1,1.08)}
   ${use('blade',39,295,69,.9,1.08)}${use('blade',62,308,89,.98,1.22)}
   ${use('blade',6,320,65,1.47,1.63)}${use('blade',22,313,120,1.23,1.19)}
   <g color="${color}">${use('flower',45,279,-7,1.31)}${use('flower',12,254,12,.98)}</g>
   <g color="#fffbdc">${use('flower',83,289,14,.84)}${use('flower',101,301,-8,.51)}${use('flower',20,300,9,.67)}</g>`
 const pollen=[[45,116,1],[92,85,.6],[121,132,.85],[215,54,.78],[400,104,.74],[518,114,.94],[561,73,.76],[476,149,.66]]
 return `<svg xmlns="http://www.w3.org/2000/svg" class="roost" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">
  ${defs+framing+edge+turf+scroll+mirror(scroll)+brooch+border('#ff735a')+mirror('<g transform="translate(-7 9) scale(.96 .96)">'+border('#ffae40')+'</g>')}
  ${pollen.map(([x,y,s])=>use('spark',x,y,0,s)).join('')}
 </svg>`
}

