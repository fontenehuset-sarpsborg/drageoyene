import {defs,icon} from '../../docs/lab/arena/icons.mjs'
import {book,ids} from '../../docs/lab/bloodline/book.mjs'
export const name=(id:string)=>book[id].name
export const face=(id:string)=>'<i class="portrait" style="background-size:'+100*ids.length+'% 100%;background-position:'+100*ids.indexOf(id)/(ids.length-1)+'% center"></i>'
const colors={honey:['fffdda','fff15e','ffad1f','d84d12'],leaf:['edff9c','afe831','40af3f','178662'],fruit:['fff4d2','ff7778','f82856','991a57'],ink:['fffddc','a9eeff','5993e1','3d449e'],aqua:['f4ffdf','60ffff','07c2de','0078c3'],violet:['fff4ff','edaaff','9745ff','5328af'],cloud:['ffffff','ffffff','c1e5ff','749ade']}
const path=(d:string,c:string,w=2.6)=>'<path d="'+d+'" fill="'+(c in colors?'url(#cay'+c+')':c)+'" stroke-width="'+w+'"/>'
const orb=(x:number,y:number,r:number,c:string)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#cay'+c+')" stroke-width="2.4"/>'
const glass=(x:number,y:number)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="4.3" ry="2.5" transform="rotate(-36 '+x+' '+y+')" fill="#fffed8" stroke="none"/>'
const star=(x:number,y:number,r:number,c='honey')=>'<g transform="translate('+x+' '+y+') scale('+r/30+')">'+path('M0 -30L9 -10L29 -9L14 5L18 25L0 16L-18 25L-14 5L-29 -9L-9 -10Z',c,3.3)+'</g>'
const loop=(count:number,shape:string)=>Array.from({length:count},(_,i)=>'<g transform="rotate('+i*360/count+' 32 32)">'+shape+'</g>').join('')
const berry=path('M30 26Q29 11 12 6Q9 26 30 26L27 15Q39 0 54 8Q49 25 30 26','leaf')+
 orb(20,32,13,'fruit')+orb(43,32,13,'fruit')+orb(32,47,13,'fruit')+glass(16,27)+glass(39,27)+glass(28,42)
const sun=orb(32,32,18,'honey')+glass(25,24)+loop(8,path('M27 10L32 2L37 10Z','honey',2))
const cloud=path('M18 52C2 53 2 33 13 31Q11 21 22 21C28 4 53 13 51 30C62 30 66 52 49 52Z','cloud')
const wing=path('M7 53Q1 20 58 6Q58 22 43 26L55 25Q50 38 36 39L43 41Q33 50 23 48L13 57Z','cloud')+
 path('M10 54Q20 33 44 20Q30 32 21 46L15 57Z','honey',2)
const glyphs:Record<string,string>={
 berry,pear:path('M30 18Q31 7 43 4','none',5)+path('M31 17Q19 19 10 6Q30 3 31 17','leaf')+path('M20 26C21 11 42 11 43 26C44 33 56 37 53 48C50 63 13 63 10 48C7 36 19 34 20 26Z','leaf')+glass(21,39),
 sun:orb(32,38,21,'honey')+path('M32 17Q26 4 10 6Q16 22 32 17Q51 21 54 6Q36 6 32 17','leaf')+glass(23,30),
 day:sun,auto:sun+'<g transform="translate(16 22) scale(.7)">'+cloud+'</g>',night:path('M42 6C14 -1 -4 36 18 53C32 65 56 55 60 37C38 51 18 24 42 6Z','honey')+star(47,19,11,'cloud'),
 rain:path('M16 45L10 57M32 45L26 57M48 45L42 57','#6bdbff',6)+path('M16 45L10 57M32 45L26 57M48 45L42 57','none',3).replace('stroke-width','stroke="#89fbff" stroke-width')+'<g transform="translate(1 -8)">'+cloud+'</g>',
 dusk:'<g transform="translate(0 7)">'+sun+'</g>'+path('M5 42H59V52H5Z','violet')+path('M17 56H47','none',4),
 play:orb(32,32,26,'fruit')+path('M7 39Q23 34 27 19Q26 13 24 8Q36 4 46 11Q40 12 36 21Q38 36 58 33Q58 46 47 53Q43 37 33 31Q19 34 18 54Q9 49 7 39','honey',1.6)+orb(31,23,8,'cloud')+glass(17,19),
 fly:wing,feed:berry,heart:path('M32 56Q3 38 5 21C6 5 24 4 32 17C41 4 59 6 59 22Q58 39 32 56Z','fruit')+glass(16,17),
 journal:'<g transform="rotate(10 32 32)">'+path('M12 10Q12 6 19 6H53V55H18Q10 55 10 48Z','ink')+path('M54 48H17Q9 50 16 57H54Z','cloud')+path('M11 13Q11 6 20 6V48Q11 48 11 54Z','honey')+star(36,27,13)+path('M33 49H43V62L38 58L33 62Z','fruit')+'</g>',
 crown:star(32,33,27),compass:orb(32,32,28,'honey')+orb(32,32,22,'aqua')+loop(4,path('M32 12L30 16H34Z','#fff',1))+'<g transform="rotate(35 32 32)">'+path('M32 6L23 32L32 56L41 32Z','cloud')+path('M32 6L23 32H41Z','fruit')+orb(32,32,5,'honey')+'</g>',
 gear:path('M26 2H38L40 10L45 12L52 8L60 18L54 24L55 29L63 32L61 44L52 44L48 49L50 56L39 62L34 55H29L24 62L13 56L15 48L11 44L3 44L1 32L9 29L10 24L4 18L12 8L19 12L24 10Z','cloud')+orb(32,32,15,'ink')+path('M22 32A10 10 0 1 0 42 32A10 10 0 1 0 22 32','#092346'),
 back:path('M37 9L13 32L37 55L47 45L34 32L47 19Z','honey',3),
 next:path('M24 9L48 32L24 55L14 45L27 32L14 19Z','honey',3),
 close:path('M16 7L32 23L48 7L57 16L41 32L57 48L48 57L32 41L16 57L7 48L23 32L7 16Z','honey'),
 add:path('M25 7H39V25H57V39H39V57H25V39H7V25H25Z','honey'),
 sub:path('M7 25H57V39H7Z','honey'),
 sound:path('M5 21H17L33 8V56L17 43H5Z','honey')+path('M41 21Q52 32 41 43M48 10Q68 32 48 54','none',5).replace('stroke-width','stroke="#fff5ab" stroke-width')
}
export function glyph(k:string){return glyphs[k]?'<svg aria-hidden="true" viewBox="0 0 64 64"><use href="#c-'+k+'"/></svg>':icon(k)}
export const art=defs+'<svg class="art" width="0" height="0" aria-hidden="true"><defs>'+
 Object.entries(colors).map(([key,c])=>'<linearGradient id="cay'+key+'" x2="0" y2="1">'+c.map((h,i)=>'<stop offset="'+i/3+'" stop-color="#'+h+'"/>').join('')+'</linearGradient>').join('')+
 Object.entries(glyphs).map(([k,a])=>'<g stroke="#17223f" stroke-linejoin="round" stroke-linecap="round" id="c-'+k+'">'+a+'</g>').join('')+'</defs></svg>'
