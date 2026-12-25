// What a dragon in Dragon Isles looks like, in a form people can read and Tripo
// can use. The concept sheet decides. No DOM here: the AIs get the same facts.
export const sheet=Object.freeze({file:'docs/lab/ember/concept.webp',says:'Konseptarket er fasit for alle nye drager.'})
// Where each dragon sits on the sheet, and the colours it is painted with.
export const dragons=Object.freeze([
  {name:'Ild',at:[0,0],body:'#d4432f',shade:'#85271b',accent:'#f28a2e',eye:'#e08a1e',shows:'Kraftig og stolt. Flammen på halen er det du kjenner den igjen på.'},
  {name:'Vann',at:[1,0],body:'#2fb4bf',shade:'#1b6288',accent:'#7be0e6',eye:'#2c80a0',shows:'Slank og rolig. Finner på hodet, svømmeføtter og finnehale.'},
  {name:'Natur',at:[0,1],body:'#87963d',shade:'#3e6b2a',accent:'#a9c63c',eye:'#e08a1e',shows:'Lav og tung. Blader i store, rene flater, ikke mange små.'},
  {name:'Storm',at:[1,1],body:'#8155a7',shade:'#4d2a6e',accent:'#f7d564',eye:'#e0901e',shows:'Lett og på vei framover. Store vinger og spiss hale.'}])
export const rules=Object.freeze([
  ['Kropp','Runde, tydelige muskler i én sammenhengende form. Fire bein som bærer vekten, eller to og vinger for wyvern.','Synlige ledd, kuler satt sammen, armer som henger som på et menneske.'],
  ['Farge','Én klar, mettet hovedfarge, en mørkere rygg og én lys aksent.','Grått, beige eller støvete over hele kroppen.'],
  ['Buk','Kremhvit fra haken og ned under halen, med myke, brede plater.','Buk i samme farge som kroppen, eller mange smale riller.'],
  ['Øyne','Store, mandelformede og framover. Mørk øvre kant, tydelig bryn og klart lys i blikket.','Små øyne, blikk ut til siden, eller flate øyne malt på hodet.'],
  ['Uttrykk','Selvsikkert og vennlig. Et lite smil, gjerne én synlig tann.','Sint, skremmende eller tomt.'],
  ['Hode','Kort snute, to buede elfenbenshorn, og en krage av noen få store tagger eller finner.','Lang krokodillesnute eller mange små pigger.'],
  ['Overflate','Glatt, med myk håndmalt skygge. Store rolige flater.','Realistiske skjell, støy, grus eller riper.'],
  ['Kjennetegn','Ett stort særtrekk per art, som du ser i silhuetten.','Mange små detaljer som konkurrerer.'],
  ['Føtter','Brede poter med tre store, kremhvite klør.','Tynne tær eller lange, skarpe klør.']])
const fixed='Stylized 3D game character, one continuous organic body with rounded, clearly defined muscles and no visible joints. One bright saturated main color with a darker back and a single light accent color. Smooth cream-white belly from chin to under the tail with wide soft plates. Short muzzle, two curved ivory horns, a crest of a few large spikes. Large almond-shaped expressive eyes on the front of the face, both looking forward, dark upper lid line, bold brows, crisp highlight. Confident friendly smile with one small tooth. Broad paws with three large cream claws. Smooth hand-painted surface with large calm color areas and soft shading, one signature feature that reads in silhouette. Neutral symmetrical standing pose, even light, plain background.'
export const avoid='realistic scales, noise, gravel texture, muted dusty colors, grey body, small eyes, eyes looking sideways, angry face, human arms, standing upright like a person, segmented body, visible joints, many small spikes, extra limbs, floating parts, base, dark shadows'
export const legs=Object.freeze([['four','Fire bein','Stands on exactly four strong legs, chest low, weight on all four paws.'],['wyvern','To bein og vinger','Exactly two strong hind legs, the arms are the wings, no front paws.'],['none','Ingen bein','No legs, long serpent body resting in one broad coil.']])
export const promptFor=({what,legs:l='four'})=>[String(what||'').trim().replace(/\s+/g,' ').replace(/([^.!?])$/,'$1.'),legs.find(x=>x[0]===l)?.[2],fixed].filter(Boolean).join(' ')
export const recipe=Object.freeze([
  'Lag referansebilder først: forfra, venstre, bak og høyre, i stilen på konseptarket. Eieren ser dem før kreditter brukes.',
  'Bruk alltid bildene i Tripo. Tekst alene ga Titan feil kropp, matte farger og små øyne.',
  'Bruk den nyeste HD-modellen og 2K-tekstur. Be om rundt 20 000 trekanter.',
  'Sammenlign med konseptarket før modellen legges i portalen, og skriv en erfaring.'])
