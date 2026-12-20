// Visual recipes, one per named species. The four chassis families control
// brow, crest and scale treatment. The affinity printed in the book is separate.
import {book,ids,rarities} from '../../../docs/lab/bloodline/book.mjs'
export {ids,rarities,book}
export type Element='fire'|'smoke'|'dark'|'volt'
type Part=Element|'water'|'leaf'|'petal'|'stone'|'ice'
type Colors={main:string,shadow:string,light:string,belly:string,horn:string,accent:string,glow:string,ink:string,membrane:string}
type Style=Colors&{element:Element,secondary?:Element,tip:Part,wing:Part,mark:Element}
export type Look=Style&{id:string,name:string,tier:number,role:string}
const profiles:Record<string,Style>={}
function paint(id:string,element:Element,wing:Part,tip:Part,mark:Element,colors:string){
 const [main,shadow,light,belly,horn,accent,glow,ink,membrane]=colors.split(' ').map(hex=>'#'+hex)
 profiles[id]=Object.freeze({element,secondary:mark===element?undefined:mark,tip,wing,mark,main,shadow,light,belly,horn,accent,glow,ink,membrane})
}
paint('ember','fire','fire','fire','fire','dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b')
paint('nightveil','dark','dark','dark','dark','383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d')
paint('voltclaw','volt','volt','volt','volt','ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f')
paint('ashdrift','smoke','smoke','smoke','smoke','897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb')
paint('cinderwing','fire','smoke','smoke','smoke','c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d')
paint('duskfire','fire','dark','fire','dark','722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a')
paint('wraith','smoke','smoke','dark','dark','574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999')
paint('sunburst','fire','fire','volt','volt','ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26')
paint('tempest','smoke','volt','smoke','volt','4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7')
paint('nightbolt','dark','dark','volt','volt','33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e')
paint('brook','smoke','water','water','smoke','27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed')
paint('fern','fire','leaf','leaf','smoke','88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e')
paint('brine','volt','water','volt','volt','3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6')
paint('briar','dark','leaf','stone','dark','326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673')
paint('umbra','dark','dark','dark','volt','251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a')
paint('kite','volt','volt','volt','volt','7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4')
paint('cinder','fire','stone','stone','fire','b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034')
paint('opal','smoke','water','ice','dark','637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4')
paint('thicket','fire','leaf','stone','smoke','4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738')
paint('aurora','volt','water','ice','smoke','654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7')
paint('star','fire','fire','fire','fire','e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50')
paint('sunroot','fire','leaf','petal','fire','78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25')
paint('skytide','smoke','water','smoke','volt','5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb')
paint('jade','smoke','leaf','water','smoke','119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590')
paint('puff','smoke','smoke','water','smoke','60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa')
paint('sprig','fire','leaf','water','dark','5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95')
paint('flint','fire','stone','stone','dark','634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422')
paint('ribbon','volt','smoke','fire','volt','d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072')
paint('coral','smoke','petal','water','fire','317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92')
paint('acorn','fire','stone','leaf','smoke','985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631')
paint('candle','fire','petal','fire','smoke','ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23')
paint('squall','volt','stone','volt','volt','4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346')
paint('glacier','smoke','ice','ice','dark','6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff')
paint('orchid','smoke','petal','petal','smoke','33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd')
paint('comet','fire','stone','fire','volt','c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738')
paint('eclipse','dark','volt','dark','dark','40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de')
paint('dew','smoke','leaf','water','smoke','66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4')
paint('soot','fire','fire','smoke','smoke','614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35')
paint('thimble','fire','leaf','stone','dark','b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35')
paint('glass','dark','ice','ice','dark','234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf')
paint('nettle','volt','volt','leaf','volt','6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23')
paint('moth','fire','petal','petal','fire','ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22')
paint('bell','smoke','water','petal','dark','829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4')
paint('hook','volt','dark','stone','fire','ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a')
paint('fox','dark','smoke','petal','dark','ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556')
paint('amber','fire','stone','stone','volt','db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28')
paint('lace','dark','petal','leaf','dark','614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2')
paint('rime','smoke','ice','stone','volt','3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7')
paint('dawn','fire','petal','petal','smoke','ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51')
paint('solstice','dark','ice','ice','volt','103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb')
export const species:Record<string,Look>=Object.freeze(Object.fromEntries(ids.map((id:string)=>{
 if(!profiles[id])throw new Error('Missing visual recipe for '+id)
 const {tier,name,role}=book[id]
 return [id,Object.freeze({...profiles[id],id,name,tier,role})]
})))
export function getLook(id:string):Look{
 if(!Object.hasOwn(species,id))throw new RangeError('Unknown species')
 return species[id]
}
export const affinity=(id:string)=>book[id].elements.join(' · ')
